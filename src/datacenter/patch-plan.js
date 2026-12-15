import {Mpic} from './m-series.js';
import {opticIssue} from './optical-plan.js';
import {shelf} from './transport.js';
import {nokia} from './nokia-layout.js';
import {cards,cardInterfaces,checkBoards,legacyBoard,X4} from './pe-boards.js';

export const media={
 cat6a:{name:'Cat 6A · RJ45',copper:true,color:'#418bf1'},
 os2:{name:'OS2 · Single-mode',color:'#ffd043'},
 om4:{name:'OM4 · Multimode',color:'#42e4d9'}
};
export const rate=n=>!n?'Passive':n>=1000?n/1000+'G':n+'M';
export function interfaces(model,item){
 if(!model)return [];
 if(item.boards)return cardInterfaces(item);
 if(model.interfacePreset){
  let index=0;
  return model.interfacePreset.groups.flatMap((g,i)=>g.names.map(name=>{
   if(nokia[model.id]){
    const {x,y}=nokia[model.id].pins[index++];
    return {name,id:name,group:name,connector:g.connector,speeds:g.speeds,position:{x,y}};
   }
   const f1=model.id.endsWith('f1a'),multi=name.startsWith('50|100');
   const speeds=f1?[[1000,10000],[1000,10000,25000],[10000,25000],[100000]][i]
    :multi?[50000,100000]:name.startsWith('100GE')?[100000]:name.startsWith('50GE')?[50000]:model.id.endsWith('x8a')?[1000]:[1000,10000];
   const max=speeds.at(-1);
   return {name,id:name,group:name.match(/\d+\/\d+\/\d+$/)?.[0]||name,speeds,connector:max>=50000?'QSFP28':max===25000?'SFP28':max===10000?'SFP+':'SFP'};
  }));
 }
 if(model.id.startsWith('odf-')){
  const lc=model.id.endsWith('650'),connector=lc?'LC duplex':'SC simplex';
  return Array.from({length:lc?12:24},(_,n)=>({id:'fiber-'+n,name:(lc?'LC':'SC')+' '+(n+1),speeds:[],connector}));
 }
 return (model.ports||[]).filter(p=>p.kind==='network');
}
export function inventory(racks,models){
 const map=new Map();
 for(const [ri,rack] of racks.entries())for(const item of rack.items){
  const model=models.find(d=>d.id===item.model);
  const ports=interfaces(model,item);
  map.set(item.id,{item,model,rack,ri,ports});
 }
 return map;
}
export function resolveEnd(map,end){
 const unit=map.get(end?.device),port=unit?.ports.find(p=>p.id===end.port);
 if(!port)throw Error('ไม่พบ Interface ของเครื่องที่เลือก');
 return {...unit,port,key:JSON.stringify([unit.item.id,port.group||port.id])};
}
export function mediumIssue(port,type){
 if(!Object.hasOwn(media,type))return 'เลือกชนิดสายก่อนเชื่อมต่อ';
 if(port.connector==='CFP2-DCO')return 'CFP2-DCO · ยังไม่มีแผนคลื่นและโหมด coherent สำหรับช่องนี้';
 if(port.connector==='cSFP')return 'cSFP · ต้องตรวจคู่เส้นใยและการแบ่งช่องก่อนต่อสาย';
 const name=port.name+' ('+port.connector+')';
 if(media[type].copper&&port.connector!=='RJ45')return name+' ไม่ใช่ RJ45 จึงเสียบ Cat 6A ไม่ได้ เลือกสายไฟเบอร์พร้อมหัวหรือโมดูลที่รองรับ';
 if(!media[type].copper&&port.connector==='RJ45')return name+' รับสายทองแดง ใช้ Cat 6A หรือเลือกพอร์ตไฟเบอร์แทน '+media[type].name.split(' · ')[0];
 return '';
}
export function connectionIssue(a,b,type){
 const issue=mediumIssue(a,type)||mediumIssue(b,type);
 if(issue)return issue;
 if(!compatible(a,b,type).length)return 'ไม่มีความเร็วร่วมกัน · '+a.name+' รองรับ '+a.speeds.map(rate).join('/')+' แต่ '+b.name+' รองรับ '+b.speeds.map(rate).join('/');
 return '';
}
export function compatible(a,b,type){
 if(!Object.hasOwn(media,type))return [];
 if(mediumIssue(a,type)||mediumIssue(b,type))return [];
 if(!a.speeds.length&&!b.speeds.length)return [0];
 const speeds=a.speeds.length?a.speeds:b.speeds;
 return speeds.filter(s=>!b.speeds.length||b.speeds.includes(s)).sort((x,y)=>y-x);
}
export function links(racks){
 return racks.flatMap(r=>r.items.flatMap(i=>i.patchLeads||[]));
}
export function validatePlan(racks,models){
 const loads=new Map();
 const occupied=new Set(),labels=new Set(),ids=new Set();
 const map=inventory(racks,models);
 for(const r of racks)for(const item of r.items){
  shelf(item);
  Mpic.validate(item.model,item.boards,item.mPic);
  checkBoards(item.model,item.boards,true,item.x4);
  if(item.patchLeads!==undefined&&!Array.isArray(item.patchLeads))throw Error('รายการสายไม่ถูกต้อง');
  for(const l of item.patchLeads||[]){
   if(l.a?.device!==item.id||!l.id||typeof l.id!=='string'||ids.has(l.id))throw Error('รหัสสายไม่ถูกต้อง');
   ids.add(l.id);
   const label=typeof l.label==='string'&&l.label.trim().toUpperCase();
   if(!label||label.length>42||labels.has(label))throw Error('กำหนดรหัสสายไม่ซ้ำกัน ยาวไม่เกิน 42 ตัวอักษร');
   labels.add(label);
   if(!/^#[a-f0-9]{6}$/i.test(l.color)||!['left','right'].includes(l.path)||!Number.isFinite(l.slack)||l.slack<0||l.slack>20)throw Error('ตรวจสี แนวเดินสายและความยาวเผื่อ');
   const a=resolveEnd(map,l.a),b=resolveEnd(map,l.b);
   if(a.item.id===b.item.id)throw Error('เลือกปลายคนละอุปกรณ์');
   if(!compatible(a.port,b.port,l.medium).includes(l.speed))throw Error(connectionIssue(a.port,b.port,l.medium)||'ความเร็วที่เลือกไม่ตรงกับพอร์ตทั้งสองด้าน');
   const issue=opticIssue(a.port,b.port,l);if(issue)throw Error(issue);
   for(const end of [a,b]){
    if(occupied.has(end.key))throw Error(end.port.name+' หรือช่อง Combo เดียวกันถูกใช้แล้ว');
    occupied.add(end.key);
    const card=cards[end.port.sku];
    if(card?.limit){
     const key=JSON.stringify([end.item.id,end.port.slot]);
     const load=(loads.get(key)||0)+l.speed;
     if(load>card.limit)throw Error(end.item.name+' · Slot '+end.port.slot+' · เกิน '+rate(card.limit)+' ในผังนี้ · '+card.note);
     loads.set(key,load);
    }
   }
  }
 }
 return map;
}
export function describe({rack,item,port}){
 return rack.id+' / U'+item.u+' · '+item.name+' · '+port.name;
}
export function editLink(racks,id,lead){
 for(const rack of racks)for(const item of rack.items){
  // Keep the routing lane and the neighbouring cables steady on an in-place edit.
  const index=item.patchLeads?.findIndex(l=>l.id===id)??-1;
  if(index>=0&&lead?.a.device===item.id){item.patchLeads[index]=lead;continue}
  if(index>=0)item.patchLeads.splice(index,1);
  if(lead&&lead.a.device===item.id)(item.patchLeads??=[]).push(lead);
 }
}
export function trimLinks(racks){
 const present=new Set(racks.flatMap(r=>r.items.map(i=>i.id)));
 for(const r of racks)for(const item of r.items)if(item.patchLeads)
  item.patchLeads=item.patchLeads.filter(l=>present.has(l.b.device));
}

export function changeBoards(racks,models,device,boards,profile,mPic){
 const item=racks.flatMap(r=>r.items).find(i=>i.id===device);
 if(!item)throw Error('ไม่พบอุปกรณ์ในตู้');
 const tag=boards==null||mPic===null?undefined:mPic??item.mPic;
 Mpic.validate(item.model,boards,tag);
 const x4=profile===undefined&&X4.isObserved(item.x4)?X4.inventoryProfile(boards,item.x4):profile===undefined?item.x4:profile;
 checkBoards(item.model,boards,Array.isArray(boards)&&boards.every((sku,i)=>!legacyBoard(item.model,sku)||sku===item.boards?.[i]),x4);
 const model=models.find(m=>m.id===item.model);
 const available=new Set(interfaces(model,{...item,boards,x4}).map(p=>p.id));
 // A draft can remove then replace a PIC before Save. The new adapter
 // must never silently inherit a live link with the same diagram index.
 for(const p of X4.picRows(item.boards)){
  const parent=X4.carrier(item.boards[p.slot-1]);
  const target=boards?.[p.slot-1];
  if(X4.parts(target)?.[p.pic]!==p.type||parent&&X4.carrier(target)!==parent||p.spec&&X4.picSpec(target,p.pic)!==p.spec)
   for(let n=1;n<=p.count;n++)available.delete('pic-'+p.slot+'-'+p.pic+'-'+n);
 }
 const blocked=links(racks).filter(l=>[l.a,l.b].some(e=>e.device===device&&!available.has(e.port)));
 if(blocked.length)throw Error('ย้ายหรือถอดสาย '+blocked.map(l=>l.label).join(', ')+' ก่อนเปลี่ยนการ์ดที่ใช้งานอยู่');
 if(item.model===X4.model)item.x4={...(x4||X4.reference)};
 if(tag)item.mPic=tag;else delete item.mPic;
 if(boards)item.boards=boards.slice();else delete item.boards;
}
