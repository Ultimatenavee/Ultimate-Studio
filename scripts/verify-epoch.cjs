const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const dir='artifacts/epoch/'+(process.env.UTS_TEST_URL?'published':'studio');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const fallback=process.argv.includes('--webgl');
 const b=await chromium.launch({
  ...(process.env.UTS_CHROMIUM?{executablePath:process.env.UTS_CHROMIUM}:{channel:'msedge'}),
  headless:true,args:fallback?['--disable-webgpu']:[]
 });
 try{
 for(const [name,width,height] of [['pc',1280,780],['phone',393,852],['ipad',1024,768]]){
  if(process.argv[2]&&name!==process.argv[2])continue;
  const p=await b.newPage({viewport:{width,height},hasTouch:name!=='pc',isMobile:name!=='pc'}),errors=[],old=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,355))});
  p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.log(e.text().slice(0,450))}});
  p.on('request',r=>{if(/\/assets\/(ayothaya|sirin|ragnarok)/i.test(r.url()))old.push(r.url())});
  const base=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
  let unfreeze,assetHeld=false;
  const pause=new Promise(resolve=>{unfreeze=resolve});
  if(process.argv.includes('--delay'))await p.route('**/assets/datacenter/floor-normal.webp*',async route=>{
   assetHeld=true;await pause;await route.continue();
  });
  await p.goto(base+'?debug=dc',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(()=>window.__UTS_WORLD__||document.getElementById('loadStatus')?.textContent.includes('ไม่สำเร็จ'),null,{timeout:60000});
  const shot=async phase=>{await p.waitForTimeout(350);await p.screenshot({path:dir+'/'+name+'-'+phase+'.jpg',quality:91})};
  if(process.argv.includes('--delay')){
   assert(assetHeld);
   assert.equal(await p.evaluate(()=>document.getElementById('fallback').hidden),true);
   unfreeze();await p.evaluate(()=>window.__UTS_WORLD__.assetsReady(3500));
  }
  const backend=await p.locator('#viewport canvas[data-renderer]').getAttribute('data-renderer');
  if(name==='pc')assert.equal(backend,fallback?'webgl2':'webgpu');
  await shot('start');
  console.log(name,await p.evaluate(()=>window.__UTS_WORLD__?.currentArea()||document.getElementById('loadStatus')?.textContent));
  assert.equal(await p.evaluate(()=>window.__UTS_WORLD__?.currentArea()),'datacenter');
  assert.equal(await p.locator('#epochToggle').count(),1);
  {
   const pose=()=>p.evaluate(()=>{const {position,rotation,fov,walking,selected}=window.__UTS_WORLD__.snapshot().interior;return {position,rotation,fov,walking,selected}});
   const before=await pose();
   const phases=await p.evaluateHandle(()=>{
    const list=[];
    const watcher=new MutationObserver(()=>{const stage=document.body.dataset.epochStage;if(stage)list.push(stage);else watcher.disconnect()});
    watcher.observe(document.body,{attributes:true,attributeFilter:['data-epoch-stage']});return list;
   });
   await p.click('#epochToggle',{timeout:5000});
   if(name==='pc'){
    const phase=which=>p.waitForFunction(x=>document.body.dataset.epochStage===x,which);
    await phase('rise');await p.waitForTimeout(410);await shot('rise');
    await phase('sky');await p.waitForTimeout(630);await shot('hole');
    await phase('wave');await p.waitForTimeout(780);await shot('wave');
   }
   await p.waitForFunction(()=>document.getElementById('epochToggle').getAttribute('aria-pressed')==='true'&&!document.getElementById('epochToggle').disabled);
   await shot('future');
   assert.deepEqual(await phases.jsonValue(),['rise','sky','return','wave']);
   assert.deepEqual(await pose(),before);
   console.log(name,'sky, depth wave and camera restore verified');
   await p.emulateMedia({reducedMotion:'reduce'});await p.keyboard.press('t');
   await p.waitForFunction(()=>document.getElementById('epochToggle').getAttribute('aria-pressed')==='false');
   if(name==='pc'){
    await p.emulateMedia({reducedMotion:'no-preference'});
    await p.evaluate(()=>{const m=document.getElementById('motion');if(!m.checked)m.click()});
    await p.keyboard.press('t');await p.waitForFunction(()=>document.body.dataset.epochStage==='rise');
    await p.keyboard.press('Escape');
    await p.waitForFunction(()=>document.body.dataset.year==='2126'&&!document.body.dataset.epochStage);
    assert.deepEqual(await pose(),before);
    await p.emulateMedia({reducedMotion:'reduce'});await p.keyboard.press('t');
    await p.waitForFunction(()=>document.body.dataset.year==='2026');
    console.log('Keyboard T, Escape skip and reduced motion restored the same camera');
   }
   await p.evaluate(()=>window.__UTS_WORLD__.visitCampus('museum',true));
   await shot('museum');
   await p.evaluate(()=>window.__UTS_WORLD__.visitCampus('datacenter',false));
   await shot('overview');
  }
  assert.deepEqual(old.slice(0,3),[]);assert.deepEqual(errors,[]);
  await p.close();
 }
 }finally{await b.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
