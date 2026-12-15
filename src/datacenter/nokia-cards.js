// Catalog connector counts and rates from the physical data sheets.
// Positions are normalized planning coordinates, not Nokia CLI port IDs.
// No license, breakout, IA, optical power or coherent line mode is implied.
const ixr='https://www.nokia.com/asset/i/201561/#page=6';
const r6='https://www.nokia.com/asset/i/206658/#page=5';
const xma='https://onestore.nokia.com/asset/f/205422/#page=6';
const matrix='https://documentation.nokia.com/sr/25-7/7x50-shared/srsim-installation-setup/appendices.html';
const portBank=(count,connector,speeds,x0,x1,rows=1)=>({count,connector,speeds,x0,x1,rows});
const qsfp=(count,x0=.08,x1=.92,rows=1)=>portBank(count,'QSFP28',[100000],x0,x1,rows);
function adapter(label,url,banks,note='',limit){
 const ports=banks.flatMap(({count,connector,speeds,x0,x1,rows})=>{
  const columns=Math.ceil(count/rows);
  return Array.from({length:count},(_,i)=>({
   connector,speeds,
   u:x0+(Math.floor(i/rows)+.5)*(x1-x0)/columns,
   v:.52+((i%rows+.5)/rows-.5)*.76,
   span:(x1-x0)/columns,rows
  }));
 });
 return {label,url,nokia:true,ports,count:ports.length,note,limit};
}
export const nokiaCards={
 'nokia-7250-ixr-6':{
  IMM48Q2:adapter('48 × 1/10G SFP+ + 2 × 40/100G QSFP28',ixr,[
   portBank(48,'SFP+',[1000,10000],.072,.788,2),
   portBank(2,'QSFP28',[40000,100000],.8,.94)
  ])
 },
 'nokia-7250-ixr-r6d':{
  MDA400Q:adapter('1 × 400G QSFP-DD + 1 × 100G QSFP28',r6,[
   portBank(1,'QSFP-DD',[400000],.12,.49),qsfp(1,.5,.87)
  ]),
  MDA2DCO:adapter('2 × CFP2-DCO · 100/400G',r6,[
   portBank(2,'CFP2-DCO',[100000,400000],.11,.89)
  ],'ต้องตรวจโหมด coherent และแผนคลื่นก่อนต่อสาย'),
  MDA2Q16S:adapter('2 × 100G QSFP28 + 16 × 1/10G SFP+',r6,[
   qsfp(2,.075,.208,2),portBank(16,'SFP+',[1000,10000],.219,.927,2)
  ]),
  MDA10F:adapter('10 × 10/25/50G SFP56',r6,[portBank(10,'SFP56',[10000,25000,50000],.08,.92)]),
  MDA18S:adapter('15 × 10/25G SFP28 + 3 × 10G SFP+',r6,[
   portBank(15,'SFP28',[10000,25000],.083,.748,2),
   portBank(3,'SFP+',[10000],.755,.92,2)
  ],'ตำแหน่งกลุ่ม 15 + 3 เป็นภาพจำลอง'),
  MDA20S:adapter('20 × 1/10G SFP+',r6,[portBank(20,'SFP+',[1000,10000],.08,.92,2)]),
  MDA32C:adapter('32 × cSFP · FE/GE',r6,[portBank(32,'cSFP',[100,1000],.08,.92,2)],
   'ผังแสดงช่อง cSFP ไม่จำลองการแยกสองวงจร')
 },
 'nokia-7750-sr-7s':{
  XMA36A:adapter('XMA-s 2.4T · 36 × 100G QSFP28',xma,[qsfp(36,.072,.928,2)],
   'ชุดจำลอง 24 × 100G · 36 ช่องต้องใช้ IA',2400000),
  XMA36B:adapter('XMA-s 3.6T · 36 × 100G QSFP28',xma,[qsfp(36,.072,.928,2)],
   'ตรวจ XCM และสิทธิ์เปิด 36 พอร์ต',3600000),
  XMA36D:adapter('XMA-s 4.8T · 36 × QSFP-DD',xma,[portBank(36,'QSFP-DD',[400000],.072,.928,2)],
   'ชุดจำลองสูงสุด 12 × 400G · ไม่ใช้ IA หรือ breakout',4800000)
 }
};
export const nokiaRefs={ixr,r6,xma,matrix};
export function adapterSize(port,width,height){
 const large=port.connector==='CFP2-DCO',wide=port.connector.startsWith('QSFP');
 return {w:Math.min(width*port.span*.905,large?42:wide?18:13.6),
  h:Math.min(height*.69/port.rows,large?15:wide?11:9.8)};
}
export function nokiaNotice(id,boards){
 const opts=nokiaCards[id];
 if(!opts)return '';
 const notes=[...new Set(boards.map(s=>opts[s]?.note).filter(Boolean))];
 if(id.endsWith('r6d'))notes.push('ตรวจ CPIOM และงบต่อช่อง 300/500 Gb/s ตามชุดจริง');
 if(id.endsWith('7s'))notes.push('ใช้ XCM-7s · ตรวจ SFM และใบอนุญาตก่อนติดตั้ง');
 notes.push('หมายเลข P เป็นลำดับจุดต่อในแบบจำลอง');
 return notes.join(' · ');
}
