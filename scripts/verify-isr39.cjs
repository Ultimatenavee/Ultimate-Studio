const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({channel:'msedge'});
 try{
  fs.mkdirSync('artifacts/studio/after',{recursive:true});
  for(const model of ['3925','3945']){
   const p=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
   p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
   p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,180))});
   p.on('response',r=>{if(r.url().includes('cisco-'+model+'-rear.svg')&&!r.ok())errors.push(r.status())});
   await p.goto('http://127.0.0.1:8080/?debug=dc&layout=empty&device=cisco-'+model+'e&face=rear');
   await p.waitForSelector('.dv-canvas canvas',{timeout:18000}).catch(async e=>{console.log((await p.innerText('body')).slice(-320));throw e});
   await p.click('.dv-compare');
   const dialog=p.locator('.dv-device[open]').last();
   await p.waitForSelector('.dv-device:last-of-type .dv-canvas canvas');
   assert.equal(await p.locator('.dv-device[open]').count(),2);
   assert.equal(await dialog.locator('h2').innerText(),'Cisco '+model);
   assert.equal(await dialog.locator('.dv-place,.dv-compare,[data-viewer-action]').count(),0);
   await p.waitForTimeout(1600);
   await p.screenshot({path:'artifacts/studio/after/'+model+'-rear.jpg',quality:96});
   await dialog.locator('[data-view=perspective]').click();
   await dialog.locator('.dv-close').click();
   assert.equal(await p.locator('.dv-device[open] h2').innerText(),'Cisco '+model+'E');
   assert.deepEqual(errors,[]);
   console.log('PASS Cisco '+model+' rear, isolated view and return to E model');
   await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
