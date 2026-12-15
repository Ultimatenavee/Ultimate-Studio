import './export-board-audit.mjs';
import './verify-adapters.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import models from '../src/datacenter/devices.json' with {type:'json'};
const read=p=>JSON.parse(fs.readFileSync('artifacts/studio/'+p+'.json','utf8'));
const before=read('before/metrics'),after=read('after/metrics'),first=read('metrics-first');
const control=read('control/metrics');
assert.equal(after.length,12);assert.equal(control.length,12);
let count=0;
function photo(path,label){
 assert(fs.existsSync('artifacts/'+path),path);
 return '<figure><a href="'+path+'" target="_blank"><img loading="lazy" src="'+path+'" alt="'+label+'"></a><figcaption>'+label+'</figcaption></figure>';
}
function pair(name,path,group='studio'){
 count++;
 return '<section><h3>'+name+'</h3><div>'+photo(group+'/before/'+path,'ก่อนปรับ')+photo(group+'/after/'+path,'หลังปรับ')+'</div></section>';
}
const cases=[
 ['Cisco 3925 · SPE 100','3925-rear'],['Cisco 3945 · SPE 150','3945-rear'],
 ['ระยะเก็บสายภายในตู้ · มุมเฉียง','cabinet-angle'],
 ['ระยะเก็บสายภายในตู้ · หน้าตรง','cabinet'],
 ['รางแนวนอนและแนวตั้ง · 24 เส้น','dense'],
 ['NetEngine 8000 F1A · หน้าตรง','f1a'],
 ['NetEngine 8000 F1A · มุมเฉียง','angle'],
 ['ตรวจสายและโมดูล','wiring'],['ตัวเลือกการ์ดของอุปกรณ์ในตู้','modules'],
 ['X4 · การ์ดที่ติดตั้ง','x4/installed'],['X4 · เงื่อนไขที่ไม่ผ่าน','x4/blocked'],
 ['ไฮไลต์เมื่อชี้สาย','x4/glow'],
 ['X4 · LPU เต็มแถว','x4-profile'],['Nokia · IMM สองชนิด','nokia'],['DWDM · M12','dwdm']
];
const extra=[['X4 · 36 + 46 + 72 + 40 จุดต่อ','x4/mixed'],['ค้นหา 03050DCJ · PC','x4-table-1440'],['ค้นหา 03050DCJ · Mobile','x4-table-393'],['ค้นหา 03050DCJ · iPad','x4-table-820'],['M14 · การ์ดผสม 60 พอร์ต','pic-mixed'],['M14 · ติดตั้งในตู้','m14-rack'],['ชี้ LAN-1 เพื่อดูป้ายสองปลาย','hover'],['X4 · 03050BDK','x4new'],['IXR-6 · IMM36 และ IMM48Q2','ixr-rack'],['IXR-R6d · แผน 6 สล็อต','r6d'],['IXR-R6d · 73 จุดต่อ','r6d-rack'],['DWDM · M24','m24'],['M24 · สามการ์ด','m24-rack'],['M12 · AUX','m12-rack'],['จอสัมผัส · M24','mobile-iu'],['จอสัมผัส · R6d','mobile-r6d'],['ตัวอย่างคำเตือน Optical Module','optics']];
for(const width of [1440,393,820]){
 extra.push(['Cisco 3925 และ 3945 · รางอัตโนมัติ · '+width+' px','isr-rack-'+width],['25G · ตรวจการสูญเสียแสง · '+width+' px','budget-'+width]);
}
for(const size of ['pc','mobile','ipad'])for(const scene of ['dc','library','viewer']){
 extra.push(['FPS · '+size+' / '+scene,size+'-fps-'+scene]);
}
const table=after.map((r,i)=>{
 const old=before[i];assert.equal(control[i].id,r.id);assert.deepEqual(control[i].pose,old.pose);assert.equal(control[i].errors.length,0);assert.equal(control[i].overflow,0);assert.equal(first[i].errors.length,0);assert.equal(first[i].overflow,0);assert.deepEqual(first[i].pose,r.pose);assert.equal(r.id,old.id);assert.equal(first[i].id,r.id);
 assert.deepEqual(r.pose,old.pose);assert.equal(r.errors.length,0);assert.equal(r.overflow,0);
 return '<tr><td>'+r.id+'</td>'+[old.fps,control[i].fps,first[i].fps,r.fps,r.p95].map(x=>'<td>'+x.toFixed(1)+'</td>').join('')+'<td>'+old.calls+' → '+r.calls+'</td><td>'+r.triangles.toLocaleString('en-US')+'</td></tr>';
}).join('');
const featured=pair('X4 · ภาพอ้างอิงใน Library','x4-catalog.png')+cases.map(([name,key])=>pair(name,key+'.jpg')).join('')+
 [21,1,3,4].map(i=>{
  count++;
  const path=i+(i===21?'-front':'-rear')+'-flat.png';
  return '<section><h3>'+models[i].name+'</h3><div>'+photo('equipment/previous/'+path,'ก่อนแก้ล่าสุด · 3c7aef5')+photo('equipment/after/'+path,'หลังแก้ล่าสุด')+'</div></section>';
 }).join('');
