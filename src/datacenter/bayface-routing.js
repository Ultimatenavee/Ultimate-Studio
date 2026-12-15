import {interfaces} from './patch-plan.js';
import models from './devices.json' with {type:'json'};
import {frames,socketPosition} from './pe-boards.js';

// Keep an independent interval allocator per rack and side. An interval that
// ends above another one can reuse its lane, including on the overhead tray.
function allocate(list,span){
 const ends=[];
 list.sort((a,b)=>a.lo-b.lo||b.hi-a.hi||a.id.localeCompare(b.id));
 for(const s of list){
  let lane=ends.findIndex(y=>y+2<s.lo);
  if(lane<0)lane=ends.length;
  ends[lane]=s.hi;s.lane=lane;
 }
 const pitch=Math.min(3.4,span/Math.max(1,ends.length-1));
 for(const s of list)s.offset=s.lane*pitch;
 return pitch;
}
function rounded(points){
 const n=v=>Number(v.toFixed(3)),P=([x,y])=>n(x)+' '+n(y);
 let d='M '+P(points[0]);
 for(let i=1;i<points.length;i++){
  const [x,y]=points[i],[a,b]=points[i-1],next=points[i+1];
  const dist=Math.hypot(x-a,y-b);
  if(!dist)continue;
  const [u,v]=next||[x,y],after=Math.hypot(u-x,v-y),r=Math.min(6,dist/3,after/3);
  d+=x===a?' V '+n(y-r*Math.sign(y-b)):' H '+n(x-r*Math.sign(x-a));
  if(r)d+=' Q '+P([x,y])+' '+P([x+r*Math.sign(u-x),y+r*Math.sign(v-y)]);
 }
 return d;
}
export function wireRoutes(data,rects,exporting=false){
 const banks=new Map(),ducts=new Map(),cross=[],runs=[],fans=new Map();
 const group=(map,key,s)=>{if(!map.has(key))map.set(key,[]);map.get(key).push(s)};
 for(const item of data.items){
  const model=models.find(m=>m.id===(item.modelId||item.accessoryId)),bank=new Map();
  if(model){
   const ports=interfaces(model,{...item,model:model.id});
   ports.forEach((port,i)=>{
    let pos=port.position;
    if(!pos&&model.id==='huawei-ne8000-f1a'){
     const x=i>=48?496+(i-48)%4*27:(i<24?18:254)+i%12*19.6;
     const bottom=i>=48?i>=52:i%24>=12;
     pos={x:x/600,y:bottom?.65:.35};
    }
    if(!pos&&port.box){
     const [x,y,w,h]=port.box;pos={x:(x+w/2)/100,y:(y+h/2)/100};
    }
    if(!pos&&frames[model.id]&&model.interfacePreset&&!model.id.endsWith('x8a')){
     const j=model.interfacePreset.groups.findIndex(g=>g.names.includes(port.name));
     if(j>=0){const names=model.interfacePreset.groups[j].names;pos=socketPosition(model.id,j,names.indexOf(port.name),names.length)}
    }
    bank.set(port.id,pos||{x:.08+.84*(i+.5)/ports.length,y:.5});
   });
  }
  banks.set(item.id,bank);
 }
 const top=exporting?47:5;
 for(const item of data.items)for(const link of item.patchLeads||[]){
  const a=rects.get(link.a.device),b=rects.get(link.b.device);if(!a||!b)continue;
  const side=link.path==='right'?1:-1;
  function endpoint(box,end){
   const pos=banks.get(end.device)?.get(end.port)||{x:side>0?.88:.12,y:.5};
   const x=box.x+box.w*pos.x,y=box.y+box.h*pos.y;
   const p={x,y,box,edge:box.x+(side>0?box.w:0),id:link.id};
   group(fans,[end.device,side,Math.round(pos.y*box.h/24)].join('/'),p);
   return p;
  }
  const p=endpoint(a,link.a),q=endpoint(b,link.b),same=a.rack===b.rack;
  const segment=(end,y)=>{
   const s={lo:Math.min(end.y,y)-5,hi:Math.max(end.y,y)+5,id:link.id};
   group(ducts,end.box.rack+'/'+side,s);return s;
  };
  p.segment=segment(p,same?q.y:top);
  q.segment=same?p.segment:segment(q,top);
  const run={p,q,link,side,same,lo:Math.min(p.edge,q.edge),hi:Math.max(p.edge,q.edge),id:link.id};
  runs.push(run);if(!same)cross.push(run);
 }
 let pitch=allocate(cross,exporting?10:13);
 for(const list of ducts.values())pitch=Math.min(pitch,allocate(list,11));
 for(const list of fans.values()){
  list.sort((a,b)=>Math.abs(a.x-a.edge)-Math.abs(b.x-b.edge));
  list.forEach((p,i)=>{p.tray=p.y+2+Math.min(1.9,7/list.length)*i});
 }
 return runs.map(({p,q,side,link,same,offset})=>{
  const rail=end=>end.edge+side*(3+end.segment.offset);
  const route=[[p.x,p.y],[p.x,p.tray],[rail(p),p.tray]];
  if(!same)route.push([rail(p),top+offset],[rail(q),top+offset]);
  route.push([rail(q),q.tray],[q.x,q.tray],[q.x,q.y]);
  return {p,q,side,link,path:rounded(route),stroke:Math.max(.58,Math.min(1.9,pitch*.72))};
 });
}
