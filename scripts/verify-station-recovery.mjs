// Exercise the embedded station without either graphics backend.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const browser=await chromium.launch({
  executablePath:process.env.UTS_CHROMIUM,
  args:['--disable-webgpu','--disable-webgl']
})
try{
  const page=await browser.newPage({viewport:{width:1100,height:660}})
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  const url=new URL(process.env.UTS_TEST_URL||'http://127.0.0.1:3000/')
  url.searchParams.set('simulator','1')
  await page.goto(url.href,{waitUntil:'domcontentloaded'})
  const station=page.frameLocator('#moChit iframe')
  await station.locator('#loading.failed').waitFor()
  assert.match(await station.locator('#status').innerText(),/WebGPU และ WebGL 2/)
  assert(await station.locator('#retryStation').isVisible())
  assert(await station.locator('#tryWebGL').isHidden())
  await station.locator('#goHall').click()
  await page.locator('#moChit').waitFor({state:'detached',timeout:90000})
  await page.locator('#rack2d .lite-world canvas').waitFor({state:'visible'})
  assert.deepEqual(errors,[])
  console.log('PASS The station offers a working exit when neither 3D backend is available.')
}finally{await browser.close()}
