const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const key='ultimate-datacenter-design-v1-empty',dir='artifacts/studio/after/';
const rack={id:'R01',name:'Metro',units:42,x:-4,z:-6,zone:'network',rotation:0,items:['A','B'].map((id,i)=>({id,name:id,model:'huawei-ne8000-f1a',size:1,u:29-4*i}))};
(async()=>{
 fs.mkdirSync(dir,{recursive:true});
 const browser=await chromium.launch({channel:'msedge'});
 try{
  for(const [width,height] of [[1440,900],[393,852],[820,1180]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000}),errors=[];
   p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));
   const ready=()=>p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:65000});
   const pick=sel=>width<1000?p.tap(sel):p.click(sel);
   const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)).racks[0].items[0].patchLeads||[],key);
   await p.addInitScript(({key,rack})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({racks:[rack],noSamples:true}))},{key,rack});
   await p.goto('http://127.0.0.1:8080/?debug=dc&layout=empty&view=aisle');await ready();
   await pick('#cablingOpen');await pick('#dcWireForm');
   for(const side of ['a','b']){
    await p.selectOption('#'+side+'Unit',side.toUpperCase());
    await p.selectOption('#'+side+'Port','25GE0/1/28');
   }
   await p.selectOption('#wireMedium','os2');
   await p.selectOption('#wireRate','25000');
   await pick('[data-optical] summary');
   for(const side of ['a','b'])await p.selectOption('[data-optic='+side+']','c25-lr');
   await p.fill('[data-distance]','6000');
   assert.match(await p.innerText('[data-verdict]'),/RS-FEC/);
   await p.selectOption('[data-fec]','rs');
   await p.fill('[data-loss=AB]','4.5');await p.fill('[data-loss=BA]','6.4');
   assert.match(await p.innerText('[data-verdict]'),/B → A.*0.1 dB/);
   await pick('#wireSave');assert.match(await p.innerText('#patchStudio output'),/B → A/);
   assert.deepEqual(await state(),[]);
   await p.fill('[data-loss=BA]','5.9');
   assert.match(await p.innerText('[data-verdict]'),/1.8 dB.*0.4 dB/);
   assert.doesNotMatch(await p.innerText('#patchStudio output'),/B → A/);
   await p.locator('[data-verdict]').scrollIntoViewIfNeeded();
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await p.screenshot({path:dir+'budget-'+width+'.jpg',quality:95});
   await pick('#wireSave');await p.waitForSelector('#wireCsv');
   const old=await state();
   assert.equal(old[0].optics.lossBA,5.9);
   const [dl]=await Promise.all([p.waitForEvent('download'),pick('#wireCsv')]);
   assert.match(fs.readFileSync(await dl.path(),'utf8'),/"RS-FEC","4.5","5.9"/);
   await pick('[data-edit="0"]');assert.equal(await p.inputValue('[data-loss=AB]'),'4.5');
   await p.fill('[data-loss=BA]','25');await pick('#wireSave');
   assert.deepEqual(await state(),old);
   await p.reload();await ready();assert.deepEqual(await state(),old);
   assert.deepEqual(errors,[]);
   console.log('PASS 25G RS-FEC, asymmetric loss checks, rollback, CSV and storage',width);
   await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
