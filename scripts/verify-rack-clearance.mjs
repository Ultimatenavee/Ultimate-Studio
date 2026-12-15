import * as T from 'three';
import assert from 'node:assert/strict';
import {rackSpace,faceZ} from '../src/datacenter/rack-space.js';
import {organize,waypoints,guides} from '../src/datacenter/cable-manager.js';
import {rounded} from '../src/datacenter/patch-loom.js';
import {mixedM14,picRows,m8,m14} from '../src/datacenter/m-series.js';
import {frames,cardInterfaces,checkBoards,cards,bom} from '../src/datacenter/pe-boards.js';
import {buildSync} from 'esbuild';
const code=buildSync({entryPoints:['src/datacenter/viewer-ui.js'],bundle:true,write:false,format:'cjs'}).outputFiles[0].text;
const entry={exports:{}};
new Function('module','exports',code)(entry,entry.exports);
const {modelInfo}=entry.exports;

import models from '../src/datacenter/devices.json' with {type:'json'};
import {dimensions} from '../src/datacenter/device-model.js';

for(const model of models)assert(faceZ-dimensions(model).depth>-.56,model.id);
let maxZ=0,total=0;
const inverse=new T.Matrix4(),position=new T.Vector3();
function inside(p){
 p.applyMatrix4(inverse);
 assert(Math.abs(p.x)<.342&&p.z<rackSpace.doorInside&&p.z>.26,p.toArray().join());
 maxZ=Math.max(maxZ,p.z);
}
for(const rotation of [0,Math.PI/2,Math.PI,-Math.PI/2]){
 const rack={id:'a',units:42,x:3,z:-4,rotation};
 const matrix=new T.Matrix4().makeRotationY(rotation).setPosition(rack.x,0,rack.z);
 inverse.copy(matrix).invert();
 for(const [count,u,v] of [[24,30,26],[96,40,3],[36,41,42],[18,1,3],[8,21,23]]){
  rack.items=[{id:'a',size:1,u},{id:'b',size:1,u:v}];
  const local=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(matrix);
  const end=(item,i)=>{
   const x=(i%24-11.5)*.016,y=.19+(item.u-.5)*.04445;
   return {x,y,r:rack,item,local,anchor:local(x,y,faceZ+.004)};
  };
  const runs=Array.from({length:count},(_,i)=>({link:{id:String(i),path:i%4?'left':'right'},a:end(rack.items[0],i),b:end(rack.items[1],i)}));
  const root=new T.Group();guides(root,organize(runs));
  for(const run of runs){
   const curve=rounded(waypoints(run));
   const tube=new T.TubeGeometry(curve,128,.0037,6);
   const a=tube.attributes.position;
   for(let j=0;j<a.count;j++)inside(position.fromBufferAttribute(a,j));
   tube.dispose();total++;
  }
  for(const mesh of root.children){
   const m=new T.Matrix4(),a=mesh.geometry.attributes.position;
   for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,m);
    for(let j=0;j<a.count;j++)inside(position.fromBufferAttribute(a,j).applyMatrix4(m));
   }
   mesh.dispose();mesh.geometry.dispose();mesh.material.dispose();
  }
 }
}
console.log('PASS',total,'cables, four orientations, jacket and guide vertices. Forward limit',maxZ.toFixed(4),'m, clearance',((rackSpace.doorInside-maxZ)*1000).toFixed(1),'mm');
for(const id of [m8,m14]){
 const f=frames[id];
 assert.equal(new Set(f.options.map(s=>s.split('-')[0])).size,17);
 for(const [sku,part,,,kind] of picRows){
  assert.equal(part,bom[sku]);
  for(let j=1;j<=f.count;j++){
   const boards=Array(f.count+2).fill('');boards[j-1]=sku;
   const ok=kind==='outer'?(j<=2||j>f.count-2):kind==='m8'?id===m8:
    kind==='inner'||kind==='m14'?(id===m14?j>=7&&j<=12:kind==='inner'&&j>=3&&j<=6):true;
   if(!ok)assert.throws(()=>checkBoards(id,boards));
   else assert.equal(cardInterfaces({model:id,boards}).length,cards[sku].count);
  }
 }
}
const item={model:m14,boards:mixedM14};
assert.equal(cardInterfaces(item).length,60);
assert.match(modelInfo(models.find(m=>m.id===m14),{item}),/Interface list \(60\)/);
console.log('PASS 18 PIC models, all DC slots, 60-port mixed M14 inspection');

