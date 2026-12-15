const {chromium}=require('playwright'), fs=require('node:fs'),assert=require('node:assert/strict');
const phase=process.argv[2];assert(['before','after','control'].includes(phase));
const dir='artifacts/studio/'+phase;
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const results=[];
 for(const [device,width,height] of [['pc',1440,900],['mobile',393,852],['ipad',820,1180]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:device!=='pc',isMobile:device!=='pc',reducedMotion:'reduce'});
  // Re-run the original renderer after the latest measurements without overwriting baseline evidence.
  if(phase==='control'){
   const dir='../../work/base/web';
   for(const name of ['index.html','dc-chunks','datacenter-entry.js','bayface-model.js','x4-hardware.js'])assert(fs.existsSync(dir+'/'+name),name);
   await p.route('http://127.0.0.1:8080/**',route=>{
    const path=new URL(route.request().url()).pathname;
    const file=dir+(path==='/'?'/index.html':path);
    return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.continue();
   });
  }
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8080/?debug=dc&layout=demo&samples=1&view=aisle');
  await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
  for(const [room,year] of [['datacenter',2026],['datacenter',2126],['museum',2126],['museum',2026]]){
   await p.evaluate(async room=>{const w=window.__UTS_WORLD__;if(w.currentArea()!==room||!w.isWalking())await w.visitCampus(room,true);await w.assetsReady(4000);w.renderReady()},room);
   if(await p.evaluate(()=>window.__UTS_WORLD__.snapshot().year)!==year)await p.locator('#epochToggle')[device==='pc'?'click':'tap']();
   await p.waitForFunction(([room,y])=>window.__UTS_WORLD__.currentArea()===room&&window.__UTS_WORLD__.snapshot().year===y&&!document.getElementById('epochToggle').disabled,[room,year]);
   await p.waitForTimeout(950);
   const id=[device,room,year].join('-');
   await p.screenshot({path:dir+'/'+id+'.jpg',quality:92});
   const metrics=await p.evaluate(async()=>{
    const w=window.__UTS_WORLD__,ts=[];
    for(let i=0;i<72;i++){await new Promise(requestAnimationFrame);w.renderReady();ts.push(performance.now())}
    const dt=ts.slice(12).map((t,i)=>t-ts[i+11]).sort((a,b)=>a-b);
    const {calls,triangles,textures,geometries}=w.museumStats();
    return {fps:60000/(ts[71]-ts[11]),p95:dt[56],calls,triangles,textures,geometries,pose:w.snapshot().interior.position,overflow:document.documentElement.scrollWidth-innerWidth}
   });
   results.push({id,width,height,...metrics,errors:[...errors]});console.log(id,metrics.fps,metrics.calls,errors);
   fs.writeFileSync(dir+'/metrics.json',JSON.stringify(results,null,2));
  }
  await p.close();assert.deepEqual(errors,[]);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
