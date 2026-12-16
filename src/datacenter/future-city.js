import {NodeMaterial,MeshStandardNodeMaterial} from 'three/webgpu';
import {abs,cameraPosition,cameraProjectionMatrix,cameraViewMatrix,cos,exp,output,float,fract,length,
 materialColor,materialMetalness,materialRoughness,max,min,mix,mod,normalWorldGeometry,normalize,positionGeometry,positionLocal,
 positionViewDirection,frontFacing,positionWorld,pow,reflect,select,sin,smoothstep,texture,uniform,vec2,vec3,vec4} from 'three/tsl';
import * as T from 'three';
import {stationPerimeter} from './station-landscape.js';
import {waveTexture} from './tokyo-primitives.js';
import {banks,skyUV,waterGarden} from './tokyo-life.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

// Original station geometry, leaf atlases and afterCity panorama by norio (MIT).
// See scripts/prepare-tokyo-garden.mjs and assets/datacenter/CREDITS.md.
function floodedFloor(floor,maps,gallery,clock,steps){
 const material=new MeshStandardNodeMaterial({map:floor.material.map,normalMap:floor.material.normalMap,
  normalScale:new T.Vector2(.32,.32),roughness:.68,metalness:.06});
 const q=positionWorld.xz,grass=texture(maps.moss,q.mul(.23)).rgb,dirt=texture(maps.forest,q.mul(.32)).rgb;
 const pattern=texture(maps.forest,q.mul(.067).add(.1)).g;
 const edge=abs(abs(q.y).sub(4.2));
 const dist=length(max(abs(vec2(mod(q.x,1.6).sub(.8),edge.sub(1.8))).sub(vec2(.365,.6)),vec2(0)));
 const beds=gallery?smoothstep(13.4,16.8,abs(q.x.add(26))).add(smoothstep(9.7,12,abs(q.y))):
  smoothstep(.05,.74,dist).oneMinus().mul(smoothstep(4.3,5.2,abs(q.x)).oneMinus());
 const lane=gallery?min(smoothstep(.4,1.45,abs(q.x.add(39))),smoothstep(.6,2,abs(q.y))).oneMinus():
  smoothstep(.35,1.26,min(edge,abs(q.y))).oneMinus();
 const concrete=texture(maps.worn,q.mul(.326)).rgb;
 const base=materialColor.rgb.mul(min(vec3(1.16),concrete.mul(2.5)).add(.47),texture(maps.worn,q.mul(.095)).r.mul(.32).add(.86));
 const tile=abs(fract(q.div(.6)).sub(.5)),seam=smoothstep(.474,.5,max(tile.x,tile.y));
 const growth=smoothstep(.26,.58,pattern.mul(.85).add(grass.g.mul(.85),dirt.g,seam.mul(.11),beds.mul(.42),lane.mul(-.17)));
 const pool=texture(maps.moss,q.mul(.083).add(grass.gb.mul(.06))).g;
 const wet=growth.oneMinus().mul(smoothstep(.045,.146,pool.add(lane.mul(.047),pattern.mul(.22))));
 const turf=mix(dirt,grass.mul(vec3(.61,1.66,.87)),pattern.mul(.21).add(.6))
  .mul(texture(maps.forest,q.mul(.87).add(grass.gb.mul(.02))).g.mul(.76).add(.68));
 material.colorNode=mix(base.mul(vec3(.38,.49,.46),dirt.g.mul(1.35).add(.84)),turf,growth).mul(beds.mul(-.46).add(1));
 material.roughnessNode=mix(.76,.15,wet);
 let waves=texture(maps.slopes,q.mul(.56).add(vec2(.011,-.017).mul(clock))).rg.sub(.5).mul(.28);
 for(const step of steps){
  const tap=uniform(step),age=clock.sub(tap.z),v=q.sub(tap.xy),r=length(v),u=r.sub(age.mul(.57));
  const band=exp(abs(u).mul(-11)).add(exp(abs(u.add(.19)).mul(-6)).mul(.44));
  waves=waves.add(v.div(max(r,.014)).mul(cos(u.mul(59)),band,.5,smoothstep(0,.09,age),smoothstep(.17,1.68,age).oneMinus()));
 }
 const eye=normalize(positionWorld.sub(cameraPosition));
 const mirror=reflect(eye,normalize(vec3(waves.x.mul(.24),1,waves.y.mul(.32))));
 const sky=texture(maps.skyline,skyUV(mirror)).rgb.mul(vec3(.6,.84,.89));
 const reflected=mix(output.rgb,sky,wet.mul(pow(abs(eye.y).oneMinus(),3).mul(.45).add(.17)));
 const leafUV=vec2(q.x.mul(.81).sub(q.y.mul(.586)),q.x.mul(.586).add(q.y.mul(.81)));
 const leaf=texture(maps.crown,fract(leafUV.mul(.148))).bias(2.35).a;
 const canopy=texture(maps.crown,fract(leafUV.mul(.077).add(.43))).bias(3.2).a;
 const track=abs(fract(q.x.add(q.y.mul(.43)).mul(.237)).sub(.5));
 const sun=smoothstep(.23,.86,float(1).sub(leaf.mul(.62),canopy.mul(.55))).mul(smoothstep(.03,.092,track).mul(.48).add(.52));
 material.outputNode=vec4(reflected.mul(mix(vec3(.29,.40,.46),vec3(1.16,1.08,.89),sun)).add(vec3(.038,.061,.051).mul(wet)),1);
 const plane=new T.Mesh(floor.geometry,material);
 plane.position.copy(floor.position);plane.rotation.copy(floor.rotation);plane.receiveShadow=true;
 return plane;
}

