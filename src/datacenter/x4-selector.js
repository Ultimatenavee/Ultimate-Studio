import {X4,cards} from './pe-boards.js';

export function installedPanel(boards=X4.snapshot().boards,config=X4.snapshot().x4){
 const [lpu,mpu]=X4.inventoryLines(boards);
 const edited=X4.inventoryProfile(boards,config).inventory!==X4.snapshot(config).x4.inventory;
 const pics=X4.picRows(boards);
 return `<section class="x4-observed" data-x4-inventory>
  <strong>X4 · ${edited?'ผังที่แก้ไขจากตัวอย่าง':'ผังตัวอย่างจาก display device'}</strong>
  <p>${edited?'แบบร่าง · เฉพาะตำแหน่งจากผังเดิม':'สถานะเมื่อบันทึก · 19 รายการ<br>Present · Registered · Normal'}</p>
  <dl>
   <dt>LPU</dt><dd>${lpu} · LC<br>4 ไม่พบในผลคำสั่ง</dd>
   <dt>MPU</dt><dd>${mpu} · MMB</dd>
   <dt>SFU</dt><dd>SFU1–SFU8 · 8 ใบ</dd>
   <dt>CLK</dt><dd>30 Master · 31 Slave</dd>
   <dt>PWR</dt><dd>PWRA</dd>
   <dt>FAN</dt><dd>FAN1–FAN3</dd>
  </dl>
  <small>LsId 0 ทุกแถว · SFU, CLK, PWR และ FAN มี Role เป็น OTHER</small>
  ${X4.hasPics(config)?`<p data-pic-summary><b>ผัง PIC · ${pics.reduce((s,p)=>s+p.count,0)} พอร์ตจำลอง</b><br>${pics.map(X4.picLabel).join('<br>')}${boards[2]?'<br>3/1 · ไม่มีข้อมูล':''}</p>
  <small>ตำแหน่งและเลข P เป็นภาพจำลอง · เทียบรูปแบบพอร์ตกับ <a href="${X4.picReference}" target="_blank" rel="noopener">Huawei X Series หน้า 18</a> ยังไม่ยืนยัน BOM, RTU หรือพอร์ตที่เปิดจริง</small>`:'<p>ยังไม่ทราบพอร์ต · ตรวจรุ่นด้วย display elabel ?</p>'}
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
