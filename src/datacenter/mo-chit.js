// Isolate the original WebGPU renderer and its own version of Three.js.
// Removing the frame releases the station, audio and GPU device before the
// Datacenter renderer is initialized.
export function openStation(startHall){
 const station=document.createElement('dialog');
 station.setAttribute('aria-label','สถานีหมอชิต');
 station.id='moChit';
 station.style.cssText='position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;border:0;border-radius:0;padding:0;margin:0;background:#141717;color:white';
 station.innerHTML='<iframe title="ชานชาลาสถานีหมอชิต" style="display:block;border:0;width:100%;height:100%"></iframe><button style="position:absolute;right:20px;top:16px;background:#162223da;color:white;border:1px solid #ffffff55;border-radius:7px;padding:8px 16px;cursor:pointer">ไปศูนย์ข้อมูลทันที →</button>';
 const frame=station.querySelector('iframe');
 const title=document.title;
 document.title='สถานีหมอชิต · สายสุขุมวิท';
 document.body.append(station);station.showModal();
 const signal=new AbortController();
 function receive(e){
  if(e.source===frame.contentWindow&&e.origin===location.origin&&e.data==='mo-chit:boarded')leave(true);
 }
 async function leave(boarded){
  if(signal.signal.aborted)return;
  signal.abort();
  station.innerHTML='<div style="display:grid;place-items:center;height:100%" role="status">กำลังเดินทางไปศูนย์ข้อมูล…</div>';
  try{await startHall(boarded)}
  finally{station.close();station.remove();document.title=title}
 }
 window.addEventListener('message',receive,{signal:signal.signal});
 station.querySelector('button').onclick=()=>leave(false);
 station.oncancel=e=>{e.preventDefault();leave(false)};
 frame.src='mo-chit/index.html';
 frame.focus();
}
