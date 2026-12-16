import {rackFallback} from './rack-fallback.js';
import {fpsDisplay} from './fps.js';
import {mountDesignTools} from './design-tools.js';
import {bindFullscreen} from './fullscreen.js';
const AREA_NAMES={datacenter:'Datacenter',museum:'Device Library 3D'};
const DESTINATIONS=[{id:'datacenter',number:'01',name:'Datacenter',note:'จัดตู้และเดินสาย'},{id:'museum',number:'02',name:'Device Library 3D',note:'ตัวอย่างอุปกรณ์และคลังข้อมูล'}];
import {setupCampusMenu} from './campus-menu.js';
import {createPowerHover} from './power-hover.js';
import {inspectionPower} from './device-power-info.js';
import {waitForStartup} from './startup-loading.js';
import {bindPanelResize} from './panel-resize.js';
import {createPowerNotices} from './power-notices.js';
import {bindJoystick} from './joystick.js';
import {HALL_SHOTS as DRONE_SHOTS} from './drone-tour.js';
import {setupMuseumUI} from './museum-ui.js';
import {powerMarkup} from './power-display.js';
import {racks,devices,occupied,room} from './data.js';
import {openDeviceViewer} from './viewer-ui.js';
import {rackLoad,watts,loadBasisLabel} from './power.js';
import {setupEditor} from './simulator-editor.js';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let campusMenu=null;let powerHover=null;let museumUI=null,walkJoystick=null,powerNotices=null,panelResizers=[];let editor=null,powerPreview=null,powerKey='',powerPanelKey='';
const $=id=>document.getElementById(id);
let designer=null,selected=0,scene=null,loading=null,walking=false,walkHelpShown=false;
function openRackLibrary(keepMenu=false){if(designer?.active())return;campusMenu?.close();setWalkMenu(false);if(!keepMenu){$('rackCameraMenu').hidden=true;$('rackCameraToggle').setAttribute('aria-expanded','false');}$('helpPanel').hidden=true;$('deviceLibrary').hidden=false;$('toggleLibrary').setAttribute('aria-expanded','true');if(matchMedia('(max-width:900px)').matches){$('inspector').hidden=true;$('toggleInspector').setAttribute('aria-expanded','false');}window.dispatchEvent(new Event('uts-panel-layout'));}
function closeRackCamera(){$('rackCameraMenu').hidden=true;$('rackCameraToggle').setAttribute('aria-expanded','false');}
const media=matchMedia('(prefers-reduced-motion: reduce)');$('motion').checked=!media.matches;
function syncMotionHint(){document.body.classList.toggle('motion-paused',!$('motion').checked);}
syncMotionHint();
const names={gpu:'GPU Server · 8U reference',storage:'Generic NVMe/JBOD',server:'Generic CPU Server',fabric:'Generic network fabric',odf:'Optical Distribution',copper:'Management panel'};
function deviceMarkup(item){const m=devices.find(d=>d.id===item.model),power=inspectionPower(m||{id:item.model},{item,powerBasis:racks[selected]?.powerBasis||'auto'});return `<button class="device-row" title="ดับเบิลคลิกเพื่อบันทึก Serial number" data-u="${item.u}"><span class="unit">U${item.u}${item.size>1?'–'+(item.u+item.size-1):''}</span><span><strong>${esc(item.name)}</strong><small>${m?.name||names[item.kind]||'Generic infrastructure'} · ${item.size}U · ${esc(power.value)} · ${esc(power.basis)}${item.serialNumber?'<br>S/N: '+esc(item.serialNumber):''}</small></span></button>`}
function tabs(){const zone=$('zoneSelect').value;$('rackTabs').innerHTML=racks.map((r,i)=>zone==='all'||r.zone===zone?`<button data-rack="${i}" aria-pressed="${i===selected}" title="${esc(r.name)}">${r.id}<br>${esc(r.name.split(' /')[0])}</button>`:'').join('');$('rackTabs').querySelectorAll('[data-rack]').forEach(b=>b.onclick=()=>showRack(+b.dataset.rack));}
function showRack(i,focus=true){selected=Math.max(0,i);flat?.refresh();designer?.refresh();const r=racks[selected];editor?.refreshRack();powerPreview=null;refreshPower();if(!r){$('rackTabs').innerHTML='';$('rackTitle').textContent='เริ่มออกแบบ Datacenter';$('rackDetails').innerHTML='<p class=small>เพิ่ม Rack ว่างเพื่อเริ่มจัดวางอุปกรณ์</p>';return;}if($('zoneSelect').value!=='all'&&$('zoneSelect').value!==r.zone)$('zoneSelect').value=r.zone;tabs();$('rackTitle').textContent=r.id+' / '+r.name;$('rackDetails').innerHTML=`<p class="small">ห้อง: ${esc(r.room||'ยังไม่ระบุ')}<br>${r.units||42}U cabinet · ${occupied(r)}U occupied · ${(r.units||42)-occupied(r)}U ว่าง</p>${r.items.map(deviceMarkup).join('')}<div class="detail" id="deviceDetail">${esc(r.note)}</div>`;$('rackDetails').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{if(!designer?.pick(selected,+b.dataset.u))selectDevice(+b.dataset.u)});if(focus){scene?.select(selected);$('inspector').hidden=false;$('toggleInspector').setAttribute('aria-expanded','true');openRackLibrary();}if(walking)$('inspectCard').hidden=true;}
function selectDevice(u,focus=true){const r=racks[selected];if(!r)return;const item=r.items.find(i=>i.u===u);if(!item)return;editor?.select(item);const m=devices.find(d=>d.id===item.model),source=m?.source||item.source;$('deviceDetail').innerHTML=`<strong>${esc(item.name)}</strong><br>${m?.name||names[item.kind]||'Generic infrastructure'} · ${item.size}U${m?.referenceConfiguration?'<br>ชุดอ้างอิง: '+esc(m.referenceConfiguration):''}<br>${esc(r.note)}${source?`<br><a href="${source}" target="_blank" rel="noopener">ข้อมูลอ้างอิงผู้ผลิต ↗</a>`:''}<br><span class="small">ตำแหน่งช่องต่อใน 3D เป็นภาพประกอบ ดูชื่อ Interface จริงใน Device Specs ของ Studio</span>`;if(walking){$('inspectCard').hidden=false;$('inspectCard').innerHTML=`<strong>${r.id} / ${esc(item.name)}</strong><span>U${item.u} · ${item.size}U · ${m?.name||names[item.kind]||'Infrastructure'}</span><small>ข้อมูลเต็มในแผงรายละเอียด</small>`}if(focus)scene?.select(selected,u);const preview=m||{id:item.kind,name:item.name,u:item.size,images:{},ports:[],physical:{note:'Generic reference model ไม่ใช่ SKU ของผู้ผลิต'},summary:names[item.kind]};$('inspector').hidden=false;$('toggleInspector').setAttribute('aria-expanded','true');if(matchMedia('(max-width:900px)').matches){$('deviceLibrary').hidden=true;$('toggleLibrary').setAttribute('aria-expanded','false');}}

