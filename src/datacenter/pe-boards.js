// Planning profiles for the DC M-series, X4 AC/HVDC and X8A DC chassis in devices.json.
// The chassis determines the slot family. The planned card, never the RP, supplies service ports.
import {portProfile} from './x4-ports.js';
import {nokiaCards} from './nokia-cards.js';
import {nokia} from './nokia-layout.js';
import '../../web/x4-hardware.js';
export const X4=globalThis.UTS_X4;
const manual='https://actfornet.com/ueditor/php/upload/file/20190108/1546893559640541.pdf';
import {Mpic,picRows,picIssue,mGuide} from './m-series.js';
const layout='https://portal.dataprev.gov.br/sites/default/files/consultas_publicas/ata_consulta_publica_roteadores_concentracao_mpls.pdf';
const pic=['CR5D00LAXF91','CR5D00E4XM25','CR5D0E5XMF94','CR5D0E5XMF94-40','CR5D0E5XMF94-50'];
export const cards={
 LPU:{placeholder:true,label:'LPU · ยังไม่ทราบรุ่น',inventory:true},
 'MPU-MASTER':{placeholder:true,label:'MPU · Master',inventory:true},
 'MPU-SLAVE':{placeholder:true,label:'MPU · Slave',inventory:true},
 CR8DIPU480C1:{label:'IPU-480 · Integrated processing',url:mGuide+27},
 CR8DIPU1T2C1:{label:'IPU-1T2 · Integrated processing',url:mGuide+21},
 CR8DIPU1T2C3:{label:'IPU-1T2 · Integrated processing',url:mGuide+15},
 CR8D0IPU2TC1:{label:'IPU-2T · Integrated processing',url:mGuide+8},
 CR8D0MPUA1C0:{label:'MPUA1 · Main processing',url:X4.url('03059123',X4.mpu)},
 CR5D0SRUA870:{label:'SRUA-480-A · Switch & route',url:manual+'#page=238'},
 CR5D00LAXF91:{label:'10 × 1/10G · SFP+',count:10,connector:'SFP+',speeds:[1000,10000],url:mGuide+48},
 CR5D00E4XM25:{label:'4 × 10/25G · SFP28',count:4,connector:'SFP28',speeds:[10000,25000],url:mGuide+51},
 CR5D0E5XMF94:{label:'1 × 100G · QSFP28',count:1,connector:'QSFP28',speeds:[100000],url:mGuide+55},
 'CR5D0E5XMF94-40':{label:'1 × 40G · QSFP+ · Port 0',count:1,connector:'QSFP+',speeds:[40000],url:mGuide+55},
 'CR5D0E5XMF94-50':{label:'2 × 50G · QSFP28',count:2,connector:'QSFP28',speeds:[50000],url:mGuide+55},
 CR8D00EENBC1:{label:'20 × 100G · QSFP28',count:20,connector:'QSFP28',speeds:[100000],url:X4.url('03050BDG',X4.lpu)},
 CR5D00LEXF76:{label:'20 × 10G · SFP+',count:20,connector:'SFP+',speeds:[10000],url:manual+'#page=60'},
 CR5D0E2NC75:{label:'2 × 100G · CFP',count:2,connector:'CFP',speeds:[100000],url:manual+'#page=60'}
};
// CLI labels are planning types, not BOMs.
for(const [key,t] of Object.entries(Mpic.types)){
 const fast=t.gb===100;
 cards[key]={model:t.code,label:t.count+' × '+t.gb+'G · จำลอง',count:t.count,
  connector:fast?'QSFP28':'SFP+',speeds:[t.gb*1000],face:fast?'2q':'10s',url:mGuide+(fast?73:48)};
}
// A speed suffix is a planning mode, never a vendor part number.
export const bom={
 CR8DIPU480C1:'03033GLB',CR8DIPU1T2C1:'03033FXD',CR8DIPU1T2C3:'03033GRW',CR8D0IPU2TC1:'03033FPV',
 CR5D00LAXF91:'03033BLN',CR5D00E4XM25:'03033BLK',CR5D0E5XMF94:'03033GDR',
 CR8D0MPUA1C0:'03059123',CR8D00EENBC1:'03050BDG',CR5D0SRUA870:'03056097',CR5D00LEXF76:'03056863',CR5D0E2NC75:'03056865'
};
const chassis=(count,control,processor,family,options,source,...alternates)=>({
 count,control,processor,processors:[processor,...alternates],family,options,source
});
export const frames={
 'huawei-ne8000-m8':chassis(8,'IPU','CR8DIPU480C1','PIC',pic,layout+'#page=13','CR8DIPU1T2C1'),
 'huawei-ne8000-m14':chassis(14,'IPU','CR8D0IPU2TC1','PIC',pic,layout+'#page=14','CR8DIPU1T2C3'),
 'huawei-ne8000-x4':chassis(4,'MPU','CR8D0MPUA1C0','LPU',['CR8D00EENBC1'],'https://support.huawei.com/enterprise/en/doc/EDOC1100382343/87d25189/chassis'),
 'huawei-ne40e-x8a':chassis(8,'SRU','CR5D0SRUA870','LPU',['CR5D00LEXF76','CR5D0E2NC75'],manual+'#page=59')
};
for(const [sku,part,page,face,group,label,count,connector,speeds] of picRows){
 if(!face)continue;
 bom[sku]=part;
 cards[sku]={label,count,connector,speeds,face,url:mGuide+page};
}
for(const [model,frame] of Object.entries(frames)){
 if(frame.family!=='PIC')continue;
 frame.options=[...pic,...picRows.filter(row=>row[3]&&Array.from({length:frame.count},(_,i)=>!picIssue(model,row[0],i)).some(Boolean)).map(row=>row[0])];
}
// Reference service bays only. Control planes remain part of the chassis.
for(const [id,family,key] of [
 ['nokia-7750-sr-7s','XCM','XMA18'],
 ['nokia-7250-ixr-6','IMM','IMM36'],
 ['nokia-7250-ixr-r6d','MDA','MDA5']
]){
 const spec=nokia[id],bank=spec.banks[0],cells=spec.cells.filter(c=>['line','blank'].includes(c.kind));
 cards[key]={...bank,nokia:true,url:spec.refs[1],label:spec.config.split(' · Slot')[0]};
 const additions=nokiaCards[id];
 Object.assign(cards,additions);
 frames[id]={cells,count:cells.length,control:'',processors:[],family,options:[key,...Object.keys(additions)],source:spec.refs[0]};
}
export const serviceOptions=model=>[...Mpic.choices(model),...frames[model].options];
export const slotCount=f=>f.count+(f.control?2:0);
export function checkBoards(model,boards,readLegacy=false,x4){
 if(model===X4.model){
  X4.validate(boards,x4===undefined?X4.reference:x4);
  if(X4.isObserved(x4))return;
 }
 else if(x4!==undefined)throw Error('กำหนดชุด SFU นี้ได้เฉพาะ X4 '+X4.part);
 if(boards==null)return;
 const f=frames[model];
 if(!f||!Array.isArray(boards)||boards.length!==slotCount(f))throw Error('จำนวนสล็อตไม่ตรงรุ่น');
 boards.forEach((sku,i)=>{
  if(Mpic.canPlace(model,sku,i))return;
  if(model===X4.model&&i<4&&X4.isFlex(sku))return;
  const reason=picIssue(model,sku,i);if(reason)throw Error(reason);
  if(readLegacy&&i>=f.count&&legacyBoard(model,sku))return;
  if(sku!==''&&!(i<f.count?f.options:f.processors).includes(sku))throw Error('การ์ดไม่ตรงประเภทสล็อต '+(i+1));
 });
}
// Separate BOM revisions even when the vendor product model is identical.
for(const row of X4.records){
 const {key,model,part,type}=row;
 if(cards[key])continue;
 const profile=portProfile(row,X4.records);
 cards[key]={model,url:X4.url(part,model),...(profile||{placeholder:true,label:type+(type==='MPU'?'':' · รอยืนยันพอร์ต')})};
 if(model==='CR8D0MPUAXC0')cards[key].label='MPUA10';
 bom[key]=part;
 frames[X4.model][type==='MPU'?'processors':'options'].push(key);
}
// Illustrative split panels. P indices are diagram IDs, never VRP interface names.
// The two matching families in X Series datasheet p.18 share connector formats.
const picPlan=X4.snapshot({inventory:'display-pic-v1'});
for(const key of [...picPlan.boards.slice(0,3),...Object.keys(X4.flex)]){
 const parts=X4.picRows([key]);
 const ports=parts.flatMap(p=>Array.from({length:p.count},(_,j)=>{
  const fast=p.gb===100,rows=fast?1:3;
  return {connector:fast?'QSFP28':'SFP+',speeds:p.spec?.speeds||[p.gb*1000],pic:p.pic,n:j+1,
   u:p.pic*.5+.038+((Math.floor(j/rows)+.5)/(p.count/rows))*.424,
   v:.21+((j%rows+.5)/rows)*.74};
 }));
 const parent=X4.carrier(key);
 if(parent)bom[key]=parent.bom;
 cards[key]={inventory:true,pic:true,ports,count:ports.length,url:X4.picReference,
  model:parent?.model,
  label:(parent?parent.name+' · '+(ports.length?'':'ไม่มี PIC'):'')+parts.map(p=>(X4.isFlex(key)?'PIC ':key.slice(-1)+'/')+p.pic+' · '+p.count+' × '+(p.spec?.rates||p.gb+'G')).join(' / ')};
}
export const displayCode=sku=>cards[sku]?.model||sku.replace(/-(40|50)$/,'');
// Face locations measured against the supplied catalog artwork. Coordinates are
// shared by actual cage meshes, labels, cable ends, hit targets and Bayface.
export function slotPosition(model,index){
 const f=frames[model],rp=index>=f.count;
 if(f.cells)return f.cells[index];
 if(f.family==='PIC'){
  const m8=f.count===8,y=m8?[.908,.745,.255,.09]:[.943,.852,.759,.337,.242,.146,.052];
  if(rp)return {x:m8?.449:.483,y:m8?(index===8?.584:.418):(index===14?.636:.468),w:m8?.8:.728,h:m8?.163:.164};
  return {x:index%2?.648:.249,y:y[Math.floor(index/2)],w:.398,h:m8?.161:.092};
 }
 if(f.control==='SRU'){
  return {x:[.071,.15,.229,.307,.657,.736,.816,.895,.38,.58][index],y:.554,w:.078,h:.436,vertical:true};
 }
 if(rp)return {x:index===4?.277:.723,y:.354,w:.442,h:.111};
 // Each X4 carrier occupies a full row. The two half-width
 // faceplates on a flexible carrier are not separate LPU slots.
 return {x:.5,y:.879-index*.125,w:.895,h:.123};
}
export function socketPosition(model,index,k,count,sku){
 const slot=slotPosition(model,index);
 let u,v;
 if(frames[model].cells){
  const planned=cards[sku]?.ports?.[k];
  if(planned)return {x:slot.x+(planned.u-.5)*slot.w,y:slot.y+(planned.v-.5)*slot.h};
  const spec=nokia[model],p=spec.pins[k],first=frames[model].cells[0];
  return {x:slot.x+p.x-first.x,y:slot.y+p.y-first.y};
 }
 if(model===X4.model&&cards[sku]?.pic){
  const p=cards[sku].ports[k];
  return {x:slot.x+(p.u-.5)*slot.w,y:slot.y+(p.v-.5)*slot.h};
 }
 if(model===X4.model&&count!==20){
  const rows=count>40?3:2,cols=Math.ceil(count/rows);
  return {x:slot.x+((Math.floor(k/rows)+.5)/cols-.5)*slot.w*.9,
   y:slot.y+((k%rows+.5)/rows-.5)*slot.h*.88};
 }
 if(slot.vertical){
  u=count===2?.5:.28+(k%2)*.44;
  v=count===2?.327+.35*k:.193+Math.floor(k/2)*.068;
 }else if(frames[model].family==='PIC'){
  u=count===8?.156+.103*k:count===10?.193+.075*k:count===4?.353+.145*k:.531+.304*k;
  v=.524;
 }else{
  u=.103+.088*Math.floor(k/2);v=.36+(k%2)*.294;
 }
 return {x:slot.x+(u-.5)*slot.w,y:slot.y+(v-.5)*slot.h};
}
export const legacyBoard=(id,sku)=>id==='huawei-ne8000-m14'&&sku==='CR8DIPU480C1';
export function plateFile(sku){
 if(sku==='X4-03050LDG')return 'assets/datacenter/pe/MPUA10.svg';
 if(X4.isFlex(sku))return 'assets/datacenter/pe/'+X4.face(sku)+'.svg';
 if(cards[sku]?.inventory)return 'assets/datacenter/pe/'+sku+'.svg';
 if(sku===X4.lpu)return 'assets/datacenter/pe/x4-20x100.svg';
 if(sku?.startsWith('X4-')&&cards[sku]?.layout)return 'assets/datacenter/pe/x4-'+cards[sku].layout+'.svg';
 if(cards[sku]?.nokia)return 'assets/datacenter/pe/'+sku+'.svg';
 if(cards[sku]?.face)return "assets/datacenter/pe/"+sku+".svg";
 if(cards[sku]?.placeholder||cards[sku]?.ports)return 'assets/datacenter/pe/blank.svg';
 if(sku?.startsWith('X4-'))sku=X4.lpu;
 return 'assets/datacenter/pe/'+(sku?sku.split('-')[0]:'blank')+(sku==='CR5D0E5XMF94-50'?'-dual':'')+'.webp';
}
export function cardInterfaces(item){
 checkBoards(item.model,item.boards,true,item.x4);
 const f=frames[item.model];
 return item.boards.flatMap((sku,i)=>{
  if(!sku||i>=f.count)return [];
  const {count}=cards[sku];
  return Array.from({length:count},(_,k)=>{
   const {connector,speeds}=cards[sku].ports?.[k]||cards[sku];
   const speed=speeds.at(-1),slot=i+1;
   if(Object.hasOwn(Mpic.types,sku)){
    const prefix=Mpic.lookup(item.model).prefix;
    const id='mpic-'+prefix+'-'+slot+'-'+(k+1);
    const name=prefix+'/'+slot+' · P'+(k+1)+' · '+speed/1000+'G (จำลอง)';
    return {id,group:id,name,connector,speeds,slot,sku,position:socketPosition(item.model,i,k,count,sku)};
   }
   if(cards[sku].pic){
    const {pic,n}=cards[sku].ports[k],id='pic-'+slot+'-'+pic+'-'+n;
    const spec=X4.picSpec(sku,pic);
    const name=slot+'/'+pic+' · P'+(spec?n-1:n)+' · '+(spec?spec.rates:speed/1000+'G')+' (จำลอง)';
    return {id,group:id,name,connector,speeds,slot,sku,...(spec?{picModel:spec.model}:{}),position:socketPosition(item.model,i,k,count,sku)};
   }
   if(f.cells){
    // Legacy names stay stable. A different adapter cannot silently
    // inherit a link attached to another board in this bay.
    const custom=!!cards[sku].ports;
    const name=custom?'Slot '+slot+' · '+sku+' · P'+(k+1):slot+'/1/c'+(k+1)+'/1';
    const id=custom?'slot-'+slot+'-'+sku+'-'+k:name;
    return {id,group:id,name,connector,speeds,slot,sku,position:socketPosition(item.model,i,k,count,sku)};
   }
   const prefix=speed===10000&&f.family==='PIC'?'GigabitEthernet':speed===10000?'10GE':speed/1000+'GE';
   const name=sku==='X4-03050LLE'?'Slot '+slot+' · Port '+k:cards[sku].ports||cards[sku].face?'Slot '+slot+' · P'+(k+1)+' (จำลอง)':prefix+(f.family==='PIC'?'0/'+slot:slot+'/0')+'/'+k;
   return {id:'slot-'+slot+'-'+sku+'-'+k,group:'slot-'+slot+'-'+k,name,connector,speeds,slot,sku,position:socketPosition(item.model,i,k,count)};
  });
 });
}
