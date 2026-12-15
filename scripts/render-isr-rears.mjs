import fs from 'node:fs';
// Drafted at 600 x 100 in the same rear-facing frame as equipment-profiles.
// Cisco 1900 HIG fig 1-5 and 3900 HIG figs 1-11 to 1-14, SPE 100/150/200/250.
for(const model of ['1941','3925e','3945e','3925','3945']){
 const small=model==='1941',two=model.startsWith('3925'),classic=!small&&!model.endsWith('e');
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 100" preserveAspectRatio="none" width="1100" height="${small?230:330}">
 <defs>
 <linearGradient id="base" x2=".12" y2="1"><stop stop-color="#808990"/><stop offset=".04" stop-color="#c7cdd0"/><stop offset=".58" stop-color="#a3abad"/><stop offset=".92" stop-color="#bac0bf"/><stop offset="1" stop-color="#626a6b"/></linearGradient>
 <linearGradient id="plate" x2=".3" y2="1"><stop stop-color="#f8faf8"/><stop offset=".22" stop-color="#c0c6cf"/><stop offset=".85" stop-color="#b0b5bd"/><stop offset="1" stop-color="#f7f6ea"/></linearGradient>
 <pattern id="perf" width="10" height="5.2" patternUnits="userSpaceOnUse"><rect width="6" height="2.1" y="1" rx=".96" fill="#eef2ed"/><rect width="6" height="2.1" y=".6" rx=".96" fill="#0e151a"/></pattern>
 </defs><g font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle" fill="#171e24">`;
 const rect=(x,y,w,h,fill,stroke='none',r=.5)=>svg+='<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width=".5" rx="'+r+'"/>\n';
 const label=(x,y,s,size=2.5,fill='#151a1d')=>svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'">'+s+'</text>\n';
 const slot=(x,y,w,h)=>rect(x,y,w,h,'url(#plate)','#38434a');
 const jack=(x,y,w,h)=>{rect(x,y,w,h,'#13171d','#d8dbd9');rect(x,y,w-3,h-2,'#010408','#303538')};
 const cf=(x,y,w,h,n)=>{rect(x,y,w+3,h+.7,'#343839');rect(x,y,w,h,'#87857b');label(x,y-.15,'DO NOT REMOVE DURING',2.1,'white');label(x,y+2.25,'NETWORK OPERATION',2.05,'white');label(x+w/2+8,y+1,'CF '+n)};
 const band=(x,y,w,t,c='#f6dd37')=>{rect(x,y,w,3.4,c);label(x,y+.84,t,2.5,c==='#161e22'?'white':'#15171a')};
 rect(300,50,599,99,'url(#base)','#131a1e',small?9:1);
 if(small){
  label(56,29,'C I S C O',6);for(let j=-4;j<=4;j++)rect(56+j*5.4,20,2,[2,4,8,4,2][Math.abs(j)],'#1b252b');
  label(548,22,'Cisco 1941 Series',4.2);
  rect(209,33,152,30,'#17191b');rect(154,33,16,20,'#050607','#4b5255');
  label(154,30,'I',4,'white');label(154,40,'O',4,'white');
  label(190,32,'100–240V~',3,'white');label(190,36,'50–60 Hz',3,'white');jack(245,33,52,23);
  for(const [j,x] of [108,245,382].entries()){
   slot(x,69,135,24);
   for(const s of [-1,1])for(let k=-2;k<=2;k++)rect(x+s*48,69+k*3.85,8,2.44,'#11181a');
   for(let k=-3;k<=3;k++)rect(x+12*k,76,8,2.44,'#11181a');
   if(j!==1){
    label(x,55,'EHWIC '+(j?0:1),3);
    label(x,65,'DO NOT INSTALL INTERFACE',2.6);label(x,68.5,'CARDS WITH POWER APPLIED',2.6);
   }
  }
  cf(108,87,94,9,1);cf(245,87,94,9,0);label(340,88,'ISM/WLAN',3);
  jack(427,87,14,5);band(449,93,66,'USB                CONSOLE','#83cadf');
  band(476,56,28,'AUX','#161e22');band(512,72,28,'GE 0/1');band(558,54,29,'GE 0/0');
  label(543,82,'USB',2.8);
  for(const [x,y] of [[476,65],[476,82],[512,82],[558,63]])jack(x,y,28,15);
  for(const y of [76,86])jack(558,y,26,8);
 }else{
  rect(300,17,597,33,'url(#plate)','#2f3840');
  if(classic){
   rect(236,2,440,3,'url(#perf)');
   for(const [j,x] of [72,181,290,399].entries()){
    slot(x,12,108,16);rect(x,15,87,6,'url(#perf)');label(x,9,'EHWIC '+(3-j),2.55);
   }
   cf(72,26,81,8,1);cf(181,26,81,8,0);
   rect(288,26,80,7,'#eef0e7');label(288,27,two?'C3900-SPE100/K9':'C3900-SPE150/K9',3.8);
   band(407,30,76,'USB                       CONSOLE','#8cd3ea');jack(377,25,12,4);
   rect(437,24,32,5,'url(#perf)');
   band(478,4,23,'AUX','#161e22');band(478,30,25,'CONSOLE','#8cd3ea');
   for(const y of [11.5,23]){
    for(const x of [478,510,536])jack(x,y,21,10.5);
   }
   band(510,4,25,'SFP 2');band(510,30,25,'SFP 1');
   band(536,4,24,'GE 0/2');band(536,30,24,'GE 0/1');
   band(568,4,25,'GE 0/0');jack(568,11.5,21,10.5);
   for(const y of [22,28])jack(568,y,21,5);
   label(586,23,'USB 1',2.45);label(586,29,'USB 0',2.45);
  }else{
  rect(180,2,325,3,'url(#perf)');
  for(const [j,x] of [72,178,284].entries()){
   slot(x,12,105,16);rect(x,15,79,6,'url(#perf)');label(x,9,'EHWIC '+(2-j)+'  ·  SEE MANUAL BEFORE REMOVING',2.05);
  }
  cf(72,26,81,8,1);cf(178,26,81,8,0);
  rect(378,9,64,6,'#eef0e7');label(378,10,two?'C3900-SPE200/K9':'C3900-SPE250/K9',3.4);
  for(let i=0;i<3;i++){rect(267+i*15,27,5,2,'#263936');label(267+i*15,24,'PVDM'+(2-i),2.1)}
  band(403,29,66,'USB                 CONSOLE','#8cd3ea');jack(382,24,12,4);
  band(425,5,23,'AUX','#161e22');
  for(const [x,t,b] of [[458,'SFP 1','SFP 2'],[491,'GE 0/3','GE 0/2'],[526,'GE 0/1','GE 0/0']]){
   band(x,5,24,t);band(x,29,24,b);
  }
  for(const y of [11.6,22.6])for(const x of [425,458,491,526])jack(x,y,21,10.7);
  for(const x of [553,570])jack(x,18,10,13);
  label(562,29,'USB 1    USB 0');
  }
  for(const [j,y] of [50,82].entries())for(const x of [154,434]){
   slot(x,y,274,30.7);rect(x,y,246,27,'url(#perf)');
   const t=two?(x===154?'SM '+(2-j):'FIXED PANEL'):'SM '+((x===154?4:3)-2*j);
   rect(x-85,y-6,77,4,'#c7cace');label(x-85,y-5,t+'  ·  BLANK',2.35);
  }
  rect(584,48,21,19,'#eceeea');label(584,45,'CISCO',3.7);label(584,50,model.toUpperCase(),3);
  rect(584,83,18,8,'#e9e9e2');for(let j=0;j<8;j++)rect(577+j*2,83,j%2?.8:1.4,6,'#474e57');
 }
 fs.writeFileSync('web/assets/vendor-faces-v59/cisco/cisco-'+model+'-rear.svg',svg+'</g></svg>\n');
}
