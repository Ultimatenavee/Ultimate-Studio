const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const phase=process.argv[2]||'current';
assert.match(phase,/^[a-z0-9_-]+$/i);
const library=phase==='library';
const previous=phase==='previous';
const root=previous?require('path').resolve('../../work/prev'):process.cwd();
const out=library?'web/assets/datacenter/library':'artifacts/equipment/'+phase;
fs.mkdirSync(out,{recursive:true});
const bundle=require('esbuild').buildSync({stdin:{contents:`
 import * as T from 'three';
 import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
 import {createDeviceModel} from './src/datacenter/device-model.js';
 import {rackDisplayModel,interfaceSide} from './src/datacenter/device-orientation.js';
 import models from './src/datacenter/devices.json';
 const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.9;
 const scene=new T.Scene(),env=new RoomEnvironment(),pm=new T.PMREMGenerator(r);
 scene.background=new T.Color('#303c48');scene.environment=pm.fromScene(env,.04).texture;scene.environmentIntensity=.45;
 env.dispose();pm.dispose();
 scene.add(new T.HemisphereLight(0xffffff,0x495662,.75));
 const key=new T.DirectionalLight(0xfffaf2,1.5);key.position.set(2,4,3);scene.add(key);
 const fill=new T.DirectionalLight(0xe7eff7,.6);fill.position.set(-2,1,-2);scene.add(fill);
 let current;
 window.prepare=async i=>{
  if(current){scene.remove(current.group);current.dispose();}
  const m=rackDisplayModel(models[i]);
  current=createDeviceModel(m,{preserveFaceColors:true});scene.add(current.group);
  if(!await current.ready)throw Error(m.id);
  current.refine();
  const box=new T.Box3().setFromObject(current.group);
  if(!Number.isFinite(box.max.x))throw Error(m.id);
  return {id:m.id,portFace:interfaceSide(m),dim:current.dimensions,size:box.getSize(new T.Vector3()).toArray()};
 };
 // Both catalog views come from the same model and UVs used for installation.
 window.preview=side=>{
  scene.background=null;
  const box=new T.Box3().setFromObject(current.group),center=box.getCenter(new T.Vector3());
  const size=box.getSize(new T.Vector3()),sign=side==='front'?1:-1;
  const camera=new T.PerspectiveCamera(25,1,.001,24);
  const dist=2.32*Math.max(size.x,size.y)+.48*size.z;
  camera.position.set(.33*sign,.21,sign).normalize().multiplyScalar(dist).add(center);
  camera.lookAt(center);camera.updateMatrixWorld();
  const bounds=new T.Box3();
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])
   bounds.expandByPoint(new T.Vector3(x,y,z).project(camera));
  const span=bounds.getSize(new T.Vector3()),mid=bounds.getCenter(new T.Vector3());
  const W=640,H=Math.round(Math.max(160,Math.min(504,640*span.y/span.x)));
  camera.aspect=W/H;camera.zoom=1.925/Math.max(span.x/camera.aspect,span.y);
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8]=mid.x*camera.zoom/camera.aspect;
  camera.projectionMatrix.elements[9]=mid.y*camera.zoom;
  r.setSize(W,H);r.render(scene,camera);
  return r.domElement.toDataURL('image/webp',.926).split(',')[1];
 };
 window.shot=(side,W,H,yaw,tilt,scale=1,pan=0)=>{
  const {width:w,height:h,depth:d}=current.dimensions,sign=side==='front'?1:-1;
  const camera=new T.PerspectiveCamera(22,W/H,.001,15);
  const width=Math.max(w,h*W/H)*scale;
  const focus=new T.Vector3(pan*w*sign,0,d*.5*sign),len=width/(2*(W/H)*Math.tan(Math.PI*11/180));
  camera.position.set(Math.sin(yaw)*sign,tilt,Math.cos(yaw)*sign).normalize().multiplyScalar(len).add(focus);
  camera.lookAt(focus);r.setSize(W,H);r.render(scene,camera);
  return {img:r.domElement.toDataURL().split(',')[1],calls:r.info.render.calls,triangles:r.info.render.triangles,geometries:r.info.memory.geometries};
 };
`,resolveDir:root},nodePaths:[require("path").resolve("node_modules")],write:false,bundle:true,format:'iife'}).outputFiles[0].text;
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await browser.newPage({viewport:{width:1200,height:700}});
 await p.route('**/equipment-lab',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset=utf-8>'}));
 if(previous)await p.route('**/vendor-faces-v59/cisco/**',r=>r.fulfill({path:root+'/web'+new URL(r.request().url()).pathname}));
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,150))});
 await p.goto('http://127.0.0.1:8080/equipment-lab');await p.addScriptTag({content:bundle});
 const list=require('../src/datacenter/devices.json'),report=[];
 for(let i=0;i<list.length;i++){
  if(previous&&![1,3,4,21].includes(i))continue;
  if(process.argv[3]&&!list[i].id.startsWith(process.argv[3]))continue;
  const info=await p.evaluate(i=>prepare(i),i);report.push(info);
  const tall=info.dim.height/info.dim.width>.4;
  for(const side of ['front','rear']){
   if(library){
    const image=await p.evaluate(side=>preview(side),side);
    fs.writeFileSync(out+'/'+info.id+'-'+(side===info.portFace?'rack':'flip')+'.webp',Buffer.from(image,'base64'));
    continue;
   }
   const capture=async (suffix,...args)=>{
    const {img,...stats}=await p.evaluate(a=>shot(...a),[side,...args]);
    fs.writeFileSync(out+'/'+i+'-'+side+suffix+'.png',Buffer.from(img,'base64'));
    info[side+suffix]=stats;
   };
   await capture('-flat',tall?540:900,tall?760:Math.max(122,Math.ceil(900*info.dim.height/info.dim.width)),0,0,1.01);
   if([0,6,18,19,20,28,33].includes(i)){
    await capture('',tall?850:1500,tall?1240:440,.26,.125,tall?1.16:1.21,0);
    await capture('-close',1152,516,.36,.19,tall?.37:.54,side==='rear'?(i===6?-.19:i===18?.23:0):i===6?.19:i===18?.14:0);
   }
  }
 }
 console.log('Checked',report.length,'models. Errors',errors);
 if(!library){
  const file=out+'/models.json';
  const prior=process.argv[3]&&fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):[];
  const merged=new Map([...prior,...report].map(v=>[v.id,v]));
  fs.writeFileSync(file,JSON.stringify([...merged.values()],null,2));
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
