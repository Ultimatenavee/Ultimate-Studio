import assert from 'node:assert/strict';
import {interfaces,validatePlan} from '../src/datacenter/patch-plan.js';
import {fromBayface,toBayface} from '../src/datacenter/rack-placement.js';
import {buildHardware} from '../src/datacenter/equipment-parts.js';
import {dimensions} from '../src/datacenter/device-model.js';
import * as T from 'three';
import {endpoint,patchLoom} from '../src/datacenter/patch-loom.js';
import {opticIssue} from '../src/datacenter/optical-plan.js';
import {chooseDuct} from '../src/datacenter/cable-manager.js';
import models from '../src/datacenter/devices.json' with {type:'json'};

const p={connector:'SFP28',speeds:[25000]};
const end=device=>({device,port:'25GE0/1/28'});
const lead={id:'l',label:'X',a:end('A'),b:end('B'),speed:25000,medium:'os2',slack:.5,color:'#123456',path:'right',
 optics:{a:'c25-er',b:'c25-er',distance:30000,fec:'rs',lossAB:10,lossBA:18}};
const check=fields=>opticIssue(p,p,{...lead,optics:{...lead.optics,...fields}});
assert.equal(check({}),'');
assert.match(check({lossAB:9.999}),/A → B.*0.001 dB/);
assert.match(check({lossBA:18.001}),/B → A.*0.001 dB/);
assert.match(check({distance:30001}),/30 /);
assert.match(check({fec:undefined}),/RS-FEC/);
for(const lossBA of [-1,undefined,NaN,'10',10.0001,null,Infinity])assert(check({lossBA}));
assert(check({lossAB:undefined,lossBA:undefined}));
for(const [id,medium,distance,limit] of [['c25-sr','om4',100,1.9],['c25-lr','os2',10000,6.3],['c25-lri','os2',10000,9.3]]){
 const optics={a:id,b:id,distance,fec:'rs'};
 const tryPair=extra=>opticIssue(p,p,{...lead,medium,optics:{...optics,...extra}});
 assert.equal(tryPair({}),'');
 assert.equal(tryPair({lossAB:0,lossBA:limit}),'');
 assert(tryPair({lossAB:0,lossBA:limit+.1}));
 assert(tryPair({distance:distance+1}));
 assert(tryPair({b:'c25-er'}));
 assert(tryPair({fec:'none'}));
}
const rack={id:'R01',x:0,z:0,rotation:0,name:'Test',units:42,items:['A','B'].map((id,i)=>({id,name:id,u:29-i*4,model:'huawei-ne8000-f1a',size:1}))};
rack.items[0].patchLeads=[lead];
validatePlan([rack],models);
const bay=globalThis.NOAH_BAYFACE_MODEL.validate(toBayface([rack],'test',models),new Set(models.map(m=>m.id)));
const restored=fromBayface(bay,models);
validatePlan(restored,models);
assert.deepEqual(restored[0].items[0].patchLeads,[lead]);
console.log('PASS SFP28 directional margins, FEC, reach and Bayface roundtrip');

assert.equal(chooseDuct({x:.1},{x:.2},[]),'right');
assert.equal(chooseDuct({x:-.1},{x:-.2},[]),'left');
assert.equal(chooseDuct({x:.1},{x:-.1},[{path:'left'}]),'right');
for(const id of ['cisco-3925','cisco-3945']){
 const model=models.find(m=>m.id===id),item={model:id,size:model.u,u:1};
 const ports=interfaces(model,item),dim=dimensions(model);
 assert.equal(ports.length,5);
 assert.equal(new Set(ports.map(p=>p.group)).size,3);
 for(const full of [true,false]){
  const hardware=buildHardware(id,dim,full);
  for(const port of ports){
   const {x}=endpoint({rack,item,model,ports,port},{dimensions:dim,sockets:()=>hardware.sockets});
   const center=(port.box[0]+port.box[2]/2)/100;
   assert(Math.abs(x-(center-.5)*dim.width)<1e-6,id+' '+port.id+' '+x+' '+(center-.5)*dim.width);
  }
  hardware.dispose();
 }
}
console.log('PASS automatic duct choice and Cisco combo socket alignment');

const peer=structuredClone(lead);
peer.id='p';peer.label='PEER';peer.a.port=peer.b.port='25GE0/1/29';
rack.items[0].patchLeads.push(peer);
validatePlan([rack],models);
const parent=new T.Group(),camera=new T.PerspectiveCamera();
const resources=rack.items.map(item=>({itemId:item.id,dimensions:dimensions(models.find(m=>m.id===item.model)),sockets:()=>[]}));
const loom=patchLoom(parent,[rack],models,resources);
const doc=globalThis.document;
let canvases=0;
try{
 globalThis.document={createElement(name){
  assert.equal(name,'canvas');canvases++;
  return {getContext:()=>({fillRect(){},fillText(){}})};
 }};
 loom.rebuild();
 const active=()=>parent.children[0].children.filter(m=>m.visible&&m.material?.map?.isCanvasTexture).map(m=>m.userData.lead);
 const focus=id=>{loom.focus(id);loom.update(camera,900);return active()};
 assert.equal(canvases,0);
 assert.deepEqual(focus(lead.id),[lead.id,lead.id]);
 assert.deepEqual(focus(null),[]);
 assert.deepEqual(focus(peer.id),[peer.id,peer.id]);
 assert.deepEqual(focus(lead.id),[lead.id,lead.id]);
 assert.equal(canvases,2);
 loom.rebuild();assert.deepEqual(active(),[]);
}finally{
 loom.dispose();globalThis.document=doc;
}
assert.equal(parent.children.length,0);
console.log('PASS two hover labels reused, refreshed, hidden and released');
