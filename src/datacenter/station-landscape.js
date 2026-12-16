import * as T from 'three';
import {opposite} from '../../station/src/canopy.ts';

// One draw per structure, including the small details along the track.
function structure(parent,name){
 const rows=[];
 function box(x,y,z,w,h,d,color,angle=0){
  const m=new T.Matrix4().makeRotationZ(angle).scale(new T.Vector3(w,h,d));
  rows.push([m.setPosition(x,y,z),new T.Color(color)]);
 }
 function finish(){
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.73}),rows.length);
  rows.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
  mesh.name=name;mesh.receiveShadow=true;mesh.castShadow=true;parent.add(mesh);
  return mesh;
 }
 return {box,finish};
}

function landscape(parent,maps,height=-.65){
 // Sink the continuous forest floor below the pond bed and wrap it around
 // the cutaway so even oblique views can't expose the panorama's nadir.
 const texture=maps.forest.clone();
 texture.repeat.set(24,24);texture.needsUpdate=true;
 const terrain=new T.Mesh(new T.PlaneGeometry(148,148),new T.MeshStandardMaterial({map:texture,color:0x879877}));
 terrain.rotation.x=-Math.PI/2;terrain.position.y=height;terrain.receiveShadow=true;
 parent.add(terrain);
 return texture;
}

export function stationPerimeter(root,maps,add){
 const texture=landscape(root,maps);
 const {box,finish}=structure(root,'ฐานสถานีและทางเดินรอบศูนย์ข้อมูล');
 box(0,-.43,0,18.12,.56,20.12,0x48524e);
 // The pond path used to sit below the doorway. Tie both ends into the quay.
 for(const side of [-1,1]){
  box(0,-.31,side*11.08,22,.54,2.18,0x868b81);
  for(const offset of [10.25,11.93])box(0,-.028,side*offset,22,.026,.085,0xc0ad72);
  box(0,.44,side*12.09,22,.06,.07,0x324447);
  box(0,.96,side*12.09,22,.07,.08,0x405452);
  for(let x=-10;x<=10;x+=2)box(x,.46,side*12.09,.065,1.04,.07,0x374441);
  for(let x=-16;x<=16;x+=4){
   add('garden',x,-.59,side*13.18,0,2.7,2.8,2);
   add('sapling',x,-.63,side*(16+Math.sin(x)),x,.94);
  }
  for(let i=-3;i<=3;i++){
   const x=i*6;
   add('tree',x,-.65,side*(22+Math.sin(i)*2),i,1.4);
   add('garden',x,-.58,side*19,0,4,2,3);
  }
 }
 box(-10,-.32,0,2,.56,20,0x747e73);
 for(const [z,length] of [[-6.5,7],[9.5,1]])box(10,-.32,z,2,.56,length,0x747e73);
 // Use the source station's actual opposite platform, including its
 // suspended name boards, columns and tactile paving. Batch repeated parts.
 const other=opposite(new T.Group(),new T.MeshStandardMaterial({map:maps.worn,color:0xe4e2d4}));
 other.position.set(19.03,0,3);
 other.rotation.y=Math.PI;
 other.updateMatrixWorld(true);
 const batches=new Map(),signs=new Set();
 other.traverse(o=>{
  if(!o.isMesh)return;
  const key=o.geometry.uuid+o.material.uuid;
  if(!batches.has(key))batches.set(key,[]);
  batches.get(key).push(o);
  if(o.material.map?.isCanvasTexture)signs.add(o.material.map);
 });
 for(const parts of batches.values()){
  const mesh=new T.InstancedMesh(parts[0].geometry,parts[0].material,parts.length);
  parts.forEach((part,i)=>mesh.setMatrixAt(i,part.matrixWorld));
  mesh.receiveShadow=true;root.add(mesh);
 }
 for(let z=-20;z<=20;z+=5)add('curtain',15.32,3.74,z,0,1,1.3,2.2);
 for(let z=-21;z<=21;z+=3){
  add('tree',-16+Math.sin(z),-.64,z,z,1.15);
  add('garden',-13,-.59,z,Math.PI/2,2.3,2,3);
 }
 finish();return ()=>{texture.dispose();signs.forEach(t=>t.dispose())};
}
