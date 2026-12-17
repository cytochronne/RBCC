// Exercise the shipped HTML's actual JS, including UI event dispatch. No npm packages.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const html=fs.readFileSync('AirportSim.html','utf8');
const src=html.split('<script>')[1].split('</script>')[0];
const ids=new Map(),handlers={};
const stub=()=>({dataset:{},innerHTML:'',textContent:'',hidden:true,style:{setProperty(){}},setAttribute(){},addEventListener(){},
 showModal(){this.open=true},close(){this.open=false},classList:{contains(){return false}},focus(){}});
const document={querySelectorAll(){return []},getElementById(id){
  if(!ids.has(id))ids.set(id,stub());return ids.get(id);
},addEventListener(k,fn){handlers[k]=fn},body:stub()};
const window={addEventListener(){}};
function click(data){handlers.click({target:{closest:s=>s.startsWith('button')?{dataset:data}:null}})}
const sandbox={assert,document,window,click,console,setTimeout:()=>{},clearTimeout(){},performance,requestAnimationFrame(){},cancelAnimationFrame(){}};
vm.runInNewContext(src+`
assert.ok($('details').innerHTML.includes('全天等待时间'));
assert.equal(ctx.trip.floor,'L2');
assert.equal(ctx.trip.node,'SEC-A');
for(const f of M.floors){
  click({floor:f.floor_id});
  assert.equal(st.floor,f.floor_id);
  for(const key in F){
    if(F[key].floor_id!==st.floor)continue;
    assert.ok($('rooms').innerHTML.includes('data-poi="'+key+'"'));
    assert.ok(information(key).includes(key));
  }
  for(const e of M.edges.filter(q=>N[q.from_node].floor_id===st.floor&&!q.connector_id)){
    assert.ok(information(e.edge_id).includes(e.edge_id));
  }
}
for(const sid of Object.keys(DATA.scenarios)){
 click({sid});
 for(const route of DATA.routes){
  loadRoute(route.route_id);
  for(const mode of ['forecast','realized']){
    const params={sid,route,profile:DATA.profiles[route.profile_id],mode};
    const a=replay({...params,t:782.99999}),b=replay({...params,t:783});
    assert.ok(Math.hypot(a.pos[0]-b.pos[0],a.pos[1]-b.pos[1])<.02,route.route_id+' jumped');
    if(sid==='NORMAL_DAY')assert.ok(!a.failure,route.route_id+' failed');
    for(const v of b.visits){
      const expected=stateAt(sid,v.facility_id,v.joined_at)['mock_'+mode+'_wait_min'];
      assert.ok(Math.abs((v.service_start_at-v.joined_at)-expected)<.0001);
      assert.ok(Math.abs(v.service_finished_at-v.service_start_at-F[v.facility_id].processing_min)<.0001);
    }
    for(const t of [300,600,740,760,782,783,800,900,1380]){
      let r=replay({...params,t});assert.ok(r.pos.every(Number.isFinite));assert.ok(r.end>=r.start);
      if(route.flight_id==='FL001')assert.equal(r.flight.gate,sid==='DISRUPTION'&&t>=783?'G04':'G01');
    }
  }
 }
}
click({action:'reset'});click({sid:'DISRUPTION'});click({tab:'events'});click({event:'1'});
assert.equal(st.t,770);assert.equal(st.selected,'E1');assert.equal(st.floor,'B1');
assert.equal(ctx.snap.facilities.E1.open_status,'closed');
click({event:'2'});assert.equal(st.t,783);assert.equal(ctx.trip.ids.at(-1),'PG04');
assert.ok($('ticket').innerHTML.includes('G04'));
click({tab:'flights'});assert.ok($('details').innerHTML.includes('MOCK123'));
click({action:'journey'});assert.ok($('modal').innerHTML.includes('旅程回放'));
click({action:'close'});click({action:'compare'});assert.ok($('modal').innerHTML.includes('路线 B'));
click({action:'close'});click({action:'layers'});assert.ok($('popup').innerHTML.includes('排队人数'));
loadRoute('R07');st.start=769;seek(784);assert.equal(ctx.trip.failure.node,'M980');
loadRoute('R08');st.start=769;seek(784);assert.ok(!ctx.trip.failure.reason.includes('电梯'));
click({action:'reset'});click({action:'play'});assert.equal(playing,true);click({action:'play'});assert.equal(playing,false);
console.log('UI logic OK. 12 routes x 3 scenarios x 2 data modes, 60 facilities, announcement boundaries, step-free outage and replay controls.');
`,sandbox);
