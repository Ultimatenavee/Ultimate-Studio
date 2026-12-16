// Run against npm run local. No GPU needed for routing and the simulator fallback.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';

const url = process.env.UTS_TEST_URL || 'http://127.0.0.1:3000/';
const browser = await chromium.launch({executablePath:process.env.UTS_CHROMIUM,args:['--disable-webgl','--disable-webgpu']});
try {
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
