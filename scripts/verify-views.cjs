const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const url='http://127.0.0.1:8080/?debug=dc&layout=empty';
(async()=>{
 const browser=await chromium.launch({channel:'msedge'});
 try{
 for(const phase of ['before','after']){
  const p=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);
  if(phase==='before')await p.route('**/*',route=>{
   const u=new URL(route.request().url());
   const file='../../work/base/web'+(u.pathname==='/'?'/index.html':u.pathname);
   return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.continue();
  });
  const shot=async name=>{await p.waitForTimeout(950);await p.screenshot({path:'artifacts/studio/'+phase+'/'+name+'.jpg',quality:96})};
  await p.goto(url+'&device=huawei-ne8000-f1a&face=front');
  await p.waitForSelector('.dv-canvas canvas');await shot('f1a');
  await p.click('[data-view=perspective]');await shot('angle');
  if(phase==='after'){
   const key='ultimate-datacenter-design-v1-empty';
   const rack={name:'Router',id:'R01',units:42,x:-4,z:-6,zone:'network',rotation:0,items:[{id:'PE1',name:'PE1',model:'huawei-ne8000-x4',u:20,size:10}]};
   await p.evaluate(({key,rack})=>localStorage.setItem(key,JSON.stringify({racks:[rack],noSamples:true})),{key,rack});
   await p.goto(url);await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter');
   await p.click('#cablingOpen');await p.click('#dcWireForm');await p.click('[data-tab=boards]');
   await p.selectOption('[data-slot="1"]','X4-03050BDK');
   assert.match(await p.innerText('#slotCount'),/20 พอร์ต/);
   await p.click('#peApply');await p.waitForFunction(()=>document.querySelector('#patchStudio output').textContent.includes('ปรับการ์ด'));
   await shot('x4new');await p.reload();await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter');
   assert.equal(await p.evaluate(key=>JSON.parse(localStorage.getItem(key)).racks[0].items[0].boards[0],key),'X4-03050BDK');
  }
  assert.deepEqual(errors,[]);console.log('PASS',phase,'Device Viewer',phase==='after'?'and X4 BOM restored':'');await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
