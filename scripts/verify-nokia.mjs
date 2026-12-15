import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {nokia} from '../src/datacenter/nokia-layout.js';
import {interfaces,connectionIssue,validatePlan} from '../src/datacenter/patch-plan.js';
import {dimensions} from '../src/datacenter/device-model.js';
import {buildHardware} from '../src/datacenter/equipment-parts.js';
import {designToBayface} from '../src/datacenter/rack-export.js';
import {fromBayface} from '../src/datacenter/rack-placement.js';
const models=JSON.parse(fs.readFileSync('src/datacenter/devices.json'));
const devices=models.filter(d=>d.brand==='Nokia');
const context={window:{}};
for(const name of ['catalog','pe-interfaces'])vm.runInNewContext(fs.readFileSync('web/'+name+'.js','utf8'),context);
const PE=context.window.NOAH_PE_INTERFACES;
assert.equal(devices.length,10);
assert.deepEqual(devices.map(m=>m.u),[16,2,2,2,2,2,2,1,7,4]);
assert.deepEqual(devices.map(m=>interfaces(m,{}).length),[18,92,92,46,48,48,24,34,36,5]);
for(const d of devices){
 const ports=interfaces(d,{});
 const bank=nokia[d.id];
 for(const side of ['front','rear','rack','flip']){
  const path=side==='rack'||side==='flip'?'assets/datacenter/library/'+d.id+'-'+side+'.webp':d.images[side].src;
  assert(fs.statSync('web/'+path).size>800);
 }
 const mesh=buildHardware(d.id,dimensions(d),true);
 const anchors=mesh.sockets.filter(a=>a.side===1&&a.kind==='sfp');
 assert.equal(anchors.length,ports.length);
 assert.equal(new Set(ports.map(p=>p.name)).size,ports.length);
 const select=PE.select(d.id,'port');
 for(const [i,p] of ports.entries()){
  const a=anchors[i];
  assert(Math.abs(a.x-p.position.x)<1e-6&&Math.abs(a.y-p.position.y)<1e-6);
  assert.equal(p.connector,bank.banks[bank.pins[i].bank].connector);
  assert(select.includes('value="'+p.name+'"'));
  assert(connectionIssue(p,p,'cat6a'));
 }
 mesh.dispose();
}
const source=devices[0],dest=devices[7],a=interfaces(source,{})[0],b=interfaces(dest,{}).at(-1);
assert.equal(connectionIssue(a,b,'os2'),'');assert(connectionIssue(a,interfaces(dest,{})[0],'os2'));
const racks=[{id:'R1',units:42,name:'Edge',x:-4,z:-6,rotation:0,items:[
 {id:'a',name:source.name,model:source.id,size:16,u:1,patchLeads:[{id:'w',label:'L-001',medium:'os2',speed:100000,color:'#55ffaa',path:'left',slack:1,a:{device:'a',port:a.id},b:{device:'b',port:b.id}}]},
 {id:'b',name:dest.name,model:dest.id,size:1,u:17}
]}];
validatePlan(racks,models);
const restored=fromBayface(designToBayface(racks,0,'all',models),models);
validatePlan(restored,models);assert.equal(restored[0].items[0].patchLeads[0].b.port,b.id);
console.log('PASS Nokia · 10 configurations · 443 sockets aligned · all face assets, topology presets, media and Bayface');
