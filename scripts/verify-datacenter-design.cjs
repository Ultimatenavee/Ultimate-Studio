const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const dir='artifacts/datacenter/checks';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:960}});
 const errors=[];
 page.setDefaultTimeout(7000);
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 page.on('console',m=>{if(m.type()==='error'||m.text().includes('fallback:'))console.error(m.text().slice(0,290))});
 const base='http://127.0.0.1:8080/?debug=ayothaya&room=datacenter&layout=empty';
 const wait=()=>page.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
 const snapshot=()=>page.evaluate(()=>window.__UTS_WORLD__.snapshot().interior);
 const click=id=>page.locator('#'+id).click();
 const invoke=id=>page.evaluate(id=>document.getElementById(id).click(),id);
 const shot=async id=>{await page.waitForTimeout(230);await page.screenshot({path:dir+'/'+id+'.png'})};
 const check=async u=>{
  await page.waitForFunction(u=>{
   const racks=JSON.parse(localStorage.getItem('ultimate-datacenter-design-v1-empty'))?.racks;
   if(!racks||racks.length!==24)return false;
   const items=racks.flatMap(r=>r.items);
   return u?items.length===1&&items[0].u===u:items.length===0;
  },u);await page.waitForTimeout(180);
 };
 try{
  await page.goto(base);await wait();
  assert.equal(await page.locator('#rackDetails [data-u]').count(),0);
  await click('rackCameraToggle');assert.equal(await page.locator('#dcRack option').count(),24);
  await page.selectOption('#dcRack','1');await shot('picker');
  assert.equal((await snapshot()).selected,1);
  await click('front');await shot('front');
  await page.locator('#librarySearch').fill('1001-X');
  await page.locator('#deviceLibraryItems [data-model="cisco-asr-1001-x"]').click();
  await page.locator('.dv-device [data-view=rear]').click();
  await page.locator('.dv-device [data-view=perspective]').click();await shot('cisco');
  await page.locator('.dv-device .dv-place').click();
  async function place(u){await page.fill('#placeU',String(u));await click('placeConfirm');await check(u)}
  await place(17);console.log('placed');await page.reload();await wait();
  await click('rackCameraToggle');await page.selectOption('#dcRack','1');await click('rear');
  await invoke('toggleInspector');
  const device=page.locator('#rackDetails [data-u="17"]');
  await device.evaluate(e=>e.click());await invoke('moveInstalled');await place(24);console.log('moved');
  await page.locator('#rackDetails [data-u="24"]').evaluate(e=>e.click());await invoke('removeInstalled');await check(0);
  await invoke('undoPlacement');await check(24);await invoke('redoPlacement');await check(0);
  await invoke('undoPlacement');await check(24);
  page.once('dialog',d=>d.accept());await invoke('dcClear');await check(0);
  assert.equal(await page.evaluate(()=>localStorage.getItem('ultimate-datacenter-design-v1')),null);
  console.log('reload, removal, undo, redo, clearing and storage isolation passed');
  await page.goto(base+'&view=aisle');await wait();assert((await snapshot()).walking);
  await click('walkMenuToggle');await shot('tools');
  await page.locator('#walkMenu [data-aisle="0"]').click();assert.equal((await snapshot()).position[2],-4.2);
  // Face R01 and hold forward until the cabinet stops movement in the aisle.
  await page.evaluate(async()=>{
   const w=window.__UTS_WORLD__,pose=w.snapshot();
   Object.assign(pose.interior,{position:[-4,1.5,-4.2],rotation:[0,0,0,'YXZ']});
   await w.restore(pose);w.touch(1,0);
  });
  await page.waitForFunction(()=>window.__UTS_WORLD__.snapshot().interior.position[2]<-4.5);
  await page.waitForTimeout(950);await page.evaluate(()=>window.__UTS_WORLD__.touch(0,0));
  const z=(await snapshot()).position[2];console.log('R01 camera stop',z);assert(z>-5.4&&z<-4.5);
  assert.equal(await page.locator('[data-perspective=third]').count(),0);
  assert.equal(await page.evaluate(()=>window.__UTS_WORLD__.visualStats().perspective),'first');
  await page.evaluate(()=>{const w=window.__UTS_WORLD__;w.layer({fiber:false,power:false});w.failure(true);w.layer({fiber:true,power:true});w.failure(false);w.zoom(.9)});
  for(let i=0;i<2;i++)await page.evaluate(async()=>{const w=window.__UTS_WORLD__;await w.visitCampus('museum',false);await w.visitCampus('datacenter',true)});
  await page.evaluate(()=>window.__UTS_WORLD__.teleport(0,8.5));await page.keyboard.down('s');
  await page.waitForFunction(()=>window.__UTS_WORLD__.currentArea()!=='datacenter');await page.keyboard.up('s');
  assert.deepEqual(errors,[]);console.log('PASS Rack, tools, route, perspective, layers, re-entry and EXIT');
 }catch(e){await shot('failure');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
