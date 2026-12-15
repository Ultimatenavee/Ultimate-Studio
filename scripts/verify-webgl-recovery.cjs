const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
require('../web/x4-hardware.js');
const hw=globalThis.UTS_X4;
const base=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
const lead={id:'wire',label:'Demo',medium:'os2',speed:10000,path:'left',slack:.5,color:'#334455',a:{device:'a',port:'pic-1-1-1'},b:{device:'b',port:'pic-2-0-36'}};
const rack={id:'R01',name:'Rack 01',units:42,x:-4,z:-6,zone:'network',rotation:0,items:[
 {id:'a',model:hw.model,name:'X4 A',size:10,u:29,...hw.snapshot(),patchLeads:[lead]},
 {id:'b',model:hw.model,name:'X4 B',size:10,u:10,...hw.snapshot()}
]};
const key='ultimate-datacenter-design-v1-empty',dir='artifacts/gl/';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try{
 for(const width of [1440,393,820]){
  const p=await b.newPage({viewport:{width,height:width===393?852:960},isMobile:width<900,hasTouch:width<900});
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.log('pageerror',e.message.slice(0,130))});
  p.setDefaultTimeout(18000);
  await p.addInitScript(({key,rack})=>{
   window.glMode='off';window.tries=[];
   localStorage.setItem(key,JSON.stringify({racks:[rack,{...rack,id:'R02',name:'Rack 02',x:-2.4,items:[]}],noSamples:true}));
   const get=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(k,...args){
    if(k==='webgl2'){
     window.tries.push(args[0]?.antialias);
     if(glMode==='off'||(glMode==='reduced'&&args[0]?.antialias!==false))return null;
    }
    return get.call(this,k,...args);
   };
  },{key,rack});
  const shot=s=>p.screenshot({path:dir+s+'-'+width+'.jpg',quality:91});
  const stored=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)).racks[0],key);
  try{
   await p.goto(base+'?debug=dc&layout=empty',{waitUntil:'domcontentloaded',timeout:60000});
   const room='#rack2d.room-open .lite-world canvas';
   await p.waitForSelector(room,{timeout:45000});
   const pixels=()=>p.locator(room).evaluate(c=>c.toDataURL('image/jpeg',.35).slice(-8000));
   await p.waitForTimeout(350);
   await shot('room');
   const start=await pixels();
   await p.locator(room).focus();
   await p.keyboard.down('ArrowLeft');await p.waitForTimeout(250);await p.keyboard.up('ArrowLeft');
   assert.notEqual((await pixels())===start,true);
   await p.click('[data-face]');await p.waitForTimeout(180);await shot('front');
   const straight=await pixels();
   await p.locator(room).hover();await p.mouse.wheel(0,-260);await p.waitForTimeout(220);
   assert.notEqual((await pixels())===straight,true);
   await p.click('[data-detail]');
   await p.waitForSelector('#rack2d [data-drawing] canvas');
   console.log('PASS software 3D, camera, front and U scroll',width);
   assert.equal(await p.locator('.dc-tools').count(),0);
   assert.match(await p.innerText('#rack2d h3'),/2 อุปกรณ์ · 1 สาย/);
   await p.click('#rack2d summary');
   assert.match(await p.innerText('#rack2d details[open]'),/03033MKN/);
   await shot('elevation');
   assert(await p.evaluate(()=>{const root=document.querySelector('#rack2d');return root.scrollWidth<=root.clientWidth+1}));
   await p.selectOption('#rack2d select','1');
   await p.waitForSelector('#rack2d [data-drawing] canvas');
   assert.match(await p.innerText('#rack2d h3'),/0 อุปกรณ์/);
   await p.selectOption('#rack2d select','0');
   await p.click('[data-retry]');
   await p.waitForSelector(room);
   await p.click('[data-detail]');
   await p.waitForSelector('#rack2d [data-drawing] canvas');
   assert.equal(await p.locator('.dc-tools,.ayothaya-surface').count(),0);
   assert.deepEqual(await stored(),rack);
   console.log('PASS WebGL disabled, rack detail, switch, retry and storage',width);
   await p.click('[data-patch="connect"]');
   await p.click('#patchStudio [data-tab=list]');
   assert.match(await p.innerText('#patchStudio'),/Demo/);
   await p.click('#patchClose');
   await p.click('[data-patch="boards"]');
   await p.click('[data-lpuf-slot="3"]');
   await p.click('[data-add-pic="LAN_WAN_36x10GF_CARD"]');
   await p.click('[data-pic-cell="3/1"]');
   await p.click('#peApply');
   await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).racks[0].items[0].boards[2]==='LPF-03050LCT-Q-G',key);
   await p.waitForSelector('#patchStudio:not([aria-busy])');
   await p.click('#patchClose');
   assert.deepEqual((await stored()).items[0].patchLeads,[lead]);
   assert.equal(await p.locator('#rack2d').count(),1);
   await p.click('#rack2d [data-export]');
   const [dl]=await Promise.all([p.waitForEvent('download',{timeout:45000}),p.click('#dcExportSheet [data-rack-sheet=pdf]')]);
   assert.equal(fs.readFileSync(await dl.path()).toString('ascii',0,4),'%PDF');
   await p.click('#dcExportSheet [data-cancel]');
   await p.click('#rack2d [data-project]');await p.waitForSelector('#siteProject[open]');
   console.log('PASS 2D cards, retained connection, wiring list, PDF and projects',width);
   if(width===1440){
    await p.evaluate(()=>{document.querySelector('#siteProject').close();window.glMode='reduced'});
    await p.click('[data-retry]');
    await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
    assert.equal(await p.inputValue('#qualitySelect'),'performance');
    assert.equal(await p.locator('.dc-tools').count(),1);
    assert.equal(await p.locator('#rack2d').count(),0);
    await p.evaluate(()=>{const c=document.querySelector('.ayothaya-surface canvas');window.glMode='on';c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()});
    await p.waitForSelector(room);
    await p.click('[data-retry]');
    await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
    assert.equal(await p.locator('.dc-tools').count(),1);
    assert.equal((await stored()).items[0].boards[2],'LPF-03050LCT-Q-G');
    console.log('PASS reduced graphics, runtime context loss and normal retry');
   }
   assert.deepEqual(errors,[]);
  }catch(e){await shot('error');console.log((await p.innerText('body')).slice(-500));throw e}
  finally{await p.close()}
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(0,620));process.exitCode=1});
