const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try{
 for(const [name,width,height] of [['pc',1440,900],['mobile',393,852],['ipad',820,1180]]){
  const p=await b.newPage({viewport:{width,height},isMobile:name!=='pc',hasTouch:name!=='pc',reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack.slice(0,420))});
  const url='http://127.0.0.1:8080/?debug=dc&layout=empty&view=aisle';
  const click=el=>el[name==='pc'?'click':'tap']({timeout:5000});
  const screen=async mode=>p.screenshot({path:'artifacts/studio/after/'+name+'-fps-'+mode+'.jpg',quality:92});
  await p.goto(url);await p.waitForFunction(()=>window.__UTS_WORLD__?.isWalking());
  const el=p.locator('#performanceHud');
  await p.keyboard.down('w');await p.waitForTimeout(2400);await p.keyboard.up('w');
  await p.waitForFunction(()=>/^\d+ FPS/.test(document.querySelector('#performanceHud').textContent));
  console.log(name,await el.innerText(),await el.boundingBox());await screen('dc');
  await click(el);assert.equal(await el.innerText(),'FPS');
  await p.reload();await p.waitForFunction(()=>window.__UTS_WORLD__?.isWalking());
  assert.equal(await el.getAttribute('aria-pressed'),'false');await click(el);
  await p.evaluate(()=>window.__UTS_WORLD__.visitCampus('museum',true));await p.waitForTimeout(2400);
  await p.keyboard.down('w');await p.waitForTimeout(2400);await p.keyboard.up('w');
  await screen('library');assert(await el.isVisible());await click(el);await click(el);
  await p.goto(url+'&device=huawei-ne8000-f1a&face=perspective');
  const viewer=p.locator('.viewer-rate');await viewer.waitFor({state:'visible',timeout:20000});
  await p.locator('[data-rotate]').check();await p.waitForTimeout(2200);await screen('viewer');console.log('viewer',await viewer.innerText());
  await click(viewer);assert.equal(await viewer.innerText(),'FPS');await click(viewer);
  assert.deepEqual(errors,[]);await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
