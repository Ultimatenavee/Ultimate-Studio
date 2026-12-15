import {fromBayface} from './rack-placement.js';
import {openPatchStudio} from './patch-ui.js';
import {devices} from './data.js';

// Apply only the card edit to the live project. Leave rack coordinates, line
// labels, inventory notes and all unrelated Bayface fields untouched.
export function editRackCards(id,pick){
 const app=window.NOAH_APP;
 const project=app.getProject(),before=project.bayface;
 const racks=fromBayface(before,devices);
 const index=racks.findIndex(r=>r.items.some(i=>i.id===id));
 if(index<0)throw Error('กรุณาเลือกอุปกรณ์อีกครั้ง');
 if(pick&&(pick.project!==project.id||pick.id!==id||before.items.find(i=>i.id===id)?.boards?.[pick.slot-1]!==pick.sku))
  throw Error('การ์ดเปลี่ยนแล้ว กรุณาเลือกอีกครั้ง');
 let expected=JSON.stringify(before);
 const editor={update(next){
  const current=app.getProject();
  if(project.id!==current.id||expected!==JSON.stringify(current.bayface))throw Error('Project เปลี่ยนแล้ว กรุณาเปิดผังการ์ดใหม่');
  const data=structuredClone(current.bayface);
  const target=data.items.find(i=>i.id===id),source=next[index].items.find(i=>i.id===id);
  for(const key of ['boards','x4','mPic','cards','slotMode','subrackId']){
   if(source[key]===undefined)delete target[key];else target[key]=structuredClone(source[key]);
  }
  const clean=window.NOAH_BAYFACE_MODEL.validate(data,new Set(app.getCatalog().map(m=>m.id)));
  app.transaction(p=>{p.bayface=clean});
  expected=JSON.stringify(app.getProject().bayface);
  racks.splice(0,racks.length,...next);
  window.NOAH_BAYFACE.onRender();
  if(window.NOAH_EDITOR.saveLocal()===false)throw Error('แก้ไขแล้ว แต่บันทึกในเครื่องไม่ได้ กรุณาดาวน์โหลด Project');
  return true;
 }};
 openPatchStudio({racks,editor,selected:index,initialTab:'boards',initialDevice:id,boardOnly:true,removeSlot:pick?.slot});
}
