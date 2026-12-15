// Offline scene export. All station generators are loaded from the original checkout.
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {buildCity} from 'tokyo:city';
import {afterCity} from 'tokyo:afterCity';
import {loadSurfaces} from 'tokyo:surface';
import {woodland} from 'tokyo:wildTrees';
import {frame,lighting} from 'tokyo:canopy';
import {reclaim} from 'tokyo:overgrowth';
import {random} from 'tokyo:parts';

const output=new T.Group(),maps=new Map();
function picture(name,image,size,detail=false){
 const c=document.createElement('canvas');c.width=c.height=size;
 const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,size,size);
 return window.writeGarden(name+(detail?'hd':'')+'.webp',c.toDataURL('image/webp',detail?.967:.89));
}
function pack(name,build){
 const group=new T.Group(),parts=new Map();
 build(group);group.updateMatrixWorld(true);
 group.traverseVisible(m=>{
  if(!m.isMesh)return;
  const mat=m.material,finish=mat.userData.finish;
  const key=finish||(mat.map?'bark':'metal');
  if(mat.map)maps.set(key,mat.map.image);
  if(!parts.has(key))parts.set(key,{p:[],n:[],c:[],uv:[],index:[]});
  const {p,n,c,uv,index}=parts.get(key),base=p.length/3;
  const geo=m.geometry.clone().applyMatrix4(m.matrixWorld),a=geo.attributes;
  p.push(...a.position.array);n.push(...a.normal.array);
  for(let i=0;i<a.position.count;i++){
   const color=mat.color.clone();
   if(a.color)color.multiply(new T.Color().fromBufferAttribute(a.color,i));
   c.push(...color.toArray());uv.push(a.uv?.getX(i)??0,a.uv?.getY(i)??0);
  }
  for(let i=0;i<(geo.index?.count||a.position.count);i++)index.push(base+(geo.index?.getX(i)??i));
 });
 for(const [key,data] of parts){
  const geometry=new T.BufferGeometry();geometry.setIndex(data.index);
  for(const [key,array,n] of [['position',data.p,3],['normal',data.n,3],['uv',data.uv,2],['color',data.c,3]])geometry.setAttribute(key,new T.Float32BufferAttribute(array,n));
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true}));mesh.name=name+'_'+key;
  output.add(mesh);
 }
}
async function originalModels(detail,geometryOnly=false){
 pack('tree',g=>woodland(g).tree(12,0,0,6.5));
 pack('sapling',g=>woodland(g).tree(0,0,0,5.4,true));
 pack('bough',g=>{
  const grove=woodland(g);
  const path=[new T.Vector3(),new T.Vector3(.26,-.58,.08),new T.Vector3(.35,-1.08,.19),new T.Vector3(.24,-1.72,.06)];
  grove.vine(path);
  for(const p of path.slice(1))grove.cluster(p,.43,true,4);
 });
 pack('track',g=>woodland(g).trackTree(7.84,0,1,1));
 pack('curtain',g=>{const p=reclaim(g);p.curtain(0,0,0,.53,1.42,11);p.finish()});
 pack('garden',g=>{
  const p=reclaim(g),rng=random(2126);
  for(let j=0;j<29;j++){
   const x=(rng()-.5)*1.38,z=(rng()-.5)*.46;
   p.spray(x,0,z,.09+rng()*.35);
   if(j%3===0)p.crown(x,.02,z,.13+rng()*.39,j%2===0);
  }
  p.finish();
 });
 pack('truss',g=>frame(g,0,true));
 pack('fluorescent',g=>lighting(g,0,0,false));
 if(!geometryOnly)for(const [key,img] of maps)await picture(key,img,detail?img.width:key==='bark'?384:1024,detail);
 if(detail)return;
 const binary=await new GLTFExporter().parseAsync(output,{binary:true});
 const url=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(new Blob([binary]))});
 await window.writeGarden('platform.glb',url);
}
async function skyline(){
 // Re-render the city from a point above the tracks, retaining the summer lighting and skyline.
 const renderer=new T.WebGLRenderer({preserveDrawingBuffer:true});
 const scene=new T.Scene(),raw=new T.Group();
 const sky=await new HDRLoader().loadAsync('/3');sky.mapping=T.EquirectangularReflectionMapping;
 scene.background=sky;scene.backgroundIntensity=.95;
 scene.add(new T.HemisphereLight(0xf3fcff,0x9d9d7a,1.17));
 const sun=new T.DirectionalLight(0xfff2d1,2.1);sun.position.set(.729,1,.534);scene.add(sun);
 scene.fog=new T.FogExp2(0xb2d1db,.014);
 // Sidewalk details are below the horizon. Use the atlas for all facade artwork.
 await loadSurfaces(async()=>{const t=new T.DataTexture(new Uint8Array([155,169,201,255]),1,1);t.needsUpdate=true;return t});
 await buildCity(raw);afterCity(raw);scene.add(raw);
 const rt=new T.WebGLCubeRenderTarget(1024,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const cube=new T.CubeCamera(.2,210,rt);cube.position.set(-.6,8.85,14.3);cube.update(renderer,scene);
 const screen=new T.Scene();
 screen.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{sky:{value:rt.texture}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 v;uniform samplerCube sky;
   void main(){
    vec2 t=(v-.5)*vec2(6.2831853,3.1415926);
    vec3 d=vec3(cos(t.x)*cos(t.y),sin(t.y),sin(t.x)*cos(t.y));
    vec3 c=textureCube(sky,d).rgb;
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })));
 renderer.setSize(4096,2048,false);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.94;
 renderer.render(screen,new T.Camera());
 await window.writeGarden('skyline.webp',renderer.domElement.toDataURL('image/webp',.89));
 rt.dispose();renderer.dispose();
}
window.bakeGarden=async (detail)=>{
 if(detail==='spring'){
  const img=new Image();img.src='/2';await img.decode();await picture('oxide',img,img.width,true);
  return originalModels(false,true);
 }
 if(detail){
  for(const [i,name] of [[0,'forest'],[1,'moss'],[2,'oxide'],[4,'worn']]){
   const img=new Image();img.src='/'+i;await img.decode();await picture(name,img,img.width,true);
  }
  return originalModels(true);
 }
 for(const [i,name] of ['forest','moss','oxide'].entries()){
  const img=new Image();img.src='/'+i;await img.decode();await picture(name,img,768);
 }
 await originalModels();await skyline();
};