function onRackSelect(i,u){scene?.pauseWalkInput();showRack(i,false);$('inspector').hidden=false;$('toggleInspector').setAttribute('aria-expanded','true');panelResizers.forEach(r=>r.fit?.());if(u)selectDevice(u,false);else editor?.select(null);openRackLibrary()}

function setPowerOpen(open){
 $('powerDockToggle').setAttribute('aria-expanded',String(open));
 $('powerDockBody').hidden=!open;
}
$('powerDockToggle').onclick=()=>setPowerOpen($('powerDockBody').hidden);
window.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&!document.body.classList.contains('time-travel')&&!$('powerDockBody').hidden&&!document.querySelector('dialog[open]')){
  event.preventDefault();event.stopImmediatePropagation();setPowerOpen(false);$('powerDockToggle').focus({preventScroll:true});
 }
},true);
function refreshPower(){
 const index=powerPreview?.rack??selected,r=racks[index];
 if(!r){$('rackPowerBadge').hidden=true;powerNotices?.clear();$('rackPowerSources').innerHTML='';$('rackPowerSummary').innerHTML='';powerKey=powerPanelKey='';return;}
 const report=rackLoad(r,devices,powerPreview?.item),markup=powerMarkup(report,!!powerPreview),key=JSON.stringify([r.id,r.name,report.basis,report.currentW,report.totalW,report.budgetW,!!powerPreview,report.rows.map(row=>[row.item.id,row.item.u,row.item.name,row.known,row.watts,row.basisUsed,row.issue])]);
 const badge=$('rackPowerBadge');badge.dataset.status=report.status;if(key!==powerKey){
  const total=report.unknown&&!report.totalW?'\u2014':watts(report.totalW);
  const line=report.unknown?(report.totalW?total+' · ':'')+'ขาดข้อมูล '+report.unknown+' เครื่อง':total;
  $('powerDockToggle').innerHTML='<b>&#9889; '+esc(r.id)+' &middot; Power</b><span>'+esc(line)+'</span>';
  $('powerDockBody').innerHTML='<b>'+esc(r.name)+' &middot; Power planning</b>'+markup;
  powerKey=key;
 }
 const selectedRack=racks[selected],panelKey=selectedRack?JSON.stringify([selectedRack.id,selectedRack.powerBudgetW,selectedRack.powerBasis,selectedRack.items.map(i=>[i.id,i.model,i.u,i.size,i.name,i.powerOverrideW,i.powerOverrideNote,i.powerConfiguration])]):'';
 if(!selectedRack||panelKey===powerPanelKey)return;powerPanelKey=panelKey;const current=rackLoad(selectedRack,devices);powerNotices?.set(current);
 $('rackPowerSummary').dataset.status=current.status;$('rackPowerSummary').innerHTML=powerMarkup(current);$('rackPowerBudget').value=selectedRack.powerBudgetW?selectedRack.powerBudgetW:'';$('rackPowerBasis').value=selectedRack.powerBasis||'auto';
 $('rackPowerSources').innerHTML=current.rows.map(row=>`<div class="power-source-row"><strong>U${row.item.u} · ${esc(row.item.name)}</strong> · ${row.known?watts(row.watts)+' · '+esc(loadBasisLabel(row)):'ยังไม่รวม · '+esc(row.issue.reason)}<small>Typical: ${Number.isFinite(row.p?.typicalW)?watts(row.p.typicalW):'—'} / Maximum: ${Number.isFinite(row.p?.maxW)?watts(row.p.maxW):'—'} · ${esc(row.p?.section||'')}</small><small>${esc(row.p?.configuration||'')} ${esc(row.p?.note||'ยังไม่มี Datasheet ที่ยืนยัน Consumption')}</small>${row.p?.sourceUrl?.startsWith('https://')?`<a href="${esc(row.p.sourceUrl)}" target="_blank" rel="noopener">${esc(row.p.sourceTitle||'Vendor datasheet')} ↗</a>`:''}</div>`).join('');
}

