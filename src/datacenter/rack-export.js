import {clone,toBayface,validateRacks} from './rack-placement.js';
import {validatePlan} from './patch-plan.js';
import {isPassivePower} from './power.js';
export function rackToBayface(rack,models){
 if(!rack)throw Error('เลือก Rack ก่อนส่งออก');const known=new Set(['generic-network-device',...models.map(m=>m.id)]);validateRacks([rack],known);
 const data=toBayface([rack],rack.name,models),source=new Map(rack.items.map(i=>[i.id,i]));
 for(const item of data.items){const original=source.get(item.id),model=models.find(m=>m.id===original.model);if(model||original.original)continue;
  if(isPassivePower(original)){item.kind=['blank','reserved'].includes(original.kind)?original.kind:'patch';item.modelId='';}
  else{item.kind='device';item.modelId='generic-network-device';item.notes=[item.notes,'Generic reference / Simulator type: '+(original.kind||'device')].filter(Boolean).join('\n');}
 }
 return clone(data);
}

// A cable is stored on A only. Expand in both directions so an export from B
// also includes the source and every intermediate rack on a connected path.
export function exportScope(racks,index,scope='connected'){
 if(scope==='all')return racks;
 if(scope==='populated')return racks.filter(r=>r.items.length);
 if(!racks[index])return [];
 const owner=new Map(racks.flatMap(r=>r.items.map(item=>[item.id,r])));
 const edges=new Map(racks.map(r=>[r,new Set()]));
 for(const r of racks)for(const item of r.items)for(const lead of item.patchLeads||[]){
  const far=owner.get(lead.b.device);
  if(!far)throw Error('ไม่พบตู้ปลายทางของสาย '+lead.label);
  edges.get(r).add(far);edges.get(far).add(r);
 }
 const result=new Set([racks[index]]);
 for(const r of result)for(const far of edges.get(r))result.add(far);
 return [...result];
}
export function designToBayface(racks,index,scope,models){
 const subset=exportScope(racks,index,scope);
 if(!subset.length)throw Error('เลือกตู้ที่ต้องการส่งออก');
 validatePlan(subset,models);
 const data=subset.map(r=>rackToBayface(r,models));
 return {title:subset.length===1?subset[0].name:'Datacenter',racks:data.flatMap(d=>d.racks),items:data.flatMap(d=>d.items)};
}
