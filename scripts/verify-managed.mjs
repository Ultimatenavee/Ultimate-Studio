import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildHardware} from '../src/datacenter/equipment-parts.js';
import {dimensions} from '../src/datacenter/device-model.js';
import {interfaceSide} from '../src/datacenter/device-orientation.js';
import {interfaces,validatePlan,changeBoards} from '../src/datacenter/patch-plan.js';
import {fromBayface,toBayface} from '../src/datacenter/rack-placement.js';
import {endpoint} from '../src/datacenter/patch-loom.js';
import {opticIssue} from '../src/datacenter/optical-plan.js';
import {organize,waypoints} from '../src/datacenter/cable-manager.js';
import {placeIU,shelf} from '../src/datacenter/transport.js';
import models from '../src/datacenter/devices.json' with {type:'json'};
import opts from '../src/datacenter/optics-catalog.json' with {type:'json'};
const rack={id:'R01',x:0,z:0,rotation:0,name:'Test',units:42,items:[]};
const audit=[];
for(const model of models){
 const item={id:model.id,model:model.id,u:1,size:model.u};
 const ports=interfaces(model,item),dim=dimensions(model);
 const results=[];
 for(const full of [true,false]){
  const hardware=buildHardware(model.id,dim,full);
  const bank=hardware.sockets.filter(s=>s.side===(interfaceSide(model)==='rear'?-1:1));
  const seen=new Set();
  for(const port of ports){
   const e=endpoint({rack,item,model,ports,port},{dimensions:dim,sockets:()=>hardware.sockets});
   const kind=port.connector==='RJ45'?'rj':'sfp';
   const match=bank.find(s=>s.kind===kind&&Math.abs((s.x-.5)*dim.width-e.x)<1e-6&&Math.abs(.19+item.size*.04445/2+(.5-s.y)*dim.height-e.y)<1e-6);
   assert(match,model.id+' '+port.id+' '+kind);
   assert(!seen.has(match),model.id+' repeated socket '+port.id);
   seen.add(match);
  }
  hardware.dispose();results.push(seen.size);
 }
 audit.push([model.id,ports.filter(p=>p.connector==='RJ45').length,ports.filter(p=>p.connector!=='RJ45').length,...results]);
}
fs.mkdirSync('artifacts/studio',{recursive:true});
fs.writeFileSync('artifacts/studio/socket-audit.csv','Model,RJ45,Optical or ODF,Detail matched,Rack matched\n'+audit.map(r=>r.join(',')).join('\n'));
console.log('PASS',audit.length,'models,',audit.reduce((n,r)=>n+r[3],0),'endpoints at two detail levels');
const fiber=opts.filter(m=>m.strands>0);
for(const m of fiber){
 const p={connector:m.form,speeds:[m.speedGbps*1000]};
 const b=m.strands===1?m.id.slice(0,-1)+(m.id.endsWith('0')?'1':'0'):m.id;
 const lead={medium:m.media==='SMF'?'os2':'om4',speed:p.speeds[0],optics:{a:m.id,b,distance:m.reachM}};
 assert.equal(opticIssue(p,p,lead),'',m.id);
 assert(opticIssue(p,p,{...lead,speed:0}));
 assert(opticIssue(p,p,{...lead,medium:'cat6a'}));
 assert(opticIssue(p,{...p,connector:'RJ45'},lead));
 if(m.strands===1)assert(opticIssue(p,p,{...lead,optics:{...lead.optics,b:m.id}}));
 lead.optics.distance++;assert(opticIssue(p,p,lead));
}
const m24={model:'huawei-osn9800-m24',u:1,size:17,id:'transport',name:'DWDM'};
placeIU(m24,'S2N504',13);
assert.throws(()=>placeIU(m24,'G2DAP',13));
assert.throws(()=>placeIU(m24,'G3CXCS',8));
placeIU(m24,'G3CXCS',6);placeIU(m24,'G4CXP',71);
assert.equal(shelf(m24).fields.cards.length,3);
const ixr={id:'ixr',model:'nokia-7250-ixr-6',name:'IXR',size:7,u:18,boards:['IMM36','','','']};
const peer={...ixr,id:'peer',u:25};
rack.items=[m24,ixr,peer];
const end=device=>({device,port:'1/1/c1/1'});
ixr.patchLeads=[{id:'l',a:end('ixr'),b:end('peer'),label:'TEST',color:'#123456',medium:'os2',slack:.5,path:'left',speed:100000,optics:{a:'optic-lr100',b:'optic-lr100',distance:15}}];
validatePlan([rack],models);
assert.throws(()=>changeBoards([rack],models,'ixr',['','','','']),/TEST/);
const bay=globalThis.NOAH_BAYFACE_MODEL.validate(toBayface([rack],'test',models),new Set(models.map(m=>m.id)));
const restored=fromBayface(bay,models);validatePlan(restored,models);
assert.deepEqual(restored[0].items[0].cards,m24.cards);
assert.deepEqual(restored[0].items[1].patchLeads,ixr.patchLeads);
const point=(item,y)=>({x:.1,y,item,r:rack,local:(x,y,z)=>({x,y,z}),anchor:{x:.1,y,z:.56}});
const runs=Array.from({length:96},(_,i)=>({link:{id:String(i),path:'left'},a:point(ixr,1),b:point(peer,1.5)}));
organize(runs);
assert.equal(new Set(runs.map(r=>[r.a.side,r.a.front].join())).size,96);
for(const r of runs)assert(waypoints(r).every(p=>Number.isFinite(p.x+p.y+p.z)));
console.log('PASS',fiber.length,'fiber modules, M24 IU occupancy, Nokia wiring, Bayface, 96 separate lanes');
