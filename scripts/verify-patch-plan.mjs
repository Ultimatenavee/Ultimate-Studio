import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {picIssue} from '../src/datacenter/m-series.js';
import {X4,frames,bom,cards,cardInterfaces,checkBoards,slotPosition,plateFile} from '../src/datacenter/pe-boards.js';
import {interfaces,compatible,inventory,changeBoards,validatePlan,links,trimLinks} from '../src/datacenter/patch-plan.js';
import {fromBayface,toBayface} from '../src/datacenter/rack-placement.js';
import {hasAssembly,buildHardware} from '../src/datacenter/equipment-parts.js';
import {dimensions} from '../src/datacenter/device-model.js';
const models=JSON.parse(fs.readFileSync('src/datacenter/devices.json'));
const find=id=>models.find(d=>d.id===id);
const snapshot=JSON.stringify(models);
for(const d of models){
 const ports=interfaces(d,{model:d.id});
 assert.equal(new Set(ports.map(p=>p.id)).size,ports.length,d.id);
 assert(hasAssembly(d.id),d.id);
 for(const full of [true,false]){
  const parts=buildHardware(d.id,dimensions(d),full);
  assert(parts.root.children.length>0);
  let min=Infinity,max=-Infinity;
  for(const child of parts.root.children){
   const array=child.instanceMatrix.array;
   assert(array.every(Number.isFinite),d.id);
   for(let i=14;i<array.length;i+=16){min=Math.min(array[i],min);max=Math.max(array[i],max)}
  }
  assert(min<0&&max>0,d.id+' needs hardware on both sides');
  parts.dispose();
 }
}
const speeds=new Set();
const audited=JSON.parse(fs.readFileSync('web/x4-reference.json'));
assert.deepEqual(X4.fabrics.map(f=>f.bom),audited.boms);
assert.equal(X4.records.length,104);
let attempts=0,found=0;
for(const row of X4.records){
 const record=audited.records.find(r=>r.part===row.part);
 assert.equal(record.model,row.model);assert.equal(record.type,row.type);assert.equal(record.slots,row.slots);
 for(const [index,sfu] of audited.boms.entries()){
  const pair=record.sfus[index];
  if(pair)found++;
  for(const version of X4.versions){
   const allowed=!!pair&&version>=pair[0]&&!pair.slice(1).includes(version);
   const slots=Array(6).fill('');slots[row.type==='MPU'?4:0]=row.key;
   assert.equal(!X4.planIssue(slots,{version,sfu}),allowed,[row.part,sfu,version].join(' '));
   attempts++;
  }
 }
}
assert.equal(found,854);assert.equal(attempts,13104);
console.log('PASS',attempts,'X4 checks including absent pairs and excluded versions');
function configFor(model,code){
 if(model!==X4.model)return;
 for(const {bom:sfu} of X4.fabrics)for(const version of X4.versions){
  const config={sfu,version};
  if(!X4.issue(config,code)&&!X4.issue(config,X4.mpu))return config;
 }
 throw Error('missing compatible SFU '+code);
}
for(const [model,f] of Object.entries(frames)){
 for(const sku of f.processors){
  const boards=Array(f.count).fill('').concat([sku,sku]);
  const x4=configFor(model,sku);assert.equal(cardInterfaces({model,boards,x4}).length,0);
  assert(fs.existsSync('web/'+plateFile(sku)));
  assert.throws(()=>checkBoards(model,[sku,...boards.slice(1)],false,x4));
 }
 for(const sku of [...f.processors,...f.options]){
  assert((bom[sku]||bom[sku.split('-')[0]]||cards[sku].nokia)&&cards[sku].url.startsWith('https://'));
 }
 for(const sku of f.options){
  const boards=Array.from({length:f.count},(_,i)=>picIssue(model,sku,i)?'':sku).concat(f.control?[f.processor,f.processor]:[]);
  const x4=configFor(model,sku);const list=cardInterfaces({model,boards,x4});assert.equal(list.length,(cards[sku].count||0)*boards.filter(s=>s===sku).length);
  list.forEach(l=>l.speeds.forEach(s=>speeds.add(s)));
  assert.equal(new Set(list.map(p=>p.id)).size,list.length);
  assert(fs.existsSync('web/'+plateFile(sku))&&(!f.processor||fs.existsSync('web/'+plateFile(f.processor))));
  for(const p of list){
   const slot=slotPosition(model,p.slot-1);
   assert(Math.abs(p.position.x-slot.x)<slot.w/2&&Math.abs(p.position.y-slot.y)<slot.h/2,p.id);
  }
  assert.equal(new Set(list.map(p=>JSON.stringify(p.position))).size,list.length);
  const geometry=buildHardware(model,dimensions(find(model)),false,boards,null,x4);
  assert(geometry.root.children.every(m=>m.instanceMatrix.array.every(Number.isFinite)));geometry.dispose();
  boards[0]=f.processor;assert.throws(()=>checkBoards(model,boards,false,x4));
  boards[0]='';boards[f.count]=sku;assert.throws(()=>checkBoards(model,boards,false,x4));
 }
}
for(const rate of [1000,10000,25000,40000,50000,100000])assert(speeds.has(rate));
assert.throws(()=>checkBoards('huawei-ne8000-f1a',[]));
// IPU-480 was erroneously offered for M14. Preserve old plans without
// letting that card move to the spare slot or return after replacement.
const m14='huawei-ne8000-m14',device14={model:m14,id:'M14',boards:Array(14).fill('').concat(['CR8DIPU480C1',''])};
const legacy=device14.boards.slice(),testRacks=[{items:[device14]}];
assert.throws(()=>checkBoards(m14,legacy));
assert.throws(()=>checkBoards(m14,Array(14).fill('').concat(['CR8DIPU1T2C1',''])));
assert.throws(()=>checkBoards('huawei-ne8000-m8',Array(8).fill('').concat(['CR8DIPU1T2C3',''])));
assert.doesNotThrow(()=>checkBoards(m14,legacy,true));
assert.equal(cardInterfaces(device14).length,0);
const active=legacy.slice();active[0]='CR5D0E5XMF94';
changeBoards(testRacks,models,'M14',active);
assert.equal(cardInterfaces(device14).length,1);
active[15]='CR8DIPU480C1';assert.throws(()=>changeBoards(testRacks,models,'M14',active));
active[15]='';active[14]='CR8D0IPU2TC1';active[0]='CR5D0E5XMF94-50';
changeBoards(testRacks,models,'M14',active);
assert.equal(cardInterfaces(device14).length,2);
assert.throws(()=>changeBoards(testRacks,models,'M14',legacy));
const x8a=find('huawei-ne40e-x8a');
assert.equal(interfaces(x8a,{model:x8a.id}).length,109);
const pe={id:'PE01',name:'PE',model:'huawei-ne8000-m8',u:2,size:3,boards:['CR5D00LAXF91','','','','','','','','CR8DIPU480C1','']};
const edge={id:'CE01',name:'Access',model:'cisco-c1121-8pltep',u:9,size:1};
const sw={id:'SW01',name:'Switch',model:'huawei-s5731-s48t4x',u:13,size:1};
const racks=[{id:'R1',name:'R1',units:42,x:0,z:0,rotation:0,items:[pe,edge,sw]}];
const items=inventory(racks,models),device=(item,n)=>({device:item.id,port:items.get(item.id).ports[n].id});
const lead={a:device(edge,1),b:device(pe,0),id:'l1',medium:'os2',label:'OS2-01',speed:1000,color:'#ffe700',path:'left',slack:.4};
edge.patchLeads=[lead];validatePlan(racks,models);
assert.equal(compatible(items.get(pe.id).ports[0],items.get(edge.id).ports[0],'cat6a').length,0);
edge.patchLeads.push({...lead,id:'l2',label:'LAN-01',a:device(edge,0),b:device(sw,0),medium:'cat6a'});
assert.throws(()=>validatePlan(racks,models),/Combo/);
edge.patchLeads[1].a=device(edge,2);validatePlan(racks,models);
edge.patchLeads[1].label='os2-01';assert.throws(()=>validatePlan(racks,models));edge.patchLeads[1].label='LAN-01';
const env={window:{}};
for(const file of ['x4-hardware','bayface-accessories','bayface-model'])vm.runInNewContext(fs.readFileSync('web/'+file+'.js','utf8'),env);
const data=toBayface(racks,'Project',models),out=env.window.NOAH_BAYFACE_MODEL.validate(data,new Set(models.map(m=>m.id)));
const restored=fromBayface(structuredClone(out),models);validatePlan(restored,models);
assert.deepEqual(links(restored),links(racks));assert.deepEqual(restored[0].items[0].boards,pe.boards);
racks[0].items.shift();trimLinks(racks);assert.equal(links(racks).length,1);
// Independently transcribed inclusive start versions from the two
// Matched Parts tables for Huawei CR8PBKP04AC0 (02353CVY).
const x4Minima={
 '03059130':['V800R012C00SPC300','V800R012C10SPC300'],
 '03050BEA':['V800R012C10SPC300'],'03050BEA-001':['V800R021C10SPC600'],
 '03050BBK':['V800R021C00SPC100'],'03050KAT':['V800R022C10SPC500'],
 '03050KAS':['V800R022C10SPC500'],'03050KAU':['V800R022C10SPC500'],
 '03050NKL':['V800R024C00SPC500'],'03050QXK':['V800R024C10SPC500']
};
assert.deepEqual(X4.fabrics.map(r=>r.bom).sort(),Object.keys(x4Minima).sort());
assert.deepEqual(X4.versions,[...new Set(X4.versions)].sort());
let combinations=0;
for(const [sfu,[control,service=control]] of Object.entries(x4Minima)){
 for(const v of [control,service])assert(X4.versions.includes(v));
 for(const version of X4.versions)for(const [slot,sku,min] of [[4,X4.mpu,control],[0,X4.lpu,service]]){
  const config={sfu,version},boards=Array(6).fill('');boards[slot]=sku;
  const check=()=>checkBoards(X4.model,boards,false,config);
  if(version<min)assert.throws(check,new RegExp(min===control||version>=control?min:control));
  else assert.doesNotThrow(check);
  combinations++;
 }
}
const x4={model:X4.model,name:'X4',id:'x4',u:10,size:10};
const lab=[{...racks[0],items:[x4]}];
const first={sfu:'03059130',version:'V800R012C00SPC300'},late={sfu:'03050BEA-001',version:'V800R021C10SPC600'};
const rpOnly=['','','','',X4.mpu,''],full=[X4.lpu,'','','',X4.mpu,''];
changeBoards(lab,models,'x4',rpOnly,first);
assert.throws(()=>changeBoards(lab,models,'x4',full),/V800R012C10SPC300/);
assert.throws(()=>changeBoards(lab,models,'x4',null),/Interface List/);
assert.deepEqual(x4.boards,rpOnly);
for(const profile of [null,{}, {...late,sfu:'03059129'}, {...late,sfu:'CR8DSFUI4TC4'}, {...late,version:'V800R999C00SPC999'},{...late,version:'V800R021C10'}, {...late,revision:'-001'}]){
 assert.throws(()=>changeBoards(lab,models,'x4',full,profile));assert.deepEqual(x4.x4,first);
}
changeBoards(lab,models,'x4',full,late);assert.equal(inventory(lab,models).get('x4').ports.length,20);
const transfer=toBayface(lab,'X4',models),validateBay=()=>env.window.NOAH_BAYFACE_MODEL.validate(transfer,new Set(models.map(m=>m.id)));
assert.deepEqual(fromBayface(structuredClone(validateBay()),models)[0].items[0].x4,late);
transfer.items[0].x4.version='V800R021C00SPC100';
assert.throws(validateBay,/03050BEA-001/);
x4.x4=first;assert.throws(()=>validatePlan(lab,models),/V800R012C10SPC300/);
console.log('PASS X4 · '+combinations+' MPU/LPU by BOM × version checks, preset, invalid import, rollback and Bayface');
assert.equal(JSON.stringify(models),snapshot);
console.log('PASS 54 hardware models, both faces, 7 modular chassis, 7 rates, shared sockets, cable IDs, cleanup and Bayface round-trip');
