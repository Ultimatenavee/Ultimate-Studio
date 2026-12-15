import {nokiaNotice} from './nokia-cards.js';
import {picIssue,picNote,Mpic,mPanel} from './m-series.js';
import {opticForm,bindOptics,opticName} from './optical-plan.js';
import {devices,racks} from './data.js';
import {mountPicPicker,picSummary,x4Panel,x4Selection,renderX4Choices} from './x4-selector.js';
import {X4,serviceOptions,slotCount,displayCode,frames,cards,bom,slotPosition,plateFile,legacyBoard} from './pe-boards.js';
import {inventory,links,resolveEnd,media,compatible,rate,mediumIssue,connectionIssue,changeBoards,validatePlan,editLink} from './patch-plan.js';
import {exportScope} from './rack-export.js';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opt=(v,t,sel=false)=>`<option value="${esc(v)}" ${sel?'selected':''}>${esc(t)}</option>`;
const title=u=>u.rack.id+' · U'+u.item.u+' · '+u.item.name;
const rackOptions=index=>racks.map((r,i)=>opt(i,r.id+' · '+r.name,i===index)).join('');
const slotName=(f,n)=>(n>=f.count?'RP / '+f.control:f.family)+' '+(n+1);
const role=sku=>sku.startsWith('X4-')?sku:displayCode(sku);
const preview=sku=>'<span aria-hidden="true" class="dc-pcb pe-photo '+(sku.startsWith('CR5D0SRU')||sku==='CR5D00LEXF76'||sku==='CR5D0E2NC75'?'tall':'')+'"><img src="'+plateFile(sku)+'" draggable="false" alt=""></span>';

