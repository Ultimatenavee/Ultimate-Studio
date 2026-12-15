const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'msedge'});
 try{
  const dir='artifacts/studio/after';
  fs.mkdirSync(dir,{recursive:true});
  for(const [width,height] of [[1440,900],[393,852],[820,1180]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:8080/x4-compatibility.html');
   await p.waitForSelector('#rows tr');
   for(const [kind,count] of [['',104],['pending',18],['service',1],['mpu',5],['ports',80]]){
    await p.selectOption('#panels',kind);
    assert.equal(await p.locator('#rows tr').count(),count*9);
   }
   await p.fill('#search','03050DCJ');
   await p.selectOption('#release','V800R021C00SPC100');
   assert.equal(await p.locator('td.good').count(),1);
   assert.match(await p.innerText('#rows'),/RTU/);
   await p.screenshot({path:dir+'/x4-table-'+width+'.jpg',quality:95});
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   console.log('PASS X4 table',width);
   await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
