// Optional offline material packer. The site serves only the resulting small maps.
import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {FloatType} from 'three';

const root=path.resolve(process.argv[2],'texture-sources');
const output='web/assets/datacenter/';
fs.mkdirSync(output,{recursive:true});
const source=name=>fs.readFileSync(path.join(root,name));
function sky(file){
 const {data,width,height}=new HDRLoader().setDataType(FloatType).parse(source(file));
 const pixels=new Float32Array(128*32*3);
 // A low frequency, clamped sky contribution for reflections on frosted glass only.
 for(let y=0;y<height/2;y++)for(let x=0;x<width;x++){
  const i=(Math.floor(64*y/height)*128+Math.floor(128*x/width))*3;
  const idx=4*((height-1-y)*width+x);
  for(let k=0;k<3;k++)pixels[i+k]+=Math.min(8,data[idx+k]);
 }
 const avg=pixels.reduce((a,b)=>a+b)/pixels.length;
 return Array.from(pixels,v=>Math.min(255,Math.round(117*Math.sqrt(v/avg))));
}
const skies=['qwantani_sunrise_puresky.hdr','kloofendal_48d_partly_cloudy_puresky_4k.hdr'].map(sky);
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
 const page=await browser.newPage();
 const inputs=['concrete_floor_diff_2k','concrete_floor_nor_gl_2k','concrete_floor_rough_2k','concrete_floor_worn_001_diff_2k','concrete_floor_worn_001_nor_gl_2k','concrete_floor_worn_001_rough_2k','corrugated_iron_diff_1k','corrugated_iron_nor_gl_1k','corrugated_iron_rough_1k'];
 const maps=await page.evaluate(async({inputs,skies})=>{
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true});
  canvas.width=canvas.height=512;
  const data=[];
  for(const src of inputs){
   const img=new Image();img.src=src;await img.decode();
   ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,512,512);
   data.push(ctx.getImageData(0,0,512,512).data);
  }
  function map(fn,type='webp'){
   const v=ctx.createImageData(canvas.width,canvas.height);
   for(let i=0;i<v.data.length;i+=4){const rgb=fn(i);v.data.set(rgb,i);v.data[i+3]=255;}
   ctx.putImageData(v,0,0);
   return canvas.toDataURL('image/'+type,.92).split(',')[1];
  }
  const paving=map(i=>[data[0][i],data[0][i+1],data[0][i+2]]);
  const worn=map(i=>[data[3][i],data[3][i+1],data[3][i+2]]);
  const floor=map(i=>[data[0][i]*.68+data[3][i]*.32,110+data[2][i]*.28+data[5][i]*.16,128+data[4][i+1]*.4-51],'jpeg');
  const normal=map(i=>[0,1,2].map(k=>data[1][i+k]*.7+data[4][i+k]*.3));
  const metal=map(i=>[data[6][i],169+data[8][i]*.25,data[7][i+1]]);
  canvas.width=128;canvas.height=32;
  const glow=map(i=>[0,1,2].map(k=>(skies[0][i*.75+k]+skies[1][i*.75+k])*.5));
  return {'tokyo/concrete.webp':paving,'tokyo/worn.webp':worn,'floor-roughness.jpg':floor,'floor-normal.webp':normal,'alloy.webp':metal,'glass-light.webp':glow};
 },{inputs:inputs.map(name=>'data:image/jpeg;base64,'+source('surfaces/'+name+'.jpg').toString('base64')),skies});
 for(const [file,b64] of Object.entries(maps)){
  const b=Buffer.from(b64,'base64');fs.writeFileSync(output+file,b);console.log(file,b.length);
 }
}finally{await browser.close()}
