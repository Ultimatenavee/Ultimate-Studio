// Run with WebGPU and the local server. UTS_TOUCH=1 exercises the phone controls.
import {chromium,devices} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';

const browser=await chromium.launch({executablePath:process.env.UTS_CHROMIUM,headless:!process.env.UTS_HEADED});
try{
 const mobile=process.env.UTS_TOUCH==='1';
 const page=await browser.newPage(mobile?{...devices['Pixel 5'],deviceScaleFactor:1}:{viewport:{width:1280,height:800}});
 const touch=mobile?await page.context().newCDPSession(page):null;
 async function hold(key,joystick,dx,dy){
  if(!touch)return page.keyboard.down(key);
  const box=await joystick.boundingBox();
  const x=box.x+box.width*(.5+dx*.37),y=box.y+box.height*(.5+dy*.37);
  await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
 }
 async function release(key){
  if(!touch)return page.keyboard.up(key);
  await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 }
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 const dir=mobile?'artifacts/mo-chit-touch':'artifacts/mo-chit';
 await mkdir(dir,{recursive:true});
 const shot=phase=>page.screenshot({path:dir+'/'+phase+'.jpg',quality:91});
 await page.goto(process.env.UTS_TEST_URL||'http://127.0.0.1:3000/',{waitUntil:'domcontentloaded'});
 if(await page.locator('#workspaceHome').isVisible())await page.getByRole('link',{name:/Datacenter Simulator/}).click();
 const platform=page.frameLocator('#moChit iframe');
 await platform.locator('body.ready, #loading.failed').waitFor({timeout:240000});
 assert.equal(await platform.locator('#loading.failed').count(),0,await platform.locator('#status').innerText());
 assert.equal(await platform.locator('.sign strong').textContent(),'หมอชิต');
 await page.waitForTimeout(900);
 await shot('platform');
 if(mobile){
  await platform.locator('#mobileCross').waitFor();
  await platform.locator('canvas').tap();
 }else await platform.locator('canvas').click();
 await platform.locator('#boarding').filter({hasText:'ประตูเปิดแล้ว'}).waitFor({timeout:180000});
 assert.match(await platform.locator('#stationFps').innerText(),/^[0-9.]+ FPS$/);
 await shot('stopped');
 await hold('a',platform.locator('#stick'),-1,0);
 await platform.locator('body[data-ride]').waitFor({timeout:90000});
 await release('a');
 await platform.locator('body[data-ride="closing"]').waitFor();
 await platform.locator('body[data-ride="departing"]').waitFor();
 await shot('departing');
 await platform.locator('body[data-ride="fade"]').waitFor();
 await page.locator('#moChit').waitFor({state:'detached',timeout:180000});
 assert.equal(await page.locator('body').getAttribute('data-year'),'2026');
 assert(await page.locator('#visitPond').isHidden());
 if(new URL(page.url()).searchParams.get('tour')==='dwdm'){
  assert.equal(await page.locator('#rackTitle').textContent(),'R20 / DWDM');
  assert.match(await page.locator('#rackDetails').textContent(),/OSN 9800 M24/);
 }
 await shot('hall');
 if(mobile)await page.locator('#stationDoor').tap();
 else await page.locator('#stationDoor').click();
 await shot('door');
 await hold('w',page.locator('#walkJoystick'),0,-1);
 await page.locator('#moChit iframe').waitFor({timeout:90000});
 await release('w');
 await platform.locator('body.ready').waitFor({timeout:300000});
 await platform.locator('canvas').focus();
 if(!mobile)await page.keyboard.down('Shift');
 await hold('s',platform.locator('#stick'),0,1);
 await platform.locator('body.ready #boarding:empty').waitFor({state:'attached',timeout:240000});
 await release('s');
 if(!mobile)await page.keyboard.up('Shift');
 await page.waitForTimeout(5000);
 await shot('eclipse');
 await platform.locator('#year').filter({hasText:'2126'}).waitFor({state:'attached',timeout:120000});
 await shot('future');
 if(mobile){
  await platform.locator('#mobileReflections').tap();
  await platform.locator('#mobileCross').tap();
  await platform.locator('#year').filter({hasText:'2026'}).waitFor({state:'attached'});
 }
 assert.deepEqual(errors,[]);
 console.log('PASS WebGPU departure to 2026, station return and platform-end crossing to 2126');
}finally{await browser.close()}
