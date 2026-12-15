// Prepare a web-sized subset of Tokyo Platform (norio, MIT, 7108fac).
// Run once with the local Tokyo Platform checkout as the first argument.
// Public builds use the checked-in outputs and require no second checkout.
import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import {build} from 'esbuild';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const source=path.resolve(process.argv[2]),src=path.join(source,'src');
const out='web/assets/datacenter/tokyo';
fs.mkdirSync(out,{recursive:true});
const file=name=>fs.readFileSync(path.join(src,name+'.ts'),'utf8');
const plants=file('overgrowth');
const loader={
 name:'tokyo',setup(b){
  b.onResolve({filter:/^three(\/|$)/},a=>({path:a.path==='three'?path.resolve('node_modules/three/build/three.module.js'):require.resolve(a.path)}));
  b.onResolve({filter:/^tokyo:/},a=>({path:path.join(src,a.path.slice(6)+'.ts')}));
  b.onLoad({filter:/overgrowth\.ts$/},()=>({loader:'ts',contents:plants.slice(0,plants.indexOf('  // Airborne roots')).replace('export async function reclaim','export function reclaim')+
   '  return {curtain,crown,spray,strand,finish}\n}'}));
  b.onLoad({filter:/canopy\.ts$/},()=>({loader:'ts',contents:file('canopy').split('function cables(')[0]+'\nexport {frame,lighting}'}));
 }
};
const code=await build({entryPoints:['scripts/tokyo-garden-bake.js'],bundle:true,write:false,plugins:[loader]});
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
 const page=await browser.newPage();
 page.on('console',m=>{if(['log','error'].includes(m.type()))console.log(m.text().slice(0,240))});
 const dir=path.join(source,'texture-sources');
 const files=['forest_floor_diff_2k.jpg','concrete_moss_diff_2k.jpg','rusty_metal_04_diff_2k.jpg','kloofendal_48d_partly_cloudy_puresky_4k.hdr','concrete_floor_worn_001_diff_2k.jpg'];
 const paths=files.map((name,i)=>path.join(dir,i===3?'':'surfaces',name));
 await page.route('http://bake.local/**',route=>{
  const n=new URL(route.request().url()).pathname.slice(1);
  if(n==='')return route.fulfill({contentType:'text/html',body:'<!doctype html><title>Garden</title>'});
  if(/^[0-4]$/.test(n))return route.fulfill({path:paths[Number(n)]});
  return route.abort();
 });
 await page.goto('http://bake.local/');
 await page.exposeFunction('writeGarden',(name,src)=>{
  if(!/^[a-z]+\.(glb|webp)$/.test(name))throw Error('Unexpected output');
  const data=Buffer.from(src.split(',')[1],'base64');
  fs.writeFileSync(path.join(out,name),data);console.log(name,data.length);
 });
 await page.addScriptTag({content:code.outputFiles[0].text});
 await page.evaluate(hd=>window.bakeGarden(hd),process.argv.includes('--spring')?'spring':process.argv.includes('--detail'));
 fs.copyFileSync(path.join(source,'LICENSE'),path.join(out,'LICENSE.txt'));
}finally{await browser.close()}
