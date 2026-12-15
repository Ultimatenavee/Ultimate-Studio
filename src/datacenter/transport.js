import {iuMap,bindIU} from './iu-picker.js';
import '../../web/bayface-accessories.js';
import '../../web/bayface-model.js';
const host=typeof window==='undefined'?globalThis:window;
const rules=host.NOAH_BAYFACE_MODEL;
export const transport=id=>host.NOAH_DWDM_CHASSIS.find(p=>p.id===id);
export function shelf(item){
 const profile=transport(item.model||item.accessoryId);
 if(!profile)return;
 const fields=rules.chassisFields({...item.original,...item,kind:'dwdm',height:item.size??item.height},profile);
 return {profile,fields,slots:rules.slotMap(profile,fields)};
}
export function placeIU(item,board,target){
 const {profile,fields}=shelf(item);
 const card=rules.cardPlacement(profile,fields,board,target);
 if(!card)throw Error('IU ไม่ตรงกับบอร์ด หรือพื้นที่ครึ่งบนและล่างไม่ว่าง');
 const updated={...fields,cards:[...fields.cards,card]};
 Object.assign(item,shelf({...item,...updated}).fields);
}
export function relocateIU(item,from,board,target){
 const {fields}=shelf(item);
 if(from&&!fields.cards.some(c=>c.slot===from&&c.board===board))throw Error('การ์ดต้นทางเปลี่ยนไป');
 // Commit once after validating both halves. A failed move leaves the original intact.
 const draft={...item,...fields,cards:fields.cards.filter(c=>c.slot!==from)};
 placeIU(draft,board,target);
 Object.assign(item,shelf(draft).fields);
}
export function editShelf({item,header,article,save,selectDevice,esc}){
 const {fields,profile,slots}=shelf(item);
 const refs=profile.referenceCards.filter(r=>r.code);
 const actions=new Map();
 const entries=slots.map(({slot})=>{
  const current=fields.cards.find(c=>c.slot===slot);
  const options=refs.filter(r=>rules.cardPlacement(profile,fields,r.code,slot));
  actions.set(slot,{current,options});
  return '<label>IU '+slot+(current?.full?' · เต็มช่อง':'')+
   '<select data-iu="'+slot+'" '+(!current&&!options.length?'disabled':'')+'>'+
   (current?'<option selected>'+esc(current.board)+'</option><option value="">ถอดการ์ด</option>':
   '<option value="">ว่าง</option>'+options.map(r=>'<option value="'+r.code+'">'+r.code+'</option>').join(''))+'</select></label>';
 });
 article.innerHTML=header+'<p>OptiX OSN 9800 · '+profile.slotLayout+' · '+fields.cards.length+' การ์ด</p>'+
  '<div class="iu-actions"><label>Subrack ID <input id="iuIdentity" maxlength="32" value="'+esc(fields.subrackId)+'"></label><button id="iuIdSave">บันทึก ID</button></div>'+
  '<p>ใช้ผัง IU ของ Bayface · บันทึกเมื่อเลือกช่อง · ยังไม่ยืนยันพอร์ต คลื่น และกำลังแสง</p>'+
  (profile.slotLayout==='M12'?'<label>ช่องกลาง<select id="iuMode"><option value="service">IU13</option><option value="control">IU71 / IU72</option></select></label>':'')+
  iuMap({slots,profile,fields,esc})+'<h3>เลือกการ์ดรายช่อง</h3><div class="patch-grid">'+entries.join('')+'</div><p><a target="_blank" rel="noopener" href="'+profile.slotSource+'">ผังอ้างอิง ↗</a> · '+refs.map(r=>r.source?'<a target="_blank" rel="noopener" href="'+esc(r.source)+'">'+r.code+' (ผู้จำหน่าย)</a>':r.code).join(' · ')+'</p>';
 article.querySelector('#peDevice').onchange=selectDevice;
 const mode=article.querySelector('#iuMode');
 if(mode)mode.value=fields.slotMode;
 const commit=mutate=>save(next=>{
  const device=next.flatMap(r=>r.items).find(i=>i.id===item.id);
  Object.assign(device,shelf(device).fields);mutate(device);Object.assign(device,shelf(device).fields);
 },'บันทึกแผน IU แล้ว','boards');
 bindIU({article,profile,fields,commit,rules,relocate:relocateIU});
 article.querySelector('#iuIdSave').onclick=()=>{
  const value=article.querySelector('#iuIdentity').value.trim();
  commit(device=>{device.subrackId=value});
 };
 if(mode)mode.onchange=()=>{
  const value=mode.value;mode.value=fields.slotMode;
  commit(device=>{device.slotMode=value});
 };
 for(const el of article.querySelectorAll('[data-iu]'))el.onchange=()=>{
  const slot=+el.dataset.iu,board=el.value;el.selectedIndex=0;
  commit(device=>{
   if(actions.get(slot).current)device.cards=device.cards.filter(c=>c.slot!==slot);
   else placeIU(device,board,slot);
  });
 };
}
// Approximate drawing coordinates only. No network endpoints are implied.
export function shelfPlates(item,includeBlanks=false){
 if(!item||!transport(item.model||item.accessoryId))return [];
 const {profile,fields,slots}=shelf(item),small=profile.slotLayout==='M12';
 const result=[];
 for(const s of slots){
  const c=fields.cards.find(c=>c.slot===s.slot);
  if(!includeBlanks&&!c)continue;
  const img=c&&profile.referenceCards.find(r=>r.code===c.board)?.image;
  const plate={img,blank:!c,slot:s.slot};
  if(s.box){
   const [x,y,w,h]=s.box;
   result.push({...plate,x:(x+w/2)/917,y:(y+h/2)/651,w:w/917,h:h/651});continue;
  }
  const step=small?.67:.61;
  result.push({...plate,x:(small?.135:.098)+s.col*.061,y:(small?.264:.188)+(s.row+s.rows/2)*step/2,w:.059,h:s.rows*step/2-.006});
 }
 return result;
}
