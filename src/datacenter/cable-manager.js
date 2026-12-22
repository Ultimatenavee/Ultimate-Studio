import {rackSpace} from './rack-space.js';
import * as T from 'three';

const unit=.04445,pitch=.0085;
// Keep each bundle within its duct even when there are more leads than
// full-size lanes. Densities beyond this are illustrative, not a fill rating.
function spacing(span,steps){
 return Math.min(pitch,span/Math.max(1,steps));
}
function group(map,key,value){
 if(!map.has(key))map.set(key,[]);
 map.get(key).push(value);
}
// Compare the two legal routes in the rack's own coordinates. A small
// congestion cost breaks ties and balances central ports between the ducts.
export function chooseDuct(a,b,existing){
 const sides={left:0,right:0};
 for(const link of existing)if(link.path==='left'||link.path==='right')sides[link.path]++;
 const penalty=Math.max(-.04,Math.min(.04,(sides.left-sides.right)*pitch));
 return 2*(a.x+b.x)+penalty>0?'right':'left';
}
// The guides are visual. Never reserve a U or move an installed device.
// Separate concurrent vertical runs, and reuse space after a run terminates.
export function organize(runs){
 const vertical=new Map(),horizontal=new Map(),cross=[];
 for(const run of runs){
  const {a,b,link}=run;
  run.same=a.r.id===b.r.id;
  run.sign=link.path==='left'?-1:1;
  if(!run.same)cross.push(run);
  for(const end of [a,b]){
   const {item,r}=end;
   const below=item.u-1,above=item.u+item.size;
   const free=n=>n>=1&&n<=(r.units||42)&&!r.items.some(i=>n>=i.u&&n<i.u+i.size);
   const centerU=.19+(item.u-1+item.size/2)*unit;
   const topFirst=item.size>1&&end.y>centerU;
   const guide=(topFirst?[above,below]:[below,above]).find(free)||0;
   end.guide=guide;
   end.center=.19+(guide?guide-.5:item.u-1)*unit;
   end.sign=run.sign;
   end.link=link;
   group(horizontal,JSON.stringify([r.id,guide||item.id]),end);
  }
  // Reserve the full span between managers, including the bends. The
  // port elevations alone can underestimate the trunk length on tall chassis.
  for(const end of run.same?[a]:[a,b]){
   const lo=run.same?Math.min(a.center,b.center):end.center;
   const hi=run.same?Math.max(a.center,b.center):Math.max(2.36,.19+(end.r.units||42)*unit+.22);
   group(vertical,JSON.stringify([end.r.id,run.sign]),{run,end,lo,hi});
  }
 }
 const order=(a,b)=>a.link.id.localeCompare(b.link.id);
 cross.sort(order).forEach((run,i)=>run.tray=i);
 for(const elements of horizontal.values()){
  const crossed=elements.some(e=>e.sign*e.x<0)&&new Set(elements.map(e=>e.sign)).size>1;
  let offset=0;
  const stride=spacing(rackSpace.guideLimit-rackSpace.guideNear,Math.ceil(elements.length/3));
  for(const sign of [-1,1]){
   const ends=elements.filter(e=>e.sign===sign).sort((a,b)=>sign*(b.x-a.x)||a.y-b.y||order(a,b));
   ends.forEach((end,i)=>{
    end.row=end.center+((i%3)-1)*pitch;
    end.depth=rackSpace.guideNear+Math.floor((offset+i)/3)*stride;
    end.pack=ends.length;
   });
   if(crossed)offset+=ends.length;
  }
 }
 for(const list of vertical.values()){
  const busy=[];
  list.sort((a,b)=>a.lo-b.lo||a.hi-b.hi||order(a.run,b.run));
  for(const {run,end,lo,hi} of list){
   let lane=busy.findIndex(limit=>limit<lo-.10);
   if(lane<0)lane=busy.length;
   busy[lane]=hi;
   for(const e of run.same?[run.a,run.b]:[end])e.lane=lane;
  }
  const stride=spacing(rackSpace.channelNear-rackSpace.channelFar,Math.floor((busy.length-1)/6));
  for(const {run,end} of list){
   for(const e of run.same?[run.a,run.b]:[end]){
    e.side=e.sign*(rackSpace.channelEdge-(e.lane%6)*pitch);
    e.front=rackSpace.channelNear-Math.floor(e.lane/6)*stride;
   }
  }
 }
 return horizontal;
}

