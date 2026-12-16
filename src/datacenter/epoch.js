import {uniform} from 'three/tsl';
import {epochMaterial} from './epoch-material.js';
import * as T from 'three';
import {ticketStorm} from './tokyo-life.js';
import {futureCity} from './future-city.js';

// WebGPU adaptation of the lens / accretion disc and depth wave in Tokyo Platform
// by norio (MIT). See assets/datacenter/TOKYO-LICENSE.txt.
// Only the red weather channel of Tokyo Platform's patina.ts is sampled by
// chronology.ts. Bake its periodic noise once, at the scale of the transition.
function decayMap(){
 const n=256,sum=new Float32Array(n*n);
 let seed=101027;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const {lerp,smoothstep,clamp}=T.MathUtils;
 for(let j=0;j<7;j++){
  const k=4<<j,step=n/k,field=Float32Array.from({length:k*k},()=>rand()-.5);
  const weight=158*Math.pow(.694,j);
  for(let y=0;y<n;y++){
   const y0=Math.floor(y/step),y1=(y0+1)%k,v=smoothstep(y/step-y0,0,1);
   for(let x=0;x<n;x++){
    const x0=Math.floor(x/step),x1=(x0+1)%k,u=smoothstep(x/step-x0,0,1);
    sum[y*n+x]+=weight*lerp(lerp(field[y0*k+x0],field[y0*k+x1],u),lerp(field[y1*k+x0],field[y1*k+x1],u),v);
   }
  }
 }
 const map=new T.DataTexture(Uint8Array.from(sum,v=>clamp(128+v,0,255)),n,n,T.RedFormat);
 map.wrapS=map.wrapT=T.RepeatWrapping;
 map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;
 map.generateMipmaps=map.needsUpdate=true;
 return map;
}

