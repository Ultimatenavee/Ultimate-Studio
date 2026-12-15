// The same slotMap feeds both Bayface and the 3D equipment model.
// No second compatibility table or guessed transport interfaces.
export function iuMap({slots,profile,fields,esc}){
 const small=profile.slotLayout==='M12';
 const buttons=slots.map(s=>{
  const c=fields.cards.find(c=>c.slot===s.slot);
  const ref=profile.referenceCards.find(r=>r.code===c?.board&&r.code);
  const col=s.box?(s.slot===73||s.slot===100?1:15):s.col+(small?2:1);
  const row=s.box?(s.slot>=100?2:1):s.row+1;
  const desc='IU '+s.slot+' · '+(c?c.board:'ว่าง')+(c?.full?' · ครอบคลุม IU '+(c.slot+12):'');
  return '<button type="button" data-bay="'+s.slot+'" class="'+(c?'filled':'')+'" style="grid-column:'+col+';grid-row:'+row+' / span '+(s.rows||1)+'" aria-label="'+esc(desc)+'" title="'+esc(desc)+'">'+
    '<b>'+s.slot+'</b>'+(ref?'<img alt="" src="'+esc(ref.image)+'">':'')+
    '<span>'+esc(c?.board||'')+'</span></button>';
 }).join('');
 const tiles=profile.referenceCards.filter(r=>r.code).map(r=>
  '<button type="button" data-board="'+r.code+'" aria-pressed="false"><img alt="" src="'+esc(r.image)+'">'+r.code+'</button>').join('');
 return '<div class="iu-tools">'+tiles+'</div>'+
  '<div class="iu-scroll"><div class="iu-layout" style="--cols:'+(small?15:14)+'">'+buttons+'</div></div>'+
  '<div class="iu-info" role="status" aria-live="polite"></div>'+
  '<div class="iu-actions"><button type="button" id="iuCancel">ยกเลิกการเลือก</button><button type="button" id="iuRemove" hidden>ถอดการ์ด</button></div>';
}

export function bindIU({article,profile,fields,commit,rules,relocate}){
 const cells=[...article.querySelectorAll('[data-bay]')];
 const tiles=[...article.querySelectorAll('[data-board]')];
 const status=article.querySelector('.iu-info'),remove=article.querySelector('#iuRemove');
 let board='',from=0;
 const candidate=()=>({...fields,cards:fields.cards.filter(c=>c.slot!==from)});
 function refresh(){
  const remaining=candidate(),available=[];
  const supported=!!board&&profile.referenceCards.some(r=>r.code===board);
  for(const b of tiles){
   b.hidden=!cells.some(cell=>rules.cardPlacement(profile,fields,b.dataset.board,Number(cell.dataset.bay)));
   b.setAttribute('aria-pressed',String(!from&&b.dataset.board===board));
  }
  for(const cell of cells){
   const slot=Number(cell.dataset.bay);
   const placement=supported&&rules.cardPlacement(profile,remaining,board,slot);
   const valid=!!placement&&placement.slot!==from;
   cell.classList.toggle('target',valid);
   cell.setAttribute('aria-pressed',String(slot===from));
   if(valid)available.push(slot);
  }
  remove.hidden=!from;
  status.textContent=!board?'เลือกชนิดการ์ดด้านบนเพื่อดู IU ที่วางได้ หรือเลือกการ์ดในผังเพื่อย้ายหรือถอด':
    (from?'IU '+from+' · ย้าย ':'ติดตั้ง ')+board+' · '+(!supported?'การ์ดนำเข้า ยังไม่มีกฎสำหรับย้าย':
     available.length?'เลือกช่องสีเขียวเพื่อบันทึก · IU '+available.join(', '):'ไม่มีช่องว่างที่รองรับ ตรวจชนิดการ์ด โหมด และพื้นที่เต็มความสูง');
 }
 for(const b of tiles)b.onclick=()=>{board=b.dataset.board;from=0;refresh()};
 for(const cell of cells)cell.onkeydown=e=>{
  if(e.key!=='Delete')return;
  e.preventDefault();e.stopPropagation();
  if(from===Number(cell.dataset.bay)&&!e.repeat&&!e.isComposing&&!e.altKey&&!e.metaKey&&!e.ctrlKey)remove.click();
 };
 for(const cell of cells)cell.onclick=()=>{
  const slot=Number(cell.dataset.bay),current=fields.cards.find(c=>c.slot===slot);
  if(current){cell.focus({preventScroll:true});from=slot;board=current.board;refresh();return;}
  if(!board){status.textContent='IU '+slot+' ว่าง · เลือกการ์ดก่อน';return;}
  if(!cell.classList.contains('target')){
   status.textContent='วาง '+board+' ใน IU '+slot+' ไม่ได้ · ตรวจชนิดช่องและพื้นที่ครึ่งบนกับล่าง';
   return;
  }
  const source=from,code=board;
  commit(device=>relocate(device,source,code,slot));
 };
 remove.onclick=()=>{
  const source=from;
  if(source)commit(device=>{device.cards=fields.cards.filter(c=>c.slot!==source)});
 };
 article.querySelector('#iuCancel').onclick=()=>{board='';from=0;refresh()};
 refresh();
}