function inspectRackDevice(index,u){const rack=racks[index],item=rack?.items.find(i=>i.u===u);if(!item)return;powerHover?.hide();const model=devices.find(m=>m.id===item.model)||{id:item.model||item.kind,name:item.name,u:item.size,images:{},physical:{note:'Generic infrastructure · ไม่มีภาพรุ่นที่ยืนยัน'}};openDeviceViewer(model,{item,powerBasis:rack.powerBasis||'auto',context: rack.name+' / U'+item.u+'–'+(item.u+item.size-1),actions:[{label:'แก้ไข Serial / Power ของเครื่องนี้',run:()=>editor?.editPower(item.id)}]});}
function previewPower(rack,item){powerPreview=item?{rack,item}:null;refreshPower();}
function setLayer(){scene?.layer({fiber:true,power:true});}
$('zoneSelect').onchange=()=>{const z=$('zoneSelect').value;if(z!=='all')showRack(racks.findIndex(r=>r.zone===z));else tabs()};
function updateMap(){campusMenu?.refresh();}
function setWalkMenu(open,{focus=false}={}){
 $('walkMenu').hidden=!open;$('walkMenuToggle').setAttribute('aria-expanded',String(open));
 $('stage').classList.toggle('walk-menu-open',open);
 if(open){
  campusMenu?.close();
  for(const id of ['deviceLibrary','inspector','helpPanel','walkGuide','museumDirectory','museumLightroom']){const panel=$(id);if(panel)panel.hidden=true;}
  for(const id of ['toggleLibrary','toggleInspector','walkHelp','walkTipHelp'])$(id).setAttribute('aria-expanded','false');
  scene?.pauseWalkInput();if(focus)$('walkFullscreen').focus();
 }
 else if(focus)$('walkMenuToggle').focus();
}
function setWalkGuide(open){if(open){campusMenu?.close();setWalkMenu(false);}$('walkGuide').hidden=!open;$('walkHelp').setAttribute('aria-expanded',String(open));$('walkTipHelp').setAttribute('aria-expanded',String(open));if(open){scene?.pauseWalkInput();$('dismissWalkGuide').focus();}else scene?.focusWalkInput();}
function walkState(v){walking=v;$('walkSprint').setAttribute('aria-pressed','false');scene?.sprint(false);if(!v)$('workspaceLabel').textContent=AREA_NAMES[scene?.currentArea?.()]||AREA_NAMES.datacenter;campusMenu?.setWalking(v);setWalkMenu(false);if(!v)walkJoystick?.reset();$('walkSuggestion').hidden=v;$('walkHud').hidden=!v;$('walkGuide').hidden=true;$('walkHelp').setAttribute('aria-expanded','false');$('walkTipHelp').setAttribute('aria-expanded','false');$('walkQuickTip').hidden=!v||walkHelpShown;if(v)walkHelpShown=true;$('stage').classList.toggle('walking',v);document.body.classList.toggle('walk-active',v);if(v){$('deviceLibrary').hidden=true;$('inspector').hidden=true;$('helpPanel').hidden=true;$('toggleLibrary').setAttribute('aria-expanded','false');$('toggleInspector').setAttribute('aria-expanded','false');}panelResizers.forEach(r=>r.fit?.());$('walkMode').textContent=v?'ออกจากโหมดเดิน':'🚶 เดินสำรวจ';$('walkMode').setAttribute('aria-pressed',String(v));$('gesture').hidden=v;if(!v)$('inspectCard').hidden=true;}
function blessingState(state){if(state.cancelled){$('blessingCard').hidden=true;$('prayButton').disabled=false;return;}$('blessingCard').hidden=false;$('blessingCard').classList.toggle('is-praying',!!state.praying);$('blessingNumber').textContent=state.praying?'••':state.number;$('blessingTitle').textContent=state.praying?'กำลังไหว้พระ…':'ขอให้วันนี้มีสติและพบสิ่งดี ๆ';$('prayButton').disabled=!!state.praying;}
// A project can be selected while the initial textures are decoding.
 // Keep the in-flight scene alive until its startup code finishes.
