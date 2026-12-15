const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const key='ultimate-datacenter-design-v1-empty',dir='artifacts/front/';
const rack={id:'R01',name:'Demo',units:42,x:-4,z:-6,zone:'network',rotation:0,items:[
 {id:'high',model:'huawei-ne8000-f1a',name:'High device',size:1,u:42},
 {id:'multi',model:'huawei-ne8000-x4',name:'X4',size:10,u:29,...(require('../web/x4-hardware.js'),globalThis.UTS_X4.snapshot())}
]};
const mobile=process.argv.includes('--touch'),tablet=process.argv.includes('--ipad');
const viewport=mobile?{width:393,height:852}:tablet?{width:820,height:1180}:{width:1440,height:900};
(async()=>{
 fs.mkdirSync(dir,{recursive:true});
 const browser=await chromium.launch({channel:'msedge'});
 const p=await browser.newPage({viewport,hasTouch:tablet||mobile,isMobile:tablet||mobile}),errors=[];
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,125))});
 p.setDefaultTimeout(14000);
 const pick=sel=>mobile||tablet?p.tap(sel):p.click(sel);
 const snap=()=>p.evaluate(()=>window.__UTS_WORLD__.snapshot().interior);
 const check=async(id,u,size)=>{
  await p.waitForTimeout(500);
  const s=await snap(),y=.19+(u-1+size/2)*.04445;
  assert(!s.walking);assert(Math.abs(s.position[1]-y)<.0001);
  assert(Math.abs(s.target[1]-y)<.0001);
  const rect=await p.evaluate(id=>{
   const f=window.__UTS_WORLD__.deviceProjection(0,id);
   return f?[f(0,0),f(1,0),f(0,1),f(1,1)]:null;
  },id);
  assert(rect);const [a,b,c,d]=rect;
  assert(Math.abs(a[1]-b[1])<.01&&Math.abs(a[0]-c[0])<.01);
  assert(a[0]>0&&a[1]>0&&d[0]<viewport.width&&d[1]<viewport.height);
  console.log('PASS aligned',id,viewport.width,y,s.position,rect.map(pt=>pt.map(Math.round)));
  await p.screenshot({path:dir+id+viewport.width+'.jpg',quality:91});
 };
 try{
  await p.addInitScript(({key,rack})=>localStorage.setItem(key,JSON.stringify({racks:[rack],noSamples:true})),{key,rack});
  await p.goto((process.env.UTS_TEST_URL||'http://127.0.0.1:8080/')+'?debug=dc&layout=empty&view=aisle',{timeout:60000,waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
  await p.evaluate(async()=>{
   const w=window.__UTS_WORLD__,s=w.snapshot();
   Object.assign(s.interior,{position:[-4,1.5,-4.47],target:[-4,1.5,-5.5],rotation:[Math.atan2(.19+41.5*.04445-1.5,1.04),0,0,'YXZ'],walking:true,autoRotate:false,overviewMode:false,rackEditing:false,fov:60});
   await w.restore(s);await w.assetsReady(3000);w.renderReady();
  });
  await p.waitForTimeout(700);
  const before=await snap();
  if(!mobile&&!tablet){
   const pt=await p.evaluate(()=>{const f=window.__UTS_WORLD__.deviceProjection(0,'high'),b=document.querySelector('#viewport').getBoundingClientRect();const [x,y]=f(.5,.5);return [b.x+x,b.y+y]});
   await p.mouse.move(...pt);await p.keyboard.press('f');
  }else{
   await p.screenshot({path:dir+'before'+viewport.width+'.jpg',quality:90});
   await pick('#walkFront');
   if(await p.isVisible('#dcFrontDevice')){
    console.log('using list fallback');
    await p.selectOption('#dcFrontDevice','high');await pick('#focusFront');
   }
  }
  await check('high',42,1);
  await p.evaluate(()=>window.__UTS_WORLD__.zoom(.92));
  const z=await snap();assert(Math.abs(z.position[1]-z.target[1])<.0001);
  await pick('#rackCameraToggle');await p.selectOption('#dcFrontDevice','multi');await pick('#focusFront');
  await check('multi',29,10);assert.deepEqual(errors,[]);
  await p.keyboard.press('Escape');await p.waitForTimeout(250);
  const restored=await snap();
  assert(restored.walking);assert(Math.abs(restored.position[1]-before.position[1])<.005);
  assert(Math.abs(restored.rotation[0]-before.rotation[0])<.005);
  {
   await p.evaluate(async()=>{
    const w=window.__UTS_WORLD__,s=w.snapshot();
    s.interior.rotation=[-.34,0,0,'YXZ'];await w.restore(s);w.renderReady();
   });
   const clickRack=async()=>{
    // Walking and the rack view have different viewport offsets on phones.
    const b=await p.locator('#viewport').boundingBox();
    const center=[b.x+b.width*.5,b.y+b.height*.5];
    return mobile||tablet?p.touchscreen.tap(...center):p.mouse.click(...center);
   };
   await clickRack();
   await p.waitForFunction(()=>window.__UTS_WORLD__.scrollRackActive(),null,{timeout:5000});
   await p.waitForSelector('#deviceLibrary:visible');
   assert.equal((await p.innerText('#libraryCount')).trim(),'54 / 54');
   assert.equal(await p.getAttribute('#toggleLibrary','aria-expanded'),'true');
   assert.equal(await p.locator('dialog[open]').count(),0);
   await pick('#closeLibrary');
   await p.waitForSelector('#deviceLibrary',{state:'hidden'});
   await clickRack();
   await p.waitForSelector('#deviceLibrary:visible');
   assert.equal(await p.locator('dialog[open]').count(),0);
   await p.screenshot({path:dir+'rack-library'+viewport.width+'.jpg',quality:93});
   console.log('PASS Device Library 54 / 54 on rack click and reselect');
   if(mobile||tablet){assert.deepEqual(errors,[]);return}
   const straight=await snap(),page=await p.evaluate(()=>window.scrollY);
   const wheel=async n=>{await p.mouse.wheel(0,n);await p.waitForTimeout(160);return snap()};
   const down=await wheel(100);assert(down.position[1]<straight.position[1]);
   assert.equal(down.position[2],straight.position[2]);assert.equal(down.fov,straight.fov);
   assert(Math.abs(down.target[1]-down.position[1])<.0001);
   const up=await wheel(-100);assert(up.position[1]>down.position[1]);
   await p.keyboard.down('Control');const zoom=await wheel(-120);await p.keyboard.up('Control');
   assert(zoom.position[2]<up.position[2]);assert(Math.abs(zoom.position[1]-up.position[1])<.0001);
   for(let n=0;n<6;n++)await wheel(-400);
   const top=await snap();assert(Math.abs(top.position[1]-(.19+41.5*.04445))<.0001);
   for(let n=0;n<6;n++)await wheel(400);
   assert(Math.abs((await snap()).position[1]-(.19+.5*.04445))<.0001);
   assert.equal(await p.evaluate(()=>window.scrollY),page);
   await p.keyboard.press('Escape');await p.waitForTimeout(250);
   assert((await snap()).walking);assert.deepEqual(errors,[]);
   console.log('PASS click rack, wheel U1–U42, Ctrl zoom, page stable, Esc to walk');
  }
 }catch(e){await p.screenshot({path:dir+'error'+viewport.width+'.jpg'});throw e}
 finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,530));process.exitCode=1});
