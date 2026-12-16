// Report rendered frames, not an independent requestAnimationFrame loop.
// An idle or hidden scene deliberately stops submitting frames.
const preference='uts-show-fps-v1';
const active=new Set();
let enabled=true;
try{enabled=localStorage.getItem(preference)!=='off'}catch{}
export function fpsDisplay(button){
 let rate=null,calls=0,paused=false;
 function paint(){
  button.setAttribute('aria-pressed',String(enabled));
  button.setAttribute('aria-label',enabled?'ซ่อนตัวเลข FPS':'แสดงตัวเลข FPS');
  button.title=(enabled?'คลิกเพื่อซ่อน':'คลิกเพื่อแสดง')+' · '+calls+' draw calls';
  const value=paused?'พักฉาก':rate===null?'… FPS':rate===0?'0 FPS · นิ่ง':rate+' FPS';
  button.textContent=enabled?value:'FPS';
 }
 button.onclick=e=>{
  e.stopPropagation();enabled=!enabled;
  try{localStorage.setItem(preference,enabled?'on':'off')}catch{}
  for(const fn of active)fn();
 };
 active.add(paint);paint();
 return {show(p){rate=p.fps;calls=p.calls;paused=!!p.paused;paint()},
  dispose(){active.delete(paint);button.remove()}};
}
export function viewerFPS(host){
 const button=document.createElement('button');
 button.type='button';button.className='uts-rate viewer-rate';host.append(button);
 const display=fpsDisplay(button);
 let start=0,count=0;
 return {
  tick(t,draw,calls){
   if(!start||t-start>3000){start=t;count=0}
   if(draw)count++;
   if(t-start>=1000){display.show({fps:Math.round(count*1000/(t-start)),calls});count=0;start=t}
  },
  dispose:display.dispose
 };
}