let flat=null;
function useElevation(reason){
 designer?.close();
 if(walking)walkState(false);
 $('fallback').hidden=true;
 flat??=rackFallback({host:$('stage'),racks,editor,onStation:stationAvailable?visitStation:null,select:showRack,selected:()=>selected,exportRack:()=>designer.export()});
 flat.open(reason,start);
}
function watchContext(current){
 const canvas=$('viewport').querySelector('.ayothaya-surface canvas');
 canvas?.addEventListener('webglcontextlost',async event=>{
  event.preventDefault();
  if(loading)await loading;
  if(scene!==current||!canvas.isConnected)return;
  scene=null;delete window.__UTS_WORLD__;
  try{current.dispose()}catch(error){console.warn('Context cleanup',error)}
  useElevation('การเชื่อมต่อ WebGL 2 หยุดทำงาน');
 },{once:true});
}
const stationAvailable=document.documentElement?.dataset?.station==='enabled';
let openingStation=false;
async function visitStation(){
 if(openingStation)return;
 openingStation=true;
 try{
  const {openStation}=await import('./mo-chit.js');
  openStation(async()=>{
   try{
    if(!scene)return await enterHall();
    await scene.returnFromStation();
    await goToArrival();
    scene.renderReady();
   }finally{openingStation=false}
  });
 }catch(error){
  openingStation=false;
  console.warn('สถานีหมอชิต',error);
  if(!scene)enterHall();
  else await goToArrival();
 }
}
function start(){
 if(loading)return loading;
 if(scene)return Promise.resolve();
 loading=bootScene().finally(()=>{loading=null});
 return loading;
}
async function bootScene(){flat?.close();$('fallback').hidden=false;$('fallback').classList.add('is-loading');$('loadCount').textContent='เตรียมระบบและฉาก 3D';$('viewport').setAttribute('aria-busy','true');$('openMuseum').disabled=true;$('load3d').disabled=true;$('loadStatus').textContent='กำลังโหลด AI Datacenter…';try{const {createScene}=await waitForStartup(import('./site.js'),30000,'โหลดโปรแกรม 3D');scene=await createScene($('viewport'),{onStation:stationAvailable?visitStation:null,onReducedGraphics:()=>qualityChanged('performance'),onCabling:()=>designer?.wire(),onDesignExport:()=>designer?.export(),onToolPick:(i,u)=>designer?.pick(i,u),onCablePick:ids=>designer?.cable(ids),onCableHover:lead=>designer?.hoverCable(lead),onToolFrame:project=>designer?.frame(project),editingHardware:()=>designer?.active(),onStartup:message=>{$('loadStatus').textContent=message;},onArea:id=>{if(id!=='datacenter')designer?.close();$('workspaceLabel').textContent=AREA_NAMES[id];campusMenu?.refresh();},onTempleModel:status=>{const label=$('templeModelStatus');label.hidden=!['loading','fallback'].includes(status);label.textContent=status==='loading'?'กำลังโหลดองค์พระรูปทรงใหม่…':'โหลดโมเดลใหม่ไม่สำเร็จ · กำลังใช้แบบสำรอง';},onTemple:near=>{$('templeAction').hidden=!near;},onBlessing:blessingState,onDeviceInspect:inspectRackDevice,onDeviceHover:anchor=>powerHover?.show(anchor),onAssets:state=>{$('loadCount').textContent=`ภาพอุปกรณ์ ${state.loaded} / ${state.total} รายการ`+(state.failed?` · โหลดไม่ได้ ${state.failed} รายการ`:'');},onMuseumReady:()=>museumUI?.applyLighting(),onDrone:droneState,onMuseumDevice:id=>museumUI?.inspect(id),onMuseumAction:action=>museumUI?.action(action),onMuseumZone:id=>museumUI?.zone(id),onMuseumNear:model=>museumUI?.near(model),onTour:value=>museumUI?.tour(value),onPerformance:showPerformance,onQuality:qualityChanged,onRotate:active=>{$('rotateOverview').textContent=active?'Ⅱ หมุน':'▶ หมุน';$('rotateOverview').setAttribute('aria-pressed',String(active));},onDeselect:()=>{editor?.cancel();editor?.select(null);powerNotices?.clear();powerPanelKey='';$('inspector').hidden=true;$('toggleInspector').setAttribute('aria-expanded','false');$('inspectCard').hidden=true;$('rackLayout').textContent='จัดวางหน้าตรง';closeRackCamera();},onPowerDeviceAnchors:anchors=>powerNotices?.position(anchors),onSelect:onRackSelect,onRackFront:i=>{showFrontRack(i);openRackLibrary()},onPowerAnchor:({visible})=>{ $('rackPowerBadge').hidden=!visible;if(!visible)setPowerOpen(false);},onDeviceDragStart:origin=>editor?.beginDirectMove(origin),onDeviceDragMove:hit=>editor?.previewDirectMove(hit),onDeviceDragEnd:hit=>editor?.endDirectMove(hit),onDeviceDragCancel:()=>editor?.cancelDirectMove(),onLanding:hit=>editor?.landing(hit),onCancelPlace:()=>editor?.cancel(),onWalk:walkState,onHint:t=>$('navHint').textContent=t,onPosition:(x,z,yaw)=>{if(['museum','datacenter'].includes(scene?.currentArea?.()))museumUI?.position(x,z,yaw);campusMenu?.position(x,z,yaw)},motion:$('motion').checked});watchContext(scene);$('loadStatus').textContent='กำลังเตรียมภาพอุปกรณ์และพื้นผิว…';await scene.assetsReady(1800);setLayer();scene.quality($('qualitySelect').value);const launch=new URLSearchParams(location.search);
  if(launch.get('room')!=='museum'){
   scene.stopPresentation();await waitForStartup(scene.visitCampus('datacenter',false));
   if(launch.get('view')==='aisle'||(!launch.has('view')&&!launch.has('room')&&!launch.has('workspace')))await goToArrival();
   scene.renderReady();
   const device=devices.find(m=>m.id===launch.get('device'));
   if(device&&!launch.has('workspace')){
    const face=launch.get('face');
    await openDeviceViewer(device,{
     onPlace:editor.chooseFromMuseum,
     initialView:['front','rear','perspective'].includes(face)?face:'interfaces'
    });
   }
  }else{scene.stopPresentation();await waitForStartup(scene.visitCampus('museum',false));scene.renderReady();}
  $('fallback').hidden=true;if(['ayothaya','dc'].includes(launch.get('debug')))window.__UTS_WORLD__=scene;}catch(e){$('fallback').hidden=false;scene?.dispose();scene=null;if(e.code==='GL_UNAVAILABLE'){useElevation('เบราว์เซอร์เปิด WebGL 2 ไม่ได้');return}$('loadStatus').textContent='โหลดฉากไม่สำเร็จ: '+e.message;$('load3d').textContent='ลองโหลด 3D อีกครั้ง';console.warn('Datacenter fallback:',e.message)}finally{$('fallback').classList.remove('is-loading');$('viewport').setAttribute('aria-busy','false');$('openMuseum').disabled=!!flat?.active();$('load3d').disabled=false}}
