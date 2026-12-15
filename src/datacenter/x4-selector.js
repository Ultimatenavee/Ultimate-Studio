import {X4,cards} from './pe-boards.js';

export function picSummary(boards,config){
 if(!X4.hasPics(config)&&!boards?.some(X4.isFlex))return '';
 const pics=X4.picRows(boards);
 return '<section class="x4-observed" data-pic-summary><strong>ผัง PIC · '+pics.reduce((s,p)=>s+p.count,0)+' พอร์ตจำลอง</strong>'+
  [...new Set(pics.map(p=>p.spec||p.type))].map(key=>{
   const list=pics.filter(p=>(p.spec||p.type)===key),first=list[0];
   return '<p><b>'+first.type+'</b><br>'+list.map(p=>p.slot+'/'+p.pic).join(', ')+' · '+list.length+' × '+first.count+' พอร์ต '+(first.spec?first.spec.rates+'<br>'+first.spec.model+' · '+first.spec.bom:first.gb+'G')+'</p>';
  }).join('')+(boards[2]==='LPU-3'?'<small>3/1 · ไม่มีข้อมูล</small>':'')+
  '<small>'+(pics.some(p=>!p.spec)?'PIC ที่ไม่แสดง BOM ระบุเฉพาะชนิด · ':'')+'ยังไม่ยืนยัน RTU หรือสถานะพอร์ตจริง</small></section>';
}
export function installedPanel(boards=X4.snapshot().boards,config=X4.snapshot().x4){
 const [lpu,mpu]=X4.inventoryLines(boards);
 const edited=X4.inventoryProfile(boards,config).inventory!==X4.snapshot(config).x4.inventory;
 const pics=X4.picRows(boards);
 const fitted=boards.flatMap((code,i)=>{const c=X4.carrier(code);return c?['Slot '+(i+1)+' · '+c.name+' · '+c.model+' · '+c.bom]:[]});
 if(X4.hasElabel(config)){
  const refs=[...new Set(pics.map(p=>p.spec).filter(Boolean))];
  return `<section class="x4-observed" data-x4-inventory>
   <strong>X4 · ${edited?'แบบร่างจาก eLabel':'ตัวอย่างจาก eLabel'}</strong>
   <p>${fitted.join('<br>')}</p>
   <p data-pic-detail>${pics.map(X4.picLabel).join('<br>')}${edited?'':'<br>3/1 และ Slot 4 ไม่พบในข้อมูลต้นทาง'}</p>
   <p>${X4.equipment(boards,config).join('<br>')}</p>
   <small>เลข P เป็นตำแหน่งจำลอง · GE ใช้ SFP และ 10GE ใช้ SFP+ · 10GE LAN/WAN ใช้โหมดเดียวกันทุกกลุ่ม 4 พอร์ต เริ่มที่ P0 · 40/50/100GE เลือกความเร็วเอง<br>Huawei ระบุค่าเริ่มต้น 100 Mbit/s สำหรับ 10GE และการ์ด 5 พอร์ต จนกว่าจะเปิด RTU ที่ตรงกัน</small>
   <p>${refs.map(s=>'<a target="_blank" rel="noopener" href="'+s.url+'">'+s.model+' · Huawei ↗</a>').join('<br>')}</p>
  </section>`;
 }
 return `<section class="x4-observed" data-x4-inventory>
  <strong>X4 · ${edited?'ผังที่แก้ไขจากตัวอย่าง':'ผังตัวอย่างจาก display device'}</strong>
  <p>${edited?'แบบร่าง · อ้างอิงผังเดิม':'สถานะเมื่อบันทึก · 19 รายการ<br>Present · Registered · Normal'}</p>
  <dl>
   <dt>LPU</dt><dd>${lpu} · LC<br>4 ไม่พบในผลคำสั่ง</dd>
   <dt>MPU</dt><dd>${mpu} · MMB</dd>
   <dt>SFU</dt><dd>SFU1–SFU8 · 8 ใบ</dd>
   <dt>CLK</dt><dd>30 Master · 31 Slave</dd>
   <dt>PWR</dt><dd>PWRA</dd>
   <dt>FAN</dt><dd>FAN1–FAN3</dd>
  </dl>
  <small>LsId 0 ทุกแถว · SFU, CLK, PWR และ FAN มี Role เป็น OTHER</small>
  ${fitted.length?'<p>'+fitted.join('<br>')+'</p>':''}
  ${X4.hasPics(config)||pics.length?`<p data-pic-detail><b>ผัง PIC · ${pics.reduce((s,p)=>s+p.count,0)} พอร์ตจำลอง</b><br>${pics.map(X4.picLabel).join('<br>')}${boards[2]==='LPU-3'?'<br>3/1 · ไม่มีข้อมูล':''}</p>
  <small>ตำแหน่งและเลข P เป็นภาพจำลอง · เทียบรูปแบบพอร์ตกับ <a href="${X4.picReference}" target="_blank" rel="noopener">Huawei X Series หน้า 18</a> ยืนยันรุ่นเฉพาะ PIC ที่แสดง BOM · ยังไม่ยืนยัน RTU หรือพอร์ตที่เปิดจริง</small>`:'<p>ยังไม่ทราบพอร์ต · ตรวจรุ่นด้วย display elabel ?</p>'}
 </section>`;
}
// All strings in this panel are static vendor identifiers from the allowlist.
// The UI refers to a homogeneous set of 8 SFUs, not 8 independent mixed SKUs.
export function x4Panel(item,direct=false){
 if(item.model!==X4.model)return '';
 if(X4.isObserved(item.x4))return installedPanel(item.boards,item.x4);
 const current=item.x4||X4.reference;
 const row=X4.lookup(current.sfu);
 const option=(value,label,selected)=>'<option value="'+value+'"'+(selected?' selected':'')+'>'+label+'</option>';
 return `<section class="x4-config">
  <div><strong>SFU 1–8 · 7+1</strong><span>${item.x4?'ชุดที่บันทึก':'ชุดอ้างอิง'} · ${X4.part}</span></div>
  <label>Software Version<select data-x4-version>${X4.versions.map(v=>option(v,v,v===current.version)).join('')}</select></label>
  <label>SFU · ใช้ BOM เดียวทั้ง 8 ใบ<select data-x4-sfu>${X4.fabrics.map(r=>option(r.bom,r.name+' · '+r.bom,r===row)).join('')}</select></label>
  <small data-x4-summary aria-live="polite"></small><small data-x4-notes aria-live="polite">${x4Notes(item.boards)}</small>
  <div><details><summary>คู่ที่รองรับ · Huawei</summary>
   <p>${X4.chassis} · ช่อง 1–4 สำหรับ LPU และ 5–6 สำหรับ MPU เลือกได้เฉพาะรุ่นซอฟต์แวร์ที่ตรวจสอบแล้ว</p>
   ${X4.fabrics.map(r=>`<p><a target="_blank" rel="noopener" href="${X4.url(r.bom,r.sku)}">${r.name} · ${r.bom} ↗</a><br>${r.sku}<br>${r.min[X4.mpu]===r.min[X4.lpu]?'MPU + LPU ตั้งแต่ '+r.min[X4.lpu]:'MPU ตั้งแต่ '+r.min[X4.mpu]+'<br>LPU ตั้งแต่ '+r.min[X4.lpu]}</p>`).join('')}
   <p><a id="x4FullTable" href="x4-compatibility.html" target="_blank" rel="noopener">ค้นหาการ์ดทั้งหมด 104 BOM ↗</a></p>
   <a href="${X4.url(X4.part,X4.chassis)}" target="_blank" rel="noopener">ดูแชสซีใน Hardware Center ↗</a></details>
   ${direct&&!item.boards?'<button type="button" data-action="emptyX4">เริ่มสล็อตว่าง</button>':''}</div>
 </section>`;
}
export function x4Notes(boards){
 return [...new Set((boards||[]).filter(Boolean).map(sku=>{
  const card=cards[sku];
  const note=card?.note||(card?.placeholder&&card.label.includes('รอยืนยัน')?'ยังไม่มีข้อมูลพอร์ตหรือบอร์ดลูกที่ตรวจได้':'');
  return note?sku+' · '+note:'';
 }).filter(Boolean))].join(' / ');
}
export function x4Selection(root){
 const sfu=root.querySelector('[data-x4-sfu]'),version=root.querySelector('[data-x4-version]');
 return sfu&&version?{sfu:sfu.value,version:version.value}:undefined;
}
export function renderX4Choices(root){
 const config=x4Selection(root);if(!config)return;
 const row=X4.lookup(config.sfu);
 if(!row)return;
 for(const option of root.querySelector('[data-x4-sfu]').options){
  const r=X4.lookup(option.value);
  option.disabled=!!X4.issue({...config,sfu:r.bom});
  option.textContent=r.name+' · '+r.bom+(option.disabled?' · ต้องใช้ '+r.min[X4.mpu]+' ขึ้นไป':'');
 }
 const table=root.querySelector('#x4FullTable');
 if(table)table.href='x4-compatibility.html?'+new URLSearchParams(config);
 const note=root.querySelector('[data-x4-summary]');
 note.textContent=row.sku+' · '+(X4.issue(config,X4.lpu)||'รองรับ MPUA1 และ LPUI-2T-CM');
 note.classList.toggle('x4-blocked',!!X4.issue(config,X4.lpu));
 for(const el of root.querySelectorAll('[data-pe-card],select[data-slot] option')){
  const sku=el.dataset.peCard||el.value;if(!sku)continue;
  if(X4.isFlex(sku)){el.disabled=!el.selected;continue}
  const reason=X4.issue(config,sku);
  el.disabled=!!reason;el.title=reason;
  if(el.dataset.peCard){
   el.draggable=!reason;
   let note=el.querySelector('.x4-reason');
   if(!note){note=document.createElement('small');note.className='x4-reason';el.querySelector('span:last-of-type').append(note)}
   note.textContent=reason;
  }
 }
}

