const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const key='ultimate-datacenter-design-v1-empty',dir='artifacts/studio/after/';
const rack={id:'R01',name:'Cisco',units:42,x:-4,z:-6,zone:'network',rotation:0,items:[]};
const mobile=process.argv.includes('--mobile'),tablet=process.argv.includes('--ipad');
const viewport=mobile?{width:393,height:852}:tablet?{width:820,height:1180}:{width:1440,height:900};
(async()=>{
 fs.mkdirSync(dir,{recursive:true});
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const p=await browser.newPage({viewport,hasTouch:tablet||mobile,isMobile:tablet||mobile}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(12000);
 const pick=sel=>mobile||tablet?p.tap(sel):p.click(sel);
 const ready=()=>p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
 const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)).racks[0].items,key);
 async function pose(){
  await p.evaluate(async fov=>{
   const w=window.__UTS_WORLD__,s=w.snapshot();
   Object.assign(s.interior,{position:[-4,1.388,-4.43],target:[-4,1.388,-5.55],rotation:[0,0,0,'YXZ'],walking:false,autoRotate:false,overviewMode:false,rackEditing:false,fov});
   await w.restore(s);await w.assetsReady(3000);w.renderReady();
  },mobile?59:tablet?45:36);
 }
 try{
  await p.addInitScript(({key,rack})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({racks:[rack],noSamples:true}))},{key,rack});
  await p.goto('http://127.0.0.1:8080/?debug=dc&layout=empty&view=aisle');
  await ready();await pose();
  for(const [num,u] of [['3925',29],['3945',23]]){
   if(!await p.isVisible('#librarySearch'))await pick('#toggleLibrary');
   await p.fill('#librarySearch',num);
   const selector='#deviceLibraryItems [data-model="cisco-'+num+'"]';
   assert(await p.locator(selector+' img').evaluate(async im=>{await im.decode();return im.naturalWidth>0}));
   await pick(selector);
   await p.waitForSelector('.dv-canvas canvas');
   assert.equal(await p.innerText('.dv-device h2'),'Cisco '+num);
   await pick('.dv-place');await p.fill('#placeU',String(u));await pick('#placeConfirm');
   await p.waitForFunction(([k,id])=>JSON.parse(localStorage.getItem(k)).racks[0].items.some(m=>m.model===id),[key,'cisco-'+num]);
   console.log('Installed',num);
  }
  if(await p.isVisible('#librarySearch'))await pick('#toggleLibrary');
  const items=await state();
  assert.equal(items.length,2);
  const device=id=>items.find(x=>x.model==='cisco-'+id);
  assert.equal(device(3925).u,29);assert.equal(device(3945).u,23);
  for(const x of items)assert.equal(x.size,3);
  const connect=async(port,medium,label)=>{
   await pick('#cablingOpen');await pick('#dcWireForm');await p.waitForSelector('#aUnit');
   for(const [side,n] of [['a',3925],['b',3945]]){
    await p.selectOption('#'+side+'Unit',device(n).id);
    await p.selectOption('#'+side+'Port','gigabitethernet0-'+port);
   }
   await p.selectOption('#wireMedium',medium);
   await p.selectOption('#wireRate','1000');
   await p.fill('#wireLabel',label);
   if(medium==='os2'){
    await pick('[data-optical] summary');
    await p.selectOption('[data-optic=a]','optic-lx');
    await p.selectOption('[data-optic=b]','optic-lx');
    await p.fill('[data-distance]','25');
   }
   await pick('#wireSave');await p.waitForSelector('#wireCsv');
   assert((await p.innerText('#patchStudio')).includes(label));
   await pick('#patchClose');
  };
  await connect('1-s','os2','FIBER-01');
  await connect('2-r','cat6a','LAN-02');
  const stored=await state();
  const leads=stored.flatMap(i=>i.patchLeads||[]);
  assert.equal(leads.length,2);
  assert(leads.every(l=>l.path==='right'));
  assert.equal(leads.find(l=>l.label==='FIBER-01').optics.distance,25);
  await p.reload();await ready();await pose();
  assert.deepEqual(await state(),stored);
  await p.mouse.move(20,440);await p.waitForTimeout(1200);
  await p.screenshot({path:dir+'isr-rack-'+viewport.width+'.jpg',quality:96});
  assert.deepEqual(errors,[]);console.log('PASS ISR placement, copper, optical pair and reload',viewport.width);
 }catch(e){
  await p.screenshot({path:'artifacts/isr-fail-'+viewport.width+'.jpg'});
  console.log((await p.innerText('body')).slice(-320));throw e;
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
