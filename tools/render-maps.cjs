// Standalone vector exports from the very same geometry and renderer as the UI.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const html=fs.readFileSync('AirportSim.html','utf8');
const DATA=JSON.parse(html.split('const DATA=')[1].split(';\n')[0]);
const src=['icons','model','map'].map(k=>fs.readFileSync('web/'+k+'.js','utf8')).join('\n');
fs.mkdirSync('maps',{recursive:true});
vm.runInNewContext(src+`
for(const [floor,t] of [['B1',717],['L1',735],['L2',760]]){
 const sid='NORMAL_DAY',route=DATA.routes[0],profile=DATA.profiles.P2;
 const ctx={sid,t,route,profile,floor,selected:'',snap:snapshot(sid,t),trip:replay({sid,route,profile,t}),
   mode:'realized',layers:{wait:true,queue:true,person:true,status:true,route:true}};
 const map=architecture(floor)+routeLayer(ctx)+Object.keys(F).filter(id=>F[id].floor_id===floor).map(id=>marker(id,ctx.snap.facilities[id],ctx)).join('')+traveler(ctx);
 const desc=floor+'   '+M.floors.find(f=>f.floor_id===floor).name;
 const out='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1680" height="1050" viewBox="0 0 1120 700" font-family="Arial, Noto Sans CJK SC, sans-serif">'+rect(0,0,1120,700,'#e6edf5')+
 group(0,60,map)+rect(0,0,1120,60,'#fff')+txt(32,30,'AeroSim   /   云港国际机场   T1      '+desc,21,ink,650,'start')+
 txt(1080,30,'模拟数据   ·   正常   ·   '+hm(t),16,ink,550,'end')+'</svg>';
 fs.writeFileSync('maps/'+floor+'.svg',out.replaceAll('<use href','<use xlink:href'));
}`,{DATA,fs});
