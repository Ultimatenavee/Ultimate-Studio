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
 await shot('stopped');
 await page.keyboard.down('a');
 await page.locator('#moChit iframe').waitFor({state:'detached',timeout:90000});
 await page.keyboard.up('a');
 await page.locator('#moChit').waitFor({state:'detached',timeout:180000});
 assert.equal(await page.locator('body').getAttribute('data-year'),'2126');
 assert(await page.locator('#visitPond').isVisible());
 await shot('hall');
 await page.locator('#visitPond').click();
 await page.locator('#visitPond').filter({hasText:'กลับเข้าอาคาร'}).waitFor();
 await shot('pond');
 assert.deepEqual(errors,[]);
 console.log('PASS WebGPU station to 2126 Datacenter and pond');
}finally{await browser.close()}
