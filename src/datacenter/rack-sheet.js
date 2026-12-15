import models from './devices.json' with {type:'json'};
import {rackLoad,watts,loadBasisLabel,powerBasisLabel} from './power.js';
import {interfaces,links,media,rate} from './patch-plan.js';
import {X4,bom,displayCode,frames,slotPosition,plateFile,cards} from './pe-boards.js';
import {Mpic} from './m-series.js';
import {opticName} from './optical-plan.js';
import {pdfLibrary} from './bayface-report.js';

const W=1120,H=1584,ink='#143047',muted='#456078',teal='#006f72';
const cell=(i)=>'U'+i.u+(i.size>1?'–'+(i.u+i.size-1):'');
const key=i=>i.model||i.modelId||i.accessoryId;
// Keep the sales part number together with the board model on narrow report pages.
function picLines(p){
 if(!p.spec)return [X4.picLabel(p)];
 return [p.slot+'/'+p.pic+' · '+p.type+' · '+p.count+' × '+p.spec.rates,
  '    '+p.spec.model+' · BOM '+p.spec.bom+' · '+p.spec.connector];
}
export function sheetData(racks,rack){
 const load=rackLoad(rack,models),lookup=new Map();
 for(const r of racks)for(const i of r.items){
  const model=models.find(m=>m.id===key(i));
  lookup.set(i.id,{r,i,model,ports:interfaces(model,i)});
 }
 const local=e=>lookup.get(e.device)?.r.id===rack.id;
 const cables=links(racks).filter(l=>local(l.a)||local(l.b));
 function endpoint(e){
  const u=lookup.get(e.device);if(!u)return e.device+' / '+e.port;
  return [u.r.name,cell(u.i),u.i.name,u.ports.find(p=>p.id===e.port)?.name||e.port].join(' · ');
 }
 const equipment=load.rows.slice().sort((a,b)=>b.item.u-a.item.u).map(row=>{
  const i=row.item,{model,ports}=lookup.get(i.id);
  const lines=[(model?.name||key(i)||i.kind||'—')+'    /    SN '+(i.serialNumber||'—')];
  lines.push([row.known?watts(row.watts)+' / '+loadBasisLabel(row):'ยังไม่ทราบกำลังไฟ',
   X4.hasPics(i.x4)||i.boards?.some(X4.isFlex)?ports.length+' พอร์ตจำลอง':X4.isObserved(i.x4)?'ยังไม่ทราบพอร์ต':ports.length+' จุดต่อในผัง',
   cables.filter(l=>l.a.device===i.id||l.b.device===i.id).length+' สาย'].join('    ·    '));
  const types=new Map();
  for(const port of ports){
   const label=port.connector+(port.speeds?.length?' '+port.speeds.map(rate).join('/'):'');
   types.set(label,(types.get(label)||0)+1);
  }
  if(types.size)lines.push([...types].map(([type,n])=>n+' × '+type).join(' · '));
  if(i.x4){
   if(X4.isObserved(i.x4)){
    const [lpu,mpu]=X4.inventoryLines(i.boards);
    if(X4.hasElabel(i.x4))lines.push(i.x4.inventory===X4.snapshot().x4.inventory?'ตัวอย่าง X4 · eLabel':'แบบร่าง X4 จาก eLabel',...X4.equipment(i.boards,i.x4));
    else lines.push(i.x4.inventory===X4.snapshot(i.x4).x4.inventory?'ตัวอย่าง display device · 19 รายการ Present / Registered / Normal':'แบบร่าง X4 จากตัวอย่าง display device',
     'LPU '+lpu+' · ไม่พบ Slot 4 ในข้อมูลต้นทาง · MPU '+mpu,
     'SFU1–8 · CLK 30 Master / 31 Slave · PWRA · FAN1–3','ยังไม่ทราบ BOM และ Software Version');
    if(X4.hasPics(i.x4)||i.boards?.some(X4.isFlex))lines.push(...X4.picRows(i.boards).flatMap(picLines),...(i.boards[2]==='LPU-3'?['3/1 · ไม่มีข้อมูล']:[]),...(X4.hasElabel(i.x4)?[]:['พอร์ตจำลองตามประเภท PIC · ยังไม่ยืนยัน RTU หรือสถานะพอร์ตจริง']));
   }
   else {
    lines.push('SFU '+i.x4.sfu+' × 8 · '+i.x4.version);
    if(i.boards?.some(X4.isFlex))lines.push(...X4.picRows(i.boards).flatMap(picLines),'PIC จำลอง · ยังไม่ยืนยันแผงแม่, SFU, VRP และ RTU');
   }
  }
  if(X4.isObserved(i.x4))i.boards?.forEach((sku,n)=>{
   const c=X4.carrier(sku);
   if(c)lines.push('Slot '+(n+1)+' · '+c.name+' · '+c.model+' · '+c.bom+(X4.hasElabel(i.x4)?'':' · แบบร่าง'));
  });
  if(i.mPic)lines.push(...Mpic.describe(i.model,i.boards));
  if(!X4.isObserved(i.x4))i.boards?.forEach((sku,n)=>{
   if(i.mPic&&Object.hasOwn(Mpic.types,sku))return;
   if(sku)lines.push(['Slot '+(n+1),displayCode(sku),bom[sku],cards[sku]?.label].filter(Boolean).join(' · '));
  });
  if(i.subrackId)lines.push('Subrack '+i.subrackId);
  for(const c of i.cards||[])lines.push('IU '+c.slot+' · '+c.board+(c.full?' · เต็มความสูง':''));
  for(const note of [i.powerOverrideNote,i.original?.notes||i.notes])if(note)lines.push(note);
  return {item:i,model,title:cell(i)+'   /   '+(i.name||model?.name||i.kind),lines};
 });
 const wiring=cables.map(l=>{
  const o=l.optics;
  const lines=['A   '+endpoint(l.a),'B   '+endpoint(l.b),[media[l.medium]?.name,l.speed?rate(l.speed):'',l.path==='left'?'รางซ้าย':'รางขวา','เผื่อ '+l.slack+' ม.',l.color].filter(Boolean).join(' · ')];
  if(o)lines.push([opticName(o.a),opticName(o.b),o.distance+' ม.',o.fec==='rs'?'RS-FEC':'',o.lossAB!=null?'A→B '+o.lossAB+' dB / B→A '+o.lossBA+' dB':''].filter(Boolean).join(' · '));
  return {title:l.label,lines};
 });
 return {load,equipment,wiring};
}