// Both editors use the same two-stage operation and compatibility checks.
// Reopening an old diagram never implies that a particular SKU was fitted.
export function mountPicPicker(root,boards,config,onChange,tell,device){
 const host=root.querySelector('[data-flex-picker]');
 if(!host)return;
 const slots=boards.slice(0,4);
 const eligible=slots.map((code,i)=>!code||X4.parts(code)?i:-1).filter(i=>i>=0);
 if(!eligible.length){
  host.innerHTML='<strong>LPUF · ไม่มีสล็อตว่าง</strong><small>ถอดแผงเดิมก่อนติดตั้ง LPUF · LPUI มีพอร์ตในตัว</small>';return;
 }
 const selected=root.dataset.lpufUnit===device?Number(root.dataset.lpufIndex):-1;
 const idx=eligible.includes(selected)?selected:eligible.find(i=>X4.carrier(slots[i])&&X4.parts(slots[i]).includes(''))??eligible.find(i=>X4.carrier(slots[i]))??eligible.find(i=>!slots[i])??eligible[0];
 function render(i){
  root.dataset.lpufUnit=device;root.dataset.lpufIndex=String(i);
  const old=slots[i],parent=X4.carrier(old),row=X4.parts(old);
  const sample=X4.isObserved(config);
  const title=sku=>X4.carrier(sku)?.name||(!sku?'ว่าง':X4.parts(sku)?'รอระบุรุ่น':'มีแผงแล้ว');
  const step='<strong>1 · เลือกสล็อตและแผงแม่ LPUF</strong><div class="pic-grid">'+
   slots.map((s,k)=>'<button type="button" data-lpuf-slot="'+(k+1)+'" aria-pressed="'+(k===i)+'" '+(eligible.includes(k)?'':'disabled')+'>Slot '+(k+1)+'<small>'+title(s)+'</small></button>').join('')+'</div>';
  const status=X4.hasElabel(config)?'8 × SFUI-4T-F · 03050KAS · รอยืนยัน VRP':sample?'ผังตัวอย่าง · ยังไม่ทราบ SFU และ VRP จริง':'ตรวจคู่ SFU และ VRP ตามชุดที่เลือก';
  const info='<small>'+status+' · <a href="'+X4.picFamilies+'" target="_blank" rel="noopener">ตาราง Huawei ↗</a></small>';
  host.innerHTML=step;
  host.querySelectorAll('[data-lpuf-slot]').forEach(b=>b.onclick=()=>render(Number(b.dataset.lpufSlot)-1));
  const run=(fn,msg)=>{try{onChange(fn(),msg)}catch(e){tell(e.message,true)}};
  const controls=document.createElement('div');controls.className='lpuf-flow';host.append(controls);
  if(!parent){
   const available=X4.carriers.filter(c=>!X4.carrierIssue(config,c.key));
   const reason=X4.carrierIssue(config,X4.carriers[0].key);
   controls.innerHTML=(old?'<small>ผังเดิมไม่ระบุแผงแม่ · เลือกรุ่นเพื่อเก็บ PIC และสายเดิม</small>':'')+
    (available.length?available.map(c=>'<button type="button" data-install-lpuf="'+c.key+'"><span>'+c.name+'<small>'+c.model+' · '+c.bom+'</small></span><b>'+(old?'ระบุรุ่น':'ใส่')+' '+(i+1)+'</b></button>').join(''):
     '<small data-lpuf-blocked>'+reason+' · ตรวจ Software Version และ SFU ด้านล่าง</small>')+
    '<small>ระบุแผงแม่ก่อนเพิ่ม PIC</small>'+info;
   controls.querySelectorAll('[data-install-lpuf]').forEach(b=>b.onclick=()=>{
    const key=b.dataset.installLpuf;
    run(()=>X4.installCarrier(boards,config,i,key),titleFor(key)+' · Slot '+(i+1));
   });
   if(!row)return;
  }else{
   const reason=X4.carrierIssue(config,parent.key);
   controls.innerHTML='<strong>Slot '+(i+1)+' · '+parent.name+'</strong><small>'+parent.model+' · '+parent.bom+'</small>'+info+
    (reason?'<small data-lpuf-blocked>'+reason+'</small>':'')+
    (!row.some(Boolean)?'<button type="button" data-remove-lpuf>ถอดแผงแม่</button>':'');
   const remove=controls.querySelector('[data-remove-lpuf]');
   if(remove)remove.onclick=()=>run(()=>{const next=boards.slice();next[i]='';return next},'ถอด LPUF · Slot '+(i+1));
  }
  const panel=document.createElement('div');panel.className='lpuf-flow';host.append(panel);
  const cells=row.map((type,j)=>({j,type,id:(i+1)+'/'+j}));
  const free=parent&&!X4.carrierIssue(config,parent.key)&&row.includes('');
  const details=t=>{
   const s=X4.variant(parent,t);
   if(s)return s.model+' · '+s.bom+'<br>'+(t===X4.ten?'36 × 1/10G · SFP / SFP+':'5 × 40/50/100G · QSFP28');
   return 'P1T · '+(t===X4.ten?'36 × 10G · SFP+':'5 × 100G · QSFP28');
  };
  let held='',picked=null;
  panel.innerHTML='<strong>'+(parent?'2 · เลือก PIC สำหรับ Slot '+(i+1):'PIC เดิม · ถอดได้เท่านั้น')+'</strong>'+
   (free?parent.types.map(t=>'<button type="button" data-add-pic="'+t+'"><span>'+t+'<small>'+details(t)+'</small></span><b>＋</b></button>').join(''):'')+
   '<div class="pic-grid">'+cells.map(c=>'<button type="button" data-pic-cell="'+c.id+'" title="'+c.id+' · '+(c.type||'ว่าง')+'">'+c.id+'<small>'+(c.type?(c.type===X4.ten?'36 × ':'5 × ')+(X4.picSpec(old,c.j)?.rates||(c.type===X4.ten?'10G':'100G')):'ว่าง')+'</small></button>').join('')+'</div>'+
   '<small data-pic-hint aria-live="polite"></small><button type="button" data-remove-pic hidden>ถอด PIC</button>'+
   '<small>ผังจำลอง · ตรวจ VRP และ RTU ก่อนใช้งานจริง</small>';
  const hint=panel.querySelector('[data-pic-hint]'),remove=panel.querySelector('[data-remove-pic]');
  const buttons=[...panel.querySelectorAll('[data-add-pic]')],targets=[...panel.querySelectorAll('[data-pic-cell]')];
  function paint(){
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(held===b.dataset.addPic)));
   targets.forEach((b,n)=>{
    b.setAttribute('aria-pressed',String(picked===cells[n]));
    b.classList.toggle('pic-target',!!held&&!cells[n].type);
    b.disabled=held?!!cells[n].type:!cells[n].type;
   });
   remove.hidden=!picked;
   hint.textContent=picked?picked.id+' · '+picked.type+' · Delete':held?'แตะช่องสีเขียวเพื่อติดตั้ง':free?'เลือก PIC แล้วเลือกช่องย่อย':'เลือก PIC ที่ติดตั้งเพื่อถอด';
  }
  function apply(cell,type){
   run(()=>X4.changePic(boards,config,i,cell.j,type,X4.variant(parent,type)?.model),(type?'ติดตั้ง ':'ถอด ')+(type||cell.type)+' · '+cell.id);
  }
  buttons.forEach(b=>b.onclick=()=>{picked=null;held=held===b.dataset.addPic?'':b.dataset.addPic;paint();if(held)panel.querySelector('.pic-target')?.scrollIntoView({block:'nearest'})});
  targets.forEach((b,n)=>{
   b.onclick=()=>{if(held)return apply(cells[n],held);picked=picked===cells[n]?null:cells[n];paint()};
   b.onkeydown=e=>{
    if(e.key!=='Delete')return;
    e.preventDefault();e.stopPropagation();
    if(picked===cells[n]&&!e.repeat&&!e.isComposing&&!e.metaKey&&!e.ctrlKey&&!e.altKey)apply(picked,'');
   };
  });
  remove.onclick=()=>{if(picked)apply(picked,'')};
  paint();
 }
 function titleFor(key){return X4.carriers.find(c=>c.key===key).name}
 render(idx);
}
