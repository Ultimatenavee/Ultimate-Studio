import fs from 'node:fs';
import {X4,cards,plateFile} from '../src/datacenter/pe-boards.js';
// Shared drawing coordinates with the 3D cage and cable anchor generator.
const plan=X4.snapshot({inventory:'display-pic-v1'});
for(const [i,id] of [...plan.boards.slice(0,3),...Object.keys(X4.flex).filter(k=>!X4.carrier(k)||k==='LPF-03050LCT-0-0'||X4.picSpec(k,0)||X4.picSpec(k,1))].entries()){
 const parts=X4.parts(id).map((t,j)=>{
  const spec=X4.picSpec(id,j);
  return spec?'P1T-CM  '+(t===X4.ten?'36x10GE-SFP+':'5x100GE-QSFP28')+'  '+spec.model:t;
 });
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 112" width="2000" height="224" preserveAspectRatio="none">
 <defs>
  <linearGradient id="steel" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".14" stop-color="#c1c7cb"/><stop offset=".7" stop-color="#edf0f3"/><stop offset="1" stop-color="#959ea9"/></linearGradient>
  <linearGradient id="well" x2="0" y2="1"><stop stop-color="#02080e"/><stop offset=".8" stop-color="#17242a"/><stop offset="1" stop-color="#42505b"/></linearGradient>
  <g id="screw"><circle r="6" fill="url(#steel)" stroke="#36404b" stroke-width="2"/><path d="M-3 0H3 M0 -3V3" stroke="#39444a" stroke-width="2"/></g>
 </defs>
 <rect width="1000" height="112" fill="#343c40"/>
 ${[0,1].map(j=>`<g transform="translate(${j*500} 0)">
  <rect x="2" y="3" rx="4" width="496" height="106" fill="url(#steel)"/>
  <path d="M32 22H468" stroke="#849095"/>
  <text x="35" y="18" fill="#253a44" font-family="Arial,sans-serif" font-size="14" font-weight="bold">${X4.isFlex(id)?'PIC ':i+1+'/'}${j}   ·   ${parts[j]||(X4.isFlex(id)?'BLANK':'NO DATA')}</text>
  ${[17,483].map(x=>[17,95].map(y=>`<use href="#screw" x="${x}" y="${y}"/>`).join('')).join('')}
  ${parts[j]?'<rect x="456" y="9" width="10" height="8" fill="#3f5058"/>':''}
 </g>`).join('')}
 ${cards[id].ports.map(({u,v,connector})=>{
  const q=connector==='QSFP28',w=q?58:30,h=q?31:22;
  return `<g transform="translate(${(u*1000-w/2).toFixed(2)} ${(v*112-h/2).toFixed(2)})"><rect width="${w}" height="${h}" rx="1" fill="url(#well)" stroke="#687785" stroke-width="2"/><path d="M2 1H${w-2} M3 ${h-3}H${w-3}" stroke="#e1e4e3" stroke-width="1.6"/><path d="M4 5H${w-4}" stroke="#ad996d" stroke-dasharray="1 2"/></g>`;
 }).join('\n ')}
</svg>\n`;
 fs.writeFileSync('web/'+plateFile(id),svg.replace(/[ \t]+$/gm,''));
}
