// Reproduce opening a smaller project while the starter hall is decoding its floor.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const target=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
  const p=await b.newPage({viewport:{width:1380,height:820}}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.text().includes('Datacenter fallback'))errors.push(m.text().slice(0,149))});
  let release,held=false;
  const pause=new Promise(r=>release=r);
  await p.route('**/assets/datacenter/floor-normal.webp*',async route=>{held=true;await pause;await route.continue()});
  await p.goto(target,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForSelector('#siteProject[open]');
  await p.fill('#siteForm [name=name]','Startup');await p.fill('#siteForm [name=site]','Test site');
  await p.fill('#siteForm [name=count]','2');
  await p.waitForFunction(()=>document.querySelector('#designExport')&&document.querySelector('#fallback.is-loading')?.textContent.includes('กำลังเตรียมภาพอุปกรณ์'),null,{timeout:40000});
  assert(held);
  await p.click('#siteForm [type=submit]');await p.waitForTimeout(220);release();
  await p.waitForTimeout(800);
  assert.deepEqual(errors,[]);
  await p.waitForFunction(()=>!document.querySelector('#siteProject[open]')&&document.querySelector('#fallback').hidden&&document.querySelectorAll('#designExport').length===1,null,{timeout:40000});
  await p.click('#designExport');
  assert.equal(await p.locator('#dcExportRack option').count(),2);
  assert.deepEqual(errors,[]);console.log('PASS cold launch project switch during texture load · 2 blank racks and export controls ready');
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(-519));process.exitCode=1});
