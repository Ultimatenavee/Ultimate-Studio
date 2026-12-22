import * as T from 'three';

// Tube centre lines are sampled once at rebuild. A pixel-based tolerance keeps
// fine fibre jumpers usable on a high-DPI display without enlarging the jacket.
export function cableFocus(root){
 const paths=new Map(),probe=new T.Vector3(),foot=new T.Vector3(),sphere=new T.Sphere();
 const tags=[],tagHits=[];
 let hot=null,shell=null;
 const aura=new T.ShaderMaterial({
  uniforms:{pixel:{value:.002}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,
  vertexShader:`
   uniform float pixel;varying vec3 surface;varying vec3 eye;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    surface=normalize(normalMatrix*normal);eye=-p.xyz;
    p.xyz+=surface*clamp(-p.z*pixel*6.,.001,.026);
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   varying vec3 surface;varying vec3 eye;
   void main(){
    float d=max(dot(normalize(surface),normalize(eye)),0.);
    gl_FragColor=vec4(.14,.85,1.,.74*pow(d,3.));
   }`
 });
 function register(link,tube,show=()=>{}){
  const g=tube.geometry,points=[],v=g.attributes.position;
  const {radius,radialSegments:n}=g.parameters;
  for(let i=0;i<v.count;i+=n+1){
   points.push(new T.Vector3().fromBufferAttribute(v,i).lerp(probe.fromBufferAttribute(v,i+n/2),.5));
  }
  g.computeBoundingSphere();
  paths.set(link.id,{link,tube,show,points,radius,bounds:g.boundingSphere});
 }
 function focus(id){
  const next=paths.get(id)||null;
  if(hot===next)return false;
  if(hot){
   hot.tube.material.emissive.set(hot.link.color);
   hot.tube.material.emissiveIntensity=.14;hot.show(false);
   shell.removeFromParent();
  }
  hot=next;
  if(hot){
   hot.tube.material.emissive.setHex(0x67efff);
   hot.tube.material.emissiveIntensity=1.3;hot.show(true);
   shell??=new T.Mesh(hot.tube.geometry,aura);
   shell.geometry=hot.tube.geometry;shell.renderOrder=3;shell.raycast=()=>{};
   shell.userData.cameraIgnore=true;root.add(shell);
  }
  return true;
 }
 function hit(caster,camera,height,hits,touch=false){
  if(!paths.size||!root.parent?.visible||height<=0)return [];
  const ray=caster.ray,pixel=2/(camera.projectionMatrix.elements[5]*height);
  const pad=touch?11:5,candidates=[];
  // Pick recessed leads through the transparent front selection box only.
  // Keep the first solid device hit as a separate depth stop.
  const cover=hits[0],solid=hits.find(h=>h.object.userData.u!==undefined);
  let far=Math.min(caster.far,solid?solid.distance+.006:Infinity);
  if(cover&&cover!==solid){
   const front=cover.face?.normal.z>.99;
   const cosine=front?-ray.direction.dot(probe.set(0,0,1).transformDirection(cover.object.matrixWorld)):0;
   const extra=cosine>0 ? (.65-.275)/cosine : .006;
   far=Math.min(far,cover.distance+extra);
  }
  tagHits.length=0;
  for(const tag of tags)if(tag.visible)tag.raycast(caster,tagHits);
  const flags=new Map(tagHits.filter(h=>h.distance<=far).map(h=>[h.object.userData.lead,h.distance]));
  for(const {link,points,radius,bounds} of paths.values()){
   sphere.copy(bounds);
   sphere.radius+=(sphere.center.distanceTo(ray.origin)+sphere.radius)*pixel*pad;
   if(!ray.intersectsSphere(sphere)&&!flags.has(link.id))continue;
   let best=flags.has(link.id)?-1:Infinity,depth=flags.get(link.id)??Infinity;
   for(let i=1;i<points.length;i++){
    const d2=ray.distanceSqToSegment(points[i-1],points[i],probe,foot);
    const distance=probe.distanceTo(ray.origin);
    if(distance<camera.near||distance>far)continue;
    const width=pixel*distance;
    if(d2>(radius+width*pad)**2)continue;
    const offset=Math.sqrt(d2)/width;
    if(offset<best){best=offset;depth=distance}
   }
   if(Number.isFinite(best))candidates.push({link,depth,best});
  }
  // Give the visible strand priority at crossings, retaining neighbours
  // for the picker when two runs share a tray.
  candidates.sort((a,b)=>a.best-b.best||a.depth-b.depth);
  return candidates.map(c=>c.link);
 }
 return {register,hit,focus,tag(flag,id){flag.userData.lead=id;tags.push(flag)},
  update(camera,height){if(hot&&height)aura.uniforms.pixel.value=2/(camera.projectionMatrix.elements[5]*height)},
  clear(){focus(null);shell=null;paths.clear();tags.length=tagHits.length=0},
  dispose(){aura.dispose()}
 };
}
