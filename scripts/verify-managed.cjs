const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const phase=process.argv[2]||'after',dir='artifacts/studio/'+(phase==='clearance'?'before':phase);
fs.mkdirSync(dir,{recursive:true});
const key='ultimate-datacenter-design-v1-empty';
const unit=(id,model,u,size=1)=>({id,name:id,model,u,size});
const one=unit('SW1','huawei-s5731-s48t4x',30),two=unit('SW2',one.model,26);
one.patchLeads=Array.from({length:24},(_,i)=>({
 id:'l-'+(i+1),label:'LAN-'+(i+1),path:i%12<6?'left':'right',medium:'cat6a',color:i%3?'#339ce3':'#41bcf1',slack:.6,speed:1000,
 a:{device:'SW1',port:'ge'+(i+1)},b:{device:'SW2',port:'ge'+(i+1)}
}));
const rack={id:'R01',name:'Network',units:42,x:-4,z:-6,zone:'network',rotation:0,items:[one,two,unit('Telco','telco-t-marc-340',33),unit('IXR','nokia-7250-ixr-6',15,7),unit('M12','huawei-osn9800-m12',3,8),unit('M14','huawei-ne8000-m14',37,5)]};
(async()=>{
 const browser=await chromium.launch({channel:'msedge'});
 try{
 const mobile=process.argv.includes('--mobile');
 const p=await browser.newPage(mobile?{viewport:{width:393,height:852},isMobile:true,hasTouch:true}:{viewport:{width:1440,height:900}});
 p.setDefaultTimeout(14000);const errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,480))});
 if(phase==='before')await p.route('**/*',route=>{
  const url=new URL(route.request().url());
  const file='../../work/base/web'+(url.pathname==='/'?'/index.html':url.pathname);
  return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.continue();
 });
 await p.addInitScript(({key,rack})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({racks:[rack,{...rack,id:'R02',x:-2,items:[{id:'R6D',name:'R6D',model:'nokia-7250-ixr-r6d',size:4,u:30},{id:'M24',name:'M24',model:'huawei-osn9800-m24',size:17,u:9}]}],noSamples:true}))},{key,rack});
 await p.goto('http://127.0.0.1:8080/?debug=dc&layout=empty&view=aisle');
 const ready=()=>p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:65000});
 await ready();
 const snap=()=>p.evaluate(()=>window.__UTS_WORLD__.snapshot().interior);
 const pose=async()=>p.evaluate(async()=>{
  const w=window.__UTS_WORLD__,s=w.snapshot();
  Object.assign(s.interior,{position:[-4,1.42,-4.41],rotation:[0,0,0,'YXZ'],walking:false,autoRotate:false,overviewMode:false,rackEditing:false,fov:34,target:[-4,1.42,-5.45]});
  await w.restore(s);await w.assetsReady(3500);w.renderReady();
 });
 const shot=async name=>{await p.waitForTimeout(500);await p.screenshot({path:dir+'/'+name+'.jpg',quality:95})};
 const waitIdle=()=>p.waitForSelector('#patchStudio:not([aria-busy])');
 const mapTest=async()=>{
  const pick=sel=>mobile?p.tap(sel):p.click(sel);
  const bay=n=>'[data-bay="'+n+'"]';
  await p.selectOption('#peDevice','M24');
  await pick('[data-board="S2N504"]');
  assert.equal(await p.locator('.iu-layout .target').count(),20);
  await pick(bay(6));assert.match(await p.innerText('.iu-info'),/ไม่ได้/);
  await pick(bay(13));await waitIdle();
  assert.equal(await p.locator(bay(13)).count(),0);
  await pick(bay(1));await pick(bay(4));await waitIdle();
  assert.equal(await p.locator(bay(13)).count(),1);
  assert.match(await p.innerText(bay(4)),/S2N504/);
  await p.fill('#iuIdentity','BKK-M24');await pick('#iuIdSave');await waitIdle();
  await pick('[data-board="G3CXCS"]');await pick(bay(6));await waitIdle();
  await pick('[data-board="G4CXP"]');await pick(bay(71));await waitIdle();
  await pick('[data-board="G2DAP"]');await pick(bay(17));await waitIdle();
  await pick(bay(17));if(mobile)await pick('#iuRemove');else await p.keyboard.press('Delete');await waitIdle();
  await pick('[data-board="G2DAP"]');
  assert.equal(await p.locator(bay(6)+'.target').count(),0);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await shot(mobile?'mobile-iu':'m24');
  await p.selectOption('#peDevice','R6D');
  for(const [i,sku] of ['MDA5','MDA2Q16S','MDA400Q','MDA20S','MDA18S','MDA10F'].entries())await p.selectOption('[data-slot="'+(i+1)+'"]',sku);
  assert.match(await p.innerText('#slotCount'),/73/);
  await pick('#peApply');await waitIdle();
  await shot(mobile?'mobile-r6d':'r6d');
  const current=await p.evaluate(key=>JSON.parse(localStorage.getItem(key)).racks[1].items,key);
  assert.equal(current.find(x=>x.id==='R6D').boards[2],'MDA400Q');
  assert.equal(current.find(x=>x.id==='M24').subrackId,'BKK-M24');
  assert.deepEqual(current.find(x=>x.id==='M24').cards.map(c=>c.slot),[4,6,71]);
  console.log('PASS M24 full-height move, subrack, remove and six R6d adapters',mobile?'touch':'mouse');
 };
 await pose();
 if(mobile){
  await p.tap('#cablingOpen');await p.tap('#dcWireForm');await p.tap('[data-tab=boards]');
  await mapTest();assert.deepEqual(errors,[]);return;
 }
 if(phase!=='before'){
  await shot('cabinet');
  await p.evaluate(async()=>{
   const w=window.__UTS_WORLD__,s=w.snapshot();
   Object.assign(s.interior,{position:[-3.29,1.58,-4.85],target:[-4,1.42,-5.49],fov:35});
   await w.restore(s);w.renderReady();
  });
  await shot('cabinet-angle');
  if(phase==='clearance')return;
  await pose();
 }
 await shot('dense');
 if(phase==='after'){
  await p.mouse.move(366,560);await p.waitForTimeout(350);
  await p.waitForSelector('#dcCableHint:not([hidden])');await shot('hover');
  await p.mouse.move(106,530);await p.waitForTimeout(250);assert(!await p.isVisible('#dcCableHint'));
 }
 await p.click('#cablingOpen');await p.click('#dcWireForm');await p.waitForSelector('#aUnit');
 await shot('wiring');await p.click('[data-tab=boards]');await shot('modules');
 if(phase==='before')return;
 await p.selectOption('#peDevice','M14');
 assert(await p.locator('[data-slot="1"] option[value="CR5DE2NE4X14"]').evaluate(o=>o.disabled));
 assert(!await p.locator('[data-slot="7"] option[value="CR5DE2NE4X14"]').evaluate(o=>o.disabled));
 await p.click('#peMixed');assert.match(await p.innerText('#slotCount'),/60/);
 await shot('pic-mixed');await p.click('#peApply');
 await p.waitForFunction(()=>document.querySelector('#patchStudio output').textContent.includes('ปรับการ์ด'));
 await p.click('#patchClose');
 await p.evaluate(async()=>{const w=window.__UTS_WORLD__,s=w.snapshot();
  Object.assign(s.interior,{position:[-4,1.90,-4.52],target:[-4,1.90,-5.55],fov:20});
  await w.restore(s);await w.assetsReady(3000);w.renderReady();
 });await p.mouse.move(104,375);await shot('m14-rack');
 await pose();await p.click('#cablingOpen');await p.click('#dcWireForm');
 await p.waitForSelector('#aUnit');await p.click('[data-tab=boards]');
 await p.selectOption('#peDevice','IXR');
 await p.selectOption('[data-slot="1"]','IMM36');await p.selectOption('[data-slot="2"]','IMM48Q2');
 assert.match(await p.innerText('#slotCount'),/86/);await p.click('#peApply');
 await p.waitForFunction(()=>document.querySelector('#patchStudio output').textContent.includes('ปรับการ์ด'));
 await shot('nokia');
 await p.selectOption('#peDevice','M12');await p.selectOption('[data-iu="73"]','AUX');
 await p.waitForFunction(()=>document.querySelector('#patchStudio output').textContent.includes('บันทึกแผน'));
 await shot('dwdm');await mapTest();
 await p.click('[data-tab=connect]');await p.selectOption('#aUnit','IXR');await p.selectOption('#bUnit','SW1');
 await p.selectOption('#bPort','x1');
 await p.locator('[data-optical] summary').click();
 await p.selectOption('[data-optic=a]','optic-lr100');await p.selectOption('[data-optic=b]','optic-lr');
 await p.fill('[data-distance]','100');await shot('optics');
 await p.selectOption('#bUnit','IXR');await p.selectOption('#aUnit','SW1');
 await p.selectOption('#aPort','x1');await p.selectOption('#bUnit','SW2');await p.selectOption('#bPort','x1');
 await p.selectOption('#wireMedium','os2');await p.selectOption('[data-optic=a]','optic-lr');
 await p.selectOption('[data-optic=b]','optic-sr');await p.click('#wireSave');
 await p.waitForFunction(()=>document.querySelector('#patchStudio output').textContent.includes('MMF'));
 await p.selectOption('[data-optic=b]','optic-lr');await p.click('#wireSave');
 await p.waitForSelector('#wireCsv');assert.match(await p.innerText('#patchStudio'),/SFP-10G-LR/);
 await p.click('#patchClose');
 await p.reload();await ready();
 const state=await p.evaluate(key=>JSON.parse(localStorage.getItem(key)).racks[0].items,key);
 assert.equal(state.find(x=>x.id==='M14').boards[6],'CR5DE2NE4X14');
 assert.equal(state.find(x=>x.id==='M12').cards[0].board,'AUX');
 assert.equal(state.find(x=>x.id==='IXR').boards[1],'IMM48Q2');
 assert.equal(state.find(x=>x.id==='SW1').patchLeads.length,25);
 assert.equal(state.find(x=>x.id==='SW1').patchLeads.at(-1).optics.distance,100);
 for(const [name,x,y,fov] of [['ixr',-4,.968,28],['r6d',-2,1.57,20],['m24',-2,.923,52],['m12',-4,.456,29]]){
  await p.evaluate(async([x,y,fov])=>{
   const w=window.__UTS_WORLD__,s=w.snapshot();
   Object.assign(s.interior,{position:[x,y,-4.52],target:[x,y,-5.55],rotation:[0,0,0,'YXZ'],walking:false,autoRotate:false,overviewMode:false,rackEditing:false,fov});
   await w.restore(s);await w.assetsReady(3500);w.renderReady();
  },[x,y,fov]);
  await p.mouse.move(104,375);await shot(name+'-rack');
 }
 await p.evaluate(async()=>{const w=window.__UTS_WORLD__;if(!w.isWalking())await w.visitCampus('datacenter',true)});
 await p.mouse.move(720,450);const start=await snap();
 await p.keyboard.down('Control');await p.waitForTimeout(480);const down=await snap();
 await p.mouse.wheel(0,-160);await p.waitForTimeout(300);const zoom=await snap();
 await p.mouse.wheel(0,160);await p.waitForTimeout(300);const back=await snap();await p.keyboard.up('Control');
 console.log('Ctrl',start.position,down.position,down.fov,zoom.fov,back.fov);
 assert(down.position[1]<start.position[1]);assert(zoom.fov<down.fov);assert(Math.abs(back.fov-down.fov)<.01);
 await p.keyboard.down('c');await p.keyboard.down('w');await p.waitForTimeout(440);await p.keyboard.up('w');await p.keyboard.up('c');
 assert((await snap()).position[1]<start.position[1]);
 assert.equal(p.isClosed(),false);assert.deepEqual(errors,[]);console.log('PASS 24 leads, Nokia, DWDM, reload, Ctrl wheel +/- and C+W');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
