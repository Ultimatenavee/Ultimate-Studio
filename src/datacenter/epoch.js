import * as T from 'three';
import {futureCity} from './future-city.js';

// WebGL adaptation of the lens / accretion disc and depth wave in Tokyo Platform
// by norio (MIT). See assets/datacenter/TOKYO-LICENSE.txt.
const fragment=`
 uniform sampler2D origin,destination,depth;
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
 void main(){
  float t=clock;
  vec2 plane=vec2(aspect,1.),center=vec2(.5,.57);
  vec2 offset=(uv0-center)*plane;
  float grow=smoothstep(.07,.37,t)*(1.-smoothstep(.586,.718,t));
  float night=smoothstep(.0,.22,t)*(1.-smoothstep(.60,.72,t));
  float radius=.0001+min(.144,.147*aspect)*grow;
  float tilt=.08+.19*sin(t*4.);
  vec2 p=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*offset/radius;
  float d=max(.001,length(p));
  vec2 lens=uv0-offset/plane*(1./(d*d+.12));
  vec2 rgb=offset/plane*.035*night/max(.11,d);
  vec3 room=vec3(texture2D(origin,lens-rgb).r,texture2D(origin,lens).g,texture2D(origin,lens+rgb).b);
  vec2 field=(lens-center)*plane*530.;
  float stars=step(.996,hash(floor(field)))*(1.-smoothstep(.15,.6,length(fract(field)-.5)));
  float mist=noise(field*.008)+.45*noise(field*.025);
  vec3 c=mix(room,room*.045+vec3(.004,.012,.036)*mist+vec3(stars),night);
  vec2 farImage=p*(1.-1./(d*d));
  farImage.y*=p.y>0.?5.3:13.;
  float arc=disk(farImage)*smoothstep(1.,1.045,d);
  float crossing=disk(vec2(p.x,p.y*8.7))*(1.-smoothstep(-.06,.045,p.y));
  float ring=exp(-152.*abs(d-1.))*5.+exp(-17.*abs(d-1.))*.69;
  c*=mix(1.,smoothstep(.996,1.015,d),grow);
  float fire=(arc+crossing+ring+.095*exp(-abs(d-1.)*1.2)*step(1.,d))*grow;
  c+=vec3(1.,.27,.045)*fire*1.85+vec3(.23,.43,.36)*fire*fire;
  c+=vec3(.9,.48,.21)*exp(-abs(p.y)*18.)*exp(-abs(p.x)*.43)*grow*.29;
  float z=texture2D(depth,uv0).r;
  float dist=nearPlane*farPlane/(farPlane-z*(farPlane-nearPlane));
  float front=clamp(1.-log(1.+dist)*.29,0.,1.)+.042*noise(uv0*21.);
  float wave=(t-.695)*4.1-front;
  float light=exp(-abs(wave)*35.)*smoothstep(.66,.73,t);
  vec2 ripple=offset/plane*.055*light;
  c=mix(c,texture2D(destination,uv0-ripple).rgb,smoothstep(-.044,.044,wave));
  c+=vec3(.38,.87,1.)*light*1.35+vec3(.89,.72,.55)*exp(-abs(t-.705)*62.)*.47;
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`;
export function createEpoch({renderer,scene,root,roof,parts,keyLight,hemisphere,invalidate,lite}){
 const {ceiling,fixtures,wall,liner}=parts;
 let city,year=2026,run=null;
 const originalFog=scene.fog.clone();
 function setYear(next){
  year=next;
  const green=next===2126;
  if(green&&!city){city=futureCity(lite);root.add(city.root);}
  if(city){city.root.visible=green;city.canopy.visible=roof.visible}
  ceiling.visible=fixtures.visible=liner.visible=!green;
  wall.opacity=green?.09:.22;
  keyLight.position.set(...green?[8,10,-3]:[1,12,1.5]);
  keyLight.color.setHex(green?0xffe5b2:0xf3f8ff);keyLight.intensity=green?2.16:1.35;
  hemisphere.intensity=green?1.42:1.06;
  scene.fog=green?new T.Fog(0xb1dfe2,13,79):originalFog.clone();
  renderer.shadowMap.needsUpdate=true;invalidate();
 }
 function finish(){
  if(!run)return;
  const {a,b,plane,done}=run;run=null;
  a.dispose();b.dispose();plane.geometry.dispose();plane.material.dispose();done();invalidate();
 }
 function travel(next,camera,instant){
  if(run||next===year)return;
  if(instant){setYear(next);return;}
  // Two stills per journey. The running transition has a single draw call.
  const dims=renderer.getDrawingBufferSize(new T.Vector2());
  const scale=Math.min(1,(lite?930:1660)/Math.max(dims.x,dims.y));
  const w=Math.max(1,Math.round(dims.x*scale)),h=Math.max(1,Math.round(dims.y*scale));
  const a=new T.WebGLRenderTarget(w,h),b=new T.WebGLRenderTarget(w,h);
  b.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);
  const original=renderer.getRenderTarget();
  try{
   renderer.setRenderTarget(a);renderer.render(scene,camera);
   setYear(next);
   renderer.setRenderTarget(b);renderer.render(scene,camera);
  }catch(e){a.dispose();b.dispose();throw e;}finally{renderer.setRenderTarget(original);}
  const uniforms={origin:{value:a.texture},destination:{value:b.texture},depth:{value:b.depthTexture},clock:{value:0},
   aspect:{value:w/h},nearPlane:{value:camera.near},farPlane:{value:camera.far}};
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   uniforms,depthWrite:false,depthTest:false,toneMapped:false,vertexShader:'varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:fragment
  }));
  plane.frustumCulled=false;
  const stage=new T.Scene();stage.add(plane);
  return new Promise(done=>{run={a,b,plane,stage,done,camera:new T.Camera(),start:performance.now()};invalidate()});
 }
 function draw(){
  if(city)city.canopy.visible=roof.visible;
  if(!run)return false;
  const t=(performance.now()-run.start)/6200;
  if(t>=1){finish();return false;}
  run.plane.material.uniforms.clock.value=t;renderer.render(run.stage,run.camera);return true;
 }
 return {travel,draw,finish,active:()=>!!run,year:()=>year,refresh:()=>setYear(year)};
}