export async function drawElevation(canvas,items,units){
 const step=Math.min(29,1164/units);
 canvas.width=Math.ceil(108+step*10.35);canvas.height=Math.ceil(20+units*step);
 const ctx=canvas.getContext('2d');
 ctx.translate(0,-285);
 await picture(ctx,items,units);
}

async function picture(ctx,items,units){
 const step=Math.min(29,1164/units),width=step*10.35,left=96,top=295;
 const cache=new Map();
 async function image(src){
  if(!src)return null;
  if(!cache.has(src)){
   const im=new Image();im.src=src;
   cache.set(src,im.decode().then(()=>im).catch(()=>null));
  }
  return cache.get(src);
 }
 ctx.fillStyle='#24394b';ctx.fillRect(left-12,top-9,width+24,units*step+18);
 for(let n=0;n<units;n++){
  const y=top+n*step;
  ctx.fillStyle=n%2?'#152637':'#1c3244';ctx.fillRect(left,y,width,step-1);
  ctx.fillStyle=muted;ctx.font='14px RackThai, sans-serif';ctx.fillText('U'+(units-n),42,y+step*.72);
 }
 for(const {item:i,model} of items){
  const y=top+step*(units-i.u-i.size+1),h=step*i.size-1;
  const face=model?.images?.[model.interfaceSide==='rear'?'rear':'front'];
  const im=await image(face?.src);
  ctx.fillStyle='#d2dde3';ctx.fillRect(left,y,width,h);
  if(im)ctx.drawImage(im,...(face.frame||[0,0,im.width,im.height]),left,y,width,h);
  else{ctx.fillStyle=ink;ctx.fillText(i.name||i.kind||'—',left+4,y+h/2+5,width-8)}
  if(i.boards&&frames[i.model])for(const [n,sku] of i.boards.entries()){
   const p=slotPosition(i.model,n),x=left+(p.x-p.w/2)*width,t=y+(p.y-p.h/2)*h;
   ctx.fillStyle='#192633';ctx.fillRect(x,t,p.w*width,h*p.h);
   const img=sku&&await image(plateFile(sku));
   if(img)ctx.drawImage(img,x+.5,t+.5,p.w*width-1,h*p.h-1);
  }
 }
}