function qualityChanged(value){$('qualitySelect').value=value;document.body.classList.toggle('performance-mode',value==='performance'||value==='low');}
const rateDisplay=$('performanceHud')?.tagName==='BUTTON'?fpsDisplay($('performanceHud')):null;
function showPerformance(p){rateDisplay?.show(p);museumUI?.performance(p);}
qualityChanged($('qualitySelect').value);
function droneState(state){document.body.dataset.presentation=state.presentation||'';if(state.shots)$('droneZone').innerHTML=state.shots.map((s,i)=>'<option value="'+i+'">'+(i+1)+' · '+s.title+'</option>').join('');$('dronePanel').hidden=!state.active;document.body.classList.toggle('drone-active',state.active);$('droneStart').setAttribute('aria-pressed',String(state.active));if(!state.active)return;$('droneTitle').textContent=state.title;$('droneNote').textContent=state.note;$('droneCount').textContent=(state.index+1)+' / '+state.total;$('droneZone').value=String(state.index);$('dronePause').textContent=state.paused?'▶ เล่นต่อ':'Ⅱ พัก';$('dronePause').setAttribute('aria-pressed',String(state.paused));}
$('droneZone').innerHTML=DRONE_SHOTS.map((s,i)=>'<option value="'+i+'">'+(i+1)+' · '+s.title+'</option>').join('');
$('droneDetailsToggle').onclick=()=>{const open=$('droneDetailsToggle').getAttribute('aria-expanded')!=='true';$('droneDetailsToggle').setAttribute('aria-expanded',String(open));$('dronePanel').classList.toggle('is-expanded',open);};
$('droneStart').onclick=()=>scene?.startDrone();$('dronePrevious').onclick=()=>scene?.droneStep(-1);$('droneNext').onclick=()=>scene?.droneStep(1);$('dronePause').onclick=()=>{const paused=$('dronePause').getAttribute('aria-pressed')==='true';if(paused&&!$('motion').checked){$('motion').checked=true;syncMotionHint();scene?.motion(true);}scene?.dronePause(!paused);};$('droneZone').onchange=e=>scene?.droneShot(+e.target.value);$('droneExit').onclick=()=>{scene?.stopDrone();scene?.stopPresentation();};
$('rotateOverview').onclick=()=>scene?.rotateOverview();$('load3d').onclick=start;$('overview').onclick=()=>{scene?.overview();};$('front').onclick=()=>{scene?.view('front');openRackLibrary();};$('rear').onclick=()=>{scene?.view('rear');openRackLibrary();};$('zoomIn').onclick=()=>scene?.zoom(.8);$('zoomOut').onclick=()=>scene?.zoom(1.25);
$('tryWalk').onclick=async()=>{const button=$('tryWalk');button.disabled=true;try{if(!scene)await start();if(scene){if(!scene.isWalking())scene.walk(true);}}finally{button.disabled=false;}};
$('walkMode').onclick=async()=>{if(!scene)await start();if(!scene)return;if(walking){scene.walk(false);return;}if(document.body.classList.contains('museum-active'))await museumUI?.walk();if(!scene.isWalking())scene.walk(true)};$('exitWalk').onclick=()=>scene?.walk(false);$('libraryExplore').onclick=()=>{if(!$('deviceLibrary').hidden)$('closeLibrary').click();$('templeVisit').click()};
 $('templeVisit').onclick=$('walkTemple').onclick=async()=>{setWalkMenu(false);if(!scene)await start();await scene?.visitCampus('museum',true);};$('prayButton').onclick=()=>scene?.pray();$('closeBlessing').onclick=()=>{$('blessingCard').hidden=true;scene?.focusWalkInput();};$('walkHelp').onclick=$('walkTipHelp').onclick=()=>setWalkGuide($('walkGuide').hidden);$('closeWalkGuide').onclick=$('dismissWalkGuide').onclick=()=>setWalkGuide(false);$('dismissWalkTip').onclick=()=>{$('walkQuickTip').hidden=true;scene?.focusWalkInput();};document.addEventListener('keydown',e=>{if(walking&&e.code==='KeyH'&&!e.ctrlKey&&!e.metaKey&&!e.target.closest?.('input,textarea,select,[contenteditable=true]')&&!document.querySelector('dialog[open]')){e.preventDefault();setWalkGuide($('walkGuide').hidden);}});$('inspectAhead').onclick=()=>{setWalkMenu(false);scene?.interact();};
