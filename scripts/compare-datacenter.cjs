const {chromium}=require('playwright');
const fs=require('node:fs'), assert=require('node:assert/strict');
const name=process.argv[2]||'current';
assert.match(name,/^[a-z0-9_-]+$/i);
const out='artifacts/datacenter/'+name;
fs.mkdirSync(out,{recursive:true});
const empty=process.argv.includes('--empty');
const touch=process.argv.includes('--touch');
const dims=touch?[390,844]:[1440,960];
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']});
 try {
 const page=await browser.newPage({viewport:{width:dims[0],height:dims[1]},hasTouch:touch,isMobile:touch,deviceScaleFactor:touch?2:1});
 const errors=[],results={shots:{},errors};
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
 page.on('console',m=>{if(m.type()==='error'||/fallback/i.test(m.text()))console.log(m.text().slice(0,240))});
 await page.goto('http://127.0.0.1:8080/?debug=ayothaya&layout='+(empty?'empty':'demo&samples=1'));
 await page.waitForFunction(()=>!!window.__UTS_WORLD__||document.querySelector("#loadStatus")?.textContent.includes("ไม่สำเร็จ"),null,{timeout:120000});
 console.log('ready');
 const visit=walk=>page.evaluate(async walk=>{const w=window.__UTS_WORLD__;await w.visitCampus('datacenter',walk);await w.assetsReady();w.quality(matchMedia('(pointer:coarse)').matches?'performance':'balanced');w.renderReady()},walk);
 const frames=(n=5)=>page.evaluate(async n=>{while(n--)await new Promise(requestAnimationFrame)},n);
 const setPose=(x,y,z,yaw,pitch=0,fov=68)=>page.evaluate(async a=>{
  const w=window.__UTS_WORLD__,s=w.snapshot();
  Object.assign(s.interior,{position:[a[0],1.5,a[2]],rotation:[a[4],a[3],0,'YXZ'],fov:a[5],walking:true,rackEditing:false});
  await w.restore(s);w.renderReady();
 },[x,y,z,yaw,pitch,fov]);
 const save=()=>fs.writeFileSync(out+'/report.json',JSON.stringify(results,null,2));
 async function photo(id){
  await frames(6);
  const info=await page.evaluate(()=>{
   const w=window.__UTS_WORLD__;w.renderReady();
   const {position,rotation,target,fov,walking}=w.snapshot().interior;
   const c=[...document.querySelectorAll('canvas')].find(c=>c.getBoundingClientRect().width>200&&c.checkVisibility({visibilityProperty:true})&&c.getContext('webgl2'));
   if(!c)throw Error("Missing WebGL viewport");
   const gl=c.getContext('webgl2'),ext=gl.getExtension('WEBGL_debug_renderer_info');
   const {calls,triangles,geometries,textures,shadows}=w.museumStats();
   return {position,rotation,target,fov,walking,calls,triangles,geometries,textures,shadows,width:c.width,height:c.height,dpr:devicePixelRatio,effectiveRatio:c.width/c.clientWidth,profile:document.querySelector('#qualitySelect').value,gpu:ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),hud:document.querySelector('#performanceHud').textContent};
  });
  results.shots[id]=info;save();console.log(id,info.calls,info.triangles,info.width,info.height,info.position);
  await page.screenshot({path:out+'/'+id+'-ui.png',timeout:30000});
  const picture=await page.evaluate(()=>{
    const c=[...document.querySelectorAll('canvas')].find(c=>c.getBoundingClientRect().width>200&&c.checkVisibility({visibilityProperty:true})&&c.getContext('webgl2'));
    window.__UTS_WORLD__.renderReady();return c.toDataURL('image/png').split(',')[1]
  });
  fs.writeFileSync(out+'/'+id+'.png',Buffer.from(picture,'base64'));
 }
 await visit(false);await frames(8);
 if(touch){
  for(const [width,height] of [[390,844],[844,390],[820,1180],[1180,820]]){
   await page.setViewportSize({width,height});await frames();
   await visit(false);await photo('overview-'+width);
   await visit(true);await setPose(-5.4,1.62,4.2,-1.43,-.07);await photo('aisle-'+width);
   await page.touchscreen.tap(width/2,height/2);await frames(2);
   await page.evaluate(()=>window.__UTS_WORLD__.exitRackView());
  }
 }else{
  await photo('overview');
  await visit(true);
  await setPose(-5.75,1.61,4.22,-1.48,-.09);await photo('aisle');
  await setPose(-3.55,1.42,-4.31,.18,-.17,72);await photo('front');
  await setPose(-3.33,1.45,8.02,.27,-.15,68);await photo('rear');
  await setPose(-5.85,1.65,8.25,-.42,-.1);await photo('entrance');
  await setPose(-2.12,1.5,-4.58,.23,-.18,61);await photo('edge');
  await setPose(-5.9,1.6,4.2,-1.57,-.09);
  await frames(15);
  results.route=await page.evaluate(async ()=>{
   const w=window.__UTS_WORLD__,samples=[],start=performance.now();
   let t=start;
   for(let i=0;i<240;i++){
    w.teleport(-5.9+i*0.0375,4.2);
    await new Promise(requestAnimationFrame);
    const now=performance.now(),{calls,triangles}=w.museumStats();samples.push([now-t,calls,triangles]);t=now;
   }
   const times=samples.map(s=>s[0]).sort((a,b)=>a-b);
   const mean=idx=>Math.round(samples.reduce((s,p)=>s+p[idx],0)/samples.length);
   return {fps:+(samples.length*1000/(t-start)).toFixed(2),ms:+((t-start)/samples.length).toFixed(2),p95:times[Math.floor(times.length*.95)],calls:mean(1),triangles:mean(2),end:w.snapshot().interior.position,hud:document.querySelector('#performanceHud').textContent};
  });console.log(results.route);save();
 }
 assert.deepEqual(errors,[]);save();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
