import {buildHardware,hasAssembly} from './equipment-parts.js';
import {packDeviceTexture} from './texture-assets.js';
import {createOpticalModel,opticalDimensions} from './optical-model.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
// Device dimensions are separate from the engineering catalog. Unknown surfaces remain blank.
export function dimensions(model){if(model.category==='optic')return opticalDimensions(model);const d=model.physical?.dimensionsMm;return {width:(d?.width||440)/1000,height:(d?.height||model.rackProfile?.heightMm||model.u*44.45)/1000,depth:(d?.depth||450)/1000,verified:!!(d?.width&&d?.depth&&d?.height)}}
export function createDeviceModel(model,{invalidate=()=>{},detail=true,boards=null,x4,dwdm,textureCache=null,preserveFaceColors=false,loadingManager=undefined}={}){
 if(model.category==='optic')return createOpticalModel(model,{detail});
 const refiners=[];const pending=[];const group=new T.Group(),textures=new Set(),geometries=new Set(),materials=new Set();let disposed=false;
 const dim=dimensions(model),{width:w,height:h,depth:d}=dim;
 const metal=new T.MeshStandardMaterial({color:0x879095,metalness:.68,roughness:.33});materials.add(metal);
 if(detail){const data=new Uint8Array(128*16*4);for(let y=0;y<16;y++)for(let x=0;x<128;x++){const i=(y*128+x)*4,v=170+((y*37+x*3)%25);data[i]=data[i+1]=data[i+2]=v;data[i+3]=255}const grain=new T.DataTexture(data,128,16);grain.needsUpdate=true;grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(3,12);textures.add(grain);metal.bumpMap=grain;metal.bumpScale=.00008;}
 const box=(ww,hh,dd,x,y,z,material=metal,rounded=false)=>{const geo=rounded?new RoundedBoxGeometry(ww,hh,dd,2,Math.min(.002,hh/5)):new T.BoxGeometry(ww,hh,dd);geometries.add(geo);const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;group.add(m);return m};
 box(w,h,d,0,0,0,metal,detail);
 // Subtle chassis seam, without inventing vents, modules or sockets.
 const seam=new T.MeshStandardMaterial({color:0x394248,metalness:.5,roughness:.5});materials.add(seam);
 box(w*.99,.0008,d*.985,0,h/2-.001,0,seam);
 const loader=new T.TextureLoader(loadingManager);
 for(const [side,info]of Object.entries(model.images||{})){
  if(!['front','rear'].includes(side)||!info.src)continue;
  // Never project the old perspective illustration (including its lid) on the front plane.
  if(model.id==='huawei-ne8000-f1a'&&side==='front')continue;
  const cacheKey=info.src+JSON.stringify(info.frame||[]);let tex=textureCache?.get(cacheKey);if(!tex){let resolve;pending.push(new Promise(r=>resolve=r));tex=loader.load(info.src,loaded=>{packDeviceTexture(loaded,info);resolve(true);if(disposed&&!textureCache){tex.dispose();return}invalidate()},undefined,()=>{resolve(false);invalidate()});if(textureCache)textureCache.set(cacheKey,tex);else textures.add(tex);}tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  if(!tex.userData.framePacked&&info.width&&info.height&&info.frame){const [x,y,fw,fh]=info.frame;tex.repeat.set(fw/info.width,fh/info.height);tex.offset.set(x/info.width,1-(y+fh)/info.height)}
  const material=preserveFaceColors?new T.MeshBasicMaterial({map:tex,toneMapped:false}):new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.00015,roughness:.6,metalness:.12});material.userData.referenceColors=preserveFaceColors;
  // Keep the printed scale and dark connector wells legible under the hall's bright IBL.
  if(preserveFaceColors){
   // Soft lip shadow follows UV edges on every front and rear panel.
   material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     vec2 inset=min(vMapUv,1.-vMapUv);
     float relief=min(inset.x*5.,inset.y);
     diffuseColor.rgb*=.70+.30*smoothstep(.0,.039,relief);
     diffuseColor.rgb+=vec3(.07,.078,.09)*exp(-abs(inset.y-.017)*280.);
    `);
   };
  }
  if(!preserveFaceColors){
   material.metalness=.22;material.roughness=.49;material.envMapIntensity=.35;material.toneMapped=false;
   material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec2 border=min(vMapUv,1.-vMapUv);
     float seal=smoothstep(0.,.016,min(border.x*3.,border.y));
     vec3 pigment=pow(max(diffuseColor.rgb,vec3(0.)),vec3(1.13));
     float enamel=dot(pigment,vec3(.2126,.7152,.0722));
     float sweep=.073*vMapUv.y+.04*cos(5.*vMapUv.x);
     outgoingLight=pigment*(vec3(.38,.402,.423)+sweep)+min(outgoingLight,vec3(1.15))*mix(.017,.175,smoothstep(.02,.72,enamel));
     outgoingLight*=.56+.44*seal;
     #include <opaque_fragment>
    `);
   };
  }
  if(!preserveFaceColors)material.userData.family='face:'+tex.uuid;
  materials.add(material);
  const segments=detail?Math.min(160,Math.max(32,Math.round(w/h*20))):1;const geo=new T.PlaneGeometry(w,h,segments,detail?Math.max(12,Math.round(segments*h/w)):1);geometries.add(geo);const face=new T.Mesh(geo,material);face.name='physical-face-'+side;face.position.z=(side==='rear'?-1:1)*(d/2+(detail?.0016:.0006));if(side==='rear')face.rotation.y=Math.PI;group.add(face);
  if(detail){let finished=false;refiners.push(()=>{if(finished||disposed)return true;const image=tex.image;if(!image?.width||!image?.height)return false;finished=true;try{applyRelief(geo,tex,info,.0012);group.userData.surfaceRelief='image-derived approximate, not calibrated connector geometry';invalidate();}catch{}return true;});}
 }
 // Only declared/verified socket anchors become selectable 3D connectors.
 for(const a of model.physical?.anchors||[]){if(!a.verified)continue;const m=new T.MeshStandardMaterial({color:a.kind==='power'?0x22282b:0x254348,metalness:.6,roughness:.3});materials.add(m);const socket=box(a.width||.014,a.height||.01,.004,a.x,a.y,a.z,m);socket.userData.anchor=a;}
 if(detail&&dim.verified&&model.physical?.rackMount===true&&model.id!=='cisco-asr-1001-x'){for(const side of [-1,1]){box(.016,h,.002,side*(w/2+.008),0,d/2-.003);for(const y of [-h*.32,h*.32]){const geo=new T.CylinderGeometry(.002,.002,.0018,10);geometries.add(geo);const screw=new T.Mesh(geo,seam);screw.rotation.x=Math.PI/2;screw.position.set(side*(w/2+.008),y,d/2-.001);group.add(screw)}}}
 // Each card type shares one small map per rack scene. Its UVs and mesh
 // are independent of mutable labels, connections and the base chassis image.
 function panelMap(file){
  let tex=textureCache?.get(file);
  if(!tex){
   let done;pending.push(new Promise(resolve=>{done=resolve}));
   tex=loader.load(file,()=>{done(true);if(!disposed||textureCache)invalidate()},undefined,()=>{done(false);invalidate()});
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
   if(textureCache)textureCache.set(file,tex);else textures.add(tex);
  }
  return tex;
 }
 let hardware;
 const hasPlan=!!boards||!!dwdm&&model.id.startsWith('huawei-osn9800-m');
 function setClose(visible){
  if(!detail&&!hasAssembly(model.id))return;
  if(hasPlan||model.id==='huawei-ne8000-f1a')visible=true;
  if(visible&&!hardware&&!disposed){
   hardware=buildHardware(model.id,dim,detail,boards,panelMap,x4,dwdm,!dwdm);
   group.add(hardware.root);
  }
  if(hardware)hardware.root.visible=visible;
 }
 if(detail||hasPlan||(model.images?.front&&model.id==='huawei-ne8000-f1a'))setClose(true);
 group.userData.dimensions=dim;
 return {group,dimensions:dim,setClose,sockets(){const was=!!hardware?.root.visible;setClose(true);setClose(was);return hardware?.sockets||[]},refine:()=>{let done=true;for(const fn of refiners)if(fn()===false)done=false;return done;},ready:Promise.all(pending).then(v=>v.every(Boolean)),dispose(){if(disposed)return;disposed=true;hardware?.dispose();textures.forEach(t=>t.dispose());geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose())}};
}

