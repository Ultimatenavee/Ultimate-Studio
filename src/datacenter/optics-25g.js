// Cisco 25GBASE SFP28 Modules Data Sheet, Tables 2-4. Only the 25G
// operating point, OM4 and G.652 SMF are represented here. Pairing a
// reference optical path does not imply SKU support in either chassis.
export const source25='https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736950.html';
export const profiles25=[
 // ID, SKU, fiber, reach, min Tx, max Tx, min Rx, max Rx (average dBm), nominal nm
 ['sr','SFP-25G-SR-S','MMF',100,-8.4,2.4,-10.3,2.4,850],
 ['lr','SFP-10/25G-LR-S','SMF',10000,-7,2,-13.3,2,1310],
 ['lri','SFP-10/25G-LR-I','SMF',10000,-5.5,2,-14.8,2,1310],
 ['er','SFP-25G-ER-I','SMF',40000,-3,6,-21,-4,1310]
].map(([key,sku,media,reachM,txMin,txMax,rxMin,rxMax,nm])=>({
 id:'c25-'+key,sku,form:'SFP28',speedGbps:25,strands:2,connector:'LC/PC',media,reachM,
 txMin,txMax,rxMin,rxMax,nm,source:source25
}));
const round=x=>Math.round(x*1000)/1000;
// Test both extremes of the transmitter range. Don't infer dB from cable length.
export function opticalBudget(tx,rx,loss){
 const weak=round(tx.txMin-loss-rx.rxMin),strong=round(rx.rxMax-(tx.txMax-loss));
 return {weak,strong};
}
export function check25(left,right,o){
 if(o.fec!=='rs')return 'ผัง 25G นี้ต้องเลือก RS-FEC ทั้งสองฝั่ง · ตรวจการรองรับบนเครื่องจริง';
 if(left.id==='c25-er'&&o.distance>30000)return 'ER เกิน 30 กม. ต้องออกแบบลิงก์เฉพาะก่อน · ยังไม่จำลองในโหมดทั่วไป';
 if(o.lossAB===undefined&&o.lossBA===undefined){
  if(left.txMax>right.rxMax||right.txMax>left.rxMax)return 'เสี่ยงกำลังรับสูงเกิน · ระบุค่าการสูญเสียรวมทั้งสองทิศทาง';
  return '';
 }
 for(const [dir,tx,rx,loss] of [['A → B',left,right,o.lossAB],['B → A',right,left,o.lossBA]]){
  if(!Number.isFinite(loss)||loss<0)return dir+' · ระบุการสูญเสียรวมเป็น dB ตั้งแต่ 0 ขึ้นไป';
  if(loss!==round(loss))return dir+' · ระบุค่า dB ทศนิยมไม่เกิน 3 ตำแหน่ง';
  const {weak,strong}=opticalBudget(tx,rx,loss);
  if(weak<0)return dir+' · กำลังรับต่ำกว่าขั้นต่ำ '+(-weak)+' dB ที่ Tx ต่ำสุด';
  if(strong<0)return dir+' · กำลังรับเกินขีดจำกัด '+(-strong)+' dB ที่ Tx สูงสุด';
 }
 return '';
}
export function marginText(left,right,o){
 if(!Number.isFinite(o?.lossAB)||!Number.isFinite(o?.lossBA))return 'ยังไม่ได้ตรวจการสูญเสียแสง';
 return [['A → B',left,right,o.lossAB],['B → A',right,left,o.lossBA]].map(([dir,tx,rx,loss])=>{
  const {weak,strong}=opticalBudget(tx,rx,loss);
  return dir+' · เผื่อสัญญาณอ่อน '+weak+' dB · เผื่อกำลังเกิน '+strong+' dB';
 }).join(' / ');
}
