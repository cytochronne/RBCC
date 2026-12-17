// Static architecture and live overlays share the model's local coordinate space.
const ink='#324963',blue='#245eea',outline='#b8cadd';
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rect=(x,y,w,h,fill,rx=0,stroke='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const txt=(x,y,s,size=15,color=ink,bold=600,align='middle')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${bold}" text-anchor="${align}" dominant-baseline="central">${s}</text>`;
const group=(x,y,body,more='')=>`<g transform="translate(${x} ${y})" ${more}>${body}</g>`;
const pict=(name,x,y,size,color)=>group(x-size/2,y-size/2,icon(name,size),`color="${color}"`);
const poly=(pts,stroke,width,dash='')=>`<polyline points="${pts.map(v=>v.join(',')).join(' ')}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="${dash||'none'}"/>`;
const dot=(x,y,r,c,edge='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`;
const defs=`<defs>
  <pattern id="tiles" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 26V0H26" fill="none" stroke="#e7edf5" stroke-width="1"/></pattern>
  <pattern id="tarmac" width="52" height="52" patternUnits="userSpaceOnUse"><path d="M0 52V0H52" fill="none" stroke="#ccd9e5" stroke-width="1"/></pattern>
  <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="3" height="7" fill="#c9d7e6"/></pattern>
  <linearGradient id="wing" x1="0" x2="0" y2="1" y1="0"><stop stop-color="#fbfdff"/><stop offset="1" stop-color="#e1ebf6"/></linearGradient>
  <linearGradient id="body"><stop stop-color="#cfdfef"/><stop offset=".48" stop-color="#fff"/><stop offset="1" stop-color="#f4f8ff"/></linearGradient>
  <symbol id="jet" viewBox="-68 -18 136 126">
    <path d="M-5 5 -25 -5 -25 -10 -4 -5 0 -14 4 -5 25 -10 25 -5 5 5Z" fill="url(#wing)" stroke="#aec0d3"/>
    <path d="M-6 60 -61 29 -65 23 -63 34 -6 75H6L63 34 65 23 61 29 6 60Z" fill="url(#wing)" stroke="#acbfd3" stroke-width="1.2"/>
    <path d="M-65 23l2 11 5 4-3-9zm130 0-2 11-5 4 3-9z" fill="#80a6d2"/>
    <path d="M-5 15Q0 -28 5 15L9 73Q10 97 0 100Q-10 97-9 73Z" stroke="#afc4d8" fill="url(#body)"/>
    <path d="M-6 88q6 6 12 0l-1 4q-5 5-10 0z" fill="#7495b6"/>
    <path d="M0 -12V20" stroke="#80a6d2" stroke-width="3" stroke-linecap="round"/>
    <path d="M-7 72v11m14 0V72" stroke="#82a2c2" stroke-width="1.6" stroke-dasharray="1.8 2"/>
    <g fill="url(#body)" stroke="#aac0d7"><rect x="-31" y="47" width="10" height="21" rx="4"/><rect x="21" y="47" width="10" height="21" rx="4"/></g>
  </symbol>
</defs>`;
function chairs(x,y,columns=4,rows=2){
  return group(x,y,rep(rows,j=>rep(columns,i=>rect(i*10,j*10,8,8,'#d7e3f0',2,'#b5c9df',.65)+rect(i*10,j*10+(j?6:0),8,2,'#acc1d8',1))));
}
function plant(x,y){return group(x,y,dot(1,2,10,'#d8e6ed')+dot(0,0,9,'white','#c1d3d3')+dot(-3,1,5,'#7fbaa3')+dot(3,2,4.6,'#94c8ab')+dot(1,-3,5,'#a0d6bc'))}
function shell(y,h){
  return rect(38,y+7,1044,h,'#cbd9e8',26)+rect(38,y,1044,h,'white',24,'#a2b9d2',3)+rect(41,y+3,1038,h-6,'url(#tiles)',21);
}
function perimeter(y,h){
  return rep(19,i=>[y,y+h].map(j=>rect(58+i*53,j-1,37,3,'#b8d9ee',1)).join(''))+
    rep(Math.floor((h-36)/40),i=>[38,1082].map(x=>rect(x-2,y+22+i*40,4,27,'#b3d2e8',1)).join(''));
}
function barrier(y){
  return M.walls.filter(w=>w.floor_id===y).map(w=>{
    const p=w.points_m.map(pair=>pair.map(c=>c/M.metres_per_unit));
    return poly(p,'#b9c9da',5)+poly(p,'#e5edf6',2);
  }).join('');
}
function apron(){
  let s=rect(-1200,-700,3520,810,'#dce6ef')+rect(-1200,-700,3520,810,'url(#tarmac)');
  for(let i=0;i<5;i++){
    let x=120+i*220;
    s+=group(x,0,`<path d="M-83 0V67L-69 81H69L83 67V0M0 0V78" fill="none" stroke="#cfb67c" opacity=".72" stroke-width="1.5" stroke-dasharray="9 4"/>`+
      (i===4?rect(-33,37,66,27,'white',6,outline,2)+rep(7,j=>rect(-27+j*8,40,6,9,'#9ab8d3',1))+rect(-26,56,52,4,blue,1):
       rect(-8,77,16,40,'#b8cde1',3,'#8ca6c1')+rect(-5,77,10,40,'#eaf2fc')+rect(-22,70,30,14,'#c5d5e6',3,'#99aec3')+
       `<use href="#jet" x="-59" y="-19" width="118" height="109" style="filter:drop-shadow(2px 3px 2px #778fa733)"/>`));
    if(i!==4)s+=rect(x+98,-10,22,115,'#cedae6')+poly([[x+109,-5],[x+109,103]],'white',1.5,'8 5');
  }return s;
}
function architecture(floor){
  let s=defs;
  if(floor==='L2'){
    s+=apron()+shell(108,490)+rect(43,112,1034,72,'#f1f6fd',17)+rect(42,310,1036,98,'#f4f7fc')+
       rect(42,414,1036,68,'#f8fbff')+perimeter(108,490)+barrier(floor);
    for(const x of [120,340,560,780,1000]){
      s+=rect(x-26,103,52,9,'#a5bfd9',3)+rect(x-21,106,42,3,'#e7f3ff',2);
      s+=chairs(x-65,164,4)+chairs(x+27,164,4);
    }
    s+=[230,450,670,890].map(x=>plant(x,145)).join('');
    for(const x of [340,780]){
      s+=rect(x-107,405,214,73,'#edf3fb',10,'#c3d2e3',1.4)
       +rep(4,i=>rect(x-96+50*i,411,43,14,'#aec3d8',3)+rect(x-91+50*i,414,33,6,'#f5f9ff',2))
       +rep(3,j=>poly([[x-89,438+j*15],[x+89,438+j*15]],'#c2d2e5',1.5)+dot(x-89,438+j*15,2,'#a5b7cc')+dot(x+89,438+j*15,2,'#a5b7cc'));
    }
    s+=txt(560,431,'安 检 区',16,'#7f94ac',600)+txt(560,451,'SECURITY',11,'#90a5bd')+
      txt(137,558,'出 发 大 厅',15,'#8299b3')+txt(137,577,'TO L1',11,'#90a5bd');
    s+=chairs(907,548,5)+chairs(971,548,5)+plant(1039,557)+plant(859,530);
    for(const x of [222,900])s+=plant(x,333);
    for(const x of [235,455,665,885])s+=rect(x-6,549,12,29,'#dae4ef',2)+rect(x-6,550,12,25,'url(#hatch)',2);
  }else if(floor==='L1'){
    s+=shell(45,498)+perimeter(45,498)+barrier(floor)+rect(-1200,559,3520,78,'#cdd9e7')+poly([[-1200,575],[2120,575]],'#f7fbff',3,'24 19');
    for(let x of [140,340,560,780,980]){
      s+=rect(x-79,188,158,107,'#eff5fc',10,'#ccd9e8')+rep(4,i=>rect(x-64+i*34,193,27,10,'#a4bbd4',2))+rep(3,i=>rect(x-56,264+i*11,112,2,'#c4d4e6',1));
    }
    for(let x of [232,449,886])s+=plant(x,100);
    for(let x of [135,930])s+=chairs(x,575,5,1);
    s+=chairs(294,350,3,4)+chairs(799,350,3,4)+plant(595,376);
    for(let x of [340,560,780])s+=poly([[x-35,551],[x+35,551]],'#9ab4d4',3,'3 7');
  }else{
    s+=shell(49,511)+perimeter(49,511)+barrier(floor)+rect(42,411,1036,123,'#edf4fa')+rect(43,515,1034,6,'#e2c67f')+
      rect(15,541,1090,48,'#9eb3c8',9)+rep(63,i=>rect(23+i*17,543,7,45,'#8ca1b7',2));
    s+=rep(5,i=>group(28+i*214,532,rect(0,4,210,65,'#a6b7cc',12)+rect(0,0,210,65,'#f5faff',12,'#a0b4cb',2)+
      rect(7,9,196,46,'#d8e4ef',7)+rep(8,j=>rect(11+24*j,13,19,19,'#b8cce0',4))+rect(12,50,186,5,'#729ac8',2)));
    s+=txt(560,443,'机 场 快 线  ·  站 台',17,'#718aa7')+txt(560,141,'前 往 出 发 大 厅',14,'#718aa7');
    for(let x of [155,401,648,901]) s+=chairs(x,447,7);
    for(let x of [100,460,660,948])s+=rep(5,i=>rect(x+i*16,368,8,24,'#aabed4',3));
    for(let x of [245,420,700,875])s+=plant(x,251);
    s+=chairs(282,231,4)+chairs(806,231,4);
  }
  return s;
}
function network(floor,open,show,selected){
  let s='';
  for(const e of M.edges){
    if(e.connector_id||N[e.from_node].floor_id!==floor)continue;
    const p=lineOf(e.from_node,e.to_node),active=selected===e.edge_id,closed=open[e.edge_id]==='closed';
    s+=`<g class="hit" data-edge="${e.edge_id}"><title>${e.edge_id} · ${e.distance_m} m</title>`+
       poly(p,active?'#9954e7':show?(closed?'#e56a50':'#91a5c7'):'transparent',active?6:2,active?'':'5 4')+
       poly(p,'transparent',16)+'</g>';
  }
  if(show)for(const k in N)if(N[k].floor_id===floor)s+=dot(...xy(k),3,'#fff','#6e87ae',1.7);
  return s;
}
const palette={coffee:['#fff0d9','#c8812f'],food:['#fff0d9','#c8812f'],shop:['#eee8fc','#8966bc'],charge:['#e0f4ef','#218776'],wc:['#e7efff','#446da9'],
family:['#f7e8f2','#b66c9e'],seat:['#e1f4ee','#2a8d75'],passport:['#e8e9fa','#6a6eac'],security:['#e3eeff','#3576cd']};
function marker(id,st,ctx){
  const f=F[id],type=f.type,sel=ctx.selected===id,active=ctx.trip.flight.gate===id,gone=ctx.trip.flight.change?.payload.old_gate===id;
  const [X,Y]=xy(f.service_node);let x=X,y=Y;
  const shut=st.open_status==='closed',wait=st['mock_'+ctx.mode+'_wait_min'],[fill,fg]=palette[type]||['#e6eef8','#4c739f'];
  const tone=shut?'#8995a7':wait>=15?'#de5b39':wait>=8||st.open_status==='limited'?'#c98514':'#14856d';
  let a='',b='',w=M.rooms.find(r=>r.facility_id===id).size_m[0]/M.metres_per_unit,h=44;
  const isSec=type==='security',counter=['C01-C04','C05-C08','B01-B03','SB01','AS01'].includes(id);
  const transfer=M.connectors.find(c=>[c.from_node,c.to_node].includes(id));
  if(type==='gate'){
    const box=active?blue:'#fff',col=active?'white':gone?'#b0b8c4':ink;
    a=rect(-48,-17,96,34,box,8,active?blue:sel?blue:'#bed0e4',sel?3:1.3)+pict(id==='G05'?'train':'plane',-26,0,17,col)+txt(11,0,id,17,col,720);
    if(gone)a+=poly([[-9,0],[31,0]],'#d57858',2);
    if(active)a+=dot(43,-13,6,'#3bd3a7','white',2);
    if(sel)a+=rect(-52,-21,104,42,'none',10,blue,1.7);
  }else{
    if(isSec){x+=id==='SEC-A'?-125:125;y=404;w=176;h=45}
    if(id==='IM02')x-=8;if(id==='IM-DESK')x+=8;
    if(counter){h=49;y=233}
    if(type==='passport'&&id==='IM01'){h=39;w=156}
    if(id==='ASST01'||id==='RS02'||id==='I3')w=139;
    if(transfer)w=type==='elevator'?(f.floor_id==='L1'?111:143):109;
    if(id==='TC01')w=94;
    let label=transfer?(type==='elevator'?id.slice(0,2)+' 电梯':f.name):f.name;
    const textSize=label.length>=5?13.3:15;
    const showWait=ctx.layers.wait&&f.has_queue,showState=ctx.layers.status;
    const face=shut?'#e9edf2':isSec||counter||transfer?'white':fill;
    const color=shut?'#8e9bae':fg;
    const stateCol=shut?'#94a2b2':st.open_status==='limited'?'#ef974e':'#21b292';
    const tight=!isSec&&!counter&&!transfer;
    let symbolX=-(label.length*textSize+22)/2+9;
    const off=(showWait&&wait!=null||transfer||counter||shut)?-8:0;
    a+=rect(-w/2,-h/2+2,w,h,'#d0dbe9',9)+rect(-w/2,-h/2,w,h,face,9,sel?blue:isSec?'#bbcee6':tight?face:'#ccd8e8',sel?2.6:1.4);
    if(isSec){
      a+=pict(type,-67,0,22,sel?blue:color)+txt(-47,-1,f.name,15.5,ink,650,'start');
      if(showWait||shut)a+=rect(22,-13,56,26,shut?'#e5e9ef':wait>=15?'#ffe6df':wait>=8?'#fff0d1':'#daf6ec',6)+txt(50,0,shut?'关闭':wait+'分',14,tone,700);
    }else{
      a+=pict(type,symbolX,off,18,color)+txt(12,off,label,textSize,shut?'#8c98a9':ink);
      let sub=shut?'暂停服务':transfer?(transfer.from_node===id?'↑ '+N[transfer.to_node].floor_id:'↓ '+N[transfer.from_node].floor_id):counter?id:'';
      if(showWait&&wait!=null)sub+=(sub?' · ':'')+wait+' 分';
      if(sub)a+=txt(showWait&&!counter&&ctx.layers.queue&&st.queue_count_display>0?-11:0,11,sub,12.3,shut?'#9a5f58':showWait&&wait!=null?tone:'#6280a3',620);
    }
    if(showState&&(isSec||transfer||counter||shut||f.has_queue))a+=dot(w/2-3,-h/2+3,5.5,stateCol,'white',1.8);
    if(ctx.layers.queue&&st.queue_count_display>0){
      const n=Math.min(32,st.queue_count_display),dx=X-x,dy=Y-y;
      if(isSec||counter){
        const space=isSec?11:8,cols=isSec?16:12;
        b+=rep(n,i=>dot(dx+((i%cols)-(cols-1)/2)*space,dy+(isSec?20:40)+Math.floor(i/cols)*(isSec?14:10),isSec?3.6:3,tone));
        b+=txt(dx+(isSec?(id==='SEC-A'?-123:123):61),dy+(isSec?28:53),st.queue_count_display+'人',12.5,tone);
      }else if(showWait)b+=txt(w/2-6,11,st.queue_count_display+'人',10,'#7186a1',500,'end');
    }
  }
  return group(x,y,'<title>'+id+' · '+f.name+'</title>'+a+b,`data-poi="${id}" class="hit" role="button" aria-label="${f.name} ${id}"`);
}
function routeLayer(ctx){
  if(!ctx.layers.route)return '';
  const trip=ctx.trip;
  let s='',last='';
  for(let i=0;i<trip.ids.length-1;i++){
    let k=trip.ids[i],b=trip.ids[i+1];
    if(N[k].floor_id!==ctx.floor||N[b].floor_id!==ctx.floor)continue;
    const p=lineOf(k,b),e=edgeIndex[k+'>'+b];
    const closed=ctx.snap.edges[e.edge_id]==='closed'||(!e.step_free&&ctx.profile.step_free);
    const hue=closed?'#e86546':blue;
    s+=poly(p,'#ffffff',9)+poly(p,hue,5,closed?'6 7':'');
    for(let j=1;j<p.length;j++){
      const [u,v]=p[j-1],[x,y]=p[j];
      if(Math.hypot(x-u,y-v)>73)s+=group((u+x)/2,(v+y)/2,`<path d="M-4 -4L1 0 -4 4" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${Math.atan2(y-v,x-u)*180/Math.PI})"/>`);
    }
    if(!last||N[k].node_type!=='junction')s+=dot(...xy(k),5,'white',hue,2.6);
    last=b;
  }
  return `<g pointer-events="none">${s}</g>`;
}
function traveler(ctx){
  if(!ctx.layers.person||ctx.floor!==ctx.trip.floor)return '';
  const [x,y]=ctx.trip.pos;
  // Leave the service name readable while the traveler waits at the desk.
  let shift=0;
  if(ctx.trip.active?.kind==='stop'&&F[ctx.trip.node]&&F[ctx.trip.node].type!=='security')shift=F[ctx.trip.node].type==='coffee'?-38:46;
  return group(x,y+shift,(shift?poly([[0,-shift],[0,0]],blue,2):'')+dot(0,0,24,'#235ceb26')+dot(0,0,16,blue,'#fff',3)+dot(0,-4,3.3,'#fff')+
    '<path d="M-6 6a6 6 0 0 1 12 0Z" fill="#fff"/>','pointer-events="none" style="filter:drop-shadow(0 2px 3px #1341b244)"');
}
