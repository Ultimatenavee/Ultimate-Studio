import {X4,cards,displayCode,bom,plateFile,slotPosition} from './pe-boards.js';

// The original per-slot selects remain the source of truth, including disabled
// options and software guards. This is a second, graphical input for them.
export function slotPicker(root,model,selectors,update,tell){
 const host=root.querySelector('[data-plug]');
 host.innerHTML='<b>ติดตั้งการ์ด</b><p>เลือกการ์ดแล้วแตะช่องสีเขียว หรือลากการ์ดลงช่อง เลือกการ์ดในช่องแล้วกด Delete หรือถอดการ์ด จากนั้นกดบันทึก</p><small data-plug-empty hidden>ไม่มีช่องว่างที่รองรับ · เลือกการ์ดในผังเพื่อถอด</small><input type="search" aria-label="กรองการ์ด" placeholder="ค้นหาชื่อการ์ดหรือ BOM"><div class="plug-tray"></div><div class="plug-frame"></div><div class="patch-actions"><button type="button" data-unplug disabled>ถอดการ์ด</button><button type="button" data-release>ยกเลิกการเลือก</button><button type="button" class="action" data-save>บันทึกการ์ด</button></div>';
 const tray=host.querySelector('.plug-tray'),frame=host.querySelector('.plug-frame');
 const make=(container,caption)=>{
  const button=document.createElement('button');button.type='button';button.textContent=caption;
  container.append(button);return button;
 };
 const allowed=(i,sku)=>!selectors[i].value&&Array.from(selectors[i].options).some(o=>o.value===sku&&!o.disabled);
 let held='',picked=-1;
 const remove=host.querySelector('[data-unplug]');
 const choices=selectors.flatMap(s=>Array.from(s.options,o=>o.value)).filter(sku=>sku&&!X4.isFlex(sku)&&Object.hasOwn(cards,sku));
 const list=[...new Set(choices)].map(sku=>{
  const label=[displayCode(sku),bom[sku],cards[sku].label].filter(Boolean).join(' · ');
  const b=make(tray,label);b.dataset.plugCard=sku;b.title=label;
  const im=new Image();im.src=plateFile(sku);im.alt='';im.loading='lazy';im.draggable=false;b.prepend(im);
  b.onclick=()=>{picked=-1;held=held===sku?'':sku;paint();tell(held?displayCode(held)+' · เลือกช่องที่มีกรอบสีเขียว':'เลือกการ์ดที่จะติดตั้ง')};
  b.ondragstart=e=>{picked=-1;held=sku;e.dataTransfer.setData('text/plain',sku);paint()};
  return b;
 });
 const slots=selectors.map((s,i)=>{
  const p=slotPosition(model,i),b=make(frame,'');
  b.dataset.plugSlot=String(i+1);
  Object.assign(b.style,{left:100*(p.x-p.w/2)+'%',top:100*(p.y-p.h/2)+'%',width:100*p.w+'%',height:100*p.h+'%'});
  const plug=()=>{
   if(!held){
    picked=s.value?i:-1;b.focus({preventScroll:true});paint();
    tell(s.value?b.title+' · กด Delete หรือถอดการ์ด':b.title+' · เลือกการ์ดจากรายการ');return;
   }
   if(!allowed(i,held)){tell('การ์ดไม่ตรงสล็อตหรือไม่ผ่านเงื่อนไขของแชสซี',true);return}
   s.value=held;held='';picked=i;update();
  };
  b.onclick=plug;
  b.onkeydown=e=>{
   if(e.key!=='Delete')return;
   e.preventDefault();e.stopPropagation();
   if(i===picked&&!e.repeat&&!e.isComposing&&!e.altKey&&!e.metaKey&&!e.ctrlKey)unplug();
  };
  b.ondragover=e=>{if(held&&allowed(i,held))e.preventDefault()};
  b.ondrop=e=>{e.preventDefault();if(held&&e.dataTransfer.getData('text/plain')===held)plug()};
  return b;
 });
 function unplug(){
  const index=picked;
  if(index<0||!selectors[index].value)return;
  selectors[index].value='';picked=-1;held='';update();
  slots[index].focus({preventScroll:true});
  tell('ถอดการ์ด Slot '+(index+1)+' ในแบบร่างแล้ว · กดบันทึกการ์ดเพื่อยืนยัน');
 }
 remove.onclick=unplug;
 function paint(){
  if(!selectors[picked]?.value)picked=-1;
  remove.disabled=picked<0;
  remove.textContent=picked<0?'ถอดการ์ด':'ถอดการ์ด Slot '+(picked+1);
  const search=host.querySelector('input'),term=search.value.trim().toLowerCase();
  for(const s of selectors)for(const o of s.options)o.hidden=o.disabled&&!o.selected;
  let available=0;
  for(const b of list){
   const sku=b.dataset.plugCard;
   b.disabled=!selectors.some((_,i)=>allowed(i,sku));
   b.hidden=b.disabled||!b.title.toLowerCase().includes(term);
   if(!b.disabled)available++;
   if(held===sku&&b.hidden)held='';
   b.draggable=!b.disabled;b.setAttribute('aria-pressed',String(held===sku));
  }
  search.hidden=!available;
  tray.hidden=!available;
  host.querySelector('[data-plug-empty]').hidden=!!available;
  slots.forEach((b,i)=>{
   const sku=selectors[i].value;
   b.title='Slot '+(i+1)+' · '+(sku?displayCode(sku):'ว่าง');b.setAttribute('aria-label',b.title);
   b.setAttribute('aria-pressed',String(i===picked));
   b.setAttribute('aria-keyshortcuts','Delete');
   b.textContent=String(i+1);
   b.style.backgroundImage=sku?'url("'+plateFile(sku)+'")':'none';
   b.classList.toggle('target',!!held&&allowed(i,held));
  });
  host.querySelector('[data-save]').disabled=root.querySelector('#peApply').disabled;
 }
 host.querySelector('input').oninput=paint;
 host.querySelector('[data-release]').onclick=()=>{held='';picked=-1;paint()};
 host.querySelector('[data-save]').onclick=()=>root.querySelector('#peApply').click();
 return paint;
}
