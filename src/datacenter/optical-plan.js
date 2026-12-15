import catalog from './optics-catalog.json' with {type:'json'};
import {source25,profiles25,check25,marginText} from './optics-25g.js';
const available=catalog.filter(m=>['SMF','MMF'].includes(m.media)).concat(profiles25).sort((a,b)=>a.speedGbps-b.speedGbps);
const byId=new Map(available.map(m=>[m.id,m]));
// Dual-form support is specific to the adapter, cage and selected rate.
// Nokia IXR-6 Table 2, IXR-R6d Table 3. No global backwards compatibility.
function moduleForm(port,speed){
 if(port.speeds.includes(speed)){
  if(port.picModel==='CR8D0LJXXCCP'&&port.connector==='SFP+'&&speed===1000)return 'SFP';
  if(port.picModel==='CR8D0E5NBCCP'&&port.connector==='QSFP28'&&speed===40000)return 'QSFP+';
  if(port.sku==='IMM48Q2'&&port.connector==='SFP+'&&speed===1000)return 'SFP';
  if(['IMM36','IMM48Q2'].includes(port.sku)&&port.connector==='QSFP28'&&speed===40000)return 'QSFP+';
  if(port.sku==='MDA18S'&&port.connector==='SFP28'&&speed===10000)return 'SFP+';
 }
 return port.connector;
}
export function opticIssue(a,b,lead){
 const o=lead.optics;
 if(o===undefined)return '';
 if(!o||typeof o!=='object'||Array.isArray(o)||Object.keys(o).some(k=>!['a','b','distance','fec','lossAB','lossBA'].includes(k)))return 'รูปแบบข้อมูลโมดูลไม่ถูกต้อง';
 if(!Number.isFinite(o.distance)||o.distance<=0)return 'ระบุระยะรวมสายและระยะเผื่อเป็นเมตร';
 if(!a.speeds.length||!b.speeds.length)return 'ODF เป็นจุดผ่าน โปรดตรวจโมดูลตลอดเส้นทางระหว่างเครื่องปลายทาง';
 const left=byId.get(o.a),right=byId.get(o.b);
 for(const [side,port,m] of [['A',a,left],['B',b,right]]){
  if(!m)return 'เลือก Optical Module ที่ '+side;
  const prefix=side+' · '+m.sku+' · ';
  if(moduleForm(port,lead.speed)!==m.form)return prefix+'ต้องใช้ '+m.form+' · ยังไม่ยืนยันการใช้กับ '+port.connector;
  if(lead.speed!==m.speedGbps*1000)return prefix+'ต้องเลือก '+m.speedGbps+'G';
  if(lead.medium!==(m.media==='SMF'?'os2':'om4'))return prefix+'ต้องใช้ '+m.media;
  if(o.distance>m.reachM)return prefix+'เกินระยะอ้างอิง '+m.reachM+' ม.';
 }
 if(left.strands!==right.strands||left.connector!==right.connector)return 'หัวต่อหรือจำนวนเส้นใยต่างกัน';
 if(left.strands===1){
  if(!/-[01]$/.test(left.id)||right.id!==left.id.slice(0,-1)+(left.id.endsWith('0')?'1':'0'))return 'BiDi ต้องจับคู่ A / B คนละทิศในชุดเดียวกัน';
 }else if(left.id!==right.id)return 'ยังไม่มีข้อมูลยืนยันการจับคู่ต่างรุ่นนี้ในคลัง';
 if(left.speedGbps===25)return check25(left,right,o);
 if(['fec','lossAB','lossBA'].some(k=>Object.hasOwn(o,k)))return 'ข้อมูลการสูญเสียหรือ FEC ไม่ตรงกับโปรไฟล์ที่เลือก';
 return '';
}
export const opticName=id=>{const m=byId.get(id);return m?m.sku+(m.strands===1?(id.endsWith('-0')?' [A]':' [B]'):''):''};
export function opticForm(){
 return '<details data-optical><summary>Optical Module · ตรวจคู่ A / B</summary>'+
 ['a','b'].map(s=>'<label>Module '+s.toUpperCase()+'<select data-optic="'+s+'"><option value="">ไม่ระบุ</option>'+
 available.map(m=>'<option value="'+m.id+'">'+m.speedGbps+'G · '+opticName(m.id)+' · '+m.form+' · '+m.media+' · '+m.reachM+' m</option>').join('')+'</select></label>').join('')+
 '<label>ระยะรวมเผื่อ (ม.)<input type="number" data-distance min="0" step="any"></label>'+
 '<div data-sfp28 hidden><p data-25-spec></p><label>FEC ของพอร์ต A และ B<select data-fec><option value="">ยังไม่ได้ตรวจ</option><option value="rs">RS-FEC ทั้งสองฝั่ง</option></select></label>'+
 '<p>การสูญเสียรวมต่อทิศทาง รวมสาย จุดต่อ และตัวลดทอน (dB) · เว้นว่างได้สำหรับ SR และ LR</p>'+
 ['AB','BA'].map(dir=>'<label>'+dir[0]+' → '+dir[1]+' (dB)<input type="number" min="0" step="0.001" data-loss="'+dir+'"></label>').join('')+
 '<a href="'+source25+'" target="_blank" rel="noopener">Cisco · SFP28 ตาราง 2–4 ↗</a></div><small data-verdict aria-live="polite"></small></details>';
}
export function bindOptics(root,ends,old){
 const box=root.querySelector('[data-optical]'),a=box.querySelector('[data-optic=a]'),b=box.querySelector('[data-optic=b]'),distance=box.querySelector('[data-distance]');
 const extra=box.querySelector('[data-sfp28]'),fec=box.querySelector('[data-fec]');
 const ab=box.querySelector('[data-loss=AB]'),ba=box.querySelector('[data-loss=BA]');
 const is25=()=>[a.value,b.value].some(id=>byId.get(id)?.speedGbps===25);
 if(old){fec.value=old.fec||'';ab.value=old.lossAB??'';ba.value=old.lossBA??'';a.value=old.a;b.value=old.b;distance.value=old.distance;box.open=true}
 box.read=()=>{
  if(!a.value&&!b.value&&!distance.value)return {};
  const optics={a:a.value,b:b.value,distance:distance.valueAsNumber};
  if(is25()){
   optics.fec=fec.value;
   if(ab.value!==''||ba.value!==''||ab.validity.badInput||ba.validity.badInput){
    optics.lossAB=ab.valueAsNumber;optics.lossBA=ba.valueAsNumber;
   }
  }
  return {optics};
 };
 function refresh(){
  extra.hidden=!is25();
  const spec=[byId.get(a.value),byId.get(b.value)].find(m=>m?.speedGbps===25);
  if(spec)extra.querySelector('[data-25-spec]').textContent=spec.nm+' nm · '+(spec.media==='SMF'?'G.652':'OM4')+' · LC คู่ PC/UPC · ไม่รองรับ APC · ตรวจว่าโฮสต์ทั้งสองรองรับ SKU แยกต่างหาก';
  const data=ends();if(!data)return;
  const {left,right,medium,speed}=data,choice=box.read();
  const reason=opticIssue(left,right,{medium,speed,...choice});
  const m=byId.get(a.value);
  const note=box.querySelector('[data-verdict]');
  note.textContent=reason||(spec?marginText(m,byId.get(b.value),choice.optics)+' · ประเมินกำลังแสงเฉลี่ย ไม่รวม dispersion และค่ากันสำรองเพิ่มเติม':m?m.connector+' · '+m.strands+' เส้น · อยู่ในระยะอ้างอิง · ตรวจ host, RTU และ loss budget ก่อนใช้จริง':'ไม่ระบุโมดูล · ตรวจได้เฉพาะพอร์ต สื่อ และความเร็ว');
  note.style.color=reason?'#862907':'';
  note.style.background=reason?'#ffede5':'';
 }
 for(const el of root.querySelectorAll('input,select')){
  if(el.tagName==='INPUT')el.addEventListener('input',()=>{if(box.isConnected)refresh()});
  el.addEventListener('change',()=>{if(box.isConnected)refresh()});
 }
 box.onchange=refresh;
 refresh();
}
