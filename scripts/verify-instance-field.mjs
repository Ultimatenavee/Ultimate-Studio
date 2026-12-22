import assert from 'node:assert/strict';
import * as T from 'three';
import {instanceField,sizeClass,SIZE_CLASSES} from '../src/datacenter/instance-field.js';

// Merging must change how parts are submitted, never where they are or how they look.
const root=new T.Group(),shelf=new T.Group(),power=new T.Group();root.add(shelf,power);shelf.position.set(3,0,-2);shelf.rotation.y=Math.PI;
const red=new T.MeshStandardMaterial({color:0xaa2211,roughness:.3,metalness:.7}),blue=new T.MeshStandardMaterial({color:0x1133aa,roughness:.8,metalness:.1});
const glass=new T.MeshStandardMaterial({transparent:true,opacity:.2}),print=new T.MeshStandardMaterial({map:new T.Texture()});
const add=(parent,geometry,material,x,y,z)=>{const m=new T.Mesh(geometry,material);m.position.set(x,y,z);parent.add(m);return m;};
const pick=add(shelf,new T.BoxGeometry(.44,.04,.6),red,0,1,.1);pick.userData.u=7;
const small=add(shelf,new T.BoxGeometry(.004,.002,.004),blue,.1,1,.4);
const big=add(shelf,new T.BoxGeometry(1,2,.03),blue,0,1,0);
const strip=add(power,new T.BoxGeometry(.04,1.7,.05),red,0,1,0);
const pane=add(shelf,new T.BoxGeometry(1,1,1),glass,0,0,0),face=add(shelf,new T.PlaneGeometry(.4,.04),print,0,1,.41);
root.updateMatrixWorld(true);
const box=m=>new T.Box3().setFromObject(m),expected=[pick,small,big,strip].map(m=>[box(m),m.material]);
const field=instanceField(root);
field.absorb(shelf,{id:'rack:0',classify:m=>String(sizeClass(m)),test:kind=>view=>view.seen&&SIZE_CLASSES[+kind]*view.pixels>.8,keep:m=>m.userData.u!==undefined,cast:()=>true});
field.absorb(power,{id:'power',cast:()=>true});
assert(pane.parent,'glass keeps its own mesh and order');assert(face.parent,'a one-off print keeps ordinary culling');
assert(pick.parent&&!pick.visible,'pick targets stay in place, hidden');assert(!small.parent&&!big.parent);
const ray=new T.Raycaster(new T.Vector3(3,1,-9),new T.Vector3(0,0,1));assert.equal(ray.intersectObject(pick).length,1,'hidden pick targets still answer the U-level ray');

const view={eye:new T.Vector3(3,1,-4),seen:true,pixels:2000};field.update(view);
const layer=field.root.children.find(o=>o.name==='field:box/plain'),m=new T.Matrix4(),c=new T.Color();
const drawn=()=>{const out=[];for(let i=0;i<layer.count;i++){layer.getMatrixAt(i,m);layer.getColorAt(i,c);const finish=layer.geometry.attributes.finish;out.push([new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5)).applyMatrix4(m),c.clone(),finish.getX(i),finish.getY(i)]);}return out;};
const close=(a,b)=>a.min.distanceTo(b.min)<1e-5&&a.max.distanceTo(b.max)<1e-5;
assert.equal(field.stats().draws,1,'four sizes and two paints are one draw');assert.equal(layer.count,4);
for(const [bounds,material] of expected)assert(drawn().some(([b,color,rough,metal])=>close(b,bounds)&&['r','g','b'].every(k=>Math.abs(color[k]-material.color[k])<1e-6)&&Math.abs(rough-material.roughness)<1e-6&&Math.abs(metal-material.metalness)<1e-6),'place, size, colour and finish survive');
const uploads=layer.instanceMatrix.version;field.update(view);assert.equal(layer.instanceMatrix.version,uploads,'an unchanged view uploads nothing');
view.pixels=100;field.update(view);assert.equal(layer.count,3,'a part below one pixel is left out');
power.visible=false;assert.equal(field.update(view),true,'switching a layer refreshes the shadow');assert.equal(layer.count,2);power.visible=true;
view.seen=false;assert.equal(field.update(view)&&layer.count,1,'an unseen cabinet leaves the draw');
const casters=field.root.children.find(o=>o.name==='field:casters');assert.equal(casters.count,3,'unseen cabinets still cast; sub-texel parts do not');
assert.equal(casters.visible,false);field.shadowPass(true);assert.equal(casters.visible,true);field.shadowPass(false);assert.equal(casters.visible,false,'casters cost nothing between refreshes');
view.seen=true;view.pixels=2000;field.update(view);
const late=add(shelf,new T.CylinderGeometry(.01,.01,.01,8),blue,0,1,.42);late.userData.u=7;const twin=add(shelf,late.geometry,blue,.1,1,.42);root.updateMatrixWorld(true);
field.absorb(shelf,{id:'rack:0',classify:m=>String(sizeClass(m)),test:kind=>view=>view.seen&&SIZE_CLASSES[+kind]*view.pixels>.8});field.update(view);
assert.equal(field.root.children.find(o=>o.name.startsWith('field:Cylinder'))?.count,2,'parts added to a visible cabinet appear at once');
field.drop('rack:0');field.update(view);assert.equal(layer.count,1,'removing a cabinet frees its parts');
// A wedge is still called a BoxGeometry. It must not be drawn as a box.
const wedge=new T.BoxGeometry(.8,1,.4);for(let i=0;i<24;i++)if(wedge.attributes.position.getY(i)>0&&wedge.attributes.position.getZ(i)>0)wedge.attributes.position.setY(i,.1);
const bench=new T.Group();root.add(bench);for(const x of [0,1])add(bench,wedge,blue,x,0,0);bench.updateMatrixWorld(true);
field.absorb(bench,{id:'bench',cast:()=>false});field.update(view);
const cut=field.root.children.find(o=>o.name.includes(wedge.uuid));assert.equal(cut?.count,2,'an edited box keeps its own outline');assert.deepEqual([...cut.geometry.attributes.position.array],[...wedge.attributes.position.array]);
field.dispose();assert(!field.root.parent);
console.log('PASS Instance field: exact placement, size, colour and finish in one draw; U-level picking; size classes, layers and unseen cabinets without reuploads; shadow casters only while the map refreshes.');
