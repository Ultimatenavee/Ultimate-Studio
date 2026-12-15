// Normalised face locations are drawing coordinates. Each socket is backed
// by one native, unbroken interface. No simultaneous sub-port aliases.
const sr='https://www.nokia.com/asset/f/212738/';
const xma='https://onestore.nokia.com/asset/f/205422/';
const sr7='https://www.nokia.com/v3/assets/blte56b2b063d5f5560/bltacdd4c3659a1feae/6ae9fcf4f4a42c24b1003638/Nokia_7750_SR_s_Service_Router_Data_Sheet_EN.pdf';
const ix6='https://www.nokia.com/asset/i/201561/';
const ixe='https://onestore.nokia.com/asset/i/206825/';
const ixr='https://onestore.nokia.com/asset/i/206658';
const platforms='https://documentation.nokia.com/sr/25-7/7x50-shared/srsim-installation-setup/appendices.html';
const band=(count,connector,...rates)=>({count,connector,speeds:rates.map(r=>1000*r)});
const hundred=()=>band(18,'QSFP28',100);
const systems=[
 ['7750 SR-7s','sr7',16,444.5,711,858,[sr7,xma],'LVDC 13+3U · XCM-s / XMA-s 1.2T · 18×100G IA · Slot 1',[hundred()]],
 ...['1x-92S','1-92S','1-46S','1x-48D','1-48D','1-24D'].map(s=>{
  const half=/46S|24D/.test(s),mixed=s.endsWith('S'),max=['1-92S','1-48D'].includes(s)?400:800;
  const groups=mixed?[band(half?40:80,'SFP-DD',10,25,100,200)]:[];
  groups.push(band(mixed?half?6:12:half?24:48,'QSFP-DD',40,100,400,...(max===800?[800]:[])));
  return ['7750 SR-'+s,mixed?'mixed':'dense',2,482.6,88.1,708.7,[sr],'FP5 · '+(s.includes('x')?'6.0':'2.8')+' Tb/s FD · IA',groups];
 }),
 ['7250 IXR-e','edge',1,438,44.45,254,[ixe,platforms],'24 SFP+ / 8 SFP28 / 2 QSFP28 · AC',
   [band(24,'SFP+',1,10),band(8,'SFP28',1,10,25),band(2,'QSFP28',100)]],
 ['7250 IXR-6','ix6',7,444.5,311.5,812.8,[ix6,platforms],'IMM 36×100GE · Slot 1',[band(36,'QSFP28',40,100)]],
 ['7250 IXR-R6d','r6',4,445,178,264,[ixr,platforms],'MDA m5-100g-qsfp28 · Slot 1',[band(5,'QSFP28',100)]]
];
function shape(type,banks){
 const pins=[],cells=[];
 const cell=(x,y,w,h,kind,label='')=>cells.push({x,y,w,h,kind,label});
 const line=(start,end,y1,y2,count,rows,bank)=>{
  const cols=count/rows,dx=(end-start)/cols,dy=(y2-y1)/rows;
  for(let j=0;j<count;j++)pins.push({x:start+(Math.floor(j/rows)+.5)*dx,y:y1+(j%rows+.5)*dy,w:dx*.92,h:dy*.79,bank});
 };
 if(type==='dense'||type==='mixed'){
  const half=banks[0].count===40||banks[0].count===24;
  cell(.087,.5,.102,.93,'cpu','MGMT');
  cell(.021,.5,.021,.9,'mesh');cell(.978,.5,.021,.9,'mesh');
  const runs=half?[.743]:[.246,.743];
  if(type==='mixed'){
   for(const y of runs){
    line(.15,.477,y-.145,y+.145,20,2,0);line(.625,.952,y-.145,y+.145,20,2,0);
   }
   for(const y of runs)line(.482,.62,y-.15,y+.15,6,2,1);
  }else for(const y of runs)line(.151,.952,y-.159,y+.159,24,2,0);
  for(const y of half?[.555,.943]:[.043,.493,.943])cell(.55,y,.8,y===.493?.118:.063,'mesh');
 }else if(type==='edge'){
  for(const x of [.09,.222])cell(x,.48,.125,.88,'power','AC');
  line(.299,.695,.153,.755,24,2,0);line(.698,.83,.153,.755,8,2,1);
  line(.836,.89,.153,.755,2,2,2);cell(.945,.5,.08,.85,'cpu','MGMT');
 }else if(type==='ix6'){
  for(let i=0;i<4;i++)cell(.5,.109+.151*i,.94,.145,i?'blank':'line',i?'IMM  '+(i+1):'IMM 1  /  36 Q28');
  line(.071,.929,.072,.156,36,2,0);
  for(const x of [.26,.74])cell(x,.714,.46,.134,'cpu','CPM '+(x<.5?'A':'B'));
  for(let i=0;i<6;i++)cell(.111+i*.156,.88,.15,.157,'power','PSU '+(i+1));
 }else if(type==='r6'){
  cell(.078,.5,.113,.95,'mesh');
  for(let i=0;i<2;i++)cell(.562,.119+i*.182,.823,.177,'cpu','CPM '+(i?'B':'A'));
  for(let i=0;i<6;i++)cell(.354+(i%2)*.415,.496+Math.floor(i/2)*.188,.407,.18,i?'blank':'line',i?'MDA '+(i+1):'MDA 1');
  line(.207,.511,.456,.532,5,1,0);
 }else{
  for(let i=0;i<6;i++)cell(.5,.162+.089*i,.961,.086,i?'blank':'line',i?'XCM  '+(i+1):'XMA-s 1');
  line(.084,.916,.149,.183,18,2,0);
  for(const x of [.26,.74])cell(x,.699,.467,.069,'cpu','CPM '+(x<.5?'A':'B'));
  for(const y of [.065,.775])cell(.5,y,.94,.079,'mesh');
  for(let i=0;i<6;i++)cell(.11+i*.156,.906,.15,.155,'dc','LVDC '+(i+1));
 }
 const rear=[],large=type==='sr7'||type==='ix6',n=large?6:type==='r6'?4:type==='edge'?7:5;
 const rows=type==='sr7'?6:type==='ix6'?3:type==='r6'?2:1;
 const power=type==='dense'||type==='mixed';
 const span=power?.68:.94;
 for(let i=0;i<n;i++)rear.push({kind:'fan',x:.03+span*(i+.5)/n,y:.5,w:span/n-.007,h:.928,rows,label:'FAN '+(i+1)});
 if(power)for(let i=0;i<2;i++)rear.push({kind:'power',x:.779+i*.138,y:.5,w:.133,h:.934,label:'PSU '+(i+1)});
 return {pins,cells,rear};
}
export const nokia=Object.fromEntries(systems.map(([name,type,u,width,height,depth,refs,config,banks])=>{
 const id='nokia-'+name.toLowerCase().replaceAll(' ','-'),panel=shape(type,banks);
 let seq=0;
 for(const bank of banks){
  bank.names=Array.from({length:bank.count},()=>{
   const n=++seq;
   return '1/1/'+(type==='edge'&&n<=32?n:'c'+n+'/1');
  });
  bank.label=bank.count+' × '+bank.connector+' · '+bank.speeds.map(v=>v/1000+'G').join('/');
 }
 return [id,{id,name,type,u,width,height,depth,refs,config,banks,...panel}];
}));
