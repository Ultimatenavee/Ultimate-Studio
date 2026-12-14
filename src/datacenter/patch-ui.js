import {devices,racks} from './data.js';
import {cards,frames,cardInterfaces} from './pe-boards.js';
import {media,rate,compatible,inventory,links,editLink,resolveEnd,describe,validatePlan} from './patch-plan.js';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const option=(value,text,selected=false,disabled=false)=>`<option value="${esc(value)}"${selected?' selected':''}${disabled?' disabled':''}>${esc(text)}</option>`;
const code=sku=>sku.split('-')[0];
const source=(url,text)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)} ↗</a>`;
const title=({item,rack})=>rack.id+' · U'+item.u+' · '+item.name;
const serial=n=>'DC-'+String(n).padStart(4,'0');
const portLabel=p=>p.name+' · '+p.connector+' · '+p.speeds.map(rate).join('/');
export function openPatchStudio({scene,editor,selected}){
 if(document.querySelector('#patchStudio'))return;
 scene.pauseWalkInput();
 const dlg=document.createElement('dialog');
 dlg.id='patchStudio';dlg.setAttribute('aria-labelledby','patchHeading');
 dlg.innerHTML=`<header><div><small>DATACENTER / CONNECTIVITY</small><h2 id="patchHeading">เดินสายและจัดการพอร์ต</h2></div><button id="patchClose" aria-label="ปิด">✕</button></header>
 <nav><button data-tab="connect">ต่อสาย</button><button data-tab="boards">การ์ด Huawei PE</button><button data-tab="list">รายการและป้าย</button></nav>
 <article></article><output role="status" aria-live="polite"></output>`;
 document.body.append(dlg);
 const $=id=>dlg.querySelector('#'+id),article=dlg.querySelector('article'),status=dlg.querySelector('output');
 let map,list,editing,selectedPE,tab;
 const tell=(s,bad=false)=>{status.textContent=s;status.classList.toggle('fault',bad)};
 const empty=text=>{article.innerHTML='<section class="patch-empty"><h3>'+esc(text)+'</h3><p>เลือกอุปกรณ์จาก Library แล้วติดตั้งลงในตู้ก่อน</p><button id="patchLibrary" class="action">เปิด Device Library</button></section>';
  $('patchLibrary').onclick=()=>{dlg.close();document.getElementById(scene.isWalking()?'walkLibrary':'toggleLibrary').click()};
 };
 async function save(mutate,message,show){
  if(dlg.hasAttribute('aria-busy'))return;
  dlg.setAttribute('aria-busy','true');
  try{
   const next=structuredClone(racks);mutate(next);validatePlan(next,devices);
   if(!await editor.update(next,message))throw Error('บันทึกไม่ได้ โปรดตรวจสถานะ Project');
   editing=null;render(show);tell(message);
  }catch(e){tell(e.message,true);}finally{dlg.removeAttribute('aria-busy')}
 }
 const sorted=()=>[...map.values()].sort((a,b)=>Number(b.ri===selected)-Number(a.ri===selected)||a.ri-b.ri||b.item.u-a.item.u);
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
   <label>รางจัดสายแนวตั้ง<select id="wirePath"><option value="left">ซ้าย</option><option value="right">ขวา</option></select></label>
   <label>เผื่อความยาวรวม (ม.)<input id="wireSlack" type="number" min="0" max="20" step=".1" value="${editing?.slack??.6}"></label></div>
   <div id="wirePreview"></div><p>ระบบตรวจสื่อและความเร็วที่ใช้ร่วมกันได้ ตรวจรุ่นโมดูล ระยะ คลื่น และจำนวนเส้นใยจริงอีกครั้งก่อนติดตั้ง</p>
   <div class="patch-actions">${editing?'<button id="wireCancel">ยกเลิกแก้ไข</button>':''}<button class="action" id="wireSave">${editing?'บันทึกการแก้ไข':'ต่อสายและติดป้าย'}</button></div>`;
  $('wirePath').value=editing?.path||'left';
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
   $('wireRate').innerHTML=speeds.map(v=>option(v,rate(v),String(v)===prev)).join('');
   box.style.borderColor=$('wireColor').value;
   box.innerHTML='<b>'+esc($('wireLabel').value)+'</b><div>A · '+esc(describe(A))+'</div><div>B · '+esc(describe(B))+'</div>';
   if(a.device===b.device){tell('เลือกอุปกรณ์ปลายทางคนละเครื่อง',true);return}
   if(!speeds.length){tell('พอร์ตไม่ตรงกับชนิดสาย หรือไม่มีความเร็วร่วมกัน',true);return}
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
  if(editing)$('wireCancel').onclick=()=>{editing=null;render('list')};
  $('wireSave').onclick=()=>{
   const lead={id:editing?.id||crypto.randomUUID(),a:end('a'),b:end('b'),medium:$('wireMedium').value,speed:+$('wireRate').value,
    label:$('wireLabel').value.trim(),color:$('wireColor').value,path:$('wirePath').value,slack:$('wireSlack').valueAsNumber};
   save(next=>editLink(next,lead.id,lead),'บันทึก '+lead.label+' และติดป้าย A / B แล้ว','list');
  };
 }
 function configure(){
  const units=sorted().filter(u=>Object.hasOwn(frames,u.item.model));
  if(!units.length)return empty('เลือกใช้ NE8000 M8, M14, X4 หรือ NE40E-X8A · F1A มีพอร์ตคงที่');
  const unit=units.find(u=>u.item.id===selectedPE)||units[0],{item,model}=unit;
  const f=frames[item.model],slots=f.count+2;
  selectedPE=item.id;
  const choices=Array.from({length:slots},(_,i)=>{
   const rp=i>=f.count,options=rp?[f.processor]:f.options;
   return `<label class="${rp?'rp':''}">${rp?'RP / '+f.control:f.family} · Slot ${i+1}
    <select data-slot="${i+1}">${option('','ว่าง')}${options.map(sku=>option(sku,code(sku)+' · '+cards[sku].label,item.boards?.[i]===sku)).join('')}</select></label>`;
  });
  article.innerHTML=`<label>Chassis<select id="peDevice">${units.map(u=>option(u.item.id,title(u),u===unit)).join('')}</select></label>
   <p>${esc(model.name)} · ${f.family==='PIC'?'DC · ':''}${esc(item.boards?'การ์ดที่ออกแบบเอง':'Interface List เดิม · '+unit.ports.length+' พอร์ต')}</p>
   <div class="patch-actions"><button id="pePreset">ใช้ Interface List เดิม</button><button id="peClear">ถอดทุกการ์ด</button></div>
   <h3>Route processor · ${f.control}</h3><div class="patch-grid">${choices.slice(f.count).join('')}</div>
   <h3>Interface · ${f.family}</h3><div class="patch-grid">${choices.slice(0,f.count).join('')}</div>
   <div class="patch-actions"><b id="slotCount"></b><button id="peApply" class="action">บันทึกการ์ด</button></div>
   <details><summary>ตรวจ Interface List ตามการ์ด</summary><div id="slotPreview"></div></details>
   <p>จำลองสล็อตเพื่อวางแผน สามารถเว้นช่องควบคุมระหว่างออกแบบได้ ตรวจเวอร์ชัน VRP, IPU, SFU, ไฟเลี้ยง, RTU และข้อจำกัดแบนด์วิดท์รวมตาม BOM จริงอีกครั้ง ค่าไฟไม่เปลี่ยนอัตโนมัติ</p>
   <details><summary>อ้างอิงทางเทคนิค</summary>${source(f.source,'Slot layout')} · ${[f.processor,...new Set(f.options.map(code))].map(s=>source(cards[s].url,s)).join(' · ')}</details>`;
  const selectors=[...article.querySelectorAll('[data-slot]')].sort((a,b)=>+a.dataset.slot- +b.dataset.slot);
  function update(){
   const boards=selectors.map(s=>s.value),ports=cardInterfaces({...item,boards}),rp=boards.slice(f.count).filter(Boolean).length;
   $('slotCount').textContent=ports.length+' พอร์ต · '+rp+' / 2 '+f.control;
   $('slotPreview').textContent=ports.map(p=>p.name).join(' · ')||'ไม่มีพอร์ต';
   tell(!rp?'ยังไม่มีบอร์ดควบคุม · เป็นแบบร่างเท่านั้น':rp===1?'มีบอร์ดควบคุม 1 ใบ ยังไม่มีสำรอง':'เลือกบอร์ดควบคุมสองใบ');
  }
  function apply(boards){
   save(next=>{
    const record=next.flatMap(r=>r.items).find(i=>i.id===item.id);
    if(boards)record.boards=boards;else delete record.boards;
    const ports=inventory(next,devices).get(item.id).ports;
    const conflict=list.find(l=>[l.a,l.b].some(e=>e.device===item.id&&!ports.some(p=>p.id===e.port)));
    if(conflict)throw Error('ย้ายหรือถอดสาย '+conflict.label+' ก่อนเปลี่ยนการ์ดที่ใช้งานอยู่');
   },boards?'ปรับการ์ดและ Interface List ของเครื่องนี้แล้ว':'กลับมาใช้ Interface List เดิมแล้ว','boards');
  }
  $('peDevice').onchange=()=>{selectedPE=$('peDevice').value;configure()};
  $('peClear').onclick=()=>{selectors.forEach(s=>s.value='');update()};
  $('pePreset').onclick=()=>apply(null);
  $('peApply').onclick=()=>apply(selectors.map(s=>s.value));
  selectors.forEach(s=>s.onchange=update);update();
  if(!item.boards)tell('ยังใช้รายการเดิมอยู่ · เลือกการ์ดด้านล่างเพื่อสร้างชุดใหม่');
 }
 function register(){
  const rows=list.map(l=>{
   const a=describe(resolveEnd(map,l.a)),b=describe(resolveEnd(map,l.b)),length=scene.routeLength(l.id);
   return [l.label,a,b,media[l.medium].name,rate(l.speed),l.color,length?.toFixed(2),l.slack,length?(length+l.slack).toFixed(2):''];
  });
  article.innerHTML=`<div class="patch-actions"><b>${list.length} สาย · ${2*list.length} ป้าย</b><button id="printLabels" ${list.length?'':'disabled'}>พิมพ์ป้าย A / B</button><button id="wireCsv" ${list.length?'':'disabled'}>CSV ↓</button></div>
  ${rows.map(([id,a,b,type,speed,color,,slack,total],i)=>`<section class="patch-entry" style="border-color:${esc(color)}">
    <b>${esc(id)}</b> · ${type} · ${speed} · ≈ ${total} ม. รวมเผื่อ ${slack} ม.
    <div>A · ${esc(a)}</div><div>B · ${esc(b)}</div>
    <button data-zoom="${i}">ดูที่ตู้ A</button><button data-edit="${i}">แก้ไข</button><button data-delete="${i}">ถอดสาย</button></section>`).join('')||'<p>เลือก “ต่อสาย” เพื่อเพิ่มสายเส้นแรก</p>'}
    <p>ความยาวตามเส้นทางจำลองและระยะเผื่อ วัดจริงก่อนตัดสาย ตรวจรัศมีโค้งตามสเปกสายแต่ละชนิด</p>`;
  article.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{const a=resolveEnd(map,list[+b.dataset.zoom].a);dlg.close();scene.select(a.ri);scene.view('front')});
  article.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{editing=list[+b.dataset.edit];render('connect')});
  article.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{const l=list[+b.dataset.delete];save(next=>editLink(next,l.id,null),'ถอดสาย '+l.label+' แล้ว','list')});
  $('wireCsv').onclick=()=>{
   const cell=v=>'"'+String(v??'').replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"';
   const csv=[['Cable ID','A','B','Media','Rate','Color','Route m','Slack m','Est. m'],...rows].map(row=>row.map(cell).join(',')).join('\r\n');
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
 dlg.onclose=()=>{dlg.remove();scene.focusWalkInput()};
 render('connect');dlg.showModal();
}
