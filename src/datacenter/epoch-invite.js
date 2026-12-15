// The hint belongs to the actual T button. It never starts a transition,
// requests assets, or steals keyboard focus when it appears.
const key='uts-tried-2126-v1';
let shown=false;
export function inviteToFuture(button,signal){
 const remember=()=>{try{localStorage.setItem(key,'1')}catch{}};
 if(shown)return remember;
 try{if(localStorage.getItem(key))return ()=>{}}catch{}
 const tools=button.parentElement,host=tools.parentElement;
 const hint=document.createElement('div');
 hint.id='epochInvite';hint.hidden=true;
 hint.innerHTML=`<span class="epoch-arrow" aria-hidden="true"></span>
  <button type="button" class="epoch-try" id="try2126">
   <span aria-hidden="true" class="epoch-orbit"><i></i></span>
   <span>ลองข้ามไปปี 2126<small><kbd>T</kbd> หรือแตะที่นี่</small></span>
  </button>
  <button id="dismiss2126" type="button" aria-label="ปิดคำแนะนำข้ามยุค">×</button>`;
 tools.append(hint);
 let delay,expiry,finished=false;
 const blockers='#fallback:not([hidden]), dialog[open], #deviceLibrary:not([hidden]), #inspector:not([hidden]), #dcDesigner:not([hidden]), .time-travel';
 function available(){
  return !document.hidden&&!button.disabled&&button.getAttribute('aria-pressed')!=='true'&&
   !document.querySelector(blockers)&&button.getClientRects().length>0;
 }
 function position(){
  if(hint.hidden)return;
  const anchor=button.getBoundingClientRect(),row=tools.getBoundingClientRect(),box=host.getBoundingClientRect();
  const x=anchor.left+anchor.width/2;
  const left=Math.max(box.left+6,Math.min(x-(box.width<530?20:38),box.right-hint.offsetWidth-6));
  hint.style.left=Math.round(left-row.left)+'px';
  hint.style.setProperty('--pointer',Math.round(x-left)+'px');
 }
 function close(save=false){
  if(save)remember();
  finished=true;watch.disconnect();size.disconnect();
  clearTimeout(delay);clearTimeout(expiry);button.classList.remove('epoch-beacon');
  hint.remove();document.removeEventListener('visibilitychange',schedule);
 }
 function schedule(){
  if(finished)return;
  if(!hint.hidden){if(!available())close();return}
  clearTimeout(delay);
  if(!available())return;
  delay=setTimeout(()=>{
   if(!available()||finished)return;
   shown=true;hint.hidden=false;button.classList.add('epoch-beacon');position();
   expiry=setTimeout(()=>{if(!hint.contains(document.activeElement)&&!hint.matches(':hover'))close()},11500);
  },1650);
 }
 const watch=new MutationObserver(schedule),size=new ResizeObserver(()=>{if(hint.hidden)schedule();else position()});
 for(const el of document.querySelectorAll('dialog,#fallback,#deviceLibrary,#inspector,#dcDesigner')){
  watch.observe(el,{attributes:true,attributeFilter:['open','hidden']});
 }
 watch.observe(document.body,{childList:true});
 size.observe(host);size.observe(tools);
 document.addEventListener('visibilitychange',schedule);
 signal.addEventListener('abort',()=>close(),{once:true});
 hint.querySelector('#try2126').onclick=()=>button.click();
 hint.querySelector('#dismiss2126').onclick=()=>{close(true);button.focus({preventScroll:true})};
 hint.addEventListener('pointerdown',e=>e.stopPropagation());
 schedule();
 return ()=>close(true);
}
