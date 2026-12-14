import * as T from 'three';

// Beyond the glass envelope. All coordinates are in metres, independent of rack layouts.
export function futureCity(lite){
 const root=new T.Group();root.name='2126 · Sky garden';
 const canopy=new T.Group();root.add(canopy);
 let seed=2126;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const batches=new Map(),dummy=new T.Object3D();
 function add(type,x,y,z,w,h,d,color,rx=0,ry=0,rz=0){
  if(!batches.has(type))batches.set(type,[]);
  dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(w,h,d);dummy.updateMatrix();
  batches.get(type).push([dummy.matrix.clone(),new T.Color(color)]);
 }
 const colors=[0x4a8297,0x30657d,0x8daba7,0x5c9ca5,0x38677b];
 for(let ring=0;ring<3;ring++){
  const n=18+ring*13;
  for(let i=0;i<n;i++){
   const a=(i+rand()*.53)*Math.PI*2/n,r=24+ring*20+rand()*7;
   const x=Math.cos(a)*r,z=Math.sin(a)*r,w=2+rand()*3,h=3+rand()*(14+ring*13);
   add('tower',x,(h-8)/2,z,w,h+8,w,colors[i%5]);
   const step=rand()>.5?1.8:3.4;
   for(let y=h;y>-.2;y-=step)add('facade',x,y,z,w+.19,.18,w+.19,0xb2d3d4);
   add('facade',x,h+.3,z,w*.72,.8,w*.72,0x42677a);
   for(const t of [-1,1])add('signal',x+w*.32*t,h*.5,z+w*.504,.08,h,.06,i%4?0x73edff:0xffad64);
   if(i%3===0)add('facade',x,h+1,z,.07,4,.07,0xffe1c3);
  }
 }
 // Elevated rail, bridge lighting and planting around the perimeter.
 for(const t of [-1,1]){
  for(const j of [0,1]){
   const offset=15*t;
   add('facade',j?offset:0,1.66,j?0:offset,j?.8:33,.28,j?33:.8,0x506d7a);
   add('signal',j?offset:0,1.78,j?0:offset,j?.83:33,.048,j?33:.83,0x88fff8);
   for(let k=-12;k<=12;k+=6)add('facade',j?offset:k,-1,j?k:offset,.34,5.3,.34,0x708a92);
  }
  for(let i=0;i<27;i++){
   const x=(i%2?t*(10.2+rand()*3):rand()*23-11),z=(i%2?rand()*24-12:t*(11.3+rand()*3)),y=.17+rand()**3*4;
   add('bark',x,(y-1)/2,z,.13,y+1,.13,0x654e3c);
   for(let k=0;k<17;k++)add('green',x+rand()*1.7-.85,y+rand()-.5,z+rand()*1.7-.85,.46+rand()*.7,.6+rand()*.6,.8+rand()*.48,[0x184838,0x5f9d43,0x408647,0x94ba50][k%4],rand(),rand());
  }
 }
 // Glazed overhead trusses and climbing philodendrons; invisible in cutaway view.
 for(let x=-9;x<=9;x+=3)add('truss',x,4.25,0,.075,.18,20,0x3a615f);
 for(let z=-10;z<=10;z+=2)add('truss',0,4.26,z,18,.09,.08,0x406878);
 for(let i=0;i<150;i++){
  const x=Math.floor(rand()*7)*3-9,z=rand()*20-10,n=3+Math.floor(rand()*rand()*15),phase=rand()*6;
  for(let k=0;k<n;k++){
   const t=phase+k*.36,bend=x+.1*Math.sin(t),a=z+.15*Math.cos(t);
   add('truss',bend,4.19-k*.079,a,.011,.13,.011,0x657c36,.58*Math.sin(t),0,.4*Math.cos(t));
   for(let s of [-1,1]){
    const angle=t+s*1.62,l=.052+rand()*.11;
    add('leaf',bend+Math.cos(angle)*l*.4,4.16-k*.079,a+Math.sin(angle)*l*.4,l,.025,l*.52,[0x306730,0x699c35,0x96bb36,0x519031][k%4],rand()*.62,-angle,-.3-rand()*.77);
   }
  }
 }
 for(const [kind,rows] of batches){
  const material=kind==='signal'?new T.MeshBasicMaterial({toneMapped:false}):new T.MeshStandardMaterial({roughness:.66,metalness:kind==='tower'?.45:.09});
  if(kind==='tower'){
   material.defines={USE_UV:''};
   material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 cell=vUv*vec2(12.,60.);
    vec2 p=fract(cell);float pane=step(.19,p.x)*step(.25,p.y);
    float lamp=step(.85,fract(sin(dot(floor(cell),vec2(43.7,78.1)))*8324.));
    diffuseColor.rgb=diffuseColor.rgb*(.45+.58*pane)+vec3(.9,.67,.33)*lamp*pane*.55;
   `)};
  }
  const geo=kind==='green'?new T.IcosahedronGeometry(.67,0):kind==='leaf'?new T.OctahedronGeometry(.85,0):new T.BoxGeometry();
  const mesh=new T.InstancedMesh(geo,material,rows.length);
  rows.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});
  (['leaf','truss'].includes(kind)?canopy:root).add(mesh);
 }
 const sky=new T.Mesh(new T.SphereGeometry(125,lite?24:48,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,toneMapped:false,
  vertexShader:'varying vec3 pos;void main(){pos=position-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 pos;
  float hash(vec2 p){return fract(sin(dot(p,vec2(21.1,33.87)))*4578.7);}
  float noise(vec2 p){
   vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
   return mix(mix(hash(p),hash(p+vec2(1,0)),f.x),mix(hash(p+vec2(0,1)),hash(p+1.),f.x),f.y);
  }
  void main(){
   vec3 v=normalize(pos);vec2 q=v.xz/max(.07,v.y+.14)*2.;
   float mist=.48*noise(q)+.28*noise(q*2.6)+.16*noise(q*6.)+.08*noise(q*16.);
   vec3 sky=mix(vec3(.89,.98,.93),vec3(.105,.52,.88),smoothstep(-.12,.63,v.y));
   sky=mix(sky,vec3(.99,.96,.87),smoothstep(.46,.76,mist)*.89);
   float sun=max(0.,dot(v,normalize(vec3(1.,.47,-.32))));
   gl_FragColor=vec4(sky+vec3(1.,.76,.41)*(pow(sun,35.)*.7+pow(sun,900.)),1.);
  }`
 }));
 root.add(sky);
 const water=new T.Mesh(new T.PlaneGeometry(185,185),new T.MeshStandardMaterial({color:0x3f8888,metalness:.52,roughness:.23}));
 water.position.y=-.47;water.rotation.x=-Math.PI/2;root.add(water);
 root.traverse(o=>{o.userData.cameraIgnore=true;o.raycast=()=>{}});
 return {root,canopy};
}
