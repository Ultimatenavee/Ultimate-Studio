import {rackSpace} from './rack-space.js';
import * as T from 'three';
import {sheltered} from './instance-field.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

function paintMetal(c,w,h){
 const finish=c.createLinearGradient(0,0,0,h);
 for(const [a,b] of [[0,'#a8bfd0'],[.035,'#506475'],[.08,'#364654'],[.6,'#253441'],[.95,'#192530'],[1,'#0b1017']])finish.addColorStop(a,b);
 c.fillStyle=finish;c.fillRect(0,0,w,h);
}
function holes(c,x,y,w,h,step){
 c.fillStyle='#08121d';
 for(let j=0;j<h;j+=step)for(let i=0;i<w;i+=step){
  c.beginPath();c.arc(x+i+(j/step%2)*step*.45,y+j,step*.35,0,Math.PI*2);c.fill();
 }
}
function drive(c,w,h){
 paintMetal(c,w,h);
 c.lineWidth=3;c.strokeStyle='#8399aa';c.strokeRect(3,4,w-6,h-8);
 c.fillStyle='#14202b';c.fillRect(15,13,48,h-26);
 c.fillStyle='#435969';c.fillRect(20,18,36,h-36);
 c.fillStyle='#b2c3cc';c.fillRect(20,20,4,h-40);
 holes(c,76,16,w-95,h-24,10);
 c.fillStyle='#90aab8';c.fillRect(w-16,12,4,h-24);
}
function shell(c,w,h){
 paintMetal(c,w,h);
 for(const y of [16,h-17]){
  c.fillStyle='#070f18';c.fillRect(0,y,w,2);
  c.fillStyle='#a7bed06e';c.fillRect(0,y+2,w,1);
 }
 for(const x of [18,w-18])for(const y of [9,h-9]){
  c.fillStyle='#aab5bc';c.beginPath();c.arc(x,y,3,0,Math.PI*2);c.fill();
  c.fillStyle='#1d272e';c.fillRect(x-2,y-1,4,2);
 }
}
export function cabinetFinish({box,mat,mats,geos,canvasTexture,textures}){
 function metal(key,w,h,draw,roughness,metalness){
  const map=canvasTexture('dc-'+key,w,h,draw);map.anisotropy=4;
  const material=mats[key]=new T.MeshStandardMaterial({map,roughness,metalness,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.05});
  // The outer panels gain a grain with the hall, and join there.
  return key==='skin'?material:sheltered(material);
 }
 const tray=metal('tray',256,112,drive,.39,.54);
 const rear=metal('equipment-back',768,148,(c,w,h)=>{
  paintMetal(c,w,h);
  for(let j=14;j<h-10;j+=8){
   c.fillStyle='#131d25';
   for(let x=14;x<w-10;x+=10)c.fillRect(x+(j%16?3:0),j,6,4);
  }
  for(const x of [7,w-7])for(const y of [10,h-10]){
   c.fillStyle='#a7bac8';c.beginPath();c.arc(x,y,4,0,6.29);c.fill();
   c.fillStyle='#23313b';c.fillRect(x-2,y-1,4,2);
  }
 },.52,.55);
 const uprights=new Map();
 function rail(units,side){
  const key=units*side;
  if(uprights.has(key))return uprights.get(key);
  const face=metal('upright'+key,96,Math.min(4096,units*80),(c,w,h)=>{
   const step=h/units,hole=side>0?5:70;
   const g=c.createLinearGradient(0,0,w,0);
   g.addColorStop(0,'#475966');g.addColorStop(.08,'#adb9bf');g.addColorStop(.55,'#8a9ea9');g.addColorStop(.58,'#394753');g.addColorStop(1,'#1f303d');
   c.fillStyle=g;c.fillRect(0,0,w,h);
   c.textAlign='center';c.textBaseline='middle';c.font='bold 25px Arial';
   for(let u=1;u<=units;u++){
    const y=h-(u-.5)*step;
    c.fillStyle=u%5?'#e3eef4':'#84e5ef';c.fillText(String(u),side>0?75:21,y,36);
    c.fillStyle='#13222b';c.fillRect(2,y-step/2,w-4,2);
    for(const k of [-.357,0,.357]){
     const top=y+step*k-step*.102;
     c.fillStyle='#dededf';c.fillRect(hole,top,21,step*.23);
     c.fillStyle='#090f16';c.fillRect(hole,top,21,step*.202);
    }
   }
  },.49,.46);
  uprights.set(key,face);return face;
 }
 const skin=metal('skin',512,1024,shell,.41,.58);
 const grille=metal('grille',512,144,(c,w,h)=>{paintMetal(c,w,h);holes(c,6,8,w-10,h-12,8)},.49,.58);
 // Own these materials so aging the steel cannot tint other hall fixtures.
 const cap=mats.rackCap=mat('#415362',.56,.32).clone(),inset=mats.rackBase=mat('#101d28',.26,.52).clone();
 const aluminium=mat('#98aeb9',.68,.3),edge=mats.rackEdge=mat('#527486',.45,.38).clone();
 for(const m of [cap,inset,edge]){m.userData.weathers=true;sheltered(m);}
 const bolt=mat('#9bafbe',.79,.22);
 function rounded(parent,w,h,d,x,y,z,m,r){
  const key='round'+[w,h,d,r].join();
  const piece=box(w,h,d,x,y,z,m,parent,true);
  piece.geometry=geos[key]??=new RoundedBoxGeometry(w,h,d,1,r);
  return piece;
 }
 function drawBadge(c,r){
  const w=768,h=128;
  c.fillStyle='#101f2d';c.fillRect(0,0,w,h);
  c.fillStyle='#73d7e6';c.fillRect(0,0,178,h);c.fillStyle='#102734';
  c.font='bold 68px Arial';c.textBaseline='middle';c.fillText(r.id,14,66,150);
  c.fillStyle='#eef9ff';c.font='bold 54px Arial';c.fillText(r.name,205,66,542);
  c.fillStyle='#7194a7';c.fillRect(178,h-4,w-178,4);
 }
 // Every cabinet name shares one sheet and one draw, front and rear.
 function badges(parent,racks,topOf){
  if(!racks.length)return {set(){}};
  const rows=Math.min(racks.length,31),cols=Math.ceil(racks.length/rows),W=768*cols,H=132*rows;
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
  const c=canvas.getContext('2d'),names=[];
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;textures.push(map);
  const cell=i=>[Math.floor(i/rows)*768,(i%rows)*132+2];
  function set(i,r){
   const name=r.id+'/'+r.name;if(names[i]===name)return;
   names[i]=name;const [x,y]=cell(i);c.save();c.translate(x,y);drawBadge(c,r);c.restore();map.needsUpdate=true;
  }
  const p=[],uv=[],ix=[],turn=new T.Matrix4(),v=new T.Vector3();
  racks.forEach((r,i)=>{
   set(i,r);const [x,y]=cell(i);turn.makeRotationY(r.rotation);
   for(const s of [1,-1]){
    const at=p.length/3;
    for(const [a,b] of [[-1,1],[1,1],[-1,-1],[1,-1]]){
     v.set(a*s*.345,topOf(r)-.03+b*.0575,s*.632).applyMatrix4(turn);p.push(v.x+r.x,v.y,v.z+r.z);
     uv.push((x+(a+1)*384)/W,1-(y+(1-b)*64)/H);
    }
    ix.push(at,at+2,at+1,at+2,at+3,at+1);
   }
  });
  const geometry=geos.badges=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(ix);
  const mesh=new T.Mesh(geometry,mats.badges=new T.MeshBasicMaterial({map,toneMapped:false}));
  mesh.name='rack-badges';mesh.userData.dynamic=true;mesh.raycast=()=>{};parent.add(mesh);
  return {set};
 }
 function rack(r,g,top){
  const h=top-.1,units=r.units||42,span=units*.04445;
  // Each face of the open rack has two EIA rails. The inner faces stay clear.
  for(const s of [-1,1]){
   for(const z of [-.48,.55-rackSpace.setback]){
    const face=z>0?1:-1;
    box(.049,span,.034,s*.2495,.19+span/2,z,edge,g,true);
    const upright=box(.049,span,.002,s*.2495,.19+span/2,z+.018*face,rail(units,s*face),g,true);
    if(face<0)upright.rotation.y=Math.PI;
    box(.009,span,.08,s*.272,.19+span/2,z-.024*face,cap,g,true);
    for(const y of [.18,top-.078]){
     box(.12,.035,.065,s*.315,y,face>0?.24:z,cap,g,true);
     box(.014,.014,.006,s*.326,y,(face>0?.24:z)+face*.034,bolt,g,true);
    }
   }
   for(const y of [.18,.19+span/2,top-.08]){
    box(.071,.042,.82,s*.326,y,-.155,cap,g,true);
    box(.012,.012,.82,s*.291,y+.014,-.155,edge,g,true);
   }
  }
  box(.698,.013,1.12,0,.149,0,grille,g,true);
  for(const x of [-.29,.29])box(.095,.012,.27,x,.163,-.305,inset,g,true);

  for(const sign of [-1,1]){
   rounded(g,.035,h,1.2,.382*sign,.1+h/2,0,skin,.007);
   box(.036,h-.06,.015,.383*sign,.1+h/2,-.45,edge,g,true);
   for(const face of [-1,1]){
    rounded(g,.053,h,.053,sign*.368,.1+h/2,face*.59,cap,.006);
    box(.009,h-.08,.006,sign*.38,.1+h/2,face*.619,aluminium,g,true);
    box(.017,h-.09,.027,sign*(face>0?.351:.299),.1+h/2,face*.557,inset,g,true);
    for(const y of [.18,top-.075])box(.017,.017,.008,.36*sign,y,face*.618,bolt,g,true);
   }
   box(.05,.038,1.05,sign*.33,.02,0,inset,g,true);
  }
  // Two roof entries line up with the side ducts, clear of the top fascia.
  box(.8,.088,.895,0,top,-.1775,cap,g,true);
  box(.8,.088,.135,0,top,.5575,cap,g,true);
  box(.55,.088,.22,0,top,.38,cap,g,true);
  for(const sign of [-1,1])box(.052,.088,.22,sign*.374,top,.38,cap,g,true);
  box(.54,.008,.99,0,top+.047,0,grille,g,true);
  rounded(g,.8,.102,1.25,0,.09,0,inset,.007);
  for(const sign of [-1,1]){
   box(.685,.066,.022,0,.094,.621*sign,grille,g,true);
   box(.74,.135,.042,0,top-.029,.606*sign,inset,g,true);
  }
 }
 // All mounting parts are outside the source image and stay within its occupied U.
 // Generic 19-inch adapters, independent of which device face is outward.
 function mounts(group,dim,center,size){
  if(!dim.verified||dim.width<.4||dim.width>.45)return;
  const span=(.4826-dim.width)/2,offset=(size/2-.143)*.04445;
  for(const s of [-1,1]){
   box(span,Math.min(.04445*size-.001,dim.height),.004,s*(dim.width+span)/2,center,.571,aluminium,group,true);
   box(.003,dim.height*.92,.03,s*(dim.width/2+.0015),center,.555,edge,group,true);
   for(const y of [-offset,offset]){
    const screw=box(.007,.007,.003,s*.23255,center+y,.5745,inset,group,true);
    screw.geometry=geos.fastener??=new T.CylinderGeometry(.0038,.0038,.003,8);
    screw.rotation.x=Math.PI/2;
   }
  }
 }
 return {tray,rear,skin,grille,rack,badges,mounts,frameMetals:[cap,edge,inset,grille]};
}
