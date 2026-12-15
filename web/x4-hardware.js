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
 // Compact projection of x4-reference.json. Each tuple is [minimum, ...excluded] in versions.
 const matrix=[
  ["CR8D0MPUA1C0","03059123","MPU","5,6",[[0],[1],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D0MPUA1C2","03050BDA","MPU","5,6",[[1],[1],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D0MPUA6C0","03050EYK","MPU","5,6",[[4],[4],[4],[4],null,null,[6],[9],[10]]],
  ["CR8D0MPUA6C0","03050EYK-001","MPU","5,6",[[4],[4],[4],[4],[6],[6],[6],[9],[10]]],
  ["CR8D0MPUAXC0","03050LDG","MPU","5,6",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBC1","03050BDG","Fixed Board","1-4",[[1],[1],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBC3","03050BDK","Fixed Board","1-4",[[1],[1],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBC7","03050DFL","Fixed Board","1-4",[[2],[2],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBC7","03050DFL-001","Fixed Board","1-4",[[4],[4],[4],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBC7","03050DFL-002","Fixed Board","1-4",[[5],[5],[5],[5],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBC7","03050DFL-003","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBC9","03050DFQ","Fixed Board","1-4",[[2],[2],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBC9","03050DFQ-001","Fixed Board","1-4",[[4],[4],[4],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBC9","03050DFQ-002","Fixed Board","1-4",[[5],[5],[5],[5],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBC9","03050DFQ-003","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBCF","03050DRX","Fixed Board","1-4",[[3],[3],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBCF","03050DRX-001","Fixed Board","1-4",[[4],[4],[4],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBCG","03050DRY","Fixed Board","1-4",[[3],[3],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBCG","03050DRY-001","Fixed Board","1-4",[[4],[4],[4],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBD7","03050KPB","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8D00EENBD9","03050KPL","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8D00EJKBCP","03050DCJ","Fixed Board","1-4",[null,null,[3],null,null,null,[6],[9],null]],
  ["CR8D00EKNBC1","03059993","Fixed Board","1-4",[[1],[1],[3],[4],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBC2","03059996","Fixed Board","1-4",[[1],[1],[3],[4],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBC6","03050DFJ","Fixed Board","1-4",[[2],[2],[3],[4],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBC6","03050DFJ-001","Fixed Board","1-4",[[4],[4],[4],[4],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBC6","03050DFJ-002","Fixed Board","1-4",[[5],[5],[5],[5],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBC6","03050DFJ-003","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBC8","03050DFN","Fixed Board","1-4",[[2],[2],[3],[4],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBC8","03050DFN-001","Fixed Board","1-4",[[4],[4],[4],[4],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBC8","03050DFN-002","Fixed Board","1-4",[[5],[5],[5],[5],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBC8","03050DFN-003","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBCP","03059076","Fixed Board","1-4",[[0],[1],[3],[4],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBCQ","03059276","Fixed Board","1-4",[[0],[1],[3],[4],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBD6","03050KPA","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8D00EKNBD8","03050KPH","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8D00LRXFC6","03050DMG","Fixed Board","1-4",[[2],[2],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFC6","03050DMG-001","Fixed Board","1-4",[[4],[4],[4],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFC6","03050DMG-002","Fixed Board","1-4",[[5],[5],[5],[5],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFC6","03050DMG-003","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFC8","03050DMJ","Fixed Board","1-4",[[2],[2],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFC8","03050DMJ-001","Fixed Board","1-4",[[4],[4],[4],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFC8","03050DMJ-002","Fixed Board","1-4",[[5],[5],[5],[5],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFC8","03050DMJ-003","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFCP","03059074","Fixed Board","1-4",[[0],[1],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFCQ","03059272","Fixed Board","1-4",[[0],[1],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFCT","03050AWV","Fixed Board","1-4",[[1],[1],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFCV","03050AWX","Fixed Board","1-4",[[1],[1],[3],[4],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFD6","03050KNV","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8D00LRXFD8","03050KPG","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8D0E18KBCP","03050DDP","Fixed Board","1-4",[null,null,[3],null,null,null,[6],[9],[10]]],
  ["CR8DE4KEFNC0","03050HGX","Fixed Board","1-4",[[5],[5],[5],[5],null,[6],[6],[9],[10]]],
  ["CR8DE4KEFNC0","03050HGX-001","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8DE4KEFND0","03050KPC","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8DE4KEFND1","03050JVV","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8DE4KEFND9","03050LLX","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8DE4KFBNC2","03050JFR","Fixed Board","1-4",[[5],[5],[5],[5],null,[6],[6],[9],[10]]],
  ["CR8DE4KFBNC2","03050JFR-001","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8DE4KFBND2","03050KQG","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8DE6LEJKLP","03050NKX","Fixed Board","1-4",[null,null,null,null,null,null,null,[9],null]],
  ["CR8DE6LEJKXP","03050MQB","Fixed Board","1-4",[null,null,null,null,null,null,null,[9],null]],
  ["CR8DE8KE8EC5","03050SFV","Fixed Board","1-4",[[7,8,10],[7,8,10],[7,8,10],[7,8,10],null,[7,8,10],[7,8,10],[9,8,10],[11,8,10]]],
  ["CR8DE8KE8LC5","03050SFW","Fixed Board","1-4",[[7,8,10],[7,8,10],[7,8,10],[7,8,10],null,[7,8,10],[7,8,10],[9,8,10],[11,8,10]]],
  ["CR8DE8KE8NC5","03050SFJ","Fixed Board","1-4",[[7,8,10],[7,8,10],[7,8,10],[7,8,10],null,[7,8,10],[7,8,10],[9,8,10],[11,8,10]]],
  ["CR8DE8KE8NCP","03059078","Fixed Board","1-4",[[1],[1],[3],[4],null,[6],[6],[9],[10]]],
  ["CR8DE8KE8NCQ","03059279","Fixed Board","1-4",[[1],[1],[3],[4],null,[6],[6],[9],[10]]],
  ["CR8DE8KE8NCU","03050CMD","Fixed Board","1-4",[[2],[2],[3],[4],null,[6],[6],[9],[10]]],
  ["CR8DE8KE8NCU","03050CMD-001","Fixed Board","1-4",[[4],[4],[4],[4],null,[6],[6],[9],[10]]],
  ["CR8DE8KE8NCU","03050SUB","Fixed Board","1-4",[[7,8,10],[7,8,10],[7,8,10],[7,8,10],null,[7,8,10],[7,8,10],[9,8,10],[11,8,10]]],
  ["CR8DE8KE8NCW","03050CME","Fixed Board","1-4",[[2],[2],[3],[4],null,[6],[6],[9],[10]]],
  ["CR8DE8KE8NCW","03050CME-001","Fixed Board","1-4",[[4],[4],[4],[4],null,[6],[6],[9],[10]]],
  ["CR8DE8KE8NCW","03050SUD","Fixed Board","1-4",[[7,8,10],[7,8,10],[7,8,10],[7,8,10],null,[7,8,10],[7,8,10],[9,8,10],[11,8,10]]],
  ["CR8DE8KE8ND1","03050JVU","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8DE8KE8ND1","03050SUC","Fixed Board","1-4",[[7,8,10],[7,8,10],[7,8,10],[7,8,10],null,[7,8,10],[7,8,10],[9,8,10],[11,8,10]]],
  ["CR8DE8KE8ND9","03050LLY","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8DEANCJXCB","03050HGV","Fixed Board","1-4",[[5],[5],[5],[5],[6],[6],[6],[9],[10]]],
  ["CR8DEANCJXCB","03050HGV-001","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEANCJXCC","03050HTA","Fixed Board","1-4",[[5],[5],[5],[5],[6],[6],[6],[9],[10]]],
  ["CR8DEANCJXCC","03050HTA-001","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEANCJXDB","03050KPF","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEANCJXDC","03050KQL","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEANEJXD1","03050KBL","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEANEJXD9","03050LLA","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEANEJXDM","03050KBK","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEANEJXDQ","03050LLC","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEANEJYD1","03050JVW","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEANEJYD9","03050LLE","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEENBFED1","03050JVT","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEENBFED9","03050LLV","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DEKNBFED1","03050JVS","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8DEKNBFED9","03050LLW","Fixed Board","1-4",[[6],[6],[6],[6],null,[6],[6],[9],[10]]],
  ["CR8DERYBFED1","03050JVR","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DERYBFED9","03050LLU","Fixed Board","1-4",[[6],[6],[6],[6],[6],[6],[6],[9],[10]]],
  ["CR8DVSUIK0C3","03050LDT","Fixed Board","1-4",[[7],[7],[7],[7],[7],[7],[7],[9],[10]]],
  ["CR8DVSUIK0C6","03050QRF","Fixed Board","1-4",[[10],[10],[10],[10],[10],[10],[10],[10],[10]]],
  ["CR8D0TPUFEF1","03050UBJ","Mother Flexible Board","1-4",[[13],[13],[13],[13],[13],[13],[13],[13],[13]]],
  ["CR8DLPUFT0D1","03050LCV","Mother Flexible Board","1-4",[[7],[7],[7],[7],[7],[7],[7],[9],[10]]],
  ["CR8DLPUFT171","03050LCT","Mother Flexible Board","1-4",[[7],[7],[7],[7],[7],[7],[7],[9],[10]]],
  ["CR8DLPUFT181","03050LCU","Mother Flexible Board","1-4",[[7],[7],[7],[7],[7],[7],[7],[9],[10]]],
  ["CR8DLPUFT6E4","03050NKC","Mother Flexible Board","1-4",[null,null,[9],null,null,null,[9],[9],[10]]],
  ["CR8DLPUFT6L4","03050NKD","Mother Flexible Board","1-4",[null,null,[9],null,null,null,[9],[9],[10]]],
  ["CR8DLPUFT6T4","03050NKB","Mother Flexible Board","1-4",[null,null,[9],null,null,null,[9],[9],[10]]],
  ["CR8DMSUF80C0","03050RDA","Mother Flexible Board","1-4",[[11],[11],[11],[11],[11],[11],[11],[11],[11]]],
  ["CR8DVSUF80C1","03050RAQ","Mother Flexible Board","1-4",[[11],[11],[11],[11],[11],[11],[11],[11],[11]]]
 ];
 const records=matrix.map(([model,part,type,slots,pairs])=>({
  model,part,type,slots,pairs,key:part==='03059123'?mpu:part==='03050BDG'?lpu:'X4-'+part
 }));
 const byKey=new Map(records.map(r=>[r.key,r]));
 function issue(config,sku){
  if(!config||typeof config!=='object'||Array.isArray(config)||Object.keys(config).some(k=>!['sfu','version'].includes(k)))return 'ชุด X4 ต้องระบุ SFU หนึ่ง BOM และรุ่นซอฟต์แวร์';
  const row=lookup(config.sfu);
  if(!row)return 'ไม่พบ BOM ของ SFU นี้ในตาราง Huawei สำหรับ X4 '+chassis+' · '+part;
  if(!versions.includes(config.version))return 'ไม่พบซอฟต์แวร์รุ่นนี้ในรายการที่ตรวจสอบแล้ว เลือกเวอร์ชัน V800 พร้อมเลข SPC';
  const board=byKey.get(sku||mpu);
  if(!board)return 'ไม่พบรหัสการ์ดหรือ BOM นี้ในตาราง X4 '+part;
  const pair=board.pairs[fabrics.indexOf(row)];
  const name=board.model+' ('+board.part+') กับ '+row.name+' ('+row.bom+')';
  if(!pair)return name+' · ไม่พบคู่ใน Huawei Matched Parts ของ '+part+' จึงยังวางไม่ได้';
  const [minimum,...excluded]=pair;
  const version=versions.indexOf(config.version);
  if(excluded.includes(version))return name+' · Huawei ระบุข้อยกเว้นสำหรับ '+config.version;
  if(version<minimum)return name+' ต้องใช้ '+versions[minimum]+' ขึ้นไป ขณะนี้เลือก '+config.version;
  return '';
 }
 // An anonymised display device snapshot. Slot occupancy conveys no SKU,
 // uniformity of fabric boards, software release, or port entitlement.
 const observed=Object.freeze({inventory:'display-device-v1'});
 const installed=Object.freeze(['LPU','LPU','LPU','','MPU-MASTER','MPU-SLAVE']);
 const draft='display-device-plan-v1';
 // The CLI supplies logical PIC labels. It does not identify a SKU, RTU or live interface list.
 const picFull='display-pic-v1',picDraft='display-pic-plan-v1';
 const picBoards=Object.freeze(['LPU-1','LPU-2','LPU-3','','MPU-MASTER','MPU-SLAVE']);
 // Sanitised eLabel sample. These are public model/part identifiers only.
 // Keep the v1 logical diagrams readable with no automatic SKU assignment.
 const elFull='display-elabel-v1',elDraft='display-elabel-plan-v1';
 const elBoards=Object.freeze(['LPF-03050LCT-Q-G','LPF-03050LCT-G-Q','LPF-03050LCT-Q-0','','X4-03050LDG','X4-03050LDG']);
 const hasElabel=c=>c?.inventory===elFull||c?.inventory===elDraft;
 const hasPics=c=>hasElabel(c)||c?.inventory===picFull||c?.inventory===picDraft;
 const isObserved=config=>hasPics(config)||config?.inventory===observed.inventory||config?.inventory===draft;
 const picReference='https://e.huawei.com/marketingcloud/pep/asset/20000001/Material/f274014bf341427ba955064d5919b2fe/M2T1A669N992206662674575488/NetEngine%208000%20X%20Series%20Universal%20Service%20Router%20Datasheet.pdf#page=18';
 const hundred='ETH_5x100GB_CARD',ten='LAN_WAN_36x10GF_CARD';
 // Legacy boards have known PIC positions but no carrier identity. Never
 // infer a carrier BOM from density or silently assign one during import.
 const pairs={'LPU-1':[hundred,ten],'LPU-2':[ten,hundred],'LPU-3':[hundred,'']};
 const picFamilies='https://e.huawei.com/marketingcloud/pep/asset/20000001/Material/02d9fbd0807243b5b37d66759665d25a/M3T1A590N1069280707103375400/NetEngine%208000%20X%20Series%20Brochure.pdf#page=5';
 // X Series brochure, Support Boards: these three families list both
 // P1T formats. Datasheet p.18 identifies the board order names. A CLI
 // label does not identify the exact PIC sales bundle, licence or RTU.
 const carriers=Object.freeze([
  ['03050LCT','LPUF-1T',[ten,hundred]],
  ['03050LCU','LPUF-1T-E',[ten,hundred]],
  ['03050LCV','LPUF-2T',[ten,hundred]]
 ].map(([bom,name,types])=>{
  const key='X4-'+bom;
  return Object.freeze({key,bom,name,model:byKey.get(key).model,types:Object.freeze(types)});
 }));
 const flex=Object.create(null),parents=new Map();
 const suffix=row=>row.map(t=>t===ten?'T':t===hundred?'H':'0').join('-');
 for(const a of ['',ten,hundred])for(const b of ['',ten,hundred]){
  const row=Object.freeze([a,b]);
  if(a||b)flex['FLEX-'+suffix(row)]=row;
  for(const c of carriers){
   if(row.some(t=>t&&!c.types.includes(t)))continue;
   const code='LPF-'+c.bom+'-'+suffix(row);
   flex[code]=row;
   parents.set(code,c);
  }
 }
 // G and Q identify the precise P1T-CM hardware. H and T still encode
 // generic CLI port densities, including historical projects.
 const spec=(model,bom,type,speeds,connector)=>Object.freeze({
  model,bom,type,speeds:Object.freeze(speeds),connector,
  rates:speeds.map(n=>n/1000).join('/')+'G',
  url:'https://info.support.huawei.com/info-finder/vue/mbTool/en/enterprise/hardwarecenter?partNum='+bom+'&productModel='+model
 });
 const p1t=Object.freeze({
  G:spec('CR8D0LJXXCCP','03033MKN',ten,[1000,10000],'SFP+'),
  Q:spec('CR8D0E5NBCCP','03034RMB',hundred,[40000,50000,100000],'QSFP28')
 });
 const variant=(parent,type)=>parent?.model==='CR8DLPUFT171'?Object.values(p1t).find(s=>s.type===type):undefined;
 const coded=new Map();
 for(const a of ['0','T','H','G','Q'])for(const b of ['0','T','H','G','Q']){
  if(!/[GQ]/.test(a+b))continue;
  const c=carriers.find(c=>c.model==='CR8DLPUFT171');
  const code='LPF-'+c.bom+'-'+a+'-'+b;
  flex[code]=Object.freeze([a,b].map(k=>p1t[k]?.type||(k==='H'?hundred:k==='T'?ten:'')));
  parents.set(code,c);
  coded.set(code,[a,b]);
 }
 const picSpec=(code,j)=>p1t[coded.get(code)?.[j]];
 function equipment(boards,config){
  if(!hasElabel(config))return [];
  const controls=boards.slice(4).flatMap((sku,j)=>sku?[j===0?'5 Master':'6 Slave']:[]);
  return [
   ...(controls.length?['MPU '+controls.join(', ')+' · MPUA10 · CR8D0MPUAXC0 · 03050LDG']:[]),
   'SFU1–8 · 8 × SFUI-4T-F · CR8DSFUI4TDE · 03050KAS',
   'CLK 30 Master / 31 Slave',
   'PWRA · PM1–6 · 6 × PAH-3000WA',
   'FAN1–3 · 3 × FAN-240SB-B',
   'รอยืนยัน VRP และ RTU · ความเร็วตามสเปกฮาร์ดแวร์'
  ];
 }
 Object.freeze(flex);
 const carrier=code=>parents.get(code);
 const isFlex=code=>typeof code==='string'&&Object.hasOwn(flex,code);
 const face=code=>'FLEX-'+(coded.get(code)?.join('-')||suffix(flex[code]));
 function parts(code){
  if(!code)return null;
  return isFlex(code)?flex[code]:Object.hasOwn(pairs,code)?pairs[code].slice():null;
 }
 function carrierIssue(config,key){
  if(!carriers.some(c=>c.key===key))return 'ยังไม่มีข้อมูลจับคู่ PIC สำหรับแผงแม่นี้';
  // Check the known fabric even if the installed release was not supplied.
  // An allowed pair is only a design candidate until VRP is confirmed.
  if(hasElabel(config)&&!versions.some(version=>!issue({sfu:'03050KAS',version},key)))
   return 'ไม่พบคู่แผงแม่กับ SFUI-4T-F · 03050KAS ในตาราง X4';
  return isObserved(config)?'':issue(config||reference,key);
 }
 function updateSlot(boards,config,i,code){
  if(!Array.isArray(boards)||boards.length!==6||!Number.isInteger(i)||i<0||i>3)
   throw Error('เลือกสล็อต LPU 1–4');
  const out=boards.slice();out[i]=code;
  const reason=planIssue(out,isObserved(config)?inventoryProfile(out,config):config||reference);
  if(reason)throw Error(reason);
  return out;
 }
 function installCarrier(boards,config,i,key){
  const reason=carrierIssue(config,key);
  if(reason)throw Error(reason);
  const before=boards?.[i],row=parts(before);
  if(before&&(!row||carrier(before)))throw Error('มีแผงอยู่แล้ว · ถอดแผงเดิมก่อน');
  const c=carriers.find(c=>c.key===key);
  if(row?.some(t=>t&&!c.types.includes(t)))throw Error('PIC เดิมไม่ตรงกับ LPUF ที่เลือก');
  return updateSlot(boards,config,i,'LPF-'+c.bom+'-'+(row?suffix(row):'0-0'));
 }
 function changePic(boards,config,i,j,type,model){
  if(![0,1].includes(j)||!['',ten,hundred].includes(type))throw Error('ตำแหน่งหรือประเภท PIC ไม่ถูกต้อง');
  const code=boards?.[i],parent=carrier(code),old=parts(code);
  if(type&&!parent)throw Error('ติดตั้งหรือระบุรุ่น LPUF ก่อนเลือก PIC');
  if(type&&!parent.types.includes(type))throw Error('PIC ไม่ตรงกับแผงแม่');
  if(!old||!!type===!!old[j])throw Error('ตรวจช่อง PIC ก่อนติดตั้งหรือถอด');
  const row=old.slice();row[j]=type;
  // An empty identified carrier remains fitted. An unverified legacy
  // drawing can be reduced or removed without inventing its identity.
  const key=model&&Object.keys(p1t).find(k=>p1t[k]===variant(parent,type)&&p1t[k].model===model);
  if(model&&!key)throw Error('ยังไม่ยืนยันรุ่น PIC กับแผงแม่ที่เลือก');
  const codes=(coded.get(code)||suffix(old).split('-')).slice();
  codes[j]=key||suffix([type]);
  const next=parent?'LPF-'+parent.bom+'-'+codes.join('-'):row.some(Boolean)?'FLEX-'+suffix(row):'';
  return updateSlot(boards,config,i,next);
 }
 function picRows(boards){
  return (boards||[]).slice(0,4).flatMap((code,i)=>(parts(code)||[]).flatMap((type,pic)=>type?[{
   slot:i+1,pic,type,...(picSpec(code,pic)?{spec:picSpec(code,pic)}:{}),count:type===hundred?5:36,gb:type===hundred?100:10
  }]:[]));
 }
 const picLabel=p=>p.slot+'/'+p.pic+' · '+p.type+' · '+p.count+' × '+(p.spec?p.spec.rates+' · '+p.spec.model+' · '+p.spec.bom:p.gb+'G');
 // A partial fit is a design derived from the sample, never device telemetry.
 function inventoryProfile(boards,config){
  if(hasElabel(config))return {inventory:elBoards.every((sku,i)=>boards?.[i]===sku)?elFull:elDraft};
  if(hasPics(config))return {inventory:picBoards.every((sku,i)=>boards?.[i]===sku)?picFull:picDraft};
  return {inventory:installed.every((sku,i)=>boards?.[i]===sku)?observed.inventory:draft};
 }
 function inventoryLines(boards){
  const slots=(start,end)=>installed.slice(start,end).flatMap((sku,n)=>{
   const i=start+n;
   return (elBoards[i]&&boards?.[i]===elBoards[i]||sku&&boards?.[i]===sku||picBoards[i]&&boards?.[i]===picBoards[i]||i<4&&isFlex(boards?.[i]))?[String(i+1)+(i===4?' Master':i===5?' Slave':'')]:[];
  }).join(', ')||'—';
  return [slots(0,4),slots(4,6)];
 }
 function snapshot(config){
  if(!config||hasElabel(config))return {x4:{inventory:elFull},boards:elBoards.slice()};
  if(hasPics(config))return {x4:{inventory:picFull},boards:picBoards.slice()};
  return {x4:{...observed},boards:installed.slice()};
 }
 function planIssue(boards,config){
  if(hasElabel(config)){
   const partial=config.inventory===elDraft;
   if(Object.keys(config).length!==1||!Array.isArray(boards)||boards.length!==6||
    elBoards.some((s,i)=>boards[i]!==s&&!(partial&&(boards[i]===''||i<4&&carrier(boards[i])&&!carrierIssue(config,carrier(boards[i]).key)))))
    return 'แผง X4 ไม่ตรงกับผัง eLabel หรือชนิดสล็อต';
   return '';
  }
  if(isObserved(config)){
   if(Object.keys(config).length!==1||!Array.isArray(boards)||boards.length!==6||
      (hasPics(config)?picBoards:installed).some((slot,i)=>boards[i]!==slot&&!(i<4&&[draft,picDraft].includes(config.inventory)&&isFlex(boards[i]))&&!([draft,picDraft].includes(config.inventory)&&boards[i]==='')))
    return 'ผัง X4 รองรับเฉพาะ LPU 1–3 และ MPU 5 Master / 6 Slave ตามผังต้นทาง';
   return '';
  }
  // The original Interface List represents four 20-port LPUs with an MPU.
  const slots=boards==null?[lpu,lpu,lpu,lpu,mpu,mpu]:boards;
  if(!Array.isArray(slots)||slots.length!==6)return 'X4 ต้องมี LPU 1–4 และ MPU 5–6';
  const problem=issue(config);if(problem)return problem;
  for(let i=0;i<slots.length;i++){
   const code=slots[i];
   if(code==='')continue;
   if(i<4&&isFlex(code)){
    const parent=carrier(code);
    if(parent){const problem=carrierIssue(config,parent.key);if(problem)return 'Slot '+(i+1)+' · '+problem}
    continue;
   }
   const record=byKey.get(code);
   if(!record||record.slots!==(i<4?'1-4':'5,6'))return 'X4 สล็อต '+(i+1)+' รับเฉพาะ '+(i<4?'LPU':'MPU')+' ที่มี BOM ในตาราง';
   const reason=issue(config,code);
   if(reason)return (boards==null?'Interface List เดิม · ':'')+'สล็อต '+(i+1)+' · '+reason;
  }
  return '';
 }
 function validate(boards,config){
  const problem=planIssue(boards,config);if(problem)throw Error(problem);
  return isObserved(config)?inventoryProfile(boards,config):{sfu:config.sfu,version:config.version};
 }
 globalThis.UTS_X4=Object.freeze({model,chassis,part,mpu,lpu,versions,fabrics,reference,lookup,url,records,issue,planIssue,validate,snapshot,isObserved,inventoryProfile,inventoryLines,hasPics,hasElabel,equipment,variant,picSpec,carriers,carrier,carrierIssue,installCarrier,picFamilies,face,flex,isFlex,parts,changePic,ten,hundred,picRows,picLabel,picReference});
})();
