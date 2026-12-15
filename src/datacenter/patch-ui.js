import {nokiaNotice} from './nokia-cards.js';
import {picIssue,picNote,mixedM14,m14,Mpic,mPanel} from './m-series.js';
import {opticForm,bindOptics,opticName} from './optical-plan.js';
import {transport,editShelf} from './transport.js';
import {slotPicker} from './slot-picker.js';
import {devices,racks as worldRacks} from './data.js';
import {mountPicPicker,picSummary,x4Panel,x4Notes,x4Selection,renderX4Choices} from './x4-selector.js';
import {X4,serviceOptions,slotCount,displayCode,bom,cards,frames,cardInterfaces,legacyBoard} from './pe-boards.js';
import {media,rate,compatible,connectionIssue,changeBoards,inventory,links,editLink,resolveEnd,describe,validatePlan} from './patch-plan.js';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const option=(value,text,selected=false,disabled=false)=>`<option value="${esc(value)}"${selected?' selected':''}${disabled?' disabled':''}>${esc(text)}</option>`;
const code=sku=>sku.startsWith('X4-')?sku:displayCode(sku);
const source=(url,text)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)} ↗</a>`;
const title=({item,rack})=>rack.id+' · U'+item.u+' · '+item.name;
const serial=n=>'DC-'+String(n).padStart(4,'0');
const portLabel=p=>p.name+' · '+p.connector+' · '+p.speeds.map(rate).join('/');
export function openPatchStudio({racks=worldRacks,boardOnly=false,removeSlot,scene,editor,selected,initialTab="connect",initialDevice,initialCables}){
 if(document.querySelector('#patchStudio'))return;
 scene?.pauseWalkInput();
 const dlg=document.createElement('dialog');
 dlg.id='patchStudio';dlg.setAttribute('aria-labelledby','patchHeading');
 dlg.innerHTML=`<header><div><small>DATACENTER / CONNECTIVITY</small><h2 id="patchHeading">เดินสายและจัดการพอร์ต</h2></div><button id="patchClose" aria-label="ปิด">✕</button></header>
 <nav><button data-tab="connect">ต่อสาย</button><button data-tab="boards">การ์ด / DWDM</button><button data-tab="list">รายการและป้าย</button></nav>
 <article></article><output role="status" aria-live="polite"></output>`;
 if(boardOnly){
  dlg.querySelector('nav').remove();
  dlg.querySelector('small').textContent='BAYFACE / CHASSIS';
  dlg.querySelector('h2').textContent='ติดตั้งการ์ดในแชสซี';
 }
 document.body.append(dlg);
 const $=id=>dlg.querySelector('#'+id),article=dlg.querySelector('article'),status=dlg.querySelector('output');
 let map,list,editing,selectedPE=initialDevice,tab;
 const tell=(s,bad=false)=>{status.textContent=s;status.classList.toggle('fault',bad)};
 const empty=text=>{article.innerHTML='<section class="patch-empty"><h3>'+esc(text)+'</h3><p>เลือกอุปกรณ์จาก Library แล้วติดตั้งลงในตู้ก่อน</p><button id="patchLibrary" class="action">เปิด Device Library</button></section>';
  $('patchLibrary').onclick=()=>{dlg.close();document.getElementById(scene?.isWalking()?'walkLibrary':'toggleLibrary').click()};
 };
 async function save(mutate,message,show){
  if(dlg.hasAttribute('aria-busy'))return;
  dlg.setAttribute('aria-busy','true');
  try{
   const next=structuredClone(racks);mutate(next);validatePlan(next,devices);
   if(!await editor.update(next,message))throw Error('บันทึกไม่ได้ โปรดตรวจสถานะ Project');
   if(initialCables){dlg.close();return}
   editing=null;render(show);tell(message);
  }catch(e){tell(e.message,true);}finally{dlg.removeAttribute('aria-busy')}
 }
 const sorted=()=>[...map.values()].sort((a,b)=>Number(b.ri===selected)-Number(a.ri===selected)||a.ri-b.ri||b.item.u-a.item.u);
 // Direct 3D selection is keyed by lead ID, including shared cable trays.
 function cableDetails(id){
  list=links(racks).filter(l=>initialCables.includes(l.id));map=inventory(racks,devices);
  const cable=list.find(l=>l.id===id);
  if(!cable){dlg.close();return}
  dlg.classList.add('cable-details');
  $('patchHeading').textContent='สาย '+cable.label;
  const ends=['a','b'].map(k=>{
   const e=resolveEnd(map,cable[k]);
   return '<div class="cable-stop"><b>'+k.toUpperCase()+'</b><div>'+esc(title(e))+'<br><strong>'+esc(e.port.name)+'</strong> · '+esc(e.port.connector)+'</div></div>';
  });
  article.innerHTML=(list.length>1?'<label>สายในแนวเดียวกัน<select id="cableChoice">'+list.map(l=>option(l.id,l.label+' · '+rate(l.speed),id===l.id)).join('')+'</select></label>':'')+
   '<p class="cable-type"><i style="background:'+esc(cable.color)+'"></i>'+esc(media[cable.medium].name)+' · '+rate(cable.speed)+'</p>'+
   ends.join('')+'<p>ราง'+(cable.path==='left'?'ซ้าย':'ขวา')+' · ระยะเดิน '+(scene.routeLength(id)||0).toFixed(2)+' ม. · เผื่อ '+cable.slack+' ม.</p>'+
   '<div class="patch-actions"><button id="cableRemove">ถอดสาย</button><button id="cableEdit" class="action">แก้ไขรายละเอียด</button></div>';
  tell('');
  if($('cableChoice'))$('cableChoice').onchange=e=>cableDetails(e.target.value);
  $('cableEdit').onclick=()=>{
   editing=cable;dlg.classList.remove('cable-details');
   $('patchHeading').textContent='แก้ไขสาย '+cable.label;render('connect');
  };
  $('cableRemove').onclick=()=>{
   tell('ถอด '+cable.label+' และคืนพอร์ตทั้งสองฝั่งใช่ไหม',true);
   article.querySelector('.patch-actions').innerHTML='<button id="cableCancel">ยกเลิก</button><button id="cableConfirm">ยืนยันถอดสาย</button>';
   $('cableCancel').onclick=()=>cableDetails(id);
   $('cableConfirm').onclick=()=>save(next=>editLink(next,id,null),'ถอดสาย '+cable.label+' แล้ว','list');
   $('cableCancel').focus();
  };
  article.scrollTop=0;
 }
 function connect(){
  const units=sorted().filter(u=>u.ports.length);
  if(units.length<2)return empty('ต้องมีอย่างน้อยสองเครื่องที่มีพอร์ตเครือข่ายหรือ ODF');
  const occupied=new Set(list.filter(l=>l.id!==editing?.id).flatMap(l=>[l.a,l.b].map(e=>resolveEnd(map,e).key)));
  let n=1;while(list.some(l=>l.label.toUpperCase()===serial(n)))n++;
  const section=(side,i)=>`<fieldset><legend>${i?'B · ปลายทาง':'A · ต้นทาง'}</legend>
   <label>ตู้ / U / อุปกรณ์<select id="${side}Unit">${units.map((u,j)=>option(u.item.id,title(u),editing?u.item.id===editing[side].device:j===i)).join('')}</select></label>
   <label>Interface<select id="${side}Port"></select></label><small id="${side}Info"></small></fieldset>`;
  article.innerHTML=`<div class="patch-grid">${section('a',0)}${section('b',1)}</div>
   <div class="patch-grid patch-inputs">
   <label>ชนิดสาย<select id="wireMedium">${Object.entries(media).map(([key,m])=>option(key,m.name,key===editing?.medium)).join('')}</select></label>
   <label>ความเร็วร่วม<select id="wireRate"></select></label>
   <label>รหัสป้ายทั้งสองปลาย<input id="wireLabel" maxlength="42" value="${esc(editing?.label??serial(n))}"></label>
   <label>สีปลอกสาย<input id="wireColor" type="color" value="${esc(editing?.color||media.cat6a.color)}"></label>
   <label>รางจัดสายแนวตั้ง<select id="wirePath"><option value="auto">อัตโนมัติ</option><option value="left">ซ้าย</option><option value="right">ขวา</option></select></label>
   <label>เผื่อความยาวรวม (ม.)<input id="wireSlack" type="number" min="0" max="20" step=".1" value="${editing?.slack??.6}"></label></div>
   ${opticForm()}<div id="wirePreview"></div><p>ระบบตรวจสื่อและความเร็วที่ใช้ร่วมกันได้ ตรวจรุ่นโมดูล ระยะ คลื่น และจำนวนเส้นใยจริงอีกครั้งก่อนติดตั้ง</p>
   <div class="patch-actions">${editing?'<button id="wireCancel">ยกเลิกแก้ไข</button>':''}<button class="action" id="wireSave">${editing?'บันทึกการแก้ไข':'ต่อสายและติดป้าย'}</button></div>`;
  $('wirePath').value=editing?.path||'auto';
  let suggested='left';
  const end=side=>({device:$(side+'Unit').value,port:$(side+'Port').value});
  function fill(side,initial=false){
   const u=map.get($(side+'Unit').value);
   let free=0;
   $(side+'Port').innerHTML=u.ports.map(p=>{
    const used=occupied.has(resolveEnd(map,{device:u.item.id,port:p.id}).key);
    if(!used)free++;
    return option(p.id,(used?'● ใช้อยู่ · ':'')+portLabel(p),initial&&p.id===editing?.[side].port,used);
   }).join('');
   $(side+'Info').textContent=u.model.name+' · เลือกได้ '+free+' ช่อง';
  }
  function preview(){
   const a=end('a'),b=end('b'),box=$('wirePreview');
   const prev=$('wireRate').value||String(editing?.speed??'');
   $('wireSave').disabled=true;$('wireRate').innerHTML='';box.textContent='';
   if(!a.port||!b.port){tell('ไม่มีช่องว่างในเครื่องที่เลือก',true);return}
   const A=resolveEnd(map,a),B=resolveEnd(map,b),speeds=compatible(A.port,B.port,$('wireMedium').value);
   suggested=scene?.suggestDuct?.(A,B)||'left';
   $('wirePath').options[0].textContent='อัตโนมัติ · '+(suggested==='right'?'ขวา':'ซ้าย');
   $('wireRate').innerHTML=speeds.map(v=>option(v,rate(v),String(v)===prev)).join('');
   box.style.borderColor=$('wireColor').value;
   box.innerHTML='<b>'+esc($('wireLabel').value)+'</b><div>A · '+esc(describe(A))+'</div><div>B · '+esc(describe(B))+'</div>';
   if(a.device===b.device){tell('เลือกอุปกรณ์ปลายทางคนละเครื่อง',true);return}
   if(!speeds.length){tell(connectionIssue(A.port,B.port,$('wireMedium').value),true);return}
   tell(A.ri===B.ri?'เดินสายในตู้เดียวกันผ่านรางแนวตั้ง':'เดินสายระหว่างตู้ผ่านรางเหนือศีรษะ');
   $('wireSave').disabled=false;
  }
  function autoMedium(){
   const a=end('a');if(!a.port)return;
   const copper=resolveEnd(map,a).port.connector==='RJ45';
   $('wireMedium').value=copper?'cat6a':'os2';$('wireMedium').onchange();
  }
  for(const side of ['a','b']){
   fill(side,true);
   $(side+'Unit').onchange=()=>{fill(side);if(side==='a')autoMedium();preview()};
   $(side+'Port').onchange=()=>{if(side==='a')autoMedium();preview()};
  }
  $('wireMedium').onchange=()=>{$('wireColor').value=media[$('wireMedium').value].color;preview()};
  $('wireColor').oninput=$('wireLabel').oninput=preview;
  if(!editing)autoMedium();preview();
  const clearOpticalError=()=>{
   if(status.classList.contains('fault')&&$('wireRate').value)tell('');
  };
  article.querySelector('[data-optical]').oninput=clearOpticalError;
  $('wireRate').onchange=clearOpticalError;
  bindOptics(article,()=>{
   if(!end('a').port||!end('b').port)return;
   return {left:resolveEnd(map,end('a')).port,right:resolveEnd(map,end('b')).port,medium:$('wireMedium').value,speed:+$('wireRate').value};
  },editing?.optics);
  if(editing)$('wireCancel').onclick=()=>{if(initialCables)return cableDetails(editing.id);editing=null;render('list')};
  $('wireSave').onclick=()=>{
   const lead={...article.querySelector('[data-optical]').read(),id:editing?.id||crypto.randomUUID(),a:end('a'),b:end('b'),medium:$('wireMedium').value,speed:+$('wireRate').value,
    label:$('wireLabel').value.trim(),color:$('wireColor').value,path:$('wirePath').value==='auto'?suggested:$('wirePath').value,slack:$('wireSlack').valueAsNumber};
   save(next=>editLink(next,lead.id,lead),'บันทึก '+lead.label+' และติดป้าย A / B แล้ว','list');
  };
 }
 function configure(draft){
  const units=sorted().filter(u=>Object.hasOwn(frames,u.item.model)||transport(u.item.model));
  if(!units.length)return empty('เลือกใช้ NE8000 M8, M14, X4 หรือ NE40E-X8A · F1A มีพอร์ตคงที่');
  const unit=units.find(u=>u.item.id===selectedPE)||units[0],model=unit.model,item=draft||unit.item;
  const header='<label>Chassis<select id="peDevice">'+units.map(u=>option(u.item.id,title(u),u===unit)).join('')+'</select></label>';
  selectedPE=item.id;
  const selectDevice=()=>{selectedPE=$('peDevice').value;configure()};
  if(transport(item.model))return editShelf({item,header,article,save,selectDevice,esc});
  const mSample=Mpic.sample(item.model),mObserved=!!item.mPic;
  const observed=X4.isObserved(item.x4)||mObserved;
  const original=mObserved?mSample.boards:observed?X4.snapshot(item.x4).boards:null;
  const f=frames[item.model],slots=slotCount(f);
  const choices=Array.from({length:slots},(_,i)=>{
   const old=item.boards?.[i],rp=i>=f.count,options=X4.isObserved(item.x4)?(original[i]?[original[i]]:[]):rp?f.processors:serviceOptions(item.model);
   if(X4.isFlex(old)&&!options.includes(old))options.push(old);
   return `<label class="${rp?'rp':''}">${rp?'RP / '+f.control:f.family} · Slot ${i+1}
    <select data-slot="${i+1}">${option('','ว่าง')}${legacyBoard(item.model,old)?option(old,'IPU-480 · รุ่นเดิมของ M8 กรุณาถอด',true,true):''}${options.filter(sku=>sku===old||item.model!==X4.model||observed||rp||!cards[sku].placeholder).map(sku=>option(sku,displayCode(sku)+' · '+(bom[sku]||'')+' · '+cards[sku].label+(picIssue(item.model,sku,i)?' · '+picIssue(item.model,sku,i):''),item.boards?.[i]===sku,!!picIssue(item.model,sku,i))).join('')}</select></label>`;
  });
  article.innerHTML=`${header}
   <p>${esc(model.name)} · ${f.family==='PIC'?'DC · ':''}${esc(mObserved?'ผังจำลองจาก PIC Status':X4.hasPics(item.x4)?'ผัง PIC จำลอง · เลือกการ์ดที่ติดตั้งเพื่อถอด':observed?'เฉพาะตำแหน่งการ์ดจาก display device':item.boards?'การ์ดที่ออกแบบเอง':'Interface List เดิม · '+unit.ports.length+' พอร์ต')}</p>
   <div class="patch-actions"><button id="pePreset">${observed?'คืนผังตัวอย่าง':'ใช้ Interface List เดิม'}</button>${item.model===m14&&!mObserved?'<button id="peMixed">ลองชุด M14 แบบผสม</button>':''}<button id="peClear">ถอดทุกการ์ด</button></div>
   ${mSample?'<button type="button" id="swapMPic">'+(mObserved?'กลับแบบเดิม / เริ่มผังว่าง':'ใช้ตัวอย่าง PIC Status')+'</button>':''}
   ${observed&&X4.hasElabel(item.x4)?'':item.model===X4.model?'<button id="peSampleX4">ใช้ผังตัวอย่าง X4 · eLabel</button>':''}
   ${item.model===X4.model?'<div data-flex-picker></div>':''}
   ${observed?'':x4Panel(item)}
   ${item.model===X4.model?'<div data-pic-header></div>':''}
   <section data-plug></section>
   ${observed?'<div data-inventory-preview></div>':''}
   <details ${observed?'':'open'}><summary>เลือกการ์ดรายช่อง</summary><h3>${f.control?"Route processor · "+f.control:"สล็อตบริการ · ตรวจ IA และความจุรวม"}</h3><div class="patch-grid">${choices.slice(f.count).join('')}</div>
   ${f.family==='PIC'?'<p>รุ่นซอฟต์แวร์ขั้นต่ำของ PIC แยกจาก IPU · ตรวจ RTU และความจุจริงก่อนติดตั้ง</p><div id="picNotes"></div>':''}
   ${f.cells?'<p id="nokiaNotes"></p>':''}
   <h3>Interface · ${f.family}</h3><div class="patch-grid">${choices.slice(0,f.count).join('')}</div></details>
   <div class="patch-actions"><b id="slotCount"></b><button id="peApply" class="action">บันทึกการ์ด</button></div>
   <details><summary>ตรวจ Interface List ตามการ์ด</summary><div id="slotPreview"></div></details>
   <p>จำลองสล็อตเพื่อวางแผน สามารถเว้นช่องควบคุมระหว่างออกแบบได้ ตรวจเวอร์ชัน VRP, IPU, SFU, ไฟเลี้ยง, RTU และข้อจำกัดแบนด์วิดท์รวมตาม BOM จริงอีกครั้ง ค่าไฟไม่เปลี่ยนอัตโนมัติ</p>
   <details ${observed?'hidden':''}><summary>อ้างอิงทางเทคนิค</summary>${source(f.source,'Slot layout')} · ${(observed?[]:[...f.processors,...new Set(f.options.map(code))]).map(s=>source(cards[s].url,s)).join(' · ')}</details>`;
  const selectors=[...article.querySelectorAll('[data-slot]')].sort((a,b)=>+a.dataset.slot- +b.dataset.slot);
  const paint=slotPicker(article,item.model,selectors,update,tell);
  if(boardOnly)$('peDevice').disabled=true;
  function update(){
   if(selectedPE!==item.id)return;
   const boards=selectors.map(s=>s.value),x4=X4.isObserved(item.x4)?X4.inventoryProfile(boards,item.x4):x4Selection(article);
   mountPicPicker(article,boards,x4,(next,message)=>{
    selectors.forEach((s,i)=>{
     if(next[i]===boards[i])return;
     const sku=next[i];
     if(sku&&![...s.options].some(o=>o.value===sku))s.add(new Option(cards[sku].label,sku));
     s.value=sku;
     for(const o of [...s.options])if(!o.selected&&X4.isFlex(o.value)&&o.value!==original?.[i])o.remove();
    });
    update();tell(message+' · กดบันทึกการ์ดเพื่อยืนยัน');
   },tell,item.id);
   if(item.model===X4.model)article.querySelector('[data-pic-header]').innerHTML=picSummary(boards,x4);
   if(observed){
    for(const s of selectors)for(const o of s.options)if(X4.parts(o.value))o.disabled=!o.selected;
    article.querySelector('[data-inventory-preview]').innerHTML=mObserved?mPanel(item.model,boards):x4Panel({...item,boards,x4});
   }else if(item.model===X4.model){
    renderX4Choices(article);
    article.querySelector('[data-x4-notes]').textContent=x4Notes(boards);
    const reason=X4.planIssue(boards,x4);
    $('peApply').disabled=!!reason;
    $('pePreset').disabled=!!X4.planIssue(null,x4);
    $('pePreset').title=X4.planIssue(null,x4);
    if(reason){
     paint();$('slotCount').textContent='ชุดนี้ยังบันทึกไม่ได้';$('slotPreview').textContent='';
     tell(reason+' · เปลี่ยนรุ่นซอฟต์แวร์ ชุด SFU หรือถอดการ์ดที่ไม่รองรับ',true);return;
    }
   }
   paint();
   if(f.cells)$('nokiaNotes').textContent=nokiaNotice(item.model,boards);
   if(f.family==='PIC')$('picNotes').textContent=[...new Set(boards.slice(0,f.count).filter(Boolean))].map(s=>s+' · '+picNote(item.model,s)).join(' / ');
   const ports=cardInterfaces({...item,boards,x4}),rp=boards.slice(f.count).filter(Boolean).length;
   $('slotCount').textContent=ports.length+' พอร์ต'+(f.control?' · '+rp+' / 2 '+f.control:'');
   $('slotPreview').textContent=ports.map(p=>p.name).join(' · ')||'ไม่มีพอร์ต';
   if(mObserved)return tell(ports.length+' พอร์ตจำลอง · FlexE ไม่นับเป็นพอร์ตจริง');
   if(!f.control)return tell('Nokia · ตรวจความจุและซอฟต์แวร์จริงก่อนติดตั้ง');
   tell(!rp?'ยังไม่มีบอร์ดควบคุม · เป็นแบบร่างเท่านั้น':rp===1?'มีบอร์ดควบคุม 1 ใบ ยังไม่มีสำรอง':'เลือกบอร์ดควบคุมสองใบ');
  }
  function apply(boards){
   save(next=>{
    changeBoards(next,devices,item.id,boards,x4Selection(article),mSample?(item.mPic||null):undefined);
   },boards?'ปรับการ์ดและ Interface List ของเครื่องนี้แล้ว':'กลับมาใช้ Interface List เดิมแล้ว','boards');
  }
  $('peDevice').onchange=selectDevice;
  if($('peSampleX4'))$('peSampleX4').onclick=()=>{
   const plan=X4.snapshot();
   save(next=>changeBoards(next,devices,item.id,plan.boards,plan.x4),'ใช้ผังตัวอย่าง X4 แล้ว','boards');
  };
  if(mSample)$('swapMPic').onclick=()=>{
   const replacement=mObserved?(unit.item.mPic?{boards:Array(slots).fill(''),mPic:undefined}:unit.item):mSample;
   configure({...unit.item,...replacement});
   tell('เปลี่ยนแบบร่างแล้ว · กดบันทึกการ์ดเพื่อยืนยัน หรือปิดเพื่อยกเลิก');
  };
  if(item.model===m14&&!mObserved)$('peMixed').onclick=()=>{
   selectors.forEach((s,i)=>s.value=mixedM14[i]);update();
   tell('ตัวอย่างแบบผสม 60 พอร์ต · เป็นชุดจำลอง กดบันทึกเพื่อใช้กับเครื่องนี้');
  };
  $('peClear').onclick=()=>{selectors.forEach(s=>s.value='');update()};
  $('pePreset').onclick=()=>{
   if(!observed)return apply(null);
   selectors.forEach((s,i)=>s.value=original[i]);update();tell('คืนผังในแบบร่างแล้ว · กดบันทึกการ์ดเพื่อยืนยัน');
  };
  $('peApply').onclick=()=>apply(selectors.map(s=>s.value));
  article.querySelectorAll('[data-slot],[data-x4-version],[data-x4-sfu]').forEach(s=>s.onchange=update);update();
  if(!item.boards)tell('ยังใช้รายการเดิมอยู่ · เลือกการ์ดด้านล่างเพื่อสร้างชุดใหม่');
 }
 function register(){
  const rows=list.map(l=>{
   const a=describe(resolveEnd(map,l.a)),b=describe(resolveEnd(map,l.b)),length=scene?.routeLength(l.id);
   return [l.label,a,b,media[l.medium].name,rate(l.speed),l.color,length?.toFixed(2),l.slack,length?(length+l.slack).toFixed(2):'',opticName(l.optics?.a),opticName(l.optics?.b),l.optics?.distance??'',l.optics?.fec==='rs'?'RS-FEC':'',l.optics?.lossAB??'',l.optics?.lossBA??''];
  });
  article.innerHTML=`<div class="patch-actions"><b>${list.length} สาย · ${2*list.length} ป้าย</b><button id="printLabels" ${list.length?'':'disabled'}>พิมพ์ป้าย A / B</button><button id="wireCsv" ${list.length?'':'disabled'}>CSV ↓</button></div>
  ${rows.map(([id,a,b,type,speed,color,,slack,total,ma,mb,reach,fec,ab,ba],i)=>`<section class="patch-entry" style="border-color:${esc(color)}">
    <b>${esc(id)}</b> · ${type} · ${speed} · ${total?'≈ '+total+' ม. รวมเผื่อ ':'ยังไม่มีระยะทาง 3D · เผื่อ '}${slack} ม.
    <div>A · ${esc(a)}</div><div>B · ${esc(b)}</div>
    ${ma?'<div>'+esc(ma)+' ↔ '+esc(mb)+' · '+esc(reach)+' m'+(fec?' · RS-FEC'+(ab!==''?' · A → B '+esc(ab)+' dB / B → A '+esc(ba)+' dB':''):'')+'</div>':''}
    <button data-zoom="${i}" ${scene?'':'hidden'}>ดูที่ตู้ A</button><button data-edit="${i}">แก้ไข</button><button data-delete="${i}">ถอดสาย</button></section>`).join('')||'<p>เลือก “ต่อสาย” เพื่อเพิ่มสายเส้นแรก</p>'}
    <p>ความยาวตามเส้นทางจำลองและระยะเผื่อ วัดจริงก่อนตัดสาย ตรวจรัศมีโค้งตามสเปกสายแต่ละชนิด</p>`;
  article.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{const a=resolveEnd(map,list[+b.dataset.zoom].a);dlg.close();scene.select(a.ri);scene.view('front')});
  article.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{editing=list[+b.dataset.edit];render('connect')});
  article.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{const l=list[+b.dataset.delete];save(next=>editLink(next,l.id,null),'ถอดสาย '+l.label+' แล้ว','list')});
  $('wireCsv').onclick=()=>{
   const cell=v=>'"'+String(v??'').replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"';
   const csv=[['Cable ID','A','B','Media','Rate','Color','Route m','Slack m','Est. m','Module A','Module B','Declared m','FEC','Loss A-B dB','Loss B-A dB'],...rows].map(row=>row.map(cell).join(',')).join('\r\n');
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='patch-schedule.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  };
  $('printLabels').onclick=()=>{
   const page=document.createElement('iframe');page.title='ป้ายสาย A / B';page.style.cssText='position:fixed;width:1px;height:1px;bottom:0;border:0';dlg.append(page);
   const doc=page.contentDocument;
   doc.body.innerHTML='<style>body{font:9pt system-ui;margin:0}section{width:81mm;display:inline-block;margin:1.5mm;padding:2mm;border:1px dashed #666;break-inside:avoid;overflow-wrap:anywhere}b{font-size:13pt}</style>'+
    rows.map(([id,a,b,m,r])=>['A','B'].map(side=>`<section><b>${esc(id)} / ${side}</b><br>A · ${esc(a)}<br>B · ${esc(b)}<br>${m} · ${r}</section>`).join('')).join('');
   page.contentWindow.onafterprint=()=>page.remove();page.contentWindow.print();
  };
 }
 function render(next){
  tab=next;tell('');map=inventory(racks,devices);list=links(racks);
  dlg.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));
  ({connect,boards:configure,list:register})[next]();
  article.scrollTop=0;
 }
 dlg.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{editing=null;render(b.dataset.tab)});
 $('patchClose').onclick=()=>dlg.close();
 dlg.addEventListener('keydown',e=>{if(e.code!=='Escape')e.stopPropagation()});
 dlg.onclose=()=>{dlg.remove();scene?.focusWalkInput()};
 if(initialCables){
  dlg.classList.add('direct-lead');dlg.showModal();cableDetails(initialCables[0]);
 }else{render(initialTab);dlg.showModal()}
 if(boardOnly&&removeSlot){
  const button=article.querySelector('[data-plug-slot="'+removeSlot+'"]');
  if(button){button.click();article.querySelector('[data-unplug]').click();button.scrollIntoView({block:'center'})}
 }
}
