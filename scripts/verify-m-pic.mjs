import assert from 'node:assert/strict';
import {Mpic,m8,m14} from '../src/datacenter/m-series.js';
import {interfaces,changeBoards,validatePlan} from '../src/datacenter/patch-plan.js';
import {fromBayface,toBayface,validateRacks} from '../src/datacenter/rack-placement.js';
import {sheetData} from '../src/datacenter/rack-sheet.js';
import models from '../src/datacenter/devices.json' with {type:'json'};
import {panelLayout} from '../src/datacenter/pe-panels.js';
import fs from 'node:fs';
const a={id:'M8',model:m8,name:'NetEngine 8000 M8',size:3,u:37,...Mpic.sample(m8)};
const b={id:'M14',model:m14,name:'NetEngine 8000 M14',size:5,u:27,...Mpic.sample(m14)};
const rack={id:'R01',name:'PIC Demo',room:'Demo',units:42,rotation:0,x:-4,z:-6,zone:'network',items:[a,b]};
const known=new Set(models.map(m=>m.id));
function ports(item){return interfaces(models.find(m=>m.id===item.model),item)}
for(const item of [a,b]){
 const small=item===a,all=ports(item);
 assert.equal(all.length,small?62:60);
 assert.equal(all.filter(p=>p.connector==='SFP+'&&p.speeds.join()==='10000').length,60);
 assert.equal(all.filter(p=>p.connector==='QSFP28'&&p.speeds.join()==='100000').length,small?2:0);
 assert.equal(new Set(all.map(p=>p.id)).size,all.length);
 assert.equal(new Set(all.map(p=>JSON.stringify(p.position))).size,all.length);
 assert.equal(item.boards.flatMap((s,i)=>s?panelLayout(item.model,i,s).cages:[]).length,all.length);
 assert.deepEqual([...new Set(all.map(p=>p.name.split(' ')[0]))],small?['9/1','9/2','9/3','9/5','9/6','9/7','9/8']:['15/1','15/2','15/3','15/4','15/5','15/6']);
 const line=sheetData([rack],rack).equipment.find(e=>e.item.id===item.id).lines.join(' ');
 assert.match(line,small?/9\/78, 9\/79/:/15\/76, 15\/77, 15\/78, 15\/79/);
 assert.match(line,/FLEXE_VIRTUAL_CARD/);assert.doesNotMatch(line,/03033BLN|03033GDS/);
 const extra=item.boards.slice();extra[small?3:6]='PIC-10X10G';
 changeBoards([rack],models,item.id,extra);assert.equal(ports(item).length,all.length+10);
 extra[small?3:6]='CR5D00LAXF91';changeBoards([rack],models,item.id,extra);
 assert.equal(ports(item).length,all.length+10);assert.equal(item.mPic,Mpic.profile);
 extra[small?3:6]='';changeBoards([rack],models,item.id,extra);
 const wrong=item.boards.slice();wrong[0]='PIC-2X100G';
 assert.throws(()=>changeBoards([rack],models,item.id,wrong));
 wrong[0]='FLEXE_VIRTUAL_CARD';assert.throws(()=>Mpic.validate(item.model,wrong,item.mPic));
}
a.patchLeads=[{id:'demo',label:'PIC DEMO 10G',medium:'os2',path:'left',speed:10000,color:'#36aacc',slack:.5,
 a:{device:a.id,port:ports(a)[0].id},b:{device:b.id,port:ports(b)[0].id}}];
validatePlan([rack],models);validateRacks([rack],known);
const bay=globalThis.NOAH_BAYFACE_MODEL.validate(toBayface([rack],'M Demo',models),known);
const back=fromBayface(bay,models);
validatePlan(back,models);
for(const i of back[0].items)assert.deepEqual(ports(i),ports(i.id===a.id?a:b));
const copy=structuredClone(rack);
assert.throws(()=>changeBoards([rack],models,'M8',['',...a.boards.slice(1)]),/PIC DEMO 10G/);
assert.deepEqual(rack,copy);
const less=a.boards.slice();less[2]='';changeBoards([rack],models,'M8',less);
assert.equal(ports(a).length,60);assert.equal(a.mPic,Mpic.profile);
changeBoards([rack],models,'M8',copy.items[0].boards);
const original=structuredClone(rack);
delete original.items[0].patchLeads;
changeBoards([original],models,'M8',['CR5D00LAXF91',...Array(9).fill('')],undefined,null);
assert.equal(original.items[0].mPic,undefined);
assert.equal(ports(original.items[0]).length,10);
 changeBoards([original],models,'M14',null);
 assert.equal(original.items[1].mPic,undefined);
 assert.equal(original.items[1].boards,undefined);
if(process.argv.includes('--demo')){
 fs.mkdirSync('artifacts/pic',{recursive:true});
 fs.writeFileSync('artifacts/pic/M8-M14.uts-dc.json',JSON.stringify({format:'ultimate-datacenter',version:1,
  info:{name:'M8 and M14 PIC Demo',site:'Demo',code:'DEMO',building:'',floor:'',room:'Demo',owner:'',notes:''},racks:[rack]},null,2));
}
console.log('PASS M8/M14 PIC status, 62/60 ports, virtual IDs, panel geometry, wiring, rollback, report and round-trip');
