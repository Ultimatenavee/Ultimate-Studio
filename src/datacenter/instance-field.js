import * as T from 'three';

// One draw per shape and finish for the whole hall, however many cabinets it
// holds. Parts keep their size, colour and UVs. They are grouped in cells: one
// face of one cabinet, one size class, one wall. Cells that cannot be seen are
// left out by compacting the instance buffers, and only when that set changes.
const world=new T.Matrix4(),local=new T.Matrix4(),scaling=new T.Vector3(),tint=new T.Color(),tone=new T.Color();
const untouched=T.Material.prototype.onBeforeCompile;

// A box is a box: every size shares the unit cube, with its size in the matrix.
const regular=new WeakMap();
// Some boxes are cut into wedges, or carry stretched UVs, after they are made.
// Those keep their own shape.
function untouchedShape(geometry,w,h,d){
 if(!regular.has(geometry)){
  const {position:v,uv}=geometry.attributes,near=(a,b)=>Math.abs(Math.abs(a)-b/2)<1e-6;let same=true;
  for(let i=0;i<v.count&&same;i++)same=near(v.getX(i),w)&&near(v.getY(i),h)&&near(v.getZ(i),d)&&(!uv||uv.getX(i)>=0&&uv.getX(i)<=1&&uv.getY(i)>=0&&uv.getY(i)<=1);
  regular.set(geometry,same);
 }
 return regular.get(geometry);
}
function shapeOf(geometry){
 const p=geometry.parameters||{};
 if(geometry.type==='BoxGeometry'&&p.widthSegments===1&&p.heightSegments===1&&p.depthSegments===1&&untouchedShape(geometry,p.width,p.height,p.depth))return ['box',p.width,p.height,p.depth];
 if(geometry.type==='PlaneGeometry'&&p.widthSegments===1&&p.heightSegments===1&&untouchedShape(geometry,p.width,p.height,0))return ['plane',p.width,p.height,1];
 if(['RingGeometry','CircleGeometry','CylinderGeometry','TorusGeometry'].includes(geometry.type)&&!geometry.userData.shape)return [geometry.type+JSON.stringify(p),1,1,1];
 return [geometry.userData.shape||geometry.uuid,1,1,1];
}
// Plain paint and metal differ only by three numbers. These become instance data.
function isPlain(m){
 return m.isMeshStandardMaterial&&!m.isMeshPhysicalMaterial&&!m.transparent&&!m.alphaTest&&m.side===T.FrontSide&&m.envMapIntensity===1&&m.toneMapped&&!m.vertexColors&&
  !m.map&&!m.roughnessMap&&!m.metalnessMap&&!m.normalMap&&!m.bumpMap&&!m.emissiveMap&&!m.emissive.getHex()&&m.onBeforeCompile===untouched&&!m.userData.weathers;
}
// Lambert paint and unlit strips carry one number, their colour.
function isTint(m){
 return (m.isMeshLambertMaterial||m.isMeshBasicMaterial)&&!m.transparent&&!m.alphaTest&&!m.wireframe&&m.side===T.FrontSide&&!m.vertexColors&&!m.map&&!m.lightMap&&!m.envMap&&
  (!m.emissive||!m.emissive.getHex()&&!m.emissiveMap&&!m.normalMap&&!m.bumpMap)&&m.onBeforeCompile===untouched;
}
const familyOf=m=>isPlain(m)?'plain':m.userData.family||(isTint(m)?(m.isMeshBasicMaterial?'glow':'matte')+m.toneMapped:m.uuid);
// The same finish as instance paint, for one merged shape.
export function vertexPaint(){
 const material=new T.MeshStandardMaterial({vertexColors:true});
 material.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec2 finish;varying vec2 surfaceFinish;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n surfaceFinish=finish;');
  shader.fragmentShader='varying vec2 surfaceFinish;\n'+shader.fragmentShader
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=surfaceFinish.x;')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=surfaceFinish.y;');
 };
 return material;
}
// The room light map knows nothing of the cabinet. A lid sees the shelf above
// it and two side panels, and the hall only through the open front and rear.
// `cabinet` is the place of the cabinet: x, z, then its turn, stretched by its
// height plus two. A missing attribute reads as length one: not in a cabinet.
export const shelterOf=(x,z,turn,top)=>[x,z,Math.cos(turn)*(2+top),Math.sin(turn)*(2+top)];
function shelterShader(shader){
 shader.vertexShader=shader.vertexShader.replace('void main() {',`
  varying vec3 shelter;varying mat2 shelterTurn;varying float shelterTop;
  #ifdef USE_INSTANCING
   attribute vec4 cabinet;
  #endif
  void main() {`).replace('#include <begin_vertex>',`
  #include <begin_vertex>
  shelterTop=-1.;shelter=vec3(0.);shelterTurn=mat2(1.);
  #ifdef USE_INSTANCING
   float cabinetLength=length(cabinet.zw);
   if(cabinetLength>2.1){
    vec2 turn=cabinet.zw/cabinetLength;
    shelterTop=cabinetLength-2.;
    shelterTurn=mat2(turn.x,turn.y,-turn.y,turn.x);
    shelter=(instanceMatrix*vec4(position,1.)).xyz;
    shelter.xz=shelterTurn*(shelter.xz-cabinet.xy);
   }
  #endif`);
 shader.fragmentShader='varying vec3 shelter;varying mat2 shelterTurn;varying float shelterTop;\n'+shader.fragmentShader
  // Follow the mirrored ray to whichever comes first, a panel or the opening.
  .replace('#include <aomap_fragment>',`
   #include <aomap_fragment>
   if(shelterTop>0.){
    vec3 up=inverseTransformDirection(normal,viewMatrix),ray=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);
    vec2 across=shelterTurn*up.xz,flat2=shelterTurn*ray.xz;
    float lid=abs(up.y),gap=.16;
    float toOpen=(.6-sign(flat2.y)*shelter.z)/max(abs(flat2.y),.001);
    float toSide=(.36-sign(flat2.x)*shelter.x)/max(abs(flat2.x),.001);
    float escape=(1.-smoothstep(.3*gap,gap,abs(ray.y)*toOpen))*smoothstep(-.12,.12,toSide-toOpen);
    float deep=min(.6-shelter.z,.6+shelter.z);
    float side=abs(across.x);
    // A lid sits in a slot. A side panel looks across the whole cabinet.
    float slot=smoothstep(.35,.75,lid);
    float open=1./(1.+max(0.,deep-.05)*mix(3.,5.2,slot));
    // The outer skin and the roof stand in the hall, not in the cabinet.
    float outer=max(step(.37,sign(across.x)*shelter.x)*step(.35,side),step(shelterTop-.02,shelter.y)*step(.35,up.y));
    float hidden=smoothstep(.35,.75,max(lid,side))*(1.-outer),dim=mix(1.,mix(mix(.36,.10,slot),1.,open),hidden);
    reflectedLight.indirectSpecular*=mix(1.,mix(mix(.2,.07,slot),mix(.6,.42,slot),escape),hidden);
    reflectedLight.indirectDiffuse*=dim;
    totalEmissiveRadiance*=dim;
   }`);
}
// Steel that keeps its own pictures and stands inside a cabinet.
export function sheltered(material){
 const inner=material.onBeforeCompile;
 material.userData.sheltered=true;
 material.onBeforeCompile=function(shader,renderer){inner.call(this,shader,renderer);shelterShader(shader);};
 material.customProgramCacheKey=function(){return 'shelter/'+inner+this.onBeforeCompile;};
 return material;
}
function paint(){
 const material=new T.MeshStandardMaterial();
 material.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec2 finish;varying vec2 surfaceFinish;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n surfaceFinish=finish;');
  shader.fragmentShader='varying vec2 surfaceFinish;\n'+shader.fragmentShader
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=surfaceFinish.x;')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=surfaceFinish.y;');
  shelterShader(shader);
 };
 return material;
}

