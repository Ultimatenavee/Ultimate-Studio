// Artwork is drawn locally from the same socket coordinates used in Three.js.
// No screenshots, photos or images from the vendor PDFs are redistributed.
import fs from 'node:fs';
import {chromium} from 'playwright';
import {nokia} from '../src/datacenter/nokia-layout.js';
const auditPath='research/datacenter-physical-audit.json',audit=JSON.parse(fs.readFileSync(auditPath));
const folder='assets/datacenter/nokia/',entries=[];
fs.mkdirSync('web/'+folder,{recursive:true});
function draw({spec:d,width,height,side}){
 const c=document.createElement('canvas');c.width=width;c.height=height;
 const g=c.getContext('2d'),front=side==='front',dark=d.name.includes('SR-1');
 g.scale(width/d.width,height/d.height);
 const W=d.width,H=d.height;
 const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x-w/2,y-h/2,w,h)};
 const grad=(x,y,w,h,colors)=>{
  const v=g.createLinearGradient(0,y-h/2,0,y+h/2);
  colors.forEach((a,i)=>v.addColorStop(i/(colors.length-1),a));rect(x,y,w,h,v);
 };
 const dot=(x,y,r,color)=>{g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
 const screw=(x,y)=>{dot(x,y,2.35,'#18252e');dot(x-.2,y-.28,1.9,'#c4c8c5');rect(x,y,2.52,.64,'#252e32');rect(x,y,.64,2.52,'#252e32')};
 const text=(t,x,y,size,max,color='#d5dfe5')=>{g.textAlign='center';g.textBaseline='middle';g.font='bold '+size+'px Arial';g.fillStyle=color;g.fillText(t,x,y,max)};
 const holes=(x,y,w,h)=>{
  rect(x,y,w,h,'#42484c');
  for(let i=1;i<h-1;i+=2.47)for(let j=(Math.round(i/2.47)%2?2.4:1.2);j<w-1;j+=2.85){
   dot(x-w/2+j,y-h/2+i+.26,1.09,'#a9a99e');dot(x-w/2+j,y-h/2+i,1.1,'#101419');
  }
 };
 const metal=dark?['#515458','#353436','#27282a','#404041']:['#edeeed','#aeb5b6','#8d959d','#c2c8c8'];
 grad(W/2,H/2,W,H,metal);
 for(const x of [2.8,W-2.8]){
  grad(x,H/2,5.4,H-1,['#666d73','#dfdbd5','#969e9f']);
  for(let y=6;y<H;y+=44.45)for(const k of [0,30.8])if(y+k<H-2)screw(x,y+k);
 }
 for(const a of front?d.cells:d.rear){
  const x=a.x*W,y=a.y*H,w=a.w*W,h=a.h*H;
  rect(x,y,w,h,'#11171c');grad(x,y,w-1.6,h-1.6,metal);
  if(['mesh','fan'].includes(a.kind))holes(x,y,w-1.8,h-1.6);
  if(a.kind==='blank'||a.kind==='line'){
   holes(x,y-h*.382,w*.8,h*.107);
   for(const s of [-1,1]){
    rect(x+s*w*.462,y,12,h*.84,'#313538');rect(x+s*w*.461,y,7,h*.87,'#dedad0');
    screw(x+s*w*.46,y);dot(x+s*w*.418,y-h*.25,1.1,a.kind==='line'?'#c7ec89':'#111921');
   }
   if(a.kind==='blank')text(a.label,x,y,4,60,'#253445');
  }
  if(a.kind==='power'||a.kind==='dc'){
   holes(x,y,w-4,h-4);
   rect(x,y,w*.58,Math.min(26,h*.6),'#1b2229');
   rect(x,y,w*.4,Math.min(16,h*.42),a.kind==='dc'?'#37826c':'#020509');
   if(a.kind==='dc')for(const dx of [-6,6])screw(x+dx,y);
   dot(x+w*.39,y,1.5,'#76ce7d');
  }
  if(a.kind==='cpu'){
   const mx=Math.min(28,w*.28),dx=x-w*.22;
   for(let i=0;i<2;i++){rect(dx+i*mx*.76,y,mx*.698,10.8,'#c3c8ca');rect(dx+i*mx*.76,y,mx*.61,9,'#14181d')}
   text(a.label,x+w*.18,y-h*.29,3.54,w*.61,dark?'#fff':'#354854');
   for(let i=0;i<4;i++)dot(x+w*.33,y+(i-1.3)*2.9,.82,i===1?'#9cd946':'#30332e');
   rect(x,y+h*.33,w*.49,2.42,'#242b31');
  }
 }
 if(front){
  d.pins.forEach((p,i)=>{
   const x=p.x*W,y=p.y*H,w=Math.min(p.w*W,21),h=Math.min(p.h*H,12);
   grad(x,y,w,h,['#fbf8ec','#797977','#eae7e0']);
   rect(x,y,w-1.5,h-1.4,'#050b10');
   rect(x,y+.17*h,w*.64,.54,'#83704c');
   rect(x,y+h*.36,w*.77,.69,'#808182');
   rect(x-w*.38,y-h*.38,.7,.77,'#9aa9ac');
   const sign=i%2?1:-1;
   if(d.type!=='r6')text(i+1,x,y+sign*(h/2+1.9),2.57,8,dark?'#e9edee':'#081b28');
   rect(x+w*.35,y+sign*(h/2+1.4),1.13,.92,'#9fa45a');
  });
  const small=H<50,sr=d.type==='sr7';
  const lx=dark?W*.086:W*.5,ly=dark?6:sr?H*.023:small?H*.91:4;
  const w=dark?44:small?106:138;
  rect(lx,ly,w,small?5.3:7,dark?'#24282c':'#182b43');
  text('NOKIA     '+d.name,lx,ly,small?3.8:5,w-3,'#f4f7f9');
 }else{
  for(const a of d.rear)if(a.kind==='fan'){
   const x=a.x*W,y=a.y*H,w=a.w*W,h=a.h*H;
   for(let i=0;i<a.rows;i++){
    const yy=y-h/2+(i+.5)*h/a.rows,r=Math.min(w,h/a.rows)*.41;
    dot(x,yy,r,'#0e1316');dot(x,yy,r*.33,'#40464b');
    for(let j=0;j<6;j++){g.strokeStyle='#51575a';g.lineWidth=.64;g.beginPath();g.arc(x,yy,r*(.38+j*.11),0,6.284);g.stroke()}
   }
   rect(x,y-h*.427,w*.64,5,'#253342');text(a.label,x,y-h*.427,3.6,w*.55);
  }
 }
 return c.toDataURL('image/png').split(',')[1];
}
const browser=await chromium.launch({headless:true,channel:'msedge'});
try{
 const page=await browser.newPage();
 for(const spec of Object.values(nokia)){
  const {id,name,refs,config,u,banks}=spec,width=u>8?1280:1792,height=Math.round(width*spec.height/spec.width);
  const images={},frame=[0,0,width,height];
  for(const side of ['front','rear']){
   const src=folder+id+'-'+side+'.png';
   const payload=await page.evaluate(draw,{spec,width,height,side});
   fs.writeFileSync('web/'+src,Buffer.from(payload,'base64'));
   images[side]={src,width,height,frame,status:'illustration',source:refs[0]};
  }
  const first=images.front.src,sources=refs.map((url,i)=>({title:i?'Nokia · Module / platform':'Nokia · '+name,url}));
  const summary=config+' · '+banks.map(g=>g.label).join(' · ');
  const note='ชุดจำลองสำหรับวางแผน ใช้พอร์ตหลักตามโปรไฟล์ เลขพอร์ตและตำแหน่งเป็นตัวอย่าง ตรวจ ASIC, optics และ license ของเครื่องจริงก่อนติดตั้ง ไม่รวม breakout';
  const model={id,name:'Nokia '+name,model:name,brand:'Nokia',aliases:[name.replace(/[ -]/g,''),name.replace(' ','')],category:'router',deviceRole:'PE',topologyOnly:true,physicalReady:true,calibrated:false,
   ports:[],components:{},images:{},photos:{},powerSlots:0,powerModes:[],originalSpecs:{},verifiedSpecs:{Configuration:config,Connectors:banks.map(g=>g.label).join(' · ')},
   summary,confirmedSummary:summary,limitations:note,sources,displayImage:first,displayDimensions:{width,height},displayFrame:frame,displayIllustrative:true,nodeWidth:u>8?134:245,nodeHeight:u>8?194:Math.max(48,Math.round(226*height/width)),
   thumbnail:first,thumbnailDimensions:{width,height},thumbnailFrame:frame,
   rackProfile:{occupiedU:u,chassisU:u,heightMm:spec.height,basis:'vendor-u',sourceUrl:refs[0],sourceTitle:'Nokia · '+name,section:'Dimensions'},
   physicalImages:images,cliAudit:{status:'configurable',note},nokiaService:{groups:banks,note:config+' · '+note,sources}};
  entries.push(model);
  audit[id]={status:'partial',checkedAt:'2026-12-15',dimensionsMm:{height:spec.height,width:spec.width,depth:spec.depth},dimensionStatus:'vendor-envelope',sources:refs,missingFaces:[],geometryStatus:'illustrative-not-calibrated',note:'ชุดจำลองอ้างอิงขนาดติดตั้งและจำนวนพอร์ตจาก Nokia · ด้านหลังและขั้วต่อเป็นภาพประกอบ'};
 }
}finally{await browser.close()}
fs.writeFileSync(auditPath,JSON.stringify(audit,null,2)+'\n');
const catalog='web/catalog.js',marker='// Nokia Service Routers · generated by scripts/prepare-nokia.mjs';
const original=fs.readFileSync(catalog,'utf8').split(marker)[0].trimEnd();
fs.writeFileSync(catalog,original+'\n\n'+marker+'\nwindow.NOAH_CATALOG.splice(window.NOAH_CATALOG.findIndex(d=>d.generic),0,\n'+entries.map(e=>JSON.stringify(e)).join(',\n')+');\n');
console.log(entries.length,'Nokia models');
