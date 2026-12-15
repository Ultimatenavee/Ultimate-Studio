import {validateRacks,clone} from './rack-placement.js';
import {validatePlan,links} from './patch-plan.js';
import {racks,devices} from './data.js';

const format='ultimate-datacenter',prefix=format+'-site-v1:';
const known=new Set(['generic-network-device',...devices.map(d=>d.id)]);
const limits={name:100,site:100,code:40,building:80,floor:40,room:100,owner:100,notes:800};
const labels={name:'ชื่อโปรเจกต์',site:'ชื่อไซต์',code:'รหัสไซต์',building:'อาคาร',floor:'ชั้น',room:'ห้อง / โซน',owner:'ผู้รับผิดชอบ',notes:'หมายเหตุ'};
const hints={name:'เช่น Core Network Upgrade',site:'เช่น Bangkok DC 01',code:'BKK-01',building:'อาคาร A',floor:'ชั้น 3',room:'Data Hall 1',owner:'ชื่อหรือทีม',notes:'ขอบเขตงานหรือข้อกำหนดของไซต์'};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function metadata(source){
 const info={};
 for(const [key,length] of Object.entries(limits)){
  const value=source?.[key]??'';
  if(typeof value!=='string'||value.length>length)throw Error('ตรวจสอบ'+labels[key]);
  info[key]=value.trim();
 }
 if(!info.name||!info.site)throw Error('กรอกชื่อโปรเจกต์และชื่อไซต์');
 return info;
}
export function parseSite(doc){
 if(!doc||doc.format!==format||doc.version!==1)throw Error('เลือกไฟล์ Datacenter Project เวอร์ชัน 1');
 const info=metadata(doc.info),saved=validateRacks(doc.racks,known);
 if(!saved.length)throw Error('ต้องมีอย่างน้อย 1 ตู้');
 const safeId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(id);
 for(const r of saved){
  if(!safeId(r.id)||Math.abs(r.x)>10||Math.abs(r.z)>11||typeof (r.note??'')!=='string')throw Error('ตรวจสอบรหัสและตำแหน่งตู้');
  for(const item of r.items){
   if(!safeId(item.id)||item.kind&&!safeId(item.kind)||item.model&&!known.has(item.model))throw Error('ตรวจสอบรหัสอุปกรณ์');
   for(const l of item.patchLeads||[])if(!safeId(l.id))throw Error('รหัสสายไม่ถูกต้อง');
  }
 }
 validatePlan(saved,devices);
 return {format,version:1,info,racks:saved};
}
const filename=info=>[info.code||info.site,info.name].join('-').replace(/[^\p{L}\p{M}\p{N}_.-]+/gu,'-').slice(0,120)+'.uts-dc.json';
export function projectManager({blank,replace,busy,hasLegacy,showcase}){
 const $=id=>document.getElementById(id);
 const button=$('dcProject'),dialog=document.createElement('dialog');
 dialog.id='siteProject';dialog.setAttribute('aria-labelledby','siteHeading');
 $('stage').append(dialog);
 let active=null,previewed=false,mode='new',working=false,warning='',memoryOnly=false;
 const now=()=>new Date().toISOString();
 const file=()=>({format,version:1,info:active.info,racks});
 const report=msg=>{$('siteError').textContent=msg};
 const savedProjects=()=>{
  const list=[];
  try{
   for(let i=0;i<localStorage.length;i++){
    const key=localStorage.key(i);
    if(!key?.startsWith(prefix))continue;
    try{
     const value=JSON.parse(localStorage.getItem(key));
     if(key===prefix+value.id&&value.format===format&&value.version===1&&Array.isArray(value.racks))list.push(value);
    }catch{warning='บางไฟล์ในเครื่องอ่านไม่ได้ ข้อมูลเดิมยังคงอยู่'}
   }
  }catch{warning='เบราว์เซอร์ปิดการจัดเก็บข้อมูล กรุณาดาวน์โหลดไฟล์ก่อนออก'}
  return list.sort((a,b)=>String(b.updated).localeCompare(String(a.updated)));
 };
 function updateButton(){
  button.innerHTML='<span aria-hidden="true">▱</span> '+esc(active?.info.name||(showcase?'ตู้ตัวอย่าง':'โปรเจกต์'))+' <span aria-hidden="true">⌄</span>';
  button.title=active?[active.info.site,active.info.room,memoryOnly?'ยังไม่บันทึก':'บันทึกบนเครื่องแล้ว'].filter(Boolean).join(' · '):'สร้างหรือเปิดโปรเจกต์';
  button.classList.toggle('unsaved',memoryOnly);
  button.setAttribute('aria-label','โปรเจกต์ · '+button.title);
 }
 function persist(){
  if(!active){hasLegacy=true;showcase=false;updateButton();return false}
  const key=prefix+active.id;
  try{
   const old=localStorage.getItem(key);
   if(old&&JSON.parse(old).revision!==active.revision)throw Error('โปรเจกต์ถูกแก้ไขในอีกแท็บ');
   const entry={...file(),id:active.id,revision:crypto.randomUUID(),updated:now()};
   localStorage.setItem(key,JSON.stringify(entry));
   active.revision=entry.revision;memoryOnly=false;warning='';
  }catch(e){
   memoryOnly=true;
   warning=(e.message.startsWith('โปรเจกต์')?e.message:'พื้นที่บันทึกในเครื่องไม่พร้อม')+' · ดาวน์โหลดไฟล์เพื่อเก็บงานล่าสุด';
  }
  updateButton();return true;
 }
 async function activate(doc,local=null){
  if(working||busy())throw Error('รอให้บันทึกงานปัจจุบันเสร็จก่อน');
  if(memoryOnly&&!confirm('งานนี้ยังไม่ได้บันทึกลงเครื่อง ต้องการสลับโปรเจกต์โดยไม่เก็บการเปลี่ยนแปลงหรือไม่'))return;
  const checked=parseSite(doc);
  working=true;dialog.setAttribute('aria-busy','true');
  const submit=dialog.querySelector('button[type=submit]');
  if(submit){submit.disabled=true;submit.textContent='กำลังเปิด…'}
  try{
   await replace(checked.racks);
   active={id:local?.id||crypto.randomUUID(),info:checked.info,revision:local?.revision};
   persist();dialog.close();
  }finally{
   working=false;dialog.removeAttribute('aria-busy');
   if(submit){submit.disabled=false;submit.textContent='เริ่มออกแบบ →'}
  }
 }
 function download(){
  if(!active)return;
  const blob=new Blob([JSON.stringify(file(),null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename(active.info);a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }
 const field=(key,required=false)=>'<label class="site-'+key+'">'+labels[key]+(required?' *':'')+'<input name="'+key+'" maxlength="'+limits[key]+'" placeholder="'+hints[key]+'" '+(required?'required':'')+'></label>';
 function render(){
  const list=savedProjects(),editing=mode==='edit',history=mode==='list';
  const title=history?'โปรเจกต์บนเครื่องนี้':editing?'รายละเอียดโปรเจกต์':'สร้างโปรเจกต์';
  const stats=editing||mode==='copy'?racks.length+' ตู้ · '+racks.flatMap(r=>r.items).length+' อุปกรณ์ · '+links(racks).length+' สาย':'';
  dialog.innerHTML=`
   <div class="site-hero"><div><span>ULTIMATE　/　DATACENTER</span><h2 id="siteHeading" tabindex="-1" autofocus>${title}</h2>
   <p>${stats||'ออกแบบตู้ อุปกรณ์ และการเดินสายแยกตามไซต์'}</p></div>
   <svg viewBox="0 0 220 110" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.1">
   ${[0,1,2].map(i=>'<g transform="translate('+(18+i*43)+' '+(23-i*8)+')"><path fill="#153e53" d="M0 12 32 2 67 12 67 76 35 86 0 76Z"/><path d="M0 12 35 22 67 12 M35 22V86"/>'+Array.from({length:7},(_,j)=>'<path d="M5 '+(22+j*7)+'l24 7 M41 '+(30+j*7)+'l20 -6"/>').join('')+'</g>').join('')}
   </g></svg><button class="site-x" aria-label="ปิด" type="button" data-site-action="close">×</button></div>
   <nav>${[['new','＋ สร้างใหม่'],['list','บนเครื่อง ('+list.length+')'],...(active?[['edit','งานปัจจุบัน']]:[])].map(([k,v])=>'<button type="button" data-site-action="'+k+'" aria-pressed="'+(mode===k)+'">'+v+'</button>').join('')}
   <button type="button" data-site-action="open">เปิดไฟล์ ↗</button><input id="siteFile" type="file" accept=".json,application/json" hidden></nav>
   ${!active&&showcase&&mode!=='copy'?'<button type="button" class="site-showcase" data-site-action="tour"><span><b>สำรวจตู้ตัวอย่าง</b><small>PE · Aggregation · Access · DWDM</small></span><span>ดู 3D →</span></button>':''}
   ${history?'<section class="site-list">'+(list.map((p,n)=>'<button data-site-index="'+n+'"><b>'+esc(p.info?.name)+'</b><strong>'+esc(p.info?.code||p.info?.site)+'</strong><span>'+esc(p.info?.site)+' · '+p.racks.length+' ตู้</span><span>'+esc(new Date(p.updated).toLocaleString('th-TH',{dateStyle:'short',timeStyle:'short'}))+'</span></button>').join('')||'<p>ยังไม่มีโปรเจกต์ที่บันทึกไว้</p>')+'</section>':`
   <form id="siteForm"><div class="site-fields">
    ${field('name',true)}${field('site',true)}${field('code')}${field('building')}${field('floor')}${field('room')}${field('owner')}
    ${mode==='new'?'<label class="site-count">จำนวนตู้เริ่มต้น<input type="number" name="count" min="1" max="24" required value="24"></label>':''}
    <label class="site-notes">หมายเหตุ<textarea name="notes" maxlength="800" rows="2" placeholder="${hints.notes}"></textarea></label>
   </div><footer>${editing?'<button type="button" data-site-action="download">↓ บันทึกเป็นไฟล์</button><button type="button" data-site-action="copy">ทำสำเนา</button>':
    !active&&mode!=='copy'&&(hasLegacy||previewed)?'<button type="button" data-site-action="existing">'+(showcase?'บันทึกผังตัวอย่าง':'ใช้ผังเดิมบนเครื่อง')+'</button>':''}
    <button class="site-primary" type="submit">${editing?'บันทึกรายละเอียด':mode==='copy'?'บันทึกเป็นโปรเจกต์ใหม่':'เริ่มออกแบบ →'}</button></footer></form>`}
   <div class="site-foot"><span>●</span> บันทึกอัตโนมัติในเบราว์เซอร์นี้ · ย้ายเครื่องด้วยไฟล์ .uts-dc.json</div>
   <div id="siteError" role="alert">${esc(warning)}</div>`;
  const form=$('siteForm');
  if(form){
   if(editing||mode==='copy'&&active){
    for(const [key,v] of Object.entries(active.info))form.elements.namedItem(key).value=v;
    if(mode==='copy')form.elements.namedItem('name').value=active.info.name.slice(0,90)+' (สำเนา)';
   }
   form.onsubmit=async e=>{
    e.preventDefault();
    try{
     const values=Object.fromEntries(new FormData(form)),info=metadata(values);
     if(editing){active.info=info;persist();if(memoryOnly)report(warning);else dialog.close();return}
     const layout=mode==='copy'?clone(racks):clone(blank.slice(0,Number(values.count)));
     if(mode==='new')for(const r of layout)r.room=info.room;
     await activate({format,version:1,info,racks:layout});
    }catch(err){report(err.message)}
   };
  }
  $('siteFile').onchange=async e=>{
   const input=e.target.files[0];if(!input)return;
   try{
    if(input.size>8*1024*1024)throw Error('ไฟล์ใหญ่กว่า 8 MB');
    await activate(JSON.parse((await input.text()).replace(/^\uFEFF/,'')));
   }catch(err){report(err instanceof SyntaxError?'ไฟล์ JSON ไม่ถูกต้อง':err.message)}
   e.target.value='';
  };
  dialog.onclick=async e=>{
   const el=e.target.closest('button');if(!el||working)return;
   const action=el.dataset.siteAction;
   try{
    if(el.dataset.siteIndex!==undefined){
     const saved=list[Number(el.dataset.siteIndex)];
     if(saved.id===active?.id){dialog.close();return}
     return await activate(saved,saved);
    }
    if(action==='open')return $('siteFile').click();
    if(action==='close'||action==='tour')return dialog.close();
    if(action==='download'){
     active.info=metadata(Object.fromEntries(new FormData(form)));persist();download();return;
    }
    if(action){mode=action==='existing'?'copy':action;render()}
   }catch(err){report(err.message)}
  };
 }
 function open(){
  if(busy()||working||dialog.open)return;
  mode=active?'edit':savedProjects().length?'list':'new';
  if(document.pointerLockElement)document.exitPointerLock();
  render();dialog.showModal();
 }
 button.onclick=open;button.hidden=false;updateButton();
 dialog.addEventListener('close',()=>{previewed=true});
 dialog.addEventListener('cancel',e=>{if(working)e.preventDefault()});
 dialog.addEventListener('keydown',e=>e.stopPropagation());
 return {open,persist,info:()=>active?.info,notice:()=>memoryOnly?warning:''};
}
