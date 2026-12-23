import {stationDoor,atStationDoor} from './station-exit.js';
import {inviteToFuture} from './epoch-invite.js';
import {createFootsteps} from './tokyo-audio.js';
import {createScene as createInterior} from './scene.js';
import {createWalkTools} from './walk-tools.js';
import {roomMap} from './room-map.js';
import {createKeyHints} from './key-hints.js';

export async function createScene(host,opts){
 const stationExit=opts.onStation?stationDoor:null;
 const indoorHost=document.createElement('div');
 indoorHost.className='ayothaya-surface';host.append(indoorHost);
 let area='datacenter',sitting=false,busy=false,interior,walkTools;
 host.dataset.perspective='first';
 const sitButton=document.createElement('button');sitButton.type='button';sitButton.className='ayothaya-sit-toggle';sitButton.textContent='นั่ง · Ins';sitButton.hidden=true;host.append(sitButton);
 function setSit(value){sitting=!!value;interior?.sit(sitting);sitButton.textContent=sitting?'ยืน · Ins':'นั่ง · Ins';sitButton.setAttribute('aria-pressed',String(sitting));host.dataset.sitting=String(sitting);keyHints.sitting(sitting);}
 sitButton.onclick=()=>{if(interior&&!busy&&interior.isWalking()){setSit(!sitting);interior.focusWalkInput();}};
 const postureInput=new AbortController(),keyHints=createKeyHints(host,postureInput.signal);
 window.addEventListener('keydown',e=>{if(!interior||busy||document.body.classList.contains('time-travel')||!interior.isWalking()||document.querySelector('dialog[open]')||e.target.closest?.('input,textarea,select,[contenteditable=true]')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.code==='Insert'){e.preventDefault();if(!e.repeat)setSit(!sitting);}
  else if(sitting&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))setSit(false);
 },{capture:true,signal:postureInput.signal});

 const tools=document.createElement('div');
 tools.className='dc-tools';
 tools.innerHTML='<button type="button" id="epochToggle" title="ข้ามเวลาระหว่างปี 2026 และ 2126 · T" aria-pressed="false">◉ 2126 · T</button><button type="button" id="cablingOpen" aria-expanded="false">⌁ เดินสาย</button><button type="button" id="designExport" title="ส่งผังตู้ไป Bayface">Bayface ↗</button><button type="button" id="visitPond" hidden title="เดินไปที่ขอบบ่อปลา">บ่อปลา</button><button type="button" id="dcAudio"></button>';
 const stationButton=document.createElement('button');
 if(stationExit){
  stationButton.id='stationDoor';stationButton.type='button';
  stationButton.textContent='ประตูไปหมอชิต';
  stationButton.title='ไปหน้าประตู แล้วเดินผ่านเพื่อกลับชานชาลา';
  stationButton.onclick=()=>{setSit(false);interior.viewStationDoor();interior.focusWalkInput()};
  tools.insertBefore(stationButton,tools.querySelector('#dcAudio'));
 }
 host.append(tools);
 tools.querySelector('#cablingOpen').onclick=()=>opts.onCabling?.();
 tools.querySelector('#designExport').onclick=()=>opts.onDesignExport?.();
 const epoch=tools.querySelector('#epochToggle'),pond=tools.querySelector('#visitPond');
 const triedFuture=inviteToFuture(epoch,postureInput.signal);
 const sound=createFootsteps(tools.querySelector('#dcAudio'),postureInput.signal);
 function bankLabel(){
  const label=interior?.onDeck()?'กลับเข้าอาคาร':'บ่อปลา';
  if(pond.textContent!==label)pond.textContent=label;
 }
 pond.onclick=()=>{setSit(false);interior.viewPond();bankLabel()};
 function syncTools(){
  for(const id of ['#cablingOpen','#designExport'])tools.querySelector(id).hidden=area!=='datacenter';
  stationButton.hidden=area!=='datacenter';
  pond.hidden=interior.year()!==2126;bankLabel();walkTools?.refresh();
 }
 async function changeYear(year,instant=false){
  if(epoch.disabled||!interior)return;
  epoch.disabled=true;document.body.classList.add('time-travel');
  indoorHost.inert=true;
  if(year===2126)document.body.classList.add('epoch-loading');
  try{
   const skip=instant||matchMedia('(prefers-reduced-motion: reduce)').matches;
   if(!skip&&opts.motion!==false)sound.prepare();
   await interior.travelYear(year,skip);
   if(year===2126)triedFuture();
   epoch.title=year===2126?'กลับปี 2026 · T':'ข้ามไปปี 2126 · T';
  }catch(error){
   console.warn('2126',error);
   epoch.title='โหลดฉากไม่สำเร็จ กดเพื่อลองอีกครั้ง';
   epoch.textContent='ลองอีกครั้ง · T';
   return;
  }finally{
   document.body.dataset.year=String(interior.year());
   document.body.classList.remove('epoch-loading');
   indoorHost.inert=false;epoch.disabled=false;syncTools();
   epoch.setAttribute('aria-pressed',String(interior.year()===2126));
   if(interior.year()===year)epoch.textContent=interior.year()===2126?'◉ 2026 · T':'◉ 2126 · T';
   document.body.classList.remove('time-travel');
  }
 }
 epoch.onclick=()=>changeYear(interior.year()===2126?2026:2126);
 window.addEventListener('keydown',e=>{
  if(epoch.disabled&&document.body.classList.contains('time-travel')){
   if(e.code==='Escape'){e.preventDefault();interior.finishEpoch()}
   e.stopImmediatePropagation();return;
  }
  if(!interior||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable=true]')||document.querySelector('dialog[open]'))return;
  if(e.code==='KeyT'){e.preventDefault();epoch.click();}
 },{capture:true,signal:postureInput.signal});
 function atStation(x,z){
  return stationExit&&area==='datacenter'&&atStationDoor(x,z);
 }
 function portal(x,z){
  return area==='museum'?z>10.85&&Math.abs(x+39)<1.45:atStation(x,z)||(z>9.35&&Math.abs(x)<1.45);
 }
 function announce(){
  host.dataset.area=area;syncTools();
  opts.onArea?.(area,{});
  walkTools?.refresh();
 }
 function switchRoom(next){
  setSit(false);area=next;
  interior.interiorRoom(area);announce();
 }
 async function travel(next,walking=false,zone){
  if(busy)return false;
  busy=true;
  try{
   if(next==='museum'){const hall=await interior.ensureMuseum();if(interior.year()===2126)await hall?.prepare?.()}
   switchRoom(next);
   await interior.visitZone(zone||(area==='museum'?'welcome':'datacenter'),walking);
   opts.onMuseumZone?.(area==='museum'?(zone||'welcome'):'datacenter');
   announce();
   return true;
  }finally{busy=false;}
 }
 try{interior=await createInterior(indoorHost,{...opts,stationExit,indoorOnly:true,eyeHeight:1.5,stopAtPortal:portal,onStride:sound.stride,onSeason:sound.season,onCrossing:sound.crossing,
  onPosition(x,z,yaw){
   bankLabel();
   opts.onPosition?.(x,z,yaw);walkTools?.position(x,z,yaw);
   if(!busy&&atStation(x,z)){
    setSit(false);opts.onStation();return;
   }
   if(!busy&&portal(x,z))travel(area==='museum'?'datacenter':'museum',true);
  },
  onWalk(value){bankLabel();if(!value)setSit(false);sitButton.hidden=!value;keyHints.walking(value);opts.onWalk?.(value);walkTools?.refresh();}
 })}catch(error){
  postureInput.abort();tools.remove();sitButton.remove();indoorHost.remove();
  throw error;
 }
 const ensureHall=()=>{if(area!=='datacenter')switchRoom('datacenter');};
 const api=new Proxy({
  async returnFromStation(){
   if(interior.year()!==2026)await changeYear(2026,true);
   setSit(false);
  },
  currentArea:()=>area,soundStats:sound.stats,mapView:()=>roomMap(area,interior.mapObstacles?.(),interior.year()===2126),
  visitCampus:(id,walking=false)=>travel(id==='museum'?'museum':'datacenter',walking),
  visitZone:(id,walking=true)=>travel(id==='datacenter'?'datacenter':'museum',walking,id),
  async focusExhibit(id){if(area!=='museum')await travel('museum',true);return interior.focusExhibit(id);},
  async tour(){await travel('museum',true);return interior.tour();},
  startDrone(){ensureHall();return interior.startDrone();},
  select(...args){ensureHall();return interior.select(...args);},
  view(...args){ensureHall();return interior.view(...args);},
  layout(...args){ensureHall();return interior.layout(...args);},
  placement(v){if(v)ensureHall();return interior.placement(v);},
  sit:setSit,
  teleport(x,z){setSit(false);const p=interior.teleport(x,z);if(p){walkTools?.refresh();interior.focusWalkInput();}return p;},
  jump(){if(sitting)setSit(false);return interior.jump();},
  touch(f,s){if((f||s)&&sitting)setSit(false);interior.touch(f,s);},
  visualStats:()=>({perspective:'first',sitting,interior:interior.visualStats()}),
  snapshot:()=>({area,year:interior.year(),sitting,interior:interior.snapshot()}),
  async restore(v){
   if(!v)return;
   const next=v.area==='museum'?'museum':'datacenter';
   if(next!==area){if(next==='museum')await interior.ensureMuseum();switchRoom(next)}

   await interior.restore(v.interior||v);if(v.year&&v.year!==interior.year())await changeYear(v.year,true);
   setSit(v.sitting&&interior.isWalking());announce();
  },
  dispose(){tools.remove();postureInput.abort();walkTools?.dispose();indoorHost.remove();sitButton.remove();interior.dispose();}
 },{get(target,key){return key in target?target[key]:interior[key];}});
 walkTools=createWalkTools({host,getScene:()=>api});
 interior.setActive(true);announce();
 document.body.dataset.year=String(interior.year());
 if(new URLSearchParams(location.search).get('year')==='2126')await changeYear(2126,true);
 return api;
}
