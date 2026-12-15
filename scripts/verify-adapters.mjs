import assert from 'node:assert/strict';
import fs from 'node:fs';
import {nokiaCards,nokiaRefs} from '../src/datacenter/nokia-cards.js';
import {nokia} from '../src/datacenter/nokia-layout.js';
import {cards,frames,cardInterfaces,plateFile} from '../src/datacenter/pe-boards.js';
import {buildHardware} from '../src/datacenter/equipment-parts.js';
import {dimensions} from '../src/datacenter/device-model.js';
import {panelLayout} from '../src/datacenter/pe-panels.js';
import {validatePlan,changeBoards,mediumIssue} from '../src/datacenter/patch-plan.js';
import {toBayface,fromBayface} from '../src/datacenter/rack-placement.js';
import {shelf,relocateIU,placeIU,shelfPlates} from '../src/datacenter/transport.js';
import {opticIssue} from '../src/datacenter/optical-plan.js';
import models from '../src/datacenter/devices.json' with {type:'json'};
const rows=[['Platform','Internal key','Reference configuration','Physical cages','Plan notes','Data sheet','SR SIM']];
let total=0;
const expected={
 'nokia-7250-ixr-6':[36,50],
 'nokia-7250-ixr-r6d':[5,2,2,18,10,18,20,32],
 'nokia-7750-sr-7s':[18,36,36,36]
};
for(const model of Object.keys(expected)){
 const f=frames[model],m=models.find(m=>m.id===model);
 assert.deepEqual(f.options.map(key=>cards[key].count),expected[model]);
 for(const key of f.options){
  assert(fs.existsSync('web/'+plateFile(key)));
  const card=cards[key],boards=Array(f.count).fill(key);
  const ports=cardInterfaces({model,boards});
  assert.equal(ports.length,card.count*f.count);
  assert.equal(new Set(ports.map(p=>p.id)).size,ports.length);
  rows.push([model,key,card.label,card.count,card.note||'Reference',card.url,nokiaRefs.matrix]);
  for(const full of [false,true]){
   const geometry=buildHardware(model,dimensions(m),full,boards);
   const front=geometry.sockets.filter(p=>p.side===1&&p.kind==='sfp');
   for(const p of ports){
    const {x,y}=p.position;
    assert.equal(front.filter(c=>Math.abs(c.x-x)<1e-6&&Math.abs(c.y-y)<1e-6).length,1,p.id);
   }
   geometry.dispose();
  }
  const {slot,cages}=panelLayout(model,0,key);
  for(const a of cages){
   const w=nokia[model].width*slot.w,h=nokia[model].height*slot.h;
   assert(Math.min(a.x,1-a.x)*w>a.w/2&&Math.min(a.y,1-a.y)*h>a.h/2,key);
   for(const b of cages)if(b!==a)assert(Math.abs(a.x-b.x)*w>=(a.w+b.w)/2||Math.abs(a.y-b.y)*h>=(a.h+b.h)/2,key);
  }
  total+=ports.length;
 }
}
const sub={model:'huawei-osn9800-m24',id:'W',name:'Metro',u:1,size:17};
placeIU(sub,'S2N504',13);placeIU(sub,'G2DAP',15);placeIU(sub,'G4CXP',71);
const copy=structuredClone(sub);
assert.throws(()=>relocateIU(sub,1,'S2N504',3));
assert.deepEqual(sub,copy);
relocateIU(sub,1,'S2N504',16);
assert.deepEqual(sub.cards.map(c=>c.slot),[4,15,71]);
assert.equal(shelfPlates(sub).length,3);
const masks=shelfPlates(sub,true);
assert.equal(masks.length,25);
assert.equal(masks.filter(p=>p.blank).length,22);
assert(!masks.some(p=>p.slot===16));
const legacy={model:sub.model,size:17,original:{cards:[{slot:4,board:'user-defined'}],subrackId:'BKK'}};
assert.equal(shelf(legacy).fields.cards[0].board,'user-defined');
assert.equal(shelf(legacy).fields.subrackId,'BKK');
const model='nokia-7250-ixr-6',make=(id,u)=>({id,name:id,model,u,size:7,boards:['IMM48Q2','IMM36','','']});
const a=make('A',18),b=make('B',25);
const racks=[{items:[sub,a,b],id:'R01',name:'Test',units:42}];
function wire(i,speed,port){
 const end=device=>({device,port});
 return {id:'l'+i,label:'TRUNK'+i,a:end('A'),b:end('B'),speed,medium:'os2',color:'#008877',path:'right',slack:.5};
}
const ports=cardInterfaces(a);
assert.deepEqual(ports[47].speeds,[1000,10000]);assert.deepEqual(ports[48].speeds,[40000,100000]);
a.patchLeads=[wire(1,100000,ports[48].id),wire(2,10000,ports[1].id)];
for(const [pos,speed,optic] of [[0,1000,'optic-lx'],[49,40000,'optic-lr4'],[50,40000,'optic-lr4']]){
 const lead=wire(pos+3,speed,ports[pos].id);
 lead.optics={a:optic,b:optic,distance:10};
 a.patchLeads.push(lead);
 const other={...ports[pos],sku:'unknown'};
 assert( opticIssue(other,other,lead) );
}
const sfp28=cardInterfaces({model:'nokia-7250-ixr-r6d',boards:['MDA18S','','','','','']})[0];
assert.equal(opticIssue(sfp28,sfp28,{medium:'os2',speed:10000,optics:{a:'optic-lr',b:'optic-lr',distance:10}}),'');
validatePlan(racks,models);
assert.throws(()=>changeBoards(racks,models,'A',['IMM36','IMM36','','']),/TRUNK/);
const bay=globalThis.NOAH_BAYFACE_MODEL.validate(toBayface(racks,'mixed',models),new Set(models.map(m=>m.id)));
const restored=fromBayface(bay,models);
validatePlan(restored,models);assert.deepEqual(restored[0].items[1].patchLeads,a.patchLeads);
assert.deepEqual(restored[0].items[0].cards,sub.cards);
for(const item of [a,b])Object.assign(item,{model:'nokia-7750-sr-7s',boards:['XMA36D','','','','','']});
a.patchLeads=cardInterfaces(a).slice(0,13).map((p,i)=>wire(i,400000,p.id));
assert.throws(()=>validatePlan(racks,models),/4800G/);
a.patchLeads.pop();validatePlan(racks,models);
for(const key of ['MDA2DCO','MDA32C'])assert(mediumIssue(nokiaCards['nokia-7250-ixr-r6d'][key].ports[0],'os2'));
fs.mkdirSync('artifacts/studio',{recursive:true});
fs.writeFileSync('artifacts/studio/nokia-adapters.csv','\uFEFF'+rows.map(row=>row.map(x=>JSON.stringify(String(x))).join(',')).join('\r\n'));
console.log('PASS 14 Nokia adapters,',total,'socket locations at two LODs, mixed Bayface roundtrip, link and capacity guards, atomic M24 relocation');
