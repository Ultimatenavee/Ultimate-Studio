const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const base=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
const dir='artifacts/pe/'+(process.env.UTS_TEST_URL?'live':'after');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
 for(const [name,width,height] of [['pc',1280,780],['phone',393,852],['ipad',1024,768]]){
  if(process.argv[2]&&process.argv[2]!==name)continue;
  const p=await b.newPage({viewport:{width,height},hasTouch:name!=='pc',isMobile:name!=='pc'}),errors=[];
  p.on('requestfailed',r=>console.log(r.failure()?.errorText,r.url().slice(-120)));
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,230))});
  p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.error(e.text().slice(0,600))}});
  await p.goto(base+'?debug=dc&layout=empty',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(()=>window.__UTS_WORLD__,null,{timeout:60000});
  const shot=async phase=>{await p.waitForTimeout(270);await p.screenshot({path:dir+'/'+name+'-'+phase+'.jpg',quality:94})};
  const world=fn=>p.evaluate(fn);
  await p.keyboard.press('l');
  await p.click('#libraryExplore',{timeout:6000});
  await p.waitForFunction(()=>window.__UTS_WORLD__.currentArea()==='museum'&&window.__UTS_WORLD__.isWalking());
  assert(!await p.isVisible('#deviceLibrary'));
  await world(()=>window.__UTS_WORLD__.assetsReady(2500));
  await shot('library');
  assert(await p.isVisible('#epochToggle'));
  assert(!await p.isVisible('#cablingOpen'));
  assert(!await p.isVisible('#visitPond'));
  const sound=()=>world(()=>window.__UTS_WORLD__.soundStats());
  async function move(key,ms=860){await p.keyboard.down(key);await p.waitForTimeout(ms);await p.keyboard.up(key);await p.waitForTimeout(400)}
  if(name==='pc'){
   await move('w');console.log('dry',await sound());assert((await sound()).count>0);
   await p.click('#dcAudio');const n=(await sound()).count;await move('s');assert.equal((await sound()).count,n);await p.click('#dcAudio');
  }
  const pose=()=>world(()=>{const {position,rotation,fov,walking}=window.__UTS_WORLD__.snapshot().interior;return {position,rotation,fov,walking}});
  await p.waitForTimeout(650);const before=await pose();
  await p.click('#epochToggle',{timeout:5000});
  if(name==='pc'){
   await p.waitForFunction(()=>document.body.dataset.epochStage==='sky');await p.waitForTimeout(740);await shot('library-sky');
   await p.waitForFunction(()=>document.body.dataset.epochStage==='wave');await p.waitForTimeout(650);await shot('library-wave');
  }
  await p.waitForFunction(()=>document.body.dataset.year==='2126'&&!document.getElementById('epochToggle').disabled);
  const after=await pose();
  assert(after.position.every((v,i)=>Math.abs(v-before.position[i])<.001));
  assert.deepEqual({...after,position:before.position},before);
  await shot('library-2126');
  const stats=await world(()=>window.__UTS_WORLD__.museumStats());
  console.log(name,stats.year,stats.fish,stats.garden);
  assert(stats.garden&&stats.year===2126&&stats.fish>=9);
  await p.click('#visitPond',{timeout:4800});
  await shot('library-pond');
  if(name==='pc'){
   await p.waitForFunction(()=>window.__UTS_WORLD__.soundStats().water,null,{timeout:7500});
   await move('s',1100);console.log('wet',await sound());assert((await sound()).splashes>0);
   assert(await world(()=>window.__UTS_WORLD__.focusExhibit('huawei-ne8000-m8')));
   await p.waitForFunction(()=>window.__UTS_WORLD__.museumStats().detail>0);
   await p.waitForTimeout(500);await shot('library-detail');
  }
  await world(()=>window.__UTS_WORLD__.visitCampus('datacenter',true));
  assert((await world(()=>window.__UTS_WORLD__.stationStats())).fish>=9);
  await p.click('#visitPond',{timeout:4800});await shot('dc-pond');
  assert(await world(()=>[...document.querySelectorAll('.dc-tools button:not([hidden]),.walk-minimap-heading button')].every(el=>{
   const b=el.getBoundingClientRect();
   return !b.width||el.contains(document.elementFromPoint(b.x+b.width*.5,b.y+b.height*.5));
  })),'A toolbar or minimap control is covered');
  await world(()=>window.__UTS_WORLD__.visitCampus('museum',true));
  await p.emulateMedia({reducedMotion:'reduce'});
  await p.keyboard.press('t');
  await p.waitForFunction(()=>document.body.dataset.year==='2026');
  assert(!await p.isVisible('#visitPond'));
  assert(!(await world(()=>window.__UTS_WORLD__.museumStats())).garden);
  assert.deepEqual(errors.slice(0,1),[]);await p.close();console.log(name,'OK');
 }
 }finally{await b.close()}
})().catch(e=>{console.error(String(e.stack).slice(-740));process.exitCode=1});
