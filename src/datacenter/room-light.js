import * as T from 'three';

// Metal used to mirror one invented studio, whichever room and year it stood
// in. Photograph the room that is really there instead: once for each room and
// year, from above the cabinets, and again only when its furniture moves.
//
// `at` is where the photograph is taken and `box` is the shell it is folded
// back onto, so the lamp rows stay in place while the eye moves along the hall.
// `lamps` says how much brighter than white a lamp is, which shades of white
// count as one, and how much of the room's colour to keep.
// `base` lights the room for its own photograph. `power` is what replaces it.
const ROOMS={
 'datacenter/2026':{at:[0,2.45,0],box:[[-9,0,-10],[9,4.03,10]],base:.94,lamps:[4,.9,.96,1],power:.9},
 'datacenter/2126':{at:[0,2.45,0],box:[[-13,-.3,-14],[17,9,14]],base:.63,lamps:[2.2,.3,.7,.55],power:2.3},
 'museum/2026':{at:[-24.5,3.1,1.6],box:[[-43,0,-12],[-9,5.4,12]],base:.55,lamps:[4,.6,.72,.4],power:1},
 'museum/2126':{at:[-24.5,3.1,1.6],box:[[-46,-.3,-17],[-6,11,17]],base:.52,lamps:[2.2,.3,.7,.55],power:1.1}
};

// Every standard material shares this block: corner, corner, viewpoint. The w
// of the first corner switches it on. A typed array is passed by reference when
// Three copies a uniform, so writing here reaches all materials at once.
const frame=new Float32Array(12);
const shell=/* glsl */`
#if defined( STANDARD ) && defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
 uniform vec4 roomFrame[ 3 ];
 vec3 roomRay( vec3 ray ) {
  if ( roomFrame[ 0 ].w < .5 ) return ray;
  vec3 at = cameraPosition - ( vec4( vViewPosition, 0. ) * viewMatrix ).xyz;
  vec3 low = roomFrame[ 0 ].xyz, high = roomFrame[ 1 ].xyz;
  if ( any( lessThan( at, low - .2 ) ) || any( greaterThan( at, high + .2 ) ) ) return ray;
  at = clamp( at, low + .01, high - .01 );
  vec3 way = mix( vec3( -1. ), vec3( 1. ), step( 0., ray ) ) * max( abs( ray ), vec3( 1e-4 ) );
  vec3 reach = ( mix( low, high, step( 0., ray ) ) - at ) / way;
  return normalize( at + way * min( min( reach.x, reach.y ), reach.z ) - roomFrame[ 2 ].xyz );
 }
#else
 #define roomRay( ray ) ray
#endif
`;
const turned='reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );';
export function patchReflections(){
 const chunk=T.ShaderChunk.envmap_physical_pars_fragment;
 if(chunk.includes('roomRay'))return true;
 if(!chunk.includes(turned))return false;
 T.ShaderChunk.envmap_physical_pars_fragment=shell+chunk.replace(turned,turned+'\n reflectVec = roomRay( reflectVec );');
 T.ShaderLib.physical.uniforms.roomFrame={value:frame};
 return true;
}

// The photograph is taken through the canvas path, tone curve and all, because
// every program for it already exists. This undoes the curve: lamps that filled
// the scale come back many times brighter than the paint beside them.
const develop=/* glsl */`
 uniform sampler2D shot;uniform float exposure;uniform vec4 lamps;varying vec2 uv0;
 void main(){
  vec3 c=texture2D(shot,uv0).rgb;
  c=mix(pow((c+.055)/1.055,vec3(2.4)),c/12.92,vec3(lessThanEqual(c,vec3(.04045))));
  // Undo the curve on brightness alone. Hue stays as the eye saw it.
  float seen=max(dot(c,vec3(.2126,.7152,.0722)),1e-5),y=min(seen,.965);
  float a=1.-.983729*y,b=.0245786-.432951*y,k=-(.000090537+.238081*y);
  float light=(-b+sqrt(b*b-4.*a*k))/(2.*a)*.6/exposure;
  // The curve ends at white. A tube is far brighter than the white it shows.
  light*=1.+lamps.x*smoothstep(lamps.y,lamps.z,seen);
  // Leaves all around would dye the steel. Keep part of their colour.
  gl_FragColor=vec4(min(mix(vec3(1.),c/seen,lamps.w)*light,vec3(64.)),1.);
 }`;

const SIDES=[[[1,0,0],[0,1,0]],[[-1,0,0],[0,1,0]],[[0,1,0],[0,0,-1]],[[0,-1,0],[0,0,1]],[[0,0,1],[0,1,0]],[[0,0,-1],[0,1,0]]];

