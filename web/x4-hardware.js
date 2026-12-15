// Huawei Info-Finder, 2026-12-15. Matched Parts > 02353CVY > View.
// Each column is an inclusive minimum for the exact BOM, not a comparison
// against just the R or C number. See DATACENTER-TH.md for the audit trail.
(()=>{
 const model='huawei-ne8000-x4',chassis='CR8PBKP04AC0',part='02353CVY';
 const mpu='CR8D0MPUA1C0',lpu='CR8D00EENBC1';
 const versions=Object.freeze([
  'V800R012C00SPC300','V800R012C10SPC300','V800R013C00SPC100','V800R021C00SPC100','V800R021C10SPC600',
  'V800R022C00SPC600','V800R022C10SPC500','V800R023C00SPC500','V800R023C10SPC500','V800R024C00SPC500',
  'V800R024C10SPC500','V800R025C00SPC500','V800R025C10SPC500','V800R026C00SPC500'
 ]);
 const rows=[
  ['03059130','CR8DSFUI4TC0','SFUI-4T-A','V800R012C00SPC300','V800R012C10SPC300'],
  ['03050BEA','CR8DSFUI4TC4','SFUI-4T-C','V800R012C10SPC300','V800R012C10SPC300'],
  ['03050BBK','CR8DSFU14TCA','SFUI-14T4-B','V800R021C00SPC100','V800R021C00SPC100'],
  ['03050BEA-001','CR8DSFUI4TC4','SFUI-4T-C','V800R021C10SPC600','V800R021C10SPC600'],
  ['03050KAT','CR8DSFUI2TDA','SFUI-2T-A','V800R022C10SPC500','V800R022C10SPC500'],
  ['03050KAS','CR8DSFUI4TDE','SFUI-4T-F','V800R022C10SPC500','V800R022C10SPC500'],
  ['03050KAU','CR8DSFU14TD1','SFUI-14T4-D','V800R022C10SPC500','V800R022C10SPC500'],
  ['03050NKL','CR8DSFU19TA0','SFUI-19T2-A','V800R024C00SPC500','V800R024C00SPC500'],
  ['03050QXK','CR8DSFU09TA0','SFUI-9T6-A','V800R024C10SPC500','V800R024C10SPC500']
 ];
 const fabrics=Object.freeze(rows.map(([bom,sku,name,control,service])=>Object.freeze({
  bom,sku,name,min:Object.freeze({[mpu]:control,[lpu]:service})
 })));
 const reference=Object.freeze({sfu:'03059130',version:'V800R012C10SPC300'});
 const lookup=pn=>fabrics.find(row=>row.bom===pn);
 const url=(pn,sku)=>'https://info.support.huawei.com/info-finder/search-center/en/enterprise/routers/netengine-8000-pid-252772223/hardwarecenter?keyword='+encodeURIComponent(pn)+'&productModel='+encodeURIComponent(sku)+'#matchRelation';
 function issue(config,sku){
  if(!config||typeof config!=='object'||Array.isArray(config)||Object.keys(config).some(k=>!['sfu','version'].includes(k)))return 'ชุด X4 ต้องระบุ SFU หนึ่ง BOM และรุ่นซอฟต์แวร์';
  const row=lookup(config.sfu);
  if(!row)return 'ไม่พบ BOM ของ SFU นี้ในตาราง Huawei สำหรับ X4 '+chassis+' · '+part;
  if(!versions.includes(config.version))return 'ไม่พบซอฟต์แวร์รุ่นนี้ในรายการที่ตรวจสอบแล้ว เลือกเวอร์ชัน V800 พร้อมเลข SPC';
  if(sku&&!Object.hasOwn(row.min,sku))return 'ไม่พบข้อมูลจับคู่การ์ดนี้กับ '+row.name+' ใน X4 '+part;
  const required=row.min[sku||mpu];
  if(versions.indexOf(config.version)<versions.indexOf(required)){
   const board=sku?(sku===mpu?'MPUA1 ':'LPUI-2T-CM ')+sku+' กับ ':'';
   return board+row.name+' ('+row.bom+') ต้องใช้ '+required+' ขึ้นไป ขณะนี้เลือก '+config.version;
  }
  return '';
 }
 function planIssue(boards,config){
  // The original Interface List represents four 20-port LPUs with an MPU.
  const slots=boards==null?[lpu,lpu,lpu,lpu,mpu,mpu]:boards;
  if(!Array.isArray(slots)||slots.length!==6)return 'X4 ต้องมี LPU 1–4 และ MPU 5–6';
  const problem=issue(config);if(problem)return problem;
  for(let i=0;i<slots.length;i++){
   const code=slots[i];
   if(code==='')continue;
   if(code!==(i<4?lpu:mpu))return 'X4 สล็อต '+(i+1)+' รับเฉพาะ '+(i<4?'LPU '+lpu:'MPU '+mpu);
   const reason=issue(config,code);
   if(reason)return (boards==null?'Interface List เดิม · ':'')+'สล็อต '+(i+1)+' · '+reason;
  }
  return '';
 }
 function validate(boards,config){
  const problem=planIssue(boards,config);if(problem)throw Error(problem);
  return {sfu:config.sfu,version:config.version};
 }
 globalThis.UTS_X4=Object.freeze({model,chassis,part,mpu,lpu,versions,fabrics,reference,lookup,url,issue,planIssue,validate});
})();
