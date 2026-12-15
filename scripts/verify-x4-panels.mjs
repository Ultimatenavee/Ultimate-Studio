import assert from 'node:assert/strict';
import fs from 'node:fs';
import {X4,cardInterfaces,cards,plateFile} from '../src/datacenter/pe-boards.js';
import {panelLayout} from '../src/datacenter/pe-panels.js';
import {buildHardware} from '../src/datacenter/equipment-parts.js';
import {dimensions} from '../src/datacenter/device-model.js';
import models from '../src/datacenter/devices.json' with {type:'json'};
const model=X4.model,dim=dimensions(models.find(m=>m.id===model));
let positions=0,plans=0;
for(const row of X4.records){
 const sku=row.key,card=cards[sku];
 if(!card.count)continue;
 assert(fs.existsSync('web/'+plateFile(sku)),sku);
 const configs=X4.fabrics.flatMap(f=>X4.versions.map(version=>({version,sfu:f.bom})));
 const x4=configs.find(c=>!X4.issue(c,sku));
 assert(x4,sku);
 const boards=[sku,sku,sku,sku,'',''],item={model,boards,x4};
 const ports=cardInterfaces(item);
 assert.equal(ports.length,card.count*4);
 const {slot,cages}=panelLayout(model,0,sku);
 assert.equal(cages.length,card.count);
 for(const a of cages)for(const b of cages)if(a!==b){
  assert(Math.abs(a.x-b.x)*slot.w*dim.width*1000>=(a.w+b.w)/2||
    Math.abs(a.y-b.y)*slot.h*dim.height*1000>=(a.h+b.h)/2,sku);
 }
 for(const detail of [false,true]){
  const h=buildHardware(model,dim,detail,boards,undefined,x4);
  const sockets=h.sockets.filter(p=>p.side===1&&p.kind==='sfp');
  for(const {position:{x,y},id} of ports){
   assert.equal(sockets.filter(p=>Math.abs(p.x-x)<1e-6&&Math.abs(p.y-y)<1e-6).length,1,id);
  }
  h.dispose();
 }
 positions+=ports.length;plans++;
}
assert.equal(plans,80);
console.log('PASS',plans,'X4 BOMs in 4 slots,',positions,'positions at two detail levels');
