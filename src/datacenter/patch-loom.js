import {faceZ,rackSpace} from './rack-space.js';
import {organize,waypoints,guides,chooseDuct} from './cable-manager.js';
import * as T from 'three';
import {links,inventory,resolveEnd} from './patch-plan.js';
import {cableFocus} from './cable-focus.js';
import {interfaceSide} from './device-orientation.js';
import {socketPosition,frames} from './pe-boards.js';

// Route in rack-local coordinates first. Rotation is applied before selecting the overhead tray.
export function endpoint(end,resource){
 const {rack:r,item,port,ports,model}=end;
 const dim=resource.dimensions;
 let pos=port.position;
 if(!pos&&frames[model.id]&&!model.id.endsWith('x8a')){
  const group=model.interfacePreset.groups.findIndex(g=>g.names.includes(port.name));
  const groupPorts=model.interfacePreset.groups[group].names;
  pos=socketPosition(model.id,group,groupPorts.indexOf(port.name),groupPorts.length);
 }
 if(!pos){
  const side=interfaceSide(model)==='rear'?-1:1,kind=port.connector==='RJ45'?'rj':'sfp';
  const bank=resource.sockets().filter(p=>p.side===side&&p.kind===kind);
  let i=ports.filter(p=>(p.connector==='RJ45')===(kind==='rj')).indexOf(port);
  if(kind==='rj'){
   // Skip console and AUX. The numbered LAN bank on C1121 precedes the two WAN sockets in the drawing.
   const order={
    'telco-t-marc-340':[1,2,3,4,5,6],
    'telco-t-marc-380':[1,2,3,4,5,6,7,8,9,10],
    'telco-t-marc-280':[1,2,3],
    'cisco-isr-4431':[2,3,4,5],
    'huawei-s5720-36c-ei-28s-ac':[0,1,3,4],
    'cisco-c1121-8pltep':[9,8,0,1,2,3,4,5,6,7],
    'cisco-1941':[3,2], 'cisco-2911-k9':[3,1,4],
    'cisco-3925':[4,3,1], 'cisco-3945':[4,3,1],
    'cisco-3925e':[5,2,4,1], 'cisco-3945e':[5,2,4,1]
   };
   i=order[model.id]?.[i]??i;
  }
  if(kind==='sfp'&&['cisco-3925','cisco-3945'].includes(model.id))i=[1,0][i];
  if(kind==='sfp'&&model.id==='fortinet-fortigate-100f')i=[2,3,4,5,6,7,8,9,0,1][i];
  pos=bank[i];
 }
 // A normalised fallback is used only where a reference provides no socket coordinates.
 if(!pos){
  const i=ports.indexOf(port),cols=Math.min(24,ports.length);
  pos={x:.1+.8*((i%cols)+.5)/cols,y:(Math.floor(i/cols)+.5)/Math.ceil(ports.length/cols)};
 }
 const x=(pos.x-.5)*dim.width,y=.19+(item.u-1+item.size/2)*.04445+(.5-pos.y)*dim.height;
 const local=(xx,yy,zz)=>new T.Vector3(xx,yy,zz).applyAxisAngle(new T.Vector3(0,1,0),r.rotation).add(new T.Vector3(r.x,0,r.z));
 return {x,y,local,r,item,anchor:local(x,y,faceZ+(item.boards?.length ? .012 : .004))};
}
export function rounded(points){
 const ps=points.filter((p,i)=>!i||p.distanceTo(points[i-1])>.001),path=new T.CurvePath();
 let last=ps[0];
 for(let j=1;j<ps.length-1;j++){
  const p=ps[j],prev=ps[j-1],next=ps[j+1];
  const bend=Math.min(.085,p.distanceTo(prev)*.42,p.distanceTo(next)*.42);
  const start=p.clone().lerp(prev,bend/p.distanceTo(prev)),stop=p.clone().lerp(next,bend/p.distanceTo(next));
  path.add(new T.LineCurve3(last,start));path.add(new T.QuadraticBezierCurve3(start,p,stop));last=stop;
 }
 path.add(new T.LineCurve3(last,ps.at(-1)));return path;
}
export function patchLoom(parent,racks,devices,resources){
 const root=new T.Group();root.name='Patch leads';parent.add(root);
 const interaction=cableFocus(root);
 let focused;
 const lengths=new Map(),labels=[],routes=new Map(),sockets=new Map();
 function clear(){
  interaction.clear();focused=null;
  root.traverse(o=>{if(o.isInstancedMesh||o.isBatchedMesh)o.dispose();if(o.material){o.material.map?.dispose();o.material.dispose();o.geometry?.dispose();}});
  root.clear();lengths.clear();labels.length=0;routes.clear();sockets.clear();
 }
 function endpointFor(e){
  const res=resources.find(r=>r.itemId===e.item.id);
  if(!res)return;
  // Combo alternatives share one occupancy key but have distinct locations.
  const key=JSON.stringify([e.item.id,e.port.id]);
  if(!sockets.has(key))sockets.set(key,endpoint(e,res));
  return sockets.get(key);
 }
 function suggestDuct(left,right){
  const a=endpointFor(left),b=endpointFor(right);
  if(!a||!b)return 'left';
  const local=[];
  for(const run of routes.values())if([run.a.r,run.b.r].some(r=>r.id===a.r.id||r.id===b.r.id))local.push(run.link);
  return chooseDuct(a,b,local);
 }
 function tag(end,link,letter,index){
  let flag=labels[index];
  if(!flag){
   const canvas=document.createElement('canvas');canvas.width=512;canvas.height=80;
   const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
   flag=new T.Mesh(new T.PlaneGeometry(.094,.015),new T.MeshBasicMaterial({map,side:T.DoubleSide,toneMapped:false}));
   flag.userData.cameraIgnore=true;
   root.add(flag);labels.push(flag);interaction.tag(flag,link.id);
  }
  const canvas=flag.material.map.image;
  const c=canvas.getContext('2d');c.fillStyle='#f3f6ed';c.fillRect(0,0,512,80);
  c.fillStyle=link.color;c.fillRect(0,0,66,80);c.fillStyle='#0b1825';c.font='bold 46px Arial';
  c.fillText(letter,16,57);c.fillText(link.label,78,57,425);
  flag.material.map.needsUpdate=true;flag.userData.lead=link.id;
  const offset=Math.abs(end.x)>.135?-Math.sign(end.x):link.path==='left'?-1:1;
  flag.position.copy(end.local(end.x+offset*.047,end.y+.014,rackSpace.doorInside-.004));
  flag.visible=false;flag.rotation.y=end.r.rotation;
 }
 function rebuild(){
  clear();
  const list=links(racks);if(!list.length)return;
  const map=inventory(racks,devices);
  const runs=list.map(link=>({link,a:endpointFor(resolveEnd(map,link.a)),b:endpointFor(resolveEnd(map,link.b))})).filter(r=>r.a&&r.b);
  guides(root,organize(runs));
  const tubes=[],plugs=[],colour=new T.Color(),pose=new T.Object3D();
  runs.forEach(run=>{
   const {a,b,link}=run;routes.set(link.id,run);
   const curve=rounded(waypoints(run)),length=curve.getLength();
   lengths.set(link.id,length);
   const color=link.color;
   const sheath=new T.MeshStandardMaterial({color,roughness:.45,metalness:.04,emissive:color,emissiveIntensity:.14});
   const tube=new T.Mesh(new T.TubeGeometry(curve,Math.min(900,Math.ceil(length*65)+60),link.medium==='cat6a'?.0037:.00275,6,false),sheath);
   tube.name=link.label;tube.visible=false;tubes.push(tube);root.add(tube);
   for(const end of [a,b]){
    pose.position.copy(end.local(end.x,end.y,faceZ+.022));pose.rotation.y=end.r.rotation;pose.scale.set(.0105,.009,.038);pose.updateMatrix();
    plugs.push([pose.matrix.clone(),color]);
   }
  });
  if(!runs.length)return;
  // All jackets go out in one draw. A lead gets its own mesh only while it is
  // highlighted; until then that mesh is hidden and never reaches the GPU.
  const count=key=>tubes.reduce((n,t)=>n+(key==='index'?t.geometry.index.count:t.geometry.attributes.position.count),0);
  const jackets=new T.MeshStandardMaterial({roughness:.45,metalness:.04});
  jackets.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor.rgb*.14;');
  };
  const leads=new T.BatchedMesh(tubes.length,count('position'),count('index'),jackets);
  leads.name='Patch leads batch';leads.sortObjects=false;leads.castShadow=leads.receiveShadow=true;
  tubes.forEach((tube,i)=>{
   const id=leads.addInstance(leads.addGeometry(tube.geometry));
   leads.setMatrixAt(id,pose.matrix.identity());leads.setColorAt(id,colour.set(runs[i].link.color));
   interaction.register(runs[i].link,tube,lit=>{tube.visible=lit;leads.setVisibleAt(id,!lit)});
  });
  root.add(leads);
  const ends=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.47}),plugs.length);
  ends.name='Patch plugs';ends.castShadow=ends.receiveShadow=true;
  plugs.forEach(([matrix,color],i)=>{ends.setMatrixAt(i,matrix);ends.setColorAt(i,colour.set(color))});
  root.add(ends);
  root.traverse(o=>{if(!o.userData.lead)o.raycast=()=>{};o.userData.cameraIgnore=true;});
 }
 return {rebuild,suggestDuct,hit:interaction.hit,focus(id){
  if(focused===id)return false;
  focused=id;
  for(const flag of labels)flag.visible=false;
  const run=routes.get(id);
  if(run){tag(run.a,run.link,'A',0);tag(run.b,run.link,'B',1)}
  return interaction.focus(id);
 },length:id=>lengths.get(id),update(camera,height){
  interaction.update(camera,height);
  for(const m of labels)m.visible=m.userData.lead===focused&&m.position.distanceToSquared(camera.position)<12;
 },dispose(){clear();interaction.dispose();root.removeFromParent();}};
}