$('walkMenuToggle').onclick=()=>setWalkMenu($('walkMenu').hidden,{focus:true});
$('viewport').addEventListener('pointerdown',()=>{setWalkMenu(false);campusMenu?.close();closeRackCamera();});
async function goToArrival(){
 const target=editor.stationRackIndex();
 if(target<0)return await goToAisle(1);
 showRack(target,false);
 await goToAisle(1,target);
}
async function goToAisle(index,target=-1){
 if(!scene||scene.currentArea()!=='datacenter')return;
 closeRackCamera();setWalkMenu(false);scene.exitRackView();
 if(!scene.isWalking())scene.walk(true);
 const pose=scene.snapshot();
 pose.sitting=false;
 const rack=racks[target];
 // The showcase camera stands in the cold aisle facing the front of R20.
 const position=rack?[rack.x+Math.sin(rack.rotation)*2.43,1.5,rack.z+Math.cos(rack.rotation)*2.43]:[-5.75,1.5,room.coldAisles[index]];
 const rotation=rack?[-.14,rack.rotation,0,'YXZ']:[-.09,-1.48,0,'YXZ'];
 if(rack)pose.interior.selected=target;
 Object.assign(pose.interior,{position,rotation,walking:true,rackEditing:false,fov:rack?76:68});
 await scene.restore(pose);scene.focusWalkInput();
}
document.querySelectorAll('[data-aisle]').forEach(button=>button.onclick=()=>goToAisle(Number(button.dataset.aisle)));
function syncFrontList(){
 const list=$('dcFrontDevice'),units=(racks[Number($('dcRack').value)]?.items||[]).slice().sort((a,b)=>b.u-a.u);
 list.replaceChildren(...units.map(i=>new Option('U'+i.u+' · '+i.name,i.id)));
 $('focusFront').disabled=list.disabled=!units.length;
}
function zoomStraight(aim,centerOnly=false){
 if(!scene||scene.currentArea()!=='datacenter')return;
 const ok=aim?scene.frontDevice(undefined,undefined,centerOnly):scene.frontDevice(Number($('dcRack').value),$('dcFrontDevice').value);
 if(!ok){
  syncRackPicker();$('rackCameraMenu').hidden=false;$('rackCameraToggle').setAttribute('aria-expanded','true');
  $('dcFrontDevice').focus();return;
 }
 showFrontRack(scene.snapshot().interior.selected);
}
function showFrontRack(index){
 designer?.close();closeRackCamera();setWalkMenu(false);
 editor?.select(null);
 if(index!==selected)showRack(index,false);
 $('deviceLibrary').hidden=$('inspector').hidden=true;
 $('toggleLibrary').setAttribute('aria-expanded','false');$('toggleInspector').setAttribute('aria-expanded','false');
 scene.focusWalkInput();
}
$('focusFront').onclick=()=>zoomStraight(false);
$('aimFront').onclick=$('walkFront').onclick=()=>zoomStraight(true,true);
document.addEventListener('keydown',e=>{
 if(e.code!=='KeyF'||e.defaultPrevented||e.isComposing||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable=true]')||document.querySelector('dialog[open]')||scene?.currentArea()!=='datacenter')return;
 e.preventDefault();zoomStraight(true);
});
function syncRackPicker(){
 const picker=$('dcRack');
 picker.replaceChildren(...racks.map((r,i)=>new Option(r.id+' · '+r.name,String(i))));
 picker.disabled=!racks.length;picker.value=String(selected);syncFrontList();
}
$('dcRack').onchange=()=>{
 syncFrontList();const i=Number($('dcRack').value);
 if(!racks[i])return;
 showRack(i,false);scene?.select(i);if(!designer?.active())openRackLibrary(true);
};
$('rackCameraToggle').onclick=()=>{const open=$('rackCameraMenu').hidden;if(open)syncRackPicker();campusMenu?.close();$('rackCameraMenu').hidden=!open;$('rackCameraToggle').setAttribute('aria-expanded',String(open));scene?.pauseWalkInput();};
$('exitRackView').onclick=()=>{scene?.exitRackView();closeRackCamera();};
document.addEventListener('keydown',e=>{if(e.defaultPrevented||e.key!=='Escape'||e.target?.closest?.('input,textarea,select,[contenteditable=true]')||document.querySelector('dialog[open]'))return;closeRackCamera();});
document.addEventListener('keydown',e=>{if(walking&&e.key==='Escape'&&!$('walkMenu').hidden){setWalkMenu(false,{focus:true});}});
$('walkOpenMuseum').onclick=()=>{setWalkMenu(false);museumUI?.enter();};
$('walkFullscreen').onclick=()=>$('fullscreen').click();

