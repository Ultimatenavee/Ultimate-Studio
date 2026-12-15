(()=>{
 const $=id=>document.getElementById(id),x=globalThis.UTS_X4;
 $('source').href=x.url(x.part,x.chassis);
 const params=new URLSearchParams(location.search);
 for(const r of x.fabrics)$('fabric').add(new Option(r.name+' · '+r.bom,r.bom));
 for(const v of x.versions)$('release').add(new Option(v,v));
 $('fabric').value=params.get('sfu')||'';
 $('release').value=params.get('version')||'';
 $('filters').onsubmit=e=>e.preventDefault();
 fetch('x4-reference.json').then(r=>r.json()).then(({chassis,boms,records})=>{
  if(chassis!==x.part||boms.join()!==x.fabrics.map(r=>r.bom).join())throw Error();
  function render(){
   const query=$('search').value.toLowerCase().trim(),bom=$('fabric').value,v=$('release').value;
   let n=0,match=0,missing=0;
   const rows=[];
   const source=(part,model,title)=>'<a target="_blank" rel="noopener" href="'+x.url(part,model)+'">'+title+' ↗</a><small>'+part+'</small>';
   for(const b of records){
    if(![b.model,b.part,b.type].some(s=>s.toLowerCase().includes(query)))continue;
    const info=globalThis.UTS_X4_PANELS?.[b.part];
    const state=info?.state||'pending';
    if($('panels').value&&$('panels').value!==state)continue;
    const label=state==='pending'?'รอข้อมูลพอร์ตหรือบอร์ดลูก':info.label;
    const ref=info?.source?'<a href="'+info.source+'" target="_blank" rel="noopener">'+label+' ↗</a>':label;
    const profile=ref+(info?.note?'<small>'+info.note+'</small>':'');
    n++;
    b.sfus.forEach((pair,i)=>{
     const r=x.fabrics[i];
     if(bom&&bom!==r.bom)return;
     const [min,...except]=pair||[];
     const error=!min?'ไม่มีคู่ในตาราง':v&&v<min?'ต่ำกว่าเวอร์ชันเริ่มต้น':except.includes(v)?'เวอร์ชันนี้ถูกยกเว้น':'';
     if(!min)missing++;
     if(!error)match++;
     rows.push('<tr><td>'+source(b.part,b.model,b.model)+'</td><td class="port-status">'+profile+'</td><td>'+b.type+'<small>Slot '+b.slots+'</small></td><td>'+source(r.bom,r.sku,r.name)+'</td><td>'+(min||'—')+'</td><td class="'+(error?'bad':'good')+'">'+(error||(v?'ผ่านเกณฑ์เวอร์ชัน':'มีข้อมูลจับคู่'))+(except.length?'<small>ยกเว้น '+except.join(', ')+'</small>':'')+'</td></tr>');
    });
   }
   $('rows').innerHTML=rows.join('');
   $('total').textContent=n+' BOM · '+match+' คู่ผ่านเกณฑ์ · '+(rows.length-missing-match)+' คู่ไม่ผ่านเวอร์ชัน · '+missing+' คู่ไม่มีข้อมูล';
  }
  $('filters').oninput=render;render();
 }).catch(()=>{$('total').textContent='อ่านข้อมูลไม่ได้ ลองโหลดหน้านี้อีกครั้ง'});
})();
