import {createRenderer} from './renderer-init.js';
import {viewerFPS} from './fps.js';
import {pixelRatioBudget} from './render-budget.js';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {createDeviceModel} from './device-model.js';
import {interfaceSide,rackRotation,rackDisplayModel} from './device-orientation.js';
import {fitDeviceCamera} from './viewer-fit.js';
export function createViewerScene(host,{model,boards,x4,dwdm,units=42,items=[],models=[],onPick=()=>{},onLanding=()=>{},rack=false}={}){
 const {renderer,reduced}=createRenderer(options=>new T.WebGLRenderer(options),{antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,reduced?1:1.75));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=rack?1.15:.9;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;host.append(renderer.domElement);
 const scene=new T.Scene();
 let studio;
 if(rack)scene.background=new T.Color('#e4e9ed');
 else{
  // One static softbox backdrop. Keep the actual front and rear artwork color-neutral.
  const c=document.createElement('canvas');c.width=1024;c.height=768;
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(510,450,40,510,450,680);
  const green=document.body.dataset?.year==='2126';
  g.addColorStop(0,green?'#668577':'#577482');g.addColorStop(.6,green?'#243f3a':'#243d50');g.addColorStop(1,green?'#0c1d1a':'#0b1d2a');
  ctx.fillStyle=g;ctx.fillRect(0,0,1024,768);
  studio=new T.CanvasTexture(c);studio.colorSpace=T.SRGBColorSpace;scene.background=studio;
 }
 const env=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer),target=pm.fromScene(env,.04);scene.environment=target.texture;scene.environmentIntensity=rack?.8:.45;env.dispose();pm.dispose();
 scene.add(new T.HemisphereLight(0xffffff,0x495662,rack?2:.75));const key=new T.DirectionalLight(0xfffaf2,rack?3:1.5);key.position.set(2,4,3);scene.add(key);const fill=new T.DirectionalLight(rack?0xd5e9ff:0xe7eff7,rack?1.5:.6);fill.position.set(-2,1,-2);scene.add(fill);
 const camera=new T.PerspectiveCamera(35,1,.005,30),controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.minDistance=.08;controls.maxDistance=10;controls.maxPolarAngle=Math.PI;controls.enablePan=true;
 const resources=[],extra=[],pickables=[];let live=true,dirty=true,raf=0,auto=false,autoFit=true,interacting=false,prev=0,dragStart=null,center=new T.Vector3(),frontLocked=false,viewport={};
 const invalidate=()=>{dirty=true;renderer.shadowMap.needsUpdate=true};controls.addEventListener('change',()=>{dirty=true});controls.addEventListener('start',()=>{interacting=true;autoFit=false});controls.addEventListener('end',()=>{interacting=false;prev=performance.now()});
 function solid(w,h,d,x,y,z,color){const geo=new T.BoxGeometry(w,h,d),mat=new T.MeshStandardMaterial({color,roughness:.4,metalness:.6}),m=new T.Mesh(geo,mat);m.position.set(x,y,z);scene.add(m);extra.push(m);return m;}
 const ghost=solid(.482,.04445,.025,0,0,.62,0x38b8a6);ghost.material.transparent=true;ghost.material.opacity=.45;ghost.visible=false;
 if(!rack){const object=createDeviceModel(rackDisplayModel(model),{invalidate,preserveFaceColors:true,boards,x4,dwdm});resources.push(object);scene.add(object.group);}
 else{const height=units*.04445;center.y=height/2;for(const x of [-.27,.27])solid(.025,height+.1,.04,x,height/2,.56,0x606e79);for(const y of [-.035,height+.035])solid(.58,.035,1.12,0,y,0,0x273640);for(const x of [-.3,.3])solid(.02,height+.1,1.12,x,height/2,0,0x29353e);
  for(let u=1;u<=units;u++)solid(.52,.001,.01,0,(u-1)*.04445,.57,0x93a1ac);
  for(const item of items){const m=models.find(m=>m.id===(item.modelId||item.accessoryId));if(m){const object=createDeviceModel(rackDisplayModel(m),{invalidate,detail:false,boards:item.boards,x4:item.x4,dwdm:item});resources.push(object);object.group.rotation.y=rackRotation(m);object.group.position.set(0,(item.u-1+item.height/2)*.04445,.55-object.dimensions.depth/2);object.group.userData.itemId=item.id;object.group.traverse(o=>{if(o.isMesh){o.userData.itemId=item.id;pickables.push(o)}});scene.add(object.group)}else{const block=solid(.48,item.height*.04445-.003,.05,0,(item.u-1+item.height/2)*.04445,.525,0x34434c);block.userData.itemId=item.id;pickables.push(block)}}
 }
 const fitBounds=new T.Box3();scene.updateMatrixWorld(true);for(const resource of resources)fitBounds.union(new T.Box3().setFromObject(resource.group));for(const mesh of extra)if(mesh!==ghost)fitBounds.union(new T.Box3().setFromObject(mesh));
 center.copy(fitBounds.getCenter(new T.Vector3()));controls.minDistance=Math.max(.003,fitBounds.getSize(new T.Vector3()).length()*.08);controls.maxDistance=Math.max(10,fitBounds.getSize(new T.Vector3()).length()*12);
 const stage=rack?null:groundStage(scene,fitBounds,key,resources,document.body?.dataset?.year==='2126');
 function fit(dir=camera.position.clone().sub(controls.target)){if(dir.lengthSq()<.000001)dir.set(1,.65,1.4);autoFit=true;center.copy(fitDeviceCamera(camera,fitBounds,dir,viewport));controls.target.copy(center);controls.update();invalidate();}
 function view(side='perspective'){if(side==='interfaces')side=model?interfaceSide(model):'front';frontLocked=side==='place';controls.enableRotate=!frontLocked;const dir=side==='rear'?new T.Vector3(0,.02,-1):side==='left'?new T.Vector3(-1,.02,0):side==='right'?new T.Vector3(1,.02,0):side==='top'?new T.Vector3(0,1,.0001):side==='bottom'?new T.Vector3(0,-1,.0001):side==='front'||side==='place'?new T.Vector3(0,0,1):new T.Vector3(1,.65,1.4);fit(dir);}
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,0,1),-.575);
 function project(x,y){const b=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new T.Vector2((x-b.left)/b.width*2-1,-(y-b.top)/b.height*2+1),camera);const point=ray.ray.intersectPlane(plane,new T.Vector3());if(!point||Math.abs(point.x)>.29||point.y<0||point.y>units*.04445)return null;return Math.max(1,Math.min(units,Math.floor(point.y/.04445)+1))}
 const abort=new AbortController(),on=(t,k,f)=>t.addEventListener(k,f,{signal:abort.signal});
 on(renderer.domElement,'pointerdown',e=>{dragStart={x:e.clientX,y:e.clientY}});on(renderer.domElement,'pointerup',e=>{if(!dragStart||Math.hypot(e.clientX-dragStart.x,e.clientY-dragStart.y)>5)return;dragStart=null;if(frontLocked){const u=project(e.clientX,e.clientY);if(u)onLanding(u);return;}const b=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1),camera);const hit=ray.intersectObjects(pickables,false)[0];if(hit)onPick(hit.object.userData.itemId)});
 function resize(){const b=host.getBoundingClientRect(),width=Math.max(1,b.width),height=Math.max(1,b.height),parent=host.parentElement;let top=16,bottom=16;for(const selector of ['.dv-floating-tag','.dv-views','.dv-help']){const r=parent?.querySelector(selector)?.getBoundingClientRect();if(!r?.height)continue;if(selector==='.dv-floating-tag')top=Math.max(top,r.bottom-b.top+12);else bottom=Math.max(bottom,b.bottom-r.top+12);}top=Math.min(top,height*.2);viewport={width,height,top,bottom:Math.min(bottom,Math.max(0,height-top-32)),left:Math.min(20,width*.1),right:Math.min(20,width*.1)};if(document.body?.classList?.contains('performance-mode'))renderer.setPixelRatio(pixelRatioBudget('performance',width,height,devicePixelRatio));renderer.setSize(width,height,false);camera.aspect=width/height;camera.setViewOffset(width,height,0,(viewport.bottom-viewport.top)/2,width,height);camera.updateProjectionMatrix();if(autoFit)fit();invalidate()}
 const observer=new ResizeObserver(resize);observer.observe(host);
 const meter=host.classList?.contains('dv-canvas')?viewerFPS(host):null;
 function tick(t){if(!live||document.hidden)return;raf=requestAnimationFrame(tick);if(auto&&!interacting){const dt=Math.min((t-prev)/1000,.04),v=camera.position.clone().sub(controls.target);v.applyAxisAngle(new T.Vector3(0,1,0),dt*.22);if(autoFit)fit(v);else{camera.position.copy(controls.target).add(v);controls.update();}dirty=true}prev=t;meter?.tick(t,dirty,renderer.info.render.calls);if(dirty){resources.forEach(r=>r.refine?.());if(renderer.shadowMap.needsUpdate)stage?.refresh(renderer);renderer.render(scene,camera);dirty=false}}
 on(document,'visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden&&live){prev=performance.now();raf=requestAnimationFrame(tick)}});
 resize();view(model&&model.category!=='optic'?'interfaces':'perspective');raf=requestAnimationFrame(tick);
 return {async capture(){
  let timeout;const loaded=await Promise.race([Promise.all(resources.map(r=>r.ready)),new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('โหลดภาพ 3D นานเกินไป กรุณาลองอีกครั้ง')),20000)})]).finally(()=>clearTimeout(timeout));if(loaded.some(v=>v===false))throw Error('โหลดภาพอุปกรณ์ 3D ไม่ครบ กรุณาลองอีกครั้ง');resources.forEach(r=>r.refine?.());
  resize();camera.clearViewOffset();const reportCenter=new T.Vector3(0,units*.04445/2,0);camera.position.copy(rackCapturePosition(units,camera.aspect,camera.fov,reportCenter));controls.target.copy(reportCenter);controls.update();renderer.render(scene,camera);const image=renderer.domElement.toDataURL('image/png');if(autoFit)fit();return image;
 },view,fit,rotate(v){auto=v;prev=performance.now()},zoom(f){autoFit=false;camera.position.sub(controls.target).multiplyScalar(f).add(controls.target);controls.update();invalidate()},landing:project,ghost(u,height,valid=true){ghost.visible=u!==null;if(u!==null){ghost.scale.y=height;ghost.position.y=(u-1+height/2)*.04445;ghost.material.color.set(valid?0x2cba9a:0xe46161)}invalidate()},dispose(){if(!live)return;live=false;meter?.dispose();cancelAnimationFrame(raf);abort.abort();observer.disconnect();controls.dispose();resources.forEach(r=>r.dispose());extra.forEach(m=>{m.geometry.dispose();m.material.dispose()});target.dispose();studio?.dispose();stage?.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}};
}

