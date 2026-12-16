// WebGPU adaptation of norio's lift, windfall, pond and shoals (Tokyo Platform,
// MIT, web/assets/datacenter/tokyo/LICENSE.txt). All dimensions are in metres.
import * as T from 'three';
import {NodeMaterial,MeshStandardNodeMaterial} from 'three/webgpu';
import {Fn,abs,asin,atan,attribute,cameraPosition,clamp,cos,exp,float,floor,fract,frontFacing,instanceIndex,
 length,mat2,max,min,mix,modelWorldMatrix,normalize,positionGeometry,positionLocal,positionWorld,pow,reflect,reflector,
 select,sign,sin,smoothstep,texture,uniform,uv,varyingProperty,vec2,vec3,vec4} from 'three/tsl';
import {random,passTexture,windfall,pondPlants,fishBody,riverGrass} from './tokyo-primitives.js';

export const banks={
 datacenter:{wall:9,deck:10,x:12.48,z:3,side:1},
 museum:{wall:-43,deck:-44,x:-46.48,z:1.1,side:-1}
};

// The overlay shares the lens clock. A subdivided strip bends in two axes
// before rotation and perspective projection. No camera readbacks or CPU loops.
export function ticketStorm(stage,clock,aspect,lite){
 const count=lite?52:108,rand=random(1061);
 const pass=passTexture(),sheet=new T.PlaneGeometry(1,.49,10,3);
 const geom=new T.InstancedBufferGeometry();
 geom.index=sheet.index;geom.attributes=sheet.attributes;geom.instanceCount=count;
 const seeds=new Float32Array(count*4);
 for(let i=0;i<count;i++)seeds.set([rand(),rand(),rand(),rand()],4*i);
 geom.setAttribute('seed',new T.InstancedBufferAttribute(seeds,4));
 const mat=new NodeMaterial();
 Object.assign(mat,{side:T.DoubleSide,transparent:true,depthTest:false,depthWrite:false,toneMapped:false});
 const fade=varyingProperty('float'),light=varyingProperty('float');
 const rotate=a=>mat2(cos(a),sin(a),sin(a).negate(),cos(a));
 mat.vertexNode=Fn(()=>{
  const seed=attribute('seed','vec4');
  const t=clamp(clock.sub(.031,seed.w.mul(.22)).div(seed.y.mul(.28).add(.51)),0,1);
  const phase=seed.z.mul(46).add(t.mul(seed.x.mul(3).add(5)));
  const pull=smoothstep(.02,.79,t),a=seed.x.mul(2*Math.PI).add(pull.mul(4.74),clock.mul(1.6));
  const start=vec2(seed.x.sub(.5).mul(aspect,2.6),seed.y.mul(-.84).sub(1.31));
  const end=vec2(cos(a).mul(aspect),sin(a)).mul(seed.y.mul(.9).add(.31));
  const p=mix(start,end,smoothstep(0,.32,t)).add(vec2(sin(phase.mul(1.2)),cos(phase.mul(.83))).mul(.125))
   .mul(smoothstep(.54,.956,t).oneMinus()).add(vec2(0,.098));
  const depth=seed.y.mul(2.95).add(.66,sin(phase).mul(.34));
  const {x,y}=positionGeometry;
  const bend=x.mul(x,sin(phase.mul(2.2)).mul(.46).add(.23)).add(x.mul(y,.12));
  const xy=rotate(a.mul(1.31)).mul(positionGeometry.xy);
  const yz=rotate(phase.mul(1.79)).mul(vec2(xy.y,bend));
  const xz=rotate(phase.mul(.82)).mul(vec2(xy.x,yz.y));
  const size=seed.z.mul(.083).add(.079).mul(smoothstep(.58,.97,t).oneMinus());
  const pos=p.add(vec2(xz.x,yz.x).mul(size).div(max(.36,depth.add(xz.y.mul(size)))));
  fade.assign(smoothstep(.025,.17,t).mul(smoothstep(.59,.87,t).oneMinus(),seed.w.mul(.38).add(.62)));
  light.assign(abs(cos(phase.mul(1.79))).mul(.57).add(.32,pull.mul(.2)));
  return vec4(pos.x.div(aspect),pos.y,0,1);
 })();
 const card=texture(pass).rgb;
 mat.fragmentNode=vec4(select(frontFacing,card,mix(card,vec3(.64,.58,.43),.69)).mul(vec3(1,.91,.74),light),fade);
 const mesh=new T.Mesh(geom,mat);mesh.name='Tokyo | transit passes';mesh.renderOrder=2;mesh.frustumCulled=false;
 stage.add(mesh);
 return ()=>{mesh.removeFromParent();geom.dispose();sheet.dispose();pass.dispose();mat.dispose()};
}

