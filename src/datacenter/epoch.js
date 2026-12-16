import * as T from 'three';
import {ticketStorm} from './tokyo-life.js';
import {futureCity} from './future-city.js';

// WebGL adaptation of the lens / accretion disc and depth wave in Tokyo Platform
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

const fragment=`
 uniform sampler2D origin,destination,depthA,depthB,erosion;
 uniform float clock,aspect,nearPlane,farPlane;
 varying vec2 uv0;
 float hash(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
 float noise(vec2 p){
  vec2 u=fract(p);u=u*u*(3.-2.*u);p=floor(p);
  return mix(mix(hash(p),hash(p+vec2(1,0)),u.x),mix(hash(p+vec2(0,1)),hash(p+1.),u.x),u.y);
 }
 float disk(vec2 p){
  float r=max(.001,length(p)),theta=atan(p.y,p.x)+clock*27./pow(r,1.29);
  vec2 q=vec2(cos(theta),sin(theta));float lane=7.*log(r)+.19*noise(q*3.);
  float jet=noise(vec2(lane*3.,q.x*3.))+.57*noise(vec2(lane*11.,q.y*4.))+.35*noise(vec2(lane*26.,q.x*6.));
  return smoothstep(1.42,1.84,r)*exp(-max(0.,r-2.18)*.43)*(1.-smoothstep(7.,11.,r))*pow(jet,2.)*(.84-.4*p.x/r);
 }
 float viewDistance(float z){return nearPlane*farPlane/(farPlane-z*(farPlane-nearPlane));}
 // Follow both surfaces, so a rack in front of a distant wall never changes
 // at the same moment as the skyline behind it.
 vec3 chronology(vec2 q,float age){
  vec2 u=(q-.5)*vec2(min(2.15,aspect),1.);
  float terrain=min(viewDistance(texture2D(depthA,q).r),viewDistance(texture2D(depthB,q).r));
  float local=texture2D(erosion,u*.59+clock*vec2(.32,.096)).r;
  float edge=texture2D(erosion,u*2.8-clock*vec2(.16,.8)).r;
  float span=exp(-terrain*.117)*.72+length(u)*.18+(local-.5)*.22+(edge-.5)*.085+.045;
  float x=mix(-.28,1.31,age)-span;
  float f=smoothstep(-.145,.145,x),glow=exp(-abs(x)*16.),rim=exp(-abs(x)*66.);
  vec2 shift=(.5-q)*(glow*.041+rim*.018)*(local+.8);
  vec3 c=mix(texture2D(origin,q+shift).rgb,texture2D(destination,q-shift).rgb,f);
  c.r=mix(c.r,texture2D(origin,q).r,glow*.43*(1.-f));
  c.b=mix(c.b,texture2D(destination,q).b,glow*.43*f);
  c+=vec3(1.,.68,.27)*(glow*.41+rim*.51)*(.22+edge*.8);
  return c+vec3(.055,.081,.093)*sin(age*3.141593)*(local+.65);
 }
 vec3 eclipse(float t){
  vec2 plane=vec2(aspect,1.),center=vec2(.5+min(.15,.18/aspect),.653);
  vec2 offset=(uv0-center)*plane;
  float grow=smoothstep(.155,.339,t)*(1.-smoothstep(.478,.602,t));
  float night=smoothstep(.062,.236,t)*(1.-smoothstep(.533,.681,t));
  float radius=.0001+min(.078,.09*aspect)*grow;
  float tilt=.08+.19*sin(t*4.);
  vec2 p=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*offset/radius;
  float d=max(.001,length(p));
  vec2 lens=uv0-offset/plane*(1./(d*d+.12));
  vec2 rgb=offset/plane*.035*night/max(.11,d);
  vec3 room=vec3(texture2D(origin,lens-rgb).r,texture2D(origin,lens).g,texture2D(origin,lens+rgb).b);
  vec2 field=(lens-center)*plane*530.;
  float stars=step(.996,hash(floor(field)))*(1.-smoothstep(.15,.6,length(fract(field)-.5)));
  float mist=noise(field*.008)+.45*noise(field*.025);
  vec3 c=mix(room,room*.092+vec3(.007,.012,.038)*mist+vec3(stars),night);
  vec2 farImage=p*(1.-1./(d*d));
  farImage.y*=p.y>0.?5.3:13.;
  float arc=disk(farImage)*smoothstep(1.,1.045,d);
  float crossing=disk(vec2(p.x,p.y*8.7))*(1.-smoothstep(-.06,.045,p.y));
  float ring=exp(-152.*abs(d-1.))*5.+exp(-17.*abs(d-1.))*.69;
  c*=mix(1.,smoothstep(.996,1.015,d),grow);
  float fire=(arc+crossing+ring+.095*exp(-abs(d-1.)*1.2)*step(1.,d))*grow;
  c+=vec3(1.,.29,.042)*fire*1.43+vec3(.21,.34,.27)*fire*fire;
  c+=vec3(.9,.48,.21)*exp(-abs(p.y)*18.)*exp(-abs(p.x)*.43)*grow*.29;
  return c;
 }
 void main(){
  vec3 c;
  if(clock<.685)c=eclipse(clock);
  else c=chronology(uv0,clamp((clock-.685)/.315,0.,1.));
  c+=vec3(.9,.61,.29)*exp(-abs(clock-.69)*77.)*.42;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`;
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
  renderer.shadowMap.needsUpdate=true;invalidate();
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
  const a=new T.WebGLRenderTarget(w,h),b=new T.WebGLRenderTarget(w,h);
  for(const target of [a,b])target.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);
  erosion??=decayMap();
  const uniforms={origin:{value:a.texture},destination:{value:b.texture},depthA:{value:a.depthTexture},
   depthB:{value:b.depthTexture},erosion:{value:erosion},clock:{value:0},
   aspect:{value:w/h},nearPlane:{value:pose.near},farPlane:{value:pose.far}};
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   uniforms,depthWrite:false,depthTest:false,toneMapped:false,vertexShader:'varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:fragment
  }));
  plane.frustumCulled=false;
  const stage=new T.Scene();stage.add(plane);
  const clearPasses=ticketStorm(stage,uniforms.clock,uniforms.aspect,lite);
  const ceilingMaterial=ceiling.material,fade=ceilingMaterial.clone();
  fade.transparent=true;fade.depthWrite=false;
  const sky=year===2026?city.sky.clone():null;
  if(sky){sky.frustumCulled=false;scene.add(sky)}
  return new Promise((done,reject)=>{
   run={a,b,plane,stage,done,reject,camera:new T.Camera(),start:performance.now(),pose,eye,horizon,stationFov,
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
   city.canopy.visible=roof.visible;renderer.shadowMap.needsUpdate=true;
  }
  if(!run)return false;
  const t=(performance.now()-run.start)/8000;
  if(t>=1){finish();return false;}
  const target=renderer.getRenderTarget();
  try{
   try{capture(run,t)}finally{renderer.setRenderTarget(target)}
   const phase=t<.225?'rise':t<.486?'sky':t<.685?'return':'wave';
   if(document.body.dataset.epochStage!==phase)document.body.dataset.epochStage=phase;
   run.plane.material.uniforms.clock.value=t;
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
