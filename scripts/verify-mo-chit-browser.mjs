// Run on a desktop browser with WebGPU. The local server must be running.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';

const browser=await chromium.launch({executablePath:process.env.UTS_CHROMIUM,headless:!process.env.UTS_HEADED});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 const dir='artifacts/mo-chit';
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
 await platform.locator('canvas').click();
 await platform.locator('#boarding').filter({hasText:'ประตูเปิดแล้ว'}).waitFor({timeout:180000});
 assert.match(await platform.locator('#stationFps').innerText(),/^[0-9.]+ FPS$/);
 await shot('stopped');
 await page.keyboard.down('a');
 await platform.locator('body[data-ride]').waitFor({timeout:90000});
 await page.keyboard.up('a');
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
 await page.locator('#stationDoor').click();
 await shot('door');
 await page.keyboard.down('w');
 await page.locator('#moChit iframe').waitFor({timeout:90000});
 await page.keyboard.up('w');
 await platform.locator('body.ready').waitFor({timeout:300000});
 await platform.locator('canvas').focus();
 await page.keyboard.down('Shift');
 await page.keyboard.down('s');
 await platform.locator('body.ready #boarding:empty').waitFor({state:'attached',timeout:240000});
 await page.keyboard.up('s');
 await page.keyboard.up('Shift');
 await page.waitForTimeout(5000);
 await shot('eclipse');
 await platform.locator('#year').filter({hasText:'2126'}).waitFor({state:'attached',timeout:120000});
 await shot('future');
 assert.deepEqual(errors,[]);
 console.log('PASS WebGPU departure to 2026, station return and platform-end crossing to 2126');
}finally{await browser.close()}