export function instanceField(parent,name='Hall instances'){
 const root=new T.Group();root.name=name;root.matrixAutoUpdate=false;parent.add(root);
 const layers=new Map(),cells=new Map(),owned=[];
 const plain=paint();owned.push(plain);
 // Shadow casters: one unit cube per part that is large enough to matter.
 // They are drawn into the shadow map only, on the frames that refresh it.
 const blind=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});owned.push(blind);
 const casters={key:'casters',shape:'box',material:blind,cells:new Set(),shown:new Set(),mesh:null,stale:false,cast:true};
 let revision=0;

 function layer(shape,geometry,material){
  const family=familyOf(material);
  const key=shape+'/'+family;
  let entry=layers.get(key);
  if(!entry){
   let finish=material;
   if(family==='plain')finish=plain;
   else if(material.userData.family||isTint(material)){
    // Devices come and go with the project. The shared layer owns its copy.
    if(material.userData.merged)finish=material.userData.merged();
    else{finish=material.clone();finish.onBeforeCompile=material.onBeforeCompile;if(material.defines)finish.defines={...material.defines};}
    finish.color.setRGB(1,1,1);owned.push(finish);
   }
   entry={key,shape,geometry:shape==='box'||shape==='plane'?null:geometry,material:finish,tinted:family==='plain'||!!material.userData.family||isTint(material),
    detail:family==='plain'||!!material.userData.detail,placed:family==='plain'||!!material.userData.sheltered,cells:new Set(),shown:new Set(),mesh:null,stale:true};
   layers.set(key,entry);
  }
  return entry;
 }
 function chunkOf(cell,entry){
  let chunk=cell.chunks.get(entry);
  if(!chunk){chunk={matrix:[],color:entry.tinted?[]:null,detail:entry.detail?[]:null,place:entry.placed?[]:null};cell.chunks.set(entry,chunk);entry.cells.add(cell);}
  // A cell can grow after it was closed, when a device builds its ports.
  for(const key of ['matrix','color','detail','place'])if(chunk[key]&&!Array.isArray(chunk[key]))chunk[key]=Array.from(chunk[key]);
  return chunk;
 }
 function seal(cell){
  const centre=cell.centre.set(0,0,0);let n=0;
  for(const [entry,chunk] of cell.chunks){
   for(const key of ['matrix','color','detail','place'])if(Array.isArray(chunk[key]))chunk[key]=new Float32Array(chunk[key]);
   const m=chunk.matrix;
   for(let i=12;i<m.length;i+=16){centre.x+=m[i];centre.y+=m[i+1];centre.z+=m[i+2];n++;}
   entry.stale=true;
  }
  if(n)centre.divideScalar(n);
  // Weigh it again: new parts may have brought new layers.
  cell.show=undefined;
 }
 // Move eligible meshes below object into the field. Text, glass, moving parts
 // and picking volumes stay where they are. Pick targets are only hidden.
 function absorb(object,{id='',classify,test,keep=()=>false,skip=()=>false,cast=m=>m.castShadow,place=[0,0,0,0]}={}){
  object.updateWorldMatrix(true,true);
  const found=[];
  (function walk(o){
   if(o!==object&&(o.userData.dynamic||skip(o)))return;
   if(o.isMesh&&!o.isBatchedMesh&&!Array.isArray(o.material)&&!o.material.transparent&&o.material.visible)found.push(o);
   for(const child of o.children)walk(child);
  })(object);
  const touched=new Set(),uses=new Map(),nameOf=mesh=>shapeOf(mesh.geometry)[0]+'/'+familyOf(mesh.material);
  for(const mesh of found){const key=nameOf(mesh);uses.set(key,(uses.get(key)||0)+1);}
  let moved=0;
  for(const mesh of found){
   const [shape,w,h,d]=shapeOf(mesh.geometry),key=shape+'/'+familyOf(mesh.material);
   // A one-off gains nothing here. Leave it to ordinary culling.
   if(!layers.has(key)&&uses.get(key)<2&&!mesh.isInstancedMesh&&!mesh.material.userData.family&&!(shape==='box'&&(isPlain(mesh.material)||isTint(mesh.material))))continue;
   const entry=layer(shape,mesh.geometry,mesh.material);moved++;
   const count=mesh.isInstancedMesh?mesh.count:1,casting=cast(mesh);
   for(let i=0;i<count;i++){
    if(mesh.isInstancedMesh){mesh.getMatrixAt(i,local);world.multiplyMatrices(mesh.matrixWorld,local);}else world.copy(mesh.matrixWorld);
    world.scale(scaling.set(w,h,d));
    const kind=classify?classify(world,mesh):'',cellKey=id+'|'+(mesh.parent?.uuid&&!classify?mesh.parent.uuid:'')+'|'+kind;
    let cell=cells.get(cellKey);
    if(!cell){
     const group=mesh.parent;
     cell={id,kind,chunks:new Map(),centre:new T.Vector3(),test:test?.(kind),on(){for(let g=group;g;g=g.parent)if(!g.visible)return false;return true;}};
     cells.set(cellKey,cell);
    }
    touched.add(cell);
    const chunk=chunkOf(cell,entry);
    chunk.matrix.push(...world.elements);
    if(chunk.color){
     tone.copy(mesh.material.color);
     if(mesh.instanceColor)tone.multiply(tint.fromBufferAttribute(mesh.instanceColor,i));
     chunk.color.push(tone.r,tone.g,tone.b);
    }
    if(chunk.detail){
     const extra=mesh.material.userData.detail||[mesh.material.roughness,mesh.material.metalness];
     chunk.detail.push(extra[0],extra[1]);
    }
    if(chunk.place)chunk.place.push(...place);
    if(casting){
     const g=mesh.geometry;let box=shape==='box';
     if(!box){g.boundingBox||g.computeBoundingBox();g.boundingBox.getSize(scaling);local.copy(world).scale(scaling);}
     const e=(box?world:local).elements,size=[0,4,8].map(k=>Math.hypot(e[k],e[k+1],e[k+2])).sort((a,b)=>b-a);
     // Anything thinner than a shadow texel only adds noise.
     if(size[0]>.04&&size[1]>.008)chunkOf(cell,casters).matrix.push(...e);
    }
   }
   if(keep(mesh))mesh.visible=false;
   else{mesh.removeFromParent();if(mesh.isInstancedMesh)mesh.dispose();}
  }
  touched.forEach(seal);
  if(touched.size)revision++;
  return moved;
 }
 function drop(id){
  for(const [key,cell] of cells){
   if(cell.id!==id)continue;
   for(const entry of cell.chunks.keys()){entry.cells.delete(cell);entry.shown.delete(cell);entry.stale=true;}
   cells.delete(key);revision++;
  }
 }
 function allocate(entry,total){
  const old=entry.mesh;
  if(old&&old.instanceMatrix.count>=total)return old;
  if(old){old.removeFromParent();old.geometry.dispose();old.dispose();}
  const capacity=Math.ceil(total*1.2);
  const geometry=entry.shape==='box'?new T.BoxGeometry():entry.shape==='plane'?new T.PlaneGeometry():entry.geometry.clone();
  const mesh=new T.InstancedMesh(geometry,entry.material,capacity);
  mesh.name='field:'+entry.key;mesh.frustumCulled=false;mesh.matrixAutoUpdate=false;mesh.raycast=()=>{};
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  if(entry.tinted)mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(capacity*3),3).setUsage(T.DynamicDrawUsage);
  if(entry.placed)geometry.setAttribute('cabinet',new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage));
  if(entry.detail)geometry.setAttribute('finish',new T.InstancedBufferAttribute(new Float32Array(capacity*2),2).setUsage(T.DynamicDrawUsage));
  mesh.receiveShadow=!entry.cast;mesh.castShadow=!!entry.cast;
  if(entry.cast)mesh.visible=false;
  root.add(mesh);return entry.mesh=mesh;
 }
 function write(attribute,parts,size,count){
  let at=0;
  for(const part of parts){attribute.array.set(part,at);at+=part.length;}
  attribute.clearUpdateRanges();attribute.addUpdateRange(0,count*size);attribute.needsUpdate=true;
 }
 function compact(entry,eye){
  let total=0;for(const cell of entry.cells)total+=cell.chunks.get(entry).matrix.length/16;
  if(!total){if(entry.mesh)entry.mesh.visible=false;return;}
  const mesh=allocate(entry,total);
  // Nearest first, so the depth test rejects what stands behind.
  const list=[...entry.shown];
  if(eye)list.sort((a,b)=>a.centre.distanceToSquared(eye)-b.centre.distanceToSquared(eye));
  const chunks=list.map(cell=>cell.chunks.get(entry)),count=chunks.reduce((n,c)=>n+c.matrix.length/16,0);
  mesh.count=count;if(!entry.cast)mesh.visible=count>0;
  if(!count)return;
  write(mesh.instanceMatrix,chunks.map(c=>c.matrix),16,count);
  if(entry.tinted)write(mesh.instanceColor,chunks.map(c=>c.color),3,count);
  if(entry.detail)write(mesh.geometry.attributes.finish,chunks.map(c=>c.detail),2,count);
  if(mesh.geometry.attributes.cabinet)write(mesh.geometry.attributes.cabinet,chunks.map(c=>c.place),4,count);
 }
 // Returns true when a caster appeared or went away since the last call.
 function update(view){
  let shadowsChanged=casters.stale;
  for(const cell of cells.values()){
   const on=cell.on(),show=on&&(!cell.test||cell.test(view));
   if(cell.show===show&&cell.live===on)continue;
   cell.show=show;cell.live=on;
   for(const entry of cell.chunks.keys()){
    const visible=entry.cast?on:show;
    if(entry.shown.has(cell)===visible)continue;
    if(visible)entry.shown.add(cell);else entry.shown.delete(cell);
    entry.stale=true;if(entry.cast)shadowsChanged=true;
   }
  }
  for(const entry of layers.values())if(entry.stale){entry.stale=false;compact(entry,view.eye);}
  if(casters.stale){casters.stale=false;compact(casters);}
  return shadowsChanged;
 }
 return {root,absorb,drop,update,
  // Casters join the frame only while the shadow map is being refreshed.
  shadowPass(active){if(casters.mesh)casters.mesh.visible=active&&casters.mesh.count>0;},
  stats(){let shown=0,draws=0;for(const {mesh} of layers.values())if(mesh?.visible){draws++;shown+=mesh.count;}return {draws,shown,cells:cells.size,layers:layers.size,revision};},
  dispose(){for(const entry of [...layers.values(),casters])if(entry.mesh){entry.mesh.geometry.dispose();entry.mesh.dispose();}owned.forEach(m=>m.dispose());root.removeFromParent();layers.clear();cells.clear();}};
}

// Size classes in metres. A class is drawn while its largest part still covers
// most of a pixel, so ports keep their contacts up close and drop them far away.
export const SIZE_CLASSES=[.0014,.0028,.0056,.012,Infinity];
export function sizeClass(matrix){
 const e=matrix.elements,size=[Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10])].sort((a,b)=>b-a);
 // Long thin parts stay visible as lines. Judge them by twice their width.
 const across=Math.min(size[0],size[1]*2.2);
 return SIZE_CLASSES.findIndex(limit=>across<=limit);
}