export function rackCapturePosition(units,aspect,fov=35,center=new T.Vector3(0,units*.04445/2,0)){const height=units*.04445,dir=new T.Vector3(.65,.25,1.8).normalize(),right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),dir).normalize(),up=new T.Vector3().crossVectors(dir,right),tanV=Math.tan(fov*Math.PI/360),tanH=tanV*aspect;let distance=0;
  for(const x of [-.33,.33])for(const y of [-.06,height+.06])for(const z of [-.58,.62]){const q=new T.Vector3(x,y,z).sub(center);distance=Math.max(distance,q.dot(dir)+Math.abs(q.dot(right))/tanH,q.dot(dir)+Math.abs(q.dot(up))/tanV)}
  return center.clone().addScaledVector(dir,distance*1.12);}

// A softbox floor below the device: a pool of light, the shadow of the key
// light, and a tight contact shadow. It faces up only, so the underside of a
// device can still be inspected from below.
function groundStage(scene,bounds,key,resources,green){
 const size=bounds.getSize(new T.Vector3()),centre=bounds.getCenter(new T.Vector3()),reach=Math.max(size.x,size.z,size.y),radius=size.length()/2;
 const y=bounds.min.y-Math.max(.00004,reach*.0012),owned=[];
 function sheet(w,d,draw,order){
  const c=document.createElement('canvas');c.width=c.height=256;draw(c.getContext('2d'));
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  const material=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}),mesh=new T.Mesh(new T.PlaneGeometry(w,d),material);
  mesh.rotation.x=-Math.PI/2;mesh.position.set(centre.x,y,centre.z);mesh.renderOrder=order;mesh.raycast=()=>{};scene.add(mesh);owned.push(map,material,mesh.geometry);return mesh;
 }
 const wide=reach*5.2;
 sheet(wide,wide,ctx=>{
  const g=ctx.createRadialGradient(128,128,0,128,128,128),tint=green?'190,222,200':'176,206,226';
  for(const [at,a] of [[0,.34],[.22,.27],[.5,.1],[.78,.022],[1,0]])g.addColorStop(at,`rgba(${tint},${a})`);
  ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
 },-3);
 // Look up from the floor once: what touches it is dark, what floats a little
 // higher fades. This follows the real outline, a coil as well as a chassis.
 const spread=Math.min(reach*.2,.09),lens=new T.OrthographicCamera(-size.x/2-spread,size.x/2+spread,size.z/2+spread,-size.z/2-spread,0,Math.max(size.y*.45,spread*.5));
 lens.up.set(0,0,-1);lens.position.set(centre.x,y,centre.z);lens.lookAt(centre.x,y+1,centre.z);lens.updateMatrixWorld();
 const print=new T.WebGLRenderTarget(256,256),near=new T.MeshDepthMaterial();
 const w=size.x+spread*2,d=size.z+spread*2;
 const contact=new T.Mesh(new T.PlaneGeometry(w,d),new T.ShaderMaterial({
  transparent:true,depthWrite:false,toneMapped:false,
  uniforms:{print:{value:print.texture},view:{value:new T.Matrix4().multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse)},span:{value:new T.Vector2(spread/w,spread/d)}},
  vertexShader:'uniform mat4 view;varying vec2 at;varying vec2 rim;void main(){vec4 p=modelMatrix*vec4(position,1.);at=(view*p).xy*.5+.5;rim=uv;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:`uniform sampler2D print;uniform vec2 span;varying vec2 at;varying vec2 rim;
   void main(){
    float dark=0.,sum=0.,turn=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    for(int i=0;i<36;i++){
     float r=sqrt((float(i)+.5)/36.),a=float(i)*2.39996+turn,w=1.-r*.72;
     dark+=w*texture2D(print,at+vec2(cos(a),sin(a))*r*span*.8).r;sum+=w;
    }
    vec2 edge=min(rim,1.-rim)/span;
    gl_FragColor=vec4(.004,.012,.02,.92*pow(dark/sum,.8)*smoothstep(0.,.35,min(edge.x,edge.y)));
   }`
 }));
 contact.rotation.x=-Math.PI/2;contact.position.set(centre.x,y,centre.z);contact.renderOrder=-1;contact.raycast=()=>{};scene.add(contact);
 owned.push(print,near,contact.geometry,contact.material);
 const ground=new T.Mesh(new T.PlaneGeometry(wide,wide),new T.ShadowMaterial({color:0x02080d,opacity:.4,depthWrite:false}));
 ground.rotation.x=-Math.PI/2;ground.position.set(centre.x,y,centre.z);ground.receiveShadow=true;ground.renderOrder=-2;ground.raycast=()=>{};scene.add(ground);owned.push(ground.geometry,ground.material);
 key.position.set(.62,1.5,.78).normalize().multiplyScalar(radius*6).add(centre);key.target.position.copy(centre);scene.add(key.target);
 key.castShadow=true;key.shadow.mapSize.setScalar(2048);key.shadow.radius=5;key.shadow.bias=-.0006;key.shadow.normalBias=radius*.004;
 Object.assign(key.shadow.camera,{left:-radius*2.1,right:radius*2.1,top:radius*2.1,bottom:-radius*2.1,near:radius,far:radius*12});
 for(const resource of resources)resource.group.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.castShadow=o.receiveShadow=true;});
 const floor=scene.children.filter(o=>o.renderOrder<0&&o.isMesh),clear=new T.Color();
 function refresh(renderer){
  if(!renderer.setRenderTarget)return;
  const background=scene.background,alpha=renderer.getClearAlpha();renderer.getClearColor(clear);
  floor.forEach(o=>o.visible=false);scene.background=null;scene.overrideMaterial=near;renderer.setClearColor(0,0);
  const shadows=renderer.shadowMap.enabled;renderer.shadowMap.enabled=false;
  renderer.setRenderTarget(print);renderer.render(scene,lens);renderer.setRenderTarget(null);
  renderer.shadowMap.enabled=shadows;renderer.setClearColor(clear,alpha);
  floor.forEach(o=>o.visible=true);scene.background=background;scene.overrideMaterial=null;
 }
 return {refresh,dispose(){owned.forEach(o=>o.dispose());key.shadow.map?.dispose();}};
}