export async function exportSheet(racks,index,format){
 racks=structuredClone(racks);
 const rack=racks[index];if(!rack)throw Error('กรุณาเลือก Rack');
 const {equipment,wiring,load}=sheetData(racks,rack);
 const name=(rack.name||rack.id).replace(/[^\p{L}\p{M}\p{N}_-]+/gu,'-')+'-rack';
 const font=await new FontFace('RackThai','url("fonts/NotoSansThai.ttf")').load();
 document.fonts.add(font);
 try{
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext('2d'),pages=[];
 function text(v,x,y,size,color=ink,bold=false,max=W-x-42){
  ctx.font=(bold?'bold ':'')+size+'px RackThai, Tahoma, sans-serif';
  ctx.fillStyle=color;ctx.fillText(String(v),x,y,max);
 }
 const units=rack.units||42,used=equipment.reduce((s,r)=>s+r.item.size,0);
 const date=new Date().toLocaleDateString('th-TH');
 let y,x;
 async function start(first=false){
  ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.fillStyle=ink;ctx.fillRect(0,0,W,143);
  text('ULTIMATE    /    RACK REPORT                                      '+date,42,43,18,'#90e8da',true);
  text(rack.name+'    /    '+units+'U',42,101,36,'white',true);
  text([rack.id,rack.phase,rack.room].filter(Boolean).join('   ·   '),42,180,21,muted);
  text(equipment.length+' รายการ   ·   ใช้ '+used+'U   ·   ว่าง '+(units-used)+'U   ·   '+wiring.length+' สาย   ·   '+powerBasisLabel(load.basis)+'   ·   '+(load.unknown===equipment.length&&equipment.length?'ไม่ทราบกำลังไฟ':(load.unknown?'รวมเฉพาะที่ทราบ ':'')+watts(load.totalW))+(load.budgetW?' / '+watts(load.budgetW):'')+(load.unknown?'   ·   ขาดค่าไฟ '+load.unknown+' รายการ':''),42,221,21,teal,true);
  if(first)await picture(ctx,equipment,units);
  x=first?446:42;y=260;
 }
 async function flush(){
  ctx.fillStyle='#d4e4ea';ctx.fillRect(42,1502,1036,2);
  text('ภาพและกำลังไฟเพื่อวางแผน · ค่าที่ขาดไม่นำมารวม · SN ที่ไม่ระบุแสดงด้วย —',42,1542,17,muted,false,924);
  text('หน้า '+(pages.length+1),964,1542,18,teal,true);
  const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));
  if(!blob)throw Error('สร้างภาพรายงานไม่ได้');pages.push(blob);
 }
 async function space(h){if(y+h>1480){await flush();await start()}}
 const segmenter=new Intl.Segmenter('th',{granularity:'grapheme'});
 function wrap(s,size,bold){
  ctx.font=(bold?'bold ':'')+size+'px RackThai, Tahoma, sans-serif';
  let line='',out=[];
  for(const {segment} of segmenter.segment(String(s))){
   if(segment==='\n'||ctx.measureText(line+segment).width>W-x-76){out.push(line);line=''}
   if(segment!=='\n')line+=segment;
  }
  return [...out,line];
 }
 await start(true);
 for(const [heading,group] of [['อุปกรณ์และการ์ด',equipment],['ทะเบียนสายและโมดูลแสง',wiring]]){
  if(!group.length&&group===wiring)continue;
  await space(205);text(heading,x,y+17,24,teal,true);y+=40;
  if(!group.length)text('ตู้ว่าง',x,y+42,21,muted);
  for(const row of group){
   const names=wrap(row.title,21,true),detail=row.lines.flatMap(l=>wrap(l,19,false));
   const height=names.length*32+detail.length*29+28;
   if(height<=1170)await space(height);
   for(const v of names){await space(35);ctx.fillStyle='#e2eff3';ctx.fillRect(x,y,W-x-42,32);text(v,x+10,y+24,21,ink,true);y+=32}
   y+=6;
   for(const v of detail){await space(30);text(v,x+10,y+21,19,muted);y+=29}
   y+=17;
  }
 }
 await flush();
 let blob,suffix=format;
 if(format==='pdf'){
  const lib=await pdfLibrary(),pdf=await lib.PDFDocument.create();pdf.setTitle(rack.name);
  for(const page of pages){
   const im=await pdf.embedPng(await page.arrayBuffer());
   pdf.addPage([595.28,841.89]).drawImage(im,{x:0,y:0,width:595.28,height:841.89});
  }
  blob=new Blob([await pdf.save()],{type:'application/pdf'});
 }else if(pages.length===1)blob=pages[0];
 else{
  const {zipSync}=await import('three/addons/libs/fflate.module.js');
  const files={};for(const [n,page] of pages.entries())files['rack-'+String(n+1).padStart(3,'0')+'.png']=new Uint8Array(await page.arrayBuffer());
  blob=new Blob([zipSync(files,{level:0})],{type:'application/zip'});suffix='zip';
 }
 const a=document.createElement('a');a.download=name+'.'+suffix;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 return pages.length;
 }finally{document.fonts.delete(font)}
}
