import {futureCity} from './future-city.js';
import {batchStaticMeshes} from './static-mesh-batches.js';
import {signLayout} from './sign-layout.js';
import {OPTIC_FAMILIES,OPTIC_COUNTER,OPTIC_REAR_PITCH} from './optics-layout.js';
import {createExhibitMotion,advanceExhibitMotion} from './exhibit-motion.js';
import {packDeviceTexture} from './texture-assets.js';
import * as T from 'three';
import {createCampusDoor} from './campus-door.js';
import {buildingAt,CAMPUS_EXITS} from './campus-layout.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {createDeviceModel} from './device-model.js';
import {instanceField} from './instance-field.js';
import {rackDisplayModel,rackRotation} from './device-orientation.js';
import {MUSEUM,GALLERIES,MUSEUM_PLANTERS,MUSEUM_FLOOR_PALETTE,exhibitionAreas,exhibitionLayout,museumObstacles,safeExhibitPose} from './museum-layout.js';
export function buildMuseumWorld({models,optics=[],invalidate=()=>{},loadingManager=undefined,station,concrete,hallNormal,mobile,indoorOnly=false}){
 const hybrid=indoorOnly;
 RectAreaLightUniformsLib.init();const root=new T.Group();root.name='network-device-museum';const roof=new T.Group();roof.name='museum-ceiling';root.add(roof);roof.visible=false;
 const displays=exhibitionLayout(models,optics),boxes=museumObstacles(displays),pickables=[],geometries=new Map(),materials=new Map(),textures=[],assets=new Map(),showcases=[],dynamic=[],lights=[],contacts=[],placeholderImages=new Map();const pagedZones=new Set(displays.filter(d=>d.page>0).map(d=>d.zone)),displayMap=new Map(displays.map(d=>[d.id,d])),refinementQueue=[];const activePages={},pageZone=d=>d.optical?'optics':d.zone;let updateCount=0;let disposed=false,quality='balanced',elapsed=0,tourtable,lastTime=null,focusedId='',lightMode='gallery',lightStrength=1;
 function material(color,metal=.2,rough=.5){const k=color+metal+rough;if(!materials.has(k))materials.set(k,hybrid&&metal<.3?new T.MeshLambertMaterial({color}):new T.MeshStandardMaterial({color,metalness:metal,roughness:rough}));return materials.get(k);}
 const stone=material('#969f9b',.08,.56),charcoal=material('#28323a',.65,.3),white=material('#d8d1c1',.12,.4),brass=material('#b09463',.78,.29),black=material('#18232c',.48,.4),leafmat=material('#29553b',.03,.68);
 const warm=new T.MeshBasicMaterial({color:hybrid?0xffebce:0xffd5a1,toneMapped:false}),cool=new T.MeshBasicMaterial({color:0x8acde7,toneMapped:false}),glass=hybrid?new T.MeshStandardMaterial({color:0x8fbfcb,side:T.DoubleSide,transparent:true,opacity:.155,depthWrite:false,roughness:.23,metalness:.32}):new T.MeshPhysicalMaterial({color:0xd8ecf0,roughness:.07,metalness:0,transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide});materials.set('warm',warm);materials.set('cool',cool);materials.set('glass',glass);glass.forceSinglePass=true;
 function geo(key,fn){if(!geometries.has(key))geometries.set(key,fn());return geometries.get(key);}
 function box(w,h,d,x,y,z,mat=white,parent=root,bevel=.025){if(hybrid)bevel=0;const g=geo('box'+[w,h,d,bevel],()=>bevel?new RoundedBoxGeometry(w,h,d,2,Math.min(bevel,h/4,w/4,d/4)):new T.BoxGeometry(w,h,d)),m=new T.Mesh(g,mat);m.position.set(x,y,z);m.receiveShadow=true;m.castShadow=mat!==glass&&mat!==warm&&mat!==cool;parent.add(m);return m;}
 // A table edge shows its corners long before a table leg does.
 const roundness=r=>r>.9?72:r>.3?48:r>.1?24:16;
 function cylinder(r,h,x,y,z,mat=white,parent=root){const m=new T.Mesh(geo('cyl'+r+h,()=>new T.CylinderGeometry(r,r,h,hybrid?roundness(r):48)),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;}
 function ring(r,t,x,y,z,mat=warm,parent=root){const m=new T.Mesh(geo('ring'+r+t,()=>new T.TorusGeometry(r,t,hybrid&&r<.6?4:6,hybrid?roundness(r)*2:96)),mat);m.position.set(x,y,z);m.rotation.x=Math.PI/2;parent.add(m);return m;}
 function canvasTexture(w,h,paint){const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;textures.push(t);return t;}
 const floorTexture=canvasTexture(512,512,(c,w,h)=>{c.fillStyle=MUSEUM_FLOOR_PALETTE.base;c.fillRect(0,0,w,h);let seed=17;for(let i=0;i<20000;i++){seed=(seed*1664525+1013904223)>>>0;const x=seed%w;seed=(seed*1664525+1013904223)>>>0;const y=seed%h;c.fillStyle=i%2?'#c1d4dd18':'#1e2d3b14';c.fillRect(x,y,1,1);}c.strokeStyle=MUSEUM_FLOOR_PALETTE.grout;c.lineWidth=2;c.strokeRect(1,1,w-2,h-2);c.strokeStyle=MUSEUM_FLOOR_PALETTE.highlight;c.lineWidth=1;c.strokeRect(4,4,w-8,h-8);});floorTexture.wrapS=floorTexture.wrapT=T.RepeatWrapping;floorTexture.repeat.set(34/2.4,24/2.4);floorTexture.anisotropy=4;
 const floorMaterial=hybrid?new T.MeshStandardMaterial({map:floorTexture,roughness:.32,metalness:.24,color:0xcbdce4}):new T.MeshStandardMaterial({map:floorTexture,bumpMap:floorTexture,bumpScale:.003,roughness:.64,metalness:.07});materials.set('floor',floorMaterial);box(34,.16,24,-26,-.09,0,stone,root,.04);const floor=new T.Mesh(geo('floor',()=>new T.PlaneGeometry(34,24)),floorMaterial);floor.rotation.x=-Math.PI/2;floor.position.set(-26,.001,0);floor.name='museum-gallery-floor';floor.userData.finish='slate-terrazzo';floor.receiveShadow=true;root.add(floor);
 const woodTexture=canvasTexture(256,512,(c,w,h)=>{c.fillStyle='#96765b';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=2){c.fillStyle=x%6?'#5b38251c':'#d8af7b35';c.fillRect(x,0,1,h);}for(let y=0;y<h;y+=11){c.strokeStyle='#4d2b1920';c.beginPath();c.moveTo(0,y);c.bezierCurveTo(80,y+6,170,y-6,256,y+2);c.stroke();}});const wood=hybrid?new T.MeshStandardMaterial({map:woodTexture,color:0xb0afa6,roughness:.44,metalness:.045}):new T.MeshStandardMaterial({map:woodTexture,bumpMap:woodTexture,bumpScale:.0008,roughness:.55,metalness:.03});materials.set('walnut',wood);
 const galleryColors={core:'#20394c',switch:'#294b45',access:'#494159',tools:'#45495b',lounge:'#354d50'};
 const floorAreas=exhibitionAreas(displays);for(const area of floorAreas){const {minX,maxX,minZ,maxZ}=area,w=maxX-minX,d=maxZ-minZ,x=(minX+maxX)/2,z=(minZ+maxZ)/2;const inlay=box(w,.006,d,x,.008,z,material(area.color,.01,.9),root,.02);inlay.name='floor-area:'+area.id;if(hybrid){const tint=new T.MeshBasicMaterial({color:area.color,transparent:true,opacity:.1,depthWrite:false});materials.set('zone-tint:'+area.id,tint);inlay.material=tint;}inlay.castShadow=false;inlay.userData.floorArea=area;for(const zz of [minZ,maxZ]){const line=box(w,.004,.035,x,.014,zz,brass,root,0);line.name='floor-border:'+area.id;line.userData.floorArea=area;}for(const xx of [minX,maxX]){const line=box(.035,.004,d,xx,.014,z,brass,root,0);line.name='floor-border:'+area.id;line.userData.floorArea=area;}}

 const shadowTexture=canvasTexture(128,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,8,w/2,h/2,w/2);g.addColorStop(0,'#0d182345');g.addColorStop(.55,'#101c2430');g.addColorStop(1,'#101c2400');c.fillStyle=g;c.fillRect(0,0,w,h);});const shadowMat=new T.MeshBasicMaterial({map:shadowTexture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});materials.set('contacts',shadowMat);
 function shadow(x,z,w=1.7,d=1.5){const m=new T.Mesh(geo('contact',()=>new T.PlaneGeometry(1,1)),shadowMat);m.rotation.x=-Math.PI/2;m.position.set(x,.012,z);m.scale.set(w,d,1);root.add(m);contacts.push(m);}
 function sign(title,subtitle,x,y,z,width=2.8,parent=root,color='#86bdcb',resolution=1024,options={}){const probe=document.createElement('canvas').getContext('2d');const layout=signLayout(title,subtitle,{resolution,small:width<1.25,...options,measure:(text,size)=>{probe.font='700 '+size+'px Noto Sans Thai, Arial, sans-serif';return probe.measureText(text)?.width}});const tex=canvasTexture(layout.width,layout.height,(c,w,h)=>{c.fillStyle='#17232d';c.fillRect(0,0,w,h);c.fillStyle=color;c.fillRect(0,0,10*resolution/1024,h);c.textAlign='center';c.textBaseline='top';let yy=layout.padding;c.fillStyle='#f4eee2';c.font='700 '+layout.titleSize+'px Noto Sans Thai, Arial, sans-serif';for(const line of layout.titleLines){c.fillText(line,w/2,yy);yy+=layout.titleLineHeight;}yy+=layout.gap;c.fillStyle='#bfd1dc';c.font='600 '+layout.subtitleSize+'px Noto Sans Thai, Arial, sans-serif';for(const line of layout.subtitleLines){c.fillText(line,w/2,yy);yy+=layout.subtitleLineHeight;}});tex.anisotropy=4;const mat=new T.MeshBasicMaterial({map:tex,toneMapped:false});materials.set(tex.uuid,mat);const h=width*layout.height/layout.width,m=new T.Mesh(geo('sign'+width+':'+h,()=>new T.PlaneGeometry(width,h)),mat);m.name='museum-sign:'+title;m.userData.signText={title,subtitle,layout};m.position.set(x,y,z);parent.add(m);return m;}

 function arcWall(x,z,start,length,r=.55,h=2.8){if(hybrid){box(.18,h,.35,x,h/2,z,brass);return;}const shape=new T.Shape();shape.absarc(0,0,r,0,length,false);shape.absarc(0,0,r-.09,length,0,true);shape.closePath();const g=geo('arc'+r+h+length,()=>new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:true,bevelSize:.018,bevelThickness:.018,bevelSegments:2,steps:1,curveSegments:24})),m=new T.Mesh(g,white);m.rotation.x=-Math.PI/2;m.rotation.z=start;m.position.set(x,.02,z);m.castShadow=m.receiveShadow=true;root.add(m);}
 // Glazing: human-scale modules, joints, sill tracks, metal mullions and top caps.
 for(const z of [-12,12]){
  const spans=z===12?[[-43,-40.6],[-37.4,-9]]:[[-43,-9]];
  box(34,.12,.24,-26,5.43,z,charcoal);
  for(const [lo,hi]of spans){box(hi-lo,.16,.24,(lo+hi)/2,.12,z,charcoal);for(let x=lo;x<hi-.01;x+=2){const w=Math.min(2,hi-x);box(.055,5.2,.13,x,2.7,z,brass);box(w-.08,5.12,.025,x+w/2,2.75,z,glass);}}
 }
 const gardenDoor=createCampusDoor({parent:root,box,glass,frame:brass,...CAMPUS_EXITS.museum});
 sign(indoorOnly?'DATACENTER / EXIT':'GARDEN / EXIT',indoorOnly?'WALK THROUGH TO RETURN':'AUTOMATIC DOOR · WALK OUTSIDE',-39,3.55,12.15,2.8);
 const gardenExitSign=sign(indoorOnly?'DATACENTER / EXIT':'GARDEN / EXIT',indoorOnly?'เดินผ่านประตูเพื่อกลับ Datacenter':'เดินออกสำรวจสวนภายนอก',-39,3.55,11.85,2.8);gardenExitSign.rotation.y=Math.PI;

 const westWall=box(.04,5.4,24,-43,2.7,0,glass);
 const westWing=new T.Group();westWing.userData.dynamic=true;root.add(westWing);
 for(const [len,z] of [[12.1,-5.95],[9.9,7.05]])box(.04,5.4,len,-43,2.7,z,glass,westWing);
 westWing.visible=false;westWall.userData.dynamic=true;if(hybrid){const uv=westWall.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*12);uv.needsUpdate=true;}for(let z=-11.9;z<12;z+=2)box(.08,5.5,.1,-43,2.75,z,charcoal);
 for(const [x,z]of [[-36,-10.5],[-36,-3],[-36,3],[-36,10.5],[-27.4,-10.7],[-18.3,-10.7],[-27.4,10.7],[-18.3,10.7]]){cylinder(.16,5.5,x,2.75,z,charcoal);cylinder(.21,.09,x,.06,z,brass);cylinder(.22,.1,x,5.3,z,brass);}
 for(const z of [-8.5,0,8.5]){box(26.6,.1,.25,-22.4,5.3,z,charcoal,roof);for(let x=-35;x<-9.5;x+=1.7){box(1.4,.07,.12,x,5.18,z,warm,roof);}}
 box(33.7,.12,23.7,-26,5.5,0,material('#454d52',.2,.65),roof);for(let x=-41;x<-10;x+=3)for(let z=-10.5;z<12;z+=3){box(2.92,.02,2.92,x,5.41,z,material('#626765',.1,.7),roof);box(hybrid?1.96:.8,.012,hybrid?.32:.22,x,5.38,z,warm,roof);}
 if(hybrid){
  // Grazing light and reflections from the window grid and linear ceiling lights.
  if(hallNormal){
   floorMaterial.normalMap=hallNormal;floorMaterial.normalScale.set(.24,.24);
  }
  floorMaterial.onBeforeCompile=shader=>{
   if(concrete){
    shader.uniforms.stationMap={value:concrete};
    shader.fragmentShader='uniform sampler2D stationMap;\n'+shader.fragmentShader.replace('#include <map_fragment>', `
     #include <map_fragment>
     vec3 stone=texture2D(stationMap,stonePos.xz*.295).rgb;
     vec2 seam=abs(fract(stonePos.xz/vec2(.6,1.2))-.5);
     diffuseColor.rgb*=.53+min(vec3(.72),stone*1.45);
     diffuseColor.rgb*=1.-.24*smoothstep(.494,.5,max(seam.x,seam.y));
    `);
   }
   shader.vertexShader='varying vec3 stonePos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nstonePos=(modelMatrix*vec4(position,1.)).xyz;');
   shader.fragmentShader='varying vec3 stonePos;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 viewRay=normalize(stonePos-cameraPosition);
    float path=max(.07,-viewRay.y);
    vec2 ceiling=stonePos.xz+viewRay.xz*(5.38/path);
    vec2 delta=abs(mod(ceiling-vec2(1.,1.5)+1.5,3.)-1.5);
    float strip=(1.-smoothstep(.68,1.43,delta.x))*(1.-smoothstep(.10,.66,delta.y));
    float wall=1.-smoothstep(-42.95,-35.6,stonePos.x);
    float bay=abs(mod(stonePos.z+stonePos.x*.47+.25,2.)-1.);
    float sun=smoothstep(.045,.23,bay)*wall;
    outgoingLight*=.83+.84*sun;
    outgoingLight+=vec3(.14,.19,.22)*wall*wall+vec3(.25,.21,.15)*strip*min(1.,path*2.);
    #include <opaque_fragment>`);
  };
  for(const [z,depth] of [[-8.5,7],[0,6],[8.5,7]]){
   for(let i=0;i<depth*6;i++)box(.074,3.56,.034,-36.195,1.8,z-depth/2+(i+.5)/6,black,root,0);
   box(.09,.038,depth,-36.19,3.58,z,warm);
  }
 }
 // Full-height reception spine and pierced dividers maintain cross-aisle access.
 for(const [z,d]of [[-8.5,7], [0,6],[8.5,7]]){box(.15,3.6,d,-36.1,1.8,z,wood);box(.025,.025,d-.2,-36.2,.16,z,warm);}
 for(const zone of GALLERIES.filter(z=>['core','switch','access','tools','lounge'].includes(z.id))){const z=zone.z<0?-11.1:11.1;box(7.7,3.2,.16,zone.x,1.6,z,white);box(7.25,2.25,.06,zone.x,1.65,z+(z<0?.12:-.12),material(galleryColors[zone.id],.08,.68));for(const edge of [-3.55,3.55])for(let n=0;n<5;n++)box(.045,2.8,.06,zone.x+edge+n*.09*(edge<0?1:-1),1.5,z+(z<0?.18:-.18),wood);for(const offset of [-3.8,3.8]){arcWall(zone.x+offset,z,offset<0?0:Math.PI,Math.PI/2,.5,3.2);}box(7.2,.025,.035,zone.x,.2,z+(z<0?.2:-.2),warm);if(zone.id!=='lounge'){const s=sign(zone.short,zone.number+' / NETWORK EXPERIENCE CENTER',zone.x,3.15,z<0?z+.23:z-.23,4.2,root,zone.color);if(z>0)s.rotation.y=Math.PI;}}

 // Museum doorway into original Datacenter: automatic sliding leaves, no rack doors.
 const doorway=new T.Group();doorway.position.set(-9,0,0);if(!indoorOnly)root.add(doorway);for(const z of [-1.83,1.83])box(.18,3.15,.16,0,1.57,z,brass,doorway);box(.18,.17,3.8,0,3.15,0,charcoal,doorway);const doorA=box(.025,2.9,1.62,-.02,1.45,-.82,glass,doorway),doorB=box(.025,2.9,1.62,-.02,1.45,.82,glass,doorway);for(const [door,z]of [[doorA,-.82],[doorB,.82]]){const rail=box(.035,2.92,.035,-.025,0,0,brass,door);rail.position.set(0,0,0);box(.05,.35,.025,-.05,0,z<0?.72:-.72,brass,door);}let doorOpen=0;
 if(indoorOnly){const endWall=box(.18,5.4,24,-9.02,2.7,0,glass);endWall.name='Library sealed east wall';const uv=endWall.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*12);uv.needsUpdate=true;for(let z=-11.9;z<12;z+=2)box(.08,5.5,.1,-9.14,2.75,z,charcoal);box(.04,.16,24,-9.13,.08,0,brass);boxes.push({minX:-9.3,maxX:-8.9,minZ:-12,maxZ:12});}else{const entrySign=sign('DATACENTER','10 / CONTINUE YOUR EXPLORATION',-9.15,3.45,0,2.7);entrySign.rotation.y=-Math.PI/2;}
 // Recessed gallery illumination; soft contact decals supplement environment light.
 const galleryKey=new T.DirectionalLight(0xfff0df,1.5);galleryKey.position.set(-25,10,6);galleryKey.target.position.set(-25,0,0);galleryKey.castShadow=!hybrid;galleryKey.shadow.mapSize.set(2048,2048);Object.assign(galleryKey.shadow.camera,{left:-20,right:20,top:17,bottom:-17,near:.5,far:28});galleryKey.shadow.bias=-.0004;galleryKey.shadow.normalBias=.025;root.add(galleryKey,galleryKey.target);lights.push(galleryKey);
 // One broad, stationary source replaces four separate PBR light evaluations.
 const area=new T.RectAreaLight(0xffebd2,1.7,31,2.5);area.name='museum-fixed-room-fill';area.userData.baseIntensity=1.7;area.position.set(-26.25,4.9,-5.6);area.lookAt(-26.25,0,-7);if(!hybrid)root.add(area);lights.push(area);
 function plant(x,z,scale=1){for(let n=0;n<18;n++){const theta=n*2.399,shape=new T.Shape();shape.moveTo(0,0);shape.quadraticCurveTo(.18,.32,0,.8);shape.quadraticCurveTo(-.16,.36,0,0);const g=geo('leaf',()=>new T.ShapeGeometry(shape,8));const m=new T.Mesh(g,leafmat);m.material.side=T.DoubleSide;m.position.set(x+Math.sin(theta)*.1,.55,z+Math.cos(theta)*.1);m.rotation.set(.26+(n%4)*.12,theta,Math.sin(theta)*.22);m.scale.setScalar(scale*(.8+n%3*.13));root.add(m);}}
 for(const planter of MUSEUM_PLANTERS){const {x,z,width,depth,count}=planter;box(width,.53,depth,x,.275,z,charcoal,root,.06);box(width-.07,.025,depth-.07,x,.55,z,material('#38352a',0,.95));box(width+.025,.035,depth+.025,x,.53,z,brass);for(let n=0;n<count;n++)plant(x+(n-(count-1)/2)*(width/(count+1)),z,count>1?.8:1.15);shadow(x,z,width*1.12,depth*1.5);}
 // Recessed reception light and a ribbed front fascia. These elements share
 // the gallery's existing materials so no extra shadow lights are needed.
 for(const x of [-40.78,-37.42]){
  box(.038,.69,.036,x,.54,-6.225,brass);
  box(.014,.61,.04,x,.54,-6.21,warm);
 }
 for(let i=-14;i<=14;i++)box(.022,.66,.028,-39.1+i*.106,.53,-6.232,charcoal);
 box(3.92,.024,.052,-39.1,.897,-6.23,cool);
 box(4.22,.036,1.54,-39.1,.948,-7,brass);
 for(const x of [-41.62,-36.78]){
  box(.048,2.82,.07,x,1.41,-10.28,brass);
  box(.024,2.16,.08,x,1.24,-10.23,warm);
 }
 // Sculpted welcome desk and animated world/network display.
 box(4.2,.94,1.5,-39.1,.47,-7,wood,root,.22);box(4.05,.04,1.4,-39.1,.97,-7,black,root,.08);box(3.9,.035,.04,-39.1,.13,-6.25,warm);shadow(-39.1,-7,5,2.6);sign(hybrid?'DEVICE LIBRARY':'ULTIMATE TOPOLOGY STUDIO',hybrid?'ULTIMATE   /   NETWORK RESEARCH LAB':'DEVICE LIBRARY / DIAGNOSTICS',-39.2,2.8,-10.3,5.2);
 const globe=new T.Group();globe.position.set(-39.1,1.75,-7.1);root.add(globe);const globeMaterial=new T.MeshBasicMaterial({color:0x73b9d1,wireframe:true,transparent:true,opacity:.3});materials.set('globe',globeMaterial);const globeBall=new T.Mesh(geo('sphere',()=>new T.SphereGeometry(.68,24,16)),globeMaterial);globeBall.userData.museumAction='directory';globe.add(globeBall);pickables.push(globeBall);for(let i=0;i<8;i++){const arc=new T.Mesh(geo('globeRing'+i,()=>new T.TorusGeometry(.7,.003,4,64,Math.PI*1.6)),cool);arc.rotation.set(i*.3,i*.6,i*.4);globe.add(arc);}dynamic.push(globe);
 for(let n=0;n<25;n++)box(.025,.7,.025,-40.95+n*.155,.49,-6.24,brass);
 // Circular Library directory: satin podium, ring of cove light and touch map.
 cylinder(2.05,.12,-22,.07,0,charcoal);cylinder(1.98,.03,-22,.145,0,brass);ring(2.05,.018,-22,.17,0,cool);cylinder(1.05,.72,-22,.5,0,white);cylinder(1.1,.065,-22,.89,0,black);ring(1.05,.018,-22,.85,0,warm);const directory=sign('DEVICE LIBRARY','SEARCH / COMPARE / EXPLORE',-22,1.22,.35,1.3);directory.rotation.x=-Math.PI*.28;directory.userData.museumAction='directory';pickables.push(directory);const marker=sign('02 / DEVICE LIBRARY HALL','REAL EQUIPMENT · SHARED DATA',-22,3.9,-1.6,4.2);marker.userData.museumAction='directory';pickables.push(marker);
 const mapTex=canvasTexture(1024,1024,(c,w,h)=>{c.fillStyle='#122c39';c.fillRect(0,0,w,h);c.strokeStyle='#477c91';c.lineWidth=9;c.strokeRect(125,235,775,540);c.beginPath();c.moveTo(200,500);c.lineTo(855,500);c.stroke();for(const z of GALLERIES){const x=155+(z.x+43)*13.5,y=265+(z.z+12)*20;c.fillStyle=z.color;c.beginPath();c.arc(x,y,22,0,Math.PI*2);c.fill();c.fillStyle='#142d3a';c.textAlign='center';c.font='bold 24px Arial';c.fillText(z.number,x,y+9);}c.fillStyle='#dfedf3';c.font='bold 38px Arial';c.textAlign='center';c.fillText('EXPERIENCE CENTER',w/2,175);c.font='25px Arial';c.fillText('TOUCH TO EXPLORE',w/2,865);});const mapMat=new T.MeshBasicMaterial({map:mapTex});materials.set('directory-map',mapMat);const tableMap=new T.Mesh(geo('directorycircle',()=>new T.CircleGeometry(.97,64)),mapMat);tableMap.rotation.x=-Math.PI/2;tableMap.position.set(-22,.93,0);tableMap.userData.museumAction='directory';pickables.push(tableMap);root.add(tableMap);
 for(const r of [2.2,2.5])ring(r,.035,-22,4.8,0,charcoal,roof);ring(2.18,.012,-22,4.75,0,warm,roof);ring(2.5,.012,-22,4.75,0,cool,roof);
 // Lounge: softened seating and a full wall knowledge display.
 box(6.2,.42,1.3,-13.7,.27,7.85,material('#3d6465',.02,.95),root,.18);box(6.2,.7,.25,-13.7,.65,8.4,wood,root,.12);for(const x of [-16.55,-10.85])box(.25,.65,1.35,x,.45,7.85,white,root,.1);cylinder(.6,.45,-13.7,.25,5.95,white);ring(.6,.015,-13.7,.45,5.95,brass);const loungeScreen=sign('KNOWLEDGE LOUNGE','11 / DEVICE SPECS · DATASHEETS · COMPARE',-13.8,3.85,10.35,5.4,root,'#b09463',2048);loungeScreen.rotation.y=Math.PI;loungeScreen.userData.museumAction='lounge';pickables.push(loungeScreen);
 for(let n=0;n<5;n++){box(1.12,.12,1.06,-16.15+n*1.22,.54,7.85,material(n%2?'#587c78':'#466966',.01,.96),root,.06);box(.54,.36,.14,-16+n*1.2,.86,8.16,material(n%2?'#bc9b72':'#527b85',.01,.98),root,.07);}
 // Learning table: an illuminated, interactive network motif instead of decorative fake statistics.
 cylinder(1.55,.88,-22,.46,8,wood);cylinder(1.5,.03,-22,.92,8,black);ring(1.5,.015,-22,.94,8,cool);for(let n=0;n<7;n++){const a=n*Math.PI*2/7,x=-22+Math.sin(a)*.95,z=8+Math.cos(a)*.95;cylinder(.12,.035,x,.96,z,brass);const curve=new T.LineCurve3(new T.Vector3(-22,.975,8),new T.Vector3(x,.975,z));const tube=new T.Mesh(geo('link'+n,()=>new T.TubeGeometry(curve,1,.005,4,false)),cool);root.add(tube);}tourtable=sign('INTERACTIVE NETWORK','OPEN TOPOLOGY DESIGNER',-22,1.9,7,2.4);tourtable.rotation.y=Math.PI;tourtable.userData.museumAction='learning';pickables.push(tourtable);
 const accessoryScreen=sign('ACCESSORY DIRECTORY','ODF → FIBER · AC / DC → POWER',-31,2.2,10.9,4.5);accessoryScreen.rotation.y=Math.PI;accessoryScreen.userData.museumAction='tools';pickables.push(accessoryScreen);
 box(1.2,.85,.9,-31,.45,8,wood,root,.06);const toolsKiosk=sign('ACCESSORY DIRECTORY','SELECT A DEVICE / VISIT ITS ZONE',-31,1.2,7.53,1.05);toolsKiosk.rotation.set(.3,Math.PI,0);toolsKiosk.userData.museumAction='tools';pickables.push(toolsKiosk);
 // Document shelves use decorative binders, not invented equipment SKUs.
 for(const y of [.7,1.5,2.3,3.1])box(5.4,.06,.45,-13.8,y,10.7,wood);for(const x of [-16.5,-14.7,-12.9,-11.1])box(.045,2.5,.45,x,1.9,10.7,charcoal);for(let n=0;n<38;n++){const x=-16.25+(n%13)*.39,y=n<13?.98:n<26?1.78:2.58;box(.18+(n%3)*.03,.46,.27,x,y,10.65,n%3===0?brass:n%3===1?charcoal:white,root,.012);}for(const y of [.75,1.55,2.35])box(5.2,.015,.022,-13.8,y,10.45,warm);

 const exit=sign('12 / TOPOLOGY STUDIO','RETURN TO DESIGN',-10.3,1.7,10.65,1.8);exit.rotation.y=Math.PI;exit.userData.museumAction='topology';pickables.push(exit);
 // Open optics counter: two real stepped levels; no display-case glazing.
 const counter=new T.Group();counter.name='sfp-optics-showcase';counter.position.set(OPTIC_COUNTER.x,0,OPTIC_COUNTER.z);root.add(counter);
 box(6.5,.84,1.55,0,.49,0,charcoal,counter,.09);box(6.32,.08,1.42,0,.06,0,black,counter,.035);box(6.45,.035,1.52,0,.16,0,warm,counter,.01);box(6.52,.07,1.58,0,1.005,0,white,counter,.045);
 for(let n=0;n<7;n++){const x=-2.72+n*.84;for(let row=0;row<2;row++){
  const top=1.12+row*.36,thickness=.018,pitch=row?OPTIC_REAR_PITCH:0,z=.53-row*.48-OPTIC_COUNTER.z;
  // A wedge ends at the cap underside; never intersect the visible sloped top.
  const supportGeo=geo('optic-support-'+row,()=>{const g=new T.BoxGeometry(.78,1,.48*Math.cos(pitch)),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)>0?top-Math.tan(pitch)*p.getZ(i)-thickness/Math.cos(pitch):1.045);p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();return g;});
  const riser=new T.Mesh(supportGeo,charcoal);riser.position.set(x,0,z);riser.castShadow=riser.receiveShadow=true;riser.name='optics-shelf-riser';riser.userData.shelfRow=row;counter.add(riser);
  const shelf=new T.Group();shelf.position.set(x,top,z);shelf.rotation.x=pitch;shelf.name='optics-shelf-mount';shelf.userData.shelfRow=row;counter.add(shelf);
  const tray=box(.8,thickness,.5,0,-thickness/2,0,white,shelf,.01);tray.name='optics-shelf-top';tray.userData.shelfRow=row;
  box(.78,.008,.012,0,-.03,.252,warm,shelf,.002);if(row)box(.78,.016,.014,0,.006,.243,charcoal,shelf,.003);
 }}
 const branding=sign('SFP OPTICS','SMALL FORM FACTOR · BIGGER POSSIBILITIES',OPTIC_COUNTER.x,.40,.95,4.4,root,'#b09463',2048,{titleSize:42,subtitleSize:20,padding:12});branding.userData.museumAction='optics';pickables.push(branding);
 box(6.5,2.35,.1,OPTIC_COUNTER.x,2.67,-.68,charcoal,root,.035);box(6.5,.018,.02,OPTIC_COUNTER.x,1.41,-.615,warm,root,.002);
 const opticsHeading=sign('SFP / OPTICS SOLUTIONS','COMPARE CONNECTORS · FIBER · BANDWIDTH · REACH',OPTIC_COUNTER.x,3.54,-.615,5.7,root,'#b09463',2048,{titleSize:36,subtitleSize:22,padding:12});opticsHeading.userData.museumAction='optics';pickables.push(opticsHeading);
 const speeds=['1G','10G','40G','100G','400G','DIRECT ATTACH','ACTIVE OPTICAL'],connectors=['LC / RJ45','LC / RJ45','LC / MPO-12','LC / MPO-12','LC duplex · SMF','COPPER CABLE','FIBER CABLE'];
 for(let n=0;n<7;n++){const x=-33.52+n*.84;box(.78,1.35,.025,x,2.37,-.61,white,root,.014);const card=sign(OPTIC_FAMILIES[n],speeds[n],x,2.89,-.59,.73,root,'#b09463');card.userData.museumAction='optics:'+OPTIC_FAMILIES[n];pickables.push(card);const hint=sign(connectors[n],'คลิกดูรายละเอียด',x,1.99,-.59,.72);hint.userData.museumAction='optics:'+OPTIC_FAMILIES[n];pickables.push(hint);}
 for(const [col,title,subtitle]of [[2,'MPO-12 / LC','SR4 / LR4'],[5,'2 CAPTIVE ENDS','TWINAX COPPER'],[6,'2 CAPTIVE ENDS','OPTICAL FIBER']]){const card=sign(title,subtitle,-33.52+col*.84,2.40,-.588,.72);card.userData.museumAction='optics:'+OPTIC_FAMILIES[col];pickables.push(card);}
 // Slim interactive end kiosk opens the catalog filters instead of inventing equipment data.
 box(.48,.95,.52,-27.3,.48,.45,charcoal,root,.05);const kiosk=sign('EXPLORE OPTICS','FILTER / INSPECT',-27.3,1.23,.59,.62);kiosk.rotation.x=-.2;kiosk.userData.museumAction='optics';pickables.push(kiosk);
 // Pods, labels and truthful near-distance models. Placeholders are catalogue photos, not invented devices.
 const loader=new T.TextureLoader(loadingManager);

 for(const d of displays){const g=new T.Group();g.position.set(d.x,0,d.z);g.rotation.y=d.rotation;g.userData.dynamic=pagedZones.has(d.zone);root.add(g);d.group=g;g.visible=!d.page;d.motion=createExhibitMotion();
  if(!d.optical){box(d.width,.075,d.depth,0,.05,0,charcoal,g,.035);box(d.width*.91,d.podiumY-.12,d.depth*.88,0,(d.podiumY+.03)/2,0,charcoal,g,.05);box(d.width*.94,.035,d.depth*.91,0,.15,0,warm,g,.01);box(d.width+.035,.055,d.depth+.035,0,d.podiumY,0,white,g,.035);shadow(d.x,d.z,d.width*1.7,d.depth*1.7);}
  d.focusRing=ring(d.width*(d.optical?.23:.43),.008,0,d.podiumY+.038,0,cool,g);d.focusRing.visible=false;d.focusRing.name='exhibit-focus-ring';d.focusRing.userData.dynamic=true;if(d.optical){const pitch=d.shelfPitch||0;d.focusRing.rotation.x+=pitch;d.focusRing.position.set(0,d.podiumY+Math.cos(pitch)*.038,Math.sin(pitch)*.038);}
  const label=d.optical?sign(d.model.sku,d.model.speedGbps+'G · '+d.model.connector+'\n'+d.model.reachLabel+' · '+d.model.media,0,d.labelY,d.labelZ-d.z,d.width*.91,g,'#b09463',1024,{titleSize:64,subtitleSize:44,padding:16}):sign(d.model.name,d.model.brand+' / '+d.model.u+'U · CLICK TO INSPECT',0,d.podiumY-.22,d.depth/2+.018,d.width*.91,g);if(d.optical&&d.shelfPitch)label.position.y=Math.min(label.position.y,d.podiumY-Math.sin(d.shelfPitch)*.25-.04-label.geometry.parameters.height/2);d.label=label;label.userData.museumDeviceId=d.id;label.userData.museumPage=d.page;label.userData.museumZone=pageZone(d);pickables.push(label);


  const img=d.model.images?.front;if(!hybrid&&img&&!d.page){const imageKey=img.src+JSON.stringify(img.frame||[]);let tex=placeholderImages.get(imageKey);if(!tex){tex=loader.load(img.src,loaded=>{packDeviceTexture(loaded,img);invalidate()});tex.colorSpace=T.SRGBColorSpace;if(img.frame){const [x,y,w,h]=img.frame;tex.repeat.set(w/img.width,h/img.height);tex.offset.set(x/img.width,1-(y+h)/img.height);}textures.push(tex);placeholderImages.set(imageKey,tex);}const mat=new T.MeshBasicMaterial({map:tex,transparent:true});materials.set('preview'+d.id,mat);const preview=new T.Mesh(geo('preview'+d.id,()=>new T.PlaneGeometry(Math.min(.62,d.width*.8),Math.min(.55,Math.max(.045,(d.model.u||1)*.04445)))),mat);preview.position.set(0,d.podiumY+.06+(d.model.u||1)*.022,.2);g.add(preview);d.preview=preview;}

  const hit=new T.Mesh(geo('hit'+d.width+d.podiumY+d.optical,()=>new T.BoxGeometry(d.width,d.optical?.32:d.podiumY+.65,d.depth)),new T.MeshBasicMaterial({visible:false}));materials.set('hit'+d.id,hit.material);hit.position.y=d.optical?d.podiumY+Math.cos(d.shelfPitch||0)*.14:(d.podiumY+.65)/2;if(d.optical){hit.rotation.x=d.shelfPitch||0;hit.position.z=Math.sin(d.shelfPitch||0)*.14;}d.hit=hit;hit.userData.museumDeviceId=d.id;hit.userData.museumPage=d.page;hit.userData.museumZone=pageZone(d);g.add(hit);pickables.push(hit);
 }
 // Device geometry is rigid: update world matrices only when its presentation
 // pose changes, then reuse them for drawing/picking while it is stationary.
 function cacheAssetWorld(group){group.traverse(o=>o.matrixWorldAutoUpdate=true);group.updateWorldMatrix(true,true);group.traverse(o=>o.matrixWorldAutoUpdate=false);}
 function loadModel(d){if(assets.has(d.id)||disposed)return;const resource=createDeviceModel(d.optical?d.model:rackDisplayModel(d.model),{detail:!hybrid&&quality!=='low'&&quality!=='performance',preserveFaceColors:false,invalidate,textureCache:placeholderImages,loadingManager});resource.group.userData.detailed=!hybrid&&quality!=='low'&&quality!=='performance';resource.group.userData.museumModel=true;if(resource.group.userData.detailed&&resource.refine)refinementQueue.push(resource);assets.set(d.id,resource);const pitch=d.shelfPitch||0,offset=(d.optical?.004:.035)+resource.dimensions.height*(d.exhibitScale||1)/2;resource.group.position.set(0,d.podiumY+Math.cos(pitch)*offset,Math.sin(pitch)*offset);if(d.optical){resource.group.scale.setScalar(d.exhibitScale||3.1);resource.group.rotation.x=pitch;}else resource.group.rotation.y=rackRotation(d.model);resource.group.traverse(m=>{if(m.isMesh){m.userData.museumPage=d.page;m.userData.museumZone=pageZone(d);}});d.restY=resource.group.position.y;d.restZ=resource.group.position.z;d.restTurn=resource.group.rotation.y;resource.group.position.y+=Math.cos(pitch)*d.motion.lift;resource.group.position.z+=Math.sin(pitch)*d.motion.lift;resource.group.rotation.y+=d.motion.turn;resource.group.traverse(o=>{o.updateMatrix();o.matrixAutoUpdate=false;});d.group.add(resource.group);cacheAssetWorld(resource.group);if(hall){d.awake=d.motion.lift!==0||d.motion.turn!==0;stock(d,resource.group);}if(d.preview)d.preview.visible=false;resource.group.traverse(m=>{if(m.isMesh){m.userData.museumDeviceId=d.id;pickables.push(m);}});}
 function syncHallModels(){if(!hybrid)return;for(const [id,asset] of assets){const d=displayMap.get(id);if(d.page===(activePages[pageZone(d)]||0))continue;const removed=new Set();asset.group.traverse(o=>removed.add(o));for(let i=pickables.length-1;i>=0;i--)if(removed.has(pickables[i]))pickables.splice(i,1);asset.group.removeFromParent();hall?.drop('exhibit:'+id);asset.dispose();assets.delete(id);}for(const d of displays)if(d.page===(activePages[pageZone(d)]||0))loadModel(d);}
 function lighting(mode='gallery',strength=1){lightMode=['gallery','studio','soft'].includes(mode)?mode:'gallery';lightStrength=T.MathUtils.clamp(Number(strength)||1,.25,1.5);galleryKey.intensity=1.5*lightStrength*(lightMode==='studio'?.95:lightMode==='soft'?.7:1);lights.forEach((l,i)=>{if(i)l.intensity=(l.userData.baseIntensity||2.4)*lightStrength*(lightMode==='studio'?.9:lightMode==='soft'?.65:1);});invalidate();}
 // The laboratory shares the hall's instance field: architecture by 8 m bay,
 // each podium with its page, and every resting device until it is picked up.
 const hall=hybrid?instanceField(root,'Library instances'):null,bays=new Map(),bayFrustum=new T.Frustum(),bayView=new T.Matrix4(),hallView={eye:new T.Vector3()};
 function bay(matrix){
  const e=matrix.elements;if(Math.hypot(e[0],e[1],e[2])>8||Math.hypot(e[8],e[9],e[10])>8)return '';
  return Math.floor(e[12]/8)+','+Math.floor(e[14]/8);
 }
 function bayTest(kind){
  if(!kind)return null;
  if(!bays.has(kind)){const [x,z]=kind.split(',').map(Number);bays.set(kind,{sphere:new T.Sphere(new T.Vector3((x+.5)*8,2.7,(z+.5)*8),10.5),seen:true});}
  const cell=bays.get(kind);return ()=>cell.seen;
 }
 // Devices keep their own meshes for picking and for the hover animation. At
 // rest the field draws them; lifted, they draw themselves.
 const ahead=new T.Vector3();
 function stock(d,part){
  const reach=new T.Sphere(new T.Vector3(d.x,d.podiumY+.2,d.z),1.1);
  hall.absorb(part,{id:'exhibit:'+d.id,cast:mesh=>mesh.castShadow&&!mesh.name.startsWith('physical-face-'),
   classify(matrix,mesh){
    if(!mesh.name.startsWith('physical-face-'))return 'D';
    ahead.setFromMatrixColumn(matrix,2);return Math.abs(ahead.x)>Math.abs(ahead.z)?(ahead.x>0?'+x':'-x'):ahead.z>0?'+z':'-z';
   },
   test:kind=>view=>!d.awake&&(view.all||bayFrustum.intersectsSphere(reach))&&(kind==='D'||(kind[1]==='x'?view.eye.x-d.x:view.eye.z-d.z)*(kind[0]==='+'?1:-1)>-.35),
   keep(mesh){mesh.userData.stocked=true;return true;}});
  part.traverse(o=>{if(o.userData.stocked)o.visible=!!d.awake;});
 }
 function rest(d,asset){
  const moving=d.motion.lift!==0||d.motion.turn!==0;if(d.awake===moving)return;
  d.awake=moving;asset.group.traverse(o=>{if(o.isMesh&&o.userData.stocked)o.visible=moving;});
 }
 function survey(camera,everything=false){
  if(!hall)return false;
  bayFrustum.setFromProjectionMatrix(bayView.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  for(const cell of bays.values())cell.seen=everything||bayFrustum.intersectsSphere(cell.sphere);
  // A label read from behind shows nothing. Skip the draw, keep the pick target.
  for(const d of displays)d.label.visible=everything||(camera.position.x-d.x)*Math.sin(d.rotation)+(camera.position.z-d.z)*Math.cos(d.rotation)>-.2;
  hallView.all=everything;hallView.eye.copy(camera.position);return hall.update(hallView);
 }
 if(hall){
  const loose=o=>dynamic.includes(o)||o===doorA||o===doorB||o===hall.root||contacts.includes(o)||!!o.userData.museumAction||!!o.userData.museumDeviceId||o.name.startsWith('floor-area');
  hall.absorb(roof,{id:'roof',classify:bay,test:bayTest,cast:()=>false,skip:loose});
  // The lamps hang inside the room, so the outer walls and roof cast nothing.
  const spot=new T.Vector3(),stands=m=>{m.getWorldPosition(spot);return m.castShadow&&spot.y<4.4&&Math.abs(spot.z)<11.5&&spot.x>-42.4&&spot.x<-9.6;};
  hall.absorb(root,{id:'room',classify:bay,test:bayTest,cast:stands,skip:o=>o===roof||loose(o)});
  for(const d of displays)if(d.group.userData.dynamic)hall.absorb(d.group,{id:'podium:'+d.id,classify:bay,test:bayTest,cast:stands,skip:loose});
 }
 // Panes and contact shadows are see-through, and each set shares one finish.
 function sheet(list,name){
  if(list.length<2)return list[0];
  const batch=new T.InstancedMesh(geo(name,()=>list[0].geometry.type==='PlaneGeometry'?new T.PlaneGeometry():new T.BoxGeometry()),list[0].material,list.length),pose=new T.Matrix4(),size=new T.Vector3();
  root.updateMatrixWorld(true);
  list.forEach((m,i)=>{const p=m.geometry.parameters;batch.setMatrixAt(i,pose.copy(m.matrixWorld).scale(size.set(p.width,p.height,p.depth||1)));m.removeFromParent();});
  batch.name=name;batch.receiveShadow=list[0].receiveShadow;batch.raycast=()=>{};root.add(batch);return batch;
 }
 if(hybrid){
  const panes=root.children.filter(o=>o.material===glass&&o!==westWall&&o.name!=='Library sealed east wall');
  sheet(panes,'Library glazing');contacts.splice(0,contacts.length,sheet(contacts,'Library contact shadows'));
 }
 // Static architecture instancing, excluding labelled/dynamic exhibition groups.
 root.updateMatrixWorld(true);const batches=new Map();root.traverse(m=>{if(!m.isMesh||m.userData.museumAction||m.userData.museumDeviceId||contacts.includes(m)||m.material.transparent)return;let p=m;while(p){if(p.userData.dynamic||dynamic.includes(p)||p===roof||p===doorA||p===doorB)return;p=p.parent;}const key=m.geometry.uuid+m.material.uuid;const row=batches.get(key)||[];row.push(m);batches.set(key,row);});for(const rows of batches.values()){if(rows.length<4)continue;const batch=new T.InstancedMesh(rows[0].geometry,rows[0].material,rows.length);for(let i=0;i<rows.length;i++){batch.setMatrixAt(i,rows[i].matrixWorld);rows[i].removeFromParent();}batch.receiveShadow=batch.castShadow=true;batch.computeBoundingSphere();root.add(batch);}
 const isStatic=o=>{for(let p=o;p&&p!==root;p=p.parent)if(p.userData.dynamic||dynamic.includes(p)||p===roof||p===doorA||p===doorB)return false;return true;};
 const staticBatchStats=batchStaticMeshes(root,{isStatic,ownGeometry:g=>geometries.set(g.uuid,g)});
 root.updateMatrixWorld(true);root.traverse(o=>{if(isStatic(o)){o.matrixAutoUpdate=false;o.matrixWorldAutoUpdate=false;}});
 syncHallModels();
 let garden=null,year=2026,gardenPromise,roofUp=false,nextGarden=0;
 function shelter(){
  const green=year===2126&&!!garden,was=[roof.visible,garden?.canopy.visible];
  roof.visible=!green;if(garden)garden.canopy.visible=true;
  return ()=>{roof.visible=was[0];if(garden)garden.canopy.visible=was[1]};
 }
 function setYear(next){
  year=next;
  const green=year===2126&&!!garden;
  roof.visible=roofUp&&!green;floor.visible=!green;westWall.visible=!green;westWing.visible=green;
  if(garden){garden.root.visible=green;garden.canopy.visible=roofUp;garden.growth.visible=green}
  invalidate();
 }
 function prepare(){
  if(!hybrid||!station)return Promise.resolve();
  return gardenPromise??=futureCity(mobile,{station,planters:MUSEUM_PLANTERS,floor}).then(result=>{
   if(disposed){result.dispose();return}
   garden=result;root.add(result.root);result.root.updateMatrixWorld(true);setYear(year);
  }).catch(e=>{gardenPromise=null;throw e});
 }
 if(hybrid&&station)prepare().catch(e=>console.warn('Library garden',e));
 let aimRevision=0,aimCache=null,aimCasts=0;
 let lastLoad=-Infinity,lastRefine=-Infinity;const forwardVector=new T.Vector3();
 function update(camera,t,motion=true,walking=false,aimPoint=null,aimView=camera,hovering=!!aimPoint){if(disposed)return;updateCount++;roofUp=walking;roof.visible=walking&&(!garden||year===2026);
  const animateGarden=garden&&year===2126&&walking&&motion;
  if(garden)garden.canopy.visible=walking;
  if(animateGarden)garden.update(t);
  const dt=lastTime===null?0:Math.max(0,Math.min(.05,(t-lastTime)/1000));lastTime=t;elapsed=t;const near=Math.hypot(camera.position.x+9,camera.position.z)<3.5,target=!indoorOnly&&near?1:0;const previousDoor=doorOpen,previousFocus=focusedId;let changed=false;doorOpen=T.MathUtils.damp(doorOpen,target,8,dt);doorA.position.z=-.82-doorOpen*1.6;doorB.position.z=.82+doorOpen*1.6;
  const forward=camera.getWorldDirection(forwardVector),facing=d=>((d.x-camera.position.x)*forward.x+(d.z-camera.position.z)*forward.z)>-.05;const inside=buildingAt(camera.position.x,camera.position.z)==='museum',candidate=walking&&inside?nearest(camera.position,2.5,forward):null,current=displayMap.get(focusedId);const currentDistance=current?Math.hypot(current.x-camera.position.x,current.z-camera.position.z):Infinity;const pointedCandidate=aimPoint&&(!walking||inside)?aim(aimView,aimPoint,walking?3+aimView.position.distanceTo(camera.position):Infinity):null;const pointed=pointedCandidate&&(!walking||Math.hypot(pointedCandidate.x-camera.position.x,pointedCandidate.z-camera.position.z)<=3)?pointedCandidate:null;const chosen=pointed||(walking&&inside&&current&&current.page===(activePages[pageZone(current)]||0)&&facing(current)&&currentDistance<2.9&&(!candidate||Math.hypot(candidate.x-camera.position.x,candidate.z-camera.position.z)>currentDistance-.4)?current:candidate);focusedId=chosen?.id||'';if(chosen)loadModel(chosen);
  const globeMoving=!hybrid&&motion&&camera.position.distanceToSquared(globe.position)<225;if(globeMoving)globe.rotation.y=t*.0001;
  // Slow housekeeping is separate from native-refresh transforms; at most one model/task per slice.
  if(!hybrid&&t-lastLoad>180){lastLoad=t;const threshold=quality==='low'?6:quality==='performance'?9:quality==='ultra'?25:quality==='high'?19:13;let next=null,best=threshold*threshold;for(const d of displays){if(d.page!==(activePages[pageZone(d)]||0)||assets.has(d.id))continue;const dist=(d.x-camera.position.x)**2+(d.z-camera.position.z)**2;if(dist<best){next=d;best=dist;}}if(next){loadModel(next);changed=true;}}
  if(!hybrid&&t-lastRefine>180&&refinementQueue.length){lastRefine=t;const resource=refinementQueue.shift();if(resource.group.parent&&resource.refine()!==true)refinementQueue.push(resource);}
  for(const d of displays){d.group.visible=d.page===(activePages[pageZone(d)]||0);const distance=Math.hypot(d.x-camera.position.x,d.z-camera.position.z);if(d.preview&&!assets.has(d.id))d.preview.visible=true;const asset=assets.get(d.id);const oldLift=d.motion.lift,oldTurn=d.motion.turn;advanceExhibitMotion(d.motion,hybrid?hovering&&d.id===pointed?.id:walking&&d.id===focusedId,dt,motion);if(d.motion.lift!==oldLift||d.motion.turn!==oldTurn)changed=true;d.focusRing.visible=d.id===focusedId&&d.model.geometry?.kind!=='cable';if(asset&&(d.motion.lift!==oldLift||d.motion.turn!==oldTurn)){asset.group.position.y=d.restY+Math.cos(d.shelfPitch||0)*d.motion.lift;asset.group.position.z=d.restZ+Math.sin(d.shelfPitch||0)*d.motion.lift;asset.group.rotation.y=d.restTurn+d.motion.turn;asset.group.updateMatrix();cacheAssetWorld(asset.group);if(hall)rest(d,asset);}if(hybrid&&asset&&!d.optical){
    const close=walking&&d.group.visible&&(d.id===focusedId||distance<((mobile||quality==='performance'||quality==='low')?1.92:2.85));
    if(asset.close!==close){
     asset.close=close;asset.setClose(close);
     if(close){
      cacheAssetWorld(asset.group);
      const hardware=asset.group.getObjectByName('visual-hardware');
      if(hardware&&!asset.stocked){asset.stocked=true;stock(d,hardware);}
     }
     changed=true;
    }
   }
   if(asset)asset.group.visible=distance<(quality==='low'?12:quality==='performance'?20:35);}
  return gardenDoor.update(camera,t)||animateGarden||changed||previousFocus!==focusedId||Math.abs(previousDoor-doorOpen)>.0001||globeMoving;

 }
 function qualityPreset(value){quality=value;galleryKey.castShadow=!hybrid&&(value==='high'||value==='ultra');galleryKey.shadow.mapSize.set(value==='ultra'?4096:2048,value==='ultra'?4096:2048);lights.forEach((light,i)=>{if(i)light.visible=!hybrid&&value!=='low'&&value!=='performance'});glass.opacity=hybrid?.155:value==='low'?.1:.17;contacts.forEach(m=>m.visible=value!=='low');const detailed=!hybrid&&value!=='low'&&value!=='performance';for(const [id,asset]of assets){if(asset.group.userData.detailed===detailed)continue;asset.group.removeFromParent();const removed=new Set();asset.group.traverse(o=>removed.add(o));for(let i=pickables.length-1;i>=0;i--)if(removed.has(pickables[i]))pickables.splice(i,1);hall?.drop('exhibit:'+id);asset.dispose();assets.delete(id);const d=displayMap.get(id);if(d?.preview)d.preview.visible=true;}for(let i=refinementQueue.length-1;i>=0;i--)if(!refinementQueue[i].group.parent)refinementQueue.splice(i,1);}
 // Ray targets are lightweight, fixed exhibit envelopes. Coil gaps are targetable,
 // and lifting a specimen never makes its hover target move away from the pointer.
 const aimRay=new T.Raycaster();
 function aim(camera,point,max=3){
  camera.updateMatrixWorld(true);const world=camera.matrixWorld.elements,projection=camera.projectionMatrix.elements;
  if(aimCache&&aimCache.revision===aimRevision&&aimCache.max===max&&aimCache.x===point.x&&aimCache.y===point.y&&world.every((v,i)=>v===aimCache.world[i])&&projection.every((v,i)=>v===aimCache.projection[i]))return aimCache.hit;
  aimRay.setFromCamera(point,camera);aimRay.far=max;const targets=[];
  for(const d of displays){if(d.page!==(activePages[pageZone(d)]||0)||(d.x-camera.position.x)**2+(d.z-camera.position.z)**2>(max+1)**2)continue;d.hit.updateWorldMatrix(true,false);targets.push(d.hit);}
  aimCasts++;const hit=aimRay.intersectObjects(targets,false)[0],result=hit?displayMap.get(hit.object.userData.museumDeviceId):null;
  aimCache={world:Array.from(world),projection:Array.from(projection),x:point.x,y:point.y,max,revision:aimRevision,hit:result};return result;
 }
 function nearest(position,max=2.5,forward=null){let best=max*max,result;for(const d of displays){if(d.page!==(activePages[pageZone(d)]||0)||forward&&((d.x-position.x)*forward.x+(d.z-position.z)*forward.z<=-.05))continue;const distance=(d.x-position.x)**2+(d.z-position.z)**2;if(distance<best){best=distance;result=d;}}return result;}

 return {root,roof,survey,shelter,shadowPass:active=>hall?.shadowPass(active),setYear,prepare,splash:ray=>garden?.splash(ray),step:(x,z)=>garden?.step(x,z),lighting,lightingState:()=>({mode:lightMode,strength:lightStrength,focusedId}),get pickables(){return pickables.filter(m=>m.userData.museumPage===undefined||m.userData.museumPage===(activePages[m.userData.museumZone]||0))},page:(zone,page)=>{aimRevision++;const key=zone==='fiber'?'optics':zone;activePages[key]=Math.max(0,Math.trunc(page));for(const d of displays.filter(d=>pageZone(d)===key))d.group.visible=d.page===activePages[key];syncHallModels();invalidate();},activate:id=>{aimRevision++;const d=displays.find(d=>d.id===id);if(d){activePages[pageZone(d)]=d.page;for(const row of displays.filter(r=>pageZone(r)===pageZone(d)))row.group.visible=row.page===d.page;syncHallModels();}},obstacles:boxes,displays,quality:qualityPreset,update,aim,nearest,find:id=>displayMap.get(id),pose:id=>{const d=displays.find(d=>d.id===id);return d?safeExhibitPose(d):null},loadModel,stats:()=>({presentation:'models',year,garden:garden?.root.visible||false,fish:garden?.pond.fish||0,detail:[...assets.values()].filter(a=>a.close).length,imageExhibits:0,catalogItems:models.length+optics.length,exhibits:displays.length,loaded:assets.size,refinementPending:refinementQueue.length,updates:updateCount,aimCasts,staticBatches:staticBatchStats,drawCallsEstimate:batches.size+staticBatchStats.after}),dispose(){if(disposed)return;disposed=true;garden?.dispose();hall?.dispose();root.removeFromParent();assets.forEach(r=>r.dispose());for(const l of lights)l.shadow?.dispose();geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());placeholderImages.forEach(t=>t.dispose());}};
}