$('walkMuseumDirectory').onclick=()=>{setWalkMenu(false);museumUI?.toggleDirectory();};
$('walkMuseumLights').onclick=()=>{setWalkMenu(false);museumUI?.toggleLighting();};
$('walkDatacenter').onclick=()=>{setWalkMenu(false);museumUI?.returnDatacenter();};
const fullscreenMode=bindFullscreen($('stage'),[$('fullscreen'),$('walkFullscreen'),$('walkFullscreenQuick')]);
$('fullscreen').onclick=()=>fullscreenMode.toggle();
$('walkFullscreenQuick').onclick=()=>$('fullscreen').click();
$('walkSprint').onclick=()=>{const next=$('walkSprint').getAttribute('aria-pressed')!=='true';$('walkSprint').setAttribute('aria-pressed',String(next));scene?.sprint(next);};
const toggleSprint=$('walkSprint').onclick;
$('walkSprint').onclick=e=>{if(e.detail===0)toggleSprint();};
$('walkJump').onclick=e=>{if(e.detail===0)scene?.jump();};
for(const id of ['walkSprint','walkJump'])$(id).addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();e.stopPropagation();if(id==='walkJump')scene?.jump();else toggleSprint();});
window.addEventListener('blur',()=>{$('walkSprint').setAttribute('aria-pressed','false');scene?.sprint(false);});
walkJoystick=bindJoystick($('walkJoystick'),{onMove:(forward,strafe)=>scene?.touch(forward,strafe)});
$('motion').onchange=()=>{syncMotionHint();scene?.motion($('motion').checked);};media.addEventListener('change',e=>{if(e.matches){$('motion').checked=false;syncMotionHint();scene?.motion(false)}});

