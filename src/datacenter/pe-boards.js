// Planning profiles for the DC M-series, X4 AC/HVDC and X8A DC chassis in devices.json.
// The chassis determines the slot family. The planned card, never the RP, supplies service ports.
import '../../web/x4-hardware.js';
export const X4=globalThis.UTS_X4;
const manual='https://actfornet.com/ueditor/php/upload/file/20190108/1546893559640541.pdf';
const mGuide='https://data.nag.wiki/Huawei/Datasheet/NE8000/M8_M14_Boards.pdf#page=';
const layout='https://portal.dataprev.gov.br/sites/default/files/consultas_publicas/ata_consulta_publica_roteadores_concentracao_mpls.pdf';
const pic=['CR5D00LAXF91','CR5D00E4XM25','CR5D0E5XMF94','CR5D0E5XMF94-40','CR5D0E5XMF94-50'];
export const cards={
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
export function checkBoards(model,boards,readLegacy=false,x4){
 if(model===X4.model)X4.validate(boards,x4===undefined?X4.reference:x4);
 else if(x4!==undefined)throw Error('กำหนดชุด SFU นี้ได้เฉพาะ X4 '+X4.part);
 if(boards==null)return;
 const f=frames[model];
 if(!f||!Array.isArray(boards)||boards.length!==f.count+2)throw Error('จำนวนสล็อตไม่ตรงรุ่น');
 boards.forEach((sku,i)=>{
  if(readLegacy&&i>=f.count&&legacyBoard(model,sku))return;
  if(sku!==''&&!(i<f.count?f.options:f.processors).includes(sku))throw Error('การ์ดไม่ตรงประเภทสล็อต '+(i+1));
 });
}
// Face locations measured against the supplied catalog artwork. Coordinates are
// shared by actual cage meshes, labels, cable ends, hit targets and Bayface.
export function slotPosition(model,index){
 const f=frames[model],rp=index>=f.count;
 if(f.family==='PIC'){
  const m8=f.count===8,y=m8?[.908,.745,.255,.09]:[.943,.852,.759,.337,.242,.146,.052];
  if(rp)return {x:m8?.449:.483,y:m8?(index===8?.584:.418):(index===14?.636:.468),w:m8?.8:.728,h:m8?.163:.164};
  return {x:index%2?.648:.249,y:y[Math.floor(index/2)],w:.398,h:m8?.161:.092};
 }
 if(f.control==='SRU'){
  return {x:[.071,.15,.229,.307,.657,.736,.816,.895,.38,.58][index],y:.554,w:.078,h:.436,vertical:true};
 }
 if(rp)return {x:index===4?.277:.723,y:.354,w:.442,h:.111};
 return {x:index%2?.723:.277,y:index>1?.504:.754,w:.442,h:.13};
}
export function socketPosition(model,index,k,count){
 const slot=slotPosition(model,index);
 let u,v;
 if(slot.vertical){
  u=count===2?.5:.28+(k%2)*.44;
  v=count===2?.327+.35*k:.193+Math.floor(k/2)*.068;
 }else if(frames[model].family==='PIC'){
  u=count===10?.193+.075*k:count===4?.353+.145*k:.531+.304*k;
  v=.524;
 }else{
  u=.103+.088*Math.floor(k/2);v=.36+(k%2)*.294;
 }
 return {x:slot.x+(u-.5)*slot.w,y:slot.y+(v-.5)*slot.h};
}
export const legacyBoard=(id,sku)=>id==='huawei-ne8000-m14'&&sku==='CR8DIPU480C1';
export function plateFile(sku){
 return 'assets/datacenter/pe/'+(sku?sku.split('-')[0]:'blank')+(sku==='CR5D0E5XMF94-50'?'-dual':'')+'.webp';
}
export function cardInterfaces(item){
 checkBoards(item.model,item.boards,true,item.x4);
 const f=frames[item.model];
 return item.boards.flatMap((sku,i)=>{
  if(!sku||i>=f.count)return [];
  const {count,connector,speeds}=cards[sku];
  return Array.from({length:count},(_,k)=>{
   const speed=speeds.at(-1),slot=i+1;
   const prefix=speed===10000&&f.family==='PIC'?'GigabitEthernet':speed===10000?'10GE':speed/1000+'GE';
   const name=prefix+(f.family==='PIC'?'0/'+slot:slot+'/0')+'/'+k;
   return {id:'slot-'+slot+'-'+sku+'-'+k,group:'slot-'+slot+'-'+k,name,connector,speeds,slot,sku,position:socketPosition(item.model,i,k,count)};
  });
 });
}
