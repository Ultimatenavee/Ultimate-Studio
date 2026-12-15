import fs from 'node:fs';
import {Mpic,picRows,m14} from '../src/datacenter/m-series.js';
import {slotPosition,socketPosition} from '../src/datacenter/pe-boards.js';
const samples=Object.entries(Mpic.types).map(([key,t])=>[key,t.code,null,true,null,null,t.count,t.gb===100?'QSFP28':'SFP+']);
for(const [sku,bom,page,face,group,label,count,connector] of [...picRows,...samples]){
 if(!face)continue;
 const slot=slotPosition(m14,0);
 let out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 20" width="880" height="100"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#fafafa"/><stop offset=".07" stop-color="#bcbec0"/><stop offset=".22" stop-color="#f1f2f3"/><stop offset=".85" stop-color="#d9dbdd"/><stop offset="1" stop-color="#979b9f"/></linearGradient><pattern id="v" width="3" height="2.7" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#202a34"/></pattern></defs><rect width="176" height="20" fill="url(#s)"/>';
 const rect=(x,y,w,h,fill)=>out+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>';
 if(face==='e1'){
  rect(48,5,93,11,'#4b5058');rect(50,6,89,9,'#141b21');
  for(let j=0;j<32;j++)for(let i=0;i<3;i++)rect(52+j*2.7,7+i*2.6,1,1,'#ecd499');
 }else{
  const n=count||4;
  if(n===2||n===4)rect(24,5,n===2?51:22,10,'url(#v)');
  if(n===2)rect(109,5,18,10,'url(#v)');
  for(let k=0;k<n;k++){
   const x=Number(((socketPosition(m14,0,k,n).x-slot.x)/slot.w*176+88).toFixed(2));
   const w=n===2?19:n===10?12.8:14;
   rect(x-w/2,5.2,w,10.6,'#818b93');rect(x-w/2+.55,6,w-1.1,9,'#081118');
   rect(x-w/2+1,connector==='RJ45'?7.1:12,w-2,1,connector==='RJ45'?'#d1a66a':'#4d626d');
  }
 }
 for(const x of [6,170])out+='<circle cx="'+x+'" cy="10" r="3" fill="#ced1d3" stroke="#657079"/><path d="M'+(x-2)+' 10h4m-2 -2v4" stroke="#2e3b43"/>';
 for(const y of [6,10,14])rect(11,y,1.4,2,y===6?'#34965f':'#758081');
 out+='<text x="16" y="3.6" font-family="Arial" font-size="2.65" fill="#20252a">'+sku+'   '+bom+'</text></svg>\n';
 fs.writeFileSync('web/assets/datacenter/pe/'+sku+'.svg',out);
}
