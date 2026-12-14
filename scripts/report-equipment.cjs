const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const base='artifacts/equipment/',out=path.resolve(process.argv[2]||base);
fs.mkdirSync(out,{recursive:true});
const catalog=require('../src/datacenter/devices.json');
const before=JSON.parse(fs.readFileSync(base+'before/models.json')),after=JSON.parse(fs.readFileSync(base+'after/models.json'));
assert.deepEqual(before.map(m=>[m.id,m.dim]),after.map(m=>[m.id,m.dim]));
const file=(run,id)=>'data:image/png;base64,'+fs.readFileSync(base+run+'/'+id+'.png','base64');
const names={0:'Cisco C1121-8PLTEP',6:'Cisco ASR 1001-X',18:'FortiGate 100F',20:'Huawei NE8000 M8',28:'Huawei S6730-H24X6C',33:'Huawei NE40E-X8A'};
const modes={'front':'หน้า 3D','rear':'หลัง 3D','front-close':'ขยายด้านหน้า','rear-close':'ขยายด้านหลัง','front-flat':'หน้าตรง','rear-flat':'หลังตรง'};
const options=[6,0,18,28,20,33];
const pairs=key=>['before','after'].map(run=>file(run,key));
const css=`*{box-sizing:border-box}body{margin:0 auto;background:#0b1723;color:#f4f8fb;padding:24px;max-width:1420px;font:16px/1.5 "Segoe UI",Tahoma,sans-serif}h1{font-size:28px;letter-spacing:-.45px;margin:0}small{color:#98dacf;letter-spacing:.12em;font-weight:600}header,nav{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:space-between}nav{justify-content:start;margin:16px 0}button,select,a{background:#1e3348;color:white;font:inherit;padding:9px 13px;border:1px solid #455e73;border-radius:10px;cursor:pointer}a{text-decoration:none;color:#98f3e0}button[aria-pressed=true]{background:#91efdc;color:#102339}figure{margin:0;position:relative;background:#303c48;min-height:120px;border-radius:10px;overflow:hidden}img{display:block;width:100%;object-fit:contain}figure img{max-height:69vh;min-height:160px}#after{position:absolute;inset:0;clip-path:inset(0 0 0 var(--cut))}i{position:absolute;left:var(--cut);background:white;top:0;height:100%;width:2px;box-shadow:0 0 6px #091620}input{accent-color:#8ae6d5;width:100%;margin:17px 0;cursor:ew-resize}p{color:#b7cadc}strong{color:#98f3e0}
@media(max-width:680px){body{padding:12px;font-size:13px}h1{font-size:22px}button{padding:9px}select{max-width:100%}}`;
const data=Object.fromEntries(options.map(i=>[i,Object.fromEntries(Object.keys(modes).map(k=>[k,pairs(i+'-'+k)]))]));
const html=`<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ultimate Studio • Equipment</title><style>`+css+`</style>
<header><div><small>ULTIMATE TOPOLOGY STUDIO &nbsp; / &nbsp; DATACENTER</small><h1>เทียบรายละเอียดอุปกรณ์ 3D</h1></div>
<select aria-label="รุ่นอุปกรณ์">`+options.map(i=>'<option value="'+i+'">'+names[i]+'</option>').join('')+`</select>
<a href="#" target="_blank" rel="noopener">หมุนดูใน Studio ↗</a></header>
<nav>`+Object.keys(modes).map(k=>'<button data-side="'+k+'">'+modes[k]+'</button>').join('')+`</nav>
<header><b>ก่อนปรับ</b><strong>หลังปรับ</strong></header>
<figure style="--cut:40%"><img id="before" alt="ก่อนปรับ"><img id="after" alt="หลังปรับ"><i></i></figure>
<input type="range" aria-label="ปรับสัดส่วนภาพก่อนและหลัง" value="40"><header><label>เลื่อนเพื่อเทียบรายละเอียดจากกล้องเดียวกัน</label><b></b></header>
<p>ภาพจากโมเดล Three.js ที่ใช้ใน Device Viewer ใช้แสงและตำแหน่งกล้องเดียวกันทั้งคู่ ชิ้นส่วนจำลองตามภาพอ้างอิงของผู้ผลิตและชุดอุปกรณ์ในคลัง ขนาดชิ้นส่วนย่อยเป็นค่าประมาณ</p>
<script>
const pics=`+JSON.stringify(data)+`, ids=`+JSON.stringify(catalog.map(m=>m.id))+`;
const q=s=>document.querySelector(s);let view='rear-close';
function show(){
 const i=+q('select').value;
 q('#before').src=pics[i][view][0];q('#after').src=pics[i][view][1];
 q('a').href='http://127.0.0.1:8080/?room=datacenter&layout=empty&device='+ids[i]+'&face='+view.split('-')[0];
 document.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.side===view));
}
document.querySelectorAll('button').forEach(b=>b.onclick=()=>{view=b.dataset.side;show()});
q('select').onchange=show;q('input').oninput=e=>q('figure').style.setProperty('--cut',e.target.value+'%');show();
</script></html>`;
fs.writeFileSync(out+'/gallery.html',html);
fs.writeFileSync(out+'/models.json',JSON.stringify({before,after},null,2));
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await browser.newPage({viewport:{width:1660,height:400}});
 const decode=async()=>p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
 await p.goto(pathToFileURL(out+'/gallery.html').href);await decode();
 await p.selectOption('select','33');await p.click('[data-side=front]');await decode();
 assert((await p.getAttribute('a','href')).includes('ne40e-x8a&face=front'));
 for(const [title,rows] of Object.entries({
  details:[['0-rear-close','Cisco C1121-8PLTEP','RJ45  /  SFP  /  LTE'],['6-rear-close','Cisco ASR 1001-X','PSU  /  FAN TRAY']],
  network:[['18-front-close','FortiGate 100F','RJ45  /  SFP'],['28-rear-close','Huawei S6730-H24X6C','FAN MODULES'],['20-front','Huawei NE8000 M8','LINE CARDS']],
  chassis:[['33-front','Huawei NE40E-X8A','INTAKE  /  LINE CARDS']],
  power:[['power','Power planning','R01  /  DATACENTER']],
 })){
  await p.setContent(`<meta charset="utf-8"><style>`+css+`body{max-width:none;padding:24px 32px}main{display:grid;gap:12px;grid-template-columns:1fr 1fr}header{grid-column:1/-1}small{font-size:16px}h1{font-size:25px;margin-top:5px}img{border-radius:8px}b{font-size:22px}strong{font-size:22px}</style>
  <main><b>ก่อนปรับ</b><strong>หลังปรับ</strong>`+rows.map(([id,label,feature])=>'<header><h1>'+label+'</h1><small>'+feature+'</small></header>'+pairs(id).map(s=>'<img src="'+s+'">').join('')).join('')+'</main>');
  await decode();await p.screenshot({path:out+'/'+title+'.png',fullPage:true});
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
