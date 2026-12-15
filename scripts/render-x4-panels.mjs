import fs from 'node:fs';
import {X4,cards,plateFile} from '../src/datacenter/pe-boards.js';
import {panelLayout} from '../src/datacenter/pe-panels.js';
// Generic bare faceplates for the verified connector groups. No part number,
// license, LED state or vendor markings inferred from a different assembly.
const seen=new Set();
for(const {key} of X4.records){
 const card=cards[key];
 if(!card.layout||seen.has(card.layout))continue;
 seen.add(card.layout);
 const {slot,cages}=panelLayout(X4.model,0,key);
 const w=slot.w*442,h=slot.h*438;
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="1800" height="245" preserveAspectRatio="none">
 <defs>
 <linearGradient id="al" x2="0" y2="1"><stop stop-color="#829099"/><stop offset=".04" stop-color="#fafbfb"/><stop offset=".18" stop-color="#c3c9ce"/><stop offset=".57" stop-color="#eceeef"/><stop offset=".93" stop-color="#b6c0c8"/><stop offset=".97" stop-color="#f3f5f6"/><stop offset="1" stop-color="#767c85"/></linearGradient>
 <pattern id="mesh" width="4" height="3.5" patternUnits="userSpaceOnUse"><path d="M.4 1.7 1.1 .3H2.8L3.6 1.7 2.8 3.1H1.1Z" fill="#1c2427"/></pattern>
 <pattern id="grain" width="37" height="1.1" patternUnits="userSpaceOnUse"><path d="M0 .2h26m-17 .6h28" stroke="white" stroke-width=".22" opacity=".46"/></pattern>
 </defs>
 <rect width="100%" height="100%" fill="url(#al)" stroke="#53616e"/><rect width="100%" height="100%" fill="url(#grain)"/>
 <rect x="3" y="2" width="5" height="49" rx="1" fill="#3c4146"/>
 <text x="-49" y="6.8" transform="rotate(-90)" font-family="Arial" font-size="3.3" fill="white">${card.layout.toUpperCase()}</text>\n`;
 const cols=Math.ceil(cages.length/(cages.length>40?3:2));
 const gap=w*.9/cols-cages[0].w;
 if(gap>9)for(let i=0;i<cols-1;i++){
  svg+=`<rect x="${w*(.05+.9*(i+1)/cols)-gap/2+2}" y="5" width="${gap-4}" height="42" fill="url(#mesh)"/>\n`;
 }
 for(const x of [w*.035,w*.965]){
  svg+=`<circle cx="${x}" cy="${h*.49}" r="4.7" fill="#dadee1" stroke="#707984"/><path d="M${x-2} ${h*.49}h4m-2 -2v4" stroke="#434953"/>\n`;
 }
 for(const [i,c] of cages.entries()){
  const x=c.x*w-c.w/2,y=c.y*h-c.h/2;
  svg+=`<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)})">
  <rect width="${c.w}" height="${c.h}" fill="#080e13" stroke="#58656c" stroke-width=".65"/>
  <rect x="1" y="1" width="${c.w-2}" height="${c.h-2}" stroke="#9aa3aa" stroke-width=".35" fill="#10171a"/>
  <path d="M1 ${c.h-3}h${c.w-2}" stroke="#576976" stroke-width=".9"/>
  <rect x=".5" y="-1.9" width="3" height="1.2" fill="${card.ports[i].connector==='QSFP-DD'?'#067683':'#2d4247'}"/></g>\n`;
 }
 fs.writeFileSync('web/'+plateFile(key),svg+'</svg>\n');
}
console.log('X4 layouts',seen.size);
