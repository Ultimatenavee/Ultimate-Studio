'use strict';
// Anonymous PIC status records. The CLI types do not identify a BOM,
// a specific IPU, enabled optics, the VRP release or a FlexE group mapping.
(()=>{
 const ten='PIC-10X10G',hundred='PIC-2X100G',profile='pic-status-v1';
 const types=Object.freeze({
  [ten]:Object.freeze({code:'LAN_WAN_10x10GF_CARD',count:10,gb:10}),
  [hundred]:Object.freeze({code:'ETH_2x100GB_CARD',count:2,gb:100})
 });
 const rows={
  'huawei-ne8000-m8':{prefix:'9',physical:[ten,ten,hundred,'',ten,ten,ten,ten],virtual:[78,79],missing:'9/4'},
  'huawei-ne8000-m14':{prefix:'15',physical:[ten,ten,ten,ten,ten,ten,...Array(8).fill('')],virtual:[76,77,78,79],missing:'15/7–15/14'}
 };
 const lookup=id=>Object.hasOwn(rows,id)?rows[id]:null;
 const sample=id=>{
  const row=lookup(id);
  return row?{mPic:profile,boards:[...row.physical,'','']}:null;
 };
 const choices=id=>[...new Set(lookup(id)?.physical.filter(Boolean)||[])];
 // CLI-only diagrams use the observed types on each model. The 2x100
 // drawing is limited to inner M8 bays like the corresponding 2Q layout.
 const canPlace=(id,sku,n)=>choices(id).includes(sku)&&n>=0&&n<lookup(id).physical.length&&
  (sku!==hundred||n>=2&&n<=5);
 function validate(id,boards,tag){
  if(tag===undefined&&!boards?.some?.(s=>Object.hasOwn(types,s)))return;
  const original=sample(id)?.boards;
  if(!original||!Array.isArray(boards)||boards.length!==original.length||tag!==undefined&&tag!==profile||
     boards.some((sku,n)=>sku!==''&&(Object.hasOwn(types,sku)?!canPlace(id,sku,n):
      !/^CR[A-Z0-9-]{1,22}$/.test(sku))))
    throw Error('ตรวจตำแหน่งและประเภท PIC ของ M8 หรือ M14');
 }
 function describe(id,boards){
  const row=lookup(id);
  if(!row)return [];
  const physical=boards.flatMap((sku,n)=>{
   if(!Object.hasOwn(types,sku))return [];
   const t=types[sku];
   return [row.prefix+'/'+(n+1)+' · '+t.code+' · '+t.count+' × '+t.gb+'G'];
  });
  const ports=boards.reduce((total,sku)=>total+(types[sku]?.count||0),0);
  const other=boards.flatMap((sku,i)=>/^CR[A-Z0-9-]{1,22}$/.test(sku)?['Slot '+(i+1)+' · '+sku]:[]);
  const edited=other.length||row.physical.some((sku,i)=>boards[i]!==sku);
  return [(edited?'แบบร่าง · ':'')+physical.length+' PIC · '+ports+' พอร์ตจำลอง'+(other.length?' เฉพาะ PIC จาก CLI':''),...physical,...other,
   'ไม่พบในรายการต้นทาง · '+row.missing,
   'FLEXE_VIRTUAL_CARD · '+row.virtual.map(v=>row.prefix+'/'+v).join(', '),
   'FlexE เป็นข้อมูลเสมือนจากต้นทาง ไม่นับเป็นพอร์ตหรือช่องเสียบ',
   'ยังไม่ยืนยัน IPU, BOM, ซอฟต์แวร์, RTU และพอร์ตที่เปิดจริง'];
 }
 for(const row of Object.values(rows)){
  Object.freeze(row.physical);Object.freeze(row.virtual);Object.freeze(row);
 }
 globalThis.UTS_M_PIC=Object.freeze({types,profile,lookup,sample,choices,canPlace,validate,describe});
})();
