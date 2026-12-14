// Combine unedited WebGL captures from verify-rack-surfaces, verify-epoch and compare-equipment.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const models=require('../src/datacenter/devices.json'),folder=path.resolve('artifacts/epoch');
const pic=file=>'data:image/'+(file.endsWith('jpg')?'jpeg':'png')+';base64,'+fs.readFileSync(path.resolve(folder,file),'base64');
const captures=(i,face)=>['before','release'].map(run=>pic('../equipment/'+run+'/'+i+'-'+face+'-flat.png'));
const equipment=models.map((model,i)=>({title:model.name,front:captures(i,'front'),rear:captures(i,'rear')}));
const compare=path.join(folder,'comparison.html');
const html=`<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Datacenter · 40 รุ่นและการเดินสาย</title><style>
*{box-sizing:border-box}body{margin:auto;background:#0c1a25;color:#eaf3f9;font:16px/1.6 system-ui;max-width:1560px;padding:18px}
h1,h2{margin:22px 0 8px}small{color:#7fe1dc;letter-spacing:2px}p{color:#bdcfdb}section{padding:16px;background:#122534;border-radius:14px;margin-bottom:22px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}figure{margin:0;min-width:0}figcaption{font-weight:650;padding:0 0 8px}figure:last-child figcaption{color:#84ead7}
img{width:100%;height:auto;display:block;object-fit:contain;border-radius:7px}button,select{padding:10px 14px;background:#273f52;color:#fff;border:1px solid #50697e;border-radius:9px;font:inherit;max-width:100%;margin:5px 4px 12px 0}button[aria-pressed=true]{background:#9ce4da;color:#12304a}
@media(max-width:700px){.pair{grid-template-columns:1fr}body{padding:10px}}
</style><body><small>ULTIMATE TOPOLOGY STUDIO / WEBGL</small><h1>Datacenter · ภาพก่อนและหลัง</h1>
<p>ภาพจากตู้เดียวกัน มุมกล้องเดียวกัน ข้อมูลในภาพเป็นผังทดสอบ</p>
<section class="pair" id="rack">
<figure><figcaption>ก่อนปรับแสงและพื้นผิว</figcaption><img src="${pic('before/0-front.png')}"></figure>
<figure><figcaption>หลังปรับแสงและเพิ่มชิ้นส่วน</figcaption><img src="${pic('release/0-front.png')}"></figure>
</section><h2>อุปกรณ์ 40 รุ่น</h2><p>เลือกดูโมเดลจาก Device Viewer เทียบกับรุ่นก่อนเริ่มพัฒนาอุปกรณ์ รายละเอียดตำแหน่งพอร์ตเป็นการจำลองตามภาพอ้างอิง</p>
<select aria-label="รุ่น"></select><button id="front">ด้านหน้า</button><button id="rear">ด้านหลัง</button>
<section class="pair"><figure><figcaption>ก่อน</figcaption><img id="before"></figure><figure><figcaption>หลัง</figcaption><img id="after"></figure></section>
<h2>เดินสายและติดป้าย</h2><img src="${pic('studio/wired.jpg')}">
<section class="pair"><figure><figcaption>การ์ดควบคุมและพอร์ต</figcaption><img src="${pic('studio/boards.jpg')}"></figure><figure><figcaption>รายการปลายสาย</figcaption><img src="${pic('studio/labels.jpg')}"></figure></section>
<h2>2026 → 2126</h2>
${['start','hole','future'].map(n=>'<section><img src="'+pic('studio/pc-'+n+'.jpg')+'"></section>').join('')}
<script>const devices=${JSON.stringify(equipment).replaceAll('<','\\u003c')};
const sel=document.querySelector('select');
devices.forEach((d,i)=>sel.add(new Option((i+1)+' / '+d.title,i)));
function render(face){const pair=devices[+sel.value][face];document.getElementById('before').src=pair[0];document.getElementById('after').src=pair[1];for(const name of ['front','rear'])document.getElementById(name).setAttribute('aria-pressed',String(face===name))}
sel.onchange=()=>render(document.querySelector('button[aria-pressed=true]').id);
document.querySelectorAll('button').forEach(b=>b.onclick=()=>render(b.id));render('front');</script></body></html>`;
fs.writeFileSync(compare,html);
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true});
 try{
  const p=await b.newPage({viewport:{width:1560,height:1000}});
  await p.goto(pathToFileURL(compare).href);
  await p.locator('#rack').screenshot({path:folder+'/rack-comparison.png'});
  await p.selectOption('select','39');await p.click('#rear');
  if(!await p.evaluate(async()=>{await document.getElementById('after').decode();return !!document.getElementById('after').naturalWidth}))throw Error('Missing comparison');
  console.log('Comparison ready',compare);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
