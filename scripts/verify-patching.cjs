const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const devices=require('../src/datacenter/devices.json');
const dir='artifacts/epoch/'+(process.env.UTS_TEST_URL?'published':'studio');
fs.mkdirSync(dir,{recursive:true});
const device=(id,index,u)=>({id,model:devices[index].id,u,size:devices[index].u,name:devices[index].name});
const racks=[[device('switch',14,33),device('edge',0,31),device('pe',20,26),device('odf',devices.findIndex(d=>d.id==='odf-commscope-760241650'),23)],
 [device('core',22,22),device('sw',28,36)],[device('m14',21,25),device('x8a',33,1)]]
 .map((items,i)=>({items,id:'R0'+(i+1),name:'Rack '+(i+1),units:42,x:i===2?-4:-4+i*1.6,z:i===2?-2.4:-6,rotation:i===2?Math.PI:0,zone:'network'}));
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
  const p=await browser.newPage({viewport:{width:1370,height:890}}),errors=[];
  p.setDefaultTimeout(9000);
  p.on('pageerror',e=>{console.error(e.stack?.slice(0,445));errors.push(e.message)});
  p.on('console',e=>{if(e.type()==='error'){errors.push(e.text().slice(0,300));console.error(errors.at(-1))}});
  await p.addInitScript(data=>{const key='ultimate-datacenter-design-v1-empty';if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({racks:data}))},racks);
  const base=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
  const ready=()=>p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
  const click=s=>p.locator(s).click(),sel=(s,v)=>p.selectOption(s,v);
  const shot=async id=>{await p.waitForTimeout(240);await p.screenshot({path:dir+'/'+id+'.jpg',quality:94})};
  const patch=async()=>{await click('#cablingOpen');await click('#dcWireForm')},close=()=>click('#patchClose');
  const tab=id=>click('#patchStudio [data-tab="'+id+'"]');
  const at=(i,v)=>sel('[data-slot="'+i+'"]',v);
  const save=async()=>{await click('#wireSave');await p.waitForSelector('#wireCsv')};
  const pose=async()=>p.evaluate(async()=>{
   const w=window.__UTS_WORLD__,s=w.snapshot();
   Object.assign(s.interior,{position:[-4,1.505,-4.58],rotation:[0,0,0,'YXZ'],walking:true,rackEditing:false,fov:33});
   await w.restore(s);w.renderReady();
  });
  await p.goto(base+'?debug=dc&layout=empty&view=aisle',{timeout:60000});await ready();await pose();await patch();
  await sel('#aUnit','switch');await sel('#bUnit','edge');
  await p.fill('#wireLabel','LAN-001');await shot('connect');await save();
  await tab('boards');await sel('#peDevice','pe');
  await at(9,'CR8DIPU480C1');await at(10,'CR8DIPU480C1');
  await at(1,'CR5D00LAXF91');await at(2,'CR5D00E4XM25');await at(3,'CR5D0E5XMF94');await at(4,'CR5D0E5XMF94-40');
  assert.match(await p.innerText('#slotCount'),/16 พอร์ต/);await shot('boards');
  await click('#peApply');await p.waitForFunction(()=>document.querySelector('#patchStudio output').textContent.includes('ปรับการ์ด'));
  await tab('connect');await sel('#aUnit','pe');await sel('#bUnit','sw');
  await sel('#aPort','slot-3-CR5D0E5XMF94-0');
  await p.selectOption('#bPort',await p.locator('#bPort option').evaluateAll(os=>os.find(o=>o.textContent.includes('100G')).value));
  await p.fill('#wireLabel','CORE-100G');await save();
  await tab('boards');await sel('#peDevice','pe');await at(3,'');await click('#peApply');
  assert.match(await p.innerText('#patchStudio output'),/CORE-100G/);
  await tab('list');await click('[data-edit="0"]');await p.fill('#wireLabel','LAN-002');await save();await shot('labels');
  await p.evaluate(()=>{Object.defineProperty(HTMLIFrameElement.prototype,'contentWindow',{...Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'contentWindow'),get:(function(original){return function(){const w=original.call(this);if(this.title==='ป้ายสาย A / B')w.print=()=>{window.printedLabels=[...w.document.querySelectorAll('section')].map(el=>el.textContent)};return w;}})(Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'contentWindow').get)})});
  await click('#printLabels');const labels=await p.evaluate(()=>window.printedLabels);
  assert.equal(labels.length,4);assert.match(labels[0],/LAN-002 \/ A/);assert.match(labels[3],/CORE-100G \/ B/);
  const download=p.waitForEvent('download');await click('#wireCsv');await (await download).saveAs(dir+'/patch.csv');
  assert.match(fs.readFileSync(dir+'/patch.csv','utf8'),/CORE-100G/);
  await close();await p.reload({timeout:60000});await ready();await pose();await shot('wired');
  await patch();await tab('list');assert.equal(await p.locator('.patch-entry').count(),2);
  await p.setViewportSize({width:390,height:844});await shot('mobile-labels');
  await click('[data-delete="1"]');assert.equal(await p.locator('.patch-entry').count(),1);
  await tab('boards');await sel('#peDevice','pe');await at(3,'');await click('#peApply');
  assert.match(await p.innerText('#slotCount'),/15 พอร์ต/);
  assert.deepEqual(errors,[]);console.log('Cabling, board protection, reload, edit, CSV and removal passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
