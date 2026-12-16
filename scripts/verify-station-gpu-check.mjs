// Run with the local server. The blocked-GPU case must still show the diagnostic.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {transform} from 'esbuild'

const code=(await transform(await readFile('station/src/gpuCheck.ts','utf8'),{loader:'ts',format:'esm'})).code
const {textureBytes}=await import('data:text/javascript,'+encodeURIComponent(code))
const shadow={width:8192,height:4096,format:'depth32float',mipLevelCount:1,sampleCount:1,depthOrArrayLayers:1,dimension:'2d'}
const low={...shadow,width:4096,height:2048}
assert.equal(2*(textureBytes(shadow)-textureBytes(low)),192*1024**2)
assert.equal(textureBytes({...shadow,width:4,height:4,format:'bc7-rgba-unorm',mipLevelCount:3}),48)
assert.equal(textureBytes({...shadow,width:4,height:4,format:'rgba16float',depthOrArrayLayers:6}),768)
const browser=await chromium.launch({executablePath:process.env.UTS_CHROMIUM,args:['--disable-webgpu','--disable-webgl']})
try{
  const p=await browser.newPage({viewport:{width:1280,height:800}})
  p.setDefaultTimeout(115000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  for(const mode of ['low','normal','']){
    const url=new URL(process.env.UTS_TEST_URL||'http://127.0.0.1:3000/')
    url.searchParams.set('simulator','1')
    if(mode)url.searchParams.set('gpuTest',mode)
    await p.goto(url.href,{waitUntil:'domcontentloaded'})
    const frame=p.frameLocator('#moChit iframe')
    await frame.locator('#loading.failed').waitFor()
    const src=new URL(await p.locator('#moChit iframe').getAttribute('src'),url)
    assert.equal(src.pathname,new URL('mo-chit/index.html',url).pathname)
    assert.equal(src.searchParams.get('gpuTest'),mode||null)
    const panel=frame.locator('#gpuCheck')
    assert.equal(await panel.count(),mode?1:0)
    if(mode){
      assert.match(await panel.innerText(),/เปิด WebGPU ไม่ได้/)
      assert(await panel.locator('button').isVisible())
    }
    console.log('PASS',mode||'default')
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
