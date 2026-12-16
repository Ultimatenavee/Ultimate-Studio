// Tokyo Platform by norio (MIT). The eclipse and depth wave share one pass.
// The lens maths use bottom-left coordinates. Render targets start at the top.
import {NodeMaterial} from 'three/webgpu';
import {Fn,If,abs,atan,clamp,cos,exp,float,floor,fract,length,mat2,max,min,mix,pow,
 positionGeometry,select,sin,smoothstep,step,texture,uv,vec2,vec3,vec4} from 'three/tsl';

const hash=Fn(([p])=>{
 const v=fract(p.xyx.mul(vec3(.1031,.103,.0973)));
 const h=v.add(v.dot(v.yzx.add(33.33)));
 return fract(h.x.add(h.y).mul(h.z));
});
const noise=Fn(([p])=>{
 const u=smoothstep(0,1,fract(p)),i=floor(p);
 return mix(mix(hash(i),hash(i.add(vec2(1,0))),u.x),mix(hash(i.add(vec2(0,1))),hash(i.add(1)),u.x),u.y);
});
const rotate=a=>mat2(cos(a),sin(a),sin(a).negate(),cos(a));

export function epochMaterial(a,b,erosion,clock,aspect,near,far){
 const read=(map,q)=>texture(map,vec2(q.x,q.y.oneMinus()));
 const distance=(target,q)=>float(near*far).div(float(far).sub(read(target.depthTexture,q).r.mul(far-near)));
 const disk=Fn(([p])=>{
  const r=max(.001,length(p)),theta=atan(p.y,p.x).add(clock.mul(27).div(pow(r,1.29)));
  const q=vec2(cos(theta),sin(theta)),lane=r.log().mul(7).add(noise(q.mul(3)).mul(.19));
  const jet=noise(vec2(lane.mul(3),q.x.mul(3))).add(noise(vec2(lane.mul(11),q.y.mul(4))).mul(.57))
   .add(noise(vec2(lane.mul(26),q.x.mul(6))).mul(.35));
  return smoothstep(1.42,1.84,r).mul(exp(max(0,r.sub(2.18)).mul(-.43)),smoothstep(7,11,r).oneMinus(),
   jet,jet,float(.84).sub(p.x.div(r).mul(.4)));
 });
 const eclipse=Fn(([q])=>{
  const plane=vec2(aspect,1),center=vec2(min(.15,float(.18).div(aspect)).add(.5),.653);
  const offset=q.sub(center).mul(plane);
  const grow=smoothstep(.155,.339,clock).mul(smoothstep(.478,.602,clock).oneMinus());
  const night=smoothstep(.062,.236,clock).mul(smoothstep(.533,.681,clock).oneMinus());
  const radius=min(.078,aspect.mul(.09)).mul(grow).add(.0001);
  const p=rotate(sin(clock.mul(4)).mul(.19).add(.08)).mul(offset).div(radius);
  const d=max(.001,length(p)),delta=offset.div(plane);
  const lens=q.sub(delta.div(d.mul(d).add(.12))),rgb=delta.mul(.035,night).div(max(.11,d));
  const room=vec3(read(a.texture,lens.sub(rgb)).r,read(a.texture,lens).g,read(a.texture,lens.add(rgb)).b);
  const field=lens.sub(center).mul(plane,530);
  const stars=step(.996,hash(floor(field))).mul(smoothstep(.15,.6,length(fract(field).sub(.5))).oneMinus());
  const mist=noise(field.mul(.008)).add(noise(field.mul(.025)).mul(.45));
  const space=mix(room,room.mul(.092).add(vec3(.007,.012,.038).mul(mist),stars),night);
  const farImage=p.mul(d.mul(d).reciprocal().oneMinus(),vec2(1,select(p.y.greaterThan(0),5.3,13)));
  const arc=disk(farImage).mul(smoothstep(1,1.045,d));
  const crossing=disk(p.mul(vec2(1,8.7))).mul(smoothstep(-.06,.045,p.y).oneMinus());
  const edge=abs(d.sub(1)).negate();
  const ring=exp(edge.mul(152)).mul(5).add(exp(edge.mul(17)).mul(.69));
  const fire=arc.add(crossing,ring,exp(edge.mul(1.2)).mul(.095,step(1,d))).mul(grow);
  return space.mul(mix(1,smoothstep(.996,1.015,d),grow))
   .add(vec3(1,.29,.042).mul(fire,1.43),vec3(.21,.34,.27).mul(fire,fire),
    vec3(.9,.48,.21).mul(exp(abs(p.y).mul(-18)),exp(abs(p.x).mul(-.43)),grow,.29));
 });
 const wave=Fn(([q])=>{
  const age=clamp(clock.sub(.685).div(.315),0,1),u=q.sub(.5).mul(vec2(min(2.15,aspect),1));
  const terrain=min(distance(a,q),distance(b,q));
  const local=texture(erosion,u.mul(.59).add(clock.mul(vec2(.32,.096)))).r;
  const edge=texture(erosion,u.mul(2.8).sub(clock.mul(vec2(.16,.8)))).r;
  const span=exp(terrain.mul(-.117)).mul(.72).add(length(u).mul(.18),local.sub(.5).mul(.22),edge.sub(.5).mul(.085),.045);
  const x=mix(-.28,1.31,age).sub(span),f=smoothstep(-.145,.145,x);
  const glow=exp(abs(x).mul(-16)),rim=exp(abs(x).mul(-66));
  const shift=vec2(.5).sub(q).mul(glow.mul(.041).add(rim.mul(.018)),local.add(.8));
  const c=mix(read(a.texture,q.add(shift)).rgb,read(b.texture,q.sub(shift)).rgb,f);
  return vec3(mix(c.r,read(a.texture,q).r,glow.mul(.43,f.oneMinus())),c.g,mix(c.b,read(b.texture,q).b,glow.mul(.43,f)))
   .add(vec3(1,.68,.27).mul(glow.mul(.41).add(rim.mul(.51)),edge.mul(.8).add(.22)),
    vec3(.055,.081,.093).mul(sin(age.mul(Math.PI)),local.add(.65)));
 });
 const material=new NodeMaterial();
 material.depthWrite=material.depthTest=material.toneMapped=false;
 material.vertexNode=vec4(positionGeometry.xy,0,1);
 material.fragmentNode=Fn(()=>{
  const c=vec3(0).toVar();
  If(clock.lessThan(.685),()=>{c.assign(eclipse(uv()))}).Else(()=>{c.assign(wave(uv()))});
  return vec4(c.add(vec3(.9,.61,.29).mul(exp(abs(clock.sub(.69)).mul(-77)),.42)),1);
 })();
 return material;
}
