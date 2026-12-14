// Planning profiles for the DC M-series, X4 AC/HVDC and X8A DC chassis in devices.json.
// The chassis determines the slot family. The planned card, never the RP, supplies service ports.
const finder='https://info.support.huawei.com/info-finder/vue/en/enterprise/openSearch?keyword=';
const manual='https://actfornet.com/ueditor/php/upload/file/20190108/1546893559640541.pdf';
const layout='https://portal.dataprev.gov.br/sites/default/files/consultas_publicas/ata_consulta_publica_roteadores_concentracao_mpls.pdf';
const pic=['CR5D00LAXF91','CR5D00E4XM25','CR5D0E5XMF94','CR5D0E5XMF94-40','CR5D0E5XMF94-50'];
export const cards={
 CR8DIPU480C1:{label:'IPU-480 · Integrated processing',url:finder+'CR8DIPU480C1'},
 CR8D0MPUA1C0:{label:'MPUA1 · Main processing',url:finder+'03059123'},
 CR5D0SRUA870:{label:'SRU A8 · Switch & route',url:manual+'#page=224'},
 CR5D00LAXF91:{label:'10 × 1/10G · SFP+',count:10,connector:'SFP+',speeds:[1000,10000],url:finder+'CR5D00LAXF91'},
 CR5D00E4XM25:{label:'4 × 10/25G · SFP28',count:4,connector:'SFP28',speeds:[10000,25000],url:finder+'03033BLK'},
 CR5D0E5XMF94:{label:'1 × 100G · QSFP28',count:1,connector:'QSFP28',speeds:[100000],url:finder+'03033GDR'},
 'CR5D0E5XMF94-40':{label:'1 × 40G · QSFP+ · Port 0',count:1,connector:'QSFP+',speeds:[40000],url:finder+'03033GDR'},
 'CR5D0E5XMF94-50':{label:'2 × 50G · QSFP28',count:2,connector:'QSFP28',speeds:[50000],url:finder+'03033GDR'},
 CR8D00EENBC1:{label:'20 × 100G · QSFP28',count:20,connector:'QSFP28',speeds:[100000],url:finder+'CR8D00EENBC1'},
 CR5D00LEXF76:{label:'20 × 10G · SFP+',count:20,connector:'SFP+',speeds:[10000],url:manual+'#page=60'},
 CR5D0E2NC75:{label:'2 × 100G · CFP',count:2,connector:'CFP',speeds:[100000],url:manual+'#page=60'}
};
const chassis=(count,control,processor,family,options,source)=>({count,control,processor,family,options,source});
export const frames={
 'huawei-ne8000-m8':chassis(8,'IPU','CR8DIPU480C1','PIC',pic,layout+'#page=13'),
 'huawei-ne8000-m14':chassis(14,'IPU','CR8DIPU480C1','PIC',pic,layout+'#page=14'),
 'huawei-ne8000-x4':chassis(4,'MPU','CR8D0MPUA1C0','LPU',['CR8D00EENBC1'],'https://support.huawei.com/enterprise/en/doc/EDOC1100382343/87d25189/chassis'),
 'huawei-ne40e-x8a':chassis(8,'SRU','CR5D0SRUA870','LPU',['CR5D00LEXF76','CR5D0E2NC75'],manual+'#page=59')
};
export function checkBoards(model,boards){
 if(boards==null)return;
 const f=frames[model];
 if(!f||!Array.isArray(boards)||boards.length!==f.count+2)throw Error('จำนวนสล็อตไม่ตรงรุ่น');
 boards.forEach((sku,i)=>{
  if(sku!==''&&!(i<f.count?f.options:[f.processor]).includes(sku))throw Error('การ์ดไม่ตรงประเภทสล็อต '+(i+1));
 });
}
export function slotPosition(model,index){
 const f=frames[model],rp=index>=f.count;
 // Normalised visual footprints, measured on the front-facing catalog art.
 if(f.family==='PIC'){
  const m8=f.count===8,y=m8?[.91,.755,.254,.09]:[.946,.849,.751,.337,.241,.145,.05];
  if(rp)return {x:m8?.45:.65,y:index===f.count?.584:.418,w:m8?.8:.44,h:.146};
  return {x:index%2?.65:.25,y:y[Math.floor(index/2)],w:.397,h:m8?.15:.088};
 }
 if(f.control==='SRU'){
  return {x:[.071,.15,.229,.307,.657,.736,.816,.895,.38,.58][index],y:.554,w:.074,h:.436,vertical:true};
 }
 if(rp)return {x:index===4?.277:.723,y:.353,w:.433,h:.119};
 return {x:index%2?.723:.277,y:index>1?.504:.757,w:.433,h:index>1?.147:.235};
}
export function socketPosition(model,index,k,count){
 const slot=slotPosition(model,index);
 const rows=count>10?2:1,cols=Math.ceil(count/rows);
 const along=((Math.floor(k/rows)+.5)/cols-.5)*.83;
 const across=rows===1?0:(k%2-.5)*.47;
 return {x:slot.x+slot.w*(slot.vertical?across:along),y:slot.y+slot.h*(slot.vertical?along:across)};
}
export function cardInterfaces(item){
 checkBoards(item.model,item.boards);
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
