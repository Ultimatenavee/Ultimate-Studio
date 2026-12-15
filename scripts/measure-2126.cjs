const {chromium}=require('playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true}),results=[];
 const base='../../work/base/web';
 assert(fs.existsSync(base+'/datacenter-entry.js'));
 try{
  for(const version of ['current','baseline','baseline','current']){
   const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   // Match interception and browser cache settings between both versions.
   await p.route('http://127.0.0.1:8080/**',route=>{
    const path=new URL(route.request().url()).pathname;
    const file=base+(path==='/'?'/index.html':path);
    return version==='baseline'&&fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.continue();
   });
   await p.goto('http://127.0.0.1:8080/?debug=dc&layout=demo&samples=1&view=aisle');
   await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter');
   await p.evaluate(async()=>{const w=window.__UTS_WORLD__;if(!w.isWalking())await w.visitCampus('datacenter',true);await w.assetsReady(4000);w.renderReady()});
   if(await p.evaluate(()=>window.__UTS_WORLD__.snapshot().year)!==2126)await p.click('#epochToggle');
   await p.waitForFunction(()=>window.__UTS_WORLD__.snapshot().year===2126&&!document.getElementById('epochToggle').disabled);
   await p.waitForTimeout(2500);
   const metrics=await p.evaluate(async()=>{
    const w=window.__UTS_WORLD__,ts=[];
    for(let i=0;i<301;i++){await new Promise(requestAnimationFrame);w.renderReady();ts.push(performance.now())}
    const samples=ts.slice(61).map((t,i)=>t-ts[i+60]).sort((a,b)=>a-b);
    return {pose:w.snapshot().interior.position,fps:240000/(ts[300]-ts[60]),p95:samples[227],frames:samples.length};
   });
   assert.deepEqual(errors,[]);
   if(results.length)assert.deepEqual(metrics.pose,results[0].pose);
   results.push({version,...metrics});console.log(version,metrics.fps,metrics.p95);await p.close();
  }
  fs.writeFileSync('artifacts/studio/pc-2126.json',JSON.stringify(results,null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
