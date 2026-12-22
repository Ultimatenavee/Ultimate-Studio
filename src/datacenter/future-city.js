import * as T from 'three';
import {stationPerimeter} from './station-landscape.js';
import {waveTexture} from './tokyo-primitives.js';
import {banks,waterGarden} from './tokyo-life.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

// Original station geometry, leaf atlases and afterCity panorama by norio (MIT).
// See scripts/prepare-tokyo-garden.mjs and assets/datacenter/CREDITS.md.
const panorama=`
vec2 skyUV(vec3 d) {
 return vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5);
}`;
const ground=`
 varying vec3 gardenPos;
 uniform sampler2D forestMap,mossMap,skyMap,leafMap,wornMap;
 uniform float isGallery,pondTime;
 uniform vec3 footfalls[3];
 uniform sampler2D slopes;
 ${panorama}
 // Wet, intact access flooring along the traffic lanes, with vegetation in the seams.
 void surface(vec2 q, inout vec3 color, out float wet,out float grain) {
  vec3 grass=texture2D(mossMap,q*.23).rgb;
  vec3 dirt=texture2D(forestMap,q*.32).rgb;
  float pattern=texture2D(forestMap,q*.067+.1).g;
  float edge=abs(abs(q.y)-4.2);
  float lane=1.-smoothstep(.35,1.26,min(edge,abs(q.y)));
  float distanceToCab=length(max(abs(vec2(mod(q.x,1.6)-.8,edge-1.8))-vec2(.365,.6),vec2(0.)));
  float beds=(1.-smoothstep(.05,.74,distanceToCab))*(1.-smoothstep(4.3,5.2,abs(q.x)));
  if(isGallery>.5){
   beds=smoothstep(13.4,16.8,abs(q.x+26.))+smoothstep(9.7,12.,abs(q.y));
   lane=max(1.-smoothstep(.4,1.45,abs(q.x+39.)),1.-smoothstep(.6,2.,abs(q.y)));
  }
  vec3 concrete=texture2D(wornMap,q*.326).rgb;
  color*=.47+min(vec3(1.16),concrete*2.5);
  color*=.86+.32*texture2D(wornMap,q*.095).r;
  vec2 tile=abs(fract(q/.6)-.5);
  float seam=smoothstep(.474,.5,max(tile.x,tile.y));
  float growth=smoothstep(.26,.58,pattern*.85+grass.g*.85+dirt.g+seam*.11+beds*.42-lane*.17);
  float pool=texture2D(mossMap,q*.083+grass.gb*.06).g;
  wet=(1.-growth)*smoothstep(.045,.146,pool+lane*.047+pattern*.22);
  vec3 turf=mix(dirt,grass*vec3(.61,1.66,.87),.60+.21*pattern);
  turf*=.68+.76*texture2D(forestMap,q*.87+grass.gb*.02).g;
  color=mix(color*vec3(.38,.49,.46)*(.84+dirt.g*1.35),turf,growth);
  color*=1.-.46*beds;
  grain=(.55*dirt.g+.35*grass.g+.10*concrete.g)*growth*(1.-wet);
 }
`;

