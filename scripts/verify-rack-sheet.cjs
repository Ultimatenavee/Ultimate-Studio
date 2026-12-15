const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const dir='artifacts/rack-sheet/';
fs.mkdirSync(dir,{recursive:true});
require('../web/x4-hardware.js');
const hw=globalThis.UTS_X4;
const item=(id,model,u,size)=>({id,model,name:'ตัวอย่าง '+id,u,size,serialNumber:'DEMO-'+id});
const snap={...item('X4',hw.model,29,10),...hw.snapshot()};
const rack=(id,x,items)=>({id,x,z:-6,zone:'network',rotation:0,room:'ห้องอุปกรณ์',name:'Rack '+id,units:42,items});
const m='huawei-ne8000-';
const r=rack('R01',-4,[snap,item('M8',m+'m8',24,3),item('M14',m+'m14',17,5),item('IXR','nokia-7250-ixr-6',8,7),item('R6D','nokia-7250-ixr-r6d',1,4)]);
const demo={format:'ultimate-datacenter',version:1,info:{name:'X4 Sample',site:'Demo',code:'DEMO',building:'',floor:'',room:'ห้องอุปกรณ์',owner:'',notes:''},racks:[rack('R01',-4,[{...snap,serialNumber:'',name:'NetEngine 8000 X4'}])]};
fs.writeFileSync(dir+'X4.uts-dc.json',JSON.stringify(demo,null,2));
const s=rack('R02',-2.4,[item('SR','nokia-7750-sr-7s',1,16),item('A',m+'f1a',31,1),item('B',m+'f1a',21,1)]);
s.items[1].patchLeads=Array.from({length:24},(_,i)=>({id:'C'+i,label:'LINK-'+(i+1),speed:10000,medium:'os2',path:i<12?'left':'right',slack:.5,color:['#f2a71b','#45c4ff','#33b89e'][i%3],a:{device:'A',port:'GigabitEthernet0/1/'+i},b:{device:'B',port:'GigabitEthernet0/1/'+i}}));
const tablet=process.argv.includes('--ipad'),touch=tablet||process.argv.includes('--touch');
(async()=>{
 const b=await chromium.launch({channel:'msedge'}),p=await b.newPage(touch?{viewport:tablet?{width:820,height:1180}:{width:393,height:852},hasTouch:true,isMobile:true}:{viewport:{width:1440,height:960}}),errors=[];
 const shot=name=>p.screenshot({path:dir+(tablet?'ipad-':touch?'mobile-':'')+name+'.jpg',quality:93});
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,160))});
 p.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url().slice(-105))});
 p.setDefaultTimeout(15000);
 const get=async(sel,name)=>{
  const [dl]=await Promise.all([p.waitForEvent('download',{timeout:30000}),p.click(sel)]);
  await dl.saveAs(dir+name);assert(fs.statSync(dir+name).size>2000);
  console.log('PASS download',dl.suggestedFilename());
 };
 try{
  await p.goto(process.env.UTS_TEST_URL||'http://127.0.0.1:8080/',{timeout:60000,waitUntil:'domcontentloaded'});
  await p.waitForSelector('#siteProject[open]',{timeout:50000});
  await p.setInputFiles('#siteFile',{name:'example.uts-dc.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({...demo,racks:[r,s]}))});
  await p.waitForSelector('#siteProject',{state:'hidden'}).catch(async e=>{throw Error((await p.innerText('#siteError'))||e.message)});
  await p.click('#designExport',{timeout:45000});
  await get('#dcExportSheet [data-rack-sheet=pdf]','sample.pdf');
  await get('#dcExportSheet [data-rack-sheet=png]','sample.png');
  await p.selectOption('#dcExportScope','all');
  await p.click('#dcExportConfirm');await p.waitForURL('**/studio.html',{timeout:50000});
  await p.waitForFunction(()=>window.NOAH_APP?.getProject().bayface?.items.length===8,null,{timeout:45000});
  await p.waitForSelector('[data-wiring-path]',{state:'attached'});
  const state=()=>p.evaluate(()=>window.NOAH_APP.getProject().bayface);
  const old=await state();
  const paths=await p.locator('[data-wiring-path] path.wire-core').evaluateAll(els=>els.map(e=>e.getAttribute('d')));
  assert.equal(new Set(paths).size,24);assert(paths.every(d=>d.includes(' Q ')));
  await p.click('#bayfaceFitAll');await shot('routes');
  for(const [id,sku] of [['M8','CR5D00LAXF91'],['M14','CR5D00E4XM25'],['X4','LPF-03050LCT-Q-G'],['IXR','IMM36'],['R6D','MDA5'],['SR','XMA18']]){
   const index=old.items.find(i=>i.label.endsWith(' '+id)).id;
   if(await p.isVisible('#responsivePanelClose'))await p.click('#responsivePanelClose');
   await p.locator('[data-bayface-item="'+index+'"]').click();
   if(!await p.isVisible('[data-bay-plug]'))await p.click(touch?'#compactInspector':'#bayfaceInspectorToggle');
   await p.click('[data-bay-plug]');
   if(id==='M8'||id==='M14'){
    await p.click('#swapMPic');
    const detail=await p.innerText('[data-m-pic]');
    assert.match(detail,id==='M8'?/7 PIC · 62 พอร์ต/:/6 PIC · 60 พอร์ต/);
    assert.match(detail,id==='M8'?/9\/3 · ETH_2x100GB_CARD/:/15\/6 · LAN_WAN_10x10GF_CARD/);
    assert.match(detail,id==='M8'?/9\/78, 9\/79/:/15\/76, 15\/77, 15\/78, 15\/79/);
    assert.equal(await p.locator('[data-plug-card^="PIC-"]:visible').count(),id==='M8'?2:1);
    assert(await p.isVisible('[data-plug-card="CR5D00LAXF91"]'));
    const spare=id==='M8'?4:7;
    await p.click('[data-plug-card="PIC-10X10G"]');await p.click('[data-plug-slot="'+spare+'"]');
    assert.equal(await p.inputValue('[data-slot="'+spare+'"]'),'PIC-10X10G');
    await p.click('[data-unplug]');
    await p.click('[data-save]');
    await p.waitForFunction(id=>window.NOAH_APP.getProject().bayface.items.find(i=>i.id===id).mPic==='pic-status-v1',index);
    await p.waitForSelector('#patchStudio:not([aria-busy])');
    await p.click('[data-plug-slot="1"]');
    await p.click('[data-unplug]');
    assert.equal(await p.locator('[data-plug-card^="PIC-"]:visible').count(),id==='M8'?2:1);
    assert(await p.isVisible('[data-plug-card="CR5D00LAXF91"]'));
    await p.click('[data-plug-card="PIC-10X10G"]');await p.click('[data-plug-slot="1"]');
    await p.click('#swapMPic');
    console.log('PASS sample PIC, FlexE and isolated custom draft',id);
   }
   const card=p.locator('[data-plug-card="'+sku+'"]');
   if(id!=='X4')await card.waitFor();
   const slot=p.locator('[data-plug-slot="1"]');
   async function unplug(){
    if(touch){await slot.tap();await p.tap('[data-unplug]')}
    else{await slot.click();await p.keyboard.press('Delete');await p.keyboard.press('Delete')}
    assert.equal(await p.inputValue('[data-slot="1"]'),'');
    assert.equal((await state()).items.length,8);
   }
   if(id==='X4'){
    assert.equal(await p.locator('[data-plug-card]:visible').count(),0);
    await p.click('button[data-lpuf-slot="3"]');
    assert.equal(await p.getAttribute('[data-lpuf-slot="3"]','aria-pressed'),'true');
    assert.equal(await p.locator('[data-add-pic]').count(),2);
    const inventory=await p.innerText('[data-x4-inventory]');
    for(const label of ['MPUA10','CR8DSFUI4TDE','PAH-3000WA','FAN-240SB-B','CR8D0LJXXCCP','1/10G','03034RMB'])assert(inventory.includes(label),label);
    assert.equal(await p.inputValue('[data-slot="3"]'),'LPF-03050LCT-Q-0');
    await p.click('[data-add-pic="LAN_WAN_36x10GF_CARD"]');
    await p.click('[data-pic-cell="3/1"]');
    assert.equal(await p.inputValue('[data-slot="3"]'),'LPF-03050LCT-Q-G');
    assert.match(await p.innerText('[data-pic-summary]'),/123 พอร์ต/);
    await p.click('[data-save]');
    await p.waitForFunction(id=>window.NOAH_APP.getProject().bayface.items.find(i=>i.id===id).boards[2]==='LPF-03050LCT-Q-G',index);
    await p.waitForSelector('#patchStudio:not([aria-busy])');
    await p.click('[data-pic-cell="3/1"]');
    await shot('pic');
    if(touch)await p.tap('[data-remove-pic]');else await p.keyboard.press('Delete');
    assert.equal(await p.inputValue('[data-slot="3"]'),'LPF-03050LCT-Q-0');
    await p.click('#pePreset');
    await p.click('[data-save]');
    await p.waitForFunction(id=>window.NOAH_APP.getProject().bayface.items.find(i=>i.id===id).boards[2]==='LPF-03050LCT-Q-0',index);
    await p.waitForSelector('#patchStudio:not([aria-busy])');
    console.log('PASS independent PIC add, save, select, remove and restore');
    assert.match(await p.innerText('[data-pic-summary]'),/87 พอร์ต/);
    assert.match(await p.innerText('[data-pic-summary]'),/LAN_WAN_36x10GF_CARD\s+1\/1, 2\/0/);
    assert.match(await p.innerText('[data-pic-detail]'),/2\/1 · ETH_5x100GB_CARD/);
    assert.equal(await p.locator('[data-x4-version],[data-x4-sfu]').count(),0);
    await unplug();
    assert.equal((await state()).items.find(i=>i.id===index).boards[0],'LPF-03050LCT-Q-G');
    assert.equal(await p.locator('[data-plug-card]:visible').count(),0);
    assert.match(await p.innerText('[data-pic-summary]'),/46 พอร์ต/);
    await p.click('[data-save]');
    await p.waitForFunction(id=>window.NOAH_APP.getProject().bayface.items.find(i=>i.id===id).x4.inventory==='display-elabel-plan-v1',index);
    await slot.waitFor();assert.equal(await p.inputValue('[data-slot="1"]'),'');
    await shot('removed');
   }
   if(id==='X4')await p.click('#pePreset');
   else if(!touch&&id==='M8'){
    await p.locator('[data-plug]').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await card.dragTo(slot);
   }
   else{if(touch)await card.tap();else await card.click();if(id==='M14'){await p.waitForTimeout(320);await shot('cards')}if(touch)await slot.tap();else await slot.click()}
   assert.equal(await p.inputValue('[data-slot="1"]'),sku);
   await p.click('[data-save]');
   await p.waitForFunction(([index,sku])=>window.NOAH_APP.getProject().bayface.items.find(i=>i.id===index)?.boards?.[0]===sku,[index,sku]);
   if(id==='M8'||id==='IXR'){
    await p.waitForSelector('#patchStudio:not([aria-busy])');
    await unplug();
    await p.fill('[data-plug] input','abc');
    await p.keyboard.press('Home');await p.keyboard.press('Delete');
    assert.equal(await p.inputValue('[data-plug] input'),'bc');
    assert.equal((await state()).items.find(i=>i.id===index).boards[0],sku);
   }
   await p.click('#patchClose');await p.waitForSelector('#patchStudio',{state:'detached'});
   if(id==='X4'){
    if(await p.isVisible('#responsivePanelClose'))await p.click('#responsivePanelClose');
    const face=p.locator('[data-bayface-item="'+index+'"] [data-board-slot="2"]');
    await face.scrollIntoViewIfNeeded();
    const box=await face.boundingBox();
    if(touch)await p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
    else await p.mouse.click(box.x+box.width/2,box.y+box.height/2);
    await p.waitForSelector('[data-bay-remove]',{state:'attached'});
    if(touch){
     if(!await p.isVisible('[data-bay-remove]'))await p.click('#compactInspector');
     await p.tap('[data-bay-remove]');
    }else await p.keyboard.press('Delete');
    await p.waitForSelector('[data-unplug]');
    assert.equal(await p.inputValue('[data-slot="2"]'),'');
    assert.equal(await p.inputValue('[data-slot="1"]'),'LPF-03050LCT-Q-G');
    await p.click('#patchClose');await p.waitForSelector('#patchStudio',{state:'detached'});
    assert.deepEqual((await state()).items.find(i=>i.id===index).boards,hw.snapshot().boards);
    console.log('PASS board click, remove and cancel on Bayface canvas');
   }
   console.log('PASS plug',id,sku);
  }
  await get('[data-report=pdf]','bayface.pdf');
  await get('[data-report=png]','bayface.zip');
  assert.equal((await state()).items.flatMap(i=>i.patchLeads||[]).length,24);
  assert.deepEqual(errors,[]);
 }catch(e){await shot('error');console.log((await p.locator('#patchStudio output, #dcExportSheet output, #siteError').allTextContents()).join(' ').slice(-230));throw e}
 finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,660));process.exitCode=1});
