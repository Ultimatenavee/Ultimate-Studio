// One quiet line with the keys that work while walking. H hides it, and the
// choice stays. Touch screens have buttons for the same actions instead.
export function createKeyHints(host,signal){
 const line=document.createElement('div');line.className='walk-keys';line.hidden=true;line.setAttribute('aria-label','ปุ่มควบคุมการเดิน');
 line.innerHTML=[['WASD','เดิน'],['Shift','วิ่ง'],['Space','กระโดด'],['Ins','<span data-sit>นั่ง</span>'],['C','ย่อตัว'],['H','ซ่อนแถบนี้']].map(([key,word])=>'<span><kbd>'+key+'</kbd>'+word+'</span>').join('');
 host.append(line);
 let wanted=true,walking=false;try{wanted=localStorage.getItem('uts-walk-keys')!=='0'}catch{}
 const show=()=>{line.hidden=!wanted||!walking};
 window.addEventListener('keydown',e=>{
  if(e.code!=='KeyH'||!walking||e.defaultPrevented||e.repeat||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
  wanted=!wanted;show();try{localStorage.setItem('uts-walk-keys',wanted?'1':'0')}catch{}
 },{signal});
 return {walking(value){walking=!!value;show()},sitting(value){line.querySelector('[data-sit]').textContent=value?'ยืน':'นั่ง'}};
}