export function createRoomLight({renderer,scene,studio,size=256,prepare=()=>()=>{}}){
 // Node tests drive the scene with a stand-in renderer.
 const live=typeof renderer.setRenderTarget==='function'&&patchReflections();
 const prints=new Map(),stale=new Map();
 let shot=null,cube=null,film=null,pmrem=null,quad=null,flat=null,job=null,current='';
 const lens=new T.PerspectiveCamera(-90,1,.05,120);
 function open(){
  if(shot)return;
  shot=new T.WebGLRenderTarget(size,size,{depthBuffer:true});
  shot.texture.colorSpace=renderer.outputColorSpace;shot.texture.internalFormat='RGBA8';shot.isXRRenderTarget=true;
  cube=new T.WebGLCubeRenderTarget(size,{type:T.HalfFloatType,colorSpace:T.LinearSRGBColorSpace,generateMipmaps:false,depthBuffer:false});
  film=new T.ShaderMaterial({uniforms:{shot:{value:shot.texture},exposure:{value:1},lamps:{value:new T.Vector4()}},vertexShader:'varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:develop,depthTest:false,depthWrite:false,toneMapped:false,blending:T.NoBlending});
  quad=new T.Mesh(new T.PlaneGeometry(2,2),film);quad.frustumCulled=false;flat=new T.Scene();flat.add(quad);
  pmrem=new T.PMREMGenerator(renderer);
 }
 function face(name,i){
  const {at,base}=ROOMS[name],[way,up]=SIDES[i],kept={environment:scene.environment,power:scene.environmentIntensity,on:frame[3]};
  lens.position.set(...at);lens.up.set(...up);lens.lookAt(at[0]+way[0],at[1]+way[1],at[2]+way[2]);lens.updateMatrixWorld();
  scene.environment=studio;scene.environmentIntensity=base;exposed=false;
  renderer.setRenderTarget(shot);renderer.render(scene,lens);
  film.uniforms.exposure.value=renderer.toneMappingExposure;film.uniforms.lamps.value.set(...ROOMS[name].lamps);
  renderer.setRenderTarget(cube,i);renderer.render(flat,lens);
  scene.environment=kept.environment;scene.environmentIntensity=kept.power;exposed=true;
 }
 // False while the room is photographed by the light of the studio.
 let exposed=true;
 function finish(name){
  const next=pmrem.fromCubemap(cube.texture);
  prints.get(name)?.dispose();prints.set(name,next);
 }
 // Straight up from the viewpoint, for whoever decides what is worth drawing.
 function aim(name){
  const {at}=ROOMS[name];lens.position.set(...at);lens.up.set(0,0,-1);lens.lookAt(at[0],at[1]+1,at[2]);lens.updateMatrixWorld();return lens;
 }
 function expose(name,sides){
  const target=renderer.getRenderTarget(),level=renderer.getActiveMipmapLevel(),side=renderer.getActiveCubeFace(),restore=prepare(name,aim(name));
  try{for(const i of sides)face(name,i)}
  finally{restore();renderer.setRenderTarget(target,side,level)}
 }
 return {
  // Called before each frame is drawn. The first visit to a room takes its
  // picture at once. Later ones are taken one side per frame, out of sight.
  update(room,year,{now=0,calm=true,ambient=1}={}){
   const name=room+'/'+year,spec=ROOMS[name];
   if(!live||!spec)return false;
   let busy=false;
   if(!prints.has(name)){open();expose(name,[0,1,2,3,4,5]);finish(name);stale.delete(name);job=null;busy=true;}
   else if(calm&&(stale.get(name)??Infinity)<=now){
    if(job?.name!==name)job={name,side:0};
    if(job.side<6)expose(name,[job.side++]);
    else{finish(name);stale.delete(name);job=null;}
    busy=true;
   }
   current=name;
   scene.environment=prints.get(name).texture;scene.environmentIntensity=spec.power*ambient;
   return busy;
  },
  // Furniture moved or a picture arrived. Wait for the last of them.
  changed(when){for(const name of prints.keys())stale.set(name,when);job=null;},
  waiting:()=>stale.has(current),
  // Only this scene stands inside the room. The product viewers do not.
  enter(){
   const spec=exposed&&ROOMS[current];frame[3]=spec?1:0;
   if(spec){frame.set(spec.box[0],0);frame.set(spec.box[1],4);frame.set(spec.at,8);}
  },
  leave(){frame[3]=0;},
  rooms:ROOMS,prints,
  dispose(){for(const p of prints.values())p.dispose();prints.clear();shot?.dispose();cube?.dispose();film?.dispose();quad?.geometry.dispose();pmrem?.dispose();shot=null;}
 };
}
