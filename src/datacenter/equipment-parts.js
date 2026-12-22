import {shelfPlates} from './transport.js';
import {nokia} from './nokia-layout.js';
import {panelLayout} from './pe-panels.js';
import {plateFile,slotPosition,checkBoards} from './pe-boards.js';
import {profiles} from './equipment-profiles.js';
import * as T from 'three';

// Visual assemblies, in millimetres. Coordinates face the observer on each
// side. No pick targets or electrical bindings are inferred from the pictures.
const ink=0x10171d,voidColor=0x040709,steel=0xabb5bb,bright=0xe0e6e8,slate=0x53616c,brass=0xd4a258;
const referenceBays={
 'huawei-ne8000-m8':Array(8).fill('CR5D00LAXF91'),
 'huawei-ne8000-m14':Array(14).fill('CR5D00LAXF91'),
 'huawei-ne8000-x4':Array(4).fill('CR8D00EENBC1')
};
const units=new Set(['huawei-osn9800-m12','huawei-osn9800-m24','cisco-c1121-8pltep','cisco-asr-1001-x','fortinet-fortigate-100f',
 'huawei-ne40e-x8a','huawei-ne8000-m8','huawei-s6730-h24x6c']);
export function hasAssembly(id){return Object.hasOwn(nokia,id)||units.has(id)||Object.hasOwn(profiles,id);}