function floodedFloor(floor,maps,gallery,clock,steps){
 const material=new T.MeshStandardMaterial({map:floor.material.map,normalMap:floor.material.normalMap,
  normalScale:new T.Vector2(.32,.32),roughness:.68,metalness:.06});
 material.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{pondTime:clock,footfalls:{value:steps},slopes:{value:maps.slopes},forestMap:{value:maps.forest},mossMap:{value:maps.moss},skyMap:{value:maps.skyline},leafMap:{value:maps.crown},wornMap:{value:maps.worn},isGallery:{value:gallery?1:0}});
  shader.vertexShader='varying vec3 gardenPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\n gardenPos=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader=ground+shader.fragmentShader
   .replace('#include <map_fragment>','#include <map_fragment>\n float wet,grain; surface(gardenPos.xz,diffuseColor.rgb,wet,grain);')
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec3 r1=cross(dy,normal),r2=cross(normal,dx);
    float det=dot(dx,r1);
    vec3 grad=(r1*dFdx(grain)+r2*dFdy(grain))/max(abs(det),1e-8);
    normal=normalize(normal-sign(det)*clamp(grad*.004,-.32,.32));`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(.76,.15,wet);')
   .replace('#include <opaque_fragment>',`
    vec3 eye=normalize(gardenPos-cameraPosition);
    vec2 waves=(texture2D(slopes,gardenPos.xz*.56+vec2(.011,-.017)*pondTime).rg-.5)*.28;
    for(int i=0;i<3;i++){
     float age=pondTime-footfalls[i].z;
     vec2 d=gardenPos.xz-footfalls[i].xy;
     float r=length(d);
     float u=r-.57*age;
     float band=exp(-abs(u)*11.)+.44*exp(-abs(u+.19)*6.);
     waves+=d/max(r,.014)*cos(u*59.)*band*.5*smoothstep(0.,.09,age)*(1.-smoothstep(.17,1.68,age));
    }
    vec3 mirror=reflect(eye,normalize(vec3(waves.x*.24,1.,waves.y*.32)));
    vec3 sky=texture2D(skyMap,skyUV(mirror)).rgb;
    outgoingLight=mix(outgoingLight,sky*vec3(.60,.84,.89),wet*(.17+.45*pow(1.-abs(eye.y),3.)));
    // Project a broken canopy onto the wet floor, even at mobile shadow quality.
    vec2 q=gardenPos.xz;
    vec2 leafUV=mat2(.81,.586,-.586,.81)*q;
    float leaf=texture2D(leafMap,fract(leafUV*.148),2.35).a;
    float canopy=texture2D(leafMap,fract(leafUV*.077+.43),3.2).a;
    float sun=smoothstep(.23,.86,1.-.62*leaf-.55*canopy);
    float track=abs(fract((q.x+.43*q.y)*.237)-.5);
    sun*=.52+.48*smoothstep(.03,.092,track);
    outgoingLight*=mix(vec3(.29,.40,.46),vec3(1.16,1.08,.89),sun);
    outgoingLight+=vec3(.038,.061,.051)*wet;

    #include <opaque_fragment>`);
 };
 const plane=new T.Mesh(floor.geometry,material);
 plane.position.copy(floor.position);plane.rotation.copy(floor.rotation);plane.receiveShadow=true;
 return plane;
}

function horizon(map){
 const sky=new T.Mesh(new T.SphereGeometry(120,40,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,toneMapped:false,uniforms:{cityMap:{value:map}},
  vertexShader:`varying vec3 dir;
   void main(){dir=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}`,
  fragmentShader:`varying vec3 dir;
   uniform sampler2D cityMap;
   ${panorama}
   void main(){
    vec3 d=normalize(dir);
    vec3 light=texture2D(cityMap,skyUV(d)).rgb;
    float sun=max(0.,dot(d,normalize(vec3(.85,.69,-.36))));
    gl_FragColor=vec4(light+vec3(1.,.83,.42)*(.22*pow(sun,24.)+pow(sun,480.)),1.);
    #include <colorspace_fragment>
   }`
 }));
 sky.frustumCulled=false;sky.renderOrder=5;
 return sky;
}

