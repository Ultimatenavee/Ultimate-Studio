import * as T from 'three';
import {sheltered} from './instance-field.js';


// The light pools belong to fixed fixtures and rack footprints, never to editable devices.
const rows=[-8.1,-4.2,0,4.2,8.1], columns=[-7.5,-4.5,-1.5,1.5,4.5,7.5];
function pool(c,x,y,rx,ry,color){
 c.save();c.translate(x,y);c.scale(rx,ry);
 const fade=c.createRadialGradient(0,0,0,0,0,1);
 fade.addColorStop(0,color);fade.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=fade;c.fillRect(-1,-1,2,2);c.restore();
}
function stripes(c,w,h,stops){
 const g=c.createLinearGradient(0,0,0,h);
 stops.forEach(([t,v])=>g.addColorStop(t,v));c.fillStyle=g;c.fillRect(0,0,w,h);
}
function panel(c,w,h){
 stripes(c,w,h,[[0,'#303f51'],[.03,'#667c91'],[.18,'#91aabb'],[.48,'#637887'],[.92,'#3a4957'],[1,'#151e29']]);
 pool(c,w*.5,h*.01,w*.8,h*.62,'#dbf8ffcf');
 for(let x=0;x<w;x+=w/3){
  c.fillStyle='#182630';c.fillRect(x,0,3,h);c.fillStyle='#d2ecff88';c.fillRect(x+3,0,2,h);
 }
 for(const y of [.19,.79,.81,.95]){
  c.fillStyle='#162c3db0';c.fillRect(0,y*h,w,3);c.fillStyle='#d3ecff70';c.fillRect(0,y*h+3,w,2);
 }
 c.fillStyle='#acdfea';c.fillRect(0,h*.8,w,4);
}
function floorPlan(c,w,h,room,racks){
 const sx=w/room.width,sz=h/room.depth;
 c.translate(w/2,h/2);c.scale(sx,sz);
 c.fillStyle='#5c7081';c.fillRect(-9,-10,18,20);
 for(const x of columns)for(const z of rows)pool(c,x,z,3.35,2.55,'#d6edff82');
 for(let i=-15;i<15;i++)for(let j=-17;j<17;j++){
  const x=i*.6,z=j*.6;
  c.fillStyle='rgba(5,20,31,'+(.012+(((i*97+j*41)**2)%19)*.0024)+')';
  c.fillRect(x,z,.6,.6);
  c.lineWidth=.009;c.strokeStyle='#293e5188';c.strokeRect(x,z,.6,.6);
  c.strokeStyle='#edfcff6b';c.lineWidth=.005;c.strokeRect(x+.007,z+.007,.585,.585);
 }
 for(const z of room.coldAisles){
  for(const side of [-1,1]){
   c.fillStyle='#246b80';c.fillRect(-4.8,z+side*.51-.026,9.6,.052);
   c.fillStyle='#beedf4';c.fillRect(-4.8,z+side*.51-.006,9.6,.012);
   for(let i=-4.8;i<4.7;i+=1.6){
    c.fillStyle='#15485b';c.fillRect(i,z+side*.51-.028,.12,.056);
   }
  }
 }
 for(const {x,z} of racks){
  pool(c,x,z,1.35,1.64,'#061325ea');
  for(const [pad,alpha] of [[.34,.04],[.22,.08],[.14,.11],[.08,.18],[.045,.26],[.015,.35]]){
   c.beginPath();c.roundRect(x-.4-pad,z-.625-pad,.8+2*pad,1.25+2*pad,pad);
   c.fillStyle='rgba(9,18,29,'+alpha+')';c.fill();
  }
 }
 for(const sign of [-1,1]){
  for(let j=0;j<20;j++){
   c.fillStyle='rgba(10,20,30,.036)';
   c.fillRect(sign*9-.025*j,-10,.05*j,20);c.fillRect(-9,sign*10-.025*j,18,.05*j);
  }
 }
}
function ceilingPlan(c,w,h){
 c.scale(w/18,h/20);c.translate(9,10);
 c.fillStyle='#677585';c.fillRect(-9,-10,18,20);
 for(const x of columns)for(const z of rows)pool(c,x,z,2.6,2,'#f1fcffee');
 for(let i=-10;i<10;i++)for(let j=-6;j<6;j++){
  c.strokeStyle='#263747';c.lineWidth=.024;c.strokeRect(j*1.5,i,1.5,1);
  c.strokeStyle='#c4d5e4';c.lineWidth=.012;c.strokeRect(j*1.5+.018,i+.018,1.464,.964);
 }
 for(const x of [-6,0,6])for(const z of [-6.5,-2.5,2.5,6.5]){
  c.fillStyle='#35404a';c.fillRect(x-.56,z-.34,1.12,.68);
  for(let i=0;i<15;i++){c.fillStyle='#94a0aa';c.fillRect(x-.54,z-.32+i*.044,1.08,.018);}
 }
}
function vent(c,w,h){
 stripes(c,w,h,[[0,'#d6e2e6'],[.04,'#86959b'],[.97,'#667882'],[1,'#d4eefc']]);
 c.fillStyle='#15222e';c.fillRect(13,13,w-26,h-26);
 for(let y=17;y<h-18;y+=10){
  c.fillStyle='#8fa3ac';c.fillRect(14,y,w-28,4);c.fillStyle='#c0d4db';c.fillRect(14,y,w-28,1);
 }
 for(let x=14;x<w;x+=80){c.fillStyle='#728794';c.fillRect(x,14,5,h-28);}
 for(const x of [8,w-8])for(const y of [8,h-8]){c.fillStyle='#384451';c.beginPath();c.arc(x,y,4,0,Math.PI*2);c.fill();}
}
export function finishRoom({scene,room,racks,roof,frontWall,stationExit,mat,mats,geos,box,canvasTexture,loadingManager,invalidate,mobile,cabinetKit,textures}){
 const colorMap=(name,w,h,draw)=>{
  const tex=canvasTexture('hall-'+name,w,h,draw);tex.anisotropy=4;return tex;
 };
 const floorMap=colorMap('floor',mobile?1536:2304,mobile?1706:2560,(c,w,h)=>floorPlan(c,w,h,room,racks));
 const loader=new T.TextureLoader(loadingManager);
 const load=(file,repeatX=1,repeatY=1)=>{
  const tex=loader.load('assets/datacenter/'+file,loaded=>{
   // WebGL 2 allocates immutable storage for the temporary 2px tile.
   // Drop that allocation before uploading the full-size surface.
   loaded.dispose();
   loaded.needsUpdate=true;
   invalidate();
  });
  // Keep a neutral roughness / flat normal until the asynchronous image is available.
  if(!tex.image){
   const tile=document.createElement('canvas');tile.width=tile.height=2;
   const c=tile.getContext('2d');c.fillStyle=file.includes('normal')?'#8080ff':'#82c69a';
   c.fillRect(0,0,2,2);tex.image=tile;tex.needsUpdate=true;
  }
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(repeatX,repeatY);tex.anisotropy=4;
  textures.push(tex);return tex;
 };
 const concrete=load('tokyo/concrete.webp',6,7);concrete.colorSpace=T.SRGBColorSpace;
 const rough=load('floor-roughness.jpg',6,7);
 const normal=load('floor-normal.webp',6,7);
 const alloy=load('alloy.webp',1,2);
 cabinetKit.skin.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   diffuseColor.rgb*=.91+.14*texelRoughness.r+.06*texelRoughness.b;
  `);
 };
 sheltered(cabinetKit.skin);
 cabinetKit.skin.roughnessMap=alloy;cabinetKit.skin.roughness=.57;
 const sparkle=mat('#8795a3',.66,.52);sparkle.roughnessMap=alloy;
 // Green encodes roughness. Red is a subtle diffuse grain; keep panel seams independent.
 const floorMat=new T.MeshStandardMaterial({map:floorMap,roughnessMap:rough,roughness:.79,normalMap:normal,normalScale:new T.Vector2(.15,.15),metalness:.14});
 // Approximate the long strips reflected in a satin floor. One floor pass, no reflection camera.
 floorMat.onBeforeCompile=shader=>{
  shader.uniforms.stationMap={value:concrete};
  shader.vertexShader='varying vec3 dcPos;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n dcPos=(modelMatrix*vec4(transformed,1.)).xyz;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    vec3 station=texture2D(stationMap,dcPos.xz*.3125).rgb;
    diffuseColor.rgb*=.57+.64*min(station*2.4,vec3(1.12));
    diffuseColor.rgb*=.82+.24*texelRoughness.r;
   `);
  shader.fragmentShader='uniform sampler2D stationMap; varying vec3 dcPos;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 dcRay=normalize(dcPos-cameraPosition);
   vec2 dcHit=dcPos.xz+dcRay.xz*3.92/max(.1,-dcRay.y);
   vec2 dcGap=abs(mod(dcHit+vec2(0.,2.05),vec2(3.,4.1))-vec2(1.5,2.05));
   float dcMask=1.-smoothstep(8.5,10.,max(abs(dcHit.x),abs(dcHit.y)));
   float dcBand=exp(-pow(max(dcGap.x-.89,0.)*2.2,2.)-dcGap.y*dcGap.y*2.4);
   outgoingLight+=vec3(.56,.79,1.)*dcMask*dcBand*max(.0,1.-roughnessFactor)*.36;
   #include <opaque_fragment>`);
 };
 const floor=new T.Mesh(new T.PlaneGeometry(room.width,room.depth),floorMat);
 floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;floor.userData.dynamic=true;scene.add(floor);
 box(18,.16,20,0,-.09,0,mat('#364759',.42,.5));
 const metal=mat('#54667a',.65,.38),seal=mat('#1a2632',.28,.58),rim=mat('#b9ccdb',.63,.32);
 const glass=mats.glassWall=new T.MeshPhysicalMaterial({color:0x92c4d8,roughness:.18,metalness:.12,transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide});
 glass.forceSinglePass=true;
 const wallMap=colorMap('glazed',512,768,panel);
 new T.ImageLoader(loadingManager).load('assets/datacenter/glass-light.webp',image=>{
  const c=wallMap.image.getContext('2d');c.save();c.globalCompositeOperation='soft-light';
  c.globalAlpha=.53;c.drawImage(image,0,0,c.canvas.width,c.canvas.height);c.restore();
  wallMap.needsUpdate=true;invalidate();
 });
 const liner=new T.MeshStandardMaterial({map:wallMap,emissiveMap:wallMap,emissive:0xffffff,emissiveIntensity:.52,metalness:.32,roughness:.36});
 // Backing panels disappear with the roof to keep overview sight lines open.
 const westWall=box(.12,4.2,20,-9,2.1,0,glass);
 const bankGate=new T.Group();roof.add(bankGate);
 for(const [len,z] of [[12,-4],[6,7]])box(.12,4.2,len,9,2.1,z,glass);
 box(.12,4.2,2,9,2.1,3,glass,bankGate);box(18,4.2,.12,0,2.1,-10,glass);
 for(const sign of [-1,1]){
  const exit=sign<0&&stationExit;
  const span=exit?(7.4-exit.width)/2:7.4;
  const centres=exit?[-1,1].map(side=>exit.x+side*(exit.width+span)/2):[5.3*sign];
  for(const x of centres){
   box(span,4.2,.12,x,2.1,10,glass,frontWall);
   box(span,4.2,.03,x,2.1,10.09,liner,frontWall);
  }
  if(exit)box(exit.width,.9,.14,exit.x,3.75,10,metal,frontWall);
  for(const y of [.13,3.99]){
   if(sign===1&&y<1){
    for(const [len,z] of [[12,-4],[6,7]])box(.16,.26,len,9,y,z,metal,scene,true);
    box(.16,.26,2,9,y,3,metal,bankGate);
   }else box(.16,.26,20,9*sign,y,0,metal,scene,true);
   for(const x of centres)box(span,.26,.16,x,y,10,metal,frontWall);
  }
  for(let i=0;i<10;i++){
   const z=i*2-9;
   box(.035,4.12,2,9.09*sign,2.1,z,liner,roof);
   box(.18,4.2,.072,sign*8.98,2.1,z-1,metal,scene,true);
   box(.19,4.15,.023,sign*8.98,2.1,z-1,rim,scene,true);
  }
  for(const y of [.26,3.84]){
   if(sign===1&&y<1){
    for(const [len,z] of [[12,-4],[6,7]])box(.17,.034,len,8.99,y,z,seal,scene,true);
    box(.17,.034,2,8.99,y,3,seal,bankGate);
   }else box(.17,.034,20,sign*8.99,y,0,seal,scene,true);
  }
 }
 for(let i=0;i<9;i++){
  const x=i*2-8;
  box(2,4.15,.03,x,2.1,-10.1,liner,roof);
  box(.088,4.2,.19,x-1,2.1,-9.99,sparkle,scene,true);
 }
 for(const y of [.13,4])box(18,.26,.18,0,y,-9.99,metal,scene,true);
 box(3.2,.9,.14,0,3.75,10,metal,frontWall);
 const ceilingMap=colorMap('ceiling',1536,1536,ceilingPlan);
 const ceiling=box(18,.1,20,0,4.2,0,new T.MeshBasicMaterial({map:ceilingMap,toneMapped:false}),roof);
 ceiling.castShadow=ceiling.receiveShadow=false;ceiling.userData.dynamic=true;
 const fixtures=new T.Group();roof.add(fixtures);
 const light=new T.MeshBasicMaterial({color:0xf6fdff,toneMapped:false});
 const edge=new T.MeshBasicMaterial({color:0xaed8f0,toneMapped:false});
 for(const x of columns)for(const z of rows){
  box(2.46,.105,.39,x,4.081,z,metal,fixtures).castShadow=false;
  box(2.42,.027,.35,x,4.023,z,edge,fixtures).castShadow=false;
  box(2.36,.023,.30,x,4.003,z,light,fixtures).castShadow=false;
 }
 // Keep each strip pass attached to the ceiling in cutaway mode.
 for(const material of [metal,edge,light]){
  const list=fixtures.children.filter(o=>o.material===material);
  const batch=new T.InstancedMesh(list[0].geometry,material,list.length);
  list.forEach((m,i)=>{m.updateMatrix();batch.setMatrixAt(i,m.matrix);m.removeFromParent()});
  fixtures.add(batch);
 }
 const ventMat=new T.MeshStandardMaterial({map:colorMap('vents',512,512,vent),metalness:.42,roughnessMap:alloy,roughness:.64});
 const guides=new T.Group();scene.add(guides);
 const stripe=new T.MeshBasicMaterial({color:0x62deef,toneMapped:false});
 for(const z of room.coldAisles){
  for(let i=-8;i<8;i++)box(.585,.007,.54,(i+.5)*.6,.004,z,ventMat,scene,true);
  // Recessed light strips sit outside the perforated tiles. They remain
  // visible under the cutaway roof, with breaks at the access panel seams.
  for(const side of [-1,1]){
   box(9.54,.006,.038,0,.004,z+side*.34,seal,guides).castShadow=false;
   for(let j=0;j<8;j++){
    const x=(j-3.5)*1.2;
    box(1.14,.003,.012,x,.008,z+side*.34,edge,guides).castShadow=false;
    box(.038,.003,.022,x-.53,.009,z+side*.34,stripe,guides).castShadow=false;
   }
  }
  // Suspended, double-sided aisle wayfinding.
  for(const side of [-1,1]){
   const x=side*4.83;
   box(.064,.31,1.26,x,2.56,z,seal,roof).castShadow=false;
   box(.068,.022,1.24,x,2.422,z,stripe,roof).castShadow=false;
   for(const dz of [-.46,.46])box(.014,1.4,.014,x,3.42,z+dz,rim,roof).castShadow=false;
   const sign=colorMap('aisle'+z,768,160,(c,w,h)=>{
    c.fillStyle='#102539';c.fillRect(0,0,w,h);c.fillStyle='#74e4f4';c.fillRect(0,0,170,h);
    c.fillStyle='#0d2135';c.font='bold 96px Arial';c.fillText(z<0?'01':'02',30,114);
    c.fillStyle='#effbff';c.font='bold 68px Arial';c.fillText('COLD AISLE',203,83);
    c.fillStyle='#95cde5';c.font='bold 31px Arial';c.fillText('FRONT ACCESS      /      DC',208,130);
   });
   for(const flip of [-1,1]){
    const p=new T.Mesh(new T.PlaneGeometry(1.22,.254),new T.MeshBasicMaterial({map:sign,toneMapped:false}));
    p.rotation.y=flip*Math.PI/2;p.position.set(x+.034*flip,2.57,z);roof.add(p);
   }
  }
 }
 // Architectural exit at the existing warp point, no new collision or picking volume.
 for(const x of [-1.58,1.58])box(.044,3.24,.08,x,1.64,9.83,stripe,frontWall);
 box(3.18,.045,.08,0,3.25,9.83,stripe,frontWall);
 for(const material of [seal,edge,stripe]){
  const list=guides.children.filter(m=>m.material===material);
  if(!list.length)continue;
  const batch=new T.InstancedMesh(list[0].geometry,material,list.length);
  list.forEach((mesh,i)=>{mesh.updateMatrix();batch.setMatrixAt(i,mesh.matrix);mesh.removeFromParent()});
  guides.add(batch);
 }
 return {westWall,bankGate,wall:glass,sparkle,liner,ceiling,fixtures,floor,concrete,ventMat,skin:cabinetKit.skin,frameMetals:cabinetKit.frameMetals};
}
