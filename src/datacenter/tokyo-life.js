// WebGL adaptation of norio's lift, windfall, pond and shoals (Tokyo Platform,
// MIT, web/assets/datacenter/tokyo/LICENSE.txt). All dimensions are in metres.
import * as T from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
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

// Reuse the last planar view between updates. Distort it at full display
// resolution, including when the camera is stationary and the water moves.
function waterSurface(sky,clock,slopes,lite,side,rings){
 const geometry=new T.PlaneGeometry(22,48).translate(9.32*side,0,0);
 const shader={
  name:'Lily pool',
  uniforms:{textureMatrix:{value:new T.Matrix4()},tDiffuse:{value:null},color:{value:null},
   clock,rings:{value:rings},sky:{value:null},slopes:{value:null},mirrorWeight:{value:0}},
  vertexShader:`varying vec3 p;varying vec4 reflectionUV;uniform mat4 textureMatrix;
   void main(){
    reflectionUV=textureMatrix*vec4(position,1.);
    p=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`varying vec3 p;varying vec4 reflectionUV;
   uniform float clock,mirrorWeight;uniform vec4 rings[6];uniform sampler2D sky,slopes,tDiffuse;
   float ring(vec2 q,float age){
    float r=length(q);
    return sin(91.*r-39.*age)*exp(-abs(r-.42*age)*20.)*(1.-smoothstep(.22,1.,age));
   }
   void main(){
    vec2 q=p.xz;
    vec2 drift=vec2(.028,-.052)*clock;
    vec3 a=texture2D(slopes,q*vec2(.36,.51)+drift).rgb;
    vec3 b=texture2D(slopes,q.yx*vec2(.68,.42)-drift*.77).grb;
    vec2 micro=texture2D(slopes,q*1.95+.65*drift).rg-.5;
    vec2 tile=fract(q*.69)-.5;
    float rip=ring(tile,fract(clock*.53+floor(q.y*.69)*.676));
    vec2 d=(a.xy-.5)*.117+(b.xy-.5)*.076+micro*.018+normalize(tile+vec2(.0001))*.07*rip;
    // An analytic wave front for each recent tap or fish crest. No full
    // screen simulation or readback is needed for a calm, shallow flood.
    float crest=0.;
    for(int i=0;i<6;i++){
     float age=clock-rings[i].z;
     if(age<0.||age>2.25)continue;
     vec2 v=q-rings[i].xy;
     float r=length(v),front=r-age*.89;
     float wave=sin(front*41.)*exp(-abs(front)*9.)*smoothstep(.0,.1,age)*(1.-smoothstep(.23,2.25,age));
     float strength=wave*rings[i].w;
     d+=v/max(r,.013)*strength;
     crest+=strength;
    }
    vec3 n=normalize(vec3(d.x,1.,d.y));
    vec3 eye=normalize(p-cameraPosition);
    vec3 r=reflect(eye,n);
    vec2 uv=vec2(atan(r.z,r.x)*.15915494+.5,asin(clamp(r.y,-1.,1.))*.31831+.5);
    vec3 image=texture2D(sky,uv).rgb;
    if(mirrorWeight>.0){
     vec2 proj=reflectionUV.xy/max(.0001,reflectionUV.w)+d*.34;
     vec2 edge=min(proj,1.-proj);
     float fade=smoothstep(.001,.042,min(edge.x,edge.y));
     vec3 nearView=texture2D(tDiffuse,clamp(proj,.002,.998)).rgb;
     image=mix(image,nearView,fade*mirrorWeight);
    }
    float f=pow(1.-clamp(abs(dot(n,eye)),0.,1.),4.);
    float glint=pow(max(0.,dot(normalize(vec3(.31,.92,-.26)),r)),260.);
    vec3 light=mix(vec3(.012,.12,.112),image,.65+.34*f);
    light+=vec3(1.,.96,.79)*(glint*1.31+.1*max(0.,rip)+.061*a.b*b.b);
    light=light*clamp(1.+crest*4.,.34,1.45)+vec3(.52,.89,.98)*max(crest,0.)*1.67;
    float alpha=.246+.68*f+glint*.12+.47*smoothstep(2.,12.,distance(p.xz,cameraPosition.xz));
    gl_FragColor=vec4(light,min(1.,alpha+abs(crest)*2.18));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 };
 const surface=lite?new T.Mesh(geometry,new T.ShaderMaterial(shader)):
  new Reflector(geometry,{textureWidth:768,textureHeight:432,multisample:0,clipBias:.001,shader});
 const mat=surface.material,u=mat.uniforms;
 mat.transparent=true;mat.depthWrite=false;
 u.clock=clock;u.sky.value=sky;u.slopes.value=slopes;
 surface.rotation.x=-Math.PI/2;surface.renderOrder=3;
 if(!lite){
  const renderMirror=surface.onBeforeRender,lastEye=new T.Matrix4(),lens=new T.Vector2(),lastLens=new T.Vector2();
  let last=-Infinity;
  surface.onBeforeRender=(renderer,scene,camera)=>{
   const distance=camera.position.distanceTo(surface.parent.position);
   u.mirrorWeight.value=0;
   if(distance>6.5||(renderer.getRenderTarget()&&!renderer.getRenderTarget().isMainView)||!renderer.extensions.has('EXT_color_buffer_float'))return;
   const now=performance.now(),changed=!lastEye.equals(camera.matrixWorld)||!lastLens.equals(lens.set(camera.projectionMatrix.elements[0],camera.projectionMatrix.elements[5]));
   // Walking past, the mirror has to keep up with the view. Standing still,
   // only leaves and fish move in it.
   if(now-last>(changed?15:110)){
    renderMirror.call(surface,renderer,scene,camera);
    last=now;lastEye.copy(camera.matrixWorld);lastLens.copy(lens);
   }
   u.mirrorWeight.value=1-T.MathUtils.smoothstep(distance,4.,6.5);
  };
  mat.addEventListener('dispose',()=>surface.getRenderTarget().dispose());
 }
 return surface;
}
export function waterGarden(parent,maps,gallery,lite){
 const {x,z,side,deck}=banks[gallery?'museum':'datacenter'],clock={value:0},rand=random(30508);
 const pond=new T.Group();pond.name='2126 | flooded platform';
 pond.position.set(x,-.15,z);parent.add(pond);
 const frame=new T.MeshStandardMaterial({color:0x304343,metalness:.44,roughness:.42});
 const trim=new T.MeshStandardMaterial({color:0xab9e78,metalness:.51,roughness:.48});
 const base=new T.MeshStandardMaterial({color:0x628a7b,map:maps.forest,roughness:.49});
 base.onBeforeCompile=s=>{
  s.uniforms.clock=clock;s.uniforms.slopes={value:maps.slopes};
  s.fragmentShader='uniform float clock;uniform sampler2D slopes;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 pond=vMapUv*vec2(22.,48.);
    vec2 drift=vec2(.028,-.052)*clock;
    vec3 refraction=texture2D(slopes,pond*.69-drift).rgb;
    float caustic=texture2D(slopes,pond.yx*.94+drift*.81+refraction.gr*.046).b;
    vec3 gravel=texture2D(map,pond*.73+refraction.rg*.013).rgb;
    float shafts=pow(min(1.,caustic*refraction.b*1.64),.72);
    float deep=smoothstep(.05,.4,abs(vMapUv.x-.5));
    outgoingLight=outgoingLight*.16+gravel*vec3(.15,.34,.29)+vec3(.004,.046,.047)+vec3(.32,.61,.48)*shafts;
    outgoingLight*=.56+.44*deep;
    #include <opaque_fragment>`);
 };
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
 spread(flowers,range(lite?26:54,i=>[side*(i%2?-1.08:2.36)+rand()*.18,-.016,(rand()-.5)*21]));
 flowers.material.onBeforeCompile=s=>{
  s.uniforms.windTime=clock;
  s.vertexShader='uniform float windTime;\n'+s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\ntransformed.x+=uv.y*.051*sin(windTime*1.72+instanceMatrix[3].z*2.1+position.z);');
 };
 const reed=riverGrass(pond,lite);
 reed.material.onBeforeCompile=s=>{
  s.uniforms.clock=clock;
  s.vertexShader='uniform float clock;\n'+s.vertexShader.replace('#include <begin_vertex>',[
   '#include <begin_vertex>',
   'float curl=position.z*2.1+clock*1.66+position.x*.71;',
   'transformed.xz+=uv.y*uv.y*vec2(.032*sin(curl),.046*cos(curl*.75));',
   'transformed.x+=sign(position.x)*.44;'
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
