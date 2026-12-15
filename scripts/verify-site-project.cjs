const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const url=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
const dir='artifacts/projects/'+(process.env.UTS_TEST_URL?'live':'local');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true}),errors=[];
 try{
 async function fresh(){
  const p=await browser.newPage({viewport:{width:1400,height:900}});
  p.on('pageerror',e=>{console.log(e.message.slice(0,130));errors.push(e.message)});
  p.setDefaultTimeout(12500);
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForSelector('#siteProject[open]',{timeout:30000});
  return p;
 }
 const snap=async(p,name)=>{await p.waitForTimeout(370);await p.screenshot({path:dir+'/'+name+'.jpg',quality:93})};
 const get=p=>p.evaluate(()=>Object.entries(localStorage).filter(([k])=>k.startsWith('ultimate-datacenter-site-v1:')).map(([,v])=>JSON.parse(v)));
 const p=await fresh();
 const type=(k,v)=>p.fill('#siteForm [name='+k+']',v);
 await type('name','Metro Core Expansion');await type('site','Bangkok DC 01');await type('code','BKK-01');
 await type('building','อาคาร A');await type('floor','3');await type('room','Data Hall 2');await type('owner','Network Operations');await type('count','2');
 await snap(p,'create');
 await p.setViewportSize({width:393,height:852});await snap(p,'phone');
 await p.click('#siteForm [type=submit]');await p.waitForSelector('#siteProject',{state:'hidden'});
 assert.equal((await get(p))[0].racks.length,2);assert((await get(p))[0].racks.every(r=>!r.items.length));
 await p.setViewportSize({width:1400,height:900});await p.click('#dcProject');
 const download=p.waitForEvent('download');await p.click('[data-site-action=download]');
 const file=dir+'/sample.uts-dc.json';await (await download).saveAs(file);
 const doc=JSON.parse(fs.readFileSync(file));
 assert.equal(doc.info.site,'Bangkok DC 01');assert.equal(doc.racks[0].room,'Data Hall 2');
 await p.reload();await p.waitForSelector('[data-site-index="0"]');await p.click('[data-site-index="0"]');
 await p.click('#dcProject');await p.click('[data-site-action=copy]');await type('name','Metro DR');await p.click('#siteForm [type=submit]');
 await p.waitForSelector('#siteProject',{state:'hidden'});assert.equal((await get(p)).length,2);
 await p.click('#dcProject');await p.click('[data-site-action=list]');await snap(p,'list');await p.close();
 const q=await fresh();
 const load=content=>q.setInputFiles('#siteFile',{name:'test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(content))});
 await load({...doc,version:4});await q.waitForSelector('#siteError:not(:empty)');
 assert.equal((await get(q)).length,0);
 const mpu='CR8D0MPUA1C0',lpu='CR8D00EENBC1';
 doc.racks.forEach((r,i)=>r.items=[{id:'PE'+i,name:'PE-'+i,model:'huawei-ne8000-x4',size:10,u:28-i*15,
  boards:[lpu,'','','',mpu,mpu],x4:{sfu:'03059130',version:'V800R012C10SPC300'}}]);
 doc.racks[0].items[0].patchLeads=[{id:'test',label:'BKK-100G',color:'#2ebd7c',medium:'os2',speed:100000,path:'right',slack:1,a:{device:'PE0',port:'slot-1-'+lpu+'-1'},b:{device:'PE1',port:'slot-1-'+lpu+'-1'}}];
 await load(doc);
 await q.waitForSelector('#siteProject',{state:'hidden'}).catch(async e=>{throw Error((await q.innerText('#siteError'))||e.message)});
 assert.deepEqual((await get(q))[0].racks,doc.racks);
 await q.click('#dcProject');
 const exported=q.waitForEvent('download');await q.click('[data-site-action=download]');
 const sample=dir+'/Metro-Core.uts-dc.json';await (await exported).saveAs(sample);
 const saved=JSON.parse(fs.readFileSync(sample));assert.deepEqual(saved,doc);
 await q.click('[data-site-action=close]');
 await q.waitForSelector('#designExport',{timeout:45000});
 await q.click('#designExport');await q.uncheck('#dcShowWiring');await q.click('#dcExportConfirm');
 await q.waitForURL('**/studio.html',{timeout:40000});
 await q.waitForFunction(()=>window.NOAH_APP?.getProject().bayface?.items.length===2);
 const state=()=>q.evaluate(()=>window.NOAH_APP.getProject().bayface);
 assert.equal((await state()).showWiring,false);assert.equal((await state()).items[0].patchLeads.length,1);
 assert.equal((await state()).racks[0].phase,doc.info.code);
 const svgPaths=()=>q.evaluate(async()=>{const {svg}=await window.NOAH_BAYFACE.svg(async()=>'data:image/png;base64,');return svg.includes('data-wiring-path')&&svg.includes('BKK-100G')});
 assert.equal(await svgPaths(),false);
 const paths=q.locator('#bayfaceWorld [data-wiring-path]');assert.equal(await paths.count(),0);
 await q.click('#bayfaceWiring');await paths.first().waitFor({state:'attached'});
 assert.equal(await svgPaths(),true);
 await q.click('#bayfaceFitAll');await snap(q,'bayface');
 assert((await paths.first().locator('path').first().getAttribute('d')).includes(' V '));
 await q.click('#bayfaceWiring');assert.equal(await paths.count(),0);assert.equal((await state()).items[0].patchLeads.length,1);
 assert.deepEqual(errors,[]);console.log('Project form, local restore, duplicate, JSON isolated browser, X4, wires on/off passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(-710));process.exitCode=1});