export function mountDesignTools({editor,getScene,selected,showRack,inspect,hidePanels}){
 const $=id=>document.getElementById(id),stage=$('stage'),host=$('viewport');
 const dock=document.createElement('section');
 dock.id='dcDesigner';dock.hidden=true;dock.setAttribute('aria-label','อุปกรณ์และสาย');
 dock.innerHTML='<header><div><small id="dcToolKind"></small><h2 id="dcToolTitle"></h2></div><button id="dcToolFold" aria-controls="dcToolBody" aria-expanded="true">ย่อ</button><button id="dcToolClose" aria-label="ปิดแผง">✕</button></header><div id="dcToolBody"></div><output id="dcToolStatus" role="status" aria-live="polite"></output>';
 const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg');
 overlay.id='dcTargets';overlay.setAttribute('aria-hidden','true');
 const hint=document.createElement('div');
 hint.id='dcCableHint';hint.hidden=true;hint.setAttribute('role','status');
 stage.append(dock);host.append(overlay,hint);
 function hoverCable(lead){
  hint.hidden=!lead;
  hint.textContent=lead?lead.label+' · '+media[lead.medium].name.split(' · ')[0]+' · '+rate(lead.speed)+'　คลิกเพื่อจัดการ':'';
  if(lead)hint.style.borderLeftColor=lead.color;
 }
 async function cable(ids){
  if(saving||document.querySelector('dialog[open]'))return;
  hoverCable(null);
  const scene=getScene();scene.pauseWalkInput();
  try{
   const {openPatchStudio}=await import('./patch-ui.js');
   if(scene!==getScene()||scene.currentArea()!=='datacenter')return;
   openPatchStudio({scene,editor,selected:selected(),initialCables:ids});
  }catch(error){scene.focusWalkInput();throw error}
 }
 const body=$('dcToolBody'),status=$('dcToolStatus');
 let mode='',unitID='',held=null,picked=-1,saving=false,wire=null,map,lastProjection='',drag=null;
 const active=()=>!!mode;
 const tell=(message='',fault=false)=>{status.textContent=message;status.classList.toggle('fault',fault)};
 function fold(mini){
  dock.classList.toggle('folded',mini);
  $('dcToolFold').setAttribute('aria-expanded',String(!mini));
  $('dcToolFold').textContent=mini?'ขยาย':'ย่อ';
 }
 $('dcToolFold').onclick=()=>fold(!dock.classList.contains('folded'));
 function reveal(el){
  if(!el)return;
  const rect=body.getBoundingClientRect(),top=el.getBoundingClientRect().top;
  if(top<rect.top||top>rect.bottom-150)body.scrollTop+=top-rect.top-8;
 }
 function close(){
  cancelDrag();down=null;mode='';unitID='';held=wire=null;picked=-1;lastProjection='';
  overlay.replaceChildren();body.replaceChildren();dock.hidden=true;delete document.body.dataset.dcTool;
  $('cablingOpen')?.setAttribute('aria-expanded','false');
  getScene()?.focusWalkInput();
 }
 function open(next){
  if(editor.isPlacing())editor.cancel();
  getScene()?.pauseWalkInput();hidePanels();
  mode=next;fold(false);body.scrollTop=0;dock.hidden=false;document.body.dataset.dcTool=next;
  $('cablingOpen')?.setAttribute('aria-expanded',String(mode==='wire'));
  $('dcToolKind').textContent=mode==='wire'?'DATACENTER   /   PATCHING':'HUAWEI   /   PE';
  unitID='';held=null;picked=-1;lastProjection='';tell();
 }
 $('dcToolClose').onclick=close;
 document.addEventListener('keydown',e=>{
  if(!active()||document.querySelector('dialog[open]'))return;
  if(mode==='pe'&&e.key==='Delete'){
   if(e.target.closest('[data-flex-picker],input,select,textarea,[contenteditable=true]'))return;
   e.preventDefault();e.stopImmediatePropagation();
   if(!saving&&!drag&&!e.repeat&&!e.isComposing&&!e.ctrlKey&&!e.altKey&&!e.metaKey)remove(picked);
   return;
  }
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(held)resetCard();else close()}
 },true);
 for(const id of ['toggleLibrary','toggleInspector','walkLibrary','walkInspector','exitRackView']){
  $(id)?.addEventListener('click',()=>{if(active())close()},true);
 }
 $('rackExportToBayface').onclick=()=>exportDesign();
 async function downloadSheet(index,format,output,root){
  const buttons=root.querySelectorAll('[data-rack-sheet]');
  buttons.forEach(b=>b.disabled=true);
  output.textContent='กำลังสร้างรายงาน…';
  try{
   const {exportSheet}=await import('./rack-sheet.js');
   const pages=await exportSheet(racks,index,format);
   output.textContent='ส่งออก '+pages+' หน้าแล้ว'+(format==='png'&&pages>1?' · รวม PNG เป็น ZIP':'');
  }catch(e){output.textContent=e.message}
  finally{buttons.forEach(b=>b.disabled=false)}
 }
 const sheetButtons=(root,index,output)=>root.querySelectorAll('[data-rack-sheet]').forEach(b=>{
  b.onclick=()=>downloadSheet(index(),b.dataset.rackSheet,output,root);
 });
 sheetButtons($('rackFiles'),selected,$('editStatus'));
 const lookup=()=>inventory(racks,devices);
 async function apply(mutate,message){
  if(saving)return false;
  saving=true;dock.setAttribute('aria-busy','true');
  try{
   const next=structuredClone(racks);mutate(next);validatePlan(next,devices);
   if(!await editor.update(next,message))throw Error('บันทึกไม่ได้ กรุณาตรวจสถานะการจัดตู้');
   return true;
  }catch(e){tell(e.message,true);return false}
  finally{saving=false;dock.removeAttribute('aria-busy')}
 }
 function rebuild(){
  if(!active())return;
  map=lookup();lastProjection='';overlay.replaceChildren();
  const u=map.get(unitID);
  if(mode==='pe'){
   if(!u||!frames[u.item.model])return close();
   pePanel(u);
  }else{
   for(const side of ['a','b'])if(wire[side]){
    try{resolveEnd(map,wire[side])}catch{wire[side]=null;if(side==='a')wire.b=null}
   }
   if(unitID&&!u)unitID='';
   wirePanel();
  }
  frame(getScene()?.deviceProjection);
 }
 function refresh(){if(active()&&!saving)rebuild()}
 function openPE(u){
  open('pe');unitID=u.item.id;
  showRack(u.ri,false);editor.select(u.item);
  if(!u.item.boards)tell('ใช้ Interface List เดิมอยู่ · วางการ์ดใบแรกเพื่อเริ่มชุดการ์ดใหม่');
 }
 function pick(index,u){
  if(saving)return true;
  const item=racks[index]?.items.find(i=>i.u===u);
  if(mode==='wire'){
   if(!item){wire.ri=index;unitID='';rebuild();tell('เลือกเครื่องในตู้ '+racks[index].id+' หรือแตะที่หน้าอุปกรณ์');return true}
   chooseUnit(item.id);return true;
  }
  if(item?.model?.startsWith('huawei-osn9800-')){
   close();
   import('./patch-ui.js').then(({openPatchStudio})=>openPatchStudio({scene:getScene(),editor,selected:index,initialTab:'boards',initialDevice:item.id}));
   return true;
  }
  if(item&&frames[item.model]){
   const info=lookup().get(item.id);
   if(unitID!==item.id||mode!=='pe')openPE(info);
   else tell('เลือกการ์ดทางซ้ายแล้วแตะสล็อตบนแชสซี');
   return true;
  }
  if(mode==='pe')close();
  return false;
 }
 function pePanel(u){
  const {item,model}=u,f=frames[item.model],installed=item.boards||Array(slotCount(f)).fill('');
  $('dcToolTitle').textContent=model.name;
  const slot=(sku,i)=>{
   const pos=slotPosition(item.model,i),rp=i>=f.count;
   return `<button data-pe-slot="${i}" class="dc-slot ${rp?'rp':''}" style="left:${(pos.x-pos.w/2)*100}%;top:${(pos.y-pos.h/2)*100}%;width:${pos.w*100}%;height:${pos.h*100}%" title="${slotName(f,i)} · ${sku?cards[sku].label:'ว่าง'}" aria-label="${slotName(f,i)} ${sku?role(sku):'ว่าง'}" draggable="${!!sku}"><b>${i+1}</b>${sku?preview(sku):rp?f.control:''}</button>`;
  };
  const picker=item.model===X4.model?'<div data-flex-picker></div>':'';
  const bindPics=()=>mountPicPicker(body,installed,item.x4,(next,message)=>{
   if(!saving&&unitID===item.id)change(next,message);
  },tell,item.id);
  if(X4.isObserved(item.x4)){
   const available=X4.snapshot(item.x4).boards.filter((sku,i)=>sku&&!installed[i]&&!X4.parts(sku));
   body.innerHTML=`<div class="dc-line"><b>${esc(title(u))}</b><button data-action="inspect">360°</button></div>
    ${picker}${picSummary(installed,item.x4)}
    <div class="dc-note">เลือกการ์ดแล้วกด Delete หรือถอดการ์ด · บันทึกทันที</div>
    <div class="dc-chassis" data-model="${item.model}">${installed.map(slot).join('')}</div>
    <div class="dc-drop" id="peRemove"><span id="peSelected"></span><button data-action="remove">ถอดการ์ด</button></div>
    ${[...new Set(available)].map(sku=>'<button class="dc-board" data-pe-card="'+sku+'" draggable="true">'+preview(sku)+'<span>'+cards[sku].label+'</span><b>+</b></button>').join('')}
    <button data-action="planX4">จัดการการ์ดในแบบร่าง</button>
    ${!X4.hasElabel(item.x4)?'<button data-action="sampleX4">ใช้ผังตัวอย่าง X4 · eLabel</button>':''}
    <button data-action="wire">ต่อสาย · ${u.ports.length} พอร์ตจำลอง</button>
    ${x4Panel(item)}`;
   bindPics();updateSlots();return;
  }
  const available=sku=>installed.some((old,i)=>!old&&(i<f.count?serviceOptions(item.model):f.processors).includes(sku)&&!picIssue(item.model,sku,i))&&
    !(item.model===X4.model&&(X4.issue(item.x4||X4.reference,sku)||cards[sku].placeholder&&f.options.includes(sku)));
  const asset=sku=>`<button class="dc-board" data-pe-card="${sku}" draggable="true" aria-pressed="false">${preview(sku)}<span><strong>${cards[sku].label}</strong><small>${displayCode(sku)} · ${bom[role(sku)]||f.family} ${picNote(item.model,sku)}${esc(cards[sku].note||'')}</small></span><b>+</b></button>`;
  body.innerHTML=`<div class="dc-line"><span>${esc(title(u))}</span><button data-action="inspect">360°</button></div>
   <div class="dc-line"><b>${u.ports.length} พอร์ต</b><span>${item.boards?installed.filter(Boolean).length+' การ์ด':'Interface List เดิม'}</span><button data-action="wire">ต่อสาย</button></div>
   ${Mpic.lookup(item.model)?'<button data-action="planX4">จัดการการ์ด / ใช้ตัวอย่าง PIC Status</button>':''}
   ${item.model===X4.model?'<button data-action="sampleX4">ใช้ผังตัวอย่าง X4 · eLabel</button>':''}
   ${picker}${picSummary(installed,item.x4)}${x4Panel(item,true)}
   ${f.cells?'<small>'+esc(nokiaNotice(item.model,installed))+'</small>':''}
   ${item.model===X4.model?'<label>ค้นหาการ์ดที่ติดตั้งได้<input type="search" id="boardQuery" placeholder="CR8D… / 0305…"></label><small>เฉพาะช่องว่างที่ตรงกับชุด SFU และเวอร์ชัน</small>':''}
   <div class="dc-chassis" data-model="${item.model}">${installed.map(slot).join('')}</div>
   <div class="dc-drop" id="peRemove"><span id="peSelected">ลากการ์ดมาที่นี่เพื่อถอด</span><button data-action="remove">ถอด</button></div>
   <div class="dc-line" style="display:${f.control?'':'none'}"><b>RP · ${f.control}</b><span>${installed.slice(f.count).filter(Boolean).length} / 2</span></div>
   ${f.processors.filter(available).map(asset).join('')}
   <div class="dc-line"><b>Interface · ${f.family}</b><span>${installed.slice(0,f.count).filter(Boolean).length} / ${f.count}</span></div>
   ${serviceOptions(item.model).filter(available).map(asset).join('')}
   ${item.mPic?mPanel(item.model,installed):''}
   <div class="dc-line"><button data-action="preset">คืน Interface List</button><a href="${f.source}" target="_blank" rel="noopener">อ้างอิงสล็อต ↗</a></div>
   <details><summary>รุ่นและเอกสารผู้ผลิต ↗</summary><p>ตรวจรุ่นซอฟต์แวร์และชุดควบคุมก่อนสั่งซื้อ</p>${[...new Set([...f.processors,...f.options].filter(available).map(role))].map(sku=>`<a target="_blank" rel="noopener" href="${cards[sku].url}">${displayCode(sku)} ${bom[sku]||""} ↗</a>`).join(' · ')}</details>
   <div class="dc-note">ลากหรือแตะการ์ดแล้วเลือกช่องในผังหรือบนตู้ 3D</div>`;
  bindPics();renderX4Choices(body);updateSlots();
  const query=body.querySelector('#boardQuery');
  if(query)query.oninput=()=>{for(const button of body.querySelectorAll('[data-pe-card]')){
   button.style.display=button.textContent.toUpperCase().includes(query.value.trim().toUpperCase())?'':'none';
  }};
  if(installed.some(sku=>legacyBoard(item.model,sku)))tell('ผังเดิมมี IPU-480 สำหรับ M8 · ถอดและเลือก IPU-2T สำหรับ M14',true);
  else if(f.control&&item.boards&&!installed.slice(f.count).some(Boolean))tell('ยังไม่มีการ์ดควบคุม '+f.control+' · ผังนี้เป็นแบบร่าง');
 }
 function canPlace(i){
  const item=map.get(unitID)?.item,f=frames[item?.model];
  if(X4.isObserved(item?.x4))return !!held&&!item.boards[i]&&X4.snapshot(item.x4).boards[i]===held.sku;
  return !!f&&!!held&&!picIssue(item.model,held.sku,i)&&!(item.model===X4.model&&X4.issue(item.x4||X4.reference,held.sku))&&!item.boards?.[i]&&(i<f.count?serviceOptions(item.model):f.processors).includes(held.sku);
 }
 function updateSlots(){
  const item=map.get(unitID).item,f=frames[item.model],sku=item.boards?.[picked];
  for(const b of body.querySelectorAll('[data-pe-card]'))b.setAttribute('aria-pressed',String(b.dataset.peCard===held?.sku));
  for(const b of body.querySelectorAll('[data-pe-slot]')){
   const i=+b.dataset.peSlot;
   b.classList.toggle('can-place',canPlace(i));b.classList.toggle('chosen',i===picked);
   b.classList.toggle('installed',!!item.boards?.[i]);
  }
  $('peSelected').textContent=sku?slotName(f,picked)+' · '+role(sku):'ลากการ์ดมาที่นี่เพื่อถอด';
  body.querySelector('[data-action=remove]').disabled=!sku;
  lastProjection='';frame(getScene()?.deviceProjection);
 }
 function resetCard(){held=null;picked=-1;tell('เลือกการ์ดเพื่อเริ่มวาง');updateSlots()}
 function hold(sku,from=-1){
  if(mode!=='pe'||!cards[sku])return;
  if(X4.parts(sku))return tell('จัดการแผงแม่และ PIC ในส่วน LPUF ด้านบน');
  const item=map.get(unitID)?.item;
  const reason=item?.model===X4.model&&!X4.isObserved(item.x4)&&X4.issue(item.x4||X4.reference,sku);
  if(reason){tell(reason,true);return}
  held={sku,from};picked=from;updateSlots();
  const slots=[...body.querySelectorAll('.can-place')].map(el=>+el.dataset.peSlot+1);
  tell(slots.length?'เลือกช่องสีเขียว · '+slots.join(', '):'ไม่มีช่องว่างที่รองรับการ์ดนี้',!slots.length);
 }
 async function change(boards,message,profile){
  const id=unitID; // Keep the original device across asynchronous updates.
  if(await apply(next=>changeBoards(next,devices,id,boards,profile),message)&&active()&&unitID===id){
   picked=-1;held=null;tell(message);rebuild();
  }
 }
 function remove(i){
  const item=map.get(unitID)?.item;
  if(!item?.boards?.[i])return;
  const next=item.boards.slice();next[i]='';change(next,'ถอดการ์ดจาก Slot '+(i+1)+' แล้ว');
 }
 function place(i){
  const item=map.get(unitID).item,f=frames[item.model];
  if(!held){
   picked=i;updateSlots();
   if(item.model===X4.model&&i<4){
    const button=body.querySelector('[data-lpuf-slot="'+(i+1)+'"]');
    if(button&&!button.disabled){button.click();reveal(body.querySelector('[data-flex-picker]'))}
   }
   tell(item.boards?.[i]?cards[item.boards[i]].label+' · กด Delete หรือถอดการ์ด':'ช่อง '+slotName(f,i)+' ว่าง · เลือกการ์ดที่จะใส่');return;
  }
  if(i<0||i>=slotCount(f))return;
  if(item.boards?.[i])return tell('Slot '+(i+1)+' มีการ์ดอยู่แล้ว เลือกถอดก่อนใส่ใบใหม่',true);
  if(item.model===X4.model&&!X4.isObserved(item.x4)){const problem=X4.issue(item.x4||X4.reference,held.sku);if(problem)return tell(problem,true)}
  if(!canPlace(i)&&item.mPic)return tell('เลือกช่องที่มีกรอบสีเขียว',true);
  if(!canPlace(i)&&X4.isObserved(item.x4))return tell('ใส่ได้เฉพาะตำแหน่งที่พบใน display device',true);
  if(!canPlace(i))return tell(picIssue(item.model,held.sku,i)||slotName(f,i)+' รับเฉพาะการ์ด '+(i<f.count?f.family+' สำหรับพอร์ต':'ควบคุม '+f.control),true);
  const next=item.boards?.slice()||Array(slotCount(f)).fill('');
  if(held.from>=0)next[held.from]='';
  next[i]=held.sku;
  change(next,role(held.sku)+' → '+slotName(f,i));
 }
 function startWire(source=''){
  open('wire');wire={medium:'cat6a',a:null,b:null,ri:selected(),color:media.cat6a.color};
  rebuild();
  if(source){
   const u=map.get(source);
   if(u&&!u.ports.some(p=>p.connector==='RJ45')){wire.medium='os2';wire.color=media.os2.color}
   chooseUnit(source);
  }
 }
 const speedText=p=>p.speeds.length?p.speeds.map(rate).join(' / '):'Passive';
 function describeEnd(end){
  if(!end)return '';
  const u=resolveEnd(map,end);
  return `<strong>${esc(title(u))}</strong><small>${esc(u.port.name)} · ${esc(u.port.connector)}</small>`;
 }
 function wirePanel(){
  $('dcToolTitle').textContent='เดินสายบนตู้';
  const {a,b,medium}=wire,choosing=!a?'A':!b?'B':'',unit=map.get(unitID);
  const list=links(racks);
  let n=1;while(list.some(l=>l.label.toUpperCase()==='DC-'+String(n).padStart(4,'0')))n++;
  const choices=[...map.values()].filter(u=>u.ri===wire.ri).sort((a,b)=>b.item.u-a.item.u);
  const end=(letter,value)=>`<button class="dc-end" data-end="${letter}" aria-pressed="${choosing===letter}"><i>${letter}</i><span>${value?describeEnd(value):letter==='A'?'แตะเครื่องต้นทาง':'แตะเครื่องปลายทาง'}</span>${value?'×':''}</button>`;
  const mediaBtns=Object.entries(media).map(([key,m])=>`<button data-medium="${key}" style="--lead:${m.color}" aria-pressed="${medium===key}"><i></i>${m.name.split(' · ')[0]}<small>${m.name.split(' · ')[1]}</small></button>`).join('');
  body.innerHTML=`<div class="dc-media">${mediaBtns}</div>${end('A',a)}${end('B',b)}
   ${!b?`<div class="dc-pair">
    <label>ตู้ที่ต้องการดู<select id="dcWireRack">${rackOptions(wire.ri)}</select></label>
    <button data-action="goto">ดูหน้าตู้</button></div>
    <label>อุปกรณ์ ${choosing}<select id="dcWireDevice">${opt('','คลิกที่ตู้ 3D หรือเลือกที่นี่')}${choices.map(u=>opt(u.item.id,'U'+u.item.u+' · '+u.item.name,u.item.id===unitID)).join('')}</select></label>
    <div id="dcPortList"></div>`:
    `<div class="dc-pair"><label>ป้ายสาย A / B<input id="dcWireLabel" maxlength="42" value="DC-${String(n).padStart(4,'0')}"></label>
    <label>ความเร็วร่วม<select id="dcWireRate">${compatible(resolveEnd(map,a).port,resolveEnd(map,b).port,medium).map(v=>opt(v,rate(v))).join('')}</select></label></div>
    ${medium==="cat6a"?"":opticForm()}
    <details><summary>สีสาย · ราง · ระยะเผื่อ</summary><div class="dc-pair"><label>สีสาย<input id="dcWireColor" type="color" value="${wire.color}"></label><label>แนวราง<select id="dcWirePath"><option value="auto">อัตโนมัติ</option><option value="left">ซ้าย</option><option value="right">ขวา</option></select></label></div><label>เผื่อความยาว (ม.)<input id="dcSlack" min="0" max="20" step=".1" type="number" value="0.6"></label></details>
    <button id="dcConnect" class="dc-primary" data-action="connect">ต่อสายและติดป้าย</button>`}
   ${map.size<2?'<button class="dc-primary" id="patchLibrary" data-action="library">เปิด Device Library</button>':''}
   <div class="dc-line"><button data-action="form" id="dcWireForm">แบบฟอร์มเดิม</button><button data-action="register" id="dcRegister">สายและป้าย · ${list.length}</button></div>`;
  if(b){
   const side=getScene()?.suggestDuct?.(resolveEnd(map,a),resolveEnd(map,b))||'left';
   $('dcWirePath').options[0].textContent='อัตโนมัติ · '+(side==='right'?'ขวา':'ซ้าย');
   $('dcWirePath').dataset.suggested=side;
  }
  if(b&&medium!=='cat6a')bindOptics(body,()=>({left:resolveEnd(map,a).port,right:resolveEnd(map,b).port,medium,speed:+$('dcWireRate').value}));
  if(b)return tell(resolveEnd(map,a).ri===resolveEnd(map,b).ri?'เดินสายในตู้เดียวกัน':'เชื่อมระหว่างตู้ผ่านรางเหนือศีรษะ');
  if(!unit)return tell(map.size<2?'ติดตั้งอุปกรณ์ที่มีพอร์ตอย่างน้อย 2 เครื่อง':'เลือกชนิดสาย แล้วคลิกเครื่อง'+(a?'ปลายทาง B':'ต้นทาง A')+' ในฉาก 3D');
  if(!unit.ports.length){
   if(frames[unit.item.model])$('dcPortList').innerHTML='<button data-action="pe">เพิ่มการ์ด Interface</button>';
   return tell('เครื่องนี้ไม่มีพอร์ตเครือข่ายใน Interface List'+(frames[unit.item.model]?' · ใส่การ์ดก่อนต่อสาย':''),true);
  }
  const occupied=new Map();
  for(const l of list)for(const e of [l.a,l.b])occupied.set(resolveEnd(map,e).key,l.label);
  const rows=unit.ports.map(p=>{
   const used=occupied.get(resolveEnd(map,{device:unitID,port:p.id}).key);
   const reason=used?p.name+' หรือช่อง Combo เดียวกันใช้สาย '+used+' อยู่':
    a?connectionIssue(resolveEnd(map,a).port,p,medium):mediumIssue(p,medium);
   return {p,reason,used};
  }).sort((a,b)=>Number(!!a.reason)-Number(!!b.reason));
  const free=rows.filter(row=>!row.reason).length;
  $('dcPortList').innerHTML=`<div class="dc-line"><b>Interface · ${choosing}</b><span>${free} ใช้ได้ / ${rows.length}</span></div>
    <input id="dcPortSearch" type="search" aria-label="ค้นหา Interface" placeholder="ค้นหาพอร์ต หรือความเร็ว">
    <div class="dc-ports">${rows.map(({p,used,reason})=>`<button data-wire-port="${esc(p.id)}" class="${reason?'blocked':''}" title="${esc(reason)}"><span>${esc(p.name)}<small>${esc(p.connector)} · ${esc(speedText(p))}</small></span><b>${used?'ใช้แล้ว':reason?'ดูเหตุผล':'เลือก'}</b></button>`).join('')}</div>`;
  $('dcPortSearch').oninput=e=>{
   const q=e.target.value.toLowerCase().trim();
   for(const b of body.querySelectorAll('[data-wire-port]'))b.hidden=!b.textContent.toLowerCase().includes(q);
  };
  tell(free?'เลือกพอร์ต '+choosing+(medium==='cat6a'?' · RJ45':' · ตรวจโมดูล ชนิดไฟเบอร์ และระยะจริงก่อนติดตั้ง'):rows[0].reason,!free);
 }
 function chooseUnit(id){
  const unit=map.get(id);
  if(!unit)return;
  if(wire.a?.device===id&&!wire.b)return tell('A และ B ต้องเป็นคนละเครื่อง เลือกอุปกรณ์ปลายทางอื่น',true);
  if(wire.b){wire.a=null;wire.b=null}
  unitID=id;wire.ri=unit.ri;fold(false);rebuild();reveal($('dcPortList'));
 }
 function choosePort(id){
  const end={device:unitID,port:id},current=resolveEnd(map,end);
  const used=links(racks).find(l=>[l.a,l.b].some(e=>resolveEnd(map,e).key===current.key));
  if(used)return tell(current.port.name+' หรือช่อง Combo เดียวกันต่อกับ '+used.label+' อยู่ ถอดสายเดิมก่อน',true);
  const reason=wire.a?connectionIssue(resolveEnd(map,wire.a).port,current.port,wire.medium):mediumIssue(current.port,wire.medium);
  if(reason)return tell(reason,true);
  if(wire.a)wire.b=end;else wire.a=end;body.scrollTop=0;
  unitID='';rebuild();
 }
 async function connect(){
  const {a,b,medium}=wire;
  const lead={...body.querySelector('[data-optical]')?.read(),id:'lead-'+crypto.randomUUID(),a,b,medium,label:$('dcWireLabel').value.trim(),
   speed:+$('dcWireRate').value,color:$('dcWireColor').value,path:$('dcWirePath').value==='auto'?$('dcWirePath').dataset.suggested:$('dcWirePath').value,slack:$('dcSlack').valueAsNumber};
  const message='ต่อ '+lead.label+' · '+rate(lead.speed)+' แล้ว';
  if(await apply(next=>editLink(next,lead.id,lead),message)&&mode==='wire'){
   wire.a=null;wire.b=null;wire.color=lead.color;unitID='';rebuild();body.scrollTop=0;tell(message+' · เลือกต้นทางถัดไปได้เลย');
  }
 }
 function exportDesign(){
  if(!racks.length)return;
  close();getScene()?.pauseWalkInput();
  const modal=document.createElement('dialog');modal.id='dcExportSheet';
  modal.innerHTML=`<header><div><small>DATACENTER　 →　 BAYFACE</small><h2>ออกแบบตู้ต่อใน Bayface</h2></div><button data-cancel aria-label="ปิด">✕</button></header>
   <label>ตู้หลัก<select id="dcExportRack">${rackOptions(selected())}</select></label>
   ${editor.embedded?'':`<label>ขอบเขต<select id="dcExportScope"><option value="connected">ตู้หลักและทุกตู้ที่เชื่อมด้วยสาย</option><option value="populated">ทุกตู้ที่ติดตั้งอุปกรณ์แล้ว</option><option value="all">ทุกตู้ รวมตู้ว่าง</option></select></label>`}
   <label style="display:flex;gap:8px;align-items:center"><input id="dcShowWiring" type="checkbox" checked style="width:18px;height:18px;min-height:0">แสดงสายและป้ายกำกับใน Bayface</label>
   <div class="rack-files"><button data-rack-sheet="png">ภาพ PNG</button><button data-rack-sheet="pdf">รายงาน PDF</button></div>
   <small>ส่งออกตู้หลักพร้อมรายละเอียด · ภาพหลายหน้ารวมเป็น ZIP</small>
   <div id="dcTransferSummary"></div><p>${editor.embedded?'กลับไปแก้ไขตู้เดิมใน Project ที่เชื่อมอยู่':'เปิดแบบในโปรเจกต์ Studio ใหม่และบันทึกในเครื่อง · สูงสุด 24 ตู้'}</p>
   <button class="dc-primary" id="dcExportConfirm">${editor.embedded?'กลับไปยัง Bayface':'ส่งไป Bayface'} ↗</button><output role="alert"></output>`;
  stage.append(modal);
  const scope=()=>$('dcExportScope')?.value||'connected';
  const summary=()=>{
   const subset=exportScope(racks,+$('dcExportRack').value,scope()),items=subset.flatMap(r=>r.items);
   $('dcTransferSummary').innerHTML=`<b>${subset.length} ตู้ · ${items.length} อุปกรณ์ · ${items.flatMap(i=>i.boards||[]).filter(Boolean).length} การ์ด · ${links(subset).length} สาย</b>
    <div>${esc(subset.map(r=>r.id).join(' · '))}</div>`;
   $('dcExportConfirm').disabled=!subset.length;
  };
  modal.onchange=summary;modal.querySelector('[data-cancel]').onclick=()=>modal.close();
  modal.onclose=()=>{modal.remove();getScene()?.focusWalkInput()};
  $('dcExportConfirm').onclick=()=>{if(!editor.exportRack(scope(),+$('dcExportRack').value,$('dcShowWiring').checked))modal.querySelector('output').textContent=$('editStatus').textContent};
  sheetButtons(modal,()=>+$('dcExportRack').value,modal.querySelector('output'));
  summary();modal.showModal();
 }

 function frame(project){
  if(!mode||!project||!map)return;
  const ids=mode==='pe'?[unitID]:[wire.a?.device,wire.b?.device,unitID].filter(Boolean);
  const results=ids.map(id=>{
   const u=map.get(id);return u&&project(u.ri,id);
  });
  const stamp=results.map(p=>p?[...p(0,0),...p(1,1)].map(v=>Math.round(v*4)).join(','):'').join('|');
  if(stamp===lastProjection)return;
  lastProjection=stamp;
  const polygon=(p,x,y,w,h,attrs)=>`<polygon points="${[p(x,y),p(x+w,y),p(x+w,y+h),p(x,y+h)].map(pt=>pt.map(v=>v.toFixed(2)).join(',')).join(' ')}" ${attrs}/>`;
  let markup='';
  if(mode==='pe'&&results[0]){
   const p=results[0],item=map.get(unitID).item;
   for(let i=0;i<slotCount(frames[item.model]);i++){
    const s=slotPosition(item.model,i),cl=canPlace(i)?'can-place':picked===i?'chosen':item.boards?.[i]?'installed':'empty';
    markup+=polygon(p,s.x-s.w/2,s.y-s.h/2,s.w,s.h,`data-pe-slot="${i}" class="${cl}"`);
   }
  }
  if(mode==='wire'){
   for(const [i,p] of results.entries())if(p){
    const color=ids[i]===unitID?'#9fefdf':wire.color;
    markup+=polygon(p,0,0,1,1,`class="dc-endpoint" style="stroke:${color}"`);
   }
  }
  overlay.innerHTML=markup;
 }
 function cardSource(el){
  const sku=el?.closest?.('[data-pe-card]')?.dataset.peCard;
  if(sku&&!el.closest('[data-pe-card]').disabled)return {sku,from:-1};
  const from=el?.closest?.('[data-pe-slot]')?.dataset.peSlot;
  if(from!=null&&map.get(unitID)?.item.boards?.[+from])return {from:+from,sku:map.get(unitID).item.boards[+from]};
 }
 function target(el){return el?.closest?.('#peRemove,[data-pe-slot]')}
 function scrollDrag(x,y){
  const b=body.getBoundingClientRect();
  if(x<b.left||x>b.right||y<b.top-22||y>b.bottom+22)return;
  if(y<b.top+40)body.scrollTop-=24;
  if(y>b.bottom-40)body.scrollTop+=24;
 }
 function hover(el){
  const current=target(el);
  if(drag?.target===current)return;
  drag.target?.classList.remove('hover');drag.target=current;current?.classList.add('hover');
 }
 function drop(el){
  const dest=target(el),source=drag;
  cancelDrag();
  if(!dest||!source||mode!=='pe')return;
  if(dest.id==='peRemove'){
   if(source.from>=0)remove(source.from);else resetCard();
  }else place(+dest.dataset.peSlot);
 }
 function cancelDrag(){drag?.target?.classList.remove('hover');drag?.chip?.remove();drag=null}
 function begin(source){
  hold(source.sku,source.from);
  drag={...source};
 }
 stage.addEventListener('dragstart',e=>{
  if(mode!=='pe'||saving)return;
  const src=cardSource(e.target);if(!src)return;
  begin(src);e.dataTransfer.effectAllowed='copyMove';e.dataTransfer.setData('application/x-uts-pe',src.sku);
 },true);
 stage.addEventListener('dragover',e=>{
  if(!drag||drag.chip)return;
  e.preventDefault();e.stopPropagation();scrollDrag(e.clientX,e.clientY);hover(e.target);e.dataTransfer.dropEffect=drag.from<0?'copy':'move';
 },true);
 stage.addEventListener('drop',e=>{
  if(!drag||drag.chip)return;
  e.preventDefault();e.stopPropagation();drop(e.target);
 },true);
 document.addEventListener('dragend',()=>{if(drag&&!drag.chip)cancelDrag()},true);
 // Touch drags and drags from projected SVG targets use the same placement logic.
 let down=null,ignoreUntil=0;
 stage.addEventListener('pointerdown',e=>{
  if(mode!=='pe'||e.button!==0||saving||e.pointerType==='mouse'&&!overlay.contains(e.target))return;
  if(e.pointerType==='touch'&&e.target.closest('.dc-board')&&!e.target.closest('.dc-pcb'))return;
  const src=cardSource(e.target);
  if(src)down={src,x:e.clientX,y:e.clientY,pointer:e.pointerId};
 },true);
 window.addEventListener('pointermove',e=>{
  if(!down||down.pointer!==e.pointerId||mode!=='pe')return;
  if(!drag&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>6){
   stage.setPointerCapture(e.pointerId);begin(down.src);
   const chip=document.createElement('div');chip.className='dc-drag-chip';chip.textContent=role(down.src.sku);
   stage.append(chip);drag.chip=chip;
  }
  if(drag?.chip){
   e.preventDefault();e.stopPropagation();
   drag.chip.style.transform='translate('+e.clientX+'px,'+e.clientY+'px) translate(-50%,-150%)';
   scrollDrag(e.clientX,e.clientY);hover(document.elementFromPoint(e.clientX,e.clientY));
  }
 },{capture:true,passive:false});
 window.addEventListener('pointerup',e=>{
  if(down?.pointer!==e.pointerId)return;
  down=null;
  if(drag?.chip){ignoreUntil=performance.now()+260;e.preventDefault();e.stopPropagation();drop(document.elementFromPoint(e.clientX,e.clientY))}
 },true);
 window.addEventListener('pointercancel',()=>{down=null;if(drag?.chip)cancelDrag()},true);
 const clickSlot=e=>{if(mode==='pe'&&e.target.dataset.peSlot!=null&&!saving&&performance.now()>=ignoreUntil)place(+e.target.dataset.peSlot)};
 overlay.addEventListener('click',clickSlot);
 body.addEventListener('click',async e=>{
  if(saving||performance.now()<ignoreUntil)return;
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.peCard){
   if(held?.sku===d.peCard)return resetCard();
   hold(d.peCard);reveal(body.querySelector('.dc-chassis'));return;
  }
  if(d.peSlot!=null)return place(+d.peSlot);
  if(d.wirePort)return choosePort(d.wirePort);
  if(d.medium){
   if(d.medium===wire.medium)return;
   wire.medium=d.medium;wire.color=media[d.medium].color;
   const bad=wire.a&&mediumIssue(resolveEnd(map,wire.a).port,d.medium);
   if(bad){unitID=wire.a.device;wire.ri=map.get(unitID).ri;wire.a=wire.b=null}
   rebuild();if(bad)tell(bad,true);return;
  }
  if(d.end){
   if(d.end==='B'&&!wire.a)return tell('เลือกต้นทาง A ก่อน',true);
   if(d.end==='A')wire.a=null;
   wire.b=null;unitID='';rebuild();return;
  }
  const u=map.get(unitID);
  switch(d.action){
   case 'inspect':inspect(u.ri,u.item.u);break;
   case 'planX4':{
    const id=unitID;
    close();
    const {openPatchStudio}=await import('./patch-ui.js');
    openPatchStudio({scene:getScene(),editor,selected:selected(),initialTab:'boards',initialDevice:id});
    break;
   }
   case 'sampleX4':{
    const plan=X4.snapshot();
    change(plan.boards,'ใช้ผังตัวอย่าง X4 แล้ว',plan.x4);break;
   }
   case 'emptyX4':change(Array(6).fill(''),'เริ่มผัง X4 ที่มีสล็อตว่างแล้ว');break;
   case 'preset':change(null,'กลับมาใช้ Interface List เดิม');break;
   case 'remove':remove(picked);break;
   case 'pe':openPE(u);break;
   case 'wire':startWire(unitID);break;
   case 'goto':getScene().select(wire.ri);getScene().view('front');hidePanels();break;
   case 'library':close();$('toggleLibrary').click();break;
   case 'connect':connect();break;
   case 'form':case 'register':{
    const initialTab=d.action==='form'?'connect':'list';
    close();
    const {openPatchStudio}=await import('./patch-ui.js');
    openPatchStudio({scene:getScene(),editor,selected:selected(),initialTab});break;
   }
  }
 });
 body.addEventListener('change',async e=>{
  if(mode==='pe'&&e.target.matches('[data-x4-version],[data-x4-sfu]')){
   const item=map.get(unitID)?.item;if(!item||item.model!==X4.model)return;
   const config=x4Selection(body),reason=X4.planIssue(item.boards,config);
   if(saving||reason){
    rebuild();
    if(reason)tell(reason+(item.boards?'':' · หากต้องการใช้เฉพาะ MPU ให้เริ่มสล็อตว่างก่อน'),true);
    return;
   }
   const r=X4.lookup(config.sfu);
   await change(item.boards,'ใช้ '+r.name+' ('+r.bom+') · '+config.version,config);
   return;
  }
  if(e.target.id==='dcWireRack'){wire.ri=+e.target.value;unitID='';rebuild()}
  if(e.target.id==='dcWireDevice'&&e.target.value)chooseUnit(e.target.value);
 });
 return {active,refresh,frame,pick,close,cable,hoverCable,wire:()=>mode==='wire'?close():startWire(),export:exportDesign};
}
