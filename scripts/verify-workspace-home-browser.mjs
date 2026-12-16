// Run against npm run local. No GPU needed for routing and the simulator fallback.
import {chromium,devices} from 'playwright';
import assert from 'node:assert/strict';

const url = process.env.UTS_TEST_URL || 'http://127.0.0.1:3000/';
const browser = await chromium.launch({executablePath:process.env.UTS_CHROMIUM,args:['--disable-webgl','--disable-webgpu']});
try {
 const phone = await browser.newPage({...devices['Pixel 5'],deviceScaleFactor:1});
 phone.setDefaultTimeout(60000);
 const projectKey='ultimate-datacenter-site-v1:test';
 const savedProject=JSON.stringify({id:'test',info:{name:'Test',site:'Eii'},racks:[]});
 await phone.goto(url);
 await phone.evaluate(([key,data])=>localStorage.setItem(key,data),[projectKey,savedProject]);
 await phone.reload();
 const links=phone.locator('#workspaceHome nav a');
 assert.equal(await links.count(),4);
 assert.equal(await phone.locator('#siteProject[open]').count(),0);
 assert(!await phone.evaluate(()=>performance.getEntriesByType('resource').some(r=>r.name.includes('datacenter-entry'))));
 for(const [width,height] of [[320,650],[393,790],[549,885]]){
  await phone.setViewportSize({width,height});
  assert(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const last=await links.last().boundingBox();
  assert(last&&last.y+last.height<=height);
 }
 await phone.setViewportSize({width:393,height:790});
 for(const [i,tab] of ['topology','bayface','specs'].entries()){
  await links.nth(i).tap();
  await phone.locator('#'+tab+'Tab[aria-selected="true"]').waitFor({state:'attached'});
  await phone.goBack();
  await links.first().waitFor();
 }
 assert.match(await links.last().textContent(),/สถานีหมอชิต/);
 await links.last().tap();
 const phoneStation=phone.frameLocator('#moChit iframe');
 await phoneStation.locator('body.mobile #loading.failed #retryStation').waitFor();
 await phone.locator('#moChit button').tap();
 await phone.locator('#rack2d .lite-world canvas').waitFor();
 assert.equal(await phone.locator('#siteProject[open],#moChit').count(),0);
 assert.equal(await phone.locator('#rackTitle').textContent(),'R20 / DWDM');
 assert.equal(await phone.evaluate(key=>localStorage.getItem(key),projectKey),savedProject);
 await phone.locator('#rack2d [data-station]').tap();
 const up=await phone.locator('#rack2d [data-move="w"]').boundingBox();
 const touch=await phone.context().newCDPSession(phone);
 await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:up.x+up.width/2,y:up.y+up.height/2}]});
 await phone.locator('#moChit iframe').waitFor();
 await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await phone.goBack();
 await links.first().waitFor();
 await phone.close();
 console.log('PASS Phone opens all four workspaces, enters Mo Chit, skips unavailable WebGPU to R20, walks back by touch and keeps local projects');
 const page = await browser.newPage({viewport:{width:1440,height:900}});
 const errors = [];
 page.on('pageerror',e => errors.push(e.message));
 page.setDefaultTimeout(60000);
 await page.goto(url);
 const choices = page.locator('#workspaceHome nav a');
 assert.equal(await choices.count(),4);
 assert(!await page.evaluate(() => performance.getEntriesByType('resource').some(r => r.name.includes('datacenter-entry'))));
 await page.locator('.home-bar button').click();
 await page.keyboard.press('4');
 assert(await page.locator('#workspaceHome dialog').isVisible());
 await page.keyboard.press('Escape');
 for (const [i,tab] of ['topology','bayface','specs'].entries()) {
  await choices.nth(i).click();
  await page.locator('#'+tab+'Tab[aria-selected="true"]').waitFor();
  await page.waitForLoadState();
  assert(!await page.locator('#onboardingDialog').isVisible());
  await page.locator('#studioHome').click();
  await choices.first().waitFor();
  console.log('PASS',tab,'and return to home');
 }
 const key='ultimate-datacenter-design-v1';
 const previous=JSON.stringify({racks:[],noSamples:true});
 await page.evaluate(([key,plan])=>localStorage.setItem(key,plan),[key,previous]);
 await page.keyboard.press('4');
 await page.locator('#moChit iframe').waitFor();
 assert.equal(new URL(page.url()).searchParams.get('tour'),'dwdm');
 await page.locator('#moChit button').click();
 await page.locator('#moChit').waitFor({state:'detached'});
 await page.locator('#rack2d .lite-world canvas').waitFor();
 assert.equal(await page.locator('#rackTitle').textContent(),'R20 / DWDM');
 const equipment=await page.locator('#rackDetails').textContent();
 for(const model of ['OSN 9800 M24','OSN 9800 M12','ODF-LC','ODF-SC'])assert(equipment.includes(model),model);
 await page.locator('#rack2d [data-station]').click();
 await page.keyboard.down('w');
 await page.locator('#moChit iframe').waitFor();
 await page.keyboard.up('w');
 assert.equal(await page.evaluate(key=>localStorage.getItem(key),key),previous);
 console.log('PASS DWDM showcase, walk back to station and preserve previous autosave');
 await page.goto(new URL('?view=aisle',url).href);
 await page.locator('#workspaceLabel').waitFor();
 assert(!await page.locator('#workspaceHome').isVisible());
 assert.equal(await page.locator('#moChit').count(),0);
 assert.deepEqual(errors,[]);
 console.log('PASS Datacenter via station shortcut and direct aisle link');
} finally {
 await browser.close();
}