export function buildHardware(id,dim,full,boards,panelMap,x4,dwdm,catalog=false){
 checkBoards(id,boards,true,x4);
 const sockets=[];
 const root=new T.Group();
 root.name='visual-hardware';
 const W=dim.width*1000,H=dim.height*1000,D=dim.depth*1000;
 const groups=new Map(),matrix=new T.Matrix4(),quaternion=new T.Quaternion();
 const metal=new T.MeshStandardMaterial({metalness:.52,roughness:.37});
 metal.userData.family='device-metal';
 // Subtle edge wear and anisotropic grain stay attached to each folded
 // surface. Screen-space derivatives soften the highlight at long range.
 metal.defines={USE_UV:''};
 metal.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 t=vUv;
   vec2 dist=min(t,1.0-t)/max(fwidth(t),vec2(.00001));
   float edge=min(dist.x,dist.y);
   float grain=fract(sin(dot(floor(t*vec2(300.,1950.)),vec2(12.9898,78.233)))*43758.54);
   float fine=1.-smoothstep(.001,.015,max(fwidth(t.x),fwidth(t.y)));
   diffuseColor.rgb*=.81+.15*t.y+.045*sin(6.283*t.x)+.085*mix(.5,grain,fine);
   diffuseColor.rgb+=vec3(.045,.051,.055)*exp(-abs(t.y-.84)*12.);
   diffuseColor.rgb+=vec3(.14,.155,.16)*(1.-smoothstep(.15,1.1,edge));
  `);
 };
 const polymer=new T.MeshStandardMaterial({metalness:0,roughness:.8,envMapIntensity:.12,toneMapped:false});
 polymer.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight=diffuseColor.rgb*.46+.44*outgoingLight*smoothstep(.0,.16,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
   #include <opaque_fragment>
  `);
 };
 polymer.userData.family='device-polymer';
 const block=new T.BoxGeometry(),round=new T.CylinderGeometry(.5,.5,1,16).rotateX(Math.PI/2);
 const nut=new T.CylinderGeometry(.5,.5,1,6).rotateX(Math.PI/2);
 round.userData.shape='round';nut.userData.shape='nut';
 const materialSet=new Set([metal,polymer]),geometries=new Set([block,round,nut]);
 let side=1,installing=false;
 // Draw the service reference list already used by the planner, including
 // the previously hidden banks. Keep the reference control area untouched.
 const vendorFace=catalog&&!boards&&['huawei-ne8000-m14','huawei-ne8000-x4'].includes(id);
 const plan=boards??(vendorFace?null:referenceBays[id]);
 const slots=plan?.map((_,i)=>slotPosition(id,i));
 const replaced=(x,y)=>slots?.some(s=>Math.abs(x/W-s.x)<=s.w*.505&&Math.abs(y/H-s.y)<=s.h*.518);

 function part(geometry,x,y,z,w,h,d,color,rz=0,material=metal,ry=0,rx=0){
  if(side===1&&!installing&&z>0&&replaced(x,y))return;
  const key=geometry.uuid+material.uuid;
  if(!groups.has(key))groups.set(key,{geometry,material,list:[]});
  quaternion.setFromEuler(new T.Euler(rx,ry,rz,'ZYX'));
  if(side<0)quaternion.premultiply(flip);
  matrix.compose(pos.set((x-W/2)*side,H/2-y,side*(D/2+z)),quaternion,scale.set(w,h,d));
  groups.get(key).list.push([matrix.clone(),color]);
 }
 const flip=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI);
 const pos=new T.Vector3(),scale=new T.Vector3();
 const box=(...args)=>part(block,...args);
 const disk=(x,y,z,w,d,color,m=metal)=>part(round,x,y,z,w,w,d,color,0,m);
 function screw(x,y,z=2,r=4){
  disk(x,y,z,r*1.24,.65,ink);disk(x,y,z+.46,r,.94,steel);
  if(full)for(const a of [.3,1.87])box(x,y,z+.98,r*.62,r*.125,.12,ink,a+x*.03,polymer);
 }
 function frame(x,y,z,w,h,t,color,depth=1){
  for(const s of [-1,1]){
   box(x,y+s*(h-t)/2,z,w,t,depth,color);
   box(x+s*(w-t)/2,y,z,t,h-2*t,depth,color);
  }
 }
 // A repeated perforated sheet. Holes reveal real recessed rotors and hubs.
 // Fade to mean coverage under minification to avoid a crawling grid in orbit.
 const screens=new Map();
 function screen(x,y,z,w,h,pitch,color){
  const key=[w,h,pitch,color].join('/');
  let mesh=screens.get(key);
  if(!mesh){
   const count=[+(w/pitch).toFixed(1),+(h/pitch).toFixed(1)];
   mesh=perforated(`vec2(${count.map(v=>v.toFixed(1))})`);mesh.color.set(color);
   mesh.customProgramCacheKey=()=>key;
   Object.assign(mesh.userData,{family:'perforated',detail:count,merged:()=>perforated('gridSize','attribute vec2 finish;','gridSize=finish;')});
   screens.set(key,mesh);materialSet.add(mesh);
  }
  part(sheet,x,y,z,w,h,1,0xffffff,0,mesh);
 }
 const sheet=new T.PlaneGeometry();geometries.add(sheet);
 function rotor(x,y,z,size){
  disk(x,y,z,size,.55,voidColor,polymer);
  for(let i=0;i<7;i++){
   const a=i*Math.PI*2/7;
   part(round,x+Math.cos(a)*size*.277,y-Math.sin(a)*size*.277,z+.62,size*.457,size*.17,.65,0x495560,a+.55,polymer,.075);
  }
  if(full)for(let i=0;i<7;i++){
   const a=i*Math.PI*2/7;
   part(round,x+Math.cos(a)*size*.354,y-Math.sin(a)*size*.354,z+.96,size*.215,size*.043,.26,0x73818a,a+.7,metal,.075);
  }
  disk(x,y,z+1.18,size*.37,.8,0x171f25,polymer);disk(x,y,z+1.63,size*.24,.18,slate);
 }
 function port(x,y,kind='rj',z=1.7,w=15.2,h=12.4){
  if(side===1&&!installing&&replaced(x,y))return;
  if(kind!=='usb')sockets.push({x:x/W,y:y/H,side,kind});
  const copper=kind==='rj',usb=kind==='usb';
  // Recessed metal cage, polymer inner block, latch key and gold fingers.
  box(x,y,z,w,h,.6,ink,0,polymer);
  frame(x,y,z+1.46,w,h,copper?1.04:.78,copper?0xd7d7cf:bright,2.85);
  box(x,y,z+.44,w-2,h-2,.34,voidColor,0,polymer);
  if(copper){
   // The latch notches face away from the centre of each stacked pair.
   const row=(id==='huawei-ne8000-m8'||y<H*.5)?1:-1;
   for(const s of [-1,1]){
    box(x+s*w*.292,y-row*h*.308,z+1.7,w*.27,h*.198,2.27,0x313233,0,polymer);
    box(x+s*w*.336,y-row*h*.394,z+2.85,w*.226,1.83,.41,ink,0,polymer);
    box(x+s*w*.336,y-row*h*.394,z+3.12,w*.169,1.15,.33,s===1?0x759744:0xd3a338,0,polymer);
    box(x+s*w*.394,y+row*.33,z+1.64,.59,h*.54,2.39,0x292b29,0,polymer);
   }
   box(x,y+row*h*.373,z+1.7,w*.84,.94,2.15,0x313129,0,polymer);
   for(let i=0;i<8;i++){
    const cx=x+(i-3.5)*w*.067;
    if(full)part(block,cx,y+row*h*.246,z+1.52,.32,.26,2.05,brass,0,metal,0,-row*.61);
    box(cx,y+row*h*.318,z+2.48,.34,.42,.3,0xf3bc66);
   }
  }else if(usb){
   const upright=w<h;
   box(x+(upright?-1:0),y+(upright?0:1),z+1.56,upright?1.55:w*.8,upright?h*.83:1.45,2.1,0x22619b,0,polymer);
   if(full)for(let j=-1.5;j<=1.5;j++){
    box(x+(upright?-.08:j*2),y+(upright?j*2:.07),z+1.56,.42,.42,1.42,brass);
   }
  }else{
   // Stamped shield and folded spring tabs. Optical cages have no RJ latch or LED pair.
   frame(x,y,z+3.06,w-.32,h-.25,.48,0xa2b1bb,.38);
   box(x,y-h*.374,z+2.2,w*.86,.55,1.36,0x5c7180);
   for(const s of [-1,1]){
    box(x+s*w*.397,y,z+1.76,.48,h*.66,2.24,steel);
    if(full)for(const t of [-1,1])box(x+s*w*.305,y+t*h*.437,z+3.41,w*.13,.42,.63,0x455460);
   }
   box(x,y+h*.32,z+1.1,w*.81,.68,1.3,slate);
   box(x,y-h*.29,z+1.3,w*.57,.55,.78,slate);
   if(full){
    box(x,y+h*.09,z+.81,w*.75,1.7,.83,0x162529,0,polymer);
    for(let i=0;i<9;i++)box(x+(i-4)*w*.063,y+h*.14,z+1.25,.3,.45,.25,0x95774e);
    box(x,y+h*.465,z+3.04,w*.38,.77,.48,slate);
   }
   if(full)for(const s of [-1,1]){
    box(x+s*w*.465,y,z+2.95,.55,h*.39,.38,slate);
    box(x+s*w*.27,y-h*.395,z+2.8,w*.16,.52,.67,steel);
   }
  }
 }
 function ac(x,y,z,w=28,h=22){
  if(full){
   frame(x,y,z+.1,w+2,h+2,.8,steel,1.5);
   for(const s of [-1,1])box(x+s*(w*.5-1),y,z+4,.5,h*.72,.3,slate);
  }
  box(x,y,z,w,h,1.8,ink,0,polymer);
  box(x,y,z+1,w-5,h-4,.65,voidColor,0,polymer);
  frame(x,y,z+2,w,h,2.25,0x263035,3.8);
  for(const dx of [-1,1])box(x+dx*(w/2-3.6),y-h/2+3.45,z+2,6,3,3.8,0x263035,dx*.785,polymer);
  for(const a of [-1,0,1])box(x+a*w*.225,y+(a?2:-3),z+2.52,1.04,4.2,2.48,bright);
 }
 function handle(x,y,z,height,color=steel){
  for(const s of [-1,1])box(x,y+s*(height-3)/2,z+4,3,3,9,color);
  box(x,y,z+8.6,3,height,3,color);
 }
 // Folded lid, recess around the top cover and fasteners. Side detail is
 // intentionally generic on devices without a documented side elevation.
 if(full){
  const shell=id==='huawei-s6730-h24x6c'?0x414954:id==='huawei-ne40e-x8a'?0x35404e:id.startsWith('fortinet')?0xd6d9d8:0x8a98a4;
  box(W/2,.2,-D/2,W-2.8,.84,D-3,shell);
  for(const s of [-1,1]){
   const x=(W+s*W)/2;
   box(x, H/2,-D/2,.65,H-3,D-3,shell);
   box(x+s*.38,Math.min(6,H*.2),-D/2,.38,.66,D-6,slate);
   for(const z of [10,D/2,D-10]){
    part(round,x+s*.58,Math.min(9,H*.27),-z,3.6,3.6,.82,steel,0,metal,Math.PI/2);
    part(round,x+s*1.01,Math.min(9,H*.27),-z,1.62,1.62,.26,ink,0,polymer,Math.PI/2);
    part(round,x-s*9,-.26,-z,3.88,3.88,.65,slate,0,metal,0,Math.PI/2);
    part(round,x-s*9,-.65,-z,2.78,2.78,.29,steel,0,metal,0,Math.PI/2);
   }
  }
 }
 function marking(text,x,y,z,w,h,inkColor='#16212a'){
  if(!full&&id!=='huawei-ne40e-x8a'&&id!=='cisco-c1121-8pltep')return;
  if(typeof document==='undefined')return;
  const label=document.createElement('canvas');label.width=384;label.height=96;
  const c=label.getContext('2d');c.textAlign='center';c.fillStyle=inkColor;
  c.font='bold 78px Arial';c.fillText(text,192,76,375);
  const map=new T.CanvasTexture(label);map.colorSpace=T.SRGBColorSpace;
  const paint=new T.MeshBasicMaterial({map,alphaTest:.45,toneMapped:false});materialSet.add(paint);
  paint.userData.family='print:'+text+inkColor;
  part(sheet,x,y,z,w,h,1,0xffffff,0,paint);
 }
 const px=(v)=>v*W/900;
 if(id==='huawei-ne8000-f1a'){
  box(W/2,H/2,.7,W-.7,H-.7,1.5,0xb8c3c9);
  frame(W/2,H/2,1.6,W-1,H-1,.94,0x47535e,1.2);
  for(const x of [3.5,W-3.5])for(const y of [4,H-4])screw(x,y,2.4,2.8);
  for(const [left,width] of [[6,174],[180,174],[355,81]]){
   box(left+width/2,22,1.92,width,28,.65,0x16232d,0,polymer);
   frame(left+width/2,22,2.3,width,28,.58,0x7b868e,1.1);
   screen(left+width/2,4.8,1.85,width-8,3.7,2.26,0x55616c);
  }
  marking('NetEngine 8000 F1A',47,39.55,2.17,60,4.1);
  marking('0 – 23',153,39.55,2.17,19,3.6);
  marking('24 – 47',323,39.55,2.17,19,3.6);
  marking('48 – 55',395,39.55,2.17,19,3.6);
 }
 if(id==='huawei-osn9800-m12'||id==='huawei-osn9800-m24'){
  if(dwdm){
   const m12=id.endsWith('12');
   const [x,y,w,h]=m12?[.502,.598,.902,.681]:[.4945,.493,.857,.622];
   box(W*x,H*y,1.25,W*w,H*h,2,ink);
  }
  for(const card of shelfPlates(dwdm,true)){
   const x=W*card.x,y=H*card.y,w=W*card.w,h=H*card.h;
   if(card.blank){
    box(x,y,4.7,w,h,4.6,0xb8bec0);
    frame(x,y,7,w,h,.9,0x919da4);
    for(const sign of [-1,1]){
     box(x,y+sign*(h/2-6),8,w*.66,9,2.4,steel);
     box(x,y+sign*(h/2-7),10,w*.49,3,3,bright);
    }
    continue;
   }
   box(x,y,6,w,h,6,slate);
   if(card.img&&panelMap){
    const mat=new T.MeshBasicMaterial({map:panelMap(card.img),toneMapped:false});
    mat.userData.family='card:'+mat.map.uuid;
    materialSet.add(mat);part(sheet,x,y,9.2,w,h,1,0xffffff,0,mat);
   }
   frame(x,y,9.6,w,h,1.1,bright);
  }
  const tall=id.endsWith('24'),first=tall?.082:.104,step=tall?.061:.061,top=tall?.188:.264,bottom=tall?.799:.934;
  if(!dwdm)for(let j=0;j<(tall?14:13);j++){
   const x=(first+j*step)*W;
   for(const y of [top*H,bottom*H]){
    box(x+7,y,3.5,13,tall?9:6,5.5,steel);
    box(x+7,y,7,8,3.5,2.3,bright);
    if(full)screw(x+2.2,y,8.15,2.4);
   }
  }
  for(const x of [W*.025,W*.975])for(const fy of [.09,.26,.5,.72,.94])screw(x,H*fy,3.7,5);
  if(!dwdm&&!tall&&full)for(const xx of [.234,.262])for(let i=0;i<11;i++){
   const yy=(.353+i*.049)*H;
   for(const dy of [-2.73,2.73]){
    disk(W*xx,yy+dy,3.15,4.8,3.75,brass);
    disk(W*xx,yy+dy,5.15,3.1,.56,ink,polymer);
   }
  }
  side=-1;
  frame(W/2,H/2,3.2,W-5,H-5,2.5,slate,4.1);
  for(const x of [12,W-12])for(let j=0;j<(tall?14:7);j++)screw(x,(j+.5)*H/(tall?14:7),4);
  for(const k of [.12,.89])screen(W/2,k*H,3.2,W*.86,Math.min(55,H*.13),3.2,slate);
  side=1;
 }
 if(Object.hasOwn(nokia,id)){
  const spec=nokia[id],dark=spec.type==='dense'||spec.type==='mixed';
  const body=dark?0x4c4d52:0xb2b8b8;
  for(const group of [spec.cells,spec.rear]){
   side=group===spec.cells?1:-1;
   for(const part of group){
    const x=W*part.x,y=H*part.y,w=part.w*W,h=part.h*H;
    const small=Math.min(w,h);
    if(part.kind==='mesh'){
     if(full)screen(x,y,3,w,h,2.72,body);
     continue;
    }
    frame(x,y,3,w,h,1.1,slate,1.65);
    if(part.kind==='fan'){
     const size=Math.min(w,h/part.rows)*.79;
     box(x,y,2.96,w-1,h-1,.52,ink,0,polymer);
     for(let i=0;i<part.rows;i++)rotor(x,y-h/2+(i+.5)*h/part.rows,3.24,size);
     screen(x,y,6,w-1,h-1,3.2,body);
     box(x,y-h*.415,6.55,w*.68,6.5,2.1,0x253040);
     if(full)box(x,y+h*.421,8,w*.62,3.35,4.8,0x515d69);
    }else if(part.kind==='power'||part.kind==='dc'){
     if(full)screen(x,y,3.2,w-2,h-2,3.3,body);
     const off=part.kind==='dc';
     if(!off)ac(x,y,4.12,Math.min(32,w*.61),Math.min(23,h*.66));
     else{
      box(x,y,5,w*.55,21,4,0x24614c);
      for(const dx of [-7,7]){disk(x+dx,y,8.2,7,4,brass);screw(x+dx,y,10.4)}
     }
     disk(x+w*.4,y,4.5,2.6,2,0x7cc669,polymer);
     if(h>42)handle(x-w*.42,y,3,h*.64);
    }else if(part.kind==='cpu'){
     const span=Math.min(28,w*.28),cx=x-w*.22;
     for(let i=0;i<2;i++)port(cx+i*span*.76,y,'rj',3,span*.698,10.8);
     for(let i=0;i<4;i++)disk(x+w*.33,y+(i-1.3)*2.9,3.45,1.7,1.65,i===1?0xa9e967:0x162128,polymer);
     if(h>48)port(x,y+h*.3,'usb',3,14,6);
    }else{
     for(const s of [-1,1]){
      box(x+s*w*.462,y,3.77,11,h*.87,3.8,body);
      handle(x+s*w*.454,y,4.63,h*.67,slate);
      if(full)screw(x+s*w*.477,y,6.23);
     }
     if(full)screen(x,y-h*.381,3.1,w*.795,h*.115,2.44,body);
    }
    if(full&&small>22)for(const s of [-1,1])screw(x+s*(w/2-4),y-h/2+4,4,3.38);
   }
  }
  side=1;
  for(const p of spec.pins){
   const x=p.x*W,y=p.y*H,w=Math.min(p.w*W,21),h=Math.min(p.h*H,12);
   port(x,y,'sfp',2.74,w,h);
   if(full){
    for(const s of [-1,1])box(x+s*w*.36,y-h*.38,5.7,w*.12,.68,.55,slate);
   }
  }
 }
 if(id==='cisco-asr-1001-x'){
  for(let i=0;i<4;i++)for(const y of [16.9,30.9])port(px(337+i*28.4),y,'sfp',1.75,13.75,11.9);
  for(const y of [15.6,31.1])port(px(464),y);
  port(px(505),13.7);
  for(const y of [25.2,33.1])port(px(505),y,'usb',1.8,14,6.9);
  frame(px(143),21.7,2,84,30,1.25,slate,1.65);
  for(const x of [63,219,541,851])screw(px(x),x<300?21:13,2.5,5);
  for(const x of [541,851])screw(px(x),25,2.5,4);
  side=-1;
  // The two power modules have independent grilles. Four system fans sit
  // behind the long rectangular grille, not inside either power module.
  box(W/2,H/2,1.8,W-41,H-3,1.1,steel);
  handle(px(279),H/2,2.8,15,steel);
  for(const dx of [0,px(576)]){
   const cx=px(156)+dx,cy=H/2,fan=px(111)+dx;
   box(cx,cy,3,91,39,2.5,0xd3d6d6);
   frame(cx,cy,4.1,91,39,.9,slate,1.9);
   box(fan,cy,4.48,34,34,.6,voidColor);
   rotor(fan,cy,5,33);
   screen(fan,cy,7.2,35,35,3.2,steel);
   for(const s of [-1,1])for(const t of [-1,1])screw(fan+s*15.7,cy+t*15.8,7.3,3);
   ac(px(215)+dx,cy,4.45,25,28);
   handle(px(244)+dx,cy,4,19,ink);
   for(const y of [14,28]){disk(px(181)+dx,y,4.6,4,.65,slate);disk(px(181)+dx,y,5.1,2.8,.7,y===14?0x80684c:0x416c56);}
   box(px(158)+dx,cy,4.92,3.6,28,1.7,slate);
   marking('FAIL',px(180)+dx,9,4.65,11,3.8);
   marking('OK',px(180)+dx,23,4.65,10,3.8);
   for(const y of [7.1,36.2])screw(cx+42,y,4.75,3);
   for(const y of [10,32])screw(cx-42,y,4.75,3);
   box(cx+42.3,22,4.65,2.2,17,1.7,slate);
  }
  box(W/2,H/2,2.7,157,30,1,ink);
  for(let j=0;j<4;j++)rotor(W/2+(j-1.5)*37,H/2,3.6,29);
  for(let j=0;j<=30;j++)box(W/2+(j-15)*5.2,H/2,6,1.05,31,1.5,steel);
  for(let j=0;j<=6;j++)box(W/2,H/2+(j-3)*5,6,157,1.1,1.6,steel);
  for(const x of [260,628])for(const y of [8,35])screw(px(x),y,3.15,3.7);
 }
 if(id==='fortinet-fortigate-100f'){
  for(const x of [296,342,371,401,432,477,506,536,564,786,836])for(const y of [16.5,30.5])port(px(x),y,'rj',1.7,14.15,12);
  for(const x of [609,650,680,711,743])for(const y of [16.3,30.3])port(px(x),y,'sfp',1.8,14.35,11.2);
  port(px(247),30);port(px(213),30,'usb',1.8,6.5,14);
  side=-1;
  for(const x of [117,782])ac(px(x),26,1.9,31,24);
  box(px(435),22,1.8,82,35,.86,ink);
  screen(px(435),22,3,82,35,4.7,0xc8cacc);
  for(const x of [52,847,262,637])screw(px(x),x<80||x>810?30:6.7,2.35,5);
 }
 if(id==='cisco-c1121-8pltep'){
  // White front bezel with raised lip. All connectors are on the I/O side.
  frame(W/2,H/2,1.65,W-.9,H-.85,1.3,0xc5ced2,1.5);
  box(W/2,H/2,1.94,W-3.4,H-3.4,.91,0xf3f6f7);
  marking('ISR 1100 Series',22,8,2.5,39,3.3);
  marking('CISCO',W/2,H/2+3,2.6,25,5.3);
  for(let i=0;i<9;i++)box(W/2+(i-4)*2.35,17.5,2.51,.92,[1.5,2.9,5,2.5,1.5,2.5,5,2.9,1.5][i],.45,slate);
  side=-1;
  for(const x of [183,231,277,325,394])for(const y of [13.5,26.9])port(px(x),y,'rj',1.8,13.75,11.65);
  port(px(458),27,'sfp',1.8,15,11.5);port(px(569),25,'usb',1.75,6.7,13.1);
  frame(px(107),26,2.7,11,9,1.1,bright,2.4);
  for(const a of [-1,1])for(const b of [-1,1])disk(px(107)+a*2,26+b*1.65,2.38,1.42,1.3,brass);
  frame(px(700),18.8,2,66,22,1.1,slate,2.7);
  for(const [x,y] of [[642,18.5],[709,16.7],[773,18.5]]){
   part(nut,px(x),y,3.35,10.8,10.8,3.8,steel);
   disk(px(x),y,6.75,8.5,4.2,brass);
   for(let j=0;j<4;j++)disk(px(x),y,5.5+j,9,.42,bright);
   disk(px(x),y,9,6.6,.56,0xe9dfc3);disk(px(x),y,9.45,2.8,.5,brass);disk(px(x),y,9.9,1.3,.46,ink);
  }
  screw(px(700),35.2,2.3,6.8);screw(px(859),27.5,2.2,5.4);
 }
 if(id==='huawei-s6730-h24x6c'){
  // The earlier illustration has an extra column. Replace the entire bank.
  box(px(190),21.4,1.85,177,32,.65,ink);
  for(let i=0;i<12;i++)for(const y of [13.2,29.5])port(px(27+i*29.7),y,'sfp',2.35,14.45,13.65);
  for(let i=0;i<3;i++)for(const y of [13.4,29.1])port(px(757+i*53),y,'sfp',1.85,20.1,12.1);
  side=-1;
  for(const y of [17,30])port(px(104),y,'rj',1.7,14.5,12);
  for(let i=0;i<4;i++){
   const x=px(206+85*i);
   box(x,22,1.8,40.9,40,1,ink);
   rotor(x,21.5,2.6,38);
   screen(x,21.5,5.1,39.5,39.5,3.25,steel);
   frame(x,21.5,5.2,41.3,40.8,1.2,steel,1.7);
   box(x,24.3,6.5,40,9.6,2,steel);box(x,24.3,7.6,23,7.85,1.1,0xbb3826);
   marking('FAN',x-1.6,24.4,8.23,16,4.5,'#ffffff');
   disk(x+8,24.3,8.32,2.2,.7,0x788558);
   handle(x,33,7,13);
   screw(x-16,6.4,5.3,4);
  }
  // Blanks remain blanks in the unpopulated PSU slots shown by the library.
  for(const x of [600,791]){
   frame(px(x),22,2.55,90,40.6,1.3,slate,2);
   box(px(x),24,2.14,12,35,1.35,steel);handle(px(x),24,3,30);
  }
 }
 if(id==='huawei-ne8000-m8'){
  for(let j=0;j<6;j++){
   const y=H*(j+.5)/6;
   for(const x of [52,751])screw(px(x),y,2.6,6.4);
   box(px(401),H*(j+1)/6-1,1.71,350,1.2,2.8,slate);
  }
  for(const x of [0,361]){
   for(let k=0;k<10;k++)port(px(110+x+27.25*k),H*.255,'sfp',2,13.1,10.35);
   for(let k=0;k<4;k++)port(px(168+x+52.7*k),H*.756,'sfp',2,14.8,11);
  }
  for(const y of [.414,.58]){
   for(const x of [437,466,502])port(px(x),H*y,'rj',1.75,14.2,11.8);
   port(px(577),H*y+.9,'usb',1.9,12.5,5.8);
  }
  handle(px(812),H*.51,2.8,40);
  for(const x of [51,391,412,750])for(const y of [.095,.25,.75])screw(px(x),H*y,3,5);
  side=-1;
  frame(W/2,H/2,2.6,W-41,H-3,2.1,ink,3.1);
  for(const x of [147,497,847])for(const y of [.073,.925])screw(px(x),H*y,2,4.8);
 }
 if(id==='huawei-ne40e-x8a'){
  // The taller intake projects past the lower one. Blades are not visible
  // through the filtered trays. Slot positions follow the catalog configuration.
  const xf=x=>(x-92)*W/356,yf=y=>(y-4)*H/752;
  for(const [y,h,z] of [[79,158,42],[196,109,13]]){
   box(W/2,yf(y),z/2,415,h,z,0x091017,0,polymer);
   screen(W/2,yf(y),z+1,403,h-8,4.3,0x283643);
   frame(W/2,yf(y),z+1,419,h+4,9,steel,4.3);
  }
  marking('HUAWEI',W/2,yf(79),44,94,18,'#f1f4f7');
  for(const x of [117,145,173,201,227,255,277,299,326,355,384,412]){
   for(const y of [261,584])screw(xf(x),yf(y),3,8);
   box(xf(x)-14.1,yf(420),3,1.5,421,5,slate);
  }
  for(const x of [173,201,384]){
   for(const y of [279,425])for(let k=0;k<12;k++)for(const t of [-1,1]){
    const cx=xf(x)+t*5.3,cy=yf(y+4+k*11);
    box(cx,cy,4,10.3,13,6,ink,0,polymer);
    if(!boards)sockets.push({x:cx/W,y:cy/H,side,kind:'sfp'});
    frame(cx,cy,7,10.3,13,.77,steel,3);
    if(full)box(cx+2.9,cy,7,.7,9,1.1,slate);
   }
   for(const y of [301,547])handle(xf(x)+14.7,yf(y),4.2,78,slate);
  }
  for(const x of [227,299]){
   frame(xf(x),yf(331),3.4,13.5,65,1.2,steel,5);
   for(let j=0;j<4;j++)port(xf(x),yf(376+j*22), 'sfp',2.2,14,20);
  }
  for(const x of [254,277])for(const y of [299,538]){
   handle(xf(x),yf(y),3,72,slate);
   box(xf(x),yf(y),12.6,7.6,25,4,0xabb82e);
  }
  for(let j=0;j<13;j++)box(24+j*32.8,yf(615),27,4,32,53,slate);
  for(const y of [670,714]){
   box(W/2,yf(y),19,407,46,37,ink);
   frame(W/2,yf(y),39,412,49,6,steel,5);
   box(W/2,yf(y),40,365,10,12,slate);
  }
  if(full)for(const x of [0,W]){
   for(const dz of [-95,-230,-360,-510,-612])for(const y of [17,281,558,889])part(round,x,y,dz,5,5,3,steel,0,metal,Math.PI/2);
   for(const dz of [-130,-459]){
    box(x,755,dz,6,45,111,ink);
    box(x+(x?6:-6),755,dz,9,11,97,slate);
   }
  }
  side=-1;
  for(const y of [61,172]){
   box(W/2,yf(y),5,413,129,7,ink);
   screen(W/2,yf(y),10,392,118,4.5,slate);
   frame(W/2,yf(y),10,420,133,7,steel,5);
   for(const x of [12,W-12])handle(x,yf(y),8,83);
  }
  for(const y of [237,312,328,410,426,668])for(const x of [17,W-17])screw(x,yf(y),2.6,6);
  for(const y of [695,728])for(let i=0;i<4;i++){
   const x=xf(143+i*83);
   frame(x,yf(y),7,100,38,3,steel,12);
   for(const s of [-1,1]){
    box(x+s*24,yf(y),6,35,24,9,ink,0,polymer);
    box(x+s*24,yf(y),11,4,13,2,brass);
   }
  }
 }
 // Normalized tracing coordinates are confined to the profile adapter.
 if(profiles[id]){
  const X=x=>x*W/600,Y=y=>y*H/100;
  const bar=(x,y,w,h,color=slate)=>box(X(x),Y(y),1.89,X(w),Y(h),.7,color);
  function plate(x,y,w,h,color=slate){
   frame(X(x),Y(y),2.5,X(w),Y(h),.85,color,2.35);
   for(const s of [-1,1])screw(X(x+s*(w/2-6)),Y(y),2.2,3.4);
  }
  function vent(x,y,w,h,pitch){
   box(X(x),Y(y),2.15,X(w),Y(h),.83,ink,0,polymer);
   screen(X(x),Y(y),2.98,X(w),Y(h),pitch,steel);
  }
  function fan(x,y,size){
   const cx=X(x),cy=Y(y);
   rotor(cx,cy,2,size);
   screen(cx,cy,4.6,size,size,Math.max(2.6,size*.065),size>45?0x313840:slate);
   frame(cx,cy,4.6,size+.85,size+.85,.85,slate,2);
  }
  function row(x,y,count=1,spacing=0,type='rj',w,h){
   for(let j=0;j<count;j++){
    const cx=X(x+j*spacing),cy=Y(y);
    if(type==='out'){
     box(cx,cy,2.7,w,h,2,ink,0,polymer);
     frame(cx,cy,4.3,w,h,1.95,0x50535a,3.3);
     box(cx,cy,4.4,w-5,h-5,2.45,0x35393d,0,polymer);
     for(const t of [-1,0,1])box(cx+t*w*.21,cy+(t?2:-4),5.7,2,5,.35,voidColor,0,polymer);
    }else if(type==='sc'||type==='lc'||type==='cap'){
     if(type!=='cap')sockets.push({x:cx/W,y:cy/H,side,kind:'sfp'});
     const color=type==='lc'?0x16528e:type==='cap'?0x34383a:0x51b957;
     box(cx,cy,4,w,h,6,color);
     if(type==='sc'){frame(cx,cy,7.4,w,h,1.4,color,4);box(cx,cy,7.3,w-3,h-3,.5,ink);}
     if(type==='lc')for(const s of [-1,1]){disk(cx,cy+4*s,8,6,2,steel);disk(cx,cy+4*s,9.16,3.6,.55,ink);}
    }else{
     const usb=type.includes('usb');
     port(cx,cy,usb?'usb':type,2.58,w??(usb?(type==='vusb'?6.5:13.5):14.3),h??(usb?(type==='vusb'?13.5:6.5):type==='sfp'?10.7:11.8));
    }
   }
  }
  profiles[id]({
   id,row,bar,plate,vent,fan,vendorFace,
   rear(){side=-1},
   inlet(x,y,w,h){ac(X(x),Y(y),2.65,w,h);},
   bolt(x,y){screw(X(x),Y(y),2.5,4);},
   jack(x,y,w,blind=false){disk(X(x),Y(y),2.73,w,2.4,blind?slate:steel);disk(X(x),Y(y),4,w*.69,1.4,ink);},
   handle(x,y,h,horizontal=false){
    if(!horizontal)return handle(X(x),Y(y),2.6,h);
    for(const t of [-1,1])box(X(x)+t*h/2,Y(y),8,3.6,4,13,steel);
    box(X(x),Y(y),14,h,4,4,steel);
   },
   slats(a,b,top,bottom,n,color=0x294853){
    for(let j=0;j<n;j++)box(X((a+b)/2),Y(top+(bottom-top)*j/(n-1)),2.9,X(b-a),1.48,2.63,color);
   },
   blank(x,wide=false){
    frame(X(x),H/2,2.75,X(wide?249:123),H-4,1.45,slate,3);
    if(!wide)handle(X(x),H*.53,3,29);
   },
   tray(x,w,color=0xcc3b29){
    fan(x,50,w-3);box(X(x),H*.545,5.4,w*.94,10,1.7,steel);
    box(X(x),H*.545,6.46,w*.59,7,1.2,color);handle(X(x),H*.79,6.8,11);
   }
  });
 }
 if(plan){
  // The photographic reference stays on the fixed chassis. Replace only its
  // carrier openings. The same footprints are used by the ports and cabling.
  side=1;installing=true;
  const coatings=new Map();
  plan.forEach((sku,i)=>{
   const {slot,holes,cages,lamps,levers,tall}=panelLayout(id,i,sku);
   const w=slot.w*W,h=slot.h*H,x=slot.x*W,y=slot.y*H,z=tall?9:6.7;
   const X=u=>x+(u-.5)*w,Y=v=>y+(v-.5)*h;
   box(x,y,z*.5,w,h,z,0x101719,0,polymer);
   // Empty card bays have an inner shadow, guide rails and a recessed backplane.
   if(!sku&&id==='huawei-ne8000-m14'&&i<14){
    box(x,y,z*.5+.59,w-1.1,h-.72,z,0xd5d9dc);
    for(const s of [-1,1])screw(x+s*w*.46,y,z+1.2,5.6);
    return;
   }
   if(!sku){
    box(x,y,z+.23,w-1.4,h-1.4,.42,0x182125,0,polymer);
    frame(x,y,z+1.1,w-.45,h-.5,.85,0x666f71,2.3);
    for(const t of [-1,1]){
     box(x+(tall?0:t*w*.445),y+(tall?t*h*.465:0),z+.96,tall?w*.78:1.45,tall?1.56:h*.71,.9,slate);
    }
    box(x,y,z+.51,tall?5:w*.34,tall?h*.29:4.3,.38,0x0d1113,0,polymer);
    for(let j=-7;j<=7;j++)box(x+(tall?0:j*2.4),y+(tall?j*4:0),z+.82,tall?1.86:.4,tall?.47:1.97,.25,0x6c6451);
    return;
   }
   box(x,y,z+.69,w-.78,h-.65,1.42,0xa7b1b8);
   const file=plateFile(sku);
   if(file.endsWith('blank.svg')&&!cages.length)marking(sku,x,y,z+2.55,w*.53,h*.21);
   if(panelMap){
    if(!coatings.has(file)){
     const map=panelMap(file),paint=new T.MeshStandardMaterial({map,metalness:.28,roughness:.41,envMapIntensity:.37,toneMapped:false});
     paint.userData.family='board:'+map.uuid;
     paint.onBeforeCompile=s=>{
      s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
       vec3 tint=diffuseColor.rgb;
       float silver=smoothstep(.01,.60,tint.g);
       outgoingLight=tint*(.704+.08*vMapUv.y)+min(vec3(1.2),outgoingLight)*(.035+.117*silver);
       #include <opaque_fragment>`);
     };
     coatings.set(file,paint);materialSet.add(paint);
    }
    part(sheet,x,y,z+1.48,w-.65,h-.48,1,0xffffff,0,coatings.get(file));
   }
   for(const [u,v] of holes){
    const cx=X(u),cy=Y(v);
    disk(cx,cy,z+1.84,6.63,.96,0x303538,polymer);
    disk(cx,cy,z+2.41,5.75,1.12,0xb3babe);
    disk(cx,cy,z+3,4.8,.52,0xdce2e4);
    for(const a of [.44,2.01])box(cx,cy,z+3.34,3.12,.54,.19,ink,a+i*.71,polymer);
   }
   for(const [u,v,length] of levers){
    const cx=X(u),cy=Y(v);
    const span=length*(tall?h:w);
    for(const t of [-1,1])box(cx+(tall?0:t*(span/2-1)),cy+(tall?t*(span/2-1):0),z+3.31,tall?5:2,tall?2:1.61,3.56,slate);
    box(cx,cy,z+5,tall?5:span,tall?span:1.51,2,0xa5acaf);
    box(cx,cy,z+6.17,tall?5.2:span*.26,tall?span*.71:1.47,.52,tall?0x9dba45:0x535d65);
   }
   for(const [u,v,k] of lamps){
    box(X(u),Y(v),z+1.76,1.64,2.14,.43,ink,0,polymer);
    box(X(u),Y(v),z+2,1.19,1.54,.4,k===0?0x6bce74:k===1?0x54624c:0x474e4b,0,polymer);
   }
   for(const cage of cages){
    const {w:cw,h:ch,kind,control}=cage,cx=X(cage.x),cy=Y(cage.y),base=z+1.71;
    if(kind==='cap'){
     box(cx,cy,base+1.4,cw,ch,2.77,0x161c1f,0,polymer);
     box(cx,cy,base+3,cw-1.5,ch-1.4,.82,0x2c3032,0,polymer);
     box(cx,cy+.31,base+3.8,cw*.57,1.58,1,0x181b1e,0,polymer);
    }else if(kind==='coax'){
     disk(cx,cy,base+1,7.5,2,slate);part(nut,cx,cy,base+2.6,7,7,2,brass);
     disk(cx,cy,base+4,5,3,brass);disk(cx,cy,base+5.58,3,.6,ink,polymer);disk(cx,cy,base+6,.8,.59,brass);
    }else{
     port(cx,cy,kind,base,cw,ch);
     if(control&&kind!=='usb')sockets.pop();
     if(kind==='sfp'){
      for(const t of [-1,1])box(cx+t*cw*.41,cy,base+1.72,.55,ch*.65,1.78,0x4d5655);
      box(cx,cy+ch*.29,base+1.83,cw*.62,.86,.7,0x343e40);
      for(const t of [-1,0,1])box(cx+t*cw*.18,cy+ch*.29,base+2.28,.41,.67,.3,brass);
      box(cx,cy-ch*.42,base+3.02,cw*.32,.89,.32,slate);
      const lampX=tall?cx-2:cx-cw*.24;
      box(lampX,cy+ch*.445,base+3.1,1.73,.77,.32,0x627256,0,polymer);
     }
    }
   }
  });
 }
 // Instance each combination once per device. Lighting and colour remain
 // independent of the rack's selectable chassis and the original face artwork.
 for(const {geometry,material,list} of groups.values()){
  const m=new T.InstancedMesh(geometry,material,list.length);
  list.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,tint.setHex(color))});
  m.scale.setScalar(.001);m.raycast=ignoreHit;
  root.add(m);
 }
 return {root,sockets,dispose(){
  root.removeFromParent();
  for(const obj of root.children)obj.dispose();
  for(const g of geometries)g.dispose();
  for(const mat of materialSet){if(!mat.isMeshStandardMaterial)mat.map?.dispose();mat.dispose();}
 }};
}
const tint=new T.Color();
function ignoreHit(){}

// Perforated sheet. The hole count is a constant on one device, or instance data
// when every sheet in the hall is drawn together.
function perforated(grid,input='',assign=''){
 const material=new T.MeshStandardMaterial({metalness:.53,roughness:.6,envMapIntensity:.32,side:T.DoubleSide});
 material.defines={USE_UV:''};
 material.onBeforeCompile=shader=>{
  if(input){
   shader.vertexShader=input+'varying vec2 gridSize;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+assign);
   shader.fragmentShader='varying vec2 gridSize;\n'+shader.fragmentShader;
  }
  shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',`
     vec2 hole=vUv*${grid};
     float lod=smoothstep(.25,.85,max(length(dFdx(hole)),length(dFdy(hole))));
     hole.x+=.5*mod(floor(hole.y),2.);
     float distanceToHole=length(fract(hole)-.5);
     if(distanceToHole<.34*(1.-lod))discard;
     diffuseColor.rgb*=.54+.46*smoothstep(.34,.43,distanceToHole);
     diffuseColor.rgb*=1.-lod*.62;
    `);
 };
 if(input)material.customProgramCacheKey=()=>'perforated-field';
 return material;
}
