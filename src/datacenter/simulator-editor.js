import {Mpic} from './m-series.js';
import {stripSamples} from './legacy-layout.js';
import {interfaces,trimLinks,validatePlan} from './patch-plan.js';
import {populateShowcase} from './showcase.js';
import {projectManager} from './projects.js';
import {designToBayface} from './rack-export.js';
import {isPassivePower} from './power.js';
import {devices,racks} from './data.js';
import {interfaceSide} from './device-orientation.js';
import {openDeviceViewer} from './viewer-ui.js';
import {clone,freeSlot,validateRacks,fromBayface,toBayface,moveTarget} from './rack-placement.js';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Sample and clean-room views have independent autosaves. Never replace the
// existing standalone design or the layout supplied by the Bayface parent.
const launch=new URLSearchParams(location.search);
const layout=launch.get('layout');
const dwdmTour=globalThis.document?.documentElement?.dataset?.startAt==='station'&&launch.get('tour')==='dwdm';
const samplePreview=layout==='demo'&&launch.get('samples')==='1';
const key='ultimate-datacenter-design-v1'+(dwdmTour?'-mo-chit-dwdm':samplePreview?'-preview':layout==='demo'?'-demo':layout==='empty'?'-empty':layout==='showcase'?'-showcase':'');
const known=new Set(['generic-network-device',...devices.map(m=>m.id)]);
export function setupEditor({ready,getScene,rebuild,showRack,getSelected,stopPresentation,previewPower}){
 const $=id=>document.getElementById(id),status=t=>$('editStatus').textContent=t;
 let draft=null,moving='',selectedItem='',history=[],future=[],busy=false,projectTitle='',connected=false,revision=0,directMove=null;
 racks.forEach(r=>{r.units||=42;r.items.forEach(i=>i.id||='item-'+crypto.randomUUID())});
 const embedded=new URLSearchParams(location.search).get('workspace')==='bayface'&&window.parent!==window;if(embedded){document.body.classList.add('embedded-simulator');$('exportBayfaceReport').hidden=false;$('exportBayfaceReport').onclick=()=>{if(!connected||busy)return;parent.postMessage({type:'uts-dc-export-pdf'},location.origin);status('กำลังสร้าง PDF Report ใน Studio…')};}
 let projects,showcase=false;
 if(!embedded){
  const samples=clone(racks);
  if(!samplePreview){
   for(const r of racks){r.items=[];r.note='';}
   status('ตู้ว่าง · เลือก Rack แล้วเพิ่มอุปกรณ์จาก Device Library');
  }
  const blank=clone(racks).map(r=>({...r,note:'',items:[]}));
  let hasLegacy=false;
  try{
   const raw=localStorage.getItem(key),saved=JSON.parse(raw);
   if(saved?.racks){
    const valid=validateRacks(saved.racks,known);validatePlan(valid,devices);
    const removed=!samplePreview&&!saved.noSamples&&stripSamples(valid,samples);
    racks.splice(0,racks.length,...valid);hasLegacy=true;
    status('โหลดการจัดวางที่บันทึกในเครื่องแล้ว');
    if(removed){
     history.push(saved.racks);
     try{
      const backup=key+'-before-sample-cleanup';
      if(!localStorage.getItem(backup))localStorage.setItem(backup,raw);
      persist();
      status('ถอดอุปกรณ์ตัวอย่าง '+removed+' ชิ้นแล้ว · คืนผังเดิมได้ด้วย Undo');
     }catch{status('พื้นที่บันทึกไม่พอ · เก็บข้อมูลผังเดิมไว้ในเครื่อง');}
    }
   }
  }catch{status('ใช้ผังเริ่มต้น · ไม่สามารถโหลดข้อมูลที่บันทึกได้')}
  if(!hasLegacy&&(!layout||layout==='showcase')){
   populateShowcase(racks,devices);showcase=true;
   status('ตู้ตัวอย่าง · R13 PE / R19 Aggregation / R14 Access / R20 DWDM');
  }
  projects=projectManager({blank,hasLegacy,showcase,busy:()=>busy,async replace(next){
   const old=clone(racks);
   setEditorBusy(true);
   try{
    await ready?.();
    stopPresentation();cancel();selectedItem='';moving='';directMove=null;
    racks.splice(0,racks.length,...next);await rebuild();showRack(0,false);
    history=[];future=[];status('เปิดโปรเจกต์แล้ว');
   }catch(e){racks.splice(0,racks.length,...old);await rebuild();throw e}
   finally{setEditorBusy(false)}
  }});
 }
 function persist(){if(embedded){if(!connected)throw Error('ยังไม่ได้เชื่อมต่อ Project');parent.postMessage({type:'uts-dc-commit',revision,data:toBayface(racks,projectTitle,devices)},location.origin);}else if(!projects?.persist())localStorage.setItem(key,JSON.stringify({racks,noSamples:true}));}
 function setEditorBusy(value){
  busy=value;
  for(const id of ['undoPlacement','redoPlacement']){
   const button=$(id);
   button.disabled=value;
   button.setAttribute('aria-busy',String(value));
  }
 }
 async function update(next,message){if(busy)return;trimLinks(next);const checked=validateRacks(next,known);validatePlan(checked,devices);if(embedded&&!connected){status('กำลังเชื่อมต่อ Bayface');return;}setEditorBusy(true);const old=clone(racks);try{history.push(old);if(history.length>60)history.shift();future=[];racks.splice(0,racks.length,...checked);persist();cancel();await rebuild();showRack(Math.min(getSelected(),racks.length-1),false);status(message+' · '+(embedded?'ส่งเข้า Project แล้ว':projects.notice()||'บันทึกในเครื่องแล้ว'));return true;}catch(e){racks.splice(0,racks.length,...old);history.pop();status(e.message);return false;}finally{setEditorBusy(false)}}
 let reversed=false;
 function catalogCard(m){
  const side=interfaceSide(m);
  const face=reversed?(side==='front'?'rear':'front'):side;
  const ports=new Set(interfaces(m,{}).map(p=>p.group||p.name)).size;
  const type=m.interfacePreset?'PE':m.category;
  const label=face==='front'?'หน้า':'หลัง';
  return `<button type="button" class="library-device" data-model="${esc(m.id)}" draggable="true">
   <span class="library-thumb"><img draggable="false" loading="lazy" decoding="async" src="assets/datacenter/library/${esc(m.id)}-${reversed?'flip':'rack'}.webp" alt="ด้าน${label}"></span>
   <span class="library-spec"><strong>${esc(m.name)}</strong>
    <small>${esc(type)} · ${m.u}U${ports?' · '+ports+' พอร์ต':''}</small>
    <span class="library-aspect">ด้าน${label}</span>
   </span></button>`;
 }
 $('libraryFlip').onclick=()=>{
  reversed=!reversed;
  $('libraryFlip').setAttribute('aria-pressed',String(reversed));
  $('libraryFlip').textContent=reversed?'↻ ฝั่ง Interface':'↻ พลิกด้าน';
  library();
 };
 function library(){const q=$('librarySearch').value.toLowerCase(),cat=$('libraryFilter').value;const filtered=devices.filter(m=>(cat==='all'||(cat==='accessory'?m.accessory:cat==='pe'?!!m.interfacePreset:cat==='router'?m.category==='router'&&!m.interfacePreset:m.category===cat))&&((m.name+' '+m.brand).toLowerCase().includes(q)||m.brand==='Nokia'&&m.name.toLowerCase().replace(/[ -]/g,'').includes(q.replace(/[ -]/g,''))));
  $('libraryCount').textContent=filtered.length+' / '+devices.length;
  $('deviceLibraryItems').innerHTML=filtered.map(catalogCard).join('')||'<p class="small">ไม่พบอุปกรณ์</p>';}
 function toggle(id,button){const panel=$(id),visible=panel.hidden;if(visible)getScene()?.pauseWalkInput();panel.hidden=!visible;$(button).setAttribute('aria-expanded',String(visible));if(visible&&matchMedia('(max-width: 900px)').matches){const other=id==='deviceLibrary'?'inspector':'deviceLibrary';$(other).hidden=true;$(other==='inspector'?'toggleInspector':'toggleLibrary').setAttribute('aria-expanded','false')}window.dispatchEvent(new Event('uts-panel-layout'));}
 $('toggleLibrary').onclick=()=>toggle('deviceLibrary','toggleLibrary');$('closeLibrary').onclick=()=>toggle('deviceLibrary','toggleLibrary');$('toggleInspector').onclick=()=>toggle('inspector','toggleInspector');$('closeInspector').onclick=()=>toggle('inspector','toggleInspector');
 $('librarySearch').oninput=library;$('libraryFilter').onchange=library;
 function choose(model,id=''){if(!racks.length){status('เพิ่ม Rack ก่อนวางอุปกรณ์');return;}draft=model;getScene()?.warmModel(model);moving=id;stopPresentation();getScene()?.placement(true);$('placementBar').hidden=false;$('placementName').textContent=model.name;$('placeU').value=1;$('placeConfirm').disabled=false;if(!getScene()?.isWalking())getScene()?.select(getSelected());status('ลากหรือแตะช่อง U บนหน้าตู้ · สีเขียววางได้ · Esc ยกเลิก');if(matchMedia('(max-width: 900px)').matches){$('deviceLibrary').hidden=true;$('toggleLibrary').setAttribute('aria-expanded','false')}}
 function cancel(){previewPower?.();directMove=null;draft=null;moving='';selectedItem='';$('installedActions').hidden=true;getScene()?.placement(false);getScene()?.ghost(null);$('placementBar').hidden=true;}
 function result(hit){if(!draft||!hit)return null;const r=racks[hit.rack];if(!r)return null;const item=racks.flatMap(r=>r.items).find(i=>i.id===moving),height=item?.size||draft.u;const u=$('smartSlot').checked?freeSlot(r,height,hit.u,moving):hit.u;const valid=u!==null&&freeSlot(r,height,u,moving)===u;return {hit:{rack:hit.rack,u:u??hit.u},height,valid,item};}
 function preview(hit){const pos=result(hit);if(!pos){previewPower?.();getScene()?.ghost(null);return;}getScene()?.ghost(pos.hit,pos.height,pos.valid);previewPower?.(pos.hit.rack,{...pos.item,id:moving||'power-preview',model:draft.id,name:draft.name,size:pos.height,u:pos.hit.u});$('placeU').value=hit.u;status(pos.valid?`${racks[hit.rack].name} · U${pos.hit.u}–${pos.hit.u+pos.height-1}`:'ไม่มีช่วง U ว่างสำหรับอุปกรณ์นี้');return pos;}
 async function place(hit){const p=result(hit);if(!p?.valid){status('วางไม่ได้: พื้นที่ไม่พอหรือ U ซ้อนกัน');return;}const next=clone(racks);if(moving)next.forEach(r=>r.items=r.items.filter(i=>i.id!==moving));next[hit.rack].items.push({...p.item,id:moving||'item-'+crypto.randomUUID(),...(!moving?Mpic.sample(draft.id):{}),...(!moving&&draft.id===globalThis.UTS_X4?.model?globalThis.UTS_X4.snapshot():{}),model:draft.id,name:p.item?.name||draft.name,u:p.hit.u,size:p.height});showRack(hit.rack,false);await update(next,!moving&&draft.id===globalThis.UTS_X4?.model?'วาง X4 ตัวอย่าง · 87 พอร์ตจำลองตาม PIC':!moving&&Mpic.lookup(draft.id)?Mpic.describe(draft.id,Mpic.sample(draft.id).boards)[0]:'วางอุปกรณ์แล้ว');}
 $('deviceLibraryItems').onclick=e=>{const id=e.target.closest('[data-model]')?.dataset.model;if(id)openDeviceViewer(id,{onPlace:choose})};
 $('deviceLibraryItems').ondragstart=e=>{const id=e.target.closest('[data-model]')?.dataset.model;if(!id)return;e.dataTransfer.setData('application/uts-3d-model',id);e.dataTransfer.effectAllowed='copy';choose(devices.find(m=>m.id===id));};
 $('deviceLibraryItems').ondragend=()=>getScene()?.ghost(null);
 $('viewport').ondragover=e=>{if(!draft)return;e.preventDefault();preview(getScene()?.landing(e.clientX,e.clientY))};
 $('viewport').ondrop=e=>{if(!draft)return;e.preventDefault();const hit=getScene()?.landing(e.clientX,e.clientY);if(hit)place(hit);else status('ปล่อยบนหน้าตู้ Rack เพื่อวางอุปกรณ์')};
 $('viewport').addEventListener('dblclick',()=>{if(!draft&&!document.body.dataset.dcTool&&selected())$('previewInstalled').click()});
 $('viewport').addEventListener('pointermove',e=>{if(draft)preview(getScene()?.landing(e.clientX,e.clientY))});
 $('placeConfirm').onclick=()=>place({rack:getSelected(),u:+$('placeU').value});$('cancelPlace').onclick=cancel;$('placeU').oninput=()=>preview({rack:getSelected(),u:+$('placeU').value});$('smartSlot').onchange=()=>preview({rack:getSelected(),u:+$('placeU').value});
 async function travel(redo){if(busy)return;const from=redo?future:history,to=redo?history:future;if(!from.length)return;setEditorBusy(true);status(redo?'กำลังทำซ้ำ…':'กำลังคืนผัง…');const old=clone(racks),next=from.pop();try{to.push(old);racks.splice(0,racks.length,...next);persist();cancel();await rebuild();showRack(Math.min(getSelected(),racks.length-1),false);status(redo?'Redo':'Undo')}catch(e){racks.splice(0,racks.length,...old);to.pop();from.push(next);status(e.message)}finally{setEditorBusy(false)}}
 $('dcClear').hidden=embedded;
 $('dcClear').onclick=async()=>{
  if(embedded||busy)return;
  const count=racks.reduce((sum,r)=>sum+r.items.length,0);
  if(!count){status('ไม่มีอุปกรณ์ติดตั้งอยู่');return;}
  if(!confirm('ถอดอุปกรณ์ '+count+' ชิ้นออกจากทุก Rack ในผังนี้? ย้อนกลับได้ด้วย Undo'))return;
  const next=clone(racks);for(const r of next)r.items=[];
  await update(next,'ถอดอุปกรณ์ทุกตู้แล้ว');
 };
 $('undoPlacement').onclick=()=>travel(false);$('redoPlacement').onclick=()=>travel(true);
 $('addEmptyRack').onclick=async()=>{if(racks.length>=24){status('ถึงจำนวน Rack สูงสุดแล้ว');return;}const i=racks.length;await update([...clone(racks),{id:'rack-'+crypto.randomUUID(),name:'Rack '+(i+1),units:42,x:[-4,-2.4,-.8,.8,2.4,4][i%6],z:[-6,-2.4,2.4,6][Math.floor(i/6)],rotation:Math.floor(i/6)%2?Math.PI:0,zone:embedded?'project':'network',room:projects?.info()?.room||'',items:[],note:''}],'เพิ่ม Rack แล้ว');showRack(racks.length-1);};
 function hideSerial(){$('deviceMetadataForm').hidden=true;$('installedActions').prepend($('deviceMetadataForm'));}
 $('cancelSerial').onclick=hideSerial;
 function openMetadata(item,power=false){if(!item)return;getScene()?.pauseWalkInput();$('inspector').hidden=false;$('toggleInspector').setAttribute('aria-expanded','true');selectItem(item);const row=$('rackDetails').querySelector('[data-u="'+item.u+'"]');if(row)row.after($('deviceMetadataForm'));$('deviceMetadataForm').hidden=false;window.dispatchEvent(new Event('uts-panel-layout'));const target=power&&!isPassivePower(item,devices.find(m=>m.id===item.model))?$('devicePowerConfig').querySelector('[data-pc-mode]')||$('deviceManualPower'):$('deviceSerialNumber');target.focus();$('deviceMetadataForm').scrollIntoView?.({block:'nearest',behavior:'smooth'});}
 $('rackDetails').addEventListener('dblclick',e=>{const row=e.target.closest('[data-u]');if(row)openMetadata(racks[getSelected()]?.items.find(i=>i.u===+row.dataset.u));});
 function editPower(id){openMetadata(racks[getSelected()]?.items.find(i=>i.id===id),true);}
 async function clearManualPower(id){const next=clone(racks),item=next[getSelected()]?.items.find(i=>i.id===id);if(!item)return;item.powerOverrideW=null;await update(next,'ล้าง Manual และใช้ค่า Datasheet / Configuration แล้ว');}

 function refreshRack(){hideSerial();const r=racks[getSelected()];$('rackMetadataForm').hidden=!r;$('rackPowerForm').hidden=!r;$('rackMetadataName').value=r?.name||'';$('rackMetadataRoom').value=r?.room||'';selectedItem='';$('installedActions').hidden=true;}
 $('rackMetadataForm').onsubmit=async e=>{e.preventDefault();const next=clone(racks),r=next[getSelected()];if(!r)return;const name=$('rackMetadataName').value.trim();if(!name){status('กรอกชื่อ Rack ก่อนบันทึก');return;}r.name=name;r.room=$('rackMetadataRoom').value.trim();await update(next,'บันทึกชื่อ Rack และห้องแล้ว');};
 $('rackPowerForm').onsubmit=async e=>{e.preventDefault();const next=clone(racks),r=next[getSelected()];if(!r)return;r.powerBudgetW=$('rackPowerBudget').value.trim()===''?null:Number($('rackPowerBudget').value);r.powerBasis=$('rackPowerBasis').value;try{await update(next,'บันทึกงบไฟ Rack แล้ว');}catch(err){status(err.message)}};
 $('deviceMetadataForm').onsubmit=async e=>{e.preventDefault();try{const id=selectedItem,next=clone(racks),item=next.flatMap(r=>r.items).find(i=>i.id===id);if(!item)return;item.serialNumber=$('deviceSerialNumber').value.trim();item.powerOverrideW=$('deviceManualPower').value.trim()===''?null:Number($('deviceManualPower').value);item.powerOverrideNote=$('devicePowerNote').value.trim();item.powerConfiguration=$('devicePowerConfig').readPower?.()??null;await update(next,'บันทึกรายละเอียดอุปกรณ์แล้ว');const saved=racks.flatMap(r=>r.items).find(i=>i.id===id);selectItem(saved);}catch(err){status(err.message)}};
 function selectItem(item){hideSerial();selectedItem=item?.id||'';$('installedActions').hidden=!item;$('moveInstalled').disabled=!item?.model;$('metadataDeviceName').textContent=item?.name||'';$('deviceSerialNumber').value=item?.serialNumber||'';$('deviceManualPower').value=item?.powerOverrideW??'';$('devicePowerNote').value=item?.powerOverrideNote||'';const passive=isPassivePower(item,devices.find(m=>m.id===item?.model));document.querySelectorAll('[data-device-power]').forEach(el=>el.hidden=passive);$('deviceManualPower').disabled=passive;$('devicePowerNote').disabled=passive;globalThis.UTS_POWER_PLANNING.mount($('devicePowerConfig'),'device',item,devices.find(m=>m.id===item?.model),$('deviceManualPower'));}
 async function saveManualPower(id,watts,note){if(!Number.isFinite(watts)||watts<0||watts>1e7)throw Error('Power ต้องเป็น 0–10000000 W');if(busy)throw Error('กำลังบันทึก กรุณาลองอีกครั้ง');const next=clone(racks),item=next.flatMap(r=>r.items).find(i=>i.id===id);if(!item)throw Error('ไม่พบอุปกรณ์');if(isPassivePower(item,devices.find(m=>m.id===item.model)))throw Error('อุปกรณ์ Passive ไม่ต้องระบุ Power');item.powerOverrideW=watts;item.powerOverrideNote=note;if(await update(next,'บันทึก Power แล้ว')===false)throw Error('บันทึก Power ไม่สำเร็จ กรุณาตรวจสอบพื้นที่จัดเก็บ');}
 function exportRack(scope='connected',index=getSelected(),showWiring=true){if(busy||embedded&&!connected){status('รอให้บันทึกเสร็จก่อนส่งออก');return;}try{const data=designToBayface(racks,index,embedded?'connected':scope,devices);data.showWiring=showWiring;const info=projects?.info();if(info){data.title=info.name;for(const r of data.racks)r.phase||=(info.code||info.site).slice(0,80)}if(embedded)parent.postMessage({type:'uts-dc-export-rack',revision,data},location.origin);else{sessionStorage.setItem('uts-rack-export',JSON.stringify({time:Date.now(),data}));location.href='studio.html';}return true;}catch(e){status(e.message);return false;}}
 $('rackExportToBayface').onclick=()=>exportRack();
 function selected(){return racks.flatMap(r=>r.items).find(i=>i.id===selectedItem)}
 $('moveInstalled').onclick=()=>{const i=selected(),m=devices.find(m=>m.id===i?.model);if(m)choose(m,i.id);else status('เลือกอุปกรณ์จาก Library ที่ติดตั้งใน Rack ก่อน')};
 $('removeInstalled').onclick=()=>{if(!selected())return;const next=clone(racks);next.forEach(r=>r.items=r.items.filter(i=>i.id!==selectedItem));selectedItem='';update(next,'ลบอุปกรณ์แล้ว');$('installedActions').hidden=true};
 $('previewInstalled').onclick=()=>{const i=selected();if(i)openDeviceViewer(devices.find(m=>m.id===i.model)||{id:i.kind,name:i.name,u:i.size,images:{},physical:{note:'Generic reference'}},{item:i,powerBasis:racks[getSelected()]?.powerBasis||'auto'})};
 $('focusInstalled').onclick=()=>{const i=selected();if(i)getScene()?.select(getSelected(),i.u)};
 document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.target.closest('input,textarea,select,[contenteditable=true]'))return;if(directMove&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();getScene()?.cancelDeviceDrag();return;}if(e.code==='KeyL'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();if(!e.repeat)$('toggleLibrary').click();}if(e.key==='Escape'&&draft){e.preventDefault();cancel()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();travel(e.shiftKey)}if(e.key==='Delete'&&selectedItem){e.preventDefault();$('removeInstalled').click()}});
 window.addEventListener('message',async e=>{if(!embedded||e.source!==parent||e.origin!==location.origin)return;if(e.data?.type==='uts-dc-project'){try{const data=e.data.data;projectTitle=data.title;revision=e.data.revision;const next=fromBayface(data,devices);data.racks.forEach((r,i)=>next[i].originalX=r.x);validateRacks(next,known);validatePlan(next,devices);racks.splice(0,racks.length,...next);connected=true;history=[];future=[];cancel();$('workspaceLabel').textContent=projectTitle+' · Bayface';$('zoneSelect').innerHTML='<option value="all">Project racks</option>';await rebuild();showRack(0,false);status('เชื่อมกับ Bayface · การแก้ไขบันทึกเข้า Project เดิม');}catch(err){status(err.message)}}else if(e.data?.type==='uts-dc-saved'){revision=e.data.revision;status('บันทึกเข้า Bayface แล้ว')}else if(e.data?.type==='uts-dc-error'){status(e.data.message)}});
 if(embedded){$('workspaceLabel').textContent='กำลังเชื่อมต่อ Bayface…';parent.postMessage({type:'uts-dc-ready'},location.origin)}
 library();
 function beginDirectMove(origin){if(busy||draft||embedded&&!connected)return false;const p=moveTarget(racks,origin,{rack:origin.rack,u:racks[origin.rack]?.items.find(i=>i.id===origin.itemId)?.u});if(!p.item)return false;directMove=origin;selectItem(p.item);status('ลากขึ้นหรือลงเพื่อย้าย U · Esc ยกเลิก');return true;}
 function previewDirectMove(hit){if(!directMove)return;const p=moveTarget(racks,directMove,hit);getScene()?.ghost(hit,p.item?.size||1,p.valid);previewPower?.(directMove.rack,p.item);status(p.valid?`${racks[p.rack].name} · U${p.u}–${p.u+p.item.size-1}`:'วางไม่ได้: U ซ้อน หรืออยู่นอก Rack เดิม');}
 async function endDirectMove(hit){if(!directMove)return;const p=moveTarget(racks,directMove,hit);directMove=null;previewPower?.();getScene()?.ghost(null);if(!p.valid){status('ยกเลิกการย้าย · คงอุปกรณ์ไว้ที่ U เดิม');return;}if(p.u===p.item.u){status('คงตำแหน่ง U เดิม');return;}const next=clone(racks);next[p.rack].items.find(i=>i.id===p.item.id).u=p.u;await update(next,'ย้ายอุปกรณ์เป็น U'+p.u+' แล้ว');}
 function cancelDirectMove(){directMove=null;previewPower?.();getScene()?.ghost(null);status('ยกเลิกการย้าย · คงอุปกรณ์ไว้ที่ U เดิม');}
 // Recheck the destination after a round trip: the user can edit or replace the project.
 function stationRackIndex(){
  return dwdmTour?racks.findIndex(r=>r.id==='R20'&&r.items.some(item=>item.model?.startsWith('huawei-osn9800-'))):-1;
 }
 const arrival=stationRackIndex();
 const startRack=arrival>=0?arrival:showcase?racks.findIndex(r=>r.id==='R13'):0;
 return {update,exportRack,embedded,projects,stationRackIndex,startRack,saveManualPower,editPower,clearManualPower,chooseFromMuseum:async model=>{if(!racks.length)await $('addEmptyRack').onclick();getScene()?.select(getSelected());choose(model);},beginDirectMove,previewDirectMove,endDirectMove,cancelDirectMove,landing:place,cancel,refreshRack,select:selectItem,isPlacing:()=>!!draft};
}
