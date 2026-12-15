import assert from 'node:assert/strict';
import {panelLayout} from '../src/datacenter/pe-panels.js';
import {X4} from '../src/datacenter/pe-boards.js';
import {interfaces,changeBoards,validatePlan} from '../src/datacenter/patch-plan.js';
import {fromBayface,toBayface} from '../src/datacenter/rack-placement.js';
import {sheetData} from '../src/datacenter/rack-sheet.js';
import {wireRoutes} from '../src/datacenter/bayface-routing.js';
import models from '../src/datacenter/devices.json' with {type:'json'};
const model=models.find(m=>m.id===X4.model);
const a={id:'A',model:model.id,size:10,u:21,name:'A',...X4.snapshot({inventory:'display-device-v1'})};
assert.deepEqual(a.boards,['LPU','LPU','LPU','','MPU-MASTER','MPU-SLAVE']);
assert.equal(interfaces(model,a).length,0);
assert.throws(()=>X4.validate([...a.boards],{...a.x4,sfu:X4.reference.sfu}));
assert.throws(()=>X4.validate([],a.x4));
const rack={id:'R01',name:'R01',items:[a],units:42,x:0,z:0,rotation:0};
validatePlan([rack],models);
const bay=globalThis.NOAH_BAYFACE_MODEL.validate(toBayface([rack],'Example',models),new Set(models.map(m=>m.id)));
const stored=fromBayface(bay,models);
validatePlan(stored,models);
assert.deepEqual(stored[0].items[0].x4,a.x4);
assert.deepEqual(stored[0].items[0].boards,a.boards);
assert(sheetData([rack],rack).equipment[0].lines.join().includes('CLK 30 Master'));
const partial=structuredClone(rack),unit=partial.items[0],reduced=unit.boards.slice();
reduced[0]='';
assert.throws(()=>X4.validate(reduced,a.x4));
changeBoards([partial],models,'A',reduced);
assert.equal(unit.x4.inventory,'display-device-plan-v1');
assert.equal(interfaces(model,unit).length,0);
const draftLines=sheetData([partial],partial).equipment[0].lines.join();
assert.match(draftLines,/LPU 2, 3/);assert.doesNotMatch(draftLines,/19 รายการ|Registered/);
const restored=fromBayface(globalThis.NOAH_BAYFACE_MODEL.validate(toBayface([partial],'Draft',models),new Set(models.map(m=>m.id))),models);
assert.deepEqual(restored[0].items[0].boards,reduced);
for(const [n,sku] of [[3,'LPU'],[1,X4.lpu],[4,'MPU-SLAVE']]){
 const bad=reduced.slice();bad[n]=sku;
 assert.throws(()=>changeBoards([partial],models,'A',bad));
 assert.deepEqual(unit.boards,reduced);
}
changeBoards([partial],models,'A',a.boards);
assert.deepEqual(unit.x4,a.x4);
const sample={...a,...X4.snapshot({inventory:'display-pic-v1'})},portPlan=interfaces(model,sample);
assert.equal(portPlan.length,87);
assert.equal(new Set(portPlan.map(p=>p.id)).size,87);
assert.equal(new Set(portPlan.map(p=>JSON.stringify(p.position))).size,87);
assert.equal(portPlan.filter(p=>p.connector==='QSFP28').length,15);
assert.equal(portPlan.filter(p=>p.connector==='SFP+').length,72);
assert.deepEqual(X4.picRows(sample.boards).map(p=>[p.slot,p.pic,p.count]),[[1,0,5],[1,1,36],[2,0,36],[2,1,5],[3,0,5]]);
const picRack={...rack,items:[sample,{...structuredClone(sample),id:'C',u:1,name:'C'}]};
sample.patchLeads=[{id:'demo',label:'PIC link',speed:100000,medium:'os2',path:'left',slack:.5,color:'#334455',a:{device:'A',port:'pic-1-0-1'},b:{device:'C',port:'pic-2-1-1'}}];
validatePlan([picRack],models);
assert.throws(()=>changeBoards([picRack],models,'A',['',...sample.boards.slice(1)]),/PIC link/);
const less=sample.boards.slice();less[2]='';
changeBoards([picRack],models,'A',less);
assert.equal(interfaces(model,sample).length,82);
validatePlan([picRack],models);
assert.equal(fromBayface(toBayface([picRack],'PIC',models),models)[0].items[0].x4.inventory,'display-pic-plan-v1');
const slots=[X4.lpu,'','','',X4.mpu,X4.mpu];
changeBoards([rack],models,'A',slots,X4.reference);
const b={...structuredClone(a),id:'B',name:'B',u:1};
const second={...rack,id:'R02',name:'R02',items:[b]};
const both=[rack,second];
a.patchLeads=interfaces(model,a).map(({id},n)=>({id:'l'+n,label:'Test-'+n,a:{device:'A',port:id},b:{device:'B',port:id},path:'left',color:'#122334',speed:100000,medium:'os2',slack:.2}));
validatePlan(both,models);
const copy=structuredClone(both),snap=X4.snapshot({inventory:'display-pic-v1'});
assert.throws(()=>changeBoards(both,models,'B',snap.boards,snap.x4),/Test-0/);
assert.deepEqual(both,copy);
const boxes=new Map([['A',{rack:'R01',x:65,y:185,w:270,h:180}],['B',{rack:'R02',x:565,y:345,w:270,h:180}]]);
const routes=wireRoutes(toBayface(both,'Test',models),boxes,true);
assert.equal(new Set(routes.map(r=>r.path)).size,20);
assert(routes.every(r=>r.path.includes(' Q ')&&!/NaN|Infinity/.test(r.path)));
assert.equal(sheetData(both,second).wiring.length,20);
console.log('PASS X4 occupancy only, Bayface round-trip, atomic linked-slot protection, 20 cross-rack routes and incoming register');

