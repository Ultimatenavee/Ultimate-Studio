const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const phase=process.argv[2]||'current',dir='artifacts/pond/'+phase;
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await b.newPage({viewport:{width:1280,height:780}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(-520));errors.push(m.text())}});
 await p.addInitScript(()=>{
  let gl=WebGL2RenderingContext.prototype,orig=gl.clear;
  window.painted=[];
  gl.clear=function(mask){
    if(this.canvas.isConnected&&(mask&this.COLOR_BUFFER_BIT)&&!this.getParameter(this.DRAW_FRAMEBUFFER_BINDING))window.painted.push(performance.now());
    return orig.call(this,mask)
  }
 });
 await p.goto((process.env.UTS_TEST_URL||'http://127.0.0.1:8080/')+'?debug=dc&layout=showcase',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.__UTS_WORLD__,null,{timeout:60000});
 const station=()=>p.evaluate(()=>window.__UTS_WORLD__.stationStats());
 const sound=()=>p.evaluate(()=>window.__UTS_WORLD__.soundStats());
 const pos=()=>p.evaluate(()=>window.__UTS_WORLD__.snapshot().interior.position);
 const shot=async n=>{await p.waitForTimeout(640);await p.screenshot({path:dir+'/'+n+'.jpg',quality:94})};
 const key=async k=>{await p.keyboard.down(k);await p.waitForTimeout(700);await p.keyboard.up(k)};
 await shot('hall');
 const visible=(await station()).assembled;
 assert(visible.length>3);
 await p.keyboard.press('t');
 await p.waitForFunction(()=>window.__UTS_WORLD__.soundStats().playing,null,{timeout:40000});
 await p.waitForFunction(()=>document.body.dataset.year==='2126'&&!document.querySelector('#epochToggle').disabled,null,{timeout:60000});
 await shot('future');await key('w');await shot('aisle');
 assert.equal((await sound()).crossings,1);
 assert.equal((await sound()).playing,false);
 const retained=(await station()).assembled;assert(visible.every(id=>retained.includes(id)));
 console.log('Assemblies still on rack',visible.length,retained.length);
 await p.locator('#visitPond').evaluate(el=>el.click());
 await p.waitForTimeout(2100);
 const stats=await p.evaluate(async()=>{
  const start=performance.now();window.painted=[];
  let ticks=0;
  do{await new Promise(requestAnimationFrame);ticks++}while(performance.now()-start<6500);
  const ms=performance.now()-start,a=window.painted,delta=a.slice(1).map((t,i)=>t-a[i]).sort((a,b)=>a-b);
  return {fps:Math.round(a.length*10000/ms)/10,raf:Math.round(ticks*1000/ms),p95:Math.round(delta[Math.floor(delta.length*.95)]),hud:document.querySelector('#performanceHud').textContent,pose:window.__UTS_WORLD__.snapshot().interior.position}
 });
 console.log(phase,stats);fs.writeFileSync(dir+'/frames.json',JSON.stringify(stats));await shot('pond');assert(stats.fps>0);
 assert(stats.pose[0]>9);
 await p.mouse.click(660,465);await p.waitForTimeout(520);
 assert.equal((await station()).waterTouches,1);await shot('ripples');
 await p.click('#visitPond');assert((await pos())[0]<9);
 await key('s');assert((await pos())[0]>9,'walk from doorway to deck');
 await key('w');assert((await pos())[0]<9,'walk from deck to lab');
 await p.click('#visitPond');assert((await pos())[0]>9);
 await p.emulateMedia({reducedMotion:'reduce'});await p.keyboard.press('t');
 await p.waitForFunction(()=>document.body.dataset.year==='2026');await shot('clean');assert((await pos())[0]<9);assert.equal((await sound()).crossings,1);
 await p.emulateMedia({reducedMotion:'no-preference'});await p.evaluate(()=>{const m=document.getElementById('motion');if(!m.checked)m.click()});
 await p.click('#dcAudio');await p.keyboard.press('t');await p.waitForFunction(()=>document.body.dataset.epochStage==='rise');
 await p.waitForTimeout(550);assert.equal((await sound()).crossings,1);
 await p.keyboard.press('Escape');await p.waitForFunction(()=>document.body.dataset.year==='2126');
 await p.click('#dcAudio');await p.keyboard.press('t');await p.waitForFunction(()=>window.__UTS_WORLD__.soundStats().playing);
 await p.keyboard.press('Escape');await p.waitForFunction(()=>document.body.dataset.year==='2026');
 assert.equal((await sound()).playing,false);assert.equal(errors.length,0);
 console.log('PASS deck, ripple, sound, mute, Escape and retimed transition')
 }finally{await b.close()}
})().catch(e=>{console.error(e.stack.slice(-520));process.exitCode=1});
