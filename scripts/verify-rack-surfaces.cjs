// Pin the same lens on three real placements, plus the complete library in one test hall.
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const devices=require('../src/datacenter/devices.json');
const phase=process.argv[2]||'now';assert.match(phase,/^[a-z0-9-]+$/);
const dir='artifacts/epoch/'+phase;fs.mkdirSync(dir,{recursive:true});
const base=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
const rows=[[0,2,4,3,1,5,6],[7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22],[23,24,25,26,27,28,29,30,31,32],[33,34,35],[36,37,38,39]];
const racks=rows.map((row,i)=>{
 let next=35;
 return {id:'R0'+(i+1),name:'Test '+i,zone:'network',units:42,rotation:0,x:-4+i*1.6,z:-6,items:row.map((n,j)=>{
  const m=devices[n];next-=m.u;
  return {id:'e'+n,name:m.name,model:m.id,u:next,size:m.u};
 })};
});
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await b.newPage({viewport:{width:1440,height:960}}),errors=[];
 p.on('pageerror',e=>errors.push(String(e)));p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,200))});
 await p.addInitScript(data=>localStorage.setItem('ultimate-datacenter-design-v1-empty',JSON.stringify({racks:data})),racks);
 await p.goto(base+'?room=datacenter&layout=empty&debug=ayothaya&view=aisle');
 await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
 await p.evaluate(()=>window.__UTS_WORLD__.assetsReady());
 const stats=[];
 for(const [i,r] of racks.entries()){
  for(const rear of [false,true]){
   const pose=[r.x,1.5,rear?-7.61:-4.69,rear?Math.PI:0,i===4||i===2?-.105:.03,i===4||i===2?65:33];
   await p.evaluate(async a=>{const w=window.__UTS_WORLD__,s=w.snapshot();Object.assign(s.interior,{position:a.slice(0,3),rotation:[a[4],a[3],0,'YXZ'],fov:a[5],walking:true,rackEditing:false});await w.restore(s);w.renderReady();},pose);
   await p.waitForTimeout(165);
   const {image,...info}=await p.evaluate(()=>{
    const w=window.__UTS_WORLD__;w.renderReady();const c=[...document.querySelectorAll('canvas')].find(c=>c.getBoundingClientRect().width>180&&c.checkVisibility({visibilityProperty:true})&&c.getContext('webgl2'));
    const {calls,triangles}=w.museumStats();
    return {image:c.toDataURL().split(',')[1],calls,triangles,width:c.width,height:c.height};
   });
   fs.writeFileSync(dir+'/'+i+'-'+(rear?'rear':'front')+'.png',Buffer.from(image,'base64'));stats.push(info);
  }
 }
 fs.writeFileSync(dir+'/stats.json',JSON.stringify(stats));console.log(stats.slice(0,2));assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