const rooms=after.map(r=>pair(r.id+' · '+r.width+' × '+r.height,r.id+'.jpg')).join('');
const devices=models.map((m,i)=>'<article data-name="'+m.name.toLowerCase()+'"><h2>'+m.name+'</h2>'+(/^cisco-39[24]5$/.test(m.id)?'<p>รุ่นเพิ่มใหม่ในตู้</p><div class="more">'+['front','rear'].map(s=>photo('equipment/after/'+i+'-'+s+'-flat.png',s==='front'?'ด้านหน้า':'ด้านหลัง')).join('')+'</div>':['front','rear'].map(s=>pair(s==='front'?'ด้านหน้า':'ด้านหลัง',i+'-'+s+'-flat.png','equipment')).join(''))+'</article>').join('');
const benchmark=read('pc-2126');
assert.equal(benchmark.length,4);
const fpsPair=v=>benchmark.filter(r=>r.version===v).map(r=>r.fps.toFixed(1)).join(' และ ');
const html=`<!DOCTYPE html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ultimate Studio · ภาพและผลทดสอบ</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#e9eff4;color:#112b40;font:16px/1.6 system-ui,sans-serif}header{background:#102c40;color:#eefaff;padding:38px 5vw}h1{font-size:clamp(25px,4vw,46px);margin:8px 0}p{max-width:84ch}small{letter-spacing:2px;color:#8ce3d5}nav{position:sticky;top:0;z-index:1;display:flex;gap:20px;padding:12px 5vw;background:#fff;overflow:auto;white-space:nowrap}a{color:#086575;text-decoration:none;font-weight:650}main{width:92%;max-width:1500px;margin:auto;padding-bottom:5rem}h2,h3{scroll-margin-top:70px}h2{margin:38px 0 10px}section{background:#fff;padding:14px;border-radius:12px;margin:14px 0}h3{margin:0 0 12px}section>div,.more{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}figure{margin:0;background:#172e40;border-radius:6px;overflow:hidden;color:white;display:flex;flex-direction:column;justify-content:center}figcaption{padding:7px 14px;font-size:14px}img{display:block;width:100%;max-height:72vh;object-fit:contain}table{border-collapse:collapse;white-space:nowrap;width:100%;background:white;font-variant-numeric:tabular-nums}td,th{padding:8px 12px;text-align:right;border-bottom:1px solid #dce5ec}td:first-child,th:first-child{text-align:left}th{background:#155166;color:white}input{border:1px solid #b5ccd6;padding:12px 17px;font:inherit;border-radius:8px;width:min(100%,520px)}@media(max-width:720px){section>div,.more{grid-template-columns:1fr}nav{font-size:14px}section{padding:8px}}
</style>
<header><small>ULTIMATE TOPOLOGY STUDIO · 0a51c88 → LOCAL</small><h1>ตรวจภาพและการเดินสาย</h1>
<p>${count} คู่ภาพจาก Edge · 54 รุ่น · 1,559 จุดต่อ · 12 ฉากทดสอบ</p>
<p>คลิกภาพเพื่อดูขนาดจริง ภาพ Cisco 3925 และ 3945 รุ่นไม่มี E เทียบกับ 55efe1d ภาพระยะเก็บสายในตู้สองคู่และภาพ Cisco รุ่นอื่นกับ M14 ในงานหลักเทียบกับ 3c7aef5 ภาพคู่ X4 ใน Library และ LPU เต็มแถว รวมถึงฟอร์ม Nokia และ DWDM เทียบกับ ec52868 ส่วนคู่ที่เหลือเทียบกับ 0a51c88 มุมกล้องในห้องทั้ง 12 คู่ตรงกัน ตำแหน่งใบไม้ แสงเคลื่อนไหว และข้อความชั่วคราวอาจต่างกัน</p></header>
<nav><a href="#changes">จุดที่แก้</a><a href="#speed">ผลวัด</a><a href="#rooms">สองห้อง สองยุค</a><a href="#models">อุปกรณ์ 54 รุ่น</a><a href="studio/socket-audit.csv">ตรวจพอร์ต CSV</a><a href="studio/x4-compatibility.csv">X4 · 13,104 คู่</a><a href="studio/x4-pending.csv">รอหลักฐาน X4 · 18 BOM</a><a href="studio/m-series-dc.csv">M8 และ M14 · 396 คู่</a><a href="studio/nokia-adapters.csv">Nokia · 14 แบบ</a></nav>
<main><p>ตาราง CSV สร้างจากกฎในแอปสำหรับตรวจทาน ผลจับคู่เป็นรายสล็อต การเปิดพอร์ตยังขึ้นกับชุดการ์ด ซอฟต์แวร์ และสิทธิ์ใช้งานจริง</p><h2 id="changes">งานหลัก</h2>${featured}
<h2>ภาพทดสอบฟังก์ชันใหม่</h2><div class="more">${extra.map(([n,k])=>photo('studio/after/'+k+'.jpg',n)).join('')}</div>
<h2 id="speed">ประสิทธิภาพ</h2><p>ใช้ Edge headless บนพีซี โดยจำลองการสัมผัสและขนาดจอ Mobile กับ iPad ไม่ได้วัดบนอุปกรณ์ iOS จริง วัดกล้องนิ่งเมื่อโหลดฉากแล้ว เรียก renderReady ตาม requestAnimationFrame วัด 60 ช่วงหลังอุ่นระบบ 12 เฟรมต่อฉาก ค่า FPS เป็นอัตราเรียกเฟรมของเบราว์เซอร์ มีผลจากภาระเครื่องและอัตรารีเฟรช ทั้งสองรอบหลังแก้ใช้รุ่นเดียวกัน วัดต่อเนื่องหลังจบชุดทดสอบรวม ภาพและค่า P95 มาจากรอบที่สอง จากนั้นวัดทวนด้วยตัวเรนเดอร์ 0a51c88 และไฟล์ประกอบอื่นจากเว็บปัจจุบัน</p>
<div style="overflow:auto"><table><thead><tr><th>ฉาก</th><th>ก่อน FPS</th><th>ทวนฐาน FPS</th><th>หลัง 1 FPS</th><th>หลัง 2 FPS</th><th>P95 รอบ 2 ms</th><th>Draw calls</th><th>Triangles</th></tr></thead><tbody>${table}</tbody></table></div>
<p>ทวน Datacenter ปี 2126 บน PC แยกโดยใช้เงื่อนไขแคชเดียวกัน อุ่นระบบ 60 เฟรมแล้ววัด 240 เฟรม รุ่นใหม่ → ฐาน → ฐาน → รุ่นใหม่ ได้รุ่นใหม่ ${fpsPair("current")} FPS และฐาน ${fpsPair("baseline")} FPS · <a href="studio/pc-2126.json">ผลวัดและ P95</a></p>
<p>ข้อมูลดิบ <a href="studio/before/metrics.json">ก่อน</a> · <a href="studio/control/metrics.json">ทวนฐาน</a> · <a href="studio/metrics-first.json">หลัง รอบแรก</a> · <a href="studio/after/metrics.json">หลัง รอบสอง</a></p>
<h2 id="rooms">Datacenter และ Device Library</h2>${rooms}
<h2 id="models">อุปกรณ์และอุปกรณ์เสริม</h2><p>ภาพตัวถัง พอร์ต และวัสดุเป็นภาพจำลอง กฎทางเทคนิคแยกจากภาพ การตรวจจุดต่อเทียบกับข้อมูลพอร์ตที่มีในแอป ไม่ใช่การรับรองตำแหน่งจริงจากผู้ผลิต</p>
<input type="search" placeholder="ค้นหารุ่น เช่น 340 หรือ F1A" oninput="for(const a of document.querySelectorAll('article'))a.hidden=!a.dataset.name.includes(this.value.trim().toLowerCase())">
${devices}</main></html>`;
fs.writeFileSync('artifacts/compare.html',html);
console.log(count,'pairs');
