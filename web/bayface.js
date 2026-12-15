'use strict';
(() => {
 const A=window.NOAH_APP,M=window.NOAH_BAYFACE_MODEL,G=window.NOAH_GEOMETRY,$=id=>document.getElementById(id),models=new Map(A.getCatalog().map(m=>[m.id,m])),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const accessories=new Map([...(window.NOAH_BAYFACE_ACCESSORIES||[]),...(window.NOAH_DWDM_CHASSIS||[])].map(a=>[a.id,a]));
 const unit=18,kinds={device:'อุปกรณ์',reserved:'พื้นที่จอง',blank:'Blank panel',patch:'Patch panel',power:'Power · AC / DC',odf:'ODF Box',dwdm:'DWDM · Optical Transport'};
 let active=false,selectedRack='',selectedItem='',lastProject='',draftModel='',draftAccessory='',dragAccessory='',drag=null,zoom=1,rackDrag=null,suppressClick=false,itemDrag=null,dragModel='',preview=null,landingGhost=null,ghostHost=null,presenting=false,inspectorWidth=300,resizeDrag=null,sections={rack:true,item:true},bayfaceExportBusy=false,handMode=false,panDrag=null;
 const data=()=>A.getProject().bayface||{title:'Data Center Bayface',racks:[],items:[]};
 function commit(fn){
  const next=data(),old=new Map(next.items.map(i=>[i.id,{...i}]));
  const attached=new Map();
  for(const i of next.items)for(const l of i.patchLeads||[]){
   attached.set(l.a.device,l.label);attached.set(l.b.device,l.label);
  }
  fn(next);
  const kept=new Set(next.items.map(i=>i.id));
  for(const item of next.items){
   const source=old.get(item.id);
   if(!source){
    if(!item.boards&&!item.mPic)Object.assign(item,globalThis.UTS_M_PIC?.sample(item.modelId));
    if(item.modelId===globalThis.UTS_X4?.model&&!item.boards&&!item.x4)Object.assign(item,globalThis.UTS_X4.snapshot());
    continue;
   }
   const same=source.kind===item.kind&&(source.kind==='device'?source.modelId===item.modelId:source.accessoryId===item.accessoryId);
   if(!same){
    if(attached.has(item.id))throw Error('ถอดสาย '+attached.get(item.id)+' ใน Simulator ก่อนเปลี่ยนรุ่นอุปกรณ์');
    delete item.mPic;delete item.x4;delete item.boards;delete item.patchLeads;continue;
   }
   if(source.mPic)item.mPic=source.mPic;
   if(source.x4)item.x4=source.x4;
   if(source.boards)item.boards=source.boards;
   if(source.patchLeads)item.patchLeads=source.patchLeads.filter(l=>kept.has(l.b.device));
  }
  const clean=M.validate(next,new Set(models.keys()));
  A.transaction(p=>{p.bayface=clean;});window.NOAH_EDITOR.saveLocal();
 }
 // Card artwork sits under a non-interactive SVG so the rack remains draggable.
 // Resolve a click against the scaled board boxes only after a stationary press.
 let pickedBoard=null;
 function pickBoard(element,x,y){
  pickedBoard=null;
  const id=element.dataset.bayfaceItem,item=data().items.find(i=>i.id===id);
  for(const plate of element.querySelectorAll('[data-board-slot]')){
   const rect=plate.getBoundingClientRect(),slot=+plate.dataset.boardSlot;
   if(!rect.width||!rect.height||x<rect.left||x>rect.right||y<rect.top||y>rect.bottom)continue;
   const sku=item?.boards?.[slot-1];
   if(sku)pickedBoard={id,slot,sku,project:A.getProject().id};
   return;
  }
 }
 function boardSelection(i){
  const p=pickedBoard;
  return p&&i&&p.id===i.id&&p.project===A.getProject().id&&i.boards?.[p.slot-1]===p.sku?p:null;
 }
 function removeSelectedBoard(){
  const pick=boardSelection(data().items.find(i=>i.id===selectedItem));
  if(pick)window.NOAH_DEVICE_VIEWER.editRackCards(selectedItem,pick);
 }
 function connections(d,i){
  if(!i)return '';
  const slots=(i.boards||[]).flatMap((sku,n)=>{
   const c=globalThis.UTS_X4?.carrier?.(sku);
   const label=c?[c.name,c.model,c.bom].join(' · '):sku;
   return sku?['<div>Slot '+(n+1)+' · '+esc(label)+'</div>']:[];
  });
  const slotTotal=slots.length;
  if(i.mPic)slots.splice(0,slots.length,...globalThis.UTS_M_PIC.describe(i.modelId,i.boards).map(s=>'<div>'+esc(s)+'</div>'));
  if(globalThis.UTS_X4?.hasPics?.(i.x4)||i.boards?.some(s=>globalThis.UTS_X4?.isFlex?.(s))){
   const pics=globalThis.UTS_X4.picRows(i.boards);
   slots.push('<div>ผังจำลอง '+pics.reduce((sum,p)=>sum+p.count,0)+' พอร์ต · ยังไม่ยืนยัน RTU</div>',
    ...pics.map(p=>'<div>'+esc(globalThis.UTS_X4.picLabel(p))+'</div>'));
  }
  const lines=[];
  for(const item of d.items)for(const l of item.patchLeads||[]){
   if(l.a.device!==i.id&&l.b.device!==i.id)continue;
   const far=d.items.find(o=>o.id===(l.a.device===i.id?l.b.device:l.a.device));
   const location=far?d.racks.find(r=>r.id===far.rackId)?.name+' · U'+far.u+' · '+far.label:'ไม่พบปลายสาย';
   lines.push('<div><strong>'+esc(l.label)+'</strong> · '+esc(l.medium.toUpperCase())+(l.speed?' · '+(l.speed/1000)+'G':'')+'<br>↔ '+esc(location)+'</div>');
  }
  const sf=i.x4&&globalThis.UTS_X4?.lookup(i.x4.sfu);
  const fabric=globalThis.UTS_X4?.hasElabel?.(i.x4)?globalThis.UTS_X4.equipment(i.boards,i.x4).map(s=>'<div>'+esc(s)+'</div>').join(''):globalThis.UTS_X4?.isObserved(i.x4)?'<div>ผังตัวอย่าง X4 · SFU1–8<br>CLK 30 Master / 31 Slave<br>PWRA · FAN1–3<br>ยังไม่ทราบ BOM และเวอร์ชัน</div>':sf?'<div>'+esc(sf.name)+' · '+esc(sf.bom)+' × 8<br>'+esc(i.x4.version)+'</div>':'';
  const picked=boardSelection(i);
  const plug=window.NOAH_DEVICE_VIEWER?.modular?.(i.modelId)?'<button type="button" data-bay-plug>ติดตั้งการ์ด · Chassis</button>'+
   (picked?'<button type="button" data-bay-remove>ถอดการ์ด Slot '+picked.slot+' · Delete</button>':''):'';
  if(!slots.length&&!lines.length&&!fabric)return plug;
  return plug+'<details open id="bayfaceConnections"><summary>'+slotTotal+' การ์ด · '+lines.length+' สาย</summary>'+fabric+slots.join('')+lines.join('')+'<button type="button" data-open-simulator>แก้ไขใน Simulator ↗</button></details>';
 }
 const defaultHeight=m=>m?.rackProfile?.occupiedU||1;
 document.addEventListener('click',async e=>{
  const button=e.target.closest?.('[data-copy-equipment],[data-copy-board]');
  if(!button)return;
  e.preventDefault();e.stopPropagation();
  try{
   if(button.dataset.copyBoard){
    const ref=(window.NOAH_DWDM_CHASSIS||[]).flatMap(p=>p.referenceCards).find(r=>r.code===button.dataset.copyBoard);
    await window.NOAH_BAYFACE_EXCEL.copyReference(ref.image);
   }else{
    const id=button.dataset.copyEquipment;
    await window.NOAH_BAYFACE_EXCEL.copyEquipment(accessories.get(id)||models.get(id));
   }
   A.toast('คัดลอกรูปแล้ว กด Ctrl+V ใน Excel');
  }catch(error){A.toast(error.message);}
 },true);
 document.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('[data-copy-equipment],[data-copy-board]'))e.stopPropagation();
 },true);
 const refreshBoardPalette=window.NOAH_CHASSIS?.bindLibrary($('bayfaceBoardAssets'),{
  enabled:()=>active&&!presenting,
  targetFor(owner){
   if(owner?.matches('[data-face]')){
    const host=$('bayfaceChassis'),item=host.readChassis?.(),profile=accessories.get($('bayfaceAccessory').value);
    return item&&profile?{item,profile}:null;
   }
   const item=data().items.find(i=>i.id===owner?.dataset.bayfaceItem);
   return item?{item,profile:accessories.get(item.accessoryId)}:null;
  },
  install(owner,card){
   if(owner.matches('[data-face]')){$('bayfaceChassis').installBoard(card);return;}
   const id=owner.dataset.bayfaceItem;
   commit(d=>{
    const item=d.items.find(i=>i.id===id);
    const assignment=M.cardPlacement(accessories.get(item?.accessoryId),item,card.board,card.slot);
    if(!assignment)throw Error('ช่องนี้ไม่ว่างหรือไม่รองรับการ์ด');
    item.cards.push(assignment);
   });
  }
 });
 function art(model,source,item){const f=G.imageFrame(model);return `<svg viewBox="${f.box.join(' ')}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><image href="${esc(source||model.displayImage||model.thumbnail)}" width="${f.width}" height="${f.height}"/>${item?.kind==='dwdm'?window.NOAH_CHASSIS.plates(model,item):window.NOAH_DEVICE_VIEWER?.pePlates?.(item,f.box)||''}</svg>`;}
 function accessoryReference(a,height){if(!a)return '<p class="small-note">เลือกรุ่น ODF / AC / DC เพื่อดูขนาดและการใช้งาน</p>';return `<p class="small-note"><strong>${esc(a.role)}</strong><br>${a.units}U · ${esc(a.configuration)}${a.fibers?'<br>'+esc(a.connector)+' · '+a.adapters+' adapters / '+a.fibers+' เส้นใย · '+esc(a.fiberMode):''}${a.input?'<br>Input: '+esc(a.input)+'<br>Output: '+esc(a.output):''}<br>${esc(a.useCase)}<br>${esc(a.note)}<br>${esc(a.imageNote||'')}${height&&height!==a.units?'<br>แบบนี้ใช้ '+height+'U ต่างจากขนาดอ้างอิง':''}<br><a href="${esc(a.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(a.sourceTitle)}</a></p>`;}
 function mountChassis(a,draft){
  const host=$('bayfaceChassis');
  if(!a?.slotLayout){host.innerHTML='';host.readChassis=undefined;return;}
  const old=data().items.find(i=>i.id===selectedItem);
  window.NOAH_CHASSIS.mount(host,a,draft||(old?.accessoryId===a.id?old:undefined));
 }
 function copyControl(item){
  const model=accessories.get(item?.accessoryId)||models.get(item?.modelId);
  if(!model?.displayImage&&!model?.thumbnail)return;
  const button=document.createElement('button');
  button.type='button';button.textContent='คัดลอกรูปอุปกรณ์สำหรับ Excel';
  button.onclick=async()=>{
   try{await window.NOAH_BAYFACE_EXCEL.copyEquipment(model,item);A.toast('คัดลอกแล้ว กด Ctrl+V ใน Excel');}
   catch(error){A.toast(error.message);}
  };
  $('bayfaceItemForm').appendChild(button);
 }
 function accessoryFields(reset=false){const kind=$('bayfaceKind').value,hardware=['odf','power','dwdm'].includes(kind),list=[...accessories.values()].filter(a=>a.kind===kind),current=$('bayfaceAccessory').value||(!selectedItem?draftAccessory:''),chosen=list.find(a=>a.id===current)||((reset||!selectedItem)?list[0]:null);$('bayfaceDeviceField').hidden=kind!=='device';$('bayfaceAccessoryField').hidden=!hardware;$('bayfaceRackReference').hidden=kind!=='device';$('bayfaceAccessoryReference').hidden=!hardware;$('bayfaceAccessory').innerHTML='<option value="">เลือกอุปกรณ์</option>'+list.map(a=>`<option value="${a.id}" ${a.id===chosen?.id?'selected':''}>${esc(a.name)}</option>`).join('');if(chosen)$('bayfaceAccessory').value=chosen.id;else $('bayfaceAccessory').value='';if(reset&&kind==='device')$('bayfaceHeight').value=defaultHeight(models.get($('bayfaceModel').value));if(reset&&chosen){$('bayfaceHeight').value=chosen.units;if(!selectedItem)$('bayfaceLabel').value=chosen.model;}$('bayfaceAccessoryReference').innerHTML=accessoryReference(chosen,+$('bayfaceHeight').value);mountChassis(chosen);}
 function addAccessory(accessoryId,rackId,u=1,smart=true){const a=accessories.get(accessoryId);if(!a)throw new Error('ไม่พบ ODF / Power รุ่นนี้');const item={id:A.uid('rackitem'),rackId,u,height:a.units,kind:a.kind,modelId:'',accessoryId:a.id,label:a.model,notes:'',color:'#202831'};if(smart)item.u=M.findSlot(data(),rackId,item.height,u);if(item.u===null)throw new Error('ไม่มีช่วง U ว่างต่อเนื่องพอ');commit(d=>d.items.push(item));selectedRack=rackId;selectedItem=item.id;onRender();}
 for(const [listId,optical] of [['bayfaceAccessoryList',false],['bayfaceDwdmList',true]])$(listId).innerHTML=[...accessories.values()].filter(a=>(a.kind==='dwdm')===optical).map(a=>`<div class="accessory-tile"><button type="button" class="catalog-card bayface-accessory-card" draggable="true" data-accessory="${a.id}" aria-label="เพิ่ม ${esc(a.name)}" title="${esc(a.name)} · ลากลง Rack"><span class="catalog-brand">${esc(a.brand)}</span><span class="catalog-image bayface-accessory-image" role="img" aria-label="${esc(a.name)}">${optical?art(a):`<img class="studio-render" loading="lazy" decoding="async" draggable="false" alt="" src="assets/datacenter/library/${esc(a.id)}-rack.webp">`}</span><span class="catalog-model-row"><strong>${esc(a.model)}</strong><span class="catalog-add" aria-hidden="true">+</span></span><span class="catalog-meta">${a.kind==='dwdm'?'DWDM':a.kind==='odf'?'ODF':a.id.startsWith('dc-')?'DC Power':'AC Power'} · ${a.units}U · ${esc(a.connector)}</span></button><button type="button" class="asset-copy" data-copy-equipment="${a.id}" aria-label="คัดลอกรูป ${esc(a.model)}">คัดลอกรูป</button></div>`).join('');
 $('bayfaceAccessoryList').onclick=e=>{const b=e.target.closest('[data-accessory]');if(!b||presenting)return;const a=accessories.get(b.dataset.accessory);if(!selectedRack){A.toast('เพิ่ม Rack ก่อนเลือกอุปกรณ์');return;}selectedItem='';draftAccessory=a.id;sections.item=true;inspector();toggleInspector(true);$('bayfaceKind').value=a.kind;accessoryFields(true);$('bayfaceAccessory').value=a.id;$('bayfaceHeight').value=a.units;$('bayfaceLabel').value=a.model;$('bayfaceAccessoryReference').innerHTML=accessoryReference(a,a.units);mountChassis(a);};
 $('bayfaceDwdmMenu').onclick=()=>{$('libraryShow').click();$('bayfaceDwdmLibrary').open=true;$('bayfaceDwdmLibrary').scrollIntoView?.({block:'nearest'});};
 $('bayfaceAccessoriesMenu').onclick=()=>{$('libraryShow').click();$('bayfaceAccessoryLibrary').open=true;$('bayfaceAccessoryLibrary').scrollIntoView?.({block:'nearest'});};
 $('bayfaceAccessoryList').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('bayfaceAccessoryList').onclick(e);}};
 $('bayfaceAccessoryList').ondragstart=e=>{const b=e.target.closest('[data-accessory]');if(b){dragAccessory=b.dataset.accessory;e.dataTransfer.setData('application/noah-accessory',dragAccessory);e.dataTransfer.effectAllowed='copy';}};
 $('bayfaceAccessoryList').ondragend=()=>{dragAccessory='';clearPreview();};
 for(const event of ['onclick','onkeydown','ondragstart','ondragend'])$('bayfaceDwdmList')[event]=$('bayfaceAccessoryList')[event];
 function switchTab(value){if(active&&!value){const p=A.getProject();$('projectStats').textContent=p.devices.length+' อุปกรณ์ · '+p.links.length+' การเชื่อมต่อ';}if(presenting)presentation(false);active=value;$('bayfaceAccessoryLibrary').hidden=!value;$('bayfaceDwdmLibrary').hidden=!value;document.body.classList.toggle('bayface-mode',value);$('topologyTab').setAttribute('aria-selected',String(!value));$('bayfaceTab').setAttribute('aria-selected',String(value));$('bayfaceWorkspace').hidden=!value;for(const id of ['editorTools','canvas'])$(id).hidden=value;$('serviceToolbar').hidden=value;if(value){window.NOAH_EDITOR.clearSelection(false);A.select(null);}onRender();}
 const rackX=(r,index)=>r.x??index*500;
 const ground=d=>Math.max(0,...d.racks.map(r=>r.units))*unit+90;
 function applyZoom(){const world=$('bayfaceWorld'),space=$('bayfaceSpace');if(world&&space){world.style.transform=`scale(${zoom})`;space.style.width=(+world.dataset.width*zoom)+'px';space.style.height=(+world.dataset.height*zoom)+'px';}$('bayfaceZoomValue').textContent=Math.round(zoom*100)+'%';}
 function setZoom(value){const canvas=$('bayfaceCanvas'),old=zoom;zoom=Math.max(.25,Math.min(3,value));applyZoom();canvas.scrollLeft=(canvas.scrollLeft||0)*zoom/old;canvas.scrollTop=(canvas.scrollTop||0)*zoom/old;}
 function fitRack(all=false){const d=data(),r=d.racks.find(r=>r.id===selectedRack);if(!r)return;const canvas=$('bayfaceCanvas'),rect=canvas.getBoundingClientRect(),w=all?Math.max(...d.racks.map((r,i)=>rackX(r,i)+480)):480,h=all?ground(d)+60:r.units*unit+150;setZoom(Math.min((rect.width-44)/w,(rect.height-44)/h));canvas.scrollLeft=all?0:rackX(r,d.racks.indexOf(r))*zoom;canvas.scrollTop=all?0:Math.max(0,ground(d)-r.units*unit-80)*zoom;}
 // Draw in unscaled rack coordinates. Device IDs are resolved afresh after
 // every transaction, so a moved device takes both ends of its leads with it.
 function wireLayer(d,width,height,rects,exporting=false){
  if(d.showWiring===false||!d.items.some(i=>i.patchLeads?.length))return '';
  const routes=window.NOAH_DEVICE_VIEWER?.wireRoutes?.(d,rects,exporting)||[];
  const n=routes.length;if(!n)return '';
  let paths='';
  for(const [i,{p,q,side,link:l,path,stroke}] of routes.entries()){
   const color=/^#[a-f0-9]{6}$/i.test(l.color)?l.color:'#468bb6';
   const label=l.label.length>20?l.label.slice(0,19)+'…':l.label;
   const w=label.length*6.9+16,x=p.x+(side<0?5:-w-5),y=p.y-6;
   paths+='<g data-wiring-path="'+i+'"><title>'+esc(l.label+' · '+l.a.port+' ↔ '+l.b.port)+'</title><path d="'+path+'" fill="none" stroke="#0b1e2b" opacity=".75" stroke-width="'+(stroke+.65)+'"/><path class="wire-core" d="'+path+'" fill="none" stroke="'+color+'" stroke-width="'+stroke+'" stroke-opacity=".94" pointer-events="stroke"/>';
   for(const v of [p,q])paths+='<circle cx="'+v.x+'" cy="'+v.y+'" r="2.2" fill="'+color+'" stroke="#132d40" stroke-width=".6"/>';
   if(!exporting)paths+='<g class="wire-tag" pointer-events="none"><rect x="'+x+'" y="'+(y-14)+'" width="'+w+'" height="17" rx="4" fill="#0b2236" stroke="'+color+'"/><text x="'+(x+w/2)+'" y="'+(y-2)+'" text-anchor="middle" font-size="11" fill="white">'+esc(label)+'</text></g>';
   paths+='</g>';
  }
  const body='<g class="bayface-wires" stroke-linejoin="round" stroke-linecap="round">'+paths+'</g>';
  return exporting?body:'<svg style="position:absolute;inset:0;pointer-events:none;z-index:6" width="'+width+'" height="'+height+'" aria-label="สายเชื่อมต่อ '+n+' เส้น">'+body+'</svg>';
 }
 function renderWiring(d){
  const button=$('bayfaceWiring'),world=$('bayfaceWorld');
  if(button){
   button.setAttribute('aria-pressed',String(d.showWiring!==false));
   button.textContent=d.showWiring===false?'แสดงสาย':'ซ่อนสาย';
   button.disabled=!d.items.some(i=>i.patchLeads?.length);
   button.onclick=()=>commit(next=>{next.showWiring=next.showWiring===false});
  }
  if(!world||d.showWiring===false||!d.items.some(i=>i.patchLeads?.length))return;
  const boxes=new Map(),base=world.getBoundingClientRect();
  for(const el of world.querySelectorAll('[data-bayface-item]')){
   const b=el.getBoundingClientRect();
   boxes.set(el.dataset.bayfaceItem,{rack:el.closest('[data-rack-position]').dataset.rackPosition,
    x:(b.left-base.left)/zoom,y:(b.top-base.top)/zoom,w:b.width/zoom,h:b.height/zoom});
  }
  world.insertAdjacentHTML('beforeend',wireLayer(d,world.dataset.width,world.dataset.height,boxes));
 }
 function onRender(){const p=A.getProject();if(p.id!==lastProject){selectedRack=selectedItem='';lastProject=p.id;}if(!active)return;const d=data();
  $('projectStats').textContent=d.racks.length+' ตู้ · '+d.items.length+' รายการ · '+d.items.reduce((n,i)=>n+(i.patchLeads?.length||0),0)+' สาย';
  if(!d.racks.some(r=>r.id===selectedRack))selectedRack=d.racks[0]?.id||'';if(!d.items.some(i=>i.id===selectedItem))selectedItem='';$('bayfaceTitle').value=d.title;
  $('bayfaceCanvas').innerHTML=d.racks.length?`<div id="bayfaceSpace"><div id="bayfaceWorld" data-width="${Math.max(...d.racks.map((r,i)=>rackX(r,i)+500))}" data-height="${ground(d)+90}" style="width:${Math.max(...d.racks.map((r,i)=>rackX(r,i)+500))}px;height:${ground(d)+90}px"><div class="rack-ground-guide" style="top:${ground(d)+28}px"></div>${d.racks.map((r,index)=>`<article class="bayface-rack ${r.id===selectedRack?'active':''}" data-rack-position="${r.id}" style="left:${rackX(r,index)}px;top:${ground(d)-r.units*unit-80}px"><button class="rack-drag-handle" data-rack-drag="${r.id}" aria-label="ลากย้าย ${esc(r.name)}" title="ลากย้าย Rack · ฐานตู้จะอยู่ระดับเดียวกัน">⠿ ย้ายตู้</button><button class="rack-name" data-rack-select="${r.id}" data-inline-rack="${r.id}" data-inline-field="name" title="${esc(r.name)}">${esc(r.name)}</button><p class="rack-phase"><span data-inline-rack="${r.id}" data-inline-field="phase" title="${esc(r.phase||'ดับเบิลคลิกเพื่อใส่ Site / Phase')}">${esc(r.phase||'Site / Phase')}</span> · ${r.units}U</p><div class="rack-shell"><div class="rack-slots" data-rack-drop="${r.id}" style="height:${r.units*unit}px">${Array.from({length:r.units},(_,i)=>`<div class="rack-slot" data-rack-slot="${r.id}" data-u="${r.units-i}" style="top:${i*unit}px"><span>${r.units-i}</span></div>`).join('')}${d.items.filter(i=>i.rackId===r.id).map(i=>`<button class="rack-equipment ${i.id===selectedItem?'selected':''} kind-${i.kind} ${(accessories.get(i.accessoryId)?.displayImage||i.kind==='device'&&models.get(i.modelId)&&!models.get(i.modelId).generic)?'kind-hardware':''}" data-bayface-item="${i.id}" draggable="false" style="top:${(r.units-i.u-i.height+1)*unit}px;height:${i.height*unit}px;background:${i.color};color:${textColor(i.color)}" title="${esc(i.label)} · U${i.u}–${i.u+i.height-1}">${accessories.get(i.accessoryId)?.displayImage?art(accessories.get(i.accessoryId),null,i):i.kind==='device'&&models.get(i.modelId)&&!models.get(i.modelId).generic?art(models.get(i.modelId),null,i):i.kind==='patch'?'<span class="patch-ports" aria-hidden="true">▣ ▣ ▣ ▣ ▣ ▣ ▣ ▣ ▣ ▣ ▣ ▣</span>':`<span>${esc(i.label||kinds[i.kind])}</span>`}<span class="rack-item-label" data-inline-item="${i.id}" data-inline-field="label" title="${esc(i.label)}">${esc(i.label)}<small>U${i.u}${i.height>1?'–'+(i.u+i.height-1):''}</small></span></button>`).join('')}</div></div><p class="rack-capacity">${d.items.filter(i=>i.rackId===r.id).reduce((s,i)=>s+i.height,0)} / ${r.units} U ใช้งาน</p></article>`).join('')}</div></div>`:'<div class="bayface-empty"><h2>เริ่มออกแบบ Bayface</h2><p>เพิ่ม Rack แล้วลากอุปกรณ์จาก Library ไปยังช่อง U</p><button data-add-first-rack class="primary">＋ เพิ่ม Rack แรก</button></div>';inspector();applyZoom();renderWiring(d);refreshBoardPalette?.();
  const picked=boardSelection(d.items.find(i=>i.id===selectedItem));
  if(picked)for(const el of $('bayfaceCanvas').querySelectorAll('[data-bayface-item]')){
   if(el.dataset.bayfaceItem===selectedItem)el.querySelector('[data-board-slot="'+picked.slot+'"] rect')?.classList.add('picked-board');
  }
 }
 function rackReference(model,height){const r=model?.rackProfile;if(!r)return '<p class="small-note">ยังไม่มีข้อมูลขนาดจาก Vendor · ระบุความสูงเอง</p>';const basis=r.basis==='vendor-u'?'U ตาม Vendor':r.basis==='manufacturer-mirror'?'Datasheet ของผู้ผลิต (เว็บไซต์ตัวแทน)':'จำนวนช่อง U คำนวณจากความสูง Vendor';return `<p class="small-note"><strong>${r.occupiedU}U</strong> · ${basis} · สูง ${r.heightMm} mm${r.chassisU!==null&&r.chassisU!==r.occupiedU?' · Chassis '+r.chassisU+'U':''}<br><a href="${esc(r.sourceUrl)}" target="_blank" rel="noopener noreferrer">ดูเอกสารขนาด ${esc(model.model)}</a>${r.note?'<br>'+esc(r.note):''}${height&&height!==r.occupiedU?'<br>ค่าในแบบ '+height+'U ต่างจากขนาดอ้างอิง':''}</p><button type="button" id="bayfaceUseVendorHeight">ใช้ขนาดอ้างอิง ${r.occupiedU}U</button>`;}
 function mountPower(item){const id=$('bayfaceKind')?.value==='device'?$('bayfaceModel')?.value:$('bayfaceAccessory')?.value;globalThis.UTS_POWER_PLANNING?.mount($('bayfacePowerConfig'),'bayface',item,globalThis.UTS_POWER_PROFILES?.[id],$('bayfaceManualPower'));}
 function textColor(hex){const c=hex.slice(1).match(/../g).map(s=>parseInt(s,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722>.179?'#111827':'#ffffff';}
 function inspector(){const d=data(),r=d.racks.find(r=>r.id===selectedRack),i=d.items.find(i=>i.id===selectedItem);if(!r){$('bayfaceInspector').innerHTML='<p>เพิ่ม Rack เพื่อเริ่มวางอุปกรณ์</p>';return;}
 $('bayfaceInspector').innerHTML=`<div class="bayface-inspector-heading"><h2>${i?'แก้ไขรายการ':'Rack Inspector'}</h2><button type="button" data-hide-inspector aria-label="ปิด Inspector">ปิด</button></div><div class="rack-files"><button type="button" data-report="png">ภาพ Rack · PNG</button><button type="button" data-report="pdf">รายงาน Rack · PDF</button></div>${connections(d,i)}<details data-bayface-section="rack" ${sections.rack?'open':''}><summary>ชื่อ Rack / Site / จำนวน U</summary><form id="rackForm"><label class="field">ชื่อ Rack<input id="rackName" maxlength="80" required value="${esc(r.name)}"></label><label class="field">Site / Phase<input id="rackPhase" maxlength="80" value="${esc(r.phase)}"></label><label class="field">ห้อง<input id="rackRoom" maxlength="150" value="${esc(r.room||'')}"></label><label class="field">จำนวน U<input id="rackUnits" type="number" min="1" max="60" required value="${r.units}"></label><button class="primary">บันทึก Rack</button><button type="button" data-delete-rack="${r.id}" class="danger">ลบ Rack</button></form></details><details data-bayface-section="item" ${sections.item?'open':''}><summary>แก้ไขรายการ / เพิ่มอุปกรณ์</summary><form id="bayfaceItemForm"><label class="field">ประเภท<select id="bayfaceKind">${Object.entries(kinds).map(([key,v])=>`<option value="${key}" ${key===(i?.kind||'device')?'selected':''}>${v}</option>`).join('')}</select></label><label id="bayfaceDeviceField" class="field">รุ่นอุปกรณ์<select id="bayfaceModel">${[...models.values()].filter(m=>!m.hidden).map(m=>`<option value="${m.id}" ${m.id===(i?.modelId||draftModel)?'selected':''}>${esc(m.name)}</option>`).join('')}</select></label><label id="bayfaceAccessoryField" class="field" hidden>รุ่นอุปกรณ์<select id="bayfaceAccessory"><option value="${i?i.accessoryId||'':draftAccessory}">${i?i.accessoryId||'':draftAccessory}</option></select></label><div id="bayfaceAccessoryReference" hidden></div><div id="bayfaceChassis"></div><label class="field">ชื่อ / Label<input id="bayfaceLabel" maxlength="150" value="${esc(i?.label||'')}" placeholder="Hostname / CAT / TRUE"></label><div class="form-grid"><label class="field">U เริ่มต้น (ล่างสุด)<input id="bayfaceU" type="number" min="1" max="${r.units}" value="${i?.u||1}" required></label><label class="field">ความสูง (U)<input id="bayfaceHeight" type="number" min="1" max="${r.units}" value="${i?.height||defaultHeight(models.get(draftModel)||[...models.values()][0])}" required></label></div><div id="bayfaceRackReference" ${(i?.kind||'device')!=='device'?'hidden':''}>${rackReference(models.get(i?.modelId||draftModel)||[...models.values()][0],i?.height)}</div><label class="field">สีพื้นที่<input id="bayfaceColor" type="color" value="${i?.color||'#202831'}"></label><label class="field">Serial number<input id="bayfaceSerial" maxlength="150" value="${esc(i?.serialNumber||'')}"></label><div id="bayfacePowerConfig"></div><label class="field">Manual Power consumption (W)<input id="bayfaceManualPower" type="number" min="0" max="10000000" step="any" value="${i?.powerOverrideW??''}" placeholder="เว้นว่างเพื่อใช้ Datasheet"></label><label class="field">ที่มา / หมายเหตุค่าไฟ<input id="bayfacePowerNote" maxlength="300" value="${esc(i?.powerOverrideNote||'')}"></label><p class="small-note">Manual ใช้แทนค่า Datasheet เฉพาะเครื่องนี้ และระบุว่าเป็นค่าที่ผู้ใช้กรอกในรายงาน · เว้นว่างเพื่อใช้ Datasheet</p><label class="field">หมายเหตุ<textarea id="bayfaceNotes" maxlength="1000">${esc(i?.notes||'')}</textarea></label><p class="small-note">Smart U หาช่วงว่างใกล้จุดวาง · ↑ / ↓ ย้ายทีละ 1U · U1 อยู่ล่างสุด · จำนวนช่อง U อ้างอิงตัวเครื่อง ไม่รวมชั้นวางและระยะระบายอากาศเพิ่มเติม · ลากรายการเพื่อย้ายไปช่อง U หรือ Rack อื่น</p><div class="dialog-actions"><button class="primary">${i?'บันทึกรายการ':'เพิ่มลง Rack'}</button>${i?'<button type="button" id="bayfaceDeselect">เพิ่มรายการใหม่</button><button type="button" data-delete-item="'+i.id+'" class="danger">ลบรายการ</button>':''}</div><div id="bayfaceError" class="inline-error" role="alert"></div></form></details>`;accessoryFields();mountPower(i);copyControl(i);
 }
 function addRack(){try{let id;commit(d=>{id=A.uid('rack');d.racks.push({id,name:'RACK '+(d.racks.length+1),phase:'',units:42,x:Math.max(0,...d.racks.map((r,i)=>rackX(r,i)+500))});});selectedRack=id;selectedItem='';onRender();}catch(e){A.toast(e.message);}}
 function addDevice(modelId,rackId,u,smart=false){const model=models.get(modelId);if(!model)throw new Error('ไม่พบรุ่นอุปกรณ์');const i={id:A.uid('rackitem'),rackId,u,height:defaultHeight(model),kind:'device',modelId,label:model.model,notes:'',color:'#202831'};if(smart){i.u=M.findSlot(data(),rackId,i.height,u);if(i.u===null)throw new Error('ไม่มีช่วง U ว่างต่อเนื่องพอสำหรับอุปกรณ์นี้');}commit(d=>d.items.push(i));selectedRack=rackId;selectedItem=i.id;onRender();}
 $('topologyTab').onclick=()=>switchTab(false);$('bayfaceTab').onclick=()=>switchTab(true);$('addRackBtn').onclick=addRack;
 $('bayfaceTitle').onchange=e=>{try{commit(d=>d.title=e.target.value.slice(0,150));}catch(err){A.toast(err.message);}};
 $('bayfaceTitle').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('bayfaceTitle').onchange({target:e.target});}};
 $('bayfaceCanvas').onclick=e=>{if(e.target.closest('.bayface-inline-input'))return;const annotation=e.target.closest('[data-inline-field]');if(annotation){if(!presenting){selectedRack=annotation.dataset.inlineRack||data().items.find(i=>i.id===annotation.dataset.inlineItem)?.rackId||selectedRack;selectedItem=annotation.dataset.inlineItem||'';inspector();}return;}if(suppressClick){suppressClick=false;return;}if(presenting||(handMode&&!e.target.closest('[data-add-first-rack]')))return;const item=e.target.closest('[data-bayface-item]'),rack=e.target.closest('[data-rack-select]');if(e.target.closest('[data-add-first-rack]'))addRack();if(item){pickBoard(item,e.clientX,e.clientY);selectedItem=item.dataset.bayfaceItem;selectedRack=data().items.find(i=>i.id===selectedItem).rackId;onRender();$('bayfaceCanvas').focus();}else if(rack){selectedRack=rack.dataset.rackSelect;selectedItem='';onRender();}else if(selectedItem){selectedItem='';onRender();}};
 function editAnnotation(target){
  if(presenting||!target||target.querySelector('input'))return;
  const field=target.dataset.inlineField,id=target.dataset.inlineItem||target.dataset.inlineRack,isItem=!!target.dataset.inlineItem;
  if(!['name','phase','label'].includes(field))return;
  const original=(isItem?data().items:data().racks).find(o=>o.id===id);if(!original)return;
  const input=document.createElement('input');input.className='bayface-inline-input';input.value=original[field]||'';input.maxLength=field==='label'?120:80;input.setAttribute('aria-label','แก้ไข '+(field==='label'?'ชื่ออุปกรณ์':field==='name'?'ชื่อ Rack':'Site / Phase'));
  target.replaceChildren(input);input.focus();input.select();let finished=false;
  const finish=save=>{if(finished)return;finished=true;try{if(save){const value=input.value.trim();if((field==='name'||field==='label')&&!value)throw Error('กรุณาระบุชื่อ');commit(d=>{const item=(isItem?d.items:d.racks).find(o=>o.id===id);if(!item)throw Error('รายการนี้ถูกลบแล้ว');item[field]=value;});}else onRender();}catch(err){A.toast(err.message);onRender();}};
  input.onkeydown=e=>{e.stopPropagation();if(e.isComposing)return;if(e.key==='Enter'){e.preventDefault();finish(true);}else if(e.key==='Escape'){e.preventDefault();finish(false);}};
  input.onblur=()=>finish(false);input.onclick=e=>e.stopPropagation();input.ondblclick=e=>e.stopPropagation();
 }
 $('bayfaceCanvas').ondblclick=e=>{const target=e.target.closest('[data-inline-field]');if(target){e.preventDefault();e.stopImmediatePropagation?.();editAnnotation(target);}};
 $('bayfaceInspector').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.report){
   b.disabled=true;
   window.NOAH_DEVICE_VIEWER.sheet(selectedRack,b.dataset.report).then(n=>A.toast('ส่งออก '+n+' หน้าแล้ว'+(n>1&&b.dataset.report==='png'?' · ZIP':''))).catch(err=>A.toast(err.message)).finally(()=>b.disabled=false);
   return;
  }if(b.dataset.bayRemove!==undefined){removeSelectedBoard();return;}if(b.dataset.bayPlug!==undefined){window.NOAH_DEVICE_VIEWER.editRackCards(selectedItem);return;}if(b.dataset.openSimulator!==undefined){window.NOAH_DEVICE_VIEWER?.openSimulator();return;}if(b.dataset.hideInspector!==undefined){toggleInspector(false);return;}try{if(b.dataset.deleteRack&&confirm('ลบ Rack นี้พร้อมอุปกรณ์และพื้นที่จองทั้งหมด?')){commit(d=>{d.racks=d.racks.filter(r=>r.id!==b.dataset.deleteRack);d.items=d.items.filter(i=>i.rackId!==b.dataset.deleteRack);});}if(b.dataset.deleteItem)commit(d=>{d.items=d.items.filter(i=>i.id!==b.dataset.deleteItem);});if(b.id==='bayfaceUseVendorHeight'){const model=models.get($('bayfaceModel').value),height=defaultHeight(model);$('bayfaceHeight').value=height;if(selectedItem)$('bayfaceInspector').onsubmit({preventDefault(){},target:$('bayfaceItemForm')});}if(b.id==='bayfaceDeselect'){selectedItem='';onRender();}}catch(err){A.toast(err.message);}};
 $('bayfaceInspector').onchange=e=>{if(e.target.id==='bayfaceKind'){accessoryFields(true);mountPower(null);return;}if(e.target.id==='bayfaceAccessory'){draftAccessory=e.target.value;mountPower(null);const a=accessories.get(draftAccessory);if(a){$('bayfaceHeight').value=a.units;if(!selectedItem)$('bayfaceLabel').value=a.model;$('bayfaceAccessoryReference').innerHTML=accessoryReference(a,a.units);mountChassis(a);}return;}if(e.target.id==='bayfaceColor'&&selectedItem){try{const chassisDraft=$('bayfaceChassis').readChassis?.(),powerDraft=$('bayfacePowerConfig').readPower?.()??null;const fields=['bayfaceKind','bayfaceModel','bayfaceAccessory','bayfaceLabel','bayfaceU','bayfaceHeight','bayfaceNotes','bayfaceSerial','bayfaceManualPower','bayfacePowerNote'],draft=fields.map(id=>[id,$(id).value]);commit(d=>{d.items.find(i=>i.id===selectedItem).color=e.target.value;});for(const [id,value] of draft)$(id).value=value;$('bayfaceRackReference').hidden=$('bayfaceKind').value!=='device';$('bayfaceRackReference').innerHTML=rackReference(models.get($('bayfaceModel').value),+$('bayfaceHeight').value);accessoryFields();mountChassis(accessories.get($('bayfaceAccessory').value),chassisDraft);mountPower({powerConfiguration:powerDraft});}catch(err){A.toast(err.message);}return;}if(e.target.id==='bayfaceModel'){draftModel=e.target.value;mountPower(null);if(!selectedItem)$('bayfaceHeight').value=defaultHeight(models.get(draftModel));$('bayfaceRackReference').innerHTML=rackReference(models.get(draftModel),+$('bayfaceHeight').value);}};
 $('bayfaceInspector').onsubmit=e=>{e.preventDefault();try{if(e.target.id==='rackForm')commit(d=>{const r=d.racks.find(r=>r.id===selectedRack);r.name=$('rackName').value.trim();r.phase=$('rackPhase').value.trim();r.room=$('rackRoom').value.trim();r.units=+$('rackUnits').value;});else{const old=data().items.find(i=>i.id===selectedItem),item={...$('bayfaceChassis').readChassis?.(),powerConfiguration:$('bayfacePowerConfig').readPower?.()??null,serialNumber:$('bayfaceSerial').value.trim(),powerOverrideW:$('bayfaceManualPower').value.trim()===''?null:Number($('bayfaceManualPower').value),powerOverrideNote:$('bayfacePowerNote').value.trim(),id:old?.id||A.uid('rackitem'),rackId:selectedRack,u:+$('bayfaceU').value,height:+$('bayfaceHeight').value,kind:$('bayfaceKind').value,modelId:$('bayfaceModel').value,label:$('bayfaceLabel').value.trim()||(['odf','power','dwdm'].includes($('bayfaceKind').value)?accessories.get($('bayfaceAccessory').value)?.model||kinds[$('bayfaceKind').value]:$('bayfaceKind').value==='device'?models.get($('bayfaceModel').value).model:kinds[$('bayfaceKind').value]),notes:$('bayfaceNotes').value,color:$('bayfaceColor').value,...(['odf','power','dwdm'].includes($('bayfaceKind').value)&&$('bayfaceAccessory').value?{accessoryId:$('bayfaceAccessory').value}:{})};if(!old&&$('bayfaceAutoU').checked){item.u=M.findSlot(data(),item.rackId,item.height,item.u);if(item.u===null)throw new Error('ไม่มีช่วง U ว่างต่อเนื่องพอสำหรับรายการนี้');}commit(d=>{d.items=d.items.filter(i=>i.id!==item.id);d.items.push(item);});selectedItem=item.id;onRender();}}catch(err){if($('bayfaceError'))$('bayfaceError').textContent=err.message;else A.toast(err.message);}};
 function landing(el,clientY,item){const d=data(),r=d.racks.find(r=>r.id===el.dataset.rackDrop);if(!r)return null;const top=r.units-Math.floor((clientY-el.getBoundingClientRect().top)/(unit*zoom)),preferred=Math.max(1,Math.min(r.units-item.height+1,top-item.height+1)),u=$('bayfaceAutoU').checked?M.findSlot(d,r.id,item.height,preferred,item.id):preferred;return {rackId:r.id,u,height:item.height,valid:u!==null&&M.fits(d,{...item,rackId:r.id,u}),item};}
 function clearPreview(){landingGhost?.remove();landingGhost=null;ghostHost=null;preview=null;}
 function showPreview(el,y,item){if(ghostHost!==el)clearPreview();preview=landing(el,y,item);if(!preview)return;const r=data().racks.find(r=>r.id===preview.rackId),ghost=landingGhost||document.createElement('div');ghost.className='rack-landing '+(preview.valid?'valid':'invalid');ghost.style.top=((r.units-(preview.u??1)-item.height+1)*unit)+'px';ghost.style.height=(item.height*unit)+'px';ghost.innerHTML=(accessories.get(item.accessoryId)?.displayImage?art(accessories.get(item.accessoryId)):item.kind==='device'&&models.get(item.modelId)?art(models.get(item.modelId),null,item):'')+'<span>'+(preview.valid?'U'+preview.u+'–'+(preview.u+item.height-1):'ไม่มีพื้นที่ว่าง')+'</span>';if(!landingGhost)el.appendChild(ghost);landingGhost=ghost;ghostHost=el;}
 function applyLanding(place){if(!place?.valid)throw new Error('ไม่มีช่วง U ว่างต่อเนื่องพอ หรือ U ซ้อนกับรายการเดิม');const i=place.item;if(data().items.some(x=>x.id===i.id)){commit(d=>{const target=d.items.find(x=>x.id===i.id);target.rackId=place.rackId;target.u=place.u;});selectedItem=i.id;selectedRack=place.rackId;onRender();}else if(i.accessoryId)addAccessory(i.accessoryId,place.rackId,place.u,false);else addDevice(i.modelId,place.rackId,place.u);}
 function accessoryItem(id){const a=accessories.get(id);return a?{id:'landing-accessory',rackId:'',u:1,height:a.units,kind:a.kind,modelId:'',accessoryId:a.id,label:a.model,notes:'',color:'#202831'}:null;}
 function modelItem(id){const m=models.get(id);return m?{id:'landing-preview',rackId:'',u:1,height:defaultHeight(m),kind:'device',modelId:id,label:m.model,notes:'',color:'#202831'}:null;}
 const oldCatalogDrag=$('catalogList').ondragstart;$('catalogList').ondragstart=e=>{dragModel=e.target.closest('[data-model]')?.dataset.model||'';oldCatalogDrag?.(e);};
 $('catalogList').ondragend=()=>{dragModel='';clearPreview();};
 $('bayfaceCanvas').ondragstart=e=>{const el=e.target.closest('[data-bayface-item]');if(el){drag=el.dataset.bayfaceItem;e.dataTransfer.setData('application/noah-rack-item',drag);e.dataTransfer.effectAllowed='move';}};
 $('bayfaceCanvas').ondragover=e=>{const el=e.target.closest('[data-rack-drop]');if(!el||presenting)return;e.preventDefault();const item=data().items.find(i=>i.id===drag)||accessoryItem(dragAccessory||e.dataTransfer.getData('application/noah-accessory'))||modelItem(dragModel||e.dataTransfer.getData('application/noah-model'));if(item)showPreview(el,e.clientY,item);e.dataTransfer.dropEffect=preview&&!preview.valid?'none':drag?'move':'copy';};
 $('bayfaceCanvas').ondragleave=e=>{if(!e.relatedTarget||!$('bayfaceCanvas').contains(e.relatedTarget))clearPreview();};
 $('bayfaceCanvas').ondrop=e=>{const el=e.target.closest('[data-rack-drop]');if(!el||presenting)return;e.preventDefault();try{const id=e.dataTransfer.getData('application/noah-rack-item'),model=e.dataTransfer.getData('application/noah-model'),item=data().items.find(i=>i.id===id)||accessoryItem(e.dataTransfer.getData('application/noah-accessory'))||modelItem(model);if(item)applyLanding(landing(el,e.clientY,item));}catch(err){A.toast(err.message);}finally{drag=null;dragModel='';dragAccessory='';clearPreview();}};
  $('bayfaceZoomIn').onclick=()=>setZoom(zoom*1.2);$('bayfaceZoomOut').onclick=()=>setZoom(zoom/1.2);$('bayfaceZoomReset').onclick=()=>setZoom(1);$('bayfaceFitRack').onclick=()=>fitRack();$('bayfaceFitAll').onclick=()=>fitRack(true);
 $('bayfaceCanvas').addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();setZoom(zoom*(e.deltaY<0?1.1:1/1.1));},{passive:false});
 function setHandMode(value){handMode=value;$('bayfaceCanvas').classList.toggle('bayface-hand-mode',value);for(const [id,selected] of [['bayfaceHandTool',value],['bayfaceSelectTool',!value]]){$(id).classList.toggle('active',selected);$(id).setAttribute('aria-pressed',String(selected));}}
 $('bayfaceHandTool').onclick=()=>setHandMode(true);$('bayfaceSelectTool').onclick=()=>setHandMode(false);
 function finishPan(e){if(!panDrag||e.pointerId!==panDrag.pointer)return false;const move=panDrag;panDrag=null;$('bayfaceCanvas').classList.remove('bayface-panning');suppressClick=move.moved;$('bayfaceCanvas').releasePointerCapture(e.pointerId);return true;}
 $('bayfaceCanvas').onpointerdown=e=>{if(e.button!==0||e.target.closest('[data-inline-field],.bayface-inline-input'))return;const canvas=$('bayfaceCanvas'),control=e.target.closest('button,input,select,textarea,a,summary');if((handMode||presenting||!control)&&!e.target.closest('[data-add-first-rack]')){panDrag={pointer:e.pointerId,x:e.clientX,y:e.clientY,left:canvas.scrollLeft||0,top:canvas.scrollTop||0,moved:false};suppressClick=false;canvas.setPointerCapture(e.pointerId);canvas.classList.add('bayface-panning');e.preventDefault();return;}if(presenting)return;const equipment=e.target.closest('[data-bayface-item]');if(equipment){itemDrag={element:equipment,id:equipment.dataset.bayfaceItem,pointer:e.pointerId,x:e.clientX,y:e.clientY,moved:false};$('bayfaceCanvas').setPointerCapture(e.pointerId);e.preventDefault();return;}const h=e.target.closest('[data-rack-drag]');if(!h)return;const d=data(),index=d.racks.findIndex(r=>r.id===h.dataset.rackDrag);rackDrag={id:h.dataset.rackDrag,start:e.clientX,x:rackX(d.racks[index],index),next:rackX(d.racks[index],index),pointer:e.pointerId};e.preventDefault();$('bayfaceCanvas').setPointerCapture(e.pointerId);$('bayfaceCanvas').classList.add('rack-moving');};
 $('bayfaceCanvas').onpointermove=e=>{if(panDrag&&e.pointerId===panDrag.pointer){const dx=e.clientX-panDrag.x,dy=e.clientY-panDrag.y;panDrag.moved=panDrag.moved||Math.hypot(dx,dy)>4;$('bayfaceCanvas').scrollLeft=panDrag.left-dx;$('bayfaceCanvas').scrollTop=panDrag.top-dy;return;}if(itemDrag&&e.pointerId===itemDrag.pointer){if(Math.hypot(e.clientX-itemDrag.x,e.clientY-itemDrag.y)>4)itemDrag.moved=true;if(itemDrag.moved){const el=document.elementFromPoint?.(e.clientX,e.clientY)?.closest('[data-rack-drop]');if(el)showPreview(el,e.clientY,data().items.find(i=>i.id===itemDrag.id));else clearPreview();}return;}if(!rackDrag||e.pointerId!==rackDrag.pointer)return;rackDrag.next=Math.max(0,Math.min(100000,rackDrag.x+(e.clientX-rackDrag.start)/zoom));const el=$('bayfaceCanvas').querySelector(`[data-rack-position="${rackDrag.id}"]`);if(el)el.style.left=rackDrag.next+'px';};
 const finishRackDrag=(e,cancel)=>{if(!rackDrag||e.pointerId!==rackDrag.pointer)return;const move=rackDrag;rackDrag=null;$('bayfaceCanvas').classList.remove('rack-moving');$('bayfaceCanvas').releasePointerCapture(e.pointerId);suppressClick=Math.abs(move.next-move.x)>2;try{if(!cancel&&move.next!==move.x){selectedRack=move.id;commit(d=>d.racks.find(r=>r.id===move.id).x=move.next);}else onRender();}catch(err){A.toast(err.message);onRender();}};
 function finishItemDrag(e,cancel){if(!itemDrag||e.pointerId!==itemDrag.pointer)return false;const move=itemDrag;itemDrag=null;$('bayfaceCanvas').releasePointerCapture(e.pointerId);try{if(!cancel){suppressClick=true;if(move.moved){pickedBoard=null;applyLanding(preview)}else{pickBoard(move.element,move.x,move.y);selectedItem=move.id;selectedRack=data().items.find(i=>i.id===move.id).rackId;onRender();$('bayfaceCanvas').focus();}}}catch(err){A.toast(err.message);}finally{clearPreview();}return true;}
 $('bayfaceCanvas').onpointerup=e=>{if(!finishPan(e)&&!finishItemDrag(e,false))finishRackDrag(e,false);};$('bayfaceCanvas').onpointercancel=e=>{if(!finishPan(e)&&!finishItemDrag(e,true))finishRackDrag(e,true);};
 const oldCatalogClick=$('catalogList').onclick;$('catalogList').onclick=e=>{const c=e.target.closest('[data-model]');if(active&&c&&!e.target.closest('[data-favorite]')){draftModel=c.dataset.model;if(!selectedRack){A.toast('เพิ่ม Rack ก่อนเลือกอุปกรณ์');return;}selectedItem='';inspector();$('bayfaceModel').value=draftModel;$('bayfaceHeight').value=defaultHeight(models.get(draftModel));$('bayfaceLabel').value=models.get(draftModel).model;$('bayfaceRackReference').innerHTML=rackReference(models.get(draftModel));return;}oldCatalogClick?.(e);};
 const oldCatalogKey=$('catalogList').onkeydown;$('catalogList').onkeydown=e=>{if(active&&e.key==='Enter'&&e.target.closest('[data-model]')&&!e.target.closest('[data-favorite]')){e.preventDefault();$('catalogList').onclick(e);return;}oldCatalogKey?.(e);};
 function moveItem(delta){const i=data().items.find(i=>i.id===selectedItem);if(!i)return;commit(d=>d.items.find(x=>x.id===i.id).u+=delta);$('bayfaceCanvas').focus();}
 document.addEventListener('keydown',e=>{if(!active||e.defaultPrevented||e.isComposing||document.querySelector('dialog[open]')||e.target.closest('input,textarea,select,[contenteditable="true"]'))return;if(e.key==='Escape'&&presenting){e.preventDefault();presentation(false);return;}if(presenting)return;
 if(['Delete','Backspace'].includes(e.key)){
  if(e.repeat){e.preventDefault();return}
  if(pickedBoard&&pickedBoard.id===selectedItem&&pickedBoard.project===A.getProject().id){
   e.preventDefault();
   if(!e.ctrlKey&&!e.altKey&&!e.metaKey)removeSelectedBoard();
   return;
  }
 }
 if(['ArrowUp','ArrowDown','Delete','Backspace'].includes(e.key)&&selectedItem){e.preventDefault();try{if(e.key==='ArrowUp'||e.key==='ArrowDown')moveItem(e.key==='ArrowUp'?1:-1);else commit(d=>d.items=d.items.filter(i=>i.id!==selectedItem));$('bayfaceCanvas').focus();}catch(err){A.toast(err.message);}}});
 function toggleInspector(open){const layout=$('bayfaceInspector').parentElement||document.querySelector('.bayface-layout');layout?.classList.toggle('bayface-inspector-hidden',!open);$('bayfaceInspector').hidden=!open;$('bayfaceInspectorResize').hidden=!open;$('bayfaceInspectorToggle').setAttribute('aria-expanded',String(open));}
 $('bayfaceInspectorToggle').onclick=()=>toggleInspector($('bayfaceInspector').hidden);
 $('bayfaceInspector').addEventListener('toggle',e=>{const key=e.target.dataset.bayfaceSection;if(key)sections[key]=e.target.open;},true);
 function setInspectorWidth(width){inspectorWidth=Math.max(240,Math.min(600,width));$('bayfaceWorkspace').style.setProperty('--bayface-inspector-width',inspectorWidth+'px');$('bayfaceInspectorResize').setAttribute('aria-valuenow',inspectorWidth);}
 $('bayfaceInspectorResize').onpointerdown=e=>{if(e.button!==0)return;resizeDrag={pointer:e.pointerId,x:e.clientX,width:inspectorWidth};e.preventDefault();e.target.setPointerCapture(e.pointerId);};
 $('bayfaceInspectorResize').onpointermove=e=>{if(resizeDrag&&e.pointerId===resizeDrag.pointer)setInspectorWidth(resizeDrag.width+resizeDrag.x-e.clientX);};
 function finishResize(e,cancel){if(!resizeDrag||e.pointerId!==resizeDrag.pointer)return;if(cancel)setInspectorWidth(resizeDrag.width);e.target.releasePointerCapture?.(e.pointerId);resizeDrag=null;}
 $('bayfaceInspectorResize').onpointerup=e=>finishResize(e,false);$('bayfaceInspectorResize').onpointercancel=e=>finishResize(e,true);$('bayfaceInspectorResize').ondblclick=()=>setInspectorWidth(300);$('bayfaceInspectorResize').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();setInspectorWidth(inspectorWidth+(e.key==='ArrowLeft'?20:-20));}};
 function presentation(value){presenting=value;document.body.classList.toggle('bayface-presentation',value);$('bayfaceExitPresent').hidden=!value;if(value){document.documentElement.requestFullscreen?.().catch(()=>{});requestAnimationFrame(()=>fitRack(true));}else if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});}
 $('bayfacePresent').onclick=()=>presentation(true);$('bayfaceExitPresent').onclick=()=>presentation(false);
  async function svg(resolveImage,options={}){const source=options.project||data(),d=options.rackId?{...source,racks:source.racks.filter(r=>r.id===options.rackId).map(r=>({...r,x:0})),items:source.items.filter(i=>i.rackId===options.rackId)}:source;if(!d.racks.length)throw new Error('เพิ่ม Rack ก่อน Export');const width=Math.max(...d.racks.map((r,i)=>rackX(r,i)+500))+60,height=Math.max(...d.racks.map(r=>r.units))*unit+180;const sources=new Map();for(const modelId of new Set(d.items.filter(i=>i.kind==='device').map(i=>i.modelId))){const m=models.get(modelId);if(m.generic)continue;sources.set(modelId,await resolveImage(m.displayImage||m.thumbnail));}
 for(const id of new Set(d.items.map(i=>i.accessoryId).filter(Boolean))){const a=accessories.get(id);if(a?.displayImage)sources.set(id,await resolveImage(a.displayImage));}
 for(const item of d.items.filter(i=>i.kind==='dwdm')){
  for(const card of item.cards||[]){
   const image=window.NOAH_CHASSIS.face(accessories.get(item.accessoryId),card.board)?.image;
   if(image&&!sources.has(image))sources.set(image,await resolveImage(image));
  }
 }
 if(window.NOAH_DEVICE_VIEWER?.plateFile){
  const plates=new Set(d.items.flatMap(i=>(i.boards||[]).filter(Boolean).map(s=>window.NOAH_DEVICE_VIEWER.plateFile(s)).filter(Boolean)));
  await Promise.all([...plates].map(async path=>sources.set(path,await resolveImage(path))));
 }
 const parts=[`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="white"/><g font-family="Noto Sans Thai,Tahoma,Arial,sans-serif"><text x="30" y="36" font-size="25" fill="#172b45">${esc(d.title)}</text>`];
 d.racks.forEach((r,index)=>{const x=rackX(r,index)+65,y=100+(Math.max(...d.racks.map(r=>r.units))-r.units)*unit;parts.push(`<text x="${x+135}" y="${y-30}" text-anchor="middle" font-size="18" fill="#172b45">${esc(r.name)}</text><text x="${x+135}" y="${y-10}" text-anchor="middle" font-size="13" fill="#475569">${esc(r.phase)} · ${r.units}U</text><rect x="${x-12}" y="${y-8}" width="294" height="${r.units*unit+16}" fill="#64748b"/><rect x="${x}" y="${y}" width="270" height="${r.units*unit}" fill="#171e26"/>`);for(let u=1;u<=r.units;u++){const yy=y+(r.units-u)*unit;parts.push(`<line x1="${x}" y1="${yy}" x2="${x+270}" y2="${yy}" stroke="#313c47"/><text x="${x-18}" y="${yy+13}" font-size="11" text-anchor="end" fill="#475569">${u}</text>`);}
 for(const i of d.items.filter(i=>i.rackId===r.id)){const yy=y+(r.units-i.u-i.height+1)*unit,h=i.height*unit,m=accessories.get(i.accessoryId)||models.get(i.modelId);parts.push(`<rect x="${x}" y="${yy}" width="270" height="${h}" fill="${i.color}" stroke="#334155"/>`);if(m&&!m.generic&&(i.kind==='device'||m.displayImage)){const f=G.imageFrame(m);parts.push(`<svg x="${x}" y="${yy}" width="270" height="${h}" viewBox="${f.box.join(' ')}" preserveAspectRatio="xMidYMid meet"><image href="${sources.get(i.accessoryId||i.modelId)}" width="${f.width}" height="${f.height}"/>${i.kind==='dwdm'?window.NOAH_CHASSIS.plates(m,i,sources):window.NOAH_DEVICE_VIEWER?.pePlates?.(i,f.box,sources)||''}</svg>`);}else parts.push(`<text x="${x+135}" y="${yy+h/2+5}" text-anchor="middle" font-size="14" fill="${textColor(i.color)}">${esc(i.label)}</text>`);if(options.details!==false)parts.push(`<text x="${x+304}" y="${yy+h/2+4}" font-size="12" fill="#172b45">${esc(i.label.length>24?i.label.slice(0,23)+'…':i.label)}</text>`);}});
 const boxes=new Map();d.racks.forEach((r,index)=>{for(const i of d.items.filter(i=>i.rackId===r.id))boxes.set(i.id,{rack:r.id,x:rackX(r,index)+65,y:100+(Math.max(...d.racks.map(r=>r.units))-i.u-i.height+1)*unit,w:270,h:i.height*unit})});
 parts.push(wireLayer(d,width,height,boxes,true),'</g></svg>');let output=parts.join(''),outWidth=width,outHeight=height;
 if(options.background==='transparent')output=output.replace('<rect width="100%" height="100%" fill="white"/>','');else if(options.background==='theme'&&options.theme==='dark')output=output.replace('fill="white"','fill="#0b1220"').replaceAll('fill="#172b45"','fill="#eaf2ff"').replaceAll('fill="#475569"','fill="#b0bed0"');
 if(options.area==='viewport'){const c=$('bayfaceCanvas'),rect=c.getBoundingClientRect(),x=(c.scrollLeft||0)/zoom+30,y=(c.scrollTop||0)/zoom+20;outWidth=Math.max(1,(rect.width-44)/zoom);outHeight=Math.max(1,(rect.height-56)/zoom);output=output.replace(`width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"`,`width="${outWidth}" height="${outHeight}" viewBox="${x} ${y} ${outWidth} ${outHeight}"`);output=output.replace('<rect width="100%" height="100%"',`<rect x="${x}" y="${y}" width="${outWidth}" height="${outHeight}"`);}
 return {svg:output,width:outWidth,height:outHeight};
 }
 const fileData=async source=>{const r=await fetch(source);if(!r.ok)throw new Error('โหลดภาพอุปกรณ์ไม่ได้');const b=await r.blob();return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(b);});};
 function download(blob,name){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 async function exportFile(format,options={}){if(bayfaceExportBusy)return;bayfaceExportBusy=true;const b=$('bayfaceExport'+format.toUpperCase());if(b)b.disabled=true;try{if(format==='xlsx'){const d=data();if(!d.racks.length)throw Error('เพิ่ม Rack ก่อนส่งออก Excel');const blob=await window.NOAH_BAYFACE_EXCEL.export(d,models,accessories);download(blob,(d.title||'Bayface').replace(/[^\p{L}\p{N}_-]+/gu,'-')+'.xlsx');return;}if(format==='pdf'&&window.NOAH_BAYFACE_REPORT){await window.NOAH_BAYFACE_REPORT.export(data());return;}const s=await svg(fileData,options),font=await fileData('fonts/NotoSansThai.ttf');s.svg=s.svg.replace('<g font-family=',`<defs><style>@font-face{font-family:'Noto Sans Thai';src:url('${font}') format('truetype');}</style></defs><g font-family=`);const blob=new Blob([s.svg],{type:'image/svg+xml;charset=utf-8'}),name=(data().title||'Bayface').replace(/[^\p{L}\p{N}_-]+/gu,'-');if(format==='svg'){download(blob,name+'.svg');return;}const url=URL.createObjectURL(blob);try{const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('สร้างภาพ Bayface ไม่สำเร็จ'));img.src=url;});const scale=Math.min(options.scale||3,6000/s.width,6000/s.height,Math.sqrt(16000000/(s.width*s.height))),canvas=document.createElement('canvas');canvas.width=Math.ceil(s.width*scale);canvas.height=Math.ceil(s.height*scale);const ctx=canvas.getContext('2d');if(format!=='png'){ctx.fillStyle=options.background==='theme'&&options.theme==='dark'?'#0b1220':'#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);}ctx.drawImage(img,0,0,canvas.width,canvas.height);const raster=await new Promise(resolve=>canvas.toBlob(resolve,format==='png'?'image/png':'image/jpeg',.98));if(!raster)throw new Error('สร้างภาพไม่สำเร็จ');if(format==='png'||format==='jpeg')download(raster,name+(format==='png'?'.png':'.jpg'));else await window.NOAH_EXPORT.exportRasterDocument(format,raster,canvas.width,canvas.height,data().title,name,{...options,bayface:data()});}finally{URL.revokeObjectURL(url);}}catch(e){A.toast(e.message);}finally{bayfaceExportBusy=false;if(b)b.disabled=false;}}
 for(const format of ['svg','png','jpeg','pdf','pptx','xlsx'])$('bayfaceExport'+format.toUpperCase()).onclick=()=>exportFile(format);
 const exportSettings=$('exportOptionsBtn').onclick;$('exportOptionsBtn').onclick=()=>{exportSettings();const opts=$('exportArea').querySelectorAll('option');if(opts[0])opts[0].textContent=active?'ทั้ง Bayface':'ทั้ง Topology';const note=$('exportDialog').querySelector('.small-note');if(note)note.textContent=active?'Bayface ส่งออกภาพตามตำแหน่ง U และสีพื้นที่ · PowerPoint เป็นภาพรวมในสไลด์':'PPTX แก้ไขข้อความ กรอบ และเส้นได้ ภาพอุปกรณ์เป็นรูปภาพ';for(const id of ['exportGrid','exportLabels'])$(id).closest('label').hidden=active;};const oldExport=A.runExport;A.runExport=(format,options)=>active?exportFile(format,options):oldExport(format,options);for(const format of ['svg','png','jpeg','pdf','pptx'])$('export'+format.toUpperCase()).onclick=()=>A.runExport(format,window.NOAH_EDITOR.exportOptions());
  function focusRack(id){if(!data().racks.some(r=>r.id===id))return;switchTab(true);selectedRack=id;selectedItem='';onRender();fitRack();}
  window.NOAH_BAYFACE={focusRack,onRender,switchTab,addRack,addDevice,addAccessory,svg,textColor,defaultHeight,getZoom:()=>zoom,setZoom,fitRack,rackX,ground,landing,moveItem,setInspectorWidth,toggleInspector,presentation,exportFile};
})();
