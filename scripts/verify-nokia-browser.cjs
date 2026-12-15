const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const target=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
const dir='artifacts/nokia/'+(process.env.UTS_TEST_URL?'live':'local');
fs.mkdirSync(dir,{recursive:true});
const models=require('../src/datacenter/devices.json').filter(m=>m.brand==='Nokia');
const rack={id:'R01',name:'Nokia PE',units:42,x:-4,z:-6,rotation:0,zone:'network',items:[]};
let top=42;
for(const m of models){
 top-=m.u;
 rack.items.push({id:m.id,model:m.id,u:top+1,size:m.u,name:m.name});
}
const doc={format:'ultimate-datacenter',version:1,info:{name:'Nokia · SR / IXR',site:'Metro Lab',code:'LAB-01',room:'PE'},racks:[rack]};
fs.writeFileSync(dir+'/Nokia.uts-dc.json',JSON.stringify(doc,null,2));
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
  const p=await b.newPage({viewport:{width:1370,height:850}}),errors=[];
  p.on('response',r=>{if(r.status()>=400)console.log('HTTP',r.status(),r.url().slice(-117))});
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,154))});
  p.setDefaultTimeout(12000);
  const shot=async n=>{await p.waitForTimeout(480);await p.screenshot({path:dir+'/'+n+'.jpg',quality:94})};
  await p.goto(target+'x4-compatibility.html',{waitUntil:'domcontentloaded'});
  await p.waitForSelector('#rows tr');assert.equal(await p.locator('#rows tr').count(),936);
  assert.match(await p.innerText('#total'),/854/);
  await p.fill('#search','03050SFV');await p.selectOption('#release','V800R023C10SPC500');
  assert.match(await p.innerText('#rows'),/เวอร์ชันนี้ถูกยกเว้น/);
  await p.fill('#search','03050BDG');await p.selectOption('#release','V800R012C10SPC300');
  assert.equal(await p.locator('td.good').count(),2);
  await shot('x4');
  await p.goto(target+'?debug=dc&layout=empty',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.__UTS_WORLD__,null,{timeout:60000});
  await p.click('#dcProject');
  await p.setInputFiles('#siteFile',dir+'/Nokia.uts-dc.json');
  await p.waitForSelector('#siteProject',{state:'hidden'}).catch(async e=>{throw Error((await p.innerText('#siteError'))||e.message)});
  await p.waitForFunction(()=>window.__UTS_WORLD__,null,{timeout:60000});
  await p.evaluate(()=>window.__UTS_WORLD__.assetsReady(5000));
  const pose=async (y,z,fov)=>{
   await p.evaluate(async({y,z,fov})=>{
    const w=window.__UTS_WORLD__,s=w.snapshot();
    Object.assign(s.interior,{position:[-4,y,z],rotation:[0,0,0,'YXZ'],target:[-4,y,-5.45],walking:false,autoRotate:false,overviewMode:false,rackEditing:false,fov});
    await w.restore(s);w.renderReady();
   },{y,z,fov});
  };
  await pose(1.03,-4.64,48);await shot('rack');
  await pose(1.72,-4.59,54);await shot('sr7');
  await pose(.47,-4.63,44);await shot('ixr');
  await p.keyboard.press('l');await p.fill('#librarySearch','Nokia');
  const cards=p.locator('#deviceLibrary .library-device');
  assert.equal(await cards.count(),10);
  await cards.locator('img').evaluateAll(list=>Promise.all(list.map(i=>{i.loading='eager';return i.decode()})));
  await shot('library');await p.fill('#librarySearch','7750SR1X');assert.equal(await cards.count(),2);
  await p.fill('#librarySearch','7250IXR');assert.equal(await cards.count(),3);
  await p.keyboard.press('Tab');await p.keyboard.press('l');
  await p.click('#designExport');await p.click('#dcExportConfirm');
  await p.waitForURL('**/studio.html',{timeout:50000});
  await p.waitForFunction(()=>window.NOAH_APP?.getProject().bayface?.items?.length===10);
  assert.equal(await p.evaluate(()=>Object.keys(window.NOAH_PE_INTERFACES.profiles).filter(n=>n.startsWith('nokia-')).length),10);
  await p.click('#bayfaceFitAll');await shot('bayface');
  assert.deepEqual(errors,[]);console.log('X4 reference 104 × 9, exclusions, Nokia rack / library / Bayface passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(-577));process.exitCode=1});
