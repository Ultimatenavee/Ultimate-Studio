// Huawei NetEngine 8000 M14 and M8 Hardware Description, issue 04,
// 2020-04-30, section 6.3, mapping tables 6-40 through 6-159.
// This application models the DC chassis. A minimum PIC release says
// nothing about the installed IPU software, licences or switching budget.
import '../../web/m-pic.js';
export const Mpic=globalThis.UTS_M_PIC;
export function mPanel(model,boards){
 const [title,...lines]=Mpic.describe(model,boards);
 return '<section class="x4-observed" data-m-pic><strong>'+title+'</strong><p>'+lines.join('<br>')+'</p></section>';
}
export const mGuide='https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=';
const outer='outer',inner='inner';
export const picRows=[
 // model, BOM, PDF page, face, slots, description, cage count, type, planning speeds
 ['CR5D00E8GE71','03031DGY',39,'8r',outer,'8 × GE · RJ45',8,'RJ45',[10,100,1000]],
 ['CR5D00L4XF72','03031DJM',41,'4s',null,'4 × 1/10G · SFP+',4,'SFP+',[1000,10000]],
 ['CR5D00EAGF70','03031DJR',45,'10s',outer,'10 × GE · SFP',10,'SFP',[1000]],
 ['CR5D00LAXF91','03033BLN',48],
 ['CR5D00E4XM25','03033BLK',51],
 ['CR5D0E5XMF94','03033GDR',55],
 ['CR5D00EAGF96','03033GFJ',58,'10s','m8','10 × GE · SFP · MACsec',10,'SFP',[1000]],
 ['CR5D00L4XF91','03033FXF',61,'4s',null,'4 × 1/10G · SFP+ · MACsec',4,'SFP+',[1000,10000]],
 ['CR5D000DE1C1','03033GGD',64,'e1',outer,'16 × E1 · ANEA 96 · วางแผงเท่านั้น',0],
 ['CR5D00P4CFC1','03033GGE',67,'4s',outer,'4 × STM-1 POS · วางแผงเท่านั้น',0],
 ['CR5D00C4CFC1','03033GGF',70,'4s',outer,'4 × Channelized STM-1 · วางแผงเท่านั้น',0],
 ['CR5DE2NE4X14','03033GDS',73,'2q',inner,'2 × 50/100G · QSFP28',2,'QSFP28',[50000,100000]],
 ['CR5D00EEGF73','03033GMU',76,'10s',null,'10 × GE · โหมด SFP เท่านั้น',10,'SFP',[1000]],
 ['CR5D00EAGF95','03033FXE',79,'10s',null,'10 × GE · SFP · MACsec',10,'SFP',[1000]],
 ['CR5D00E8XM25','03033BLM',82,'8s','m14','8 × 10/25G · SFP28',8,'SFP28',[10000,25000]],
 ['CR2D00E8GE12','03031DHB',86,'8r',outer,'8 × GE · RJ45',8,'RJ45',[10,100,1000]],
 ['CR2D00EAGF10','03031DJK',88,'10s',outer,'10 × GE · SFP',10,'SFP',[1000]],
 ['CR2D00L4XF11','03031DJP',92,'4s',null,'4 × 1/10G · SFP+',4,'SFP+',[1000,10000]]
];
export const m8='huawei-ne8000-m8',m14='huawei-ne8000-m14';
const ranges={outer:[[1,2,7,8],[1,2,13,14]],inner:[[3,4,5,6],[7,8,9,10,11,12]],m8:[[1,2,3,4,5,6,7,8],[]],m14:[[],[7,8,9,10,11,12]]};
const bySku=new Map(picRows.map(row=>[row[0],row]));
export function picIssue(model,sku,index){
 if(!sku||model!==m14&&model!==m8)return '';
 if(Object.hasOwn(Mpic.types,sku))return Mpic.canPlace(model,sku,index)?'':'ประเภท PIC ไม่ตรงกับช่องจำลอง';
 const group=bySku.get(sku)?.[4];
 if(!group)return '';
 const slots=ranges[group][model===m8?0:1];
 if(!slots.length)return sku+' · ไม่พบการรองรับบน '+model.slice(-3).toUpperCase();
 return slots.includes(index+1)?'':sku+' · DC ใช้ได้เฉพาะสล็อต '+slots.join(', ');
}
export function picNote(model,sku){
 if(Object.hasOwn(Mpic.types,sku))return 'PIC จำลอง · ยังไม่ยืนยัน BOM หรือ RTU';
 if(model!==m8&&model!==m14||!bySku.has(sku.split('-')[0]))return '';
 const group=bySku.get(sku)?.[4],slots=group?ranges[group][model===m8?0:1].join(', '):'ทุกช่อง';
 const page=bySku.get(sku.split('-')[0])[2];
 const version=model===m8&&[48,51,55,58,61].includes(page)?'V800R011C10':'V800R012C00';
 return 'PIC ≥ '+version+' · DC '+slots;
}
// Example chosen to resemble the vendor illustration. It does not identify
// the boards in that photo. Applying this template still requires Save.
export const mixedM14=[
 'CR5D00LAXF91','CR5D00LAXF91','CR5D00E4XM25','CR5D00E4XM25','','',
 'CR5DE2NE4X14','CR5DE2NE4X14','CR5D00LAXF91','CR5D00LAXF91',
 'CR5D00E4XM25','CR5D00E4XM25','','','CR8D0IPU2TC1','CR8D0IPU2TC1'
];