function horizon(map){
 const mat=new NodeMaterial();
 mat.side=T.BackSide;mat.depthWrite=mat.toneMapped=false;
 // Strip camera translation and place the panorama at the far clip plane.
 mat.vertexNode=cameraProjectionMatrix.mul(cameraViewMatrix,vec4(positionGeometry,0)).xyww;
 const d=normalize(positionGeometry),sun=max(0,d.dot(normalize(vec3(.85,.69,-.36))));
 mat.fragmentNode=vec4(texture(map,skyUV(d)).rgb.add(vec3(1,.83,.42).mul(pow(sun,24).mul(.22).add(pow(sun,480)))),1);
 const sky=new T.Mesh(new T.SphereGeometry(120,40,24),mat);
 sky.frustumCulled=false;sky.renderOrder=5;
 return sky;
}

// Weather only permanent structure. Device artwork, rail numbering and patch leads stay legible.
function weathering(maps,skin,ventMat,frameMetals=[]){
 const panels=[skin,ventMat,...frameMetals];
 const original=panels.map(m=>m.colorNode);
 let enabled=false;
 return value=>{
  if(enabled===value)return;
  enabled=value;
  for(const [i,m] of panels.entries()){
   m.needsUpdate=true;
   if(!enabled){
    m.colorNode=original[i];m.roughnessNode=m.metalnessNode=null;
    continue;
   }
   const p=positionWorld,n=abs(normalWorldGeometry);
   const q=select(n.y.greaterThan(.7),p.xz,vec2(select(n.x.greaterThan(n.z),p.z,p.x),p.y))
    .add(vec2(p.x.add(p.z),p.x.sub(p.z)).mul(.33));
   const oxide=texture(maps.oxide,q.mul(vec2(.62,.49))).rgb,lichen=texture(maps.moss,q.mul(.85)).rgb;
   const edge=max(smoothstep(.04,.59,p.y).oneMinus(),smoothstep(1.73,2.23,p.y));
   const runoff=texture(maps.oxide,q.mul(vec2(2.46,.136))).r,bloom=texture(maps.moss,q.mul(.25)).g;
   const stain=oxide.r.mul(.79).add(runoff.mul(.38),lichen.g.mul(.26),edge.mul(.12),i>1?.035:0,bloom.mul(.24));
   const pitting=smoothstep(.162,.365,stain);
   const flakes=smoothstep(.145,.19,stain).sub(smoothstep(.19,.234,stain));
   const bare=vec3(.21,.187,.147).mul(oxide.g.add(.66));
   const rust=mix(vec3(.057,.014,.004),oxide.mul(vec3(1.53,1.05,.61)),.87);
   const ferric=mix(rust,lichen.mul(vec3(.47,.84,.31)),edge.mul(smoothstep(.18,.4,lichen.g)));
   const paint=mix(original[i]||materialColor.rgb,bare,flakes.mul(.83));
   m.colorNode=mix(paint,ferric,pitting.mul(i===1?.24:.96));
   m.roughnessNode=mix(materialRoughness,.94,pitting.mul(.88));
   m.metalnessNode=mix(materialMetalness,.04,pitting);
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
 const materials={},wind=uniform(0);
 function populate(o,extra=false){
  if(!o.isMesh)return;
  const [source,finish]=o.name.split('_'),kind=extra?'ivy':source,transforms=placements[kind];
  if(gallery&&!extra&&source==='curtain')populate(o,true);
  if(!transforms)return;
  const geometry=o.geometry.clone();
  if(kind==='tree')geometry.translate(-12,0,0);
  if(kind==='track')geometry.translate(-7.84,1.52,0);
  const leaf=finish==='crown'||finish==='groundcover';
  if(!materials[finish]){
   const material=materials[finish]=new MeshStandardNodeMaterial({
    vertexColors:true,roughness:leaf?.72:.91,metalness:finish==='metal'?.27:0,
    map:maps[finish]||null,side:leaf?T.DoubleSide:T.FrontSide,alphaTest:leaf?(finish==='crown'?.31:.34):0
   });
   if(leaf){
    material.color.setRGB(1.09,1.14,1.02);
    material.alphaToCoverage=true;
    const backlight=pow(max(0,positionViewDirection.dot(normalize(vec3(-.4,-.37,.54)))),2);
    material.emissiveNode=materialColor.rgb.mul(backlight.mul(.25).add(.06),select(frontFacing,.28,1));
    const p=positionGeometry;
    const bend=sin(wind.add(positionLocal.z.mul(1.7),positionLocal.x)).mul(.028,min(1,abs(p.y).mul(1.7)));
    material.positionNode=positionLocal.add(vec3(bend,0,0));
   }
   if(finish==='metal'){
    const oxide=texture(maps.oxide,positionWorld.xz.mul(.42).add(positionWorld.y.mul(.83)));
    material.colorNode=mix(materialColor.rgb,oxide.rgb,.42);
   }
  }
  // Bound each instance batch to one patch. The pond view and its mirror
  // can then cull the entire interior and the far bank independently.
  const clusters=new Map();
  for(const m of transforms){
   const k=Math.floor(m.elements[12]/9)+','+Math.floor(m.elements[14]/10);
   if(!clusters.has(k))clusters.set(k,[]);
   clusters.get(k).push(m);
  }
  for(const patch of clusters.values()){
   const mesh=new T.InstancedMesh(geometry,materials[finish],patch.length);
   mesh.name='Tokyo | '+o.name;patch.forEach((m,i)=>mesh.setMatrixAt(i,m));
   mesh.computeBoundingSphere();mesh.boundingSphere.radius+=.09;
   mesh.castShadow=mesh.receiveShadow=true;(wetKeys.has(kind)?growth:canopy).add(mesh);
  }
 }
 pack.traverse(o=>populate(o));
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
   if(o.isInstancedMesh)o.dispose();
   if(o.geometry&&o.geometry!==floor?.geometry)geometries.add(o.geometry);
   if(o.material)materials.add(o.material);
  });
  geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
 }};
}