// Treat the two halves as independent interfaces even when a fixed LPU is adjacent.
for(const plan of [X4.snapshot({inventory:'display-pic-v1'}),X4.snapshot({inventory:'display-device-v1'}),{boards:[X4.lpu,X4.lpu,X4.lpu,'',X4.mpu,X4.mpu],x4:{...X4.reference,version:X4.versions[7]}}]){
 const x={...structuredClone(a),...plan},y={...structuredClone(x),id:'Y',u:1};
 delete x.patchLeads;delete y.patchLeads;
 const racks=[{...rack,items:[x,y]}];
 const set=(i,j,t)=>changeBoards(racks,models,x.id,X4.changePic(x.boards,x.x4,i,j,t));
 if(plan.x4.sfu)assert.throws(()=>set(0,0,X4.ten));
 assert.throws(()=>set(3,1,X4.ten),/LPUF/);
 const parent=X4.carriers[0];
 for(const item of [x,y])changeBoards(racks,models,item.id,X4.installCarrier(item.boards,item.x4,3,parent.key));
 assert.equal(interfaces(model,x).filter(p=>p.slot===4).length,0);
 set(3,1,X4.ten);
 assert.equal(x.boards[3],'LPF-03050LCT-0-T');
 assert.equal(interfaces(model,x).filter(p=>p.slot===4&&p.speeds.join()==='10000').length,36);
 changeBoards(racks,models,'Y',X4.changePic(y.boards,y.x4,3,1,X4.ten));
 x.patchLeads=[{...sample.patchLeads[0],speed:10000,a:{device:x.id,port:'pic-4-1-36'},b:{device:'Y',port:'pic-4-1-1'}}];
 set(3,0,X4.hundred);validatePlan(racks,models);
 assert.equal(x.boards[3],'LPF-03050LCT-H-T');
 const before=structuredClone(racks);
 const swapped=x.boards.slice();swapped[3]='LPF-03050LCU-H-T';
 assert.throws(()=>changeBoards(racks,models,x.id,swapped),/PIC link/);
 assert.throws(()=>set(3,1,''),/PIC link/);assert.deepEqual(racks,before);
 const file=globalThis.NOAH_BAYFACE_MODEL.validate(toBayface(racks,'PIC',models),new Set(models.map(m=>m.id)));
 const round=fromBayface(file,models);
 validatePlan(round,models);assert.deepEqual(interfaces(model,round[0].items[0]),interfaces(model,x));
 assert.match(sheetData(racks,racks[0]).equipment.map(e=>e.lines.join()).join(),/4\/1 · LAN_WAN_36x10GF_CARD/);
 set(3,0,'');validatePlan(racks,models);
 assert.equal(x.boards[3],'LPF-03050LCT-0-T');
 assert.throws(()=>set(3,1,X4.hundred));assert.throws(()=>set(4,0,X4.ten));
}
assert(X4.issue(X4.reference,'FLEX-H-T'));
console.log('PASS independent X4 PICs, 10G only, fixed boards, legacy draft, linked sibling, Bayface, rack sheet');
// Check all three known parent orders against every audited SFU and release.
for(const c of X4.carriers){
 const base=Array(6).fill('');
 for(const f of X4.fabrics)for(const version of X4.versions){
  const config={sfu:f.bom,version};
  const reason=X4.issue(config)||X4.issue(config,c.key);
  const insert=()=>X4.installCarrier(base,config,0,c.key);
  if(reason){assert.throws(insert);continue}
  const empty=insert();
  assert.equal(panelLayout(X4.model,0,empty[0]).cages.length,0);
  assert.equal(X4.carrier(empty[0]),c);assert.deepEqual(X4.parts(empty[0]),['','']);
  const fit=X4.changePic(empty,config,0,0,X4.ten);
  assert.deepEqual(X4.changePic(fit,config,0,0,''),empty);
  assert.throws(()=>X4.installCarrier(fit,config,0,c.key));
  assert.throws(()=>X4.changePic(empty,config,0,0,'FLEXE_VIRTUAL_CARD'));
  assert.throws(()=>X4.validate(fit,X4.reference));
 }
}
const oldPlan=X4.snapshot({inventory:'display-pic-v1'}),oldSample=structuredClone(oldPlan);
assert.throws(()=>X4.changePic(oldPlan.boards,oldPlan.x4,2,1,X4.ten),/LPUF/);
const mapped=X4.installCarrier(oldPlan.boards,oldPlan.x4,2,X4.carriers[1].key);
assert.deepEqual(X4.picRows(mapped),X4.picRows(oldPlan.boards));
assert.deepEqual(oldPlan,oldSample);
assert.throws(()=>X4.installCarrier(oldPlan.boards,oldPlan.x4,4,X4.carriers[0].key));
assert.throws(()=>X4.installCarrier(oldPlan.boards,oldPlan.x4,3,'X4-03050NKB'));
assert.throws(()=>X4.validate(['LPF-03050LCT-Z-H','','','','',''],{...X4.reference,version:X4.versions[9]}));
console.log('PASS explicit LPUF before PIC, empty carrier retained, legacy diagrams preserved, SFU and VRP guards');

