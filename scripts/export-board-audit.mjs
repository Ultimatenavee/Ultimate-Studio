import fs from 'node:fs';
import assert from 'node:assert/strict';
import {X4,cards,cardInterfaces,frames} from '../src/datacenter/pe-boards.js';
import {m14,m8,picRows,picIssue,picNote} from '../src/datacenter/m-series.js';
// A generated review aid. Never used as input for vendor matching.
const out='artifacts/studio/';
fs.mkdirSync(out,{recursive:true});
function csv(file,rows){
 const quote=v=>'"'+String(v??'').replaceAll('"','""')+'"';
 fs.writeFileSync(out+file,'\uFEFF'+rows.map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n');
}
const x4=[['Chassis','Model','BOM','Type','Slots','SFU','SFU BOM','Software','Match','Reason','Planning ports','Profile','Pair source','Port source','Planning limits']];
for(const r of X4.records)for(const f of X4.fabrics)for(const version of X4.versions){
 const reason=X4.issue({sfu:f.bom,version},r.key),card=cards[r.key];
 x4.push([X4.part,r.model,r.part,r.type,r.slots,f.sku,f.bom,version,reason?'Blocked':'Matched',reason,card.count||0,card.label,card.url,card.source||'',card.note||'']);
}
assert.equal(x4.length,13105);
assert.equal(X4.records.filter(r=>cards[r.key].count).length,80);
csv('x4-compatibility.csv',x4);
const pending=[['Chassis','Model','BOM','Type','Slots','Matching SFU and software combinations','Evidence needed','Pair source']];
for(const row of X4.records){
 const card=cards[row.key];
 if(card.count||row.type==='MPU'||row.part==='03050LDT')continue;
 const matches=x4.filter(r=>r[2]===row.part&&r[8]==='Matched');
 const need=row.type==='Mother Flexible Board'
  ?'ขอคู่มือที่ระบุ BOM การ์ดลูกที่ใช้ร่วมได้ ตำแหน่งย่อย และข้อจำกัดสล็อตและเวอร์ชัน'
  :'ขอคู่มือที่ตรง BOM ระบุว่ามีพอร์ตบริการหรือไม่ ถ้ามีให้ตรวจจำนวน ชนิด ลำดับพอร์ต และโหมดที่เปิดได้';
 pending.push([X4.part,row.model,row.part,row.type,row.slots,matches.length,need,card.url]);
}
assert.equal(pending.length,19);
csv('x4-pending.csv',pending);
const dcj={model:X4.model,boards:['X4-03050DCJ','','','','',''],x4:{sfu:'03050BBK',version:'V800R021C00SPC100'}};
const dcjPorts=cardInterfaces(dcj);
assert.equal(dcjPorts.length,36);
assert(dcjPorts.every(p=>p.connector==='QSFP-DD'&&p.speeds.join(',')==='100000'));
assert.throws(()=>cardInterfaces({...dcj,x4:X4.reference}));
assert.equal(cards['X4-03059078'].limit,800000);
assert.equal(cards['X4-03050LLC'].ports[35].connector,'SFP+');
assert.equal(cards['X4-03050LLC'].ports[36].connector,'QSFP28');
assert.equal(cards['X4-03050LDT'].count,0);
const pics=[['Chassis DC','Model','BOM','Slot','Match','Reason','Profile','Planning ports','PIC version and slots','Reference']];
for(const model of [m8,m14])for(const [sku,part] of picRows)for(let i=0;i<frames[model].count;i++){
 const reason=picIssue(model,sku,i);
 pics.push([model,sku,part,i+1,reason?'Blocked':'Matched',reason,cards[sku].label,reason?0:cards[sku].count,reason?'':picNote(model,sku),cards[sku].url]);
}
assert.equal(pics.length,397);
csv('m-series-dc.csv',pics);
const x={model:X4.model,boards:['X4-03050LLE','','','','',''],x4:{sfu:'03059130',version:'V800R022C10SPC500'}};
const list=cardInterfaces(x);
assert.equal(list.length,46);
assert.deepEqual(list[35].speeds,[10000,25000]);
assert.deepEqual(list[36].speeds,[100000]);
assert.throws(()=>cardInterfaces({...x,x4:X4.reference}),/V800R022C10SPC500/);
console.log('PASS X4 and M-series export, 03050LLE slot, version and port modes');