export const skyUV=d=>vec2(atan(d.z,d.x).mul(.15915494).add(.5),asin(clamp(d.y,-1,1)).mul(.31831).add(.5));

function waterSurface(sky,clock,slopes,lite,side,rings){
 const geometry=new T.PlaneGeometry(22,48).translate(9.32*side,0,0);
 const mat=new NodeMaterial(),surface=new T.Mesh(geometry,mat);
 mat.name='Lily pool';mat.transparent=true;mat.depthWrite=false;
 surface.rotation.x=-Math.PI/2;surface.renderOrder=3;
 const q=positionWorld.xz,drift=vec2(.028,-.052).mul(clock);
 const a=texture(slopes,q.mul(vec2(.36,.51)).add(drift)).rgb;
 const b=texture(slopes,q.yx.mul(vec2(.68,.42)).sub(drift.mul(.77))).grb;
 const micro=texture(slopes,q.mul(1.95).add(drift.mul(.65))).rg.sub(.5);
 const tile=fract(q.mul(.69)).sub(.5);
 const age=fract(clock.mul(.53).add(floor(q.y.mul(.69)).mul(.676)));
 const rip=sin(length(tile).mul(91).sub(age.mul(39))).mul(exp(abs(length(tile).sub(age.mul(.42))).mul(-20)),smoothstep(.22,1,age).oneMinus());
 let d=a.xy.sub(.5).mul(.117).add(b.xy.sub(.5).mul(.076),micro.mul(.018),normalize(tile.add(.0001)).mul(.07,rip));
 let crest=float(0);
 for(const ring of rings){
  const wake=uniform(ring),t=clock.sub(wake.z),v=q.sub(wake.xy),r=length(v),front=r.sub(t.mul(.89));
  const strength=sin(front.mul(41)).mul(exp(abs(front).mul(-9)),smoothstep(0,.1,t),smoothstep(.23,2.25,t).oneMinus(),wake.w);
  d=d.add(v.div(max(r,.013)).mul(strength));crest=crest.add(strength);
 }
 const n=normalize(vec3(d.x,1,d.y)),eye=normalize(positionWorld.sub(cameraPosition)),r=reflect(eye,n);
 let image=texture(sky,skyUV(r)).rgb;
 if(!lite){
  const mirror=reflector({resolutionScale:.45,bounces:false});
  surface.add(mirror.target);
  mirror.uvNode=mirror.uvNode.add(d.mul(.34));
  const edge=min(mirror.uvNode,mirror.uvNode.oneMinus());
  const fade=smoothstep(.001,.042,min(edge.x,edge.y));
  const weight=smoothstep(4,6.5,length(cameraPosition.sub(modelWorldMatrix[3].xyz))).oneMinus();
  image=mix(image,mirror.rgb,fade.mul(weight));
  mat.addEventListener('dispose',()=>mirror.dispose());
 }
 const f=pow(clamp(abs(n.dot(eye)),0,1).oneMinus(),4);
 const glint=pow(max(0,normalize(vec3(.31,.92,-.26)).dot(r)),260);
 const light=mix(vec3(.012,.12,.112),image,f.mul(.34).add(.65))
  .add(vec3(1,.96,.79).mul(glint.mul(1.31).add(max(0,rip).mul(.1),a.b.mul(b.b,.061))))
  .mul(clamp(crest.mul(4).add(1),.34,1.45)).add(vec3(.52,.89,.98).mul(max(crest,0),1.67));
 const alpha=f.mul(.68).add(.246,glint.mul(.12),smoothstep(2,12,length(q.sub(cameraPosition.xz))).mul(.47),abs(crest).mul(2.18));
 mat.fragmentNode=vec4(light,min(1,alpha));
 return surface;
}
export function waterGarden(parent,maps,gallery,lite){
 const {x,z,side,deck}=banks[gallery?'museum':'datacenter'],clock=uniform(0),rand=random(30508);
 const pond=new T.Group();pond.name='2126 | flooded platform';
 pond.position.set(x,-.15,z);parent.add(pond);
 const frame=new T.MeshStandardMaterial({color:0x304343,metalness:.44,roughness:.42});
 const trim=new T.MeshStandardMaterial({color:0xab9e78,metalness:.51,roughness:.48});
 const base=new MeshStandardNodeMaterial({color:0x628a7b,map:maps.forest,roughness:.49});
 const pondUV=uv().mul(vec2(22,48)),flow=vec2(.028,-.052).mul(clock);
 const refraction=texture(maps.slopes,pondUV.mul(.69).sub(flow));
 const caustic=texture(maps.slopes,pondUV.yx.mul(.94).add(flow.mul(.81),refraction.gr.mul(.046))).b;
 const gravel=texture(maps.forest,pondUV.mul(.73).add(refraction.rg.mul(.013))).rgb;
 const shafts=pow(min(1,caustic.mul(refraction.b,1.64)),.72);
 base.emissiveNode=gravel.mul(vec3(.15,.34,.29)).add(vec3(.004,.046,.047),vec3(.32,.61,.48).mul(shafts))
  .mul(smoothstep(.05,.4,abs(uv().x.sub(.5))).mul(.44).add(.56));
 base.color.multiplyScalar(.16);
 function solid(w,h,d,x,y,z,mat){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);
  m.position.set(x,y,z);pond.add(m);return m;
 }
 // A continuous flooded strip along the building, below the sill. The
 // viewing walk meets the interior through a single two-metre opening.
 solid(22,.08,48,9.32*side,-.39,0,base);
 const steel=new T.MeshStandardMaterial({map:maps.oxide,roughness:.86,metalness:.21});
 const deckFinish=new T.MeshStandardMaterial({color:0x879b93,map:maps.worn,roughness:.7,metalness:.19});
 solid(2.04,.19,12,deck-x,.055,0,deckFinish);
 solid(.16,.07,12,deck-x+side*.91,.169,0,trim);
 solid(1.48,.1,2,deck-x-side*.38,.103,0,deckFinish);
 function repeat(geo,mat,rows){
  const mesh=new T.InstancedMesh(geo,mat,rows.length);
  rows.forEach((row,i)=>mesh.setMatrixAt(i,new T.Matrix4().makeTranslation(...row)));
  mesh.receiveShadow=true;pond.add(mesh);return mesh;
 }
 const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
 repeat(new T.BoxGeometry(1.8,.012,.023),steel,range(40,i=>[deck-x,.156,i*.3-5.85]));
 // Rusted conduits and partly submerged sleepers among the fish.
 repeat(new T.BoxGeometry(.07,.15,46),steel,[-.97,.97].map(v=>[v,-.22,0]));
 repeat(new T.BoxGeometry(2.55,.095,.22),steel,range(58,i=>[0,-.30,i*.79-22.5]));
 repeat(new T.BoxGeometry(.105,4.5,.105),steel,[-9.45,-6.3,-3.15,3.15,6.3,9.45].map(v=>[-side*.81,1.91,v]));
 solid(.16,.2,21,-side*.81,3.78,0,steel);
 const rings=range(6,()=>new T.Vector4(0,0,-10,0));
 const level=new T.Plane(new T.Vector3(0,1,0),.15),point=new T.Vector3();
 let ringIndex=0,nextWake=0,wakeIndex=0;
 function splash(ray){
  if(!ray.intersectPlane(level,point))return false;
  const offset=(point.x-x)*side;
  if(offset < -1.4||offset>20||Math.abs(point.z-z)>23||ray.origin.distanceTo(point)>10||(ray.origin.x-deck)*side< -1)return false;
  rings[ringIndex++%4].set(point.x,point.z,clock.value,.23);return true;
 }
 const stones=new T.InstancedMesh(new T.IcosahedronGeometry(1,lite?1:2),new T.MeshStandardMaterial({map:maps.worn,roughness:.84}),lite?98:192);
 const pose=new T.Object3D(),colors=[0x8cac93,0xd7c29b,0xb3beba,0xa6b982,0x788f96];
 for(let i=0;i<stones.count;i++){
  const k=rand(),size=.034+rand()*.103;
  pose.position.set((i%2?1:-1)*(.96+rand()*.29),k*.145-.163,(rand()-.5)*13.4);
  pose.scale.set(size*.86,size*.73,size*1.37);pose.rotation.set(rand()*3.,k,rand());pose.updateMatrix();
  stones.setColorAt(i,new T.Color(colors[i%5]));stones.setMatrixAt(i,pose.matrix);
 }
 pond.add(stones,waterSurface(maps.skyline,clock,maps.slopes,lite,side,rings));
 const pads=pondPlants(pond),flowers=pondPlants(pond,true);
 function spread(mesh,positions){
  mesh.removeFromParent();
  const clumps=repeat(mesh.geometry,mesh.material,positions);
  clumps.name='Station | '+(mesh===pads?'water lilies':'summer flowers');
 }
 spread(pads,[[0,0,0],[.06,.001,-5.38],[0,.001,5.39],[side*1.96,0,1.39],[side*2.35,.002,-4.42]]);
 function sway(mesh,offset){
  const old=mesh.material;
  mesh.material=new MeshStandardNodeMaterial().copy(old);
  mesh.material.positionNode=positionLocal.add(offset);
  old.dispose();
 }
 const p=positionGeometry,id=float(instanceIndex);
 sway(flowers,vec3(uv().y.mul(.051,sin(clock.mul(1.72).add(id.mul(2.1),p.z))),0,0));
 spread(flowers,range(lite?26:54,i=>[side*(i%2?-1.08:2.36)+rand()*.18,-.016,(rand()-.5)*21]));
 const reed=riverGrass(pond,lite);
 const curl=p.z.mul(2.1).add(clock.mul(1.66),p.x.mul(.71));
 sway(reed,vec3(sin(curl).mul(.032),0,cos(curl.mul(.75)).mul(.046)).mul(uv().y,uv().y).add(vec3(sign(p.x).mul(.44),0,0)));
 const fish=new T.InstancedMesh(fishBody(),new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.35,emissive:0x090902,emissiveIntensity:.63}),lite?9:17);
 fish.name='Tokyo | shoal';fish.instanceMatrix.setUsage(T.DynamicDrawUsage);fish.frustumCulled=false;
 const part=clamp(float(.46).sub(p.z),0,1);
 const beat=clock.mul(fract(id.mul(.732)).mul(3.7).add(7.4)).add(id.mul(1.798));
 sway(fish,vec3(part.mul(part,.158).add(.014).mul(sin(beat.sub(part.mul(4.6)))),0,0));
 const shoal=Array.from({length:fish.count},(_,i)=>{
  fish.setColorAt(i,new T.Color([0xff8621,0xfff5e4,0x1e384a,0xff4108,0xf5edd1,0xffac28][i%6]));
  return {phi:i*2.41,rx:.28+rand()*.32,rz:1.1+rand()*1.65,rate:(i%3?1:-1)*(.23+rand()*.19),
    depth:.071+.114*rand(),size:.212+rand()*.166};
 });
 pond.add(fish);
 const drift=new T.Group();parent.add(drift);
 if(gallery)drift.position.x=-38.9;
 const gaps=gallery?[[-1,-10,9],[1,-8,8]]:[[-1,-9,9],[1,-9,9]];
 const fall=windfall(drift,gaps);
 const tick=t=>{
  clock.value=t;fall(t);
  shoal.forEach(({phi,rx,rz,rate,depth,size},i)=>{
   const a=t*rate+phi+.091*Math.sin(.81*t+phi),dir=Math.sign(rate);
   pose.position.set(rx*Math.sin(a),-depth+.018*Math.cos(.92*t+i),rz*Math.cos(a));
   pose.rotation.set(0,Math.atan2(dir*rx*Math.cos(a),-dir*rz*Math.sin(a))+.046*Math.sin(7*t+i),0);
   pose.scale.setScalar(size);pose.updateMatrix();fish.setMatrixAt(i,pose.matrix);
  });
  if(t>=nextWake){
   const i=wakeIndex++%shoal.length,o=shoal[i],a=t*o.rate+o.phi+.091*Math.sin(.81*t+o.phi);
   if(o.depth<.155)rings[4+wakeIndex%2].set(x+o.rx*Math.sin(a),z+o.rz*Math.cos(a),t,.061);
   nextWake=t+.76;
  }
  fish.instanceMatrix.needsUpdate=true;
 };
 tick(0);return {tick,clock,splash,fish:fish.count,leaves:drift.children[0].count};
}
