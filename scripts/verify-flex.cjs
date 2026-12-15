const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
require('../web/x4-hardware.js');
const hw=globalThis.UTS_X4,key='ultimate-datacenter-design-v1-empty',dir='artifacts/pic/';
const boards=[hw.lpu,hw.lpu,hw.lpu,'',hw.mpu,hw.mpu];
const rack={id:'R01',name:'Demo',units:42,x:-4,z:-6,zone:'network',rotation:0,items:[
 {id:'multi',model:hw.model,name:'X4',size:10,u:29,x4:hw.reference,boards}
]};
const tablet=process.argv.includes('--ipad'),touch=tablet||process.argv.includes('--touch');
(async()=>{
 fs.mkdirSync(dir,{recursive:true});
 const viewport=tablet?{width:820,height:1180}:touch?{width:393,height:852}:{width:1440,height:960};
 const browser=await chromium.launch({channel:'msedge'});
 const p=await browser.newPage({viewport,hasTouch:touch,isMobile:touch}),errors=[];
 const shot=name=>p.screenshot({path:dir+name+'-'+viewport.width+'.jpg',quality:94});
 const click=sel=>touch?p.tap(sel):p.click(sel);
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,170))});
 p.setDefaultTimeout(12000);
 try{
  await p.addInitScript(({key,rack})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({racks:[rack],noSamples:true}))},{key,rack});
  await p.goto((process.env.UTS_TEST_URL||'http://127.0.0.1:8080/')+'?debug=dc&layout=empty&view=aisle',{timeout:60000,waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
  await p.evaluate(async()=>{const w=window.__UTS_WORLD__;w.frontDevice(0,'multi');await w.assetsReady(3000);w.renderReady()});
  await p.waitForTimeout(700);
  const point=await p.evaluate(()=>{const f=window.__UTS_WORLD__.deviceProjection(0,'multi'),b=document.querySelector('#viewport').getBoundingClientRect();const [x,y]=f(.5,.5);return [b.x+x,b.y+y]});
  if(touch)await p.touchscreen.tap(...point);else await p.mouse.click(...point);
  const ten='[data-add-pic="'+hw.ten+'"]',hundred='[data-add-pic="'+hw.hundred+'"]';
  const left='[data-pic-cell="4/0"]',right='[data-pic-cell="4/1"]';
  const expect=async sku=>{
   await p.waitForFunction(([k,s])=>JSON.parse(localStorage.getItem(k)).racks[0].items[0].boards[3]===s,[key,sku]);
   const item=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).racks[0].items[0],key);
   assert.deepEqual(item.boards,[...boards.slice(0,3),sku,...boards.slice(4)]);
   assert.deepEqual(item.x4,{...hw.reference,version:hw.versions[7]});
   await p.waitForTimeout(300);
  };
  await p.waitForSelector('[data-lpuf-blocked]');
  assert.equal(await p.locator('[data-add-pic],[data-install-lpuf]').count(),0);
  await p.selectOption('[data-x4-version]',hw.versions[7]);
  await p.waitForSelector('[data-install-lpuf]');
  assert.equal(await p.locator('[data-install-lpuf]').count(),3);
  assert.equal(await p.locator('[data-add-pic]').count(),0);
  await shot('lpuf');
  await click('[data-install-lpuf="X4-03050LCT"]');await expect('LPF-03050LCT-0-0');
  await click(ten);
  assert.equal(await p.locator('[data-pic-cell].pic-target').count(),2);
  await shot('choose');await click(left);await expect('LPF-03050LCT-G-0');
  await click(hundred);await click(right);await expect('LPF-03050LCT-G-Q');await shot('fitted');
  await click(left);
  if(touch)await click('[data-remove-pic]');else await p.keyboard.press('Delete');
  await expect('LPF-03050LCT-0-Q');
  await click(ten);await click(left);await expect('LPF-03050LCT-G-Q');
  await p.selectOption('[data-x4-version]',hw.reference.version);
  await expect('LPF-03050LCT-G-Q');
  await p.reload({waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
  await expect('LPF-03050LCT-G-Q');assert.deepEqual(errors,[]);
  console.log('PASS X4 3 fixed LPUs, PIC 4/0 + 4/1, remove, restore and reload',viewport.width);
 }catch(e){await shot('err');throw e}
 finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,520));process.exitCode=1});