export function waypoints(run){
 const {a,b,same,tray=0}=run;
 const height=2.962+Math.floor(tray/12)*pitch,shift=(tray%12)*pitch;
 function leg(e){
  const {local:p,x,y,anchor,side,front,row,depth,r}=e;
  const shoulder=Math.max(.491,depth-.034);
  const pts=[anchor,p(x,y,shoulder),p(x,row,depth),p(side,row,depth),p(side,row,front)];
  if(!same){
   const z=[-6,-2.4,2.4,6].sort((u,v)=>Math.abs(u-r.z)-Math.abs(v-r.z))[0];
   const top=Math.max(2.36,.19+(r.units||42)*unit+.22),exit=p(side,height,.20+shift);
   pts.push(p(side,top,front),p(side,top,.20+shift),exit,new T.Vector3(exit.x,height,z+.077+shift));
  }
  return pts;
 }
 const left=leg(a),right=leg(b);
 const start=left.at(-1),finish=right.at(-1);
 if(!same&&Math.abs(start.z-finish.z)>.2){
  left.push(new T.Vector3(5.16+shift,height,start.z),new T.Vector3(5.16+shift,height,finish.z));
 }
 if(same&&Math.abs(a.row-b.row)<.055){
  // A shared horizontal manager needs a return inside the side duct.
  // Separate the two bends along Z instead of doubling back at one point.
  const drop=a.row<=b.row?-1:1;
  left.pop();right.pop();
  left.push(a.local(a.side,a.row,a.front+.019),a.local(a.side,a.row+drop*.032,a.front),
   b.local(b.side,b.row-drop*.032,b.front-.033),b.local(b.side,b.row,b.front-.033));
 }
 return left.concat(right.reverse());
}

// Batch all combs, front covers and retaining bands into one draw call.
export function guides(root,horizontal){
 const parts=[],channels=new Set();
 for(const ends of horizontal.values()){
  const first=ends[0],{center,local,r}=first;
  const box=(x,y,z,w,h,d,color)=>parts.push({pos:local(x,y,z),angle:r.rotation,w,h,d,color});
  for(const sign of [-1,1]){
   const id=JSON.stringify([r.id,sign]);
   if(channels.has(id)||!ends.some(e=>e.sign===sign))continue;
   channels.add(id);
   const span=(r.units||42)*unit,mid=.19+span/2;
   // Open vertical duct behind the front posts with intermittent retainers.
   box(sign*.311,mid,.276,.061,span,.006,0x17222d);
   box(sign*.339,mid,.372,.004,span,.19,0x283847);
   box(sign*.281,mid,.372,.004,span,.19,0x283847);
   for(let u=1;u<(r.units||42);u+=3){
    const y=.19+u*unit;
    box(sign*.311,y,.468,.060,.014,.005,0x233241);
    box(sign*.291,y,.471,.011,.008,.002,0x61717d);
   }
  }
  const face=Math.max(...ends.map(e=>e.depth))+.009;
  if(first.guide){
   box(0,center,face,.477,.029,.005,0x212b35);
   for(const s of [-1,1]){
    box(0,center+s*.0145,face,.477,.002,.007,s>0?0x52606b:0x111a20);
    for(let i=0;i<24;i++)box((i-11.5)*.0194,center+s*.017,face-.013,.003,.005,.028,0x273039);
    box(s*.232,center,.452,.022,.039,.005,0x273039);
    box(0,center+s*.015, (.452+face)/2,.473,.002,face-.452,0x26333e);
    box(s*.224,center,face+.003,.007,.012,.002,0x101920);
   }
  }
  for(const sign of [-1,1]){
   const bank=ends.filter(e=>e.sign===sign);
   if(bank.length<2)continue;
   const z=Math.max(...bank.map(e=>e.depth));
   box(sign*.252,center,(rackSpace.guideNear+z)/2,.011,.031,z-rackSpace.guideNear+.014,0x212831);
   box(sign*.252,center,z+.008,.009,.009,.003,0x4a5661);
  }
 }
 if(!parts.length)return;
 const batch=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({metalness:.28,roughness:.57}),parts.length);
 const obj=new T.Object3D();
 parts.forEach(({pos,angle,w,h,d,color},i)=>{
  obj.position.copy(pos);obj.rotation.y=angle;obj.scale.set(w,h,d);obj.updateMatrix();
  batch.setMatrixAt(i,obj.matrix);batch.setColorAt(i,new T.Color(color));
 });
 batch.castShadow=batch.receiveShadow=true;batch.name='Cable managers';root.add(batch);
}