export function createEpoch({renderer,scene,root,roof,parts,keyLight,fill,hemisphere,invalidate,lite,gallery=()=>null,onYear=()=>{},onCrossing=()=>{}}){
 const {ceiling,fixtures,wall,liner,floor}=parts;
 let city,erosion,year=2026,run=null,loading=false,disposed=false,skip=false;
 const originalFog=scene.fog.clone();
 function setYear(next){
  year=next;
  const green=next===2126;
  floor.visible=!green;if(parts.bankGate)parts.bankGate.visible=!green;
  if(city){city.weather(green);city.root.visible=green;city.canopy.visible=roof.visible}
  ceiling.visible=fixtures.visible=liner.visible=!green;
  wall.opacity=green?.036:.22;
  keyLight.position.set(...green?[7.8,9,-4.5]:[1,12,1.5]);
  keyLight.color.setHex(green?0xffdda5:0xe5f3ff);keyLight.intensity=green?3.15:1.35;
  hemisphere.intensity=green?1.17:1.1;
  fill.intensity=green?.39:.74;scene.environmentIntensity=green?.63:.94;
  scene.fog=green?new T.Fog(0xb4d9cd,8,46):originalFog.clone();
  const hall=gallery();
  if(hall){
   hall.setYear(next);scene.fog=green?new T.Fog(0xb8dbcf,10,48):new T.Fog(0x344353,38,125);
   keyLight.position.set(green?6:2,12,green?-3:5);
   keyLight.intensity=green?2.85:2.4;keyLight.color.setHex(green?0xffdc9d:0xfff3df);
   hemisphere.intensity=green?1.04:1.2;fill.intensity=green?.76:1.1;
   scene.environmentIntensity=green?.62:.67;
  }
  onYear(next);
  keyLight.shadow.needsUpdate=true;invalidate();
 }
 function restoreRoom(r){
  r.sky?.removeFromParent();
  if(r.gallery)r.gallery.roof.visible=r.roofUp;
  ceiling.material=r.ceilingMaterial;
  r.fade.dispose();
  ceiling.visible=fixtures.visible=r.before===2026;
 }
 function finish(error){
  if(loading)skip=true;
  if(!run)return;
  const r=run;run=null;onCrossing(null);
  if(!r.applied){
   restoreRoom(r);
   if(!disposed&&!error)setYear(r.next);
  }
  delete document.body.dataset.epochStage;
  r.clearPasses();r.a.dispose();r.b.dispose();r.plane.geometry.dispose();r.plane.material.dispose();
  if(error)r.reject(error);else r.done();
  invalidate();
 }
 async function travel(next,camera,instant){
  if(run||loading||next===year||disposed)return;
  const hall=gallery();
  if(next===2126&&(!city||hall)){
   loading=true;skip=false;
   try{if(hall)await hall.prepare();city??=await futureCity(lite,parts);}
   finally{loading=false}
   if(disposed){city.dispose();return}
   city.root.visible=false;if(!city.root.parent)root.add(city.root);
   instant ||= skip;
  }
  document.body.classList.remove('epoch-loading');
  if(instant){setYear(next);return;}
  // Keep the player's position, aim, orbit, and rack selection untouched.
  // Only the tilt uses live 3D. Reuse the peak view throughout the eclipse.
  const pose=camera.clone(),eye=camera.clone();
  // Use the station's auto-look pose (walk.ts) so the horizon remains visible.
  const horizon=new T.Quaternion().setFromEuler(new T.Euler(.117,-.396,0,'YXZ'));
  const stationFov=pose.aspect<1?Math.min(84,68+(1-pose.aspect)*28):Math.max(52,68-(pose.aspect-1)*9);
  const dims=renderer.getDrawingBufferSize(new T.Vector2());
  const scale=Math.min(1,(lite?930:1660)/Math.max(dims.x,dims.y));
  const w=Math.max(1,Math.round(dims.x*scale)),h=Math.max(1,Math.round(dims.y*scale));
  const a=new T.RenderTarget(w,h),b=new T.RenderTarget(w,h);
  for(const target of [a,b])target.depthTexture=new T.DepthTexture(w,h,T.FloatType);
  erosion??=decayMap();
  const clock=uniform(0),aspect=uniform(w/h);
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),epochMaterial(a,b,erosion,clock,aspect,pose.near,pose.far));
  plane.frustumCulled=false;
  const stage=new T.Scene();stage.add(plane);
  const clearPasses=ticketStorm(stage,clock,aspect,lite);
  const ceilingMaterial=ceiling.material,fade=ceilingMaterial.clone();
  fade.transparent=true;fade.depthWrite=false;
  const sky=year===2026?city.sky.clone():null;
  if(sky){sky.frustumCulled=false;scene.add(sky)}
  return new Promise((done,reject)=>{
   run={a,b,clock,plane,stage,done,reject,camera:new T.OrthographicCamera(-1,1,1,-1,0,1),start:performance.now(),pose,eye,horizon,stationFov,
    next,live:camera,before:year,ceilingMaterial,fade,sky,clearPasses,gallery:hall,roofUp:hall?.roof.visible,applied:false,lastLook:-1};
   onCrossing(run.start);
   invalidate();
  });
 }
 function capture(r,t){
  const {a,b,pose,eye,fade,sky}=r;
  if(t>=.685){
   // Project both years from the exact same camera before comparing depths.
   if(!r.applied){
    restoreRoom(r);
    renderer.setRenderTarget(a);renderer.render(scene,pose);
    setYear(r.next);r.applied=true;
    // The outside walkway disappears in 2026. Capture the safe indoor pose.
    if(r.next===2026&&r.live.position.distanceToSquared(pose.position)>.1)pose.copy(r.live);
    renderer.setRenderTarget(b);renderer.render(scene,pose);
   }
   return;
  }
  const look=T.MathUtils.smoothstep(t,0,.225)*(1-T.MathUtils.smoothstep(t,.486,.684));
  if(look===r.lastLook)return;
  if(r.lastLook<0){renderer.setRenderTarget(b);renderer.clear()}
  r.lastLook=look;
  eye.quaternion.copy(pose.quaternion).slerp(r.horizon,look);
  eye.fov=T.MathUtils.lerp(pose.fov,r.stationFov,look);eye.updateProjectionMatrix();
  if(sky){
   const aperture=T.MathUtils.smoothstep(look,.14,.76);
   sky.visible=aperture>0;
   if(r.gallery)r.gallery.roof.visible=r.roofUp&&aperture<.38;
   ceiling.material=aperture?fade:r.ceilingMaterial;
   fade.opacity=1-aperture;ceiling.visible=aperture<1;
   fixtures.visible=aperture<.48;
  }
  renderer.setRenderTarget(a);renderer.render(scene,eye);
 }
 function draw(){
  if(city&&city.canopy.visible!==roof.visible){
   city.canopy.visible=roof.visible;keyLight.shadow.needsUpdate=true;
  }
  if(!run)return false;
  const t=(performance.now()-run.start)/8000;
  if(t>=1){finish();return false;}
  const target=renderer.getRenderTarget();
  try{
   try{capture(run,t)}finally{renderer.setRenderTarget(target)}
   const phase=t<.225?'rise':t<.486?'sky':t<.685?'return':'wave';
   if(document.body.dataset.epochStage!==phase)document.body.dataset.epochStage=phase;
   run.clock.value=t;
   renderer.render(run.stage,run.camera);
   return true;
  }catch(error){finish(error);return false}
 }
 function animate(t){
  if(!city||year!==2126||!root.visible||!roof.visible)return false;
  city.update(t);return true;
 }
 return {travel,draw,animate,finish,step(x,z){if(year===2126)(gallery()||city)?.step(x,z)},dispose(){disposed=true;finish();erosion?.dispose();city?.dispose()},active:()=>!!run,year:()=>year,splash:ray=>(gallery()||city)?.splash(ray),fish:()=>city?.pond?.fish||0,refresh:()=>setYear(year)};
}
