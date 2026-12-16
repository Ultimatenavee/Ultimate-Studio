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
 await page.keyboard.press('4');
 await page.locator('#moChit iframe').waitFor();
 await page.locator('#moChit button').click();
 await page.locator('#moChit').waitFor({state:'detached'});
 await page.goto(new URL('?view=aisle',url).href);
 await page.locator('#workspaceLabel').waitFor();
 assert(!await page.locator('#workspaceHome').isVisible());
 assert.equal(await page.locator('#moChit').count(),0);
 assert.deepEqual(errors,[]);
 console.log('PASS Datacenter via station shortcut and direct aisle link');
} finally {
 await browser.close();
}
