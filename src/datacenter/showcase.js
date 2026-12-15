import {validatePlan} from './patch-plan.js';
import {validateRacks} from './rack-placement.js';

// R13/R19 face each other at the entrance. R14/R20 are the next pair
// in the same aisle. Never apply this layout to a saved or imported plan.
export function populateShowcase(racks,models){
 const catalog=new Map(models.map(m=>[m.id,m]));
 function cabinet(id,role,description){
  const r=racks.find(r=>r.id===id);
  if(!r||r.items.length)throw Error('ตู้ตัวอย่างต้องเริ่มจากตู้ว่าง');
  Object.assign(r,{name:role,room:'Network Hall',phase:'DEMO',note:description});
  return (name,model,u,config={})=>{
   const d=catalog.get(model);
   const unit={name,model,id:'demo-'+name,u,size:d.u,...config};
   r.items.push(unit);return unit;
  };
 }
 const pe=cabinet('R13','PE','Provider Edge · เราเตอร์ขอบเครือข่าย ส่งลิงก์ 100G ไปยังตู้ Aggregation');
 const agg=cabinet('R19','Aggregation','รวมลิงก์จาก Access และส่งต่อไปยัง PE ผ่านเส้นทาง A และ B');
 const access=cabinet('R14','Access','สวิตช์และเราเตอร์ฝั่งผู้ใช้งาน อัปลิงก์ 10G ไปยัง Aggregation');
 const transport=cabinet('R20','DWDM','Optical transport · เดินไฟเบอร์ถึงแผง ODF แล้วจัดการการ์ด OSN ต่อใน Bayface');
 const sr=pe('PE-SR7S','nokia-7750-sr-7s',2);
 const x4=pe('PE-X4','huawei-ne8000-x4',20,{
  boards:['CR8D00EENBC1','CR8D00EENBC1','','','CR8D0MPUA1C0','CR8D0MPUA1C0'],
  x4:{sfu:'03059130',version:'V800R012C10SPC300'}
 });
 pe('PE-M8','huawei-ne8000-m8',32);
 pe('PE-SR1X','nokia-7750-sr-1x-92s',37);
 agg('AGG-IXR6','nokia-7250-ixr-6',7);
 agg('AGG-R6D','nokia-7250-ixr-r6d',17);
 const a=agg('AGG-A','huawei-s6730-h24x6c',31),b=agg('AGG-B','huawei-s6730-h24x6c',29);
 agg('AGG-03','huawei-s6720-30c-ei-24s-ac',26);
 agg('AGG-04','huawei-s5732-h24s6q',24);
 agg('AGG-IXRE','nokia-7250-ixr-e',35);
 const sw1=access('ACC-01','huawei-s5731-s48t4x',34),sw2=access('ACC-02','huawei-s5335-s32st4x',32);
 access('ACC-03','huawei-s5720-52x-si-ac',30);
 access('ACC-04','huawei-s5735-l8t4x-a1',28);
 access('ACC-05','huawei-ar5710-s8t2x',25);
 access('ACC-06','cisco-isr-4331',21);
 access('ACC-07','cisco-2911-k9',17);
 transport('OTN-M24','huawei-osn9800-m24',2);
 transport('OTN-M12','huawei-osn9800-m12',22);
 const odf=transport('ODF-LC','odf-commscope-760241650',35);
 transport('ODF-SC','odf-commscope-fms1u-sc24',37);
 function link(label,source,from,destination,to,speed,path,color){
  (source.patchLeads??=[]).push({id:'link-'+label,label,medium:'os2',speed,path,slack:1,color,
   a:{device:source.id,port:from},b:{device:destination.id,port:to}});
 }
 link('PE-AGG-A',x4,'slot-1-CR8D00EENBC1-1',a,'q1',100000,'left','#f4c240');
 link('PE-AGG-B',sr,'1/1/c1/1',b,'q1',100000,'right','#46cec9');
 link('AGG-ACC-01',a,'x1',sw1,'x1',10000,'left','#ff9246');
 link('AGG-ACC-02',b,'x1',sw2,'x1',10000,'right','#5dcaf5');
 link('AGG-ODF-A',a,'q2',odf,'fiber-0',100000,'left','#bd92ff');
 link('AGG-ODF-B',b,'q2',odf,'fiber-1',100000,'right','#ff82a3');
 validateRacks(racks,new Set(catalog.keys()));validatePlan(racks,models);
 return racks;
}
