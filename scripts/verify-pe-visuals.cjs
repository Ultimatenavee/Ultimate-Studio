const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const models=require('../src/datacenter/devices.json');
const target=process.env.UTS_TEST_URL||'http://127.0.0.1:8080/';
const dir='artifacts/pe/'+(process.env.UTS_TEST_URL?'live':process.argv[2]||'after');
fs.mkdirSync(dir,{recursive:true});
const m8='huawei-ne8000-m8',m14='huawei-ne8000-m14',x4='huawei-ne8000-x4',x8='huawei-ne40e-x8a';
const ten='CR5D00LAXF91',twenty='CR5D00E4XM25',q='CR5D0E5XMF94',ipu='CR8DIPU480C1',mpu='CR8D0MPUA1C0',lpu='CR8D00EENBC1',sru='CR5D0SRUA870',cfp='CR5D0E2NC75',lge='CR5D00LEXF76';
const cards={
 [m8]:[ten,twenty,q,q+'-50',q+'-40',ten,'','',ipu,ipu],
 [m14]:[ten,q,twenty,q+'-50',ten,'',twenty,'',q,ten,'','',q+'-40',twenty,'CR8D0IPU2TC1','CR8D0IPU2TC1'],
 [x4]:[lpu,lpu,lpu,'',mpu,mpu],
 [x8]:[lge,cfp,'',lge,cfp,lge,'','',sru,sru]
};
const set=Object.keys(cards);
const racks=Array.from({length:8},(_,i)=>{
 const id=set[i%4],m=models.find(m=>m.id===id),u=Math.round(29-m.u/2);
 return {name:'Core '+i,id:'R0'+(i+1),units:42,x:(i%4)*2-3,z:i<4?-6:1,zone:'network',rotation:0,
  items:[{model:id,name:m.name,id:'pe'+i,u,size:m.u,...(i<4?{boards:cards[id]}:{})}]};
});
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
  const p=await browser.newPage({viewport:{width:1480,height:940}});
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,200))});
  p.on('console',m=>{if(m.type()==='error'){errors.push(m.text().slice(0,180));console.log(errors.at(-1))}});
  await p.addInitScript(racks=>localStorage.setItem('ultimate-datacenter-design-v1-empty',JSON.stringify({racks,noSamples:true})),racks);
  await p.goto(target+'?debug=dc&layout=empty',{timeout:60000});
  await p.waitForFunction(()=>window.__UTS_WORLD__?.currentArea()==='datacenter',null,{timeout:60000});
  await p.evaluate(()=>window.__UTS_WORLD__.assetsReady(7000));
  const controls=await p.addStyleTag({content:'body #stage>:not(#viewport),body #viewport>:not(.ayothaya-surface){visibility:hidden!important}'});
  for(let i=0;i<(process.argv.includes('--quick')?4:8);i++){
   const rack=racks[i],item=rack.items[0],id=item.model;
   const {x,y,width,height}=await p.evaluate(async({rack,item,i})=>{
    const w=window.__UTS_WORLD__,s=w.snapshot(),h=item.size*.04445;
    Object.assign(s.interior,{position:[rack.x,.19+(item.u-1+item.size/2)*.04445,rack.z+1.45],rotation:[0,0,0,'YXZ'],walking:false,target:[rack.x,.19+(item.u-1+item.size/2)*.04445,rack.z+.565],rackEditing:false,fov:Math.max(19,Math.atan((h+.045)/1.715)*360/Math.PI)});
    await w.restore(s);await new Promise(r=>setTimeout(r,420));w.renderReady();
    const b=document.getElementById('viewport').getBoundingClientRect(),pt=w.deviceProjection(i,item.id);if(!pt)throw Error('No projection for '+i);
    const a=pt(0,0),c=pt(1,1);
    return {x:b.left+a[0]-17,y:b.top+a[1]-10,width:c[0]-a[0]+34,height:c[1]-a[1]+20};
   },{rack,item,i});
   await p.waitForTimeout(360);
   await p.screenshot({path:dir+'/'+id.split('-').at(-1)+(i<4?'':'-default')+'.png',clip:{x,y,width,height}});
   console.log(id,i,Math.round(width),Math.round(height));
  }
  await controls.evaluate(el=>el.remove());
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
