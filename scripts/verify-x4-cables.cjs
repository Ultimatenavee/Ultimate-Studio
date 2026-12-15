const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const target=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
const dir='artifacts/x4/'+(process.env.UTS_TEST_URL?'live':'local');
fs.mkdirSync(dir,{recursive:true});
const key='ultimate-datacenter-design-v1-empty';
const id='huawei-ne8000-x4',mpu='CR8D0MPUA1C0',lpu='CR8D00EENBC1';
const item=(n,u)=>({id:'PE'+n,name:'PE-'+n,model:id,size:10,u});
const r={name:'Network',id:'R01',units:42,x:-4,z:-6,zone:'network',rotation:0,items:[item(1,25),item(2,13)]};
const data={racks:[r],noSamples:true};
const v0='V800R012C00SPC300',v1='V800R012C10SPC300',v2='V800R021C10SPC600';
const touch=process.argv.includes('--touch');
const lead=n=>({id:'f'+n,medium:'os2',label:'CORE-0'+n,speed:100000,path:'left',color:n===1?'#ffc700':'#ec6059',slack:.6,
 a:{device:'PE1',port:'slot-1-'+lpu+'-'+n},b:{device:'PE2',port:'slot-1-'+lpu+'-'+n}});
(async()=>{
 const b=await chromium.launch({headless:true,channel:'msedge'});
 const p=await b.newPage(touch?{viewport:{width:393,height:852},hasTouch:true,isMobile:true}:{viewport:{width:1440,height:900}});
 const errors=[];p.setDefaultTimeout(7500);
 p.on('pageerror',e=>{console.log(e.message.slice(0,130));errors.push(e.message)});
 p.on('console',e=>{if(e.type()==='error'){console.log(e.text().slice(0,238));errors.push(e.text())}});
 const shot=async name=>{await p.waitForTimeout(250);await p.screenshot({path:dir+'/'+(touch?'touch-':'')+name+'.jpg',quality:93})};
 const ready=async()=>{await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:65000});await p.evaluate(()=>window.__UTS_WORLD__.assetsReady(3500))};
 const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)).racks[0].items,key);
 const pose=async(x,y,z,fov=46,walking=false)=>{
  await p.evaluate(async({x,y,z,fov,walking})=>{
   const w=window.__UTS_WORLD__,s=w.snapshot();
   Object.assign(s.interior,{position:[x,y,z],rotation:[0,0,0,'YXZ'],target:[x,y,-5.45],walking,autoRotate:false,overviewMode:false,rackEditing:false,fov});
   await w.restore(s);w.renderReady();
  },{x,y,z,fov,walking});await p.waitForTimeout(390)
 };
 const tap=async(x,y)=>touch?p.touchscreen.tap(x,y):p.mouse.click(x,y);
 const select=async(s,v)=>{await p.selectOption(s,v);await p.waitForFunction(()=>!document.querySelector('#dcDesigner[aria-busy]'))};
 const card=sku=>'[data-pe-card="'+sku+'"]',slot=n=>'#dcDesigner [data-pe-slot="'+n+'"]';
 try{
  await p.addInitScript(({data,key})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(data))},{data,key});
  await p.goto(target+'?debug=dc&layout=empty',{waitUntil:'domcontentloaded',timeout:65000});await ready();
  if(!process.argv.includes('--cable')){
   await pose(-4,1.5,-4.43,39,true);
   const center=await p.evaluate(()=>{const pt=window.__UTS_WORLD__.deviceProjection(0,'PE1')(.5,.5),b=document.querySelector('#viewport').getBoundingClientRect();return [pt[0]+b.left,pt[1]+b.top]});
   await tap(...center);
   const panel='#dcDesigner ',ver=panel+'[data-x4-version]',sfu=panel+'[data-x4-sfu]';
   await p.waitForSelector(ver);
   assert.equal(await p.locator(sfu+' option').count(),9);
   assert.equal(await p.locator(sfu+' option:enabled').count(),2);
   await select(ver,v0);assert.equal(await p.inputValue(ver),v1);
   assert.match(await p.innerText('#dcToolStatus'),/CR8D00EENBC1/);
   await p.click('[data-action=emptyX4]');await p.waitForSelector('[data-action=emptyX4]',{state:'detached'});
   await select(ver,v0);
   assert.equal(await p.locator(card(lpu)).count(),0);assert(!await p.isDisabled(card(mpu)));
   assert.match(await p.innerText(panel+'[data-x4-summary]'),/V800R012C10SPC300/);
   await shot('blocked');
   await p.click(card(mpu));await p.click(slot(4));await p.waitForSelector(slot(4)+'.installed');
   await select(ver,v2);await select(sfu,'03050BEA-001');
   assert(!await p.isDisabled(card(lpu)));await p.click(card(lpu));await p.click(slot(0));await p.waitForSelector(slot(0)+'.installed');
   await select(ver,v1);
   assert.equal(await p.inputValue(ver),v2);assert.match(await p.innerText('#dcToolStatus'),/03050BEA-001/);
   const u=(await state())[0];assert.deepEqual(u.x4,{version:v2,sfu:'03050BEA-001'});assert.equal(u.boards[0],lpu);assert.equal(u.boards[4],mpu);
   await shot('installed');await p.click('#dcToolClose');
   await p.click('#cablingOpen');await p.click('#dcWireForm');await p.click('#patchStudio [data-tab=boards]');
   await p.selectOption('#peDevice','PE1');
   const form='#patchStudio ';
   await select(form+'[data-x4-version]',v1);assert(await p.isDisabled('#peApply'));
   await select(form+'[data-x4-sfu]','03059130');assert(!await p.isDisabled('#peApply'));
   await select(form+'[data-x4-version]',v0);assert(await p.isDisabled('#peApply'));
   await select(form+'[data-x4-version]',v1);await p.click('#peApply');
   await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).racks[0].items[0].x4.sfu==='03059130',key);
   await p.click('#patchClose');console.log('X4 panel, disabled options, wrong release, slots, alternate form passed');
  }
  if(!touch&&!process.argv.includes('--cable')){
   r.items[0].boards=['X4-03050DCJ','X4-03050LLA','X4-03050DMJ','X4-03050KPH','',''];
   r.items[0].x4={sfu:'03050BBK',version:'V800R026C00SPC500'};
   await p.evaluate(({key,data})=>localStorage.setItem(key,JSON.stringify(data)),{key,data});
   await p.reload({waitUntil:'domcontentloaded'});await ready();
   await pose(-4,1.49,-4.43,30,false);
   await p.mouse.move(124,520);
   await p.waitForTimeout(1300);
   await shot('mixed');
   assert.deepEqual((await state())[0].boards,r.items[0].boards);
  }
  for(const x of r.items){x.x4={sfu:'03059130',version:v1};x.boards=[lpu,'','','',mpu,mpu]}
  r.items[0].patchLeads=[lead(1),lead(2)];
  await p.evaluate(({key,data})=>localStorage.setItem(key,JSON.stringify(data)),{key,data});
  await p.reload({waitUntil:'domcontentloaded'});await ready();
  const aim=async()=>{
   await pose(touch?-4.332:-4,1.1,-4.27,44);
   return p.evaluate(()=>{
    const w=window.__UTS_WORLD__,s=w.snapshot().interior,b=document.querySelector('#viewport').getBoundingClientRect();
    const [x,y,z]=s.position;
    const scale=(b.height/2)/Math.tan(s.fov*Math.PI/360)/(z-(-6+.454));
    return [b.left+b.width/2+(-4-.332-x)*scale,b.top+b.height/2+(y-1.10)*scale];
   });
  };
  const pt=await aim();console.log('cable point',pt);
  if(!touch){
   await p.mouse.move(...pt);await p.waitForSelector('#dcCableHint:not([hidden])');
   assert.match(await p.innerText('#dcCableHint'),/CORE-01/);await shot('glow');
   await p.mouse.move(pt[0]+65,pt[1]);await p.waitForSelector('#dcCableHint[hidden]',{state:'attached'});
  }
  await tap(...pt);await p.waitForSelector('#cableEdit');
  assert.match(await p.innerText('#patchHeading'),/CORE-01/);
  await shot('selected');
  if(await p.locator('#cableChoice').count()){
   await p.selectOption('#cableChoice','f2');assert.match(await p.innerText('#patchHeading'),/CORE-02/);
   await p.selectOption('#cableChoice','f1');
  }
  await p.click('#cableEdit');
  assert.equal(await p.inputValue('#wireLabel'),'CORE-01');
  assert.match(await p.inputValue('#aPort'),/CR8D00EENBC1-1$/);
  await p.fill('#wireLabel','CORE-02');await p.click('#wireSave');
  await p.waitForFunction(()=>document.querySelector('#patchStudio output')?.textContent.includes('ไม่ซ้ำ'));
  await p.fill('#wireLabel','DC-TEST');await p.fill('#wireSlack','1.5');await p.fill('#wireColor','#40cc91');
  await p.click('#wireSave');await p.waitForSelector('#patchStudio',{state:'detached'});
  const first=await state();assert.equal(first[0].patchLeads.length,2);
  const changed=first[0].patchLeads.find(l=>l.id==='f1');
  assert.deepEqual(changed,{...lead(1),label:'DC-TEST',color:'#40cc91',slack:1.5});
  await p.reload({waitUntil:'domcontentloaded'});await ready();await tap(...await aim());await p.waitForSelector('#cableRemove');
  if(await p.locator('#cableChoice').count())await p.selectOption('#cableChoice','f1');
  assert.match(await p.innerText('#patchHeading'),/DC-TEST/);
  await p.click('#cableRemove');await p.click('#cableCancel');assert.equal((await state())[0].patchLeads.length,2);
  await p.click('#cableRemove');await p.click('#cableConfirm');await p.waitForSelector('#patchStudio',{state:'detached'});
  const left=(await state())[0].patchLeads;assert.deepEqual(left,[lead(2)]);
  await p.click('#cablingOpen');await p.click('#dcWireForm');
  for(const side of ['a','b']){
   await p.selectOption('#'+side+'Unit',side==='a'?'PE1':'PE2');
   assert.equal(await p.locator('#'+side+'Port option[value$="CR8D00EENBC1-1"]:enabled').count(),1);
   assert.equal(await p.locator('#'+side+'Port option[value$="CR8D00EENBC1-2"]:disabled').count(),1);
  }
  assert.deepEqual(errors,[]);console.log('PASS direct cable edit, duplicate protection, persistence, cancel, disconnect, both ends free and neighbour retained',touch?'touch':'mouse');
 }catch(e){await shot('failure');throw e}finally{await b.close()}
})().catch(e=>{console.error(String(e.stack).slice(0,647));process.exitCode=1});
