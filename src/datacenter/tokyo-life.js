// WebGL adaptation of norio's lift, windfall, pond and shoals (Tokyo Platform,
// MIT, web/assets/datacenter/tokyo/LICENSE.txt). All dimensions are in metres.
import * as T from 'three';
import {random,passTexture,windfall,pondPlants,fishBody,riverGrass} from './tokyo-primitives.js';

export const banks={
 datacenter:{x:7.93,z:2.96,side:1},
 museum:{x:-41.94,z:1.18,side:-1}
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
 const mat=new T.ShaderMaterial({
  uniforms:{time:clock,aspect,ticket:{value:pass}},side:T.DoubleSide,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,
  vertexShader:`
   attribute vec4 seed;
   uniform float time,aspect;
   varying vec2 vUv;
   varying float illumination,fade;
   mat2 rot(float r){return mat2(cos(r),sin(r),-sin(r),cos(r));}
   void main(){
    float t=clamp((time-.031-seed.w*.22)/(.51+seed.y*.28),0.,1.);
    float phase=seed.z*46.+t*(5.+3.*seed.x);
    float pull=smoothstep(.02,.79,t);
    float a=seed.x*6.283185+pull*4.74+time*1.6;
    vec2 p=mix(vec2((seed.x-.5)*aspect*2.6,-1.31-seed.y*.84),
      vec2(cos(a)*aspect,sin(a))*(.31+.9*seed.y),smoothstep(.0,.32,t));
    p+=vec2(sin(phase*1.2),cos(phase*.83))*.125;
    p*=1.-smoothstep(.54,.956,t);
    p.y+=.098;
    float depth=.66+seed.y*2.95+.34*sin(phase);
    vec3 paper=position;
    paper.z+=paper.x*paper.x*(.46*sin(phase*2.2)+.23)+.12*paper.x*paper.y;
    paper.xy=rot(a*1.31)*paper.xy;
    paper.yz=rot(phase*1.79)*paper.yz;
    paper.xz=rot(phase*.82)*paper.xz;
    float size=(.079+.083*seed.z)*(1.-smoothstep(.58,.97,t));
    vec2 pos=p+paper.xy*size/max(.36,depth+paper.z*size);
    pos.x/=aspect;
    gl_Position=vec4(pos,0.,1.);
    fade=smoothstep(.025,.17,t)*(1.-smoothstep(.59,.87,t))*(.62+.38*seed.w);
    illumination=.32+.57*abs(cos(phase*1.79))+.2*pull;
    vUv=uv;
   }`,
  fragmentShader:`
   varying vec2 vUv;varying float illumination,fade;
   uniform sampler2D ticket;
   void main(){
    vec3 card=texture2D(ticket,vUv).rgb;
    if(!gl_FrontFacing)card=mix(card,vec3(.64,.58,.43),.69);
    gl_FragColor=vec4(card*vec3(1.,.91,.74)*illumination,fade);
    #include <colorspace_fragment>
   }`
 });
 const mesh=new T.Mesh(geom,mat);mesh.name='Tokyo | transit passes';mesh.renderOrder=2;mesh.frustumCulled=false;
 stage.add(mesh);
 return ()=>{mesh.removeFromParent();geom.dispose();sheet.dispose();pass.dispose();mat.dispose()};
}

