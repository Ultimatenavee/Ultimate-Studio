// Isolate WebGPU and release its device before starting or resuming the hall.
export function openStation(startHall){
 const station=document.createElement('dialog');
 station.setAttribute('aria-label','สถานีหมอชิต');
 station.id='moChit';
 station.style.cssText='position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;border:0;border-radius:0;padding:0;margin:0;background:black;color:white';
 station.innerHTML='<iframe title="ชานชาลาสถานีหมอชิต" style="display:block;border:0;width:100%;height:100%"></iframe><button style="position:absolute;right:20px;top:16px;background:#162223da;color:white;border:1px solid #ffffff55;border-radius:7px;padding:8px 16px;cursor:pointer">ไปศูนย์ข้อมูลทันที →</button>';
 const frame=station.querySelector('iframe'),skip=station.querySelector('button');
 const title=document.title;
 document.title='สถานีหมอชิต · สายสุขุมวิท';
 document.body.append(station);station.showModal();
 const signal=new AbortController();
 function receive(e){
  if(e.source!==frame.contentWindow||e.origin!==location.origin)return;
  if(e.data==='mo-chit:departing')skip.hidden=true;
  if(e.data==='mo-chit:boarded')void leave(true);
 }
 async function leave(boarded){
  if(signal.signal.aborted)return;
  signal.abort();
  station.replaceChildren();
  // Stay black through the GPU handoff. Give slow starts a status after a delay.
  const timer=setTimeout(()=>{
   station.innerHTML='<div style="display:grid;place-items:center;height:100%" role="status">กำลังเข้าสู่ศูนย์ข้อมูล ปี 2026…</div>';
  },boarded?1300:0);
  try{await startHall()}
  finally{
   clearTimeout(timer);
   station.replaceChildren();
   if(boarded&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    await station.animate([{opacity:1},{opacity:0}],{duration:1000,easing:'ease-out',fill:'forwards'}).finished;
   }
   station.close();station.remove();document.title=title;
   document.getElementById('viewport')?.focus({preventScroll:true});
  }
 }
 window.addEventListener('message',receive,{signal:signal.signal});
 skip.onclick=()=>leave(false);
 station.oncancel=e=>{e.preventDefault();if(!skip.hidden)void leave(false)};
 const gpuTest=new URLSearchParams(location.search).get('gpuTest');
 frame.src='mo-chit/index.html'+(gpuTest==='low'||gpuTest==='normal'?'?gpuTest='+gpuTest:'');
 frame.focus();
}