// Weather only permanent structure. Device artwork, rail numbering and patch leads stay legible.
function weathering(maps,skin,ventMat,frameMetals=[]){
 const panels=[skin,ventMat,...frameMetals];
 const original=panels.map(m=>m.onBeforeCompile);
 let enabled=false;
 return value=>{
  if(enabled===value)return;
  enabled=value;
  for(const [i,m] of panels.entries()){
   m.onBeforeCompile=enabled?shader=>{
    original[i].call(m,shader);
    shader.uniforms.rust={value:maps.oxide};
    shader.uniforms.moss={value:maps.moss};
    shader.uniforms.grate={value:i===1?1:0};
    shader.uniforms.frameWear={value:i>1?1:0};
    shader.vertexShader='varying vec3 surfacePos;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     vec4 point=vec4(position,1.);
     #ifdef USE_INSTANCING
      point=instanceMatrix*point;
     #endif
     surfacePos=(modelMatrix*point).xyz;`);
    shader.fragmentShader='varying vec3 surfacePos;uniform sampler2D moss,rust;uniform float grate,frameWear;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     vec3 N=abs(normalize(cross(dFdx(surfacePos),dFdy(surfacePos))));
     vec2 q=N.y>.7?surfacePos.xz:vec2(N.x>N.z?surfacePos.z:surfacePos.x,surfacePos.y);
     q+=.33*vec2(surfacePos.x+surfacePos.z,surfacePos.x-surfacePos.z);
     vec3 oxide=texture2D(rust,q*vec2(.62,.49)).rgb;
     vec3 lichen=texture2D(moss,q*.85).rgb;
     float edge=max(1.-smoothstep(.04,.59,surfacePos.y),smoothstep(1.73,2.23,surfacePos.y));
     float runoff=texture2D(rust,q*vec2(2.46,.136)).r;
     float bloomMask=texture2D(moss,q*.25).g;
     float stain=oxide.r*.79+runoff*.38+lichen.g*.26+edge*.12+frameWear*.035+bloomMask*.24;
     float pitting=smoothstep(.162,.365,stain);
     float flakes=smoothstep(.145,.19,stain)-smoothstep(.19,.234,stain);
     vec3 bare=vec3(.21,.187,.147)*(.66+oxide.g);
     vec3 ferric=mix(vec3(.057,.014,.004),oxide*vec3(1.53,1.05,.61),.87);
     ferric=mix(ferric,lichen*vec3(.47,.84,.31),edge*smoothstep(.18,.40,lichen.g));
     diffuseColor.rgb=mix(diffuseColor.rgb,bare,flakes*.83);
     diffuseColor.rgb=mix(diffuseColor.rgb,ferric,pitting*(.96-.72*grate));
     float eroded=(.65*oxide.r+.2*runoff+.15*flakes)*pitting;
    `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=mix(roughnessFactor,.94,pitting*.88);
    `).replace('#include <metalnessmap_fragment>',`
     #include <metalnessmap_fragment>
     metalnessFactor=mix(metalnessFactor,.04,pitting);
    `).replace('#include <normal_fragment_maps>',`
     #include <normal_fragment_maps>
     vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
     vec3 a=cross(dy,normal),b=cross(normal,dx);
     float det=dot(dx,a);
     normal=normalize(normal-clamp(.0024*sign(det)*(a*dFdx(eroded)+b*dFdy(eroded))/max(abs(det),.0000001),-.32,.32));
    `);
   }:original[i];
   m.needsUpdate=true;
  }
 };
}

// A scene owns one lazy copy of the textures and source geometry for both rooms.
export function stationPool(lite,compact=()=>lite){
 let promise;
 return {
  compact,get:()=>promise??=loadStation(compact()).catch(e=>{promise=null;throw e}),
  dispose:()=>promise?.then(({pack,maps})=>{
   pack.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});
   Object.values(maps).forEach(t=>t.dispose());
  },()=>{})
 };
}
async function loadStation(lite){
 const path='assets/datacenter/tokyo/',loader=new T.TextureLoader(),maps={};
 const keys=['skyline','crown','groundcover','bark','moss','forest','oxide','worn'];
 const [pack,slopes,...images]=await Promise.allSettled([new GLTFLoader().loadAsync(path+'platform.glb'),waveTexture(lite),
  ...keys.map(key=>{
   const small=()=>loader.loadAsync(path+key+'.webp');
   return lite||key==='skyline'?small():loader.loadAsync(path+key+'hd.webp').catch(small);
  })]);
 const failure=[pack,slopes,...images].find(entry=>entry.status==='rejected');
 if(failure){
  for(const r of [slopes,...images])r.value?.dispose();
  pack.value?.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});
  throw failure.reason;
 }
 for(const [i,{value:t}] of images.entries()){
  maps[keys[i]]=t;t.colorSpace=T.SRGBColorSpace;t.anisotropy=lite?4:8;
  if(i>=3)t.wrapS=t.wrapT=T.RepeatWrapping;
 }
 maps.slopes=slopes.value;return {maps,pack:pack.value.scene};
}

export async function futureCity(lite,{floor,racks,station,planters,skin,ventMat,frameMetals}){
 const {pack,maps}=await station.get(),gallery=!!planters;
 const root=new T.Group(),canopy=new T.Group(),growth=new T.Group();
 canopy.add(growth);
 root.name='Tokyo Platform | 2126';const sky=horizon(maps.skyline);root.add(canopy,sky);
 const pond=waterGarden(root,maps,gallery,lite||station.compact());
 const steps=Array.from({length:3},()=>new T.Vector3(0,0,-5));let toe=0;
 if(floor)root.add(floodedFloor(floor,maps,gallery,pond.clock,steps));
 const pose=new T.Object3D(),placements={};
 let state=2126;
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
 function add(key,x,y,z,angle=0,s=1,sy=s,sz=s){
  // Keep the opposite platform clear of the tree trunks on the far bank.
  if(!gallery&&x>15.3&&x<22.8&&['sapling','tree','garden'].includes(key))x+=7.6;
  // Keep the portal and the clear strip of the maintenance deck unobstructed.
  const out=(x-bank.wall)*bank.side;
  if((key==='tree'||key==='track')&&out>0&&out<5.33&&Math.abs(z-bank.z)<5.5)return;
  if(out>-1.45&&out<2.4&&Math.abs(z-bank.z)<(out>-.48?6.75:1.19))return;
  pose.position.set(x,y,z);pose.rotation.y=angle;pose.scale.set(s,sy,sz);pose.updateMatrix();
  (placements[key]??=[]).push(pose.matrix.clone());
 }
 const half=Math.PI/2;
 const bank=banks[gallery?'museum':'datacenter'];
 const wetKeys=new Set();
 function galleryLayout(){
  // Atrium planters, street trees and suspended station trusses.
  for(const {x,z,width} of planters){
   const n=Math.ceil(width/1.6);
   for(let i=0;i<n;i++)add('garden',x-width*.5+(i+.5)*width/n,.566,z,.06,width/(n*1.56),1.08,.68);
  }
  for(const z of [-10,-5,0,5,10]){
   for(const sign of [-1,1]){
    add('tree',-26+sign*19.6,-.98,z,rand()*6,.82+rand()*.52);
    add('garden',-26+sign*17.48,-.35,z,half,3.75,2.4,1.58);
    add('garden',-26+sign*16.64,.02,z,half,1.3,1.36,.74);
   }
   add('truss',-39.4,1.21,z,0,.837,1,1);
   add('fluorescent',-39.4,1.16,z,half,.92,.94,.91);
   add('curtain',-42.6,4.73,z,.12,1.08,1.36,2.45);
   add('ivy',-36.35,3.67,z,.05,.88,1,1.75);
  }
  for(const z of [-13.6,13.6]){
   for(let i=0;i<9;i++){
    const x=i*4-42.2;
    add('tree',x,-1.62,z,rand()*6,.61+rand()*.98);
    add('garden',x,-.26,z*.929,.12,3.02,2.09,2.16);
    add('ivy',x,5.25,z*.83,half,1.3,1.36,2.52);
   }
  }
  for(const x of [-41,-35,-28,-19,-12]){
   add('track',x,-.75,x===-35?14.76:-15.28,rand()*4,.81);
   for(const z of [-7.42,0,7.42])add('ivy',x,5.31,z,half,1.26,1.27,2.5);
  }
  for(let i=0;i<10;i++){
   for(const x of [-42.69,-9.47])add('garden',x,0,-10+2.23*i,half,1.74,1.27,.81);
   for(const z of [-11.62,11.63])add('garden',-34.1+i*2.68,0,z,0,1.63,1.01,.72);
  }
  for(const sign of [-1,1])for(const z of [-7.3,1.8,7.95]){
   add('truss',-26+sign*6,1.16,z,half,1.08,1,1);
   add('garden',-26+sign*6,4.85,z,half,1.06,.77,.92);
  }
  wetKeys.add('ivy');
 }
 function aisleLayout(){
 for(const sign of [-1,1]){
  // Open truss spans and the original pendant fluorescent housings.
  for(const x of [.34,4.94,8.83]){
   for(const z of [-5,5])add('truss',sign*x,.55,z,half,1.19,1,1);
   for(const z of [-4.2,0,4.2])if(rand()>.31)add('fluorescent',sign*x,.45,z,half,.78,1,.78);
  }
  for(let i=0;i<7;i++){
   const z=(i-3)*3.3;
   if(Math.abs(z)>4.6||!i)add('tree',sign*(11.6+rand()*2),-1.18,z,rand()*6,.48+rand()*.66);
   add('garden',sign*9.75,-.39,z,half,2.82,2.5,2.73);
   add('garden',z,-.32,sign*10.51,0,2.92,2.4,2.25);
   add('tree',z,-.3,sign*(11.2+rand()*2),rand()*6,.77+rand()*.74);
   add('garden',sign*8.88,0,z,half+Math.sin(z)*.12,1.8,1.46+rand()*.42,1.27);
   add('garden',sign*8.63,.01,z+.39,half-.04,1.62,.61+rand()*.45,.81);
   add('garden',z,0,sign*9.64,0,1.95,1.61,1.52);
  }
  for(const z of [-8.24,.05,8.61])add('track',sign*(sign>0&&z===.05?9.38:8.31),.01,z,sign*1.03,.68+rand()*.22);
  for(const z of [-4.2,4.2]){
   if(sign<0)add('track',sign*6.74,0,z+sign*1.89,sign*.61,.56);
   add('garden',sign*6.7,0,z+sign*1.34,half,1.64,1.5,1.57);
  }
 }
 // Grow in the gaps, above the crowns and down the sides. Keep ports and U rails accessible.
 for(const {x,z,rotation} of racks){
  const front=Math.cos(rotation),side=rand()>.5?1:-1;
  add('garden',x+.71,0,z+.38*front,half+rand()*.5,.84+rand()*.5,.63+rand()*.66,.68);
  add('garden',x-.62,0,z-.14,half+rand()*.5,.77,.58+rand()*.74,.75);
  add('garden',x+side*.43,.002,z+.69*front,rand()*.55,.54,.42+rand()*.32,.62);
  if(rand()>.21)add('garden',x,2.15,z,half,.74,.61+rand()*.47,.62);
  if(rand()>.24)add('curtain',x+side*.4,2.2,z,0,.73,.47+rand()*.66,.79);
  if(rand()>.25)add('curtain',x,3.02,z+front*.23,half,.74,.36+rand()*.48,1.36);
  if(!lite||rand()>.5)add('garden',x,3.02,z,.05,.97,.68,.57);
 }
 for(const x of [-4.94,-.34,4.94]){
  for(const z of [-4.2,0,4.2]){
   add('curtain',x,3.72,z+.65,0,.91,.64+rand()*.45,1.61);
   add('garden',x,3.78,z,half,1.79,1.49,1.08);
  }
 }
 }
 if(gallery)galleryLayout();else aisleLayout();
 // Original track trees lean over the flood. Sparser crowns line the far
 // embankment; woody vines and leaf clusters follow the broken gantries.
 const {side,wall,z:centre}=bank;
 for(let i=-5;i<=5;i++){
  const z=centre+i*3.2;
  add('sapling',wall+side*(10+rand()*6),-.55,z,rand()*6,.87+rand()*1.21);
  add('tree',wall+side*(17+rand()*3),-.54,z,rand()*6,1.24+rand()*.69);
  add('garden',wall+side*(9.7+rand()*1.36),-.11,z,half,3.69,2.63,2.67);
  if(i%2===0)add('track',wall+side*(6.4+rand()*1.27),-.36,z+1,side*1.1,.66+rand()*.28);
  for(let j=0;j<3;j++){
   add('garden',wall+side*(2.50+rand()*.22),-.14,z+j*.96,half,.75,.47+rand()*.61,.64);
   add('garden',wall+side*(5.86+rand()*.37),-.13,z+j*.86,half,1.48,1.52,.96);
  }
 }
 for(let j=-3;j<=3;j++){
  add('bough',wall+side*2.67,3.65,centre+j*3.15,rand()*6,.69+rand()*.53);
  add('curtain',wall+side*2.65,3.55,centre+j*3.15,0,.79,.84,1.97);
 }
 const disposePerimeter=gallery?null:stationPerimeter(root,maps,add);
 const materials={},planting=new Map(),wind={value:0};
 function populate(o,extra=false){
  if(!o.isMesh)return;
  const [source,finish]=o.name.split('_'),kind=extra?'ivy':source,transforms=placements[kind];
  if(gallery&&!extra&&source==='curtain')populate(o,true);
  if(!transforms)return;
  const geometry=o.geometry.clone();delete geometry.attributes.tangent;
  if(kind==='tree')geometry.translate(-12,0,0);
  if(kind==='track')geometry.translate(-7.84,1.52,0);
  const leaf=finish==='crown'||finish==='groundcover';
  if(!materials[finish]){
   const material=materials[finish]=new T.MeshStandardMaterial({
    vertexColors:true,roughness:leaf?.72:.91,metalness:finish==='metal'?.27:0,
    map:maps[finish]||null,side:leaf?T.DoubleSide:T.FrontSide,alphaTest:leaf?(finish==='crown'?.31:.34):0
   });
   if(leaf){
    material.color.setRGB(1.09,1.14,1.02);
    material.alphaToCoverage=true;
    material.onBeforeCompile=s=>{
     s.uniforms.time=wind;
     s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',
      '#ifdef DOUBLE_SIDED\n float backlight=pow(max(0.,dot(normalize(vViewPosition),normalize(vec3(-.4,-.37,.54)))),2.); outgoingLight+=diffuseColor.rgb*(.06+backlight*.25)*(gl_FrontFacing?.28:1.);\n #endif\n #include <opaque_fragment>');
     s.vertexShader='uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 location=(batchingMatrix*vec4(position,1.)).xyz;
      transformed.x+=sin(time+location.z*1.7+location.x)*.028*min(1.,abs(position.y)*1.7);
     `);
    };
   }
   if(finish==='metal')material.onBeforeCompile=s=>{
    s.uniforms.oxide={value:maps.oxide};
    s.vertexShader='varying vec3 world;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nworld=(batchingMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader='varying vec3 world;\nuniform sampler2D oxide;\n'+s.fragmentShader.replace('#include <color_fragment>',
     '#include <color_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(oxide,world.xz*.42+world.y*.83).rgb,.42);');
   };
  }
  const group=wetKeys.has(kind)?growth:canopy,key=finish+(group===growth?'/growth':'');
  if(!planting.has(key))planting.set(key,{group,material:materials[finish],rows:[]});
  planting.get(key).rows.push({geometry,transforms,name:o.name});
 }
 // One draw per finish. Every plant and truss is still culled by itself, for
 // the camera, the pond mirror and the sun, and sorted front to back.
 function plant({group,material,rows}){
  const total=(f)=>rows.reduce((n,r)=>n+f(r),0);
  const batch=new T.BatchedMesh(total(r=>r.transforms.length),total(r=>r.geometry.attributes.position.count),total(r=>r.geometry.index?.count||0),material);
  batch.name='Tokyo | '+rows.map(r=>r.name).join(' ');
  for(const {geometry,transforms} of rows){
   const shape=batch.addGeometry(geometry);
   for(const m of transforms)batch.setMatrixAt(batch.addInstance(shape),m);
   geometry.dispose();
  }
  batch.castShadow=batch.receiveShadow=true;group.add(batch);
 }
 pack.traverse(o=>populate(o));
 planting.forEach(plant);
 const motes=new T.BufferGeometry(),xyz=[];
 for(let i=0;i<(lite?92:360);i++)xyz.push((rand()-.5)*17,rand()*3.7,(rand()-.5)*18);
 motes.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 const dust=new T.Points(motes,new T.PointsMaterial({color:0xfff5b4,size:.012,opacity:.62,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 if(gallery)growth.add(dust);else canopy.add(dust);
 root.traverse(o=>{o.userData.cameraIgnore=true;o.raycast=()=>{}});
 return {root,sky,pond,canopy,growth,step(x,z){steps[toe++%steps.length].set(x,z,pond.clock.value)},splash:pond.splash,weather:gallery?null:weathering(maps,skin,ventMat,frameMetals),update(t){
  pond.tick(t*.001);wind.value=t*.00135;dust.position.set(Math.cos(t*.00073)*.19,.16*Math.sin(t*.00079),Math.sin(t*.00058)*.23);
 },dispose(){
  disposePerimeter?.();
  root.removeFromParent();
  const geometries=new Set(),materials=new Set();
  root.traverse(o=>{
   if(o.isInstancedMesh||o.isBatchedMesh)o.dispose();
   if(o.geometry&&o.geometry!==floor?.geometry)geometries.add(o.geometry);
   if(o.material)materials.add(o.material);
  });
  geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
 }};
}
