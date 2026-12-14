const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const models=require('../src/datacenter/devices.json');
const dir='artifacts/tools/'+(process.env.UTS_TEST_URL?'live':'local');
fs.mkdirSync(dir,{recursive:true});
const unit=(id,index,u)=>({id,model:models[index].id,name:models[index].name,u,size:models[index].u});
const racks=[[unit('pe',20,27),unit('rtr',0,33),unit('sw',14,30)],[unit('remote',28,26),unit('router',1,31)],[unit('other',21,22)]].map((items,i)=>({
 id:'R0'+(i+1),name:'Rack '+(i+1),units:42,items,x:-4+i*1.6,z:-6,rotation:0,zone:'network'
}));
const key='ultimate-datacenter-design-v1-empty';
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const touch=process.argv.includes('--touch');
 const p=await browser.newPage(touch?{viewport:{width:393,height:852},isMobile:true,hasTouch:true}:{viewport:{width:1480,height:910}}),errors=[];
 p.setDefaultTimeout(7500);
 p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
 p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.log(e.text().slice(0,120))}});
 const shot=async name=>{await p.waitForTimeout(350);await p.screenshot({path:dir+'/'+name+'.jpg',quality:93})};
 const ready=()=>p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:65000});
 const pose=async i=>p.evaluate(async i=>{
  const w=window.__UTS_WORLD__,s=w.snapshot();
  Object.assign(s.interior,{position:[-4+i*1.6,1.505,-4.58],rotation:[0,0,0,'YXZ'],walking:true,rackEditing:false,fov:39});
  await w.restore(s);w.renderReady();
 },i);
 const click=s=>p.locator(s).click();
 const pe=sku=>'[data-pe-card="'+sku+'"]',slot=i=>'#dcDesigner [data-pe-slot="'+i+'"]';
 const check=async(i,value)=>p.waitForFunction(({key,i,value})=>JSON.parse(localStorage.getItem(key)).racks[0].items[0].boards?.[i]===value,{key,i,value});
 const pick=async(i,id)=>{
  const [x,y]=await p.evaluate(([i,id])=>{
   const b=document.getElementById('viewport').getBoundingClientRect(),pt=window.__UTS_WORLD__.deviceProjection(i,id)?.(.5,.5);
   if(!pt)throw Error('Missing projected face '+id);
   return [b.left+pt[0],b.top+pt[1]];
  },[i,id]);
  if(touch)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
 };
 try{
  await p.addInitScript(({racks,key})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({racks,noSamples:true}))},{racks,key});
  await p.goto((process.env.UTS_TEST_URL||'http://127.0.0.1:8080/')+'?debug=dc&layout=empty',{timeout:65000});
  await ready();await pose(0);await p.waitForTimeout(260);await pick(0,'pe');
  await p.waitForSelector('#dcDesigner:not([hidden])');await shot(touch?'touch-pe':'pe');
  if(touch){
   await p.locator(pe('CR8DIPU480C1')).tap();await p.locator(slot(8)).tap();await check(8,'CR8DIPU480C1');
   await p.locator(pe('CR5D0E5XMF94')).tap();await p.locator(slot(0)).tap();await check(0,'CR5D0E5XMF94');
   await p.locator(slot(0)).tap();await p.locator('[data-action=remove]').tap();await check(0,'');
   await p.locator(pe('CR5D00LAXF91')).tap();await p.locator(slot(3)).tap();await check(3,'CR5D00LAXF91');
   await shot('touch-installed');
   await p.locator('#dcToolFold').tap();assert.equal(await p.isVisible('#dcToolBody'),false);
   await p.locator('#cablingOpen').tap();await p.locator('[data-medium=os2]').tap();
   await p.locator('#dcToolFold').tap();await pick(0,'pe');
   await p.locator('[data-wire-port^="slot-4-"]').first().tap();
   await p.locator('#dcToolFold').tap();await pick(0,'sw');
   assert.match(await p.innerText('#dcToolBody'),/Interface · B/);
   await p.locator('[data-wire-port]:not(.blocked)').first().tap();
   await p.locator('#dcConnect').tap();await p.waitForFunction(()=>document.querySelector('#dcToolStatus').textContent.includes('DC-0001'));
   await shot('touch-patched');assert.deepEqual(errors,[]);
   console.log('Touch selection, removal, drawer, picking devices and fiber cable passed.');return;
  }

  await click(pe('CR8DIPU480C1'));await click(slot(0));
  assert.match(await p.innerText('#dcToolStatus'),/รับเฉพาะ/);
  await click(slot(8));await check(8,'CR8DIPU480C1');
  await p.dragAndDrop(pe('CR5D00LAXF91'),slot(1));await check(1,'CR5D00LAXF91');
  await p.dragAndDrop(slot(1),'#peRemove');await check(1,'');
  await click(pe('CR5D0E5XMF94'));await shot('target');
  await p.dragAndDrop(pe('CR5D0E5XMF94'),'#dcTargets [data-pe-slot="0"]');await check(0,'CR5D0E5XMF94');
  await click(pe('CR5D00E4XM25'));await click(slot(2));await check(2,'CR5D00E4XM25');
  await shot('installed');
  const plates=[];
  const recordPlate=r=>{if(r.url().includes('/datacenter/pe/'))plates.push(r.url().split('/').pop())};
  p.on('request',recordPlate);
  await click('#dcDesigner [data-action="inspect"]');
  await p.waitForSelector('.dv-dialog .dv-canvas canvas');
  await click('.dv-dialog [data-view="interfaces"]');
  await p.waitForTimeout(550);await shot('installed-360');
  p.off('request',recordPlate);
  for(const part of ['CR8DIPU480C1','CR5D0E5XMF94','CR5D00E4XM25'])assert(plates.includes(part+'.webp'),part+' missing in viewer '+plates);
  await click('.dv-dialog .dv-close');
  console.log('RP exclusion, slot placement, 3D drop and drag removal passed.');
  await click('#cablingOpen');await pick(0,'pe');
  await click('[data-wire-port^="slot-1-"]');
  assert.match(await p.innerText('#dcToolStatus'),/RJ45/);await shot('wrong-cable');
  await click('[data-medium=os2]');await click('[data-wire-port^="slot-1-"]');
  await pick(0,'pe');assert.match(await p.innerText('#dcToolStatus'),/คนละเครื่อง/);
  await pick(0,'rtr');await click('[data-wire-port$="-s"]');assert.match(await p.innerText('#dcToolStatus'),/ความเร็วร่วม/);
  await p.selectOption('#dcWireRack','1');await click('[data-action=goto]');await p.waitForTimeout(250);await pick(1,'remote');
  await p.locator('[data-wire-port]:not(.blocked)').first().click();await p.fill('#dcWireLabel','PE-100G');await shot('wire');
  await click('#dcConnect');await p.waitForFunction(()=>document.querySelector('#dcToolStatus').textContent.includes('PE-100G'));
  await pick(1,'remote');await p.locator('[data-wire-port]').filter({hasText:'ใช้แล้ว'}).first().click();
  assert.match(await p.innerText('#dcToolStatus'),/PE-100G/);
  await click('#dcToolClose');await pose(0);await pick(0,'pe');await click(slot(0));await click('[data-action=remove]');
  assert.match(await p.innerText('#dcToolStatus'),/PE-100G/);await shot('protected');
  console.log('Cable type, device, speed, occupancy and linked card checks passed.');
  await p.setViewportSize({width:393,height:852});await shot('pe-mobile');await click('#dcToolClose');
  await p.setViewportSize({width:1480,height:910});await click('#designExport');
  await p.selectOption('#dcExportRack','1');
  assert.match(await p.innerText('#dcTransferSummary'),/2 ตู้ · 5 อุปกรณ์ · 3 การ์ด · 1 สาย/);
  await shot('export');await click('#dcExportConfirm');await p.waitForURL('**/studio.html',{timeout:60000});
  await p.waitForFunction(()=>window.NOAH_APP?.getProject().bayface?.items?.length===5,null,{timeout:25000});await shot('bayface');
  assert.match(await p.innerText('#projectStats'),/2 ตู้ · 5 รายการ · 1 สาย/);
  const imported=await p.evaluate(()=>window.NOAH_APP.getProject().bayface);
  assert.equal(imported.racks.length,2);
  const a=imported.items.find(i=>i.boards);assert.equal(a.boards[0],'CR5D0E5XMF94');
  const link=a.patchLeads[0];assert.equal(link.a.device,a.id);assert.equal(link.label,'PE-100G');
  assert.equal(imported.items.find(i=>i.id===link.b.device).modelId,models[28].id);
  assert.deepEqual(errors,[]);console.log('Bayface export from B included A, boards, 100G link and both remapped device IDs.');
  const peItem='[data-bayface-item="'+a.id+'"]';
  await click(peItem);
  assert.equal(await p.locator(peItem+' [data-board-slot]').count(),3);
  assert.match(await p.innerText('#bayfaceConnections'),/PE-100G/);
  await shot('bayface-linked');
  if(!await p.isVisible('#bayfaceLabel'))await click('[data-bayface-section=item] summary');
  await p.fill('#bayfaceLabel','PE-01');
  await p.locator('#bayfaceItemForm').evaluate(form=>form.requestSubmit());
  const verify=async()=>{
   const updated=await p.evaluate(id=>window.NOAH_APP.getProject().bayface.items.find(i=>i.id===id),a.id);
   assert.equal(updated?.label,'PE-01');assert.deepEqual(updated.boards,a.boards);assert.deepEqual(updated.patchLeads,a.patchLeads);
  };
  await verify();
  const projectId=await p.evaluate(()=>window.NOAH_APP.getProject().id);
  await p.reload({timeout:65000});
  // Studio starts blank on purpose. Reopen the saved project through the workspace menu.
  if(await p.isVisible('#onboardingDialog'))await click('#onboardingDialog [data-skip]');
  await click('#projectMenuBtn');await click('#localProjectsBtn');
  await click('[data-open-local="'+projectId+'"]');
  await p.waitForFunction(()=>window.NOAH_APP?.getProject()?.bayface?.items?.length===5,null,{timeout:20000});
  await verify();assert.deepEqual(errors,[]);
  console.log('Bayface card faces, inspector, rename, save and reload passed.');
 }catch(e){await shot('failure').catch(()=>{});throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