function stopPresentation(){scene?.interruptPresentation();}
window.addEventListener('pagehide',()=>{fullscreenMode.dispose();campusMenu?.dispose();powerHover?.dispose();walkJoystick?.dispose();powerNotices?.dispose();panelResizers.forEach(r=>r.dispose());scene?.dispose();museumUI?.dispose()});window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});


async function rebuild(){if(loading)await loading;updateMap();if(flat?.active()||scene?.syncRacks())return;const pose=scene?.snapshot();scene?.dispose();scene=null;await start();await scene?.restore(pose);}
$('qualitySelect').onchange=()=>{qualityChanged($('qualitySelect').value);scene?.quality($('qualitySelect').value)};$('rackLayout').onclick=()=>{const active=scene?.layout();$('rackLayout').textContent=active?'กลับมุมมองเดิม':'จัดวางหน้าตรง';if(active)openRackLibrary();else closeRackCamera();};
editor=setupEditor({ready:()=>loading,getScene:()=>scene,rebuild,showRack,getSelected:()=>selected,stopPresentation,previewPower});
designer=mountDesignTools({
 editor,getScene:()=>scene,selected:()=>selected,showRack,inspect:inspectRackDevice,
 hidePanels(){
  setWalkMenu(false);closeRackCamera();campusMenu?.close();powerHover?.hide();setPowerOpen(false);
  for(const [panel,button] of [['deviceLibrary','toggleLibrary'],['inspector','toggleInspector']]){
   $(panel).hidden=true;$(button).setAttribute('aria-expanded','false');
  }
  $('inspectCard').hidden=true;
 }
});
powerHover=createPowerHover($('devicePowerHover'),{racks,devices});
powerNotices=createPowerNotices($('devicePowerNotices'),{onSave:(id,w,note)=>editor.saveManualPower(id,w,note),onAdvanced:id=>editor.editPower(id)});
panelResizers=[bindPanelResize($('deviceLibrary'),{side:'left'}),bindPanelResize($('inspector'),{side:'right'})];
$('crouch').addEventListener('pointerdown',e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);scene?.crouch(true)});
for(const event of ['pointerup','pointercancel','lostpointercapture'])$('crouch').addEventListener(event,()=>scene?.crouch(false));
$('walkLibrary').onclick=()=>{setWalkMenu(false);$('toggleLibrary').click();};$('walkInspector').onclick=()=>{setWalkMenu(false);$('toggleInspector').click();};
$('walkZoomIn').onclick=()=>scene?.zoom(.8);$('walkZoomOut').onclick=()=>scene?.zoom(1.25);
$('fullscreenLibrary').onclick=()=>$('toggleLibrary').click();$('fullscreenInspector').onclick=()=>$('toggleInspector').click();
$('helpButton').onclick=()=>{$('helpPanel').hidden=!$('helpPanel').hidden;};$('closeHelp').onclick=()=>{$('helpPanel').hidden=true};
$('closeWelcome').onclick=()=>{$('welcomeHint').hidden=true;};
museumUI=setupMuseumUI({getScene:()=>scene,getEditor:()=>editor,onMode:active=>{if(active){$('deviceLibrary').hidden=true;$('inspector').hidden=true;} }});
campusMenu=setupCampusMenu({getScene:()=>scene,racks,destinations:DESTINATIONS,onNavigate:id=>{$('workspaceLabel').textContent=AREA_NAMES[id]||AREA_NAMES.datacenter;},onOpen:()=>{$('welcomeHint').hidden=true;setWalkMenu(false);for(const id of ['deviceLibrary','inspector','helpPanel','walkGuide','museumDirectory','museumLightroom'])if($(id))$(id).hidden=true;$('toggleLibrary').setAttribute('aria-expanded','false');$('toggleInspector').setAttribute('aria-expanded','false');}});
for(const id of ['toggleLibrary','toggleInspector'])$(id).addEventListener('click',()=>campusMenu?.close());
function enterHall(){
 updateMap();showRack(editor.startRack||0,false);setLayer();start();
 return loading;
}
const params=new URLSearchParams(location.search);
if(document.documentElement?.dataset?.startAt!=='station'){
 enterHall();
 if(document.documentElement?.dataset?.tour!=='dwdm'&&!params.has('layout')&&!params.has('debug')&&!params.has('workspace'))editor.projects?.open();
}else{
 void visitStation();
}