function waterSurface(sky,clock,slopes){
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{clock,sky:{value:sky},slopes:{value:slopes}},
  vertexShader:`varying vec3 p;void main(){
   p=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  fragmentShader:`varying vec3 p; uniform float clock;uniform sampler2D sky,slopes;
   float ring(vec2 q,float age){
    float r=length(q);
    return cos(77.*r-36.*age)*exp(-abs(r-.45*age)*15.)*(1.-smoothstep(.13,1.,age));
   }
   float wave(vec2 q){
    return .63*sin(q.x*13.+q.y*7.+clock*1.8)+.28*cos(q.y*27.+clock*2.4)+.18*sin(q.x*31.-q.y*14.+clock*3.1);
   }
   void main(){
    vec2 q=p.xz;
    vec2 drift=vec2(.028,-.052)*clock;
    vec2 a=texture2D(slopes,q*vec2(.33,.51)+drift).rg-.5;
    vec2 b=texture2D(slopes,q.yx*vec2(.61,.38)-drift*.77).gr-.5;
    vec2 d=a*.125+b*.074;
    vec3 n=normalize(vec3(d.x+.032*wave(q),1.,d.y+.028*wave(q.yx*.83)));
    vec3 eye=normalize(p-cameraPosition);
    vec3 r=reflect(eye,n);
    vec2 uv=vec2(atan(r.z,r.x)*.15915494+.5,asin(clamp(r.y,-1.,1.))*.31831+.5);
    vec3 horizon=texture2D(sky,uv).rgb;
    float f=.075+.69*pow(1.-abs(dot(n,eye)),3.);
    float glint=pow(max(0.,dot(normalize(vec3(.28,1.,.21)),r)),124.);
    vec2 tile=fract(q*.69)-.5;
    float rip=ring(tile,fract(clock*.53+floor(q.y*.69)*.676));
    gl_FragColor=vec4(mix(vec3(.009,.124,.123),horizon,.145+f)+glint*.76+max(rip,0.)*.28,.226+f*.67+glint*.15);
    #include <colorspace_fragment>
   }`
 });
 const surface=new T.Mesh(new T.PlaneGeometry(1.45,5.39),mat);
 surface.rotation.x=-Math.PI/2;surface.renderOrder=3;
 return surface;
}
export function waterGarden(parent,maps,gallery,lite){
 const {x,z}=banks[gallery?'museum':'datacenter'],clock={value:0},rand=random(30508);
 const pond=new T.Group();pond.name='Tokyo | lily pool';
 pond.position.set(x,.365,z);parent.add(pond);
 const frame=new T.MeshStandardMaterial({color:0x304343,metalness:.44,roughness:.42});
 const trim=new T.MeshStandardMaterial({color:0xab9e78,metalness:.51,roughness:.48});
 const base=new T.MeshStandardMaterial({color:0x628a7b,map:maps.forest,roughness:.49});
 base.onBeforeCompile=s=>{
  s.uniforms.clock=clock;s.uniforms.slopes={value:maps.slopes};
  s.fragmentShader='uniform float clock;uniform sampler2D slopes;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 pond=vMapUv*vec2(1.5,5.45);
    vec2 drift=vec2(.028,-.052)*clock;
    vec3 refraction=texture2D(slopes,pond*.69-drift).rgb;
    float caustic=texture2D(slopes,pond.yx*.94+drift*.81+refraction.gr*.046).b;
    outgoingLight=outgoingLight*.43+vec3(.006,.041,.043)+vec3(.29,.53,.44)*caustic*refraction.b;
    #include <opaque_fragment>`);
 };
 function solid(w,h,d,x,y,z,mat){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);
  m.position.set(x,y,z);pond.add(m);return m;
 }
 solid(1.5,.07,5.45,0,-.332,0,base);
 for(const s of [-1,1]){
  solid(.09,.4,5.56,s*.771,-.155,0,frame);
  solid(1.45,.4,.09,0,-.155,s*2.735,frame);
  solid(.105,.014,5.56,s*.771,.045,0,trim);
  solid(1.45,.014,.105,0,.045,s*2.735,trim);
 }
 const stones=new T.InstancedMesh(new T.IcosahedronGeometry(1,lite?1:2),new T.MeshStandardMaterial({map:maps.worn,roughness:.84}),lite?98:192);
 const pose=new T.Object3D(),colors=[0x8cac93,0xd7c29b,0xb3beba,0xa6b982,0x788f96];
 for(let i=0;i<stones.count;i++){
  const k=rand(),size=.034+rand()*.103;
  pose.position.set((i%2?1:-1)*(.54+rand()*.13),k*.145-.163,(rand()-.5)*5.24);
  pose.scale.set(size*.86,size*.73,size*1.37);pose.rotation.set(rand()*3.,k,rand());pose.updateMatrix();
  stones.setColorAt(i,new T.Color(colors[i%5]));stones.setMatrixAt(i,pose.matrix);
 }
 pond.add(stones,waterSurface(maps.skyline,clock,maps.slopes));pondPlants(pond);
 const reed=riverGrass(pond,lite);
 reed.material.onBeforeCompile=s=>{
  s.uniforms.clock=clock;
  s.vertexShader='uniform float clock;\n'+s.vertexShader.replace('#include <begin_vertex>',[
   '#include <begin_vertex>',
   'float curl=position.z*2.1+clock*1.66+position.x*.71;',
   'transformed.xz+=uv.y*uv.y*vec2(.032*sin(curl),.046*cos(curl*.75));',
   'transformed.xz=clamp(transformed.xz,vec2(-.713,-2.654),vec2(.713,2.654));'
  ].join('\n'));
 };
 const fish=new T.InstancedMesh(fishBody(),new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.35,emissive:0x090902,emissiveIntensity:.63}),lite?9:17);
 fish.name='Tokyo | shoal';fish.instanceMatrix.setUsage(T.DynamicDrawUsage);fish.frustumCulled=false;
 fish.material.onBeforeCompile=s=>{
  s.uniforms.clock=clock;
  s.vertexShader='uniform float clock;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float id=float(gl_InstanceID),part=clamp(.46-position.z,0.,1.);
   float beat=clock*(7.4+fract(id*.732)*3.7)+id*1.798;
   transformed.x+=(.014+part*part*.158)*sin(beat-part*4.6);`);
 };
 const shoal=Array.from({length:fish.count},(_,i)=>{
  fish.setColorAt(i,new T.Color([0xff8621,0xfff5e4,0x1e384a,0xff4108,0xf5edd1,0xffac28][i%6]));
  return {phi:i*2.41,rx:.2+rand()*.24,rz:1.14+rand()*1.14,rate:(i%3?1:-1)*(.23+rand()*.19),
    depth:.071+.137*rand(),size:.171+rand()*.163};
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
  fish.instanceMatrix.needsUpdate=true;
 };
 tick(0);return {tick,clock,fish:fish.count,leaves:drift.children[0].count};
}
