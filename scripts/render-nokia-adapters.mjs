import fs from 'node:fs';
import {nokia} from '../src/datacenter/nokia-layout.js';
import {nokiaCards} from '../src/datacenter/nokia-cards.js';
import {frames,plateFile,cards} from '../src/datacenter/pe-boards.js';
import {panelLayout} from '../src/datacenter/pe-panels.js';
for(const model of Object.keys(nokiaCards))for(const sku of frames[model].options){
 const {slot,cages}=panelLayout(model,0,sku);
 const W=slot.w*nokia[model].width,H=slot.h*nokia[model].height;
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${Math.ceil(W*5)}" height="${Math.ceil(H*5)}">
 <defs><linearGradient id="s" x2=".05" y2="1"><stop stop-color="#eeeeec"/><stop offset=".08" stop-color="#bfc5c9"/><stop offset=".29" stop-color="#e6eaeb"/><stop offset=".92" stop-color="#b3b8bd"/><stop offset="1" stop-color="#7d8790"/></linearGradient>
 <pattern id="vent" width="2.3" height="2.3" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".64" fill="#223039"/></pattern></defs>
 <rect width="100%" height="100%" fill="url(#s)" stroke="#394852"/>
 <g font-family="Arial,sans-serif" font-weight="bold" fill="#192946">
 <text x="3" y="4.2" font-size="3.2">NOKIA</text>
 <text x="50%" y="3.7" font-size="2.8" text-anchor="middle">${sku} · ${cards[sku].label}</text>\n`;
 for(const u of [.035,.965]){
  const x=u*W,y=.49*H;
  svg+=`<circle cx="${x}" cy="${y}" r="3" fill="#ddd" stroke="#687780"/><path d="M${x-2} ${y}h4m-2 -2v4" stroke="#314251"/>\n`;
 }
 if(W>300)svg+=`<rect x="5" y="${H*.65}" width="17" height="${H*.25}" fill="url(#vent)"/><rect x="${W-22}" y="${H*.18}" width="17" height="${H*.2}" fill="url(#vent)"/>`;
 for(const [i,p] of cages.entries()){
  const w=p.w,h=p.h,x=p.x*W-w/2,y=p.y*H-h/2;
  const kind=cards[sku].ports?.[i].connector||cards[sku].connector;
  const accent=kind.startsWith('QSFP')?'#0b7387':kind==='CFP2-DCO'?'#664591':'#314666';
  svg+=`<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)})"><rect width="${w}" height="${h}" fill="#0d171f" stroke="#62696c" stroke-width=".55"/>
  <rect x="1" y="${h*.68}" width="${w-2}" height="1.5" fill="#495967"/>
  <rect x=".2" y="-1.1" width="${w*.52}" height=".95" fill="${accent}"/>
  <circle cx="${w-1}" cy="-.84" r=".58" fill="#5e822d"/></g>\n`;
 }
 fs.writeFileSync('web/'+plateFile(sku),svg+'</g></svg>\n');
}
