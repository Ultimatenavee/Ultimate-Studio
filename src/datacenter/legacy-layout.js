// Old standalone saves contained copies of the demo GPU, server, storage and patch rows.
// Identify a seeded item by its original rack, U, size, model, kind and name.
// Keep user edits and the two ends of every planned circuit, even on an original unit.
export function stripSamples(design,samples){
 const used=new Set();
 for(const {items} of design)for(const item of items)for(const lead of item.patchLeads||[]){
  used.add(lead.a.device);used.add(lead.b.device);
 }
 let removed=0;
 for(const rack of design){
  const seed=samples.find(s=>s.id===rack.id);
  if(!seed)continue;
  rack.items=rack.items.filter(item=>{
   if(used.has(item.id)||item.serialNumber||item.notes||item.powerOverrideNote||item.boards||item.powerConfiguration||item.powerOverrideW!=null)return true;
   const isSample=seed.items.some(s=>s.name===item.name&&s.u===item.u&&s.size===item.size&&
    (s.kind||'')===(item.kind||'')&&(s.model||'')===(item.model||''));
   if(isSample)removed++;
   return !isSample;
  });
  if(rack.note===seed.note)rack.note='';
 }
 return removed;
}