const stock={...a,...X4.snapshot()};
delete stock.patchLeads;
const peer={...structuredClone(stock),id:'E',u:1};
const group=[{...rack,items:[stock,peer]}];
for(const key of ['X4-03050LCT','X4-03050LDG']){
 const first=X4.versions.find(v=>!X4.issue({version:v,sfu:'03050KAS'},key));
 assert.equal(first,key==='X4-03050LCT'?'V800R023C00SPC500':'V800R022C10SPC500');
}
const exact=interfaces(model,stock);
assert.deepEqual(exact.map(p=>p.id),portPlan.map(p=>p.id));
assert.equal(exact.filter(p=>p.picModel==='CR8D0LJXXCCP'&&p.speeds.join()==='1000,10000').length,72);
assert.equal(exact.filter(p=>p.picModel==='CR8D0E5NBCCP'&&p.speeds.join()==='40000,50000,100000').length,15);
assert.equal(portPlan.filter(p=>p.speeds.includes(1000)).length,0);
assert.throws(()=>X4.validate(stock.boards,{...stock.x4,extra:'x'}));
assert.throws(()=>X4.changePic(stock.boards,stock.x4,2,1,X4.ten,'CR8D0E5NBCCP'));
const otherCarrier=X4.installCarrier(stock.boards,stock.x4,3,'X4-03050LCU');
assert.throws(()=>X4.changePic(otherCarrier,stock.x4,3,0,X4.ten,'CR8D0LJXXCCP'));
for(const [speed,optic,portA,portB] of [[40000,'optic-lr4','pic-1-0-5','pic-2-1-1'],[1000,'optic-lx','pic-1-1-1','pic-2-0-36']]){
 stock.patchLeads=[{...sample.patchLeads[0],speed,medium:'os2',optics:{a:optic,b:optic,distance:500},a:{device:'A',port:portA},b:{device:'E',port:portB}}];
 validatePlan(group,models);
 const out=globalThis.NOAH_BAYFACE_MODEL.validate(toBayface(group,'eLabel',models),new Set(models.map(m=>m.id)));
 const back=fromBayface(out,models);
 validatePlan(back,models);
 assert.deepEqual(back[0].items[0].boards,stock.boards);
 assert.equal(back[0].items[0].patchLeads[0].speed,speed);
}
const report=sheetData(group,group[0]).equipment[0].lines.join();
for(const part of ['03050LCT','03033MKN','03034RMB','03050LDG','03050KAS','PAH-3000WA','FAN-240SB-B'])assert(report.includes(part),part);
assert.throws(()=>changeBoards(group,models,'A',X4.changePic(stock.boards,stock.x4,0,1,'')),/PIC link/);
assert.throws(()=>changeBoards(group,models,'A',['LPF-03050LCT-Q-T',...stock.boards.slice(1)]),/PIC link/);
changeBoards(group,models,'A',X4.changePic(stock.boards,stock.x4,2,1,X4.ten,'CR8D0LJXXCCP'));
assert.equal(stock.x4.inventory,'display-elabel-plan-v1');
assert.equal(interfaces(model,stock).length,123);
changeBoards(group,models,'A',X4.changePic(stock.boards,stock.x4,2,1,''));
assert.equal(stock.x4.inventory,'display-elabel-v1');
assert.deepEqual(stock.boards,X4.snapshot().boards);
console.log('PASS eLabel X4, 72 GE/10GE + 15 40/50/100GE, actual BOMs, optical validation, linked PIC protection, sheet and Bayface');
