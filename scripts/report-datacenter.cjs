const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const dir=path.resolve('artifacts/datacenter');
const output=path.resolve(process.argv[2]||dir);
fs.mkdirSync(output,{recursive:true});
const shots={aisle:'ทางเดิน',front:'หน้าตู้',rear:'หลังตู้',overview:'ภาพรวม',entrance:'ทางเข้า',edge:'รางยึด'};
const desktop=['baseline','after','empty'],touch=['mobile-before','mobile-after','mobile-empty'];
const reports={};
for(const set of [desktop,touch])for(const run of set){
 const r=reports[run]=JSON.parse(fs.readFileSync(path.join(dir,run,'report.json')));
 assert.deepEqual(r.errors,[]);
 const base=reports[set[0]];
 for(const [key,ref] of Object.entries(base.shots)){
  for(const k of ['position','rotation','fov','width','height','effectiveRatio','dpr','profile']){
   assert.deepEqual(r.shots[key][k],ref[k],run+' '+key+' '+k);
  }
 }
}
const picture=(run,key)=>'data:image/png;base64,'+fs.readFileSync(path.join(dir,run,key+'.png'),'base64');
const fmt=v=>v.toLocaleString('en-US',{maximumFractionDigits:2});
const rows=[['FPS','fps'],['เวลาเฉลี่ย (ms)','ms'],['P95 (ms)','p95'],['Draw calls','calls'],['Triangles','triangles']];
const table=(list,fn)=>'<table><tr><th>รายการ</th><th>ก่อน</th><th>อุปกรณ์เดิม</th><th>ตู้เปล่า</th></tr>'+list.map(([label,key])=>'<tr><th>'+label+'</th>'+fn(key).map(v=>'<td>'+fmt(v)+'</td>').join('')+'</tr>').join('')+'</table>';
const css=`*{box-sizing:border-box}body{color:#edf6ff;background:#0c1824;font:16px/1.5 "Segoe UI",Tahoma,sans-serif;margin:0 auto;padding:20px;max-width:1280px}
header,nav{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
small,b{color:#86eee1;letter-spacing:.08em}h1{font-size:26px;margin:0}p{color:#b5ccdd}button,select{font:inherit;color:inherit;background:#1c3145;border:1px solid #34536b;border-radius:9px;padding:8px 12px;cursor:pointer}
button[aria-pressed=true]{background:#95eee2;color:#102430}nav{margin:12px 0;justify-content:start}
section{position:relative;--split:44%;overflow:hidden;border-radius:10px}img{width:100%;display:block}#new{position:absolute;inset:0;clip-path:inset(0 0 0 var(--split))}
i{position:absolute;left:var(--split);width:2px;top:0;bottom:0;background:white;box-shadow:0 0 6px #162e41}
input{width:100%;cursor:ew-resize;accent-color:#95eee2;margin:14px 0}
span{position:absolute;background:#102235e6;top:12px;padding:6px 12px;border-radius:5px;left:12px}#caption{right:12px;left:auto;color:#90f4e7}
table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}th,td{padding:8px;text-align:right;border-bottom:1px solid #263c4f}th:first-child{text-align:left}
@media(max-width:600px){body{padding:10px;font-size:13px}th,td{padding:5px}button{padding:7px}span{font-size:11px}}`;
const html=`<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ultimate Studio • Datacenter</title>
<style>`+css+`</style><header><div><small>ULTIMATE TOPOLOGY STUDIO</small><h1>Datacenter</h1></div><select id="mode" aria-label="ผังหลังปรับ"><option value="empty">ตู้เปล่า 24 ตู้</option><option value="after">ใส่อุปกรณ์ชุดเดิม</option></select></header>
<nav>`+Object.entries(shots).map(([k,v])=>'<button data-key="'+k+'">'+v+'</button>').join('')+`</nav>
<section><img id="old" alt="ก่อนปรับ"><img id="new" alt="หลังปรับ"><i></i><span>ก่อนปรับ</span><span id="caption"></span></section>
<input type="range" value="44" aria-label="เลื่อนเทียบภาพ"><header><label>เลื่อนเพื่อเปรียบเทียบมุมเดียวกัน</label><b id="stats"></b></header>
<h2>เดินตามทางเดิม 240 เฟรม</h2>
<p>Edge แบบ headless บน RTX 5070 • Balanced • 1440 × 960 • ภาพ 3D ระหว่างเดิน 1410 × 878 • DPR 1 • สเกลจริง 1×</p>
`+table(rows,k=>desktop.map(run=>reports[run].route[k]))+`
<h2>จำนวนคำสั่งวาดภาพต่อเฟรมในมุมทางเดิน</h2>
<p>จำลองหน้าจอสัมผัสใน Edge บนพีซี • DPR 2 • สเกลจริง 1× • ผลนี้ใช้ตรวจมุมภาพและภาระการวาด ไม่ได้วัด FPS บนอุปกรณ์จริง</p>
`+table([['390 × 844',390],['844 × 390',844],['820 × 1180',820],['1180 × 820',1180]],w=>touch.map(run=>reports[run].shots['aisle-'+w].calls))+`
<p>ใช้คอลัมน์อุปกรณ์เดิมสำหรับเทียบประสิทธิภาพ ส่วนตู้เปล่าแสดงผังเริ่มต้นใหม่ ผลการทดสอบขึ้นอยู่กับเครื่องและภาระระบบ</p>
<script>
const data=`+JSON.stringify(Object.fromEntries(desktop.map(run=>[run,Object.fromEntries(Object.keys(shots).map(k=>[k,[picture(run,k),reports[run].shots[k].calls]]))])))+`;
const q=s=>document.querySelector(s),mode=q('#mode');
let shot='aisle';
function update(){
 q('#old').src=data.baseline[shot][0];q('#new').src=data[mode.value][shot][0];
 q('#stats').textContent='Draw calls   '+data.baseline[shot][1]+' → '+data[mode.value][shot][1];
 q('#caption').textContent=mode.selectedOptions[0].textContent;
 document.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===shot));
}
q('input').oninput=e=>q('section').style.setProperty('--split',e.target.value+'%');
mode.onchange=update;document.querySelectorAll('button').forEach(b=>b.onclick=()=>{shot=b.dataset.key;update()});update();
</script></html>`;
fs.writeFileSync(path.join(output,'gallery.html'),html);
fs.writeFileSync(path.join(output,'measurements.json'),JSON.stringify(reports,null,2));
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
  const p=await browser.newPage({viewport:{width:1600,height:800}});
  await p.goto(pathToFileURL(path.join(output,'gallery.html')).href);
  await p.selectOption('select','after');await p.click('[data-key=front]');
  await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
  assert.equal(await p.textContent('#stats'),'Draw calls   '+reports.baseline.shots.front.calls+' \u2192 '+reports.after.shots.front.calls);
  for(const [name,run,keys] of [['comparison','empty',['aisle','front']],['equipment','after',['front','rear']],['room','after',['overview','entrance']]]){
   const content=`<meta charset=utf-8><style>`+css+`body{max-width:none;padding:22px 28px 28px}main{display:grid;grid-template-columns:1fr 1fr;gap:12px}img{border-radius:8px}h1{font-size:28px}header{margin:0 0 16px}b{letter-spacing:0}h2{margin:0;font-size:24px}small{font-size:17px}article{position:relative}span{font-size:18px}</style>
   <header><small>ULTIMATE TOPOLOGY STUDIO &nbsp; / &nbsp; DATACENTER</small><small>1440 × 960 &nbsp; · &nbsp; BALANCED &nbsp; · &nbsp; 1×</small></header>
   <main><h2>ก่อนปรับ</h2><h2><b>หลังปรับ &nbsp; / &nbsp; `+(run==='empty'?'ตู้เปล่า 24 ตู้':'อุปกรณ์ชุดเดิม')+`</b></h2>`+keys.map(k=>['baseline',run].map(r=>'<article><img src="'+picture(r,k)+'"><span>'+shots[k]+'</span></article>').join('')).join('')+'</main>';
   await p.setContent(content);await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
   await p.screenshot({path:path.join(output,name+'.png'),fullPage:true});
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