// Brightness is only an approximation of surface relief. It never defines a port.
function applyRelief(geo,tex,info,depth){
 const image=tex.image;
 const c=document.createElement('canvas');
 c.width=256;
 c.height=128;
 const ctx=c.getContext('2d',{willReadFrequently:true}),frame=tex.userData.framePacked?[0,0,image.width,image.height]:info.frame||[0,0,image.width,image.height];
 ctx.drawImage(image,...frame,0,0,256,128);
 const pixels=ctx.getImageData(0,0,256,128).data,positions=geo.attributes.position,uv=geo.attributes.uv;
 for(let i=0;i<positions.count;i++){
  const x=Math.min(255,Math.max(0,Math.round(uv.getX(i)*255)));
  const y=Math.min(127,Math.max(0,Math.round((1-uv.getY(i))*127)));
  const at=(y*256+x)*4,luma=(pixels[at]*.2126+pixels[at+1]*.7152+pixels[at+2]*.0722)/255;
  positions.setZ(i,-depth*(1-luma));
 }
 positions.needsUpdate=true;
 geo.computeVertexNormals();
 geo.computeBoundingSphere();
}

// Use the shared texture crop for a single, close cabinet. Keep the original
// pickable mesh and the 0.6 mm gap to the chassis, including at the darkest pixel.
export function closePanelGeometry(flat,tex,cache){
 if(!tex.userData.framePacked)return flat;
 const {width,height}=flat.parameters,key='panel/'+tex.uuid+'/'+width+'/'+height;
 if(cache[key])return cache[key];
 const geo=new T.PlaneGeometry(width,height,80,T.MathUtils.clamp(Math.round(80*height/width),8,32));
 try{applyRelief(geo,tex,{},.00044);cache[key]=geo;return geo;}
 catch{geo.dispose();return flat;}
}
