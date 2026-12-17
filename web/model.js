// A pure reader for the packed snapshot table. All times in this module are minutes.
const M=DATA.airport, N=M.nodes, F=M.facilities, edgeIndex={}, byId={};
const minOf=s=>Number(s.slice(0,2))*60+Number(s.slice(3,5));
const pad=n=>String(Math.floor(n)).padStart(2,'0');
const hm=m=>pad(m/60)+':'+pad(m%60);
const hms=m=>hm(m)+':'+pad((m*60+1e-6)%60);
for(const e of M.edges){
  edgeIndex[e.from_node+'>'+e.to_node]=e;
  if(e.direction==='bidirectional')edgeIndex[e.to_node+'>'+e.from_node]=e;
  byId[e.edge_id]=e;
}
function stateAt(sid,id,t){
  const rows=DATA.states[sid][id], key=hm(Math.min(1380,Math.max(300,t)));
  let l=0,r=rows.length;
  while(l+1<r){let mid=(l+r)>>1;if(rows[mid][0]<=key)l=mid;else r=mid}
  const [,open_status,active_units,queue_count_display,mock_forecast_wait_min,mock_realized_wait_min,status_note]=rows[l];
  return {facility_id:id,scenario_id:sid,timestamp:hm(Math.floor(Math.min(1380,Math.max(300,t))/5)*5),open_status,active_units,
          queue_count_display,mock_forecast_wait_min,mock_realized_wait_min,status_note,data_source:'synthetic_scenario'};
}
function flightAt(sid,id,t){
  const f=DATA.flights[id],d=f.deadlines,key=hm(t);
  const status=key<d.checkin_open?'待开放':key<d.checkin_close?'值机中':key<d.boarding_start?'候机中':key<d.boarding_close?'登机中':key<d.departure?'停止登机':'已起飞';
  const change=DATA.events[sid].find(e=>e.target_id===id&&e.event_type==='GATE_CHANGE'&&e.published_at<=key&&e.effective_at<=key);
  return {...f,gate:change?.payload.new_gate||f.initial_gate,status,change};
}
function snapshot(sid,t){
  const facilities=Object.fromEntries(Object.keys(F).map(k=>[k,stateAt(sid,k,t)]));
  const events=DATA.events[sid].filter(e=>e.published_at<=hm(t)).map(e=>({...e,
    phase:hm(t)<e.effective_at?'scheduled':e.until&&hm(t)>=e.until?'ended':'active'}));
  const flights=Object.fromEntries(Object.keys(DATA.flights).map(k=>[k,flightAt(sid,k,t)]));
  const edges=Object.fromEntries(M.edges.map(e=>[e.edge_id,facilities[e.facility_id]?.open_status||e.status]));
  return {time:hm(t),sample:hm(Math.floor(t/5)*5),date:DATA.date,scenario_id:sid,version:DATA.version+':'+sid+':'+hm(t),facilities,edges,flights,events};
}
const xy=k=>[N[k].x_m/M.metres_per_unit,N[k].y_m/M.metres_per_unit];
function lineOf(a,b){
  const e=edgeIndex[a+'>'+b],p=e.polyline_m.map(v=>v.map(u=>u/M.metres_per_unit));
  return e.from_node===a?p:p.reverse();
}
function pointOnLine(p,r){
  const lens=p.slice(1).map(([x,y],i)=>Math.hypot(x-p[i][0],y-p[i][1]));
  let left=lens.reduce((x,y)=>x+y,0)*r;
  for(let i=0;i<lens.length;i++){
    if(lens[i]>0&&left<=lens[i])return p[i].map((v,j)=>v+(p[i+1][j]-v)*left/lens[i]);
    left-=lens[i];
  }
  return p[p.length-1];
}
// Explicit, hand-authored fallback tails. No shortest-path computation.
function sequence(route,flight){
  let ids=route.nodes.slice();
  if(flight.change&&route.gate==='G01'){
    const fork=ids.indexOf('G340');
    ids=ids.slice(0,fork+1).concat(['G560','G780','WG04','G04','TG04','BG04','PG04']);
  }
  return ids;
}
function replay({sid,route,profile,t,mode='realized',start,rest}){
  const flight=flightAt(sid,route.flight_id,t),ids=sequence(route,flight);
  // Preserve a traveled prefix if the gate announcement came after the fork.
  if(flight.change&&route.gate==='G01'){
    const event=minOf(flight.change.effective_at);
    const before=replay({sid,route,profile,t:event-.001,mode,start,rest});
    if(before.seg.some(s=>s.a==='G340'&&s.b==='WG01'&&s.start<event))
      ids.splice(ids.indexOf('G340')+1,0,'WG01','G340');
  }
  const seg=[],visits=[];let length=0,at=start??minOf(route.start),failure=null,gateTime=null;
  const first=at;
  function part(label,minutes,a,b=a,kind='stop'){
    if(minutes>0)seg.push({label,start:at,end:at+minutes,a,b,kind});
    at+=minutes;
  }
  function halt(reason,node){failure={reason,node,at}}
  for(let i=0;i<ids.length&&!failure;i++){
    const k=ids[i],b=ids[i+1],f=F[k];
    if(f?.has_queue){
      if(['checkin','kiosk','bag'].includes(f.type)){
        part('等待柜台开放',Math.max(0,minOf(flight.deadlines.checkin_open)-at),k);
      }
      const s=stateAt(sid,k,at);
      if(s.open_status==='closed'){halt(f.name+'暂停服务',k);break}
      const joined_at=at;
      part(f.name+' · 排队',s['mock_'+mode+'_wait_min'],k);
      const service_start_at=at;
      part(f.name+' · 办理',f.processing_min,k);
      visits.push({facility_id:k,joined_at,service_start_at,service_finished_at:at});
      if(f.type==='bag'&&at>minOf(flight.deadlines.bag_close))halt('已超过托运截止时间',k);
      if(['checkin','kiosk'].includes(f.type)&&at>minOf(flight.deadlines.checkin_close))halt('已超过值机截止时间',k);
      if(f.type==='coffee')part('咖啡休息',rest??route.rest_min,k);
    }
    if(N[k].node_type==='waiting'){
      const moving=flight.change&&b==='G340';
      const leave=minOf(moving?flight.change.effective_at:flight.deadlines.boarding_start);
      part('候机 · '+k.slice(1),Math.max(0,leave-at),k);
    }
    if(f?.type==='gate'){
      part(k+' · 检票',f.processing_min,k);gateTime=at;
      if(at>minOf(flight.deadlines.boarding_close))halt('已超过检票截止时间',k);
    }
    if(!b||failure)break;
    const e=edgeIndex[k+'>'+b];
    if(!e)throw Error('Missing edge '+k+' → '+b);
    if(profile.step_free&&!e.step_free){halt('该路线含楼梯或扶梯',k);break}
    const check=e.facility_id;
    if(check&&stateAt(sid,check,at).open_status==='closed' && !visits.some(v=>v.facility_id===check)){
      halt(F[check].name+'已关闭',k);break;
    }
    length+=e.distance_m;
    if(e.connector_id){
      const c=M.connectors.find(c=>c.connector_id===e.connector_id);
      part(F[k].name+' → '+N[b].floor_id,c.nominal_wait_min+c.ride_time_min,k,b,'transfer');
    }else{
      const minutes=e.edge_type==='bus'?8:e.edge_type==='bridge'?3:e.distance_m/profile.speed_mps/60;
      const next=ids.slice(i+1).find(j=>F[j]);
      const label=e.edge_type==='bus'?'乘摆渡车':e.edge_type==='bridge'?'通过廊桥':'前往'+(next?F[next].name:'登机终点');
      part(label,minutes,k,b,'walk');
    }
  }
  const active=seg.find(s=>s.start<=t&&t<s.end);
  const node=active?.a||(t<first?ids[0]:failure?.node||ids[ids.length-1]);
  let pos=xy(node);
  if(active?.kind==='walk')pos=pointOnLine(lineOf(active.a,active.b),(t-active.start)/(active.end-active.start));
  const label=active?.label||(t<first?'等待出发':failure?.reason||'已登机');
  return {ids,seg,visits,start:first,end:at,length,gateTime,active,label,node,floor:N[node].floor_id,pos,failure,flight};
}
