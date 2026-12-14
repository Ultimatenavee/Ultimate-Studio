const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const dir='artifacts/epoch/'+(process.env.UTS_TEST_URL?'published':'studio');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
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
  await shot('start');
  console.log(name,await p.evaluate(()=>window.__UTS_WORLD__?.currentArea()||document.getElementById('loadStatus')?.textContent));
  assert.equal(await p.evaluate(()=>window.__UTS_WORLD__?.currentArea()),'datacenter');
  assert.equal(await p.locator('#epochToggle').count(),1);
  {
   await p.click('#epochToggle',{timeout:5000});
   if(name==='pc'){await p.waitForFunction(()=>!document.body.classList.contains('epoch-loading'));await p.waitForTimeout(2400);await shot('hole')}
   await p.waitForFunction(()=>document.getElementById('epochToggle').getAttribute('aria-pressed')==='true'&&!document.getElementById('epochToggle').disabled);
   await shot('future');
   await p.emulateMedia({reducedMotion:'reduce'});await p.keyboard.press('t');
   await p.waitForFunction(()=>document.getElementById('epochToggle').getAttribute('aria-pressed')==='false');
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
