// Generate original faceplate markings, brush finish, gaskets and perforations.
// The 3D mesh uses the same panelLayout for sockets and latch placement.
import fs from 'node:fs';
import {chromium} from 'playwright';
import {frames,cards,plateFile} from '../src/datacenter/pe-boards.js';
import {panelLayout} from '../src/datacenter/pe-panels.js';
const models=JSON.parse(fs.readFileSync('src/datacenter/devices.json'));
const folder='web/assets/datacenter/pe';
fs.mkdirSync(folder,{recursive:true});
const browser=await chromium.launch({headless:true,channel:'msedge'});
try{
 const page=await browser.newPage(),made=new Set();
 for(const [id,f] of Object.entries(frames)){
  for(const sku of [...f.processors,...f.options]){
   const file='web/'+plateFile(sku);
   if(made.has(file))continue;
   made.add(file);
   const spec=panelLayout(id,f.processors.includes(sku)?f.count:0,sku),{width,height}=models.find(m=>m.id===id).physical.dimensionsMm;
   const data=await page.evaluate(({sku,board,spec,W,H})=>{
    const {holes,cages,vents,levers,lamps,tall}=spec;
    const canvas=document.createElement('canvas'),scale=Math.min(8,2048/Math.max(W,H));
    canvas.width=Math.ceil(W*scale);canvas.height=Math.ceil(H*scale);
    const c=canvas.getContext('2d');
    c.scale(canvas.width/W,canvas.height/H);
    function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x-w/2,y-h/2,w,h)}
    function circle(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
    function type(label,x,y,px,w,angle=0,color='#192328'){
     c.save();c.translate(x,y);c.rotate(angle);c.font='600 '+px+'px Arial';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(label,0,0,w);c.restore();
    }
    const metal=c.createLinearGradient(0,0,tall?W:0,tall?0:H);
    for(const [t,color] of [[0,'#677075'],[.022,'#eef1f2'],[.068,'#abb1b3'],[.125,'#ced1d3'],[.54,'#c3c8cb'],[.76,'#d6d9db'],[.94,'#bac0c3'],[.968,'#f6f6f3'],[1,'#444a4e']])metal.addColorStop(t,color);
    rect(W/2,H/2,W,H,metal);
    let seed=896;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<Math.min(24000,W*H*1.8);i++){
     const length=2+rand()*16;
     rect(rand()*W,rand()*H,tall?.074:length,tall?length:.074,rand()<.56?'#ffffff10':'#2b39410a');
    }
    c.strokeStyle='#394449';c.lineWidth=.35;c.strokeRect(.21,.21,W-.42,H-.42);
    for(const [u,v,w,h] of vents){
     c.save();c.beginPath();c.rect(u*W,v*H,w*W,h*H);c.clip();
     for(let j=0;j<h*H/2.36;j++)for(let i=0;i<w*W/2.88;i++){
      const x=u*W+(i+.5+j%2*.5)*2.88,y=v*H+1.25+2.36*j;
      circle(x,y+.23,1.16,'#fafbff');circle(x,y,1.12,'#465056');circle(x,y+.1,.962,'#111617');
     }
     c.restore();
    }
    const part=sku.split('-')[0],name=board.count?({'CR5D00LAXF91':'10x10GE-SFP+','CR5D00E4XM25':'4x25GE-SFP28','CR5D0E5XMF94':'2x50GE-QSFP28','CR8D00EENBC1':'20x100GE-QSFP28','CR5D00LEXF76':'20x10GE-SFP+','CR5D0E2NC75':'2x100GE-CFP'}[part]):board.label.split(' · ')[0];
    if(tall){
     type(name,W*.5,H*.074,2.78,W*.83);type(part,W*.5,H*.913,2.3,W*.84);
     type(board.count?'LPUI-200':'SRUA',W*.5,H*.085,2.05,W*.8);
    }else{
     type(name,(board.count?.065:.034)*W,H*.51,board.count?2.55:3.13,H*.77,-Math.PI/2);
     type(part,W*(H<25?.883:.859),H*(H<25?.798:.842),1.92,W*(H<25?.12:.147));
    }
    for(const [u,v,k] of lamps){
     const x=u*W,y=v*H;
     rect(x,y,1.74,2.29,'#343c42');rect(x,y,1.27,1.72,k?'#717b77':'#96c679');
     type(['STAT','SRV','SYNC','ACT','L/A','ALM'][k],x,y+3.66,1.45,4.67,-Math.PI/2);
    }
    for(const port of cages){
     const {w,h,title,kind,control}=port,x=port.x*W,y=port.y*H;
     rect(x,y,w+1.15,h+1.28,'#60686d');rect(x,y,w+.55,h+.78,'#e5e7e5');
     rect(x,y,w-.2,h-.16,'#121618');rect(x,y,w-2,h-2,'#06090b');
     rect(x,y+h*.28,w*.78,.57,'#64686a');
     const label=kind==='cap'&&!control?'':title;
     if(tall)type(label,x,y-h*.5-2,2.24,w+2);
     else{
      const below=H>25&&y>H*.55;
      type(control?title:'OUT'+title+'   IN'+title,x,y+(below?1:-1)*(h*.5+1.46),1.47,w+1.25);
      if(!control&&H<25)type('▴ '+title+' L/A',x,y+h*.5+1.37,1.25,w*.8);
     }
    }
    for(const [u,v,l] of levers){
     rect(u*W,v*H,tall?5:l*W,tall?l*H:1.7,'#4b5154');
     rect(u*W,v*H-.36,tall?3.9:l*W-.5,tall?l*H-.25:1.4,'#9fa7ab');
    }
    for(const [u,v] of holes){
     circle(u*W,v*H,3.89,'#899295');circle(u*W,v*H,3.38,'#212529');circle(u*W,v*H,2.66,'#d4d6d5');
     rect(u*W,v*H,3.5,.57,'#222e31');rect(u*W,v*H,.57,3.5,'#222e31');
    }
    return canvas.toDataURL('image/webp',.976).split(',')[1];
   },{sku,board:cards[sku],spec,W:width*spec.slot.w,H:height*spec.slot.h});
   fs.writeFileSync(file,Buffer.from(data,'base64'));
   console.log(file,Math.round(data.length*.75/1024)+' KiB');
  }
 }
}finally{await browser.close()}
