// Allocate all IDs before copying links, including cross-rack and reverse-direction links.
export function importRackIntoStudio(data,{app,bayfaceModel,bayface,specs,editor}){
 const known=new Set(app.getCatalog().map(m=>m.id));
 const incoming=bayfaceModel.validate(data,known);
 if(!incoming.racks.length)throw Error('ไม่มีตู้ที่จะส่งออก');
 const project=app.getProject(),current=project.bayface||{title:incoming.title,racks:[],items:[]};
 if(current.racks.length+incoming.racks.length>24)throw Error('Bayface รองรับ 24 ตู้ โปรเจกต์นี้มี '+current.racks.length+' ตู้ เลือกส่งเฉพาะตู้ที่ใช้งานหรือตู้ที่เชื่อมกัน');
 const x=current.racks.length?Math.max(...current.racks.map((r,i)=>(r.x??i*500)+500)):0;
 const rackIDs=new Map(incoming.racks.map(r=>[r.id,app.uid('rack')]));
 const ids=new Map(incoming.items.map(i=>[i.id,app.uid('rackitem')]));
 const leads=current.items.flatMap(i=>i.patchLeads||[]);
 const labels=new Set(leads.map(l=>l.label.toUpperCase()));
 const remap=end=>{
  if(!ids.has(end.device))throw Error('สายเชื่อมกับอุปกรณ์ที่อยู่นอกชุดส่งออก');
  return {...end,device:ids.get(end.device)};
 };
 let renamed=0;
 const items=incoming.items.map(i=>{
  const result={...i,id:ids.get(i.id),rackId:rackIDs.get(i.rackId)};
  if(i.patchLeads)result.patchLeads=i.patchLeads.map(lead=>{
   let label=lead.label;
   for(let n=2;labels.has(label.toUpperCase());n++){
    const suffix='-'+n;
    label=lead.label.slice(0,42-suffix.length)+suffix;
   }
   if(label!==lead.label)renamed++;
   labels.add(label.toUpperCase());
   return {...lead,id:app.uid('lead'),a:remap(lead.a),b:remap(lead.b),label};
  });
  return result;
 });
 const racks=incoming.racks.map((r,i)=>({...r,id:rackIDs.get(r.id),x:x+i*500}));
 const merged=bayfaceModel.validate({showWiring:incoming.showWiring??current.showWiring,title:current.racks.length?current.title:incoming.title,racks:[...current.racks,...racks],items:[...current.items,...items]},known);
 app.transaction(p=>{
  if(p.name==='Untitled project'&&!p.devices?.length&&!current.racks.length)p.name=incoming.title||'Datacenter · '+incoming.racks[0].name;
  p.bayface=merged;
 });
 const saved=editor?.saveLocal(),id=racks[0].id;
 specs?.show('bayface');bayface?.switchTab(true);bayface?.focusRack(id);
 if(saved===false)app.toast?.('สร้าง Bayface แล้ว แต่บันทึกในเครื่องไม่ได้ กรุณาดาวน์โหลด Project');
 else app.toast?.('เพิ่ม '+racks.length+' ตู้ · '+items.length+' อุปกรณ์ใน Bayface'+(renamed?' · เติมเลขท้ายป้ายซ้ำ '+renamed+' สาย':''));
 return id;
}
