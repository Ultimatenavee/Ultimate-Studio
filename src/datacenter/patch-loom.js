import * as T from 'three';
import {links,inventory,resolveEnd} from './patch-plan.js';
import {cableFocus} from './cable-focus.js';
import {interfaceSide} from './device-orientation.js';
import {socketPosition,frames} from './pe-boards.js';

// Route in rack-local coordinates first. Rotation is applied before selecting the overhead tray.
function endpoint(end,resource){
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
    'cisco-c1121-8pltep':[9,8,0,1,2,3,4,5,6,7],
    'cisco-1941':[3,1], 'cisco-2911-k9':[3,1,4],
    'cisco-3925e':[5,2,4,1], 'cisco-3945e':[5,2,4,1]
   };
   i=order[model.id]?.[i]??i;
  }
  pos=bank[i];
 }
 // A normalised fallback is used only where a reference provides no socket coordinates.
 if(!pos){
  const i=ports.indexOf(port),cols=Math.min(24,ports.length);
  pos={x:.1+.8*((i%cols)+.5)/cols,y:(Math.floor(i/cols)+.5)/Math.ceil(ports.length/cols)};
 }
 const x=(pos.x-.5)*dim.width,y=.19+(item.u-1+item.size/2)*.04445+(.5-pos.y)*dim.height;
 const local=(xx,yy,zz)=>new T.Vector3(xx,yy,zz).applyAxisAngle(new T.Vector3(0,1,0),r.rotation).add(new T.Vector3(r.x,0,r.z));
 return {x,y,local,r,anchor:local(x,y,.565+(item.boards?.length ? .012 : .004))};
}
function rounded(points){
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
function route(a,b,path,lane){
 const local=a.r.id===b.r.id,side=(path==='left'?-1:1)*(.318+lane*.006),height=2.962+lane*.006;
 function lead({x,y,r,anchor,local:point}){
  const front=.713+lane*.005;
  const pts=[anchor,point(x,y,front),point(side,y,front)];
  if(!local){
   const tray=[-6,-2.4,2.4,6].sort((p,q)=>Math.abs(p-r.z)-Math.abs(q-r.z))[0];
   const exit=point(side,height,.20);
   pts.push(point(side,2.36,front),point(side,2.36,.20),exit,new T.Vector3(exit.x,height,tray+.127));
  }
  return pts;
 }
 const left=lead(a),right=lead(b);
 const lastA=left.at(-1),lastB=right.at(-1);
 if(!local&&Math.abs(lastA.z-lastB.z)>.1)left.push(new T.Vector3(5.2,height,lastA.z),new T.Vector3(5.2,height,lastB.z));
 if(local&&Math.abs(a.y-b.y)<.065)left.push(a.local(side,a.y+.09,.77),b.local(side,b.y+.09,.69));
 return rounded(left.concat(right.reverse()));
}
export function patchLoom(parent,racks,devices,resources){
 const root=new T.Group();root.name='Patch leads';parent.add(root);
 const interaction=cableFocus(root);
 const lengths=new Map(),labels=[],sockets=new Map();
 function clear(){
  interaction.clear();
  root.traverse(o=>{if(o.material){o.material.map?.dispose();o.material.dispose();o.geometry?.dispose();}});
  root.clear();lengths.clear();labels.length=0;sockets.clear();
 }
 function endpointFor(e){
  const res=resources.find(r=>r.itemId===e.item.id);
  if(!res)return;
  if(!sockets.has(e.key))sockets.set(e.key,endpoint(e,res));
  return sockets.get(e.key);
 }
 function tag(end,link,letter){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=80;
  const c=canvas.getContext('2d');c.fillStyle='#f3f6ed';c.fillRect(0,0,512,80);
  c.fillStyle=link.color;c.fillRect(0,0,66,80);c.fillStyle='#0b1825';c.font='bold 46px Arial';
  c.fillText(letter,16,57);c.fillText(link.label,78,57,425);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const flag=new T.Mesh(new T.PlaneGeometry(.094,.015),new T.MeshBasicMaterial({map,side:T.DoubleSide,toneMapped:false}));
  const offset=Math.abs(end.x)>.135?-Math.sign(end.x):link.path==='left'?-1:1;
  flag.position.copy(end.local(end.x+offset*.047,end.y+.014,.663));
  flag.rotation.y=end.r.rotation;root.add(flag);labels.push(flag);interaction.tag(flag,link.id);
 }
 function rebuild(){
  clear();
  const list=links(racks);if(!list.length)return;
  const map=inventory(racks,devices);
  list.forEach((link,i)=>{
   const a=endpointFor(resolveEnd(map,link.a)),b=endpointFor(resolveEnd(map,link.b));
   if(!a||!b)return;
   const curve=route(a,b,link.path,i%7),length=curve.getLength();
   lengths.set(link.id,length);
   const color=link.color;
   const sheath=new T.MeshStandardMaterial({color,roughness:.45,metalness:.04,emissive:color,emissiveIntensity:.14});
   const tube=new T.Mesh(new T.TubeGeometry(curve,Math.min(450,Math.ceil(length*38)+36),link.medium==='cat6a'?.0037:.00275,6,false),sheath);
   tube.name=link.label;root.add(tube);interaction.register(link,tube);
   for(const end of [a,b]){
    const plug=new T.Mesh(new T.BoxGeometry(.0105,.009,.038),new T.MeshStandardMaterial({color,roughness:.47}));
    plug.position.copy(end.local(end.x,end.y,.587));plug.rotation.y=end.r.rotation;root.add(plug);
    tag(end,link,end===a?'A':'B');
   }
  });
  root.traverse(o=>{if(!o.userData.lead)o.raycast=()=>{};o.userData.cameraIgnore=true;});
 }
 return {rebuild,hit:interaction.hit,focus:interaction.focus,length:id=>lengths.get(id),update(camera,height){
  interaction.update(camera,height);
  for(const m of labels)m.visible=m.position.distanceToSquared(camera.position)<12;
 },dispose(){clear();interaction.dispose();root.removeFromParent();}};
}
