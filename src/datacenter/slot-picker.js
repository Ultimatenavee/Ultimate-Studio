import {cards,frames,displayCode,bom,plateFile,slotPosition} from './pe-boards.js';

// The original per-slot selects remain the source of truth, including disabled
// options and software guards. This is a second, graphical input for them.
export function slotPicker(root,model,selectors,update,tell){
 const f=frames[model],host=root.querySelector('[data-plug]');
 host.innerHTML='<b>ติดตั้งการ์ด</b><p>เลือกการ์ดแล้วแตะช่องสีเขียว หรือลากการ์ดลงช่อง กดบันทึกเมื่อจัดเสร็จ</p><input type="search" aria-label="กรองการ์ด" placeholder="ค้นหาชื่อการ์ดหรือ BOM"><div class="plug-tray"></div><div class="plug-frame"></div><div class="patch-actions"><button type="button" data-release>ยกเลิกการเลือก</button><button type="button" class="action" data-save>บันทึกการ์ด</button></div>';
 const tray=host.querySelector('.plug-tray'),frame=host.querySelector('.plug-frame');
 const make=(container,caption)=>{
  const button=document.createElement('button');button.type='button';button.textContent=caption;
  container.append(button);return button;
 };
 const allowed=(i,sku)=>Array.from(selectors[i].options).some(o=>o.value===sku&&!o.disabled);
 let held='';
 const list=[...new Set([...f.processors,...f.options])].map(sku=>{
  const label=[displayCode(sku),bom[sku],cards[sku].label].filter(Boolean).join(' · ');
  const b=make(tray,label);b.dataset.plugCard=sku;b.title=label;
  const im=new Image();im.src=plateFile(sku);im.alt='';im.loading='lazy';im.draggable=false;b.prepend(im);
  b.onclick=()=>{held=held===sku?'':sku;paint();tell(held?displayCode(held)+' · เลือกช่องที่มีกรอบสีเขียว':'เลือกการ์ดที่จะติดตั้ง')};
  b.ondragstart=e=>{held=sku;e.dataTransfer.setData('text/plain',sku);paint()};
  return b;
 });
 const slots=selectors.map((s,i)=>{
  const p=slotPosition(model,i),b=make(frame,'');
  b.dataset.plugSlot=String(i+1);
  Object.assign(b.style,{left:100*(p.x-p.w/2)+'%',top:100*(p.y-p.h/2)+'%',width:100*p.w+'%',height:100*p.h+'%'});
  const plug=()=>{
   if(!held){s.focus();s.scrollIntoView({block:'center'});return}
   if(!allowed(i,held)){tell('การ์ดไม่ตรงสล็อตหรือไม่ผ่านเงื่อนไขของแชสซี',true);return}
   s.value=held;held='';update();
  };
  b.onclick=plug;
  b.ondragover=e=>{if(held&&allowed(i,held))e.preventDefault()};
  b.ondrop=e=>{e.preventDefault();if(held&&e.dataTransfer.getData('text/plain')===held)plug()};
  return b;
 });
 function paint(){
  for(const b of list){
   const sku=b.dataset.plugCard;
   b.disabled=!selectors.some((_,i)=>allowed(i,sku));
   b.draggable=!b.disabled;b.setAttribute('aria-pressed',String(held===sku));
  }
  slots.forEach((b,i)=>{
   const sku=selectors[i].value;
   b.title='Slot '+(i+1)+' · '+(sku?displayCode(sku):'ว่าง');b.setAttribute('aria-label',b.title);
   b.textContent=String(i+1);
   b.style.backgroundImage=sku?'url("'+plateFile(sku)+'")':'none';
   b.classList.toggle('target',!!held&&allowed(i,held));
  });
  host.querySelector('[data-save]').disabled=root.querySelector('#peApply').disabled;
 }
 host.querySelector('input').oninput=e=>{for(const b of list)b.hidden=!b.title.toLowerCase().includes(e.target.value.trim().toLowerCase())};
 host.querySelector('[data-release]').onclick=()=>{held='';paint()};
 host.querySelector('[data-save]').onclick=()=>root.querySelector('#peApply').click();
 return paint;
}
