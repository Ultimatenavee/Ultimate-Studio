import * as T from 'three';

// A simple ESD work suit. Keep collision, gait timing and camera in the shared controller.
export function technician(scene){
 const body=new T.Group();body.name='Datacenter technician';body.visible=false;scene.add(body);
 const navy=new T.MeshStandardMaterial({color:0x1c3449,roughness:.79});
 const charcoal=new T.MeshStandardMaterial({color:0x13202b,roughness:.8});
 const helmet=new T.MeshStandardMaterial({color:0xe0ebed,roughness:.33});
 const band=new T.MeshStandardMaterial({color:0x59c6d6,roughness:.45});
 const skin=new T.MeshStandardMaterial({color:0xb47e60,roughness:.81});
 const ball=new T.SphereGeometry(1,16,10),tube=new T.CapsuleGeometry(.5,1,4,10);
 function part(parent,material,x,y,z,w,h,d,shape=ball){
  const mesh=new T.Mesh(shape,material);
  mesh.position.set(x,y,z);mesh.scale.set(w,h,d);parent.add(mesh);return mesh;
 }
 const hip=new T.Group();body.add(hip);
 part(hip,navy,0,.29,0,.425,.35,.283,tube);
 part(hip,charcoal,0,.08,0,.222,.069,.15);
 part(hip,band,0,.39,0,.218,.025,.145);
 part(hip,skin,0,.721,0,.122,.161,.137);
 part(hip,charcoal,0,.735,.04,.127,.143,.113);
 part(hip,helmet,0,.833,0,.153,.108,.164);
 part(hip,helmet,0,.805,-.028,.171,.02,.207);
 part(hip,band,0,.835,0,.155,.017,.167);
 const limbs=[];
 for(const side of [-1,1]){
  const leg=new T.Group(),knee=new T.Group(),arm=new T.Group();
  hip.add(leg,arm);leg.add(knee);
  leg.position.set(side*.109,0,0);knee.position.y=-.37;arm.position.set(side*.232,.48,0);
  part(leg,navy,0,-.166,0,.186,.25,.2,tube);
  part(knee,navy,0,-.163,0,.145,.246,.17,tube);
  part(knee,charcoal,0,-.362,-.046,.097,.078,.158);
  part(arm,navy,0,-.24,0,.135,.327,.145,tube);
  part(arm,band,0,-.21,0,.07,.026,.075);
  part(arm,skin,0,-.58,0,.065,.089,.056);
  limbs.push({side,leg,knee,arm});
 }
 return {get visible(){return body.visible},hide(){body.visible=false;},pose(position,yaw,height,stride,sit,duck,distance){
  body.visible=distance>.65;if(!body.visible)return;
  body.position.copy(position);body.rotation.y=yaw;
  body.scale.setScalar(height/(duck?1.2:1.78));
  hip.position.y=sit?.405:duck?.5:.811+Math.abs(stride)*.022;
  for(const {side,leg,knee,arm} of limbs){
   const step=side*stride;
   leg.rotation.x=sit?1.55:duck?1.12:step*.47;
   knee.rotation.x=sit?-1.55:duck?-1.77:-Math.max(0,step)*.48;
   arm.rotation.x=sit?.85:duck?.55:-step*.38;
  }
 },dispose(){body.removeFromParent();for(const o of [ball,tube,navy,helmet,band,charcoal,skin])o.dispose();}};
}

export function followTechnician(scene,blockers){
 const person=technician(scene),previous=new T.Vector3(),target=new T.Vector3(),position=new T.Vector3();
 const follow=new T.PerspectiveCamera(),ray=new T.Raycaster(),offset=new T.Vector3();
 let mode='first',initialized=false,renderCamera=null,moving=false,heading=0,distance=0,zoomScale=1;
 function setMode(value){mode=value==='third'?'third':'first';person.hide();initialized=false;}
 function update(camera,{walking,time=0,eyeHeight=1.5,ground=0,motion=true,crouching=false,sitting=false}={}){
  const dx=camera.position.x-previous.x,dz=camera.position.z-previous.z;
  moving=!sitting&&initialized&&Math.hypot(dx,dz)>.0001&&Math.hypot(dx,dz)<1;
  if(!initialized||Math.hypot(dx,dz)>=1)heading=camera.rotation.y;else if(moving)heading=Math.atan2(-dx,-dz);
  previous.copy(camera.position);initialized=true;
  person.hide();renderCamera=camera;if(!walking||mode!=='third')return camera;
  const height=eyeHeight*1.04*(!sitting&&crouching?.68:1),base=sitting?ground:Math.max(ground,camera.position.y-eyeHeight*(crouching?.65:1));
  position.set(camera.position.x,base+.018,camera.position.z);
  target.copy(camera.position);target.y=base+height*(sitting?.36:.65);
  const pitch=T.MathUtils.clamp(.28-camera.rotation.x,-.12,.85),length=(eyeHeight<1.2?2.8:3.4)*zoomScale;
  offset.set(Math.sin(camera.rotation.y)*Math.cos(pitch),Math.sin(pitch),Math.cos(camera.rotation.y)*Math.cos(pitch)).multiplyScalar(length);
  ray.set(target,offset.clone().normalize());ray.near=.05;ray.far=length;
  const hit=ray.intersectObjects(blockers(),false).find(h=>{const m=h.object.material;return h.object.visible&&(!m?.transparent||m.opacity>.35)&&!h.object.userData.cameraIgnore;});
  distance=hit?Math.max(.18,hit.distance-.22):length;
  follow.copy(camera,false);follow.position.copy(target).addScaledVector(offset.normalize(),distance);follow.position.y=Math.max(ground+.25,follow.position.y);follow.lookAt(target.clone().add(new T.Vector3(0,height*.32,0)));follow.updateMatrixWorld(true);
  person.pose(position,heading,height,motion&&moving?Math.sin(time*.011):0,sitting,crouching&&!sitting,distance);
  renderCamera=follow;return follow;
 }
 return {setMode,update,zoom(f){if(Number.isFinite(f)&&f>0)zoomScale=T.MathUtils.clamp(zoomScale*f,.4,3);},
  camera:()=>renderCamera,mode:()=>mode,stats:()=>({mode,visible:person.visible,moving,distance,zoomScale,position:position.toArray()}),
  dispose:()=>person.dispose()};
}
