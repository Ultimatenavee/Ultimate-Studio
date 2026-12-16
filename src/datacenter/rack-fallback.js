// Render the same rack elevations and details as the printable report.
// The project editor owns the data. Changing this view never saves a project.
export function rackFallback({host,racks,editor,select,selected,exportRack,onStation}){
 const root=document.createElement('section');
 root.id='rack2d';
 root.innerHTML=`<div class="lite-world" hidden>
   <canvas tabindex="0" aria-label="ห้อง Datacenter 3D แบบประหยัดกราฟิก"></canvas>
   <div class="lite-hint">3D ประหยัดกราฟิก · WASD เดิน · ลากเพื่อมองรอบห้อง · คลิกตู้เพื่อดูหน้าตรง · Scroll เลื่อน U · Ctrl + Scroll ซูม</div>
   <div class="lite-bar">
    <button data-station hidden>ประตูไปหมอชิต</button>
    <button data-aisle-view>ทางเดิน</button><button data-face>หน้าตรง</button>
    <button data-move="a" aria-label="เดินซ้าย">←</button><button data-move="w" aria-label="เดินหน้า">↑</button>
    <button data-move="s" aria-label="ถอยหลัง">↓</button><button data-move="d" aria-label="เดินขวา">→</button>
    <button data-near aria-label="ซูมเข้า">＋</button><button data-far aria-label="ซูมออก">−</button>
   </div></div>
   <div class="flat-head"><div><small>DATACENTER / 2D</small>
  <h2>มุมมองตู้ Rack</h2></div><button type="button" data-detail>รายละเอียด 2D</button><button type="button" data-retry>ลองเปิด WebGL อีกครั้ง</button></div>
  <p role="status" data-reason></p>
  <div class="flat-actions">
   <select aria-label="เลือกตู้ Rack"></select>
   <button type="button" data-project>โปรเจกต์</button>
   <button type="button" data-patch="boards">การ์ด / DWDM</button>
   <button type="button" data-patch="connect">เดินสาย</button>
   <button type="button" data-export>ส่งออก / Bayface ↗</button>
  </div>
  <p data-feedback role="alert"></p>
  <div class="flat-body"><div data-drawing></div><div data-list></div></div>`;
 const find=q=>root.querySelector(q),picker=find('select'),drawing=find('[data-drawing]'),list=find('[data-list]'),feedback=find('[data-feedback]');
 const project=find('[data-project]');
 project.hidden=!editor.projects;
 project.onclick=()=>editor.projects?.open();
 find('[data-export]').onclick=exportRack;
 for(const button of root.querySelectorAll('[data-patch]'))button.onclick=async()=>{
  try{
   const {openPatchStudio}=await import('./patch-ui.js');
   if(root.isConnected)openPatchStudio({editor,selected:selected(),initialTab:button.dataset.patch});
  }catch(e){feedback.textContent='เปิดเครื่องมือไม่ได้ · '+e.message}
 };
 let room=null;
 const world=find('.lite-world'),toggle=find('[data-detail]');
 function changeView(show){
  const visible=!!room&&show;
  room?.stop();world.hidden=!visible;root.classList.toggle('room-open',visible);
  root.scrollTop=0;
  toggle.hidden=!room;toggle.textContent=visible?'รายละเอียด 2D':'กลับห้อง 3D';
  if(visible)world.querySelector('canvas').focus({preventScroll:true});
 }
 toggle.onclick=()=>changeView(world.hidden);
 const station=find('[data-station]');
 station.hidden=!onStation;
 station.onclick=()=>room?.viewStationDoor();
 find('[data-aisle-view]').onclick=()=>room?.place();
 find('[data-face]').onclick=()=>room?.place(true);
 find('[data-near]').onclick=()=>room?.zoom(1.22);
 find('[data-far]').onclick=()=>room?.zoom(1/1.22);
 picker.onchange=()=>{select(+picker.value,false);room?.place(true)};
 let revision=0,launch=0;
 function row(title,lines){
  const el=document.createElement('details'),heading=document.createElement('summary');
  heading.textContent=title;el.append(heading);
  for(const line of lines){const p=document.createElement('p');p.textContent=line;el.append(p)}
  list.append(el);
 }
 async function refresh(){
  if(!root.isConnected)return;
  const n=++revision;
  room?.update();
  const i=Math.min(selected(),racks.length-1),rack=racks[i];
  picker.replaceChildren(...racks.map((r,index)=>new Option(r.name+' · '+(r.units||42)+'U',index,false,index===i)));
  for(const control of root.querySelectorAll('select,[data-patch],[data-export]'))control.disabled=!rack;
  drawing.replaceChildren();list.replaceChildren();feedback.textContent='';
  if(!rack){feedback.textContent='เปิดโปรเจกต์ที่มีตู้ Rack เพื่อดูอุปกรณ์';return}
  try{
   const {sheetData,drawElevation}=await import('./rack-sheet.js');
   if(n!==revision)return;
   const {equipment,wiring}=sheetData(racks,rack);
   const h=document.createElement('h3');
   h.textContent=equipment.length+' อุปกรณ์ · '+wiring.length+' สาย';
   list.append(h);
   for(const item of [...equipment,...wiring])row(item.title,item.lines);
   const canvas=document.createElement('canvas');
   canvas.setAttribute('aria-label','ภาพด้านพอร์ตของ '+rack.name);
   await drawElevation(canvas,equipment,rack.units||42);
   if(n===revision)drawing.append(canvas);
  }catch(e){if(n===revision)feedback.textContent='แสดงภาพตู้ไม่ได้ · '+e.message}
 }
 return {
  async open(reason,retry){
   find('[data-reason]').textContent=reason+' ลองปิดแท็บ 3D ที่ไม่ได้ใช้ หรือตรวจการเร่งกราฟิกในเบราว์เซอร์';
   find('[data-retry]').onclick=retry;
   host.append(root);changeView(false);refresh();
   const museum=document.getElementById('openMuseum');
   museum.disabled=true;museum.title='ห้อง Device Library 3D ต้องใช้ WebGL 2 · เลือก Device Library เพื่อดูรายการอุปกรณ์';
   const id=++launch;
   try{
    const {createRoom}=await import('./software-room.js');
    if(id!==launch||!root.isConnected)return;
    room=createRoom(world.querySelector('canvas'),{racks,select,selected,editor,onStation,detail:()=>changeView(false)});
    changeView(true);room.update();
    const target=editor.stationRackIndex();
    if(target>=0&&selected()===target)room.place(true);
   }catch(error){room?.dispose();room=null;changeView(false);console.warn('Room view',error)}
  },
  active:()=>root.isConnected,
  refresh,
  close(){launch++;revision++;room?.dispose();room=null;root.remove();document.getElementById('openMuseum').removeAttribute('title')}
 };
}
