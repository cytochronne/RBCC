'use strict';
const $=id=>document.getElementById(id);
const labelStatus={open:'开放中',limited:'部分开放',closed:'已关闭'};
const types={corridor:'步行通道',elevator:'直梯',stairs:'楼梯',escalator:'扶梯',queue:'排队通道',service:'办理通道',security:'安检通道',domestic_exit:'国内出发出口',boarding:'检票通道',bridge:'登机廊桥',bus:'摆渡车',immigration:'出境检查'};
const layerNames={route:'预设路线',person:'旅客位置',status:'开放状态',wait:'等待时间',queue:'排队人数',graph:'通行网络与节点'};
const fresh=()=>({sid:'NORMAL_DAY',t:760,rid:'R01',pid:'P2',floor:'L2',selected:'SEC-A',tab:'detail',mode:'realized',
  follow:true,layers:{route:true,person:true,status:true,wait:true,queue:true,graph:false},start:null,rest:null});
let st=fresh(),playing=false,raf=0,lastStamp=0,zoom=1,center=[560,310],priorFloor='',ctx,log=[],timer;
try{
  const p=JSON.parse(localStorage.getItem('aerosim.preferences')||'null');
  if(p&&DATA.profiles[p.pid]&&DATA.routes.some(r=>r.route_id===p.rid)){
    st.pid=p.pid;st.rid=p.rid;st.layers={...st.layers,...p.layers};
    if(st.rid!=='R01'){const route=DATA.routes.find(r=>r.route_id===st.rid);st.t=minOf(route.start);st.floor=N[route.nodes[0]].floor_id;st.selected=route.nodes.find(k=>F[k])}
  }
}catch{}
function save(){
  try{localStorage.setItem('aerosim.preferences',JSON.stringify({pid:st.pid,rid:st.rid,layers:st.layers}))}catch{}
}
function record(action){log.push({action,scenario_id:st.sid,time:hms(st.t),route_id:st.rid,profile_id:st.pid});if(log.length>1000)log.shift()}
function toast(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,2600)}
function context(){
  const route=DATA.routes.find(r=>r.route_id===st.rid),profile=DATA.profiles[st.pid],snap=snapshot(st.sid,st.t);
  return {...st,route,profile,snap,trip:replay({...st,route,profile})};
}
function mapView(){
  const w=1120/zoom,h=620/zoom;
  center[0]=Math.max(w*.40,Math.min(1120-w*.40,center[0]));
  center[1]=Math.max(h*.40,Math.min(620-h*.40,center[1]));
  if(zoom===1)center=[560,310];
  $('map').setAttribute('viewBox',[center[0]-w/2,center[1]-h/2,w,h].join(' '));
}
function resetView(){zoom=1;center=[560,310];mapView()}
function changeZoom(z,point=center){
  let old=zoom;zoom=Math.min(5,Math.max(1,z));
  center=center.map((v,i)=>point[i]+(v-point[i])*old/zoom);
  mapView();
}
function paintMap(){
  if(priorFloor!==st.floor){$('base').innerHTML=architecture(st.floor);resetView();priorFloor=st.floor}
  $('network').innerHTML=network(st.floor,ctx.snap.edges,st.layers.graph,st.selected);
  $('route').innerHTML=routeLayer(ctx);
  $('rooms').innerHTML=Object.keys(F).filter(id=>F[id].floor_id===st.floor).map(id=>marker(id,ctx.snap.facilities[id],ctx)).join('');
  $('person').innerHTML=traveler(ctx);
}
function ticket(f){
  $('ticket').innerHTML=`<svg class="art" viewBox="0 0 330 150" preserveAspectRatio="xMaxYMin slice">
  <circle cx="315" cy="-62" r="185" fill="none" stroke="white" opacity=".06" stroke-width="35"/>
  <path d="M185 76Q215 62 237 67C305 82 277 13 250 38S288 63 304 25" fill="none" stroke="#d4e9ff" stroke-width="1.3" opacity=".85" stroke-dasharray="4 4"/>
  <g transform="translate(283 11) rotate(-17 13 13)" color="white">${icon('plane',30)}</g></svg>
  <div class="title"><small>目标航班　·　${f.flight_type==='international'?'国际':'国内'}出发</small></div>
  <div class="row"><h2>${f.flight_number}</h2>${icon('arrow',17)}<span>${f.destination}</span></div>
  <div class="flightdata">${[['登机口',f.gate],['停止登机',f.deadlines.boarding_close],['计划起飞',f.deadlines.departure]].map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('')}</div>`;
}
function chart(k){
  const samples=Array.from({length:217},(_,i)=>stateAt(st.sid,k,300+i*5)),fields=['mock_forecast_wait_min','mock_realized_wait_min'];
  const mx=Math.max(10,Math.ceil(Math.max(...samples.flatMap(s=>fields.map(f=>s[f]||0)))/10)*10);
  const x=m=>24+(m-300)/1080*258,y=v=>105-v/mx*91;
  let path=(key,area=false)=>{
    let out='',start=null;
    samples.forEach((s,i)=>{
      if(s[key]!==null){
        const X=x(300+i*5);
        out+=(start===null?'M':'L')+X.toFixed(2)+' '+y(s[key]).toFixed(2);
        if(start===null)start=X;
        if(!samples[i+1]||samples[i+1][key]===null){
          if(area)out+='L'+X+' 105H'+start+'Z';start=null;
        }
      }
    });return out;
  };
  let current=ctx.snap.facilities[k][fields[st.mode==='realized'?1:0]],mxpos=x(st.t);
  return `<div class="title"><h3>全天等待时间 <small class="muted">/ 分</small></h3><div class="chartkey"><span><i></i>预估</span><span><i></i>实际</span></div></div>
    <div class="chartbox"><svg class="chart" viewBox="0 0 294 131" data-chart="${k}" style="cursor:crosshair">
    <defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#3277fa" stop-opacity=".23"/><stop offset="1" stop-color="#3277fa" stop-opacity=".015"/></linearGradient></defs>
    ${[0,mx/2,mx].map(v=>poly([[24,y(v)],[282,y(v)]],'#dee7f1',1,'3 3')+txt(16,y(v),v,10.5,'#8696ac',450,'end')).join('')}
    <path d="${path(fields[1],true)}" fill="url(#fade)"/>
    <path d="${path(fields[0])}" fill="none" stroke="#8ea5c4" stroke-width="1.6" stroke-dasharray="4 3"/>
    <path d="${path(fields[1])}" fill="none" stroke="#2369ec" stroke-width="2" stroke-linejoin="round"/>
    ${poly([[mxpos,9],[mxpos,105]],blue,1.2,'3 3')}${current!==null?dot(mxpos,y(current),4.7,blue,'white',2):''}
    ${[300,570,840,1110,1380].map(m=>txt(x(m),120,hm(m),10.3,'#7c8ea7',450)).join('')}
    </svg></div>`;
}
const meta=rows=>'<div class="meta">'+rows.map(([name,value])=>`<div class="row"><span>${name}</span><b>${value}</b></div>`).join('')+'</div>';
const pill=status=>`<span class="pill ${status}"><i></i>${labelStatus[status]}</span>`;
const head=(img,name,minor,status)=>`<div class="title"><div class="name"><div class="pic">${icon(img,23)}</div><div><h3>${name}</h3><small>${minor}</small></div></div>${status?pill(status):''}</div>`;
function information(k){
  const f=F[k],r=ctx.snap.facilities[k],e=byId[k],zone=id=>M.zones.find(z=>z.zone_id===id)?.name;
  if(e){
    const a=N[e.from_node],b=N[e.to_node],linked=e.connector_id&&M.connectors.find(x=>x.connector_id===e.connector_id);
    return head('route',types[e.edge_type],k+' · '+a.floor_id,ctx.snap.edges[k])+meta([
      ['起点',a.name],['终点',b.name],['长度',linked?'跨层':e.distance_m+' m'],['通行方向',e.direction==='forward'?'单向':'双向'],
      ['无台阶',e.step_free?'是':'否'],['通行条件',({international_only:'国际航班',domestic_only:'国内航班',security_required:'需安检',assigned_gate:'对应航班旅客'})[e.condition]||'普通通行'],
      ['关联设施',e.facility_id||'无']])+ (e.facility_id?`<button class="action" data-poi="${e.facility_id}">查看关联设施 ${icon('right',15)}</button>`:'');
  }
  const c=M.connectors.find(c=>[c.from_node,c.to_node].includes(k));
  let s=head(f.type,f.type==='gate'?k+' 登机口':f.name,k+'　·　'+f.floor_id+' '+zone(f.zone_id),r.open_status);
  if(r.status_note!=='正常开放')s+='<div class="notice warn">'+r.status_note+'</div>';
  const waiting=r['mock_'+st.mode+'_wait_min'];
  if(f.has_queue){
    s+=`<div class="statrow"><div><span>${st.mode==='realized'?'实际':'预估'}等待</span><strong class="accent">${waiting??'—'}</strong><small>分</small></div>
      <div><span>模拟排队</span><strong>${r.queue_count_display}</strong><small>人</small></div>
      <div><span>开放服务位</span><strong>${r.active_units}</strong><small> / ${f.units}</small></div></div>`+chart(k);
  }
  const fields=[['开放时间',f.open_at+' – '+(f.close_at==='23:01'?'23:00':f.close_at)],['无台阶通行',f.step_free?'支持':'不支持']];
  if(f.processing_min)fields.push(['办理时长',f.processing_min+' 分钟']);
  if(c)fields.push(['连接楼层',N[c.from_node].floor_id+(c.type==='escalator'?' → ':' ↔ ')+N[c.to_node].floor_id],['等候 / 运行',c.nominal_wait_min+' / '+c.ride_time_min+' 分钟']);
  fields.push(['适用条件',f.eligibility]);s+=meta(fields);
  if(c){
    const alt=k===c.from_node?c.to_node:c.from_node;
    s+=`<button class="action" data-poi="${alt}">查看 ${F[alt].floor_id} 连接点 ${icon('right',14)}</button>`;
    if(c.connector_id==='E1'&&r.open_status==='closed')s+=`<button class="action" data-apply="R08">在当前时刻展示西梯替代路线</button>`;
  }
  if(f.type==='gate'){
    s+='<br><h3>对应航班</h3>'+Object.values(ctx.snap.flights).filter(q=>q.gate===k).map(f=>flightRow(f)).join('');
  }
  if(f.type==='security')s+='<button class="action" data-action="compare">比较安检口 A / B '+icon('right',14)+'</button>';
  s+='<p class="note">'+f.description+'</p>';
  s+='<p class="note">入口 '+f.entrance_node+'　·　出口 '+f.exit_node+'</p>';
  return s;
}
function flightRow(f){return `<button class="entry" data-flight="${f.flight_id}"><time>${f.deadlines.departure}</time><div><strong>${f.flight_number}　${f.destination}</strong><span class="sub">${f.airline}　·　${f.status}</span></div><b style="margin-left:auto">${f.gate}</b>${icon('right',14)}</button>`}
function details(){
  const el=$('details'),scroll=el.scrollTop;
  $('tabs').innerHTML=[['detail','设施详情'],['events','事件 <small>'+DATA.events[st.sid].length+'</small>'],['flights','航班']].map(([id,n])=>`<button data-tab="${id}" class="${st.tab===id?'active':''}">${n}</button>`).join('');
  if(st.tab==='detail')el.innerHTML=information(st.selected);
  else if(st.tab==='events')el.innerHTML='<div class="title"><h3>全天事件</h3><small class="muted">按生效时间跳转</small></div>'+DATA.events[st.sid].map((e,i)=>{
    const phase=hm(st.t)<e.published_at?'未公布':hm(st.t)<e.effective_at?'已公布':e.until&&hm(st.t)>=e.until?'已结束':'已生效';
    return `<button class="entry ${phase==='已生效'?'active':''}" data-event="${i}"><time>${e.effective_at}</time><div><strong>${e.title}</strong><div class="sub">${e.published_at} 公布 · ${phase}${e.until?' · 至 '+e.until:''}</div></div>${icon('right',14)}</button>`;
  }).join('')+'<p class="note">演示控制台显示全天脚本。当前状态接口只返回已公布的事件。</p>';
  else el.innerHTML='<h3>出发航班 · '+DATA.date+'</h3>'+Object.values(ctx.snap.flights).sort((a,b)=>a.deadlines.departure.localeCompare(b.deadlines.departure)).map(flightRow).join('');
  el.scrollTop=scroll;
}
function updateClock(){
  $('now').textContent=hms(st.t);
  $('scrub').value=Math.floor(st.t);
  $('scrub').style.setProperty('--progress',(st.t-300)/10.8+'%');
  $('scrub').setAttribute('aria-valuetext',hm(st.t));
}
function render(){
  ctx=context();
  $('scenarios').innerHTML=Object.entries(DATA.scenarios).map(([k,n],i)=>`<button data-sid="${k}" class="${st.sid===k?'active':''}">${icon(['normal','peak','alert'][i],16)}${n}</button>`).join('');
  $('floors').innerHTML=M.floors.map(f=>`<button data-floor="${f.floor_id}" class="${st.floor===f.floor_id?'active':''}"><b>${f.floor_id}</b><span>${f.name}</span></button>`).join('');
  $('profile').value=st.pid;$('preset').value=st.rid;
  $('markers').innerHTML=DATA.events[st.sid].map((e,i)=>`<button data-event="${i}" style="left:${(minOf(e.effective_at)-300)/10.8}%" title="${e.effective_at} · ${e.title}" aria-label="${e.title}"><i></i></button>`).join('');
  $('play').innerHTML=icon(playing?'pause':'play',21);
  $('stage').innerHTML='<i></i><span>'+ctx.trip.floor+' · '+ctx.trip.label+'</span>'+icon('right',15);
  ticket(ctx.trip.flight);paintMap();details();updateClock();
}
function togglePlay(on){
  playing=on;cancelAnimationFrame(raf);
  if(on){if(st.t>=1380)seek(300);lastStamp=performance.now();raf=requestAnimationFrame(tick)}
  $('play').innerHTML=icon(on?'pause':'play',21);
}
function tick(stamp){
  if(!playing)return;
  const previous=st.t;
  st.t=Math.min(1380,st.t+Math.min(400,stamp-lastStamp)*Number($('speed').value)/60000);lastStamp=stamp;
  const event=DATA.events[st.sid].find(e=>previous<minOf(e.effective_at)&&st.t>=minOf(e.effective_at));
  if(event){toast(event.title);record('event '+event.event_id)}
  const changed=Math.floor(st.t)!==Math.floor(previous);
  const trip=changed?context().trip:ctx.trip;
  const current=trip.seg.find(s=>s.start<=st.t&&st.t<s.end);
  if(changed||current!==ctx.trip.active){
    const r=changed?trip:context().trip;
    if(st.follow&&r.floor!==st.floor)focusFloor(r.floor);
    render();
  }else{
    if(current?.kind==='walk'){
      trip.pos=pointOnLine(lineOf(current.a,current.b),(st.t-current.start)/(current.end-current.start));
      $('person').innerHTML=traveler(ctx);
    }
    updateClock();
  }
  if(st.t>=1380)togglePlay(false);else raf=requestAnimationFrame(tick);
}
const floorDefaults={B1:'M1',L1:'B01-B03',L2:'SEC-A'};
function focusFloor(id){st.floor=id;st.selected=floorDefaults[id];$('details').scrollTop=0;resetView()}
function seek(t,follow=st.follow){
  st.t=Math.max(300,Math.min(1380,t));
  const r=context().trip;
  if(follow&&r.floor!==st.floor)focusFloor(r.floor);
  record('seek');render();
}
function pick(k,focus=false){
  if(!F[k]&&!byId[k])return;
  const floor=F[k]?.floor_id||N[byId[k].from_node].floor_id;
  if(floor!==st.floor)focusFloor(floor);
  st.selected=k;st.tab='detail';$('details').scrollTop=0;
  if(document.body.classList.contains('expanded'))document.body.classList.remove('expanded');
  render();if(focus&&F[k]&&zoom>1){center=xy(k);mapView()}
}
function eventJump(i){
  const e=DATA.events[st.sid][i];togglePlay(false);st.t=minOf(e.effective_at);st.follow=false;
  const k=F[e.target_id]?e.target_id:flightAt(st.sid,e.target_id,st.t).gate;
  focusFloor(F[k].floor_id);pick(k);record('jump '+e.event_id);toast(e.effective_at+' · '+e.title);
}
function loadRoute(id,pid){
  togglePlay(false);
  let r=DATA.routes.find(r=>r.route_id===id);
  st.rid=id;st.pid=pid||r.profile_id;st.follow=true;st.start=st.rest=null;st.tab='detail';
  st.t=minOf(r.start);focusFloor(N[r.nodes[0]].floor_id);
  st.selected=r.nodes.find(k=>F[k]&&F[k].floor_id===st.floor)||floorDefaults[st.floor];
  render();save();record('route');toast(ctx.profile.name+' · '+ctx.profile.speed_mps+' m/s · '+ctx.profile.preference);
}
function dialog(title,contents){
  togglePlay(false);
  $('modal').innerHTML='<div class="title"><h2>'+title+'</h2><button class="square" data-action="close" aria-label="关闭">'+icon('close')+'</button></div>'+contents;
  if(!$('modal').open)$('modal').showModal();
  $('modal').scrollTop=0;
}
function flightInfo(k){
  const f=ctx.snap.flights[k],times=DATA.processes.deadline_semantics;
  dialog(f.flight_number+'　'+f.destination,meta([['航班状态',f.status],['承运航司',f.airline],['当前登机口',f.gate],
    ['办理柜台',f.checkin_counter_group],['行李托运',f.baggage_drop_group],['出境手续',f.immigration_required?'需要':'无需']])+
    meta(Object.entries(f.deadlines).map(([i,v])=>[times[i],v]))+`<button class="primary" data-go="${f.gate}">定位登机口 ${f.gate}</button>`);
}
function journey(){
  const r=ctx.trip;
  const activeVisit=r.visits.find(v=>v.joined_at<=st.t&&st.t<v.service_finished_at);
  const current=activeVisit?meta([['已入队',hms(activeVisit.joined_at)],['开始办理',hms(activeVisit.service_start_at)],['完成办理',hms(activeVisit.service_finished_at)],['剩余等待',Math.max(0,Math.ceil(activeVisit.service_start_at-st.t))+' 分钟']]):'';
  dialog('旅程回放 · '+r.flight.flight_number,
   '<p class="note">'+ctx.route.name+'　·　'+ctx.profile.name+'　·　'+ctx.profile.speed_mps+' m/s</p>'+
   current+'<button class="action" data-seek="'+r.start+'">从 '+hm(r.start)+' 开始回放</button>'+
   (r.failure?'<div class="notice warn">'+hm(r.failure.at)+' · '+r.failure.reason+'。下方仅显示此前可执行的步骤。</div>':'')+
   r.seg.filter((q,i,a)=>q.kind!=='walk'||['bridge','bus'].includes(edgeIndex[q.a+'>'+q.b].edge_type)||i===0||a[i-1].kind!=='walk').map(s=>
     `<button class="entry" data-seek="${s.start}"><time>${hm(s.start)}</time><div>${s.label}</div>${icon('right',14)}</button>`).join('')+
   `<button class="entry" data-seek="${r.end}"><time>${hm(r.end)}</time>${r.failure?r.failure.reason:'完成登机'}</button>`+
   '<p class="note">按预设步骤播放，时间按当前已公布的情景、步速和入队时段计算。点击任一步骤可跳转。</p>');
}
function options(){
  const r=ctx.route;
  dialog('回放设置',`<p class="note">${ctx.profile.name}　·　${ctx.profile.speed_mps} m/s　·　${ctx.profile.preference}</p>
  <form id="settings"><label class="form">旅程起点时间<input required type="time" id="startAt" min="05:00" max="23:00" value="${hm(st.start??minOf(r.start))}"></label>
  <label class="form">等候数据<select id="waitMode"><option value="realized">模拟实际等待</option><option value="forecast" ${st.mode==='forecast'?'selected':''}>预设预计等待</option></select></label>
  ${r.nodes.includes('CF02')?`<label class="form">咖啡停留（分钟）<input type="number" required id="rest" min="0" max="60" value="${st.rest??r.rest_min}"></label>`:''}
  <label class="check"><input type="checkbox" id="follow" ${st.follow?'checked':''}>跟随旅客切换楼层</label>
  <p class="note">路线与旅客条件成套切换。改变条件后从设定时间开始预演，队列按到达时刻读取。模拟数据仅用于演示。</p>
  <button class="primary" type="submit">应用并回到起点</button></form>`);
  $('settings').onsubmit=e=>{e.preventDefault();st.start=minOf($('startAt').value);st.rest=$('rest')?Number($('rest').value):null;st.mode=$('waitMode').value;st.follow=$('follow').checked;
    $('modal').close();seek(st.start,true);record('settings')};
}
function popup(which){
  const p=$('popup');
  if(!p.hidden&&p.dataset.which===which){p.hidden=true;return}
  p.dataset.which=which;p.hidden=false;
  if(which==='layers'){
    p.innerHTML=Object.entries(layerNames).map(([k,v])=>`<label class="check"><input type="checkbox" data-layer="${k}" ${st.layers[k]?'checked':''}>${v}</label>`).join('');
  }else{
    p.innerHTML='<input type="search" id="query" autocomplete="off" placeholder="搜索名称或设施编号"><div class="results" id="results"></div>';
    $('query').oninput=()=>{const q=$('query').value.toUpperCase().trim();
      $('results').innerHTML=Object.values(F).filter(f=>(f.facility_id+' '+f.name+' '+f.floor_id).toUpperCase().includes(q)).map(f=>
        `<button data-go="${f.facility_id}">${f.name}<small class="muted">${f.floor_id} · ${f.facility_id}</small></button>`).join('')||'<p class="note">没有匹配的设施</p>'};
    $('query').oninput();$('query').focus();
  }
}
function exportState(){
  const c=context(),r=c.trip;
  const data={...c.snap,simulation:true,route_id:st.rid,profile:c.profile,wait_mode:st.mode,position:{node:r.node,floor:r.floor,x_m:r.pos[0]*M.metres_per_unit,y_m:r.pos[1]*M.metres_per_unit},
    progress:r.label,visits:r.visits.filter(v=>v.joined_at<=st.t).map(v=>({...v,joined_at:hms(v.joined_at),service_start_at:hms(v.service_start_at),service_finished_at:hms(v.service_finished_at)})),
    event_log:log};
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),link=document.createElement('a');
  link.href=url;link.download='AeroSim-'+st.sid+'-'+hm(st.t).replace(':','')+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function compare(){
  let table=['SEC-A','SEC-B'].map(k=>{
    const f=ctx.snap.facilities[k];
    return `<button class="entry" data-go="${k}"><strong>${F[k].name}</strong>${pill(f.open_status)}
      <span style="margin-left:auto">预估 ${f.mock_forecast_wait_min??'—'} 分　实际 ${f.mock_realized_wait_min??'—'} 分</span></button>`;
  }).join('');
  dialog('安检口对比 · '+hm(st.t),table+
    '<p class="note">上表为同一时刻新入队旅客的预设等待。下方两条地铁路线使用同一旅客和出发时刻，按各自实际到达时间读表。</p>'+
    ['R01','R02'].map((id,i)=>{
      const route=DATA.routes.find(r=>r.route_id===id);
      const trip=replay({...st,route,profile:DATA.profiles.P2,start:715});
      const v=trip.visits.find(q=>q.facility_id.startsWith('SEC'));
      return `<button class="entry" data-compare="${id}"><time>路线 ${i?'B':'A'}</time><span>${v?hm(v.joined_at)+' 到达 · '+hm(v.service_finished_at)+' 完成安检':'不可达'}</span>${icon('right',15)}</button>`;
    }).join(''));
}
function command(action){
  switch(action){
    case 'play':togglePlay(!playing);record(playing?'play':'pause');break;
    case 'prev':case 'next':{
      const next=action==='next',arr=DATA.events[st.sid].map(e=>minOf(e.effective_at));
      const t=next?arr.find(x=>x>st.t):arr.reverse().find(x=>x<st.t);
      if(t===undefined){togglePlay(false);seek(next?1380:300)}
      else eventJump(DATA.events[st.sid].findIndex(e=>minOf(e.effective_at)===t));break
    }
    case 'reset':togglePlay(false);st=fresh();log=[];$('speed').value=300;save();resetView();render();toast('已重置回放');break;
    case 'export':exportState();break;
    case 'time':
      dialog('跳至模拟时间','<form id="timeForm"><label class="form">05:00 – 23:00<input id="jumpTime" type="time" required min="05:00" max="23:00" value="'+hm(st.t)+'"></label><button type="submit" class="primary">跳转</button></form>');
      $('timeForm').onsubmit=e=>{e.preventDefault();$('modal').close();seek(minOf($('jumpTime').value))};break;
    case 'in':changeZoom(zoom*1.28);break;
    case 'out':changeZoom(zoom/1.28);break;
    case 'expand':document.body.classList.toggle('expanded');break;
    case 'locate':st.follow=true;st.layers.person=true;focusFloor(ctx.trip.floor);render();toast(ctx.trip.label);break;
    case 'options':options();break;
    case 'journey':journey();break;
    case 'flights':flightInfo(ctx.route.flight_id);break;
    case 'layers':case 'find':popup(action);break;
    case 'close':$('modal').close();break;
    case 'compare':compare();break;
  }
}
function mapPoint(event){
  const p=new DOMPoint(event.clientX,event.clientY).matrixTransform($('map').getScreenCTM().inverse());
  return [p.x,p.y];
}
let drag=null,ignoreClick=false;
$('map').addEventListener('wheel',e=>{e.preventDefault();changeZoom(zoom*Math.exp(-e.deltaY*.0014),mapPoint(e))},{passive:false});
$('map').onpointerdown=e=>{ignoreClick=false;drag={x:e.clientX,y:e.clientY,old:center.slice(),scale:$('map').getScreenCTM().a}};
$('map').onpointermove=e=>{
  if(!drag||zoom<=1)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.hypot(dx,dy)>4){$('map').setPointerCapture(e.pointerId);ignoreClick=true;center=[drag.old[0]-dx/drag.scale,drag.old[1]-dy/drag.scale];mapView()}
};
window.addEventListener('pointerup',()=>{drag=null});
window.addEventListener('pointercancel',()=>{drag=null});
document.addEventListener('click',e=>{
  if(ignoreClick&&e.target.closest('#map')){ignoreClick=false;return}
  let target=e.target.closest('button,[data-poi],[data-edge],[data-chart]');
  if(!e.target.closest('#popup')&&!['layers','find'].includes(target?.dataset.action))$('popup').hidden=true;
  if(!target)return;
  const d=target.dataset;
  if(d.action)return command(d.action);
  if(d.sid){
    st.sid=d.sid;record('scenario');
    if(st.follow&&context().trip.floor!==st.floor)focusFloor(context().trip.floor);
    render();
    const active=ctx.snap.events.filter(e=>e.effective_at<=hm(st.t)&&(!e.until||e.until>hm(st.t)));
    if(active.length)toast(active[active.length-1].title);else $('toast').hidden=true;
  }
  if(d.floor){st.follow=false;focusFloor(d.floor);st.tab='detail';render()}
  if(d.tab){st.tab=d.tab;$('details').scrollTop=0;details()}
  if(d.poi||d.edge)pick(d.poi||d.edge);
  if(d.flight)flightInfo(d.flight);
  if(d.event!==undefined)eventJump(Number(d.event));
  if(d.chart){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(target.getScreenCTM().inverse());togglePlay(false);seek(Math.round(300+(p.x-24)/258*1080),false)}
  if(d.go){$('modal').close();$('popup').hidden=true;pick(d.go,true)}
  if(d.seek){$('modal').close();st.follow=true;seek(+d.seek,true)}
  if(d.apply){
    const at=st.t;loadRoute(d.apply);st.start=at;seek(at,true);pick('E2');
    toast('改从西侧电梯上楼 · 保留模拟时刻');
  }
  if(d.compare){$('modal').close();loadRoute(d.compare,'P2');st.start=715;seek(715)}
});
document.addEventListener('change',e=>{
  const k=e.target.dataset.layer;
  if(k){st.layers[k]=e.target.checked;save();render()}
});
$('scrub').oninput=e=>{togglePlay(false);seek(Number(e.target.value))};
$('preset').onchange=e=>loadRoute(e.target.value);
$('profile').onchange=e=>loadRoute(DATA.profiles[e.target.value].route_id,e.target.value);
document.onkeydown=e=>{
  if(e.key==='Escape'){$('popup').hidden=true;document.body.classList.remove('expanded')}
  if(e.code==='Space'&&e.target===document.body){e.preventDefault();command('play')}
};
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
$('profile').innerHTML=Object.values(DATA.profiles).map(p=>`<option value="${p.profile_id}">${p.name}</option>`).join('');
$('preset').innerHTML=DATA.routes.map(r=>`<option value="${r.route_id}">${r.name}</option>`).join('');
$('ticks').innerHTML=rep(10,i=>'<span>'+hm(300+120*i)+'</span>');
render();record('init');
