import {stationDoor,atStationDoor} from './station-exit.js';
// First-person CPU renderer. One world unit is one metre. Vertical walls stay
// vertical so a front view can move between rack units without keystone skew.
import {devices,room} from './data.js';
import {drawElevation} from './rack-sheet.js';
import {interfaces,links} from './patch-plan.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const U=.04445,half=.4,depth=.65;
const height=r=>.32+(r.units||42)*U;
const local=(r,x,z)=>[r.x+x*Math.cos(r.rotation)+z*Math.sin(r.rotation),r.z-x*Math.sin(r.rotation)+z*Math.cos(r.rotation)];
const at=(r,x,z)=>[(x-r.x)*Math.cos(r.rotation)-(z-r.z)*Math.sin(r.rotation),(x-r.x)*Math.sin(r.rotation)+(z-r.z)*Math.cos(r.rotation)];
const makeCanvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function gradient(g,x,y,w,h,colors){
 const fill=g.createLinearGradient(x,y,x+w,y+h);
 colors.forEach((color,i)=>fill.addColorStop(i/(colors.length-1),color));
 return fill;
}
function surface(w,h,paint){
 const canvas=makeCanvas(w,h),g=canvas.getContext('2d');
 paint(g,w,h,(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)});
 return canvas;
}
function panel(kind){
 return surface(320,640,(g,w,h,rect)=>{
  const wall=kind==='wall';
  rect(0,0,w,h,gradient(g,0,0,0,h,wall?['#65849b','#cddfe7','#aac2ce','#8ca8b8']:['#344756','#182631','#263949','#101b27']));
  for(const x of [1,w-6])rect(x,0,5,h,'#071d2a77');
  if(wall){
   rect(0,68,w,7,'#415e71');rect(0,78,w,4,'#b2ffff');
   rect(0,h-38,w,38,'#324d60');rect(0,h-33,w,3,'#74d3e1');
   rect(8,0,3,h,'#ffffff6b');
  }else{
   rect(12,14,w-24,h-27,'#0c19254d');rect(14,17,w-28,h-33,'#213340');
   rect(14,18,2,h-34,'#536975');rect(17,19,w-34,2,'#71909e');
   const back=kind==='back';
   for(let y=34;y<(back?h-26:88);y+=6)for(let x=30;x<w-30;x+=6)rect(x,y,4,4,'#0c1821');
   rect(w/2-20,10,40,4,'#80d7ed');
   rect(34,h/2-16,7,44,'#111a22');rect(36,h/2-13,2,36,'#97acb9');
   rect(0,h-14,w,14,'#0e1721');rect(6,h-15,w-12,2,'#536c78');
  }
 });
}
function front(r,index,active){
 const units=r.units||42,h=Math.round(height(r)*600);
 return surface(480,h,(g,w,h,rect)=>{
  const steel=gradient(g,0,0,w,0,['#0d1b28','#374b5b','#192938','#192733','#384b59','#101f2d']);
  rect(0,0,w,h,steel);
  rect(12,10,w-24,h-46,'#0a1520');rect(16,15,w-32,52,'#243949');
  rect(17,15,6,52,active?'#42edda':'#70899b');
  rect(28,22,76,38,active?'#42e5d4':'#d8e8ee');
  g.font='bold 24px Arial';g.fillStyle='#132733';g.textAlign='center';g.fillText(String(index+1).padStart(2,'0'),66,50);
  g.font='bold 23px Tahoma, sans-serif';g.textAlign='left';g.fillStyle='#f1fbff';g.fillText(r.name||r.id,120,50,281);
  for(let k=0;k<3;k++)rect(414+k*12,32,6,14,k===0?'#65ecb7':'#4f7083');
  rect(74,77,332,h-190,'#101f2b');
  for(const x of [26,416]){
   rect(x,72,38,h-176,gradient(g,x,0,38,0,['#1c2d3a','#344958','#152331']));
   for(let y=96;y<h-112;y+=32)rect(x+6,y,26,4,'#102132');
  }
  for(let u=0;u<units;u++)rect(82,78+u*U*600,316,U*600-1,u%2?'#192938':'#1d2f3c');
  rect(19,h-96,442,53,'#192632');
  for(let x=40;x<446;x+=9)rect(x,h-86,5,31,'#0b1721');
  for(const x of [3,w-9])rect(x,3,5,h-25,active?'#68cbd3':'#537182');
  rect(0,h-18,w,18,'#0f1b26');
 });
}
async function populate(face,r,leads){
 const rows=r.items.map(item=>({item,model:devices.find(m=>m.id===item.model)}));
 const texture=makeCanvas(1,1);
 const units=r.units||42;
 await drawElevation(texture,rows,units);
 const ctx=face.getContext('2d'),span=units*U*600;
 ctx.drawImage(texture,22,10,texture.width-22,texture.height-20,45,78,350,span);
 // Generic compute and storage units have no catalog photograph.
 // Give them a vented face without inventing service ports.
 for(const {item,model} of rows){
  if(model||!['gpu','storage','server','fabric'].includes(item.kind))continue;
  const y=78+(units-item.u-item.size+1)*U*600,h=item.size*U*600-2;
  ctx.fillStyle=gradient(ctx,0,y,0,h,['#758e9f','#324958','#20313c']);ctx.fillRect(114,y,270,h);
  ctx.fillStyle='#0a1721';ctx.fillRect(126,y+4,246,h-8);
  for(let b=0;b<Math.ceil(h/42);b++){
   const step=(h-10)/Math.ceil(h/42);
   for(let i=0;i<6;i++){
    const x=129+i*40,t=y+6+b*step;
    ctx.fillStyle='#334956';ctx.fillRect(x,t,38,step-3);
    ctx.fillStyle='#0b1b27';
    for(let a=0;a<7;a++)ctx.fillRect(x+4+4*a,t+3,2,step-9);
    ctx.fillStyle=(i+b)%3?'#67d8cb':'#91ddff';ctx.fillRect(x+33,t+3,2,5);
   }
  }
  if(h>40){
   ctx.fillStyle='#1b2c36';ctx.fillRect(207,y+h/2-10,84,20);
   ctx.fillStyle='#e4f7ff';ctx.textAlign='center';ctx.font='bold 12px Arial';
   ctx.fillText(item.name||item.kind,249,y+h/2+4,77);
  }
 }
 const items=new Map(rows.map(o=>[o.item.id,o]));
 let lane=0;
 for(const l of leads){
  const side=l.path==='right'?422:58;
  const rail=side+(side===58?-1:1)*((lane++%6)*3);
  const ends=[];
  for(const end of [l.a,l.b]){
   const unit=items.get(end.device);
   if(!unit)continue;
   const {model,item}=unit,ports=interfaces(model,item),n=ports.findIndex(p=>p.id===end.port);
   if(n<0)continue;
   const p=ports[n].position;
   const x=114+270*(p?.x??(n+.5)/ports.length);
   const y=78+(units-item.u-item.size+1+item.size*(p?.y??.5))*U*600;
   ends.push([x,y]);
  }
  if(!ends.length)continue;
  const [[x,y],[bx,by]=[rail,75]]=ends;
  ctx.lineJoin='round';ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+6);ctx.lineTo(rail,y+6);ctx.lineTo(rail,by+6);
  if(ends.length===2){ctx.lineTo(bx,by+6);ctx.lineTo(bx,by)}
  ctx.lineWidth=6;ctx.strokeStyle='#101c27aa';ctx.stroke();
  ctx.lineWidth=3.5;ctx.strokeStyle=l.color||'#4fa6ea';ctx.stroke();
 }
}
export function createRoom(canvas,{racks,selected,select,detail,editor,onStation}){
 const ctx=canvas.getContext('2d',{alpha:false});
 if(!ctx)throw Error('Canvas unavailable');
 const wall=panel('wall'),side=panel('side'),back=panel('back');
 const door=onStation&&surface(520,560,(g,w,h,rect)=>{
  rect(0,0,w,h,'#142936');
  rect(12,12,w-24,80,'#f9b44a');
  g.font='bold 40px sans-serif';g.textAlign='center';g.fillStyle='#142936';
  g.fillText('↑  สถานีหมอชิต',w/2,67);
  for(const x of [14,266]){
   rect(x,104,240,456,'#5b7788');
   rect(x+12,118,216,262,'#233946');
   rect(x+12,396,216,12,'#9ce7e1');
  }
  g.font='bold 26px sans-serif';g.fillStyle='#fff';
  g.fillText('กด W เดินผ่านประตู',w/2,256);
 });
 const cam={x:0,z:0,y:1.32,yaw:0,tilt:0,zoom:1};
 let mode='aisle',state='',faces=[],hit=[],frame=0,last=0,disposed=false;
 const keys=new Set(),pointers=new Map(),signal=new AbortController();
 const on=(node,type,callback,opts)=>node.addEventListener(type,callback,{...opts,signal:signal.signal});
 const limit = (x,z)=>Math.abs(x)<room.width/2-.28&&Math.abs(z)<room.depth/2-.28&&!racks.some(r=>{
  const [u,v]=at(r,x,z);return Math.abs(u)<half+.16&&Math.abs(v)<depth+.16;
 });
 function viewStationDoor(){
  stop();
  mode='aisle';
  Object.assign(cam,{x:stationDoor.x,z:stationDoor.z-3,y:1.4,zoom:1,tilt:0,yaw:Math.PI});
  canvas.focus({preventScroll:true});invalidate();
 }
 function place(frontView=false){
  const r=racks[selected()];
  Object.assign(cam,{y:1.26,zoom:1,tilt:0,x:0,z:0,yaw:0});
  mode=frontView?'front':'aisle';
  if(r){
   const offset=frontView?0:(canvas.clientWidth<600?1.1:1.95)*(r.x*Math.cos(r.rotation)>0?1:-1);
   let [x,z]=local(r,offset,1.8);
   if(!limit(x,z))[x,z]=local(r,0,1.65);
   const [u,v]=at(r,x,z);
   const yaw=-r.rotation-Math.atan2(u,v-depth+.16);
   Object.assign(cam,{x,z,yaw,y:frontView?height(r)/2:1.26,tilt:frontView?0:-.065});
  }
  invalidate();
 }
 function update(){
  const next=JSON.stringify(racks.map(r=>[r.id,r.name,r.units,r.x,r.z,r.rotation]));
  const moved=state!==next;state=next;
  const leads=links(racks);
  faces=racks.map((r,i)=>{
   const img=front(r,i,i===selected());
   if(r.items.length)populate(img,r,leads).then(invalidate).catch(e=>console.warn('Rack texture',e.message));
   return img;
  });
  if(moved)place();else invalidate();
 }
 function draw(){
  const w=canvas.width,h=canvas.height;
  if(!w||!h)return;
  const scale=Math.min(h*(mode==='front'?0.34:0.6),w*.96),f=scale*cam.zoom;
  const horizon=h*.5+cam.tilt*f,c=Math.cos(cam.yaw),s=Math.sin(cam.yaw);
  const project=([x,z])=>[(x-cam.x)*c+(z-cam.z)*s,(x-cam.x)*s-(z-cam.z)*c];
  function edge(a,b){
   const [x,d]=project(a),[y,e]=project(b);
   if(d<.075&&e<.075)return;
   const t=d<.075?(.075-d)/(e-d):0,u=e<.075?(.075-d)/(e-d):1;
   const p=v=>{const m=f/(d+(e-d)*v);return {x:w/2+(x+(y-x)*v)*m,k:m,t:v}};
   const A=p(t),B=p(u);
   if(Math.max(A.x,B.x)<0||Math.min(A.x,B.x)>w)return;
   return A.x<B.x?[A,B]:[B,A];
  }
  function line(a,b,y,color,width=1){
   const pair=edge(a,b);if(!pair)return;
   const [A,B]=pair;
   ctx.beginPath();ctx.moveTo(A.x,horizon+(cam.y-y)*A.k);ctx.lineTo(B.x,horizon+(cam.y-y)*B.k);
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  function slab(x,z,dx,dz,y,color){
   const points=[[x,z],[x+dx,z],[x+dx,z+dz],[x,z+dz]].map(project);
   ctx.beginPath();
   for(let i=0;i<4;i++){
    const [a,b]=points[i],[m,n]=points[(i+1)%4];
    if(b>=.075)ctx.lineTo(w/2+f*a/b,horizon+f*(cam.y-y)/b);
    if((b>=.075)!==(n>=.075))ctx.lineTo(w/2+f*(a+(m-a)*(.075-b)/(n-b))/.075,horizon+f*(cam.y-y)/.075);
   }
   ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
  // Clip in eye space, then interpolate reciprocal depth in screen space.
  // Horizontal strips are unnecessary because all elevations are vertical.
  function plane(a,b,top,img,index,base=0){
   const pair=edge(a,b);if(!pair)return;
   const [A,B]=pair,span=B.x-A.x;
   if(span<.4)return;
   const left=Math.max(0,Math.floor(A.x)),right=Math.min(w,Math.ceil(B.x));
   if(right<=left)return;
   const step=Math.abs(A.k-B.k)<.01?right-left:clamp(Math.floor(span*.45/Math.abs(A.k-B.k)),1,4);
   const k=x=>A.k+(B.k-A.k)*(x-A.x)/span;
   const tx=x=>img.width*clamp((A.t*A.k+(B.t*B.k-A.t*A.k)*(x-A.x)/span)/k(x),0,1);
   for(let x=left;x<right;x+=step){
    const end=Math.min(right,x+step),q=k((x+end)/2),u=tx(x),v=tx(end);
    if(q<=0||!Number.isFinite(u+v))continue;
    ctx.drawImage(img,Math.min(u,v),0,Math.max(.02,Math.abs(v-u)),img.height,x,horizon+(cam.y-top)*q,end-x,(top-base)*q);
   }
   if(index!=null)hit.push({left,right,k,index,top,horizon});
  }
  hit=[];
  const floor=gradient(ctx,0,horizon,0,horizon+h*.65,['#819baa','#bcd0d9','#819da9']);
  ctx.fillStyle=floor;ctx.fillRect(0,0,w,h);
  ctx.fillStyle=gradient(ctx,0,horizon,0,horizon-h*.66,['#b5c8d0','#617989','#334c5e']);ctx.fillRect(0,0,w,horizon);
  for(let n=-10;n<=10;n++){
   const x=n*.9;
   line([x,-10],[x,10],0,'#3e5a6955');line([-9,n],[9,n],0,'#3e5a6955');
   line([x,-10],[x,10],4.2,'#203e53',2);line([-9,n],[9,n],4.2,'#203e53',2);
  }
  for(const z of [-8.6,-4.2,0,4.2,8.6]){
   for(const offset of [-.77,.77]){
    slab(-8,z+offset,16,.028,.004,'#198792');
    slab(-8,z+offset+.035,16,.012,.005,'#e9ffff');
   }
   for(let n=-4;n<4;n++){
    const x=n*2;
    slab(x,z-.23,1.87,.46,4.17,'#304959');
    slab(x+.045,z-.188,1.78,.375,4.15,'#b4efff');
    slab(x+.08,z-.155,1.71,.31,4.14,'#fff');
   }
  }
  for(let n=-9;n<9;n+=2)for(const z of [-10,10])plane([n,z],[n+2,z],4.2,wall);
  for(let n=-10;n<10;n+=2)for(const x of [-9,9])plane([x,n],[x,n+2],4.2,wall);
  if(door){
   const {x,z,width}=stationDoor;
   plane([x+width/2,z],[x-width/2,z],2.8,door);
  }
  for(const z of new Set(racks.map(r=>r.z))){
   for(const offset of [-.26,.26]){
    line([-7.5,z+offset],[7.5,z+offset],3.15,'#1d394a',5);
    line([-7.5,z+offset],[7.5,z+offset],3.22,'#678999',3);
    line([-7.5,z+offset],[7.5,z+offset],3.29,'#2fa3b1',2);
   }
   for(let i=-15;i<=15;i++)line([i*.5,z-.26],[i*.5,z+.26],3.15,'#183443',2);
  }
  const order=racks.map((r,i)=>({r,i,d:Math.hypot(r.x-cam.x,r.z-cam.z)})).sort((a,b)=>b.d-a.d);
  for(const {r} of order){
   for(const m of [.32,.18,.08,0])slab(r.x-half-m,r.z-depth-m,.8+2*m,1.3+2*m,.004,'#0a233539');
  }
  for(const {r,i} of order){
   const [u,v]=at(r,cam.x,cam.z),pt=(x,z)=>local(r,x,z),top=height(r);
   if(Math.abs(u)>half){
    const x=Math.sign(u)*half;
    plane(pt(x,depth),pt(x,-depth),top,side,i);
   }
   if(v>depth)plane(pt(-half,depth),pt(half,depth),top,faces[i],i);
   if(v< -depth)plane(pt(half,-depth),pt(-half,-depth),top,back,i);
  }
 }
 function tick(time){
  frame=0;
  if(disposed||!canvas.isConnected||!canvas.clientWidth)return;
  if(document.querySelector('dialog[open]'))keys.clear();
  if(keys.size){
   const dt=Math.min(.05,(time-last)/1000);
   const axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b));
   const walk=axis('w','s')+axis('ArrowUp','ArrowDown'),strafe=axis('d','a');
   cam.yaw+=axis('ArrowRight','ArrowLeft')*dt*1.6;
   const x=cam.x+(Math.cos(cam.yaw)*strafe+Math.sin(cam.yaw)*walk)*dt*2;
   const z=cam.z+(Math.sin(cam.yaw)*strafe-Math.cos(cam.yaw)*walk)*dt*2;
   if(limit(x,cam.z))cam.x=x;
   if(limit(cam.x,z))cam.z=z;
   if(onStation&&atStationDoor(cam.x,cam.z)){
    stop();onStation();return;
   }
   mode='aisle';
   invalidate();
  }
  last=time;draw();
 }
 function invalidate(){if(!disposed&&!frame)frame=requestAnimationFrame(tick)}
 function resize(){
  if(!canvas.clientWidth)return;
  const ratio=Math.min(1.5,devicePixelRatio,Math.sqrt(1900000/(canvas.clientWidth*canvas.clientHeight||1)));
  canvas.width=Math.round(canvas.clientWidth*ratio);canvas.height=Math.round(canvas.clientHeight*ratio);invalidate();
 }
 function zoom(factor){cam.zoom=clamp(cam.zoom*factor,.48,4);invalidate()}
 function pick(e,drop=false){
  const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*canvas.width/b.width,y=(e.clientY-b.top)*canvas.height/b.height;
  for(let j=hit.length-1;j>=0;j--){
   const p=hit[j];
   if(x<p.left||x>p.right)continue;
   const h=cam.y+(p.horizon-y)/p.k(x);
   if(h<0||h>p.top)continue;
   if(editor.isPlacing()){
    const u=Math.floor((h-.19)/U)+1;
    if(u>0&&u<=(racks[p.index].units||42))editor.landing({rack:p.index,u});
    return;
   }
   if(drop)return;
   if(mode==='front'&&selected()===p.index){detail();return}
   select(p.index,false);place(true);return;
  }
 }
 on(canvas,'dragover',e=>{if(editor.isPlacing())e.preventDefault()});
 on(canvas,'drop',e=>{if(editor.isPlacing()){e.preventDefault();pick(e,true)}});
 const dist=()=>{const [a,b]=pointers.values();return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
 on(canvas,'pointerdown',e=>{
  canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,travel:0});
  if(pointers.size>1)for(const p of pointers.values())p.travel=100;
 });
 on(canvas,'pointermove',e=>{
  const p=pointers.get(e.pointerId);if(!p)return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y,length=pointers.size===2?dist():0;
  p.travel+=Math.abs(dx)+Math.abs(dy);p.x=e.clientX;p.y=e.clientY;
  if(length)return zoom(dist()/length);
  if(p.travel<5)return;
  if(mode==='front')cam.y=clamp(cam.y+dy*.004/cam.zoom,.22,Math.max(1.3,height(racks[selected()])-.12));
  else{
   cam.yaw-=dx*.0038/cam.zoom;
   cam.tilt=clamp(cam.tilt+dy*.002/cam.zoom,-.82,.82);
  }
  invalidate();
 });
 on(canvas,'pointerup',e=>{const p=pointers.get(e.pointerId);pointers.delete(e.pointerId);if(p&&p.travel<5)pick(e)});
 on(canvas,'lostpointercapture',e=>pointers.delete(e.pointerId));
 on(canvas,'wheel',e=>{
  e.preventDefault();e.stopPropagation();
  const pixels=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?canvas.clientHeight:1);
  if(mode==='front'&&!e.ctrlKey){
   cam.y=clamp(cam.y-clamp(pixels/50,-8,8)*U,.2,Math.max(1.3,height(racks[selected()])-.12));invalidate();
  }else zoom(Math.exp(-pixels*.0016));
 },{passive:false});
 on(canvas,'keydown',e=>{
  if(e.metaKey||e.altKey||e.ctrlKey)return;
  if(e.key==='Escape')return place();
  const key=e.key.length===1?e.key.toLowerCase():e.key;
  if(['w','s','a','d','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(key)){
   e.preventDefault();keys.add(key);invalidate();
  }
 });
 on(canvas,'keyup',e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));
 const stop=()=>{keys.clear();pointers.clear()};
 on(canvas,'blur',stop);on(window,'blur',stop);
 for(const button of canvas.parentNode.querySelectorAll('[data-move]')){
  on(button,'pointerdown',e=>{button.setPointerCapture(e.pointerId);keys.add(button.dataset.move);invalidate()});
  on(button,'lostpointercapture',()=>keys.delete(button.dataset.move));
 }
 const observer=new ResizeObserver(resize);observer.observe(canvas);
 resize();
 return {update,place,viewStationDoor,zoom,stop,dispose(){disposed=true;observer.disconnect();signal.abort();cancelAnimationFrame(frame)}};
}
