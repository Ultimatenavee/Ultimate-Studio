const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const dir='artifacts/showcase/'+(process.env.UTS_TEST_URL?'live':'local');
const target=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
fs.mkdirSync(dir,{recursive:true});
const key='ultimate-datacenter-design-v1';
(async()=>{
 const b=await chromium.launch({headless:true,channel:'msedge'});
 try{
  for(const [name,width,height] of [['pc',1440,900],['phone',393,852]]){
   const touch=name==='phone';
   const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
   const errors=[];
   p.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,150))});
   p.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(0,170));errors.push(m.text())}});
   p.setDefaultTimeout(11500);
   const shot=async n=>{await p.waitForTimeout(395);await p.screenshot({path:dir+'/'+name+'-'+n+'.jpg',quality:94})};
   const click=selector=>touch?p.tap(selector):p.click(selector);
   await p.goto(target,{waitUntil:'domcontentloaded',timeout:60000});
   await p.waitForSelector('.site-showcase',{timeout:30000});await shot('intro');
   assert(!await p.isVisible('#epochInvite'));
   await click('[data-site-action=tour]');
   await p.waitForSelector('#try2126',{timeout:45000}).catch(async e=>{
    console.log('blocked',await p.evaluate(()=>[...document.querySelectorAll('#fallback:not([hidden]),dialog[open],#deviceLibrary:not([hidden]),#inspector:not([hidden]),#dcDesigner:not([hidden]),.time-travel')].map(el=>el.id)));throw e
   });
   await shot('invite');
   const bounds=await p.locator('#epochInvite').boundingBox();
   assert(bounds.x>=0&&bounds.x+bounds.width<=width&&bounds.y+bounds.height<height);
   assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),null);
   if(touch){
    await p.emulateMedia({reducedMotion:'reduce'});await click('#try2126');
    await p.waitForFunction(()=>document.body.dataset.year==='2126',null,{timeout:30000});
    await shot('future');await click('#epochToggle');await p.waitForFunction(()=>document.body.dataset.year==='2026');
   }else{
    await click('#dismiss2126');
    await p.click('#dcProject');await p.click('[data-site-action=existing]');
    await p.fill('#siteForm [name=name]','Metro transport');await p.fill('#siteForm [name=site]','BKK Network Hall');
    await p.click('#siteForm [type=submit]');await p.waitForSelector('#siteProject',{state:'hidden'});
    const stored=await p.evaluate(()=>Object.entries(localStorage).filter(([k])=>k.startsWith('ultimate-datacenter-site-v1:')).map(([,v])=>JSON.parse(v))[0]);
    assert.deepEqual(stored.racks.filter(r=>r.items.length).map(r=>r.name),['PE','Access','Aggregation','DWDM']);
    const items=stored.racks.flatMap(r=>r.items);
    assert.equal(items.length,22);assert.equal(items.flatMap(i=>i.patchLeads||[]).length,6);
    const {id,revision,updated,...file}=stored;
    fs.writeFileSync(dir+'/Network-Hall.uts-dc.json',JSON.stringify(file,null,2));
    await p.click('#designExport');await p.selectOption('#dcExportRack','12');
    await p.click('#dcExportConfirm');await p.waitForURL('**/studio.html',{timeout:40000});
    await p.waitForFunction(()=>window.NOAH_APP?.getProject().bayface?.items.length===22,null,{timeout:20000});
    const next=await p.evaluate(()=>window.NOAH_APP.getProject().bayface);
    assert.equal(next.items.filter(i=>i.kind==='dwdm').length,2);assert.equal(next.racks.length,4);
    assert.equal(await p.locator('#bayfaceWorld [data-wiring-path]').count(),6);
    await p.click('#bayfaceFitAll');await shot('bayface');
   }
   await p.goto(target,{waitUntil:'domcontentloaded'});
   await p.waitForSelector('#siteProject[open]');await click('#siteProject .site-x');await p.waitForTimeout(2180);
   assert.equal(await p.locator('#epochInvite').count(),0);
   assert.deepEqual(errors,[]);console.log(name,'showcase and single 2126 invitation OK');await p.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.log(e.stack.slice(-560));process.exitCode=1});
