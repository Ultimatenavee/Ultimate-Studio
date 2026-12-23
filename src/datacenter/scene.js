import {createRenderer} from './renderer-init.js';
import {rackSpace,faceZ} from './rack-space.js';
import {patchLoom} from './patch-loom.js';
import {stationPool} from './future-city.js';
import {banks} from './tokyo-life.js';
import {createEpoch} from './epoch.js';
import {closePanelGeometry} from './device-model.js';

import {finishRoom} from './hall-finishes.js';
import {cabinetFinish} from './cabinet-finish.js';
import {instanceField,shelterOf,sizeClass,SIZE_CLASSES} from './instance-field.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {smallTouchDevice} from './device-class.js';
import {frameBounds} from './ayothaya-camera.js';
import {CAMPUS_DESTINATIONS} from './campus-map.js';
import {TEMPLE_VISIT,inTemple,nearPrayer,twoDigitBlessing} from './temple-visit.js';
import {buildCampusExterior} from './campus-exterior.js';
import {createJump} from './jump.js';
import {pixelRatioBudget,adaptRenderBudget,displayPace} from './render-budget.js';
import {DRONE_SHOTS as CAMPUS_SHOTS,HALL_SHOTS,dronePose as computeDronePose} from './drone-tour.js';
import {campusOverviewPose,panOverview} from './overview-camera.js';
import {packDeviceTexture} from './texture-assets.js';
import {MUSEUM,GALLERIES} from './museum-layout.js';
import {planWalkPath,standNear} from './museum-navigation.js';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {createRoomLight} from './room-light.js';
import {createFinish} from './finish-pass.js';
import {racks,devices,room} from './data.js';
import {createDeviceModel} from './device-model.js';
import {rackRotation,rackDisplayModel} from './device-orientation.js';
import {obstacles,walkStep,movement,sprintMultiplier,nearestWalkPoint,canStand} from './navigation.js';
import {campusBounds,campusObstacles,groundHeight,outdoorCeiling} from './campus-navigation.js';
import {buildingAt,CAMPUS_EXITS} from './campus-layout.js';
import {createCampusDoor} from './campus-door.js';
export async function createScene(host,opts){
 const DRONE_SHOTS=opts.indoorOnly?HALL_SHOTS:CAMPUS_SHOTS;
 const dronePose=(index,aspect,progress)=>computeDronePose(index,aspect,progress,DRONE_SHOTS);
 let disposed=false,dirty=true;
 let active=!opts.indoorOnly,interiorArea="datacenter",datacenterRoot=null;
 const eyeHeight=opts.eyeHeight||room.eyeHeight;

 const interactionNear=h=>!isWalking||(h.point?h.point.distanceTo(camera.position):h.distance)<=3;
 let prayer=null,templeHint=false,sculptureStatus='';let drone=null;const jumpState=createJump();
 let assetsLoaded=0,assetsTotal=0,assetFailures=0,assetWaiters=[];
 const loadingManager=new T.LoadingManager();
 const assetProgress=()=>{if(!disposed)opts.onAssets?.({loaded:assetsLoaded,total:assetsTotal,failed:assetFailures});};
 loadingManager.onStart=(_url,loaded,total)=>{assetsLoaded=loaded;assetsTotal=total;assetProgress()};
 loadingManager.onProgress=(_url,loaded,total)=>{assetsLoaded=loaded;assetsTotal=total;assetProgress()};
 loadingManager.onError=()=>{assetFailures++;assetProgress()};
 loadingManager.onLoad=()=>{for(const done of assetWaiters.splice(0))done();fieldRevision=-1;dirty=true;};
 function assetsReady(maxWait=0){
  if(assetsLoaded>=assetsTotal)return Promise.resolve();
  return new Promise(resolve=>{
   let timer;
   const done=()=>{
    if(timer!==undefined)clearTimeout(timer);
    const idx=assetWaiters.indexOf(done);
    if(idx>=0)assetWaiters.splice(idx,1);
    resolve();
   };
   assetWaiters.push(done);
   if(maxWait>0)timer=setTimeout(done,maxWait);
  });
 }

 let areaOverview=null,campusOverviewMode=false,museumFullOverview=false,museum=null,museumPromise=null,navBounds=campusBounds(),navSpeed=1,adaptiveQuality='resolution',pace=displayPace(),pacing={},settled=0,perfTicks=0,frameAverage=16,perfStart=0,perfFrames=0,slowWindows=0,velocity={x:0,z:0},tour=null,zoneId='datacenter',transition=null,nearbyId='',lastMuseumTick=0;
 const mobile=smallTouchDevice();
 const {renderer,reduced}=createRenderer(options=>new T.WebGLRenderer(options),{antialias:mobile||!opts.indoorOnly,powerPreference:'high-performance'});
 // A phone draws straight to the screen: its tiles already smooth the edges.
 const finish=!mobile&&!reduced&&opts.indoorOnly&&typeof renderer.setRenderTarget==='function'?createFinish(renderer):null;
 if(reduced)opts.onReducedGraphics?.();
 renderer.setPixelRatio(Math.min(devicePixelRatio,reduced?1:mobile?1.25:1.6));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;
 renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.shadowMap.type=T.PCFShadowMap;host.append(renderer.domElement);
 const scene=new T.Scene();scene.background=new T.Color('#24303c');scene.fog=new T.Fog('#344353',27,65);
 const environment=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer),lightSize=mobile?128:256,envTarget=pmrem.fromScene(environment,.04,.1,100,{size:lightSize});scene.environment=envTarget.texture;scene.environmentIntensity=.55;environment.dispose();pmrem.dispose();
 // The studio above only lights each room for its own photograph.
 const roomLight=createRoomLight({renderer,scene,studio:envTarget.texture,size:lightSize,prepare(name,lens){
  const lab=name.startsWith('datacenter'),shown=[[roof,true],[frontWall,true],[selection,false],[ghost,false]].filter(([o])=>lab||o!==roof&&o!==frontWall).map(([o,on])=>{const was=o.visible;o.visible=on;return [o,was]});
  // Look straight up, away from every cabinet, so nothing is built early.
  if(lab)surveyRacks(lens,true);
  const closeCeiling=lab?epoch?.shelter():museum?.shelter?.();
  if(!lab)museum?.survey?.(lens,true);
  return ()=>{closeCeiling?.();for(const [o,was] of shown)o.visible=was;};
 }});
 const camera=new T.PerspectiveCamera(46,1,.05,180);camera.rotation.order='YXZ';camera.position.set(13.5,11.5,17.5);
 const orbit=new OrbitControls(camera,renderer.domElement);orbit.target.set(0,1,0);orbit.minDistance=.7;orbit.maxDistance=100;orbit.maxPolarAngle=Math.PI*.49;orbit.enableDamping=false;
 const hemisphere=new T.HemisphereLight(0xf4f6f9,0x303b48,1.2);scene.add(hemisphere);let galleryAmbient=1;
 const keyLight=new T.DirectionalLight(0xfff8ed,2.4);keyLight.position.set(2,12,5);keyLight.castShadow=true;keyLight.shadow.mapSize.setScalar(mobile?2048:4096);keyLight.shadow.radius=mobile?2:3;keyLight.shadow.bias=-.0004;keyLight.shadow.normalBias=.012;scene.add(keyLight);
 // The map is drawn only when something in the hall changes, so it can afford
 // more texels than a map that is redrawn every frame. Fit it to each year:
 // the closed hall in 2026, the hall and its flooded bank in 2126.
 const lightCorner=new T.Vector3(),lightFrame=new T.Matrix4();
 function frameShadow(){
  const future=epoch?.year()===2126,[x0,x1,y0,y1,z0,z1]=interiorArea==='museum'?(future?[-48,-8.8,-.7,5.5,-13,13]:[-43.1,-8.9,-.1,5.5,-12.1,12.1]):future?[-11,15,-.7,4.3,-12,12]:[-9.1,9.1,-.1,4.2,-10.1,10.1];
  const aim=keyLight.position.clone().normalize(),box=new T.Box3();
  keyLight.position.copy(aim).multiplyScalar(38);
  lightFrame.lookAt(keyLight.position,keyLight.target.position,keyLight.up).setPosition(keyLight.position).invert();
  for(const x of [x0,x1])for(const y of [y0,y1])for(const z of [z0,z1])box.expandByPoint(lightCorner.set(x,y,z).applyMatrix4(lightFrame));
  Object.assign(keyLight.shadow.camera,{left:box.min.x,right:box.max.x,bottom:box.min.y,top:box.max.y,near:Math.max(.5,-box.max.z-.5),far:-box.min.z+.5});
  keyLight.shadow.camera.updateProjectionMatrix();keyLight.updateMatrixWorld();
 }
 // Every pass goes through here, including both captures of the time crossing.
 scene.onBeforeRender=()=>{
  const refresh=renderer.shadowMap.enabled&&renderer.shadowMap.needsUpdate;
  if(refresh)frameShadow();
  field.shadowPass(refresh);museum?.shadowPass?.(refresh);
  roomLight.enter();
 };
 scene.onAfterRender=()=>roomLight.leave();
 const fill=new T.DirectionalLight(0xdbe7f3,1.1);fill.position.set(-8,6,-6);scene.add(fill);
 const deviceResources=[],rackContents=[],rackSignatures=[],uLabels=[];let quality='balanced',resolutionScale=1,modalBlocked=false,layoutPose=null,overviewMode=true,autoOverview=false;
 let boundsCache=host.getBoundingClientRect(),labelRack=-2,powerVisible=null;
 const rackVisualKey=items=>JSON.stringify(items.map(i=>[i.id,i.model,i.kind,i.u,i.size,i.color,i.boards,i.cards,i.slotMode,i.x4]));
 const rackStructure=()=>JSON.stringify(racks.map(r=>[r.id,r.x,r.z,r.rotation,r.units,r.items.find(i=>i.kind==='odf'&&!i.model)?.u]));const initialStructure=rackStructure();
 const mats={},geos={},textures=[],textureCache=new Map(),labelMats=new Map();
 const mat=(c,metal=.45,rough=.45)=>mats[c+metal+rough]??=new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
 function box(w,h,d,x,y,z,c,parent=scene,detail=false){const key=[w,h,d].join();const mesh=new T.Mesh(geos[key]??=new T.BoxGeometry(w,h,d),typeof c==='string'?mat(c):c);mesh.position.set(x,y,z);mesh.castShadow=!detail&&!mesh.material.transparent;mesh.receiveShadow=true;parent.add(mesh);return mesh}
 function canvasTexture(key,w,h,draw){if(textureCache.has(key))return textureCache.get(key);const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;draw(canvas.getContext('2d'),w,h);const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;textures.push(tex);textureCache.set(key,tex);return tex}
 function textTexture(text,w=512,h=96,bg='#e2e5e4',fg='#17252a'){return canvasTexture('txt'+text+bg,w,h,c=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.font='600 '+Math.floor(h*.44)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,w/2,h/2,w-22)})}
 function label(text,x,y,z,w,parent=scene,bg,fg){const tex=textTexture(text,512,96,bg,fg);if(!labelMats.has(tex.uuid))labelMats.set(tex.uuid,new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));const m=new T.Mesh(geos['plane'+w]??=new T.PlaneGeometry(w,w*96/512),labelMats.get(tex.uuid));m.name='label:'+text;m.position.set(x,y,z);parent.add(m);return m}
 const cabinetKit=cabinetFinish({box,mat,mats,geos,canvasTexture,textures});
 const grilleMat=cabinetKit.grille;
 const roof=new T.Group(),frontWall=new T.Group();scene.add(roof,frontWall);roof.visible=frontWall.visible=false;
 let epoch;
 const station=stationPool(mobile,()=>mobile||quality==='low'||quality==='performance'||(navigator.maxTouchPoints>1&&quality==='balanced'));
 const {westWall,wall,sparkle,...envelope}=finishRoom({scene,room,racks,roof,frontWall,stationExit:opts.stationExit,mat,mats,geos,box,canvasTexture,loadingManager,invalidate:()=>{dirty=true},mobile,cabinetKit,textures});
 for(const z of [-7,0,7]){const t=label('SERVICE AISLE',-4.9,.012,z,1.8,scene,'#b8bcb8','#525d5b');t.rotation.x=-Math.PI/2}
 label('ULTIMATE / AI INFRASTRUCTURE LAB',0,3.25,-9.65,4.5,scene,'#394444','#e1e8e8');label('NETWORK · COMPUTE · CONNECTIVITY',0,2.48,-9.65,2.7,scene,'#283b48','#aec5ce');
 let closeRack=null;
 const pickables=[],rackGroups=[],field=instanceField(scene),fiber=new T.Group(),power=new T.Group(),pduGroups=[];scene.add(fiber,power);
 let placing=false,touchCrouch=false,touchSprint=false,runMultiplier=3,sitting=false;let selected=0,currentLayer={fiber:true,power:true},isWalking=false,motion=opts.motion,frame=0,previous=0,positionUpdate=0,lookDrag=null,clickDown=null;const keys=new Set(),touchMove={forward:0,strafe:0},walkBoxes=obstacles(racks);
 let strideLength=0,lastStride=-1,waterTouches=0;
 function onDeck(){
  const b=banks[interiorArea];
  return isWalking&&epoch?.year()===2126&&(camera.position.x-b.wall)*b.side>0;
 }
 // The two 2126 covered walkways open through one bay in each exterior wall.
 function syncPonds(year){
  opts.onSeason?.(year);galleryAmbient=-1;
  if(!opts.indoorOnly)return;
  const b=banks[interiorArea],future=year===2126;
  navBounds.regions.length=1;
  for(const gate of floodGates){
   const index=walkBoxes.indexOf(gate);
   if(future&&index>=0)walkBoxes.splice(index,1);
   if(!future&&index<0)walkBoxes.push(gate);
  }
  if(future){
   navBounds.regions.push({minX:b.wall-1,maxX:b.wall+1,minZ:b.z-.92,maxZ:b.z+.92},
    {minX:b.deck-1,maxX:b.deck+1,minZ:b.z-6,maxZ:b.z+6});
  }else if(isWalking&&(camera.position.x-b.wall)*b.side>-.37){
   // No walkway in 2026. Return to the same doorway, inside the glass.
   camera.position.set(b.wall-b.side*1.15,eyeHeight,b.z);
   camera.lookAt(b.wall-b.side*4.6,eyeHeight-.15,b.z);
  }
 }
 function stride(dx,dz,dt,t){
  const future=epoch?.year()===2126,bank=banks[interiorArea];
  const p=walkStep(camera.position,dx*navSpeed,dz*navSpeed,walkBoxes,navBounds,opts.stopAtPortal);
  const distance=Math.hypot(p.x-camera.position.x,p.z-camera.position.z);
  if(jumpState.height<.02&&!sitting&&dt>0&&distance>.001){
   const speed=distance/dt,now=t*.001;
   strideLength+=distance;
   if(strideLength>=Math.min(1.05,.45+.116*speed)&&now-lastStride>.19){
    lastStride=now;strideLength=0;
    if(future&&motion)epoch.step(p.x,p.z);
    opts.onStride?.(Math.min(2.65,speed),future,Math.hypot(p.x-bank.x,p.z-bank.z));
   }
  }
  camera.position.x=p.x;camera.position.z=p.z;
 }
 const exterior=opts.indoorOnly?{root:new T.Group(),update:()=>false,quality(){},templeView:()=>null,dispose(){}}:buildCampusExterior();scene.add(exterior.root);const floodGates=[];
 for(const wall of campusObstacles()){
  const bank=opts.indoorOnly&&Object.values(banks).find(b=>Math.abs((wall.minX+wall.maxX)*.5-b.wall)<.01&&wall.maxZ-wall.minZ>=20);
  if(!bank){walkBoxes.push(wall);continue}
  const gate={...wall,minZ:bank.z-.92,maxZ:bank.z+.92};
  floodGates.push(gate);
  walkBoxes.push({...wall,maxZ:gate.minZ},gate,{...wall,minZ:gate.maxZ});
 }
 const gardenDoor=createCampusDoor({parent:frontWall,box,glass:wall,frame:mat('#455763'),...CAMPUS_EXITS.datacenter});label(opts.indoorOnly?'DEVICE MUSEUM / EXIT':'GARDEN / EXIT',0,3.5,9.85,2.2,frontWall,'#234f4c','#e5f4e9');
 const exit=opts.stationExit;
 const stationDoor=exit&&createCampusDoor({parent:frontWall,box,glass:wall,frame:mat('#14736a'),...exit});
 if(stationDoor){
  stationDoor.root.name='mo-chit-door';
  const board=label('ชานชาลา  •  หมอชิต',exit.x,3.56,9.83,2.58,frontWall,'#00604d','#ffffff');
  board.rotation.y=Math.PI;
  for(const side of [-1,1])box(.045,3.2,.06,exit.x+side*exit.width/2,1.6,9.85,mat('#ffbd36'),frontWall);
  const strip=label('เดินผ่านเพื่อกลับสถานี',exit.x,.018,8.94,2.38,frontWall,'#ffcf47','#1a292d');
  strip.rotation.set(-Math.PI/2,0,Math.PI);
 }
 function world(r,x,y,z){const p=new T.Vector3(x,y,z).applyAxisAngle(new T.Vector3(0,1,0),r.rotation);return [p.x+r.x,p.y,p.z+r.z]}
 function cable(points,color,parent,radius=.009){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)),false,'centripetal');const m=new T.Mesh(new T.TubeGeometry(curve,24,radius,5,false),mat(color,.03,.7));parent.add(m);return curve}
 const loader=new T.TextureLoader(loadingManager),faceTextures=new Map();
 function face(info,w,h,x,y,z,parent,flip=false){if(!info)return;const material=new T.MeshStandardMaterial({color:0xffffff,roughness:.56,metalness:.18});const plane=new T.Mesh(geos['face'+w+h]??=new T.PlaneGeometry(w,h),material);plane.position.set(x,y,z);if(flip)plane.rotation.y=Math.PI;parent.add(plane);if(!faceTextures.has(info.src)){const tex=loader.load(info.src,()=>{if(disposed){tex.dispose();return}dirty=true},undefined,()=>{dirty=true});tex.colorSpace=T.SRGBColorSpace;const [fx,fy,fw,fh]=info.frame||[0,0,info.width,info.height];tex.repeat.set(fw/info.width,fh/info.height);tex.offset.set(fx/info.width,1-(fy+fh)/info.height);tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());faceTextures.set(info.src,tex);textures.push(tex)}material.map=faceTextures.get(info.src);return plane}
 function genericDevice(it,y,h,g){const faceZ=.574;const front=box(.478,h*.87,.018,0,y,faceZ,grilleMat,g);const bezel=mat('#263034',.65,.3),silver=mat('#9ca3a5',.78,.28);
  if(it.kind==='server'||it.kind==='storage'||it.kind==='gpu'){
   box(.477,h*.94,.006,0,y,-.378,cabinetKit.rear,g,true);
  }
  if(it.kind==='gpu'){for(const x of [-.23,.23]){box(.018,h*.86,.025,x,y,faceZ+.025,bezel,g,true);box(.008,h*.56,.028,x,y,faceZ+.04,'#828b8c',g,true)}box(.42,.009,.014,0,y,faceZ+.021,'#617e3b',g,true);for(let p=0;p<6;p++){box(.065,h*.22,.038,-.187+p*.075,y-h*.29,-.397,silver,g,true);box(.043,h*.12,.015,-.187+p*.075,y-h*.29,-.423,'#141b1e',g,true)}for(let p=0;p<4;p++)box(.026,.019,.018,-.14+p*.095,y+h*.24,-.388,'#354a52',g,true)}
  else if(it.kind==='server'||it.kind==='storage'){const rows=it.kind==='storage'?4:2,cols=6;for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){const yy=y-h*.33+row*h*.66/(rows-1),xx=-.192+col*.077;box(.068,h*.68/rows,.025,xx,yy,faceZ+.02,cabinetKit.tray,g,true);box(.005,h*.38/rows,.009,xx-.025,yy,faceZ+.036,'#627c8e',g,true);}for(const x of [-.22,.22])box(.016,h*.74,.03,x,y,faceZ+.034,'#475154',g,true);for(const x of [-.13,.13]){box(.1,h*.66,.024,x,y,-.392,cabinetKit.tray,g,true);box(.065,h*.4,.018,x,y,-.412,grilleMat,g,true)}}
  else if(it.kind==='fabric'){for(let p=0;p<16;p++){box(.018,.015,.015,-.21+p*.028,y,faceZ+.02,'#131a20',g,true);}}
  else if(it.kind==='odf'||it.kind==='copper'){for(let p=0;p<12;p++)box(.025,.018,.018,-.21+p*.039,y,faceZ+.016,it.kind==='odf'?'#427d89':'#151c1f',g,true);}
  else if(it.kind==='rectifier'){for(let p=0;p<5;p++){box(.083,h*.8,.03,-.184+p*.092,y,faceZ+.017,silver,g,true);}}
  else if(it.kind==='battery'){for(let p=0;p<4;p++)box(.104,h*.8,.035,-.171+p*.114,y,faceZ+.016,'#273131',g,true);}
  else{for(let p=0;p<7;p++)box(.035,h*.4,.018,-.18+p*.06,y,faceZ+.023,'#10191c',g,true)}
  return front;
 }
 const rackTop=r=>.19+(r.units||42)*.04445+.13;
 // Which cabinet face a part belongs to, and how small it is. F and R are the
 // front and rear; P is the printed panel that the nearest cabinet swaps out.
 const turnBack=new T.Matrix4(),partCentre=new T.Vector3();
 function collectRack(idx,object,centre){
  const r=racks[idx];turnBack.makeRotationY(-r.rotation).multiply(new T.Matrix4().makeTranslation(-r.x,0,-r.z));
  const depth=.095-rackSpace.setback;
  return field.absorb(object,{id:'rack:'+idx,place:shelterOf(r.x,r.z,r.rotation,rackTop(r)),
   classify(matrix,mesh){
    partCentre.setFromMatrixPosition(matrix).applyMatrix4(turnBack);
    const z=partCentre.z-(centre??depth),front=z>0;
    if(mesh.name.startsWith('physical-face-'))return (front?'F':'R')+'P';
    if(mesh.userData.chassis||Math.abs(z)<.12)return 'B';
    return (front?'F':'R')+sizeClass(matrix);
   },
   test(kind){
    const side=kind[0],size=SIZE_CLASSES[+kind[1]];
    if(side==='B')return view=>view.racks[idx].visible;
    if(kind[1]==='P')return view=>{const v=view.racks[idx];return v.visible&&(side==='F'?v.front:v.rear)&&view.near!==idx;};
    return view=>{const v=view.racks[idx];return v.visible&&(side==='F'?v.front:v.rear)&&size*view.pixels>v.distance*.8;};
   },
   keep:mesh=>mesh.userData.u!==undefined&&!mesh.isInstancedMesh,
   skip:o=>o.name.startsWith('label:'),
   cast:mesh=>!mesh.name.startsWith('physical-face-')});
 }
 function drawContents(r,idx,g){const units=r.units||42;const content=new T.Group();content.position.z=-rackSpace.setback;content.userData.dynamic=true;content.userData.resources=[];content.userData.panels=[];g.add(content);rackContents[idx]=content;
for(let u=1;u<=units;u++){const tag=label(String(u),-.286,.19+(u-.5)*.04445,.63,.055,content);tag.visible=false;uLabels.push({tag,rack:idx});}

  for(const it of r.items){const y=.19+(it.u-1+it.size/2)*.04445,h=it.size*.04445-.004,m=devices.find(d=>d.id===it.model);
   if(m){const resource=createDeviceModel(rackDisplayModel(m),{detail:false,boards:it.boards,x4:it.x4,dwdm:it,textureCache:faceTextures,loadingManager,invalidate:()=>{dirty=true}});resource.itemId=it.id;deviceResources.push(resource);content.userData.resources.push(resource);resource.group.rotation.y=rackRotation(m);resource.group.position.set(0,y,.565-resource.dimensions.depth/2);resource.group.traverse(mesh=>{if(mesh.isMesh&&!mesh.isInstancedMesh){mesh.userData={rack:idx,u:it.u};pickables.push(mesh)}});content.add(resource.group);
    if(m.physical?.rackMount!==false)cabinetKit.mounts(content,resource.dimensions,y,it.size);
    for(const face of resource.group.children)if(face.name.startsWith('physical-face-')){
     content.userData.panels.push({face,flat:face.geometry});
    }
    if(resource.dimensions.width<.4)box(.485,.002,Math.max(.3,resource.dimensions.depth),0,y-h/2-.001,.565-Math.max(.3,resource.dimensions.depth)/2,'#303a40',content,true);}
   else{const body=box(.487,h,.94,0,y,.095,mat('#505a5c',.65,.38),content);body.userData={rack:idx,u:it.u};pickables.push(body);const f=genericDevice(it,y,h,content);f.userData=body.userData;pickables.push(f)}
  }

 field.drop('rack:'+idx);collectRack(idx,content);
 labelRack=-2;rackSignatures[idx]=rackVisualKey(r.items);return content;}
 const rackBadges=cabinetKit.badges(scene,racks,rackTop);
 racks.forEach((r,idx)=>{const g=new T.Group();g.position.set(r.x,0,r.z);g.rotation.y=r.rotation;scene.add(g);rackGroups.push(g);
  const top=rackTop(r);
  cabinetKit.rack(r,g,top);
  field.absorb(g,{id:'cabinet:'+idx,place:shelterOf(r.x,r.z,r.rotation,top),classify:()=>'B',test:()=>view=>view.racks[idx].visible,cast:()=>true});
  drawContents(r,idx,g);
  if(r.zone!=='network'||idx!==3&&idx!==5)for(const [x,col,side]of [[-.34,'#bd813d','A'],[.34,'#42677e','B']]){const pg=new T.Group();pg.position.copy(g.position);pg.rotation.copy(g.rotation);power.add(pg);pduGroups.push({idx,pg});pg.visible=r.items.length>0;box(.044,1.72,.053,x,1.1,-.52,'#272e30',pg);const feed=box(.038,.09,.016,x,1.94,-.552,col,pg);feed.userData.feed=side;for(let p=0;p<14;p++){const py=.35+p*.108;box(.03,.045,.012,x,py,-.553,'#171d20',pg);for(const [dx,dy]of [[-.007,.006],[.007,.006],[0,-.008]])box(.004,.008,.002,x+dx,py+dy,-.561,'#050809',pg)}const tag=label('PDU '+side,x,2,-.565,.066,pg);tag.rotation.y=Math.PI;}
  const hit=new T.Mesh(new T.BoxGeometry(.8,top,1.3),new T.MeshBasicMaterial({visible:false}));hit.position.y=top/2;hit.userData={rack:idx};g.add(hit);g.userData.pickVolume=hit;pickables.push(hit);
 });
 // Ladder trays, separate power trunking and restrained identification colors.
 for(const z of [-6,-2.4,2.4,6]){for(const zz of [z-.2,z+.2])box(10,.045,.025,0,2.92,zz,sparkle,scene,true);for(let x=-4.95;x<5;x+=.18)box(.018,.018,.4,x,2.91,z,sparkle,scene,true);for(const x of [-4.8,0,4.8])box(.02,1,.02,x,3.4,z,'#90999a',scene,true);for(let j=0;j<3;j++)box(9.7,.019,.024,0,2.95,z-.13+j*.09,j===0?'#b2a06b':j===1?'#72919d':'#6b8585',scene,true)}
 // Inter-rack trunks stay in trays; local patch leads terminate on modeled generic ODF adapters.
 for(const x of [5.0,5.4])box(.025,.045,12.8,x,2.92,0,sparkle,scene,true);for(let z=-6.3;z<6.4;z+=.18)box(.4,.018,.018,5.2,2.91,z,sparkle,scene,true);
 function routedCable(points,color,parent,radius=.003){const ps=points.map(p=>new T.Vector3(...p)).filter((p,i,a)=>!i||p.distanceTo(a[i-1])>.0001),curve=new T.CurvePath();let last=ps[0];for(let i=1;i<ps.length-1;i++){const p=ps[i],prev=ps[i-1],next=ps[i+1],round=Math.min(.065,p.distanceTo(prev)*.3,p.distanceTo(next)*.3),a=p.clone().addScaledVector(prev.clone().sub(p).normalize(),round),b=p.clone().addScaledVector(next.clone().sub(p).normalize(),round);curve.add(new T.LineCurve3(last,a));curve.add(new T.QuadraticBezierCurve3(a,p,b));last=b;}curve.add(new T.LineCurve3(last,ps.at(-1)));const mesh=new T.Mesh(new T.TubeGeometry(curve,Math.min(300,Math.ceil(curve.getLength()*25)),radius,6,false),mat(color,.02,.65));parent.add(mesh);return curve;}
 const flows=[],portUse=new Map();for(const [aidx,bidx]of [[4,3],[3,0],[0,1],[2,6],[6,12],[12,18]]){const a=racks[aidx],b=racks[bidx];if(!a||!b)continue;const ai=a.items.find(it=>it.kind==='odf'&&!it.model),bi=b.items.find(it=>it.kind==='odf'&&!it.model);if(!ai||!bi)continue;const endpoint=(r,it,idx)=>{const port=portUse.get(idx)||0;portUse.set(idx,port+1);const x=-.21+port*.039,y=.19+(it.u-1+it.size/2)*.04445;const connector=new T.Group();connector.position.set(r.x,0,r.z);connector.rotation.y=r.rotation;fiber.add(connector);const depth=.609-rackSpace.setback;box(.018,.012,.027,x,y,depth,'#68a8af',connector);return [world(r,x,y,depth+.014),world(r,x,y,depth+.048),world(r,-.313,y,depth+.048),world(r,-.313,y,.369-port*.009),world(r,-.313,2.35,.369-port*.009),[r.x,2.98,r.z]];},ap=endpoint(a,ai,aidx),bp=endpoint(b,bi,bidx);const points=[...ap,[5.2,2.98,a.z],[5.2,2.98,b.z],...bp.reverse()],curve=routedCable(points,aidx<5?'#d3bc62':'#78aeb4',fiber);flows.push({curve,offset:aidx*.07});}
 const pulses=new T.InstancedMesh(new T.SphereGeometry(.012,7,5),new T.MeshBasicMaterial({color:0xe1eee0}),Math.max(1,flows.length)),pulse=new T.Matrix4();
 pulses.count=flows.length;pulses.frustumCulled=false;pulses.raycast=()=>{};fiber.add(pulses);
 function movePulses(t){flows.forEach((f,i)=>{pulse.setPosition(f.curve.getPointAt((t/14000+f.offset)%1));pulses.setMatrixAt(i,pulse);});pulses.instanceMatrix.needsUpdate=true;}
 movePulses(0);
 // The fixed trunks differ only by jacket colour. One mesh per colour.
 function mergeTrunks(){
  const jackets=new Map();
  for(const m of [...fiber.children])if(m.geometry?.type==='TubeGeometry'){if(!jackets.has(m.material))jackets.set(m.material,[]);jackets.get(m.material).push(m);}
  for(const [material,list] of jackets){
   const merged=new T.Mesh(geos['trunk'+material.uuid]=mergeGeometries(list.map(m=>m.geometry)),material);
   for(const m of list){m.removeFromParent();m.geometry.dispose();}
   merged.name='Inter-rack trunks';merged.castShadow=merged.receiveShadow=true;merged.userData.dynamic=true;fiber.add(merged);
  }
 }
 const powerA=new T.Group(),powerB=new T.Group();power.add(powerA,powerB);
 // Standalone cooling / power cabinets removed; rack PDUs and power data remain.
 // Rack-side PDUs are intentionally shown without upstream electrical feeder paths.
 // Everything that never moves joins the same instance field: trays, wall trim,
 // light strips, rack PDUs. Layers and the cutaway roof still switch them.
 mergeTrunks();
 pduGroups.forEach(({idx,pg})=>field.absorb(pg,{id:'pdu',classify:()=>String(idx),test:()=>view=>view.racks[idx].visible}));
 const trays=new Set([sparkle]);
 field.absorb(scene,{id:'hall',cast:m=>m.castShadow||trays.has(m.material),
  skip:o=>o===field.root||o===exterior.root||o.name.startsWith('label:')&&o.name!=='label:SERVICE AISLE'});
 const selection=new T.Box3Helper(new T.Box3(),0x678b93);scene.add(selection);selection.visible=false;
 let rackReturnPose=null;
 function beginRackView(){if(!rackReturnPose)rackReturnPose=api.snapshot();areaOverview=null;campusOverviewMode=museumFullOverview=overviewMode=false;transition=null;}
 function exitRackView(){orbit.maxPolarAngle=Math.PI*.49;if(!selection.visible&&!layoutPose&&!rackReturnPose)return false;const pose=rackReturnPose;rackReturnPose=null;layoutPose=null;stopInput();clearRackSelection();orbit.enableRotate=true;if(pose)api.restore({...pose,rackEditing:false});dirty=true;return true;}
 function clearRackSelection(){orbit.maxPolarAngle=Math.PI*.49;rackReturnPose=null;selection.visible=false;if(layoutPose){layoutPose=null;orbit.enableRotate=true;}opts.onPowerDeviceAnchors?.([]);opts.onPowerAnchor?.({visible:false});powerVisible=false;opts.onDeselect?.();dirty=true;}
 function updateSelection(i){const r=racks[i];selection.box.set(new T.Vector3(r.x-.405,.06,r.z-.63),new T.Vector3(r.x+.405,.35+(r.units||42)*.04445,r.z+.63));selection.visible=true;dirty=true}
 function changeLayer(v){currentLayer={...v};fiber.visible=!!v.fiber;power.visible=!!v.power;dirty=true}
 function stopInput(){velocity.x=velocity.z=0;keys.clear();touchMove.forward=touchMove.strafe=0;touchCrouch=false;touchSprint=false;lookDrag=null}
 function walk(v){if(!v){if(prayer){prayer=null;opts.onBlessing?.({cancelled:true});}templeHint=false;opts.onTemple?.(false);}stopDrone();tour=null;opts.onTour?.(false);interruptPresentation();overviewMode=false;isWalking=v;jumpState.reset();stopInput();orbit.enabled=!v;roof.visible=v;frontWall.visible=v;camera.fov=v?70:46;camera.updateProjectionMatrix();if(v){const spawn=opts.indoorOnly&&interiorArea==='museum'?{x:-39,z:9.2}:room.spawn;camera.position.set(spawn.x,eyeHeight,spawn.z);camera.rotation.set(0,0,0,'YXZ')}else{overview()}opts.onWalk?.(v);if(v)focusWalkInput();dirty=true}
 async function visitTemple(){await ensureMuseum();if(disposed)return;if(!isWalking)walk(true);cancelTour();stopDrone();stopPresentation();stopInput();jumpState.reset();camera.position.set(TEMPLE_VISIT.x,TEMPLE_VISIT.floor+eyeHeight,TEMPLE_VISIT.z);camera.rotation.order='YXZ';camera.lookAt(TEMPLE_VISIT.x,TEMPLE_VISIT.floor+3.6,TEMPLE_VISIT.z-5.6);camera.fov=70;camera.updateProjectionMatrix();exterior.templeView(true,false);dirty=true;}
 function updateTempleView(near){
  const model=exterior.templeView(near,false),status=!model?'hidden':model.active==='native-fallback'?(model.failed.includes('walking')?'fallback':'loading'):'ready';
  if(status!==sculptureStatus){sculptureStatus=status;opts.onTempleModel?.(status);}
 }
 function pray(){if(!isWalking||prayer||!nearPrayer(camera.position.x,camera.position.z))return false;stopInput();jumpState.reset();camera.position.y=groundHeight(camera.position.x,camera.position.z)+eyeHeight;camera.rotation.y=0;prayer={time:0,number:twoDigitBlessing()};opts.onBlessing?.({praying:true});dirty=true;return true;}
 function focusWalkInput(){renderer.domElement.tabIndex=-1;renderer.domElement.focus?.({preventScroll:true});}
 function focus(i,u){if(!racks[i])return;beginRackView();stopDrone();interruptPresentation();overviewMode=false;selected=i;const r=racks[i];updateSelection(i);changeLayer(currentLayer);if(isWalking){const p=world(r,0,eyeHeight,1.25);jumpState.reset();camera.position.set(p[0],eyeHeight,p[2]);camera.rotation.set(u?-Math.atan2(eyeHeight-(.19+(u-.5)*.04445),1.25):0,r.rotation,0,'YXZ');dirty=true;return}const target=new T.Vector3(r.x,u ? .19+(u-.5)*.04445 : 1.15,r.z);orbit.target.copy(target);camera.position.copy(target.clone().add(new T.Vector3(layoutPose?0:.45,layoutPose?0:.3,2.35).applyAxisAngle(new T.Vector3(0,1,0),r.rotation)));orbit.update();dirty=true}
 function notifyRotation(){opts.onRotate?.(autoOverview&&motion&&!isWalking&&!layoutPose&&!placing);}
 function interruptPresentation(){areaOverview=null;campusOverviewMode=false;museumFullOverview=false;overviewMode=false;transition=null;if(drone){drone.delay=1.6;drone.suspended=true;}notifyRotation();}
 function stopPresentation(){autoOverview=false;if(drone){drone.paused=true;emitDrone();}notifyRotation();}
 function fitOverview(){const center=new T.Vector3(0,room.height/2,0),radius=Math.hypot(room.width/2,room.depth/2),halfV=T.MathUtils.degToRad(camera.fov/2),tanV=Math.tan(halfV),tanH=tanV*camera.aspect,direction=camera.position.clone().sub(orbit.target).normalize(),vertical=Math.abs(direction.y),horizontal=Math.hypot(direction.x,direction.z),halfY=room.height/2;const across=radius*Math.hypot(horizontal,1/tanH)+halfY*vertical,above=radius*Math.abs(horizontal-vertical/tanV)+halfY*Math.abs(vertical+horizontal/tanV),below=radius*Math.abs(horizontal+vertical/tanV)+halfY*Math.abs(vertical-horizontal/tanV),distance=Math.max(across,above,below)*1.035;orbit.target.copy(center);camera.position.copy(center.clone().addScaledVector(direction,distance));scene.fog.near=Math.max(27,distance*.85);scene.fog.far=Math.max(65,distance*2.2);orbit.update();dirty=true;}
 function fitMuseumOverview(){const center=new T.Vector3(-17,2.75,0),direction=new T.Vector3(1,1.25,1.5).normalize(),radius=Math.hypot(26,12),vertical=Math.abs(direction.y),horizontal=Math.hypot(direction.x,direction.z),halfY=2.75,tanV=Math.tan(camera.fov*Math.PI/360),tanH=tanV*camera.aspect;const distance=Math.max(radius*Math.hypot(horizontal,1/tanH)+halfY*vertical,radius*Math.abs(horizontal-vertical/tanV)+halfY*Math.abs(vertical+horizontal/tanV),radius*Math.abs(horizontal+vertical/tanV)+halfY*Math.abs(vertical-horizontal/tanV))*1.045;orbit.target.copy(center);camera.position.copy(center).addScaledVector(direction,distance);camera.far=Math.max(180,distance*3);orbit.maxDistance=Math.max(100,distance*1.5);camera.updateProjectionMatrix();scene.fog.near=distance*.9;scene.fog.far=distance*2.8;orbit.update();dirty=true;}

 function fitCampusOverview(){const pose=campusOverviewPose(camera.aspect,camera.fov),distance=pose.position.distanceTo(pose.target);camera.position.copy(pose.position);orbit.target.copy(pose.target);camera.far=Math.max(400,distance*3);orbit.maxDistance=Math.max(300,distance*2);camera.updateProjectionMatrix();scene.fog.near=Math.max(85,distance*1.25);scene.fog.far=Math.max(240,distance*3);orbit.update();dirty=true;}
 function overview(){if(opts.indoorOnly){fitInteriorOverview();return;}areaOverview=null;stopDrone();campusOverviewMode=!!museum;museumFullOverview=false;layoutPose=null;orbit.enableRotate=true;overviewMode=true;camera.fov=46;camera.updateProjectionMatrix();orbit.target.set(0,room.height/2,0);camera.position.set(13.5,8.5,18);if(campusOverviewMode)fitCampusOverview();else fitOverview();selection.visible=false;notifyRotation();dirty=true}

 function fitAreaOverview(){
  const area=CAMPUS_DESTINATIONS.find(a=>a.id===areaOverview);if(!area)return;
  const pose=dronePose(DRONE_SHOTS.findIndex(s=>s.id===area.shot),camera.aspect,.5),distance=pose.position.distanceTo(pose.target);
  camera.position.copy(pose.position);orbit.target.copy(pose.target);camera.far=Math.max(400,distance*3);orbit.maxDistance=Math.max(300,distance*2);camera.updateProjectionMatrix();scene.fog.near=Math.max(55,distance*1.1);scene.fog.far=Math.max(240,distance*3);orbit.update();dirty=true;
 }
 async function visitCampus(id,firstPerson=false){
  if(id!=='campus'&&!CAMPUS_DESTINATIONS.some(a=>a.id===id))return false;
  await ensureMuseum();if(disposed)return false;
  finishDeviceDrag(true);placing=false;opts.onCancelPlace?.();cancelTour();stopDrone();stopPresentation();stopInput();interruptPresentation();
  if(prayer){prayer=null;opts.onBlessing?.({cancelled:true});}templeHint=false;opts.onTemple?.(false);clearRackSelection();
  if(firstPerson&&id!=='campus'){
   if(id==='datacenter'||id==='museum'){await visitZone(id==='museum'?'welcome':'datacenter',true);return true;}
   if(id==='temple'){await visitTemple();zoneId='outdoor';opts.onMuseumZone?.('outdoor');focusWalkInput();return true;}
   const p=standNear({x:0,z:14},walkBoxes,navBounds);if(!p)return false;
   if(!isWalking)walk(true);jumpState.reset();camera.position.set(p.x,groundHeight(p.x,p.z)+eyeHeight,p.z);camera.rotation.order='YXZ';camera.lookAt(-17,camera.position.y,23);camera.fov=70;camera.updateProjectionMatrix();zoneId='outdoor';opts.onMuseumZone?.('outdoor');focusWalkInput();dirty=true;return true;
  }
  if(isWalking)walk(false);
  if(id==='campus'){overview();opts.onMuseumZone?.('datacenter');return true;}
  areaOverview=id;overviewMode=campusOverviewMode=museumFullOverview=false;layoutPose=null;orbit.enableRotate=true;roof.visible=frontWall.visible=false;camera.fov=46;fitAreaOverview();opts.onMuseumZone?.(id==='museum'?'library':id==='datacenter'?'datacenter':'outdoor');return true;
 }

 // Preserve precise face picking, but reject racks beyond walking reach before
 // running detailed triangle raycasts (especially when walking outside).
 function rackCandidates(){if(opts.indoorOnly&&interiorArea==='museum')return [];if(!isWalking)return pickables;const near=new Set();for(let i=0;i<racks.length;i++){const r=racks[i];if((r.x-camera.position.x)**2+(r.z-camera.position.z)**2<25)near.add(i);}return near.size?pickables.filter(o=>near.has(o.userData.rack)):[];}
 // Project physical rack coordinates, using the same front plane and U pitch as patch-loom.
 function deviceProjection(index,id){
  if(interiorArea!=='datacenter'||!racks[index])return null;
  const r=racks[index],item=r.items.find(i=>i.id===id),resource=deviceResources.find(d=>d.itemId===id);
  if(!item||!resource)return null;
  const {width,height}=resource.dimensions,y=.19+(item.u-1+item.size/2)*.04445;
  if((camera.position.x-r.x)*Math.sin(r.rotation)+(camera.position.z-r.z)*Math.cos(r.rotation)<.57)return null;
  const projected=(u,v)=>new T.Vector3(...world(r,(u-.5)*width,y+(.5-v)*height,.579-rackSpace.setback)).project(camera);
  const mid=projected(.5,.5);
  if(mid.z<0||mid.z>1||Math.abs(mid.x)>1.55||Math.abs(mid.y)>1.55)return null;
  const test=new T.Raycaster();test.setFromCamera(new T.Vector2(mid.x,mid.y),camera);
  const first=test.intersectObjects(rackGroups.map(g=>g.userData.pickVolume).filter(Boolean),false)[0];
  if(first&&first.object.userData.rack!==index)return null;
  return (u,v)=>{
   const p=projected(u,v);
   return [(p.x+1)*boundsCache.width*.5,(1-p.y)*boundsCache.height*.5];
  };
 }
 let openedRackOnTouch=false;
 function pick(clientX,clientY,center=false,touch=false){if(document.querySelector('dialog[open]'))return;if(placing){const hit=landing(clientX,clientY);if(hit)opts.onLanding?.(hit);return;}const b=renderer.domElement.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(center?new T.Vector2(0,0):new T.Vector2((clientX-b.left)/b.width*2-1,-(clientY-b.top)/b.height*2+1),camera);if(onDeck()&&motion&&epoch.splash(ray.ray)){waterTouches++;dirty=true;return}const aimed=museum?.aim(camera,center?centerAim:new T.Vector2((clientX-b.left)/b.width*2-1,-(clientY-b.top)/b.height*2+1),isWalking?3:Infinity);const rackHits=ray.intersectObjects(rackCandidates(),false),nearRack=rackHits[0],aimHit=aimed?ray.intersectObject(aimed.hit,false)[0]:null;if(!center&&opts.onCablePick&&interiorArea==='datacenter'){
  ray.far=isWalking?3:Infinity;
  const leads=loom.hit(ray,camera,b.height,rackHits,touch);
  if(leads.length){showLead(null);opts.onCablePick(leads.map(l=>l.id));return;}
 }if(aimed&&(!isWalking||aimHit&&interactionNear(aimHit))&&(!nearRack||aimHit&&aimHit.distance<nearRack.distance)){opts.onMuseumDevice?.(aimed.id);return;}const hits=ray.intersectObjects([...rackCandidates(),...(museum?.pickables||[])],false).filter(interactionNear);const exhibition=hits[0]?.object.userData;if(exhibition?.museumDeviceId){opts.onMuseumDevice?.(exhibition.museumDeviceId);return;}if(exhibition?.museumAction){opts.onMuseumAction?.(exhibition.museumAction);return;}if(!hits.length&&isWalking&&center){const near=museum?.nearest(camera.position,2.6);if(near){opts.onMuseumDevice?.(near.id);return;}}const closest=hits[0]?.object.userData.rack,hit=hits.find(h=>h.object.userData.rack===closest&&h.object.userData.u)||hits[0];if(hit&&opts.onToolPick?.(closest,hit.object.userData.u))return;
 if(hit&&interiorArea==='datacenter'&&racks[closest]&&hit.object.userData.u===undefined&&hit.point){
  if((layoutPose?.scrollRack&&selected===closest)||frontDevice(closest,undefined,false,hit.point.y)){
   openedRackOnTouch=touch;opts.onRackFront?.(closest);
  }
  return;
 }
 if(hit){beginRackView();selected=hit.object.userData.rack;updateSelection(selected);changeLayer(currentLayer);opts.onSelect?.(selected,hit.object.userData.u);if(hit.object.userData.u!==undefined)opts.onDeviceInspect?.(selected,hit.object.userData.u)}else clearRackSelection();}
 function installedAt(clientX,clientY,touch=false){const b=renderer.domElement.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((clientX-b.left)/b.width*2-1,-(clientY-b.top)/b.height*2+1),camera);ray.far=isWalking?3:Infinity;const hits=ray.intersectObjects(rackCandidates(),false).filter(interactionNear);
 if(opts.onCablePick&&interiorArea==='datacenter'&&loom.hit(ray,camera,b.height,hits,touch).length)return null;
 const closest=hits[0]?.object.userData.rack,hit=hits.find(h=>h.object.userData.rack===closest&&h.object.userData.u!==undefined);if(!hit)return null;const rack=hit.object.userData.rack,item=racks[rack]?.items.find(i=>i.u===hit.object.userData.u);return item?{rack,item}:null;}
 const museumPointer=new T.Vector2(),centerAim=new T.Vector2();let hasMuseumPointer=false;
 let deviceDrag=null,powerRackOverride=null;
 function dragLanding(e){if(!deviceDrag)return null;const bounds=renderer.domElement.getBoundingClientRect();if(e.clientX<bounds.left||e.clientX>bounds.left+bounds.width||e.clientY<bounds.top||e.clientY>bounds.top+bounds.height)return null;const hit=landing(e.clientX,e.clientY);return hit&&hit.rack===deviceDrag.rack?{rack:hit.rack,u:hit.u-deviceDrag.offset}:null;}
 function finishDeviceDrag(cancelled,e){const drag=deviceDrag;if(!drag)return false;const hit=e?dragLanding(e):null;deviceDrag=null;renderer.domElement.releasePointerCapture?.(drag.pointer);orbit.enabled=drag.orbit&&!isWalking;placing=false;ghost.visible=false;renderer.domElement.style.cursor='';clickDown=lookDrag=null;dirty=true;if(drag.active){if(cancelled)opts.onDeviceDragCancel?.();else opts.onDeviceDragEnd?.(hit);}return drag.active;}
 const heldPointers=new Set();let rotationIdleFor=0;
 const abort=new AbortController(),on=(target,event,fn,options={})=>target.addEventListener(event,(...args)=>{if(active)fn(...args);},{...options,signal:abort.signal});
 on(renderer.domElement,'pointerdown',e=>{heldPointers.add(e.pointerId);cancelTour();interruptPresentation();overviewMode=false;clickDown={x:e.clientX,y:e.clientY};if(e.button===0&&!placing&&!opts.editingHardware?.()&&!document.querySelector('dialog[open]')){const hit=installedAt(e.clientX,e.clientY,e.pointerType==='touch'),plane=hit&&landing(e.clientX,e.clientY);if(hit&&plane?.rack===hit.rack){deviceDrag={pointer:e.pointerId,rack:hit.rack,itemId:hit.item.id,u:hit.item.u,offset:plane.u-hit.item.u,x:e.clientX,y:e.clientY,orbit:orbit.enabled,active:false};orbit.enabled=false;renderer.domElement.setPointerCapture(e.pointerId);e.stopPropagation?.();return;}}if(isWalking&&!placing){lookDrag={id:e.pointerId,x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId)}},{capture:true});
 // A touch opens the catalog on pointerup. Do not let the ensuing
 // compatibility click activate the newly exposed device under that finger.
 on(renderer.domElement,'touchend',e=>{
  if(openedRackOnTouch&&e.cancelable)e.preventDefault();
  openedRackOnTouch=false;
 },{passive:false});
 on(renderer.domElement,'contextmenu',e=>{if(isWalking)e.preventDefault()});
 // Capture on the viewport so a HUD overlay cannot redirect Ctrl+wheel to browser zoom.
 on(window,'wheel',e=>{
  if(!active||placing||!e.deltaY||document.querySelector('dialog[open]'))return;
  const canvas=renderer.domElement;
  if(!isWalking&&layoutPose?.scrollRack&&selection.visible&&racks[selected]&&
     (e.target===canvas||e.target?.closest?.('[data-pe-slot]'))){
   e.preventDefault();e.stopPropagation();
   if(deviceDrag?.active)return;
   const pixels=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?boundsCache.height:1);
   if(e.ctrlKey||e.metaKey){
    api.zoom(Math.exp(T.MathUtils.clamp(pixels*.001,-.25,.25)));return;
   }
   const y=rackHeight(selected,orbit.target.y-T.MathUtils.clamp(pixels/50,-8,8)*.04445);
   orbit.target.y=camera.position.y=y;
   orbit.update();dirty=true;
   return;
  }
  if(!isWalking||!e.ctrlKey)return;
  if(!canvas.parentElement?.contains(e.target)||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
  e.preventDefault();e.stopPropagation();
  interruptPresentation();overviewMode=false;
  api.zoom(Math.exp(T.MathUtils.clamp(e.deltaY*(e.deltaMode===1?.016:e.deltaMode===2?.8:.001),-.25,.25)));
 },{capture:true,passive:false});
 on(renderer.domElement,'wheel',e=>{if(!active||placing||document.querySelector('dialog[open]')||e.deltaY===0)return;rotationIdleFor=.25;interruptPresentation();overviewMode=false;if(isWalking){e.preventDefault();api.zoom(Math.exp(T.MathUtils.clamp(e.deltaY*(e.deltaMode===1?.016:e.deltaMode===2?.8:.001),-.25,.25)))}},{passive:false});
 on(renderer.domElement,'pointermove',e=>{if(e.pointerType!=='touch'&&Number.isFinite(e.clientX)&&Number.isFinite(e.clientY)){const b=renderer.domElement.getBoundingClientRect();museumPointer.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);hasMuseumPointer=true;}if(deviceDrag?.pointer===e.pointerId){if(!deviceDrag.active&&Math.hypot(e.clientX-deviceDrag.x,e.clientY-deviceDrag.y)>6){if(opts.onDeviceDragStart?.({rack:deviceDrag.rack,itemId:deviceDrag.itemId})===false){finishDeviceDrag(true);return;}deviceDrag.active=true;placing=true;stopInput();clickDown=null;selected=deviceDrag.rack;updateSelection(selected);opts.onSelect?.(selected,deviceDrag.u);renderer.domElement.style.cursor='grabbing';}if(deviceDrag?.active){e.preventDefault();opts.onDeviceDragMove?.(dragLanding(e));}return;}if(!isWalking||lookDrag?.id!==e.pointerId)return;camera.rotation.y-=(e.clientX-lookDrag.x)*.004;camera.rotation.x=T.MathUtils.clamp(camera.rotation.x-(e.clientY-lookDrag.y)*.004,-1.3,1.3);lookDrag.x=e.clientX;lookDrag.y=e.clientY;dirty=true});
 on(renderer.domElement,'pointerup',e=>{heldPointers.delete(e.pointerId);if(deviceDrag?.pointer===e.pointerId){const active=deviceDrag.active;finishDeviceDrag(false,e);if(!active)pick(e.clientX,e.clientY,false,e.pointerType==='touch');else e.preventDefault();e.stopPropagation?.();return;}lookDrag=null;if(e.button!==2&&clickDown&&Math.hypot(e.clientX-clickDown.x,e.clientY-clickDown.y)<6)pick(e.clientX,e.clientY,false,e.pointerType==='touch');clickDown=null},{capture:true});on(renderer.domElement,'pointercancel',()=>{heldPointers.clear();finishDeviceDrag(true);lookDrag=null;clickDown=null});on(renderer.domElement,'lostpointercapture',e=>{heldPointers.delete(e.pointerId);finishDeviceDrag(true)});
 on(renderer.domElement,'pointerleave',()=>{hasMuseumPointer=false;showLead(null);opts.onDeviceHover?.({visible:false});});
 on(window,'pointerup',e=>heldPointers.delete(e.pointerId));on(window,'pointercancel',e=>heldPointers.delete(e.pointerId));
 // Text controls and keyboard navigation remain available while walking.
 on(window,'keydown',e=>{
  if(!active||document.querySelector('dialog[open]')||e.target.closest?.('input,textarea,select,[contenteditable=true]')||e.metaKey)return;
  if(e.code==='Escape'){if(e.repeat)return;if(deviceDrag){e.preventDefault();e.stopImmediatePropagation?.();finishDeviceDrag(true);return;}if(placing){e.preventDefault();e.stopImmediatePropagation?.();opts.onCancelPlace?.();}else if(exitRackView()){e.preventDefault();e.stopImmediatePropagation?.();}else if(isWalking)stopInput();return;}
  if(e.code==='Space'&&isWalking&&!prayer&&!placing&&!e.ctrlKey&&!e.altKey&&!e.target.closest?.('button,a,[role=button]')){e.preventDefault();if(!e.repeat){cancelTour();jumpState.trigger();dirty=true;}return;}
  if(isWalking&&e.code==='KeyC'&&!e.ctrlKey&&!e.altKey){e.preventDefault();keys.add('KeyC');return}
  if(e.code==='KeyE'&&isWalking){e.preventDefault();if(!e.repeat){if(nearPrayer(camera.position.x,camera.position.z))pray();else pick(0,0,true);}return;}
  if(!isWalking&&!placing&&!e.ctrlKey&&!e.altKey&&['Equal','NumpadAdd','Minus','NumpadSubtract'].includes(e.code)){e.preventDefault();api.zoom(['Equal','NumpadAdd'].includes(e.code) ? .9 : 1/.9);return;}
  if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight','ControlLeft','ControlRight'].includes(e.code)){e.preventDefault();interruptPresentation();overviewMode=false;tour=null;opts.onTour?.(false);keys.add(e.code);}
 },{capture:true});
 on(window,'keyup',e=>keys.delete(e.code),{capture:true});
 on(window,'blur',()=>{heldPointers.clear();finishDeviceDrag(true);stopInput()});orbit.addEventListener('change',()=>{dirty=true});
 const loom=patchLoom(fiber,racks,devices,deviceResources);loom.rebuild();
 const rackFrustum=new T.Frustum(),viewProjection=new T.Matrix4(),rackSphere=new T.Sphere();
 const view={eye:new T.Vector3(),pixels:1000,near:-1,racks:racks.map(()=>({visible:false,front:false,rear:false,distance:0}))};
 // What the camera can see of every cabinet. The instance field draws from this.
 function surveyRacks(viewer,everything){
  const position=viewer.position;
  rackFrustum.setFromProjectionMatrix(viewProjection.multiplyMatrices(viewer.projectionMatrix,viewer.matrixWorldInverse));
  view.eye.copy(position);
  view.pixels=viewer.projectionMatrix.elements[5]*(renderer.domElement.height||boundsCache.height)/2;
  let near=null,nearest=-1,limit=selection.visible?4.5**2:2.7**2;
  if(quality==='performance'&&!selection.visible)limit=1.7**2;
  for(let i=0;i<racks.length;i++){
   const r=racks[i],content=rackContents[i],seen=view.racks[i]??={visible:false};
   const h=.19+(r.units||42)*.04445,dx=position.x-r.x,dz=position.z-r.z;
   rackSphere.center.set(r.x,h*.5,r.z);
   const reach=Math.hypot(h*.5,.85);
   rackSphere.radius=reach;
   const inView=rackFrustum.intersectsSphere(rackSphere);
   // Join a little early and leave late, so turning the head does not
   // refill the buffers on every frame.
   rackSphere.radius=reach+(seen.visible?1.5:.5);
   seen.visible=everything||inView||rackFrustum.intersectsSphere(rackSphere);
   const ahead=dx*Math.sin(r.rotation)+dz*Math.cos(r.rotation),aside=Math.abs(dx*Math.cos(r.rotation)-dz*Math.sin(r.rotation));
   seen.front=ahead>.3;seen.rear=ahead<.36;
   seen.distance=Math.max(.2,Math.hypot(Math.max(0,Math.abs(ahead)-.5),Math.max(0,aside-.3),Math.max(0,position.y-h)));
   // Lazy-build once as the cabinet enters the view. Keep the same physical
   // panels, sockets and cards when another rack becomes the nearest one.
   if(content.userData.resources.length&&inView&&!content.userData.assembled){
    for(const part of content.userData.resources){
     part.setClose?.(true);
     const hardware=part.group.getObjectByName('visual-hardware');
     if(hardware?.children.length)collectRack(i,hardware,part.group.position.z-rackSpace.setback);
    }
    content.userData.assembled=true;
   }
   if(selection.visible&&i!==selected)continue;
   const d=dx**2+dz**2+(position.y-1.1)**2;
   if(d<limit){limit=d;near=content;nearest=i;}
  }
  if(closeRack&&closeRack!==near)for(const {face,flat} of closeRack.userData.panels){face.geometry=flat;face.visible=false;}
  closeRack=near;view.near=nearest;
  if(near)for(const {face,flat} of near.userData.panels){
   face.visible=true;
   if(face.geometry===flat)face.geometry=closePanelGeometry(flat,face.material.map,geos);
  }
  if(field.update(view))renderer.shadowMap.needsUpdate=true;
 }
 function surveyRoom(viewer,everything){
  if(interiorArea==='datacenter')surveyRacks(viewer,everything||epoch?.year()===2126&&onDeck());
  else if(museum?.survey?.(viewer,everything))renderer.shadowMap.needsUpdate=true;
 }
 // Each room lights its own metal. Photograph it again after cabinets or
 // pictures have changed and nothing else has happened for a while.
 let fieldRevision=-1;
 function lightRoom(t){
  if(!opts.indoorOnly||interiorArea==='museum'&&!museum)return;
  const {revision}=field.stats();
  if(revision!==fieldRevision){fieldRevision=revision;roomLight.changed(t+1500);}
  const ambient=interiorArea==='museum'&&galleryAmbient>0?galleryAmbient:1;
  if(roomLight.update(interiorArea,epoch?.year()||2026,{now:t,calm:isWalking&&!placing,ambient}))dirty=true;
 }
 // The finishing steps end each frame, so count the scene, not its last quad.
 let resting=false;
 const drawn=()=>finish?finish.drawn():{calls:renderer.info?.render?.calls||0,triangles:renderer.info?.render?.triangles||0};
 function render(t=0){if(disposed||!active)return;camera.updateMatrixWorld(true);const renderCamera=camera;const powerIndex=powerRackOverride??selected,r=racks[powerIndex],showPower=!!r&&interiorArea==='datacenter'&&(selection.visible||placing);
  if(powerVisible!==showPower){
   powerVisible=showPower;
   opts.onPowerAnchor?.({rack:powerIndex,visible:showPower});
  }
  if(opts.onPowerDeviceAnchors){const visible=!!r&&selection.visible&&!placing&&camera.position.x>-9,rect=boundsCache;opts.onPowerDeviceAnchors(visible?r.items.map(item=>{const q=new T.Vector3(...world(r,.18,.19+(item.u-1+item.size/2)*.04445,.68-rackSpace.setback)).project(camera);return {id:item.id,x:(q.x+1)*rect.width/2,y:(1-q.y)*rect.height/2,width:rect.width,height:rect.height,visible:q.z>-1&&q.z<1&&Math.abs(q.x)<.95&&Math.abs(q.y)<.95};}):[]);}
  const tagRack=layoutPose?selected:-1;if(tagRack!==labelRack){labelRack=tagRack;uLabels.forEach(({tag,rack})=>tag.visible=rack===tagRack);}

  if(!epoch?.active())lightRoom(t);
  surveyRoom(renderCamera,!!epoch?.active());
  loom.update(renderCamera,boundsCache.height);opts.onToolFrame?.(deviceProjection);if(!epoch?.draw()){if(finish){finish.render(scene,renderCamera);}else renderer.render(scene,renderCamera);}if(!resting)perfFrames++;dirty=false;
 }
 function resize(){if(disposed)return;const b=host.getBoundingClientRect();boundsCache=b;renderer.setPixelRatio(pixelRatioBudget(quality,b.width,b.height,devicePixelRatio,resolutionScale));renderer.setSize(Math.max(b.width,1),Math.max(b.height,1),false);camera.aspect=Math.max(b.width,1)/Math.max(b.height,1);camera.updateProjectionMatrix();if(drone&&!drone.blend){const pose=dronePose(drone.index,camera.aspect,drone.elapsed/DRONE_SHOTS[drone.index].duration);camera.position.copy(pose.position);orbit.target.copy(pose.target);orbit.update();}else if(opts.indoorOnly&&overviewMode)fitInteriorOverview();else if(areaOverview)fitAreaOverview();else if(campusOverviewMode)fitCampusOverview();else if(museumFullOverview)fitMuseumOverview();else if(overviewMode)fitOverview();dirty=true}
 const ro=new ResizeObserver(resize);ro.observe(host);
 let lastHoverAt=-Infinity;
 const hoverRay=new T.Raycaster();
 let hoverLead=null;
 function showLead(link){
  if(loom.focus(link?.id))dirty=true;
  if(hoverLead===link)return;
  hoverLead=link;
  if(!deviceDrag?.active)renderer.domElement.style.cursor=link?'pointer':'';
  opts.onCableHover?.(link);
 }
 // Front inspection is a temporary camera pose. Walking height, jump physics
 // and the original heading are restored by exitRackView.
 function rackHeight(index,y){
  return T.MathUtils.clamp(y,.19+.5*.04445,.19+((racks[index].units||42)-.5)*.04445);
 }
 function frontDevice(index,id,centerOnly=false,rackY){
  if(interiorArea!=='datacenter'||placing||deviceDrag?.active||document.querySelector('dialog[open]'))return false;
  if(index===undefined){
   camera.updateMatrixWorld(true);
   const ray=new T.Raycaster();
   ray.far=isWalking?3:Infinity;
   // Narrow 1U faces can sit behind the rack's pick volume. Try a short
   // vertical sweep around the reticle before falling back to the list.
   const aims=!centerOnly&&hasMuseumPointer&&!lookDrag?[museumPointer,centerAim]:[centerAim];
   const dy=12/Math.max(1,boundsCache.height);
   for(let k=1;k<=6;k++)aims.push(new T.Vector2(0,k*dy),new T.Vector2(0,-k*dy));
   for(const aim of aims){
    ray.setFromCamera(aim,camera);
    const hits=ray.intersectObjects(rackCandidates(),false).filter(interactionNear);
    const near=hits[0]?.object.userData.rack;
    const hit=hits.find(h=>h.object.userData.rack===near&&h.object.userData.u!==undefined);
    if(!hit)continue;
    index=near;id=racks[index]?.items.find(d=>d.u===hit.object.userData.u)?.id;break;
   }
  }
  const rack=racks[index],item=rack?.items.find(d=>d.id===id);
  const whole=Number.isFinite(rackY);
  if(!rack||(!whole&&!item))return false;
  const size=whole?{width:.59,height:.28}:deviceResources.find(d=>d.itemId===id)?.dimensions;
  const y=whole?rackHeight(index,rackY):.19+(item.u-1+item.size/2)*.04445;
  const extent=Math.max((size?.width||.48)/Math.max(.15,camera.aspect),size?.height||item.size*.04445);
  beginRackView();stopDrone();stopInput();interruptPresentation();jumpState.reset();
  selected=index;updateSelection(index);
  hasMuseumPointer=false;opts.onDeviceHover?.({visible:false});
  layoutPose={scrollRack:true};isWalking=false;roof.visible=frontWall.visible=false;
  orbit.enabled=true;orbit.enableRotate=false;orbit.maxPolarAngle=Math.PI/2;
  const plane=.579-rackSpace.setback;
  const d=T.MathUtils.clamp(extent/(1.56*Math.tan(Math.PI/9)),.34,.9);
  camera.fov=T.MathUtils.clamp(2*Math.atan(extent/(1.56*d))*180/Math.PI,24,100);
  camera.updateProjectionMatrix();
  orbit.target.set(rack.x,y,rack.z);
  camera.position.set(...world(rack,0,y,plane+d));
  orbit.update();camera.updateMatrixWorld(true);
  opts.onWalk?.(false);notifyRotation();dirty=true;return true;
 }
 function updateRackHover(t){if(t-lastHoverAt<50)return;lastHoverAt=t;let hit=null,lead=null;const aim=lookDrag||isWalking&&!hasMuseumPointer?centerAim:museumPointer;
  if(!placing&&!deviceDrag?.active&&(isWalking||hasMuseumPointer)){camera.updateMatrixWorld(true);hoverRay.setFromCamera(aim,camera);hoverRay.far=isWalking?3:Infinity;const hits=hoverRay.intersectObjects(rackCandidates(),false).filter(interactionNear),closest=hits[0]?.object.userData.rack;
   if(opts.onCablePick&&hasMuseumPointer&&!lookDrag&&!heldPointers.size&&interiorArea==='datacenter')lead=loom.hit(hoverRay,camera,boundsCache.height,hits)[0]||null;
   if(!lead)hit=hits.find(h=>h.object.userData.rack===closest&&h.object.userData.u!==undefined);
  }
  showLead(lead);
  const rack=hit?.object.userData.rack,r=racks[rack],item=r?.items.find(i=>i.u===hit?.object.userData.u),rect=boundsCache;
  opts.onDeviceHover?.(item?{rack,itemId:item.id,u:item.u,visible:true,centered:aim===centerAim,x:(aim.x+1)*rect.width/2,y:(1-aim.y)*rect.height/2,width:rect.width,height:rect.height}:{visible:false});
 }
 function tick(t){if(disposed||document.hidden)return;frame=requestAnimationFrame(tick);pace.sample(t);if(!active){previous=t;return;}if(epoch?.active()){previous=t;settled=t+5000;render(t);return;}settled||=t+6000;if(document.querySelector('dialog[open]')){if(!modalBlocked)opts.onPerformance?.({fps:0,calls:0,quality,paused:'Inspection',scale:resolutionScale});modalBlocked=true;opts.onDeviceHover?.({visible:false});previous=t;perfStart=0;perfFrames=0;return;}if(modalBlocked){modalBlocked=false;previous=t;settled=t+3000;dirty=true;}const dt=previous?Math.min((t-previous)/1000,.05):0;previous=t;if(!perfStart){perfStart=t;perfTicks=perfFrames=0;}perfTicks++;if(t-perfStart>2000){const fps=Math.round(perfFrames*1000/(t-perfStart));opts.onPerformance?.({fps,calls:drawn().calls,triangles:drawn().triangles,quality,scale:resolutionScale});if(adaptiveQuality&&motion&&t>settled&&perfFrames>=perfTicks*.92){const next=adaptRenderBudget(quality,resolutionScale,fps,slowWindows,pace.rate(),adaptiveQuality,pacing);slowWindows=next.slowWindows;if(next.quality!==quality){api.quality(next.quality);opts.onQuality?.(next.quality);}else if(next.scale!==resolutionScale){resolutionScale=next.scale;resize();}}perfFrames=perfTicks=0;perfStart=t;}if(!opts.indoorOnly&&camera.position.x<-7.7&&!museum&&!museumPromise)ensureMuseum().catch(()=>{});if(museum&&(!opts.indoorOnly||interiorArea==='museum')){lastMuseumTick=t;if(museum.update(camera,t,motion,isWalking,hasMuseumPointer&&!lookDrag?museumPointer:isWalking?centerAim:null,camera,hasMuseumPointer&&!lookDrag))dirty=true;const location=buildingAt(camera.position.x,camera.position.z),near=isWalking&&location==='museum'?(museum.find(museum.lightingState().focusedId)||museum.nearest(camera.position)):null;const ls=museum.lightingState(),ambient=isWalking&&location==='museum'?ls.strength*(ls.mode==='studio'?.85:ls.mode==='soft'?.7:1):1;if(ambient!==galleryAmbient){galleryAmbient=ambient;const green=epoch?.year()===2126;hemisphere.intensity=(green?1.04:1.2)*ambient;keyLight.intensity=(green?2.85:2.4)*ambient;fill.intensity=(green?.76:1.1)*ambient;scene.environmentIntensity=(green?.52:.55)*ambient;dirty=true;}if((near?.id||'')!==nearbyId){nearbyId=near?.id||'';opts.onMuseumNear?.(near?{...near.model,exhibitId:near.id}:null);}if(isWalking){const nextZone=location==='museum'?(['datacenter','outdoor'].includes(zoneId)?'power':zoneId):location;if(nextZone!==zoneId){zoneId=nextZone;opts.onMuseumZone?.(nextZone);}}}if(exterior.update(t,motion,camera))dirty=true;if(gardenDoor.update(camera,t))dirty=true;if(stationDoor?.update(camera,t))dirty=true;updateRackHover(t);updateTour(dt);updateDrone(dt);if(transition){transition.time+=dt;const a=Math.min(1,transition.time/.6),ease=a*a*(3-2*a);camera.position.lerpVectors(transition.from,transition.to,ease);orbit.target.lerpVectors(transition.fromTarget,transition.target,ease);orbit.update();dirty=true;if(a===1)transition=null;}rotationIdleFor=Math.max(0,rotationIdleFor-dt);if(!drone&&autoOverview&&motion&&!isWalking&&!placing&&!layoutPose&&!transition&&!heldPointers.size&&!keys.size&&rotationIdleFor===0&&!document.querySelector('dialog[open]')){const offset=camera.position.clone().sub(orbit.target).applyAxisAngle(new T.Vector3(0,1,0),dt*.018);camera.position.copy(orbit.target.clone().add(offset));orbit.update();dirty=true;}if(!placing&&!prayer&&!document.querySelector('dialog[open]')){const forward=(keys.has('KeyW')||keys.has('ArrowUp')?1:0)-(keys.has('KeyS')||keys.has('ArrowDown')?1:0)+touchMove.forward,strafe=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0)+touchMove.strafe;let {dx,dz}=movement(forward,strafe,camera.rotation.y,dt,touchSprint||keys.has('ShiftLeft')||keys.has('ShiftRight'),runMultiplier);if(museum&&isWalking&&!tour&&dt>0){velocity.x=T.MathUtils.damp(velocity.x,dx/dt,10,dt);velocity.z=T.MathUtils.damp(velocity.z,dz/dt,10,dt);dx=Math.abs(velocity.x)<.001?0:velocity.x*dt;dz=Math.abs(velocity.z)<.001?0:velocity.z*dt;}if(dx||dz){if(isWalking){stride(dx,dz,dt,t);}else if(panOverview(camera,orbit.target,forward,strafe,dt,touchSprint||keys.has('ShiftLeft')||keys.has('ShiftRight'))){orbit.update();}dirty=true}if(isWalking){const crouching=touchCrouch||keys.has('KeyC')||keys.has('ControlLeft')||keys.has('ControlRight'),height=sitting?eyeHeight*.55:crouching?1.0:eyeHeight;const location=buildingAt(camera.position.x,camera.position.z),base=T.MathUtils.damp(camera.position.y-jumpState.height,height+groundHeight(camera.position.x,camera.position.z),14,dt),ceiling=location==='outdoor'?outdoorCeiling(camera.position.x,camera.position.z)-base-.2:(location==='museum'?MUSEUM.height:room.height)-base-.2;const y=base+jumpState.step(dt,ceiling);if(Math.abs(camera.position.y-y)>.00001){camera.position.y=y;dirty=true}}}if(motion){if(currentLayer.fiber)movePulses(t);if(epoch?.animate(t)||currentLayer.fiber&&flows.length)dirty=true}if(isWalking&&t-positionUpdate>120){opts.onPosition?.(camera.position.x,camera.position.z,camera.rotation.y);positionUpdate=t}if(isWalking){const near=inTemple(camera.position.x,camera.position.z)||Math.abs(camera.position.x+18)<15&&camera.position.z< -31;updateTempleView(near);const hint=nearPrayer(camera.position.x,camera.position.z);if(hint!==templeHint){templeHint=hint;opts.onTemple?.(hint);}if(prayer){prayer.time+=dt;dirty=true;if(prayer.time>=2){const number=prayer.number;prayer=null;opts.onBlessing?.({number,praying:false});}}}else updateTempleView(false);if(dirty)render(t);else if(finish?.settling()){resting=true;render(t);resting=false;}}
 document.addEventListener('visibilitychange',()=>{heldPointers.clear();cancelAnimationFrame(frame);finishDeviceDrag(true);stopInput();previous=0;pace.pause();settled=perfStart=0;perfFrames=0;if(!document.hidden&&!disposed){dirty=true;frame=requestAnimationFrame(tick)}},{signal:abort.signal});
 const ghost=new T.Mesh(new T.BoxGeometry(.49,1,.5),new T.MeshBasicMaterial({color:0x63d5c2,transparent:true,opacity:.36,depthWrite:false}));ghost.visible=false;scene.add(ghost);
 function landing(clientX,clientY){const b=renderer.domElement.getBoundingClientRect();const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((clientX-b.left)/b.width*2-1,-(clientY-b.top)/b.height*2+1),camera);let nearest=null;for(let i=0;i<racks.length;i++){const r=racks[i],normal=new T.Vector3(0,0,1).applyAxisAngle(new T.Vector3(0,1,0),r.rotation),point=new T.Vector3(...world(r,0,0,.62-rackSpace.setback));if(ray.ray.direction.dot(normal)>=-.01)continue;const hit=ray.ray.intersectPlane(new T.Plane().setFromNormalAndCoplanarPoint(normal,point),new T.Vector3());if(!hit)continue;const p=hit.clone().sub(new T.Vector3(r.x,0,r.z)).applyAxisAngle(new T.Vector3(0,1,0),-r.rotation);if(Math.abs(p.x)>.30||p.y<.19||p.y>.19+(r.units||42)*.04445)continue;const distance=ray.ray.origin.distanceTo(hit);if(!nearest||distance<nearest.distance)nearest={rack:i,u:Math.floor((p.y-.19)/.04445)+1,distance};}return nearest;}
 async function ensureMuseum(){if(museum)return museum;if(museumPromise)return museumPromise;museumPromise=(async()=>{const [{buildMuseumWorld},{default:optics}]=await Promise.all([import('./museum-world.js'),import('./museum-optics.json',{with:{type:'json'}})]);if(disposed)return null;await document.fonts?.ready;if(disposed)return null;museum=buildMuseumWorld({models:devices,optics,loadingManager,station,concrete:envelope.concrete,hallNormal:envelope.floor.material.normalMap,mobile,indoorOnly:opts.indoorOnly,invalidate:()=>{dirty=true}});scene.add(museum.root);museum.quality(quality);if(!opts.indoorOnly){westWall.visible=false;for(const z of [-5.85,5.85])box(.15,room.height,8.3,-room.width/2,room.height/2,z,wall,datacenterRoot||scene);}walkBoxes.push(...museum.obstacles);navBounds=campusBounds();if(opts.indoorOnly)setInteriorRoom(interiorArea);scene.fog.near=38;scene.fog.far=125;opts.onMuseumReady?.({zones:GALLERIES,displays:museum.displays});dirty=true;return museum;})().catch(e=>{museumPromise=null;throw e});return museumPromise;}
 const zonePoint=id=>{const z=GALLERIES.find(z=>z.id===id)||GALLERIES[1];const points={welcome:{x:-39,z:5},library:{x:-22,z:3.1},core:{x:-31,z:-4.6},switch:{x:-22,z:-3.8},access:{x:-13.5,z:-3.8},fiber:{x:-31,z:1.75},power:{x:-13.5,z:3.3},tools:{x:-31,z:5.1},learning:{x:-22,z:5.8},lounge:{x:-17.1,z:7},exit:{x:-10.3,z:10.5},datacenter:{...room.spawn}};return {...points[z.id],id:z.id};};
 function cancelTour(){tour=null;opts.onTour?.(false);}
 async function visitZone(id,firstPerson=true){stopDrone();if(id!=='datacenter'||!opts.indoorOnly)await ensureMuseum();if(disposed)return;if(opts.indoorOnly)setInteriorRoom(id==='datacenter'?'datacenter':'museum');cancelTour();interruptPresentation();placing=false;if(id==='datacenter'&&!firstPerson){walk(false);overview();return;}const desired=standNear(zonePoint(id),walkBoxes,navBounds);if(!desired)return;stopInput();if(firstPerson){if(!isWalking)walk(true);jumpState.reset();camera.position.set(desired.x,eyeHeight,desired.z);camera.rotation.set(0,id==='welcome'?0:id==='datacenter'?0:['lounge','tools','learning','exit'].includes(id)?Math.PI:0,0,'YXZ');roof.visible=frontWall.visible=true;focusWalkInput();}else{if(isWalking)walk(false);overviewMode=true;orbit.target.set(-26,1.2,0);museumFullOverview=true;if(opts.indoorOnly)fitInteriorOverview();else fitMuseumOverview();}zoneId=id;opts.onMuseumZone?.(id);selection.visible=false;dirty=true;}
 async function focusExhibit(id){stopDrone();await ensureMuseum();const d=museum?.find(id);if(!d)return false;museum.activate(id);cancelTour();interruptPresentation();museum.loadModel(d);const pose=standNear(museum.pose(id),walkBoxes,navBounds);if(!pose)return false;if(isWalking){jumpState.reset();camera.position.set(pose.x,eyeHeight,pose.z);camera.lookAt(d.x,d.podiumY+.15,d.z);}else{overviewMode=false;transition={time:0,from:camera.position.clone(),fromTarget:orbit.target.clone(),to:new T.Vector3(pose.x,Math.max(1.25,d.podiumY+.45),pose.z+.5),target:new T.Vector3(d.x,d.podiumY+.12,d.z)};}zoneId=d.zone;opts.onMuseumZone?.(d.zone);dirty=true;return true;}
 async function beginTour(){await visitZone('welcome');const ids=['library','core','switch','access','power','fiber','tools','learning','lounge'];tour={ids,index:0,path:[],wait:0};opts.onTour?.(true);dirty=true;}
 function updateTour(dt){if(!tour||placing||document.querySelector('dialog[open]'))return;if(tour.wait>0){tour.wait-=dt;return;}if(!tour.path.length){if(tour.index>=tour.ids.length){cancelTour();return;}const id=tour.ids[tour.index++],target=standNear(zonePoint(id),walkBoxes,navBounds);tour.path=target?planWalkPath(camera.position,target,walkBoxes,navBounds):[];zoneId=id;opts.onMuseumZone?.(id);if(!tour.path.length){tour.wait=1;return;}}
 const p=tour.path[0],dx=p.x-camera.position.x,dz=p.z-camera.position.z,distance=Math.hypot(dx,dz),step=Math.min(distance,dt*1.8*navSpeed);if(distance<.08){tour.path.shift();if(!tour.path.length)tour.wait=2;return;}const next=walkStep(camera.position,dx/distance*step,dz/distance*step,walkBoxes,navBounds);camera.position.x=next.x;camera.position.z=next.z;const yaw=Math.atan2(-dx,-dz);camera.rotation.y+=Math.atan2(Math.sin(yaw-camera.rotation.y),Math.cos(yaw-camera.rotation.y))*Math.min(1,dt*5);camera.rotation.x=T.MathUtils.damp(camera.rotation.x,0,5,dt);dirty=true;}
 function emitDrone(){opts.onDrone?.(drone?{active:true,index:drone.index,total:DRONE_SHOTS.length,title:DRONE_SHOTS[drone.index].title,note:DRONE_SHOTS[drone.index].note,paused:drone.paused||!motion}: {active:false});}
 function stopDrone(){if(!drone)return;drone=null;emitDrone();dirty=true;}
 function setDroneShot(index,snap=false){if(!drone)return;drone.index=((index%DRONE_SHOTS.length)+DRONE_SHOTS.length)%DRONE_SHOTS.length;drone.elapsed=0;drone.delay=0;drone.suspended=false;drone.blend=snap?0:2.8;drone.from=camera.position.clone();drone.fromTarget=orbit.target.clone();const pose=dronePose(drone.index,camera.aspect,0);if(snap){camera.position.copy(pose.position);orbit.target.copy(pose.target);orbit.update();}emitDrone();dirty=true;}
 async function startDrone(index=0){if(!opts.indoorOnly)await ensureMuseum();if(disposed)return;cancelTour();if(isWalking)walk(false);stopInput();transition=null;layoutPose=null;placing=false;areaOverview=null;overviewMode=museumFullOverview=campusOverviewMode=false;selection.visible=false;roof.visible=frontWall.visible=false;orbit.enabled=true;orbit.enableRotate=true;camera.fov=46;camera.far=400;camera.updateProjectionMatrix();scene.fog.near=85;scene.fog.far=240;autoOverview=false;drone={index:0,elapsed:0,paused:false,delay:0,blend:0,suspended:false};setDroneShot(index,true);notifyRotation();}
 function updateDrone(dt){if(!drone)return;if(!motion||drone.paused||placing||layoutPose||heldPointers.size||keys.size||rotationIdleFor>0||document.querySelector('dialog[open]')){drone.suspended=true;return;}if(drone.delay>0){drone.delay=Math.max(0,drone.delay-dt);return;}if(drone.suspended){drone.suspended=false;drone.blend=2.8;drone.from=camera.position.clone();drone.fromTarget=orbit.target.clone();}drone.elapsed+=dt;const shot=DRONE_SHOTS[drone.index];if(drone.elapsed>=shot.duration){setDroneShot(drone.index+1);return;}const pose=dronePose(drone.index,camera.aspect,drone.elapsed/shot.duration);if(drone.blend>0){drone.blend=Math.max(0,drone.blend-dt);const t=1-drone.blend/2.8,ease=t*t*(3-2*t);camera.position.lerpVectors(drone.from,pose.position,ease);orbit.target.lerpVectors(drone.fromTarget,pose.target,ease);}else{camera.position.copy(pose.position);orbit.target.copy(pose.target);}orbit.update();dirty=true;}

 function setInteriorRoom(id){
  if(!opts.indoorOnly)return;
  showLead(null);interiorArea=id==='museum'?'museum':'datacenter';
  if(datacenterRoot)datacenterRoot.visible=interiorArea==='datacenter';
  if(museum)museum.root.visible=interiorArea==='museum';

  if(interiorArea==='museum')museum?.setYear?.(epoch?.year()||2026);
  renderer.shadowMap.enabled=quality!=='low'&&quality!=='performance';renderer.shadowMap.needsUpdate=true;
  // Restore the original gallery lighting on exit. Both rooms share this renderer.
  const lab=interiorArea==='datacenter';
  galleryAmbient=1;
  keyLight.position.set(lab?1:2,12,lab?1.5:5);
  keyLight.color.setHex(lab?0xf3f8ff:0xfff8ed);keyLight.intensity=lab?1.35:2.4;
  hemisphere.intensity=lab?1.06:1.2;fill.intensity=lab?.74:1.1;
  scene.environmentIntensity=lab?.88:.55;
  scene.background.setHex(lab?0x172633:0x24303c);
  navBounds={regions:[interiorArea==='museum'?{minX:-42.9,maxX:-9.1,minZ:-11.9,maxZ:11.9}:{minX:-8.9,maxX:8.9,minZ:-9.9,maxZ:9.9}]};
  if(epoch){
   epoch.finish();
   epoch.refresh();
  }
  westWall.visible=true;
  dirty=true;
 }
 function fitInteriorOverview(){
  areaOverview=null;campusOverviewMode=museumFullOverview=false;layoutPose=null;overviewMode=true;stopDrone();orbit.enableRotate=true;roof.visible=frontWall.visible=false;
  const min=interiorArea==='museum'?new T.Vector3(-43,0,-12):new T.Vector3(-9,0,-10),max=interiorArea==='museum'?new T.Vector3(-9,5.5,12):new T.Vector3(9,4.2,10);
  camera.fov=46;camera.far=250;camera.updateProjectionMatrix();frameBounds(camera,orbit.target,min,max);orbit.update();scene.fog.near=90;scene.fog.far=220;selection.visible=false;dirty=true;
 }
 if(opts.indoorOnly){
  datacenterRoot=new T.Group();datacenterRoot.name='Preserved Datacenter';
  for(const child of [...scene.children])if(!child.isLight&&!child.isCamera)datacenterRoot.add(child);
  scene.add(datacenterRoot);
  walkBoxes.push({minX:-9.35,maxX:-8.9,minZ:-12,maxZ:12});
  setInteriorRoom('datacenter');

 }
 const api={
  deviceProjection,frontDevice,scrollRackActive:()=>!!layoutPose?.scrollRack&&!isWalking,year:()=>epoch?.year()||2026,
  travelYear(next,instant=false){
   if(!datacenterRoot)return;
   showLead(null);stopInput();stopPresentation();cancelTour();render();
   epoch??=createEpoch({renderer,scene,gallery:()=>interiorArea==='museum'?museum:null,view:finish&&((target,eye)=>finish.into(target,scene,eye)),onYear:syncPonds,onLight:pose=>{lightRoom(0);surveyRoom(pose,true);},onCrossing:opts.onCrossing,root:datacenterRoot,roof,parts:{...envelope,wall,racks,station},keyLight,fill,hemisphere,invalidate:()=>{dirty=true;},lite:mobile||quality==='performance'});
   return epoch.travel(next===2126?2126:2026,camera,instant||!motion);
  },
  finishEpoch(){epoch?.finish()},
  viewStationDoor(){
   if(!stationDoor||placing||epoch?.active())return;
   if(!isWalking)walk(true);
   stopDrone();stopInput();cancelTour();stopPresentation();jumpState.reset();transition=null;
   const point=api.teleport(exit.x,exit.z-4.7);
   if(point)camera.lookAt(exit.x,eyeHeight+.22,exit.z);
   dirty=true;
  },
  onDeck,viewPond(){
   if(epoch?.year()!==2126||epoch.active()||placing)return false;
   if(!isWalking)walk(true);
   cancelTour();stopDrone();stopPresentation();stopInput();jumpState.reset();transition=null;
   const bank=banks[interiorArea];
   camera.rotation.order='YXZ';
   if(onDeck()){
    camera.position.set(bank.wall-bank.side*1.16,eyeHeight,bank.z);
    camera.lookAt(bank.wall-bank.side*4.6,eyeHeight-.15,bank.z);
   }else{
    camera.position.set(bank.deck+bank.side*.46,eyeHeight-.07,bank.z+1.1);
    camera.lookAt(bank.x,-.01,bank.z-.67);
   }
   camera.fov=68;camera.updateProjectionMatrix();focusWalkInput();dirty=true;return true;
  },
  stationStats:()=>({waterTouches,assembled:rackContents.flatMap(c=>c.userData.resources.filter(p=>p.group.getObjectByName('visual-hardware')?.visible).map(p=>p.itemId)),year:epoch?.year()||2026,fish:epoch?.year()===2126?(interiorArea==='museum'?museum?.stats().fish:epoch?.fish()):0}),
  mapObstacles:()=>walkBoxes,sprintSpeed(v){if(v!==undefined)runMultiplier=sprintMultiplier(v);return runMultiplier;},teleport(x,z){
 if(!isWalking||placing||prayer||document.querySelector('dialog[open]'))return null;
 const p=nearestWalkPoint(x,z,(a,b)=>canStand(a,b,walkBoxes,navBounds)&&!opts.stopAtPortal?.(a,b));if(!p)return null;
 stopInput();jumpState.reset();cancelTour();interruptPresentation();transition=null;camera.position.set(p.x,groundHeight(p.x,p.z)+eyeHeight,p.z);dirty=true;opts.onPosition?.(p.x,p.z,camera.rotation.y);return p;
 },sprint(v){touchSprint=!!v;},jump(){if(!isWalking||prayer||placing||document.querySelector('dialog[open]'))return false;cancelTour();jumpState.trigger();dirty=true;return true;},sit(v){sitting=!!v;stopInput();jumpState.reset();cancelTour();dirty=true;},visualStats:()=>({eyeHeight}),interiorRoom:setInteriorRoom,setActive(value){active=value;stopInput();orbit.enabled=active&&!isWalking;if(active){previous=0;resize();dirty=true;}},exitRackView,visitCampus,visitTemple,pray,assetsReady,renderReady(){render();},museumLighting(mode,strength){museum?.lighting(mode,strength);dirty=true;},startDrone,stopDrone,dronePause(value){if(!drone)return;drone.paused=value??!drone.paused;emitDrone();notifyRotation();},droneStep(delta){if(drone)setDroneShot(drone.index+delta);},droneShot(index){if(drone)setDroneShot(index);else return startDrone(index);},galleryPage:(zone,page)=>museum?.page(zone,page),autoQuality:value=>{adaptiveQuality=value?'full':'resolution';slowWindows=0},ensureMuseum,visitZone,focusExhibit,tour:beginTour,stopTour:cancelTour,museumStats:()=>({...museum?.stats(),calls:drawn().calls,triangles:drawn().triangles,shadows:renderer.shadowMap.enabled,geometries:renderer.info?.memory?.geometries||0,textures:renderer.info?.memory?.textures||0}),speed:v=>{navSpeed=T.MathUtils.clamp(Number(v)||1,.5,2)},cancelDeviceDrag:()=>finishDeviceDrag(true),stopPresentation,interruptPresentation,rotateOverview(){if(autoOverview){stopPresentation();return false;}autoOverview=true;areaOverview=null;campusOverviewMode=false;if(drone){drone.paused=false;emitDrone();}if(isWalking)walk(false);notifyRotation();dirty=true;return true;},warmModel(model){for(const info of Object.values(rackDisplayModel(model).images||{})){const key=info.src+JSON.stringify(info.frame||[]);if(faceTextures.has(key))continue;const tex=loader.load(info.src,loaded=>{packDeviceTexture(loaded,info);dirty=true},undefined,()=>{dirty=true});tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;if(info.frame){const [x,y,w,h]=info.frame;tex.repeat.set(w/info.width,h/info.height);tex.offset.set(x/info.width,1-(y+h)/info.height);}faceTextures.set(key,tex);}},routeLength:loom.length,suggestDuct:loom.suggestDuct,syncRacks(){if(rackStructure()!==initialStructure)return false;for(const {pg,idx} of pduGroups)pg.visible=racks[idx].items.length>0;for(let idx=0;idx<racks.length;idx++){const r=racks[idx];rackBadges.set(idx,r);if(rackSignatures[idx]===rackVisualKey(r.items))continue;const old=rackContents[idx];old.removeFromParent();if(closeRack===old)closeRack=null;for(const res of old.userData.resources){res.dispose();const at=deviceResources.indexOf(res);if(at>=0)deviceResources.splice(at,1);}for(let j=pickables.length-1;j>=0;j--)if(pickables[j].userData.rack===idx&&pickables[j].userData.u!==undefined)pickables.splice(j,1);for(let j=uLabels.length-1;j>=0;j--)if(uLabels[j].rack===idx)uLabels.splice(j,1);drawContents(r,idx,rackGroups[idx]);}loom.rebuild();renderer.shadowMap.needsUpdate=true;dirty=true;return true;},quality(v){quality=['performance','low','balanced','high','ultra'].includes(v)?v:'balanced';resolutionScale=1;museum?.quality(quality);exterior.quality(quality);renderer.shadowMap.enabled=quality!=='low'&&quality!=='performance';renderer.shadowMap.needsUpdate=true;finish?.shade(renderer.shadowMap.enabled);resize();},layout(){if(!racks[selected])return false;if(layoutPose){exitRackView();return false;}beginRackView();interruptPresentation();overviewMode=false;layoutPose={scrollRack:true};orbit.maxPolarAngle=Math.PI/2;updateSelection(selected);isWalking=false;roof.visible=frontWall.visible=false;if(prayer){prayer=null;opts.onBlessing?.({cancelled:true});}orbit.enabled=true;orbit.enableRotate=false;opts.onWalk?.(false);const r=racks[selected];if(!r)return false;const y=.19+(r.units||42)*.04445/2;orbit.target.set(r.x,y,r.z);camera.position.copy(orbit.target.clone().add(new T.Vector3(0,0,2.4).applyAxisAngle(new T.Vector3(0,1,0),r.rotation)));camera.fov=46;camera.updateProjectionMatrix();orbit.update();dirty=true;return true;},landing,placement(v){if(v){interruptPresentation();overviewMode=false;}placing=v;stopInput();orbit.enabled=!isWalking&&!v;if(!v)ghost.visible=false;dirty=true},ghost(hit,height=1,valid=true){powerRackOverride=hit?.rack??null;ghost.visible=!!hit;if(hit){const r=racks[hit.rack];ghost.position.set(...world(r,0,.19+(hit.u-1+height/2)*.04445,.36-rackSpace.setback));ghost.rotation.y=r.rotation;ghost.scale.y=height*.04445;ghost.material.color.set(valid?0x63d5c2:0xf17373);}dirty=true},pauseWalkInput(){stopInput()},isWalking(){return isWalking},crouch(v){touchCrouch=v},snapshot(){return {jump:jumpState.snapshot(),rackEditing:selection.visible,position:camera.position.toArray(),rotation:camera.rotation.toArray(),target:orbit.target.toArray(),fov:camera.fov,walking:isWalking,selected,museum:!!museum,zone:zoneId,autoRotate:autoOverview,overviewMode,campusOverviewMode,museumFullOverview,areaOverview,museumLight:museum?.lightingState(),drone:drone?{index:drone.index,elapsed:drone.elapsed,paused:drone.paused}:null}},restore(v){if(!v||disposed)return;if(v.museum&&!museum)return ensureMuseum().then(()=>api.restore(v));interruptPresentation();autoOverview=v.autoRotate===true;overviewMode=!!v.overviewMode;areaOverview=CAMPUS_DESTINATIONS.some(a=>a.id===v.areaOverview)?v.areaOverview:null;campusOverviewMode=!!v.campusOverviewMode;museumFullOverview=!!v.museumFullOverview;isWalking=v.walking;jumpState.reset(v.jump?.height,v.jump?.velocity);orbit.enabled=!isWalking;roof.visible=frontWall.visible=isWalking;camera.position.fromArray(v.position);camera.rotation.fromArray(v.rotation);camera.fov=v.fov;camera.updateProjectionMatrix();orbit.target.fromArray(v.target);selected=Math.min(v.selected,racks.length-1);if(v.rackEditing&&racks[selected])updateSelection(selected);else selection.visible=false;if(v.museumLight)museum?.lighting(v.museumLight.mode,v.museumLight.strength);if(!isWalking)orbit.update();if(v.drone&&!isWalking){drone={...v.drone,delay:0,blend:0,suspended:true};emitDrone();}else stopDrone();opts.onWalk?.(isWalking);notifyRotation();dirty=true},select:focus,overview(){clearRackSelection();if(isWalking)walk(false);else overview()},view(side){const r=racks[selected];if(!r)return;beginRackView();if(isWalking)walk(false);areaOverview=null;campusOverviewMode=museumFullOverview=overviewMode=false;layoutPose=null;orbit.enableRotate=true;updateSelection(selected);roof.visible=frontWall.visible=false;interruptPresentation();const target=new T.Vector3(r.x,1.15,r.z),v=new T.Vector3(0,.12,side==='front'?2.3:-2.3).applyAxisAngle(new T.Vector3(0,1,0),r.rotation);orbit.target.copy(target);camera.position.copy(target.clone().add(v));orbit.update();dirty=true},zoom(f){interruptPresentation();overviewMode=false;if(isWalking){camera.fov=T.MathUtils.clamp(camera.fov*f,25,85);camera.updateProjectionMatrix();}else{const v=camera.position.clone().sub(orbit.target);v.setLength(T.MathUtils.clamp(v.length()*f,orbit.minDistance,orbit.maxDistance));camera.position.copy(orbit.target).add(v);orbit.update();}dirty=true},layer:changeLayer,motion(v){motion=v;emitDrone();notifyRotation();dirty=true},walk,focusWalkInput,interact(){if(isWalking){if(nearPrayer(camera.position.x,camera.position.z))pray();else pick(0,0,true);}},touch(forward,strafe){touchMove.forward=forward;touchMove.strafe=strafe},failure(v){power.traverse(o=>{if(o.isMesh&&o.userData.feed==='A')o.material=v?mat('#5c5651',.03,.7):mat('#bd813d')});dirty=true},dispose(){if(disposed)return;disposed=true;if(prayer)opts.onBlessing?.({cancelled:true});opts.onDeviceHover?.({visible:false});for(const done of assetWaiters.splice(0))done();loom.dispose();epoch?.dispose();station.dispose();exterior.dispose();museum?.dispose();field.dispose();keyLight.shadow.map?.dispose();cancelAnimationFrame(frame);abort.abort();ro.disconnect();stopInput();orbit.dispose();const gs=new Set(Object.values(geos)),ms=new Set(Object.values(mats));scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)gs.add(o.geometry);if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>ms.add(m))});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());deviceResources.forEach(r=>r.dispose());faceTextures.forEach(t=>t.dispose());envTarget.dispose();roomLight.dispose();finish?.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}};
 changeLayer(currentLayer);resize();render();frame=requestAnimationFrame(tick);return api;
}
