const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const phase=process.argv[2]==='before'?'before':'after';
const out='artifacts/equipment/'+phase;
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6500);
 await p.goto('http://127.0.0.1:8080/?debug=ayothaya&room=datacenter&layout=demo&samples=1');
 await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:90000});
 const click=id=>p.locator('#'+id).click();
 const take=async k=>{await p.waitForTimeout(270);await p.screenshot({path:out+'/'+k+'.png'})};
 await click('rackCameraToggle');await p.selectOption('#dcRack','0');await click('front');
 await p.waitForTimeout(400);
 const panel=p.locator('#rackPowerBadge');
 await p.evaluate(()=>window.__UTS_WORLD__.zoom(1.28));
 await take('rack-start');
 if(phase!=='before')await panel.waitFor({state:'visible'});
 await take('power');
 if(phase==='before')return;
 const check=async()=>{
  await click('powerDockToggle');
  const pos=()=>panel.boundingBox(),a=await pos();
  assert(a&&a.height>100);
  await p.evaluate(async()=>{const w=window.__UTS_WORLD__;w.zoom(.76);const s=w.snapshot();s.interior.position[0]+=.75;await w.restore(s);w.renderReady()});
  await p.waitForTimeout(250);const b=await pos();assert.deepEqual(a,b);
  const {width,height}=p.viewportSize();assert(a.x>=0&&a.y>=0&&a.x+a.width<=width&&a.y+a.height<=height);
  console.log(width,a);await take('power-'+width);
  await p.keyboard.press('Escape');assert.equal(await p.locator('#powerDockBody').isVisible(),false);
 };
 if(await p.locator('#closeLibrary').isVisible())await click('closeLibrary');
 await check();
 for(const [width,height] of [[390,844],[844,390],[820,1180]]){await p.setViewportSize({width,height});await p.waitForTimeout(300);await check();}
 await p.setViewportSize({width:1440,height:900});
 await click('rackCameraToggle');await p.selectOption('#dcRack','1');await click('rear');
 await p.waitForFunction(()=>document.querySelector('#powerDockToggle').textContent.includes('R02'));
 await take('rack-rear');assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
