import {createScene as createInterior} from './scene.js';
import {createWalkTools} from './walk-tools.js';
import {roomMap} from './room-map.js';

export async function createScene(host,opts){
 const indoorHost=document.createElement('div');
 indoorHost.className='ayothaya-surface';host.append(indoorHost);
 let area='datacenter',perspective='first',sitting=false,busy=false,interior,walkTools;
 const cameraModes=document.createElement('div');cameraModes.className='ayothaya-camera-modes';cameraModes.setAttribute('role','group');cameraModes.setAttribute('aria-label','มุมมองการเดิน');host.append(cameraModes);
 for(const [value,label]of [['first','◉ First Person'],['third','♙ บุคคลที่สาม']]){const b=document.createElement('button');b.type='button';b.dataset.perspective=value;b.textContent=label;b.title=value==='first'?'มองผ่านสายตาตัวละคร':'เห็นตัวละครและชุดที่สวมใส่';b.onclick=()=>{if(!interior||busy)return;setPerspective(value,{start:true});interior.focusWalkInput();};cameraModes.append(b);}
 const sitButton=document.createElement('button');sitButton.type='button';sitButton.className='ayothaya-sit-toggle';sitButton.textContent='นั่ง · Ins';sitButton.hidden=true;host.append(sitButton);
 function setSit(value){sitting=!!value;interior?.sit(sitting);sitButton.textContent=sitting?'ยืน · Ins':'นั่ง · Ins';sitButton.setAttribute('aria-pressed',String(sitting));host.dataset.sitting=String(sitting);}
 sitButton.onclick=()=>{if(interior&&!busy&&interior.isWalking()){setSit(!sitting);interior.focusWalkInput();}};
 const postureInput=new AbortController();
 window.addEventListener('keydown',e=>{if(!interior||busy||!interior.isWalking()||document.querySelector('dialog[open]')||e.target.closest?.('input,textarea,select,[contenteditable=true]')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.code==='Insert'){e.preventDefault();if(!e.repeat)setSit(!sitting);}
  else if(sitting&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))setSit(false);
 },{capture:true,signal:postureInput.signal});
 function setPerspective(value,{start=false}={}){perspective=value==='third'?'third':'first';interior?.perspective(perspective);cameraModes.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.perspective===perspective)));if(start&&!interior.isWalking())interior.walk(true);host.dataset.perspective=perspective;const label=document.getElementById('walkViewLabel');if(label)label.textContent=perspective==='third'?'THIRD PERSON':'FIRST PERSON';sitButton.hidden=!interior.isWalking();}

 const tools=document.createElement('div');
 tools.className='dc-tools';
 tools.innerHTML='<button type="button" id="epochToggle" title="ข้ามเวลาระหว่างปี 2026 และ 2126 · T" aria-pressed="false">◉ 2126 · T</button><button type="button" id="cablingOpen">⌁ เดินสาย</button>';
 host.append(tools);
 tools.querySelector('#cablingOpen').onclick=()=>opts.onCabling?.();
 const epoch=tools.querySelector('#epochToggle');
 async function changeYear(year,instant=false){
  if(epoch.disabled||area!=='datacenter'||!interior)return;
  epoch.disabled=true;document.body.classList.add('time-travel');
  indoorHost.inert=true;
  try{
   await interior.travelYear(year,instant||matchMedia('(prefers-reduced-motion: reduce)').matches);
  }finally{
   indoorHost.inert=false;epoch.disabled=false;
   epoch.setAttribute('aria-pressed',String(interior.year()===2126));
   epoch.textContent=interior.year()===2126?'◉ 2026 · T':'◉ 2126 · T';
   document.body.classList.remove('time-travel');
  }
 }
 epoch.onclick=()=>changeYear(interior.year()===2126?2026:2126);
 window.addEventListener('keydown',e=>{
  if(!interior||area!=='datacenter'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable=true]')||document.querySelector('dialog[open]'))return;
  if(e.code==='KeyT'){e.preventDefault();epoch.click();}
  if(e.code==='Escape'&&epoch.disabled){e.preventDefault();e.stopImmediatePropagation();interior.finishEpoch();}
 },{capture:true,signal:postureInput.signal});
 function portal(x,z){return area==='museum'?z>10.85&&Math.abs(x+39)<1.45:z>9.35&&Math.abs(x)<1.45;}
 function announce(){
  host.dataset.area=area;tools.hidden=area!=='datacenter';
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
   if(next==='museum')await interior.ensureMuseum();
   switchRoom(next);
   await interior.visitZone(zone||(area==='museum'?'welcome':'datacenter'),walking);
   opts.onMuseumZone?.(area==='museum'?(zone||'welcome'):'datacenter');
   announce();
   return true;
  }finally{busy=false;}
 }
 interior=await createInterior(indoorHost,{...opts,indoorOnly:true,eyeHeight:1.5,stopAtPortal:portal,
  onPosition(x,z,yaw){
   opts.onPosition?.(x,z,yaw);walkTools?.position(x,z,yaw);
   if(!busy&&portal(x,z))travel(area==='museum'?'datacenter':'museum',true);
  },
  onWalk(value){if(!value)setSit(false);sitButton.hidden=!value;opts.onWalk?.(value);walkTools?.refresh();}
 });
 const ensureHall=()=>{if(area!=='datacenter')switchRoom('datacenter');};
 const api=new Proxy({
  currentArea:()=>area,mapView:()=>roomMap(area,interior.mapObstacles?.()),
  visitCampus:(id,walking=false)=>travel(id==='museum'?'museum':'datacenter',walking),
  visitZone:(id,walking=true)=>travel(id==='datacenter'?'datacenter':'museum',walking,id),
  async focusExhibit(id){if(area!=='museum')await travel('museum',true);return interior.focusExhibit(id);},
  async tour(){await travel('museum',true);return interior.tour();},
  startDrone(){ensureHall();return interior.startDrone();},
  select(...args){ensureHall();return interior.select(...args);},
  view(...args){ensureHall();return interior.view(...args);},
  layout(...args){ensureHall();return interior.layout(...args);},
  placement(v){if(v)ensureHall();return interior.placement(v);},
  sit:setSit,perspective:setPerspective,
  teleport(x,z){setSit(false);const p=interior.teleport(x,z);if(p){walkTools?.refresh();interior.focusWalkInput();}return p;},
  jump(){if(sitting)setSit(false);return interior.jump();},
  touch(f,s){if((f||s)&&sitting)setSit(false);interior.touch(f,s);},
  visualStats:()=>({perspective,sitting,interior:interior.visualStats()}),
  snapshot:()=>({area,year:interior.year(),perspective,sitting,interior:interior.snapshot()}),
  async restore(v){
   if(!v)return;
   const next=v.area==='museum'?'museum':'datacenter';
   if(next!==area)switchRoom(next);
   setPerspective(v.perspective||'first');
   await interior.restore(v.interior||v);if(v.year&&v.year!==interior.year())await changeYear(v.year,true);
   setSit(v.sitting&&interior.isWalking());announce();
  },
  dispose(){tools.remove();postureInput.abort();walkTools?.dispose();interior.dispose();indoorHost.remove();cameraModes.remove();sitButton.remove();}
 },{get(target,key){return key in target?target[key]:interior[key];}});
 walkTools=createWalkTools({host,getScene:()=>api});
 interior.setActive(true);setPerspective('first');announce();
 if(new URLSearchParams(location.search).get('year')==='2126')await changeYear(2126,true);
 return api;
}
