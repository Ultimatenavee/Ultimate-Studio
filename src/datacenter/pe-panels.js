import {nokia} from './nokia-layout.js';
import {adapterSize} from './nokia-cards.js';
import {frames,cards,slotPosition,socketPosition} from './pe-boards.js';

// Normalised panel coordinates. Control board maintenance ports are visual
// hardware only and deliberately do not enter the service interface list.
export function panelLayout(id,i,sku){
 const slot=slotPosition(id,i),type=frames[id].control,card=cards[sku];
 const tall=!!slot.vertical;
 const holes=tall?[[.5,.026],[.5,.974]]:[[.035,.49],[.965,.49]];
 const cages=[],lamps=[],vents=[],levers=[];
 const ctrl=(x,y,kind,title,w,h)=>cages.push({x,y,kind,title,w,h,control:true});
 const led=(x,y,n,step,vertical=false)=>{for(let j=0;j<n;j++)lamps.push([x+(vertical?0:step*j),y+(vertical?step*j:0),j])};
 if(card?.placeholder||card?.pic&&!card.count)return {slot,holes,cages,lamps,vents,levers,tall};
 if(card?.face&&!card.count){
  if(card.face==='4s')for(let j=0;j<4;j++)ctrl(.353+.145*j,.524,'sfp','POS',14,10);
  return {slot,holes,cages,lamps,vents,levers,tall};
 }
 if(card?.count){
  const n=card.count;
  for(let k=0;k<n;k++){
   const p=socketPosition(id,i,k,n,sku);
   const x=.5+(p.x-slot.x)/slot.w,y=.5+(p.y-slot.y)/slot.h;
   if(card.pic){
    const port=card.ports[k],fast=port.connector==='QSFP28';
    cages.push({x,y,w:fast?19:11.4,h:fast?11:8,kind:'sfp',title:port.pic+' · P'+port.n});
    continue;
   }
   if(card.face){
    const copper=card.connector==='RJ45';
    cages.push({x,y,w:copper?15:n===2?19:n===10?12.8:14,h:copper?12:10.6,kind:copper?'rj':'sfp',title:String(k)});
    continue;
   }
   if(card.nokia&&card.ports){
    cages.push({x,y,...adapterSize(card.ports[k],slot.w*nokia[id].width,slot.h*nokia[id].height),kind:'sfp',title:String(k+1)});
    continue;
   }
   if(card.ports){
    const rows=n>40?3:2,cols=Math.ceil(n/rows);
    cages.push({x,y,w:Math.min(card.ports[k].connector.startsWith('Q')?18:13.8,327/cols),h:Math.min(11,40/rows),kind:'sfp',title:String(k+1)});
    continue;
   }
   if(card.nokia){
    cages.push({x,y,w:n===36?17:18,h:10,kind:'sfp',title:String(k+1)});
    continue;
   }
   const w=tall?(n===2?21:11.6):n===20?16.3:n===10?12.8:n===4?14.2:19;
   const h=tall?(n===2?63:16):n===20?11.9:10.6;
   cages.push({x,y,w,h,kind:'sfp',title:String(k)});
  }
  if(card.nokia||card.ports)return {slot,holes,cages,lamps,vents,levers,tall};
  if(type==='IPU'){
   led(.096,.295,2,.032);
   if(n<4){
    vents.push([.208,.214,.22,.59],[.61,.214,.144,.59]);
    if(n===1)ctrl(.835,.524,'cap','1',19,10.6);
   }else if(n===4)vents.push([.171,.22,.088,.5]);
   levers.push([.162,.943,.207],[.838,.943,.207]);
  }else if(type==='MPU'){
   vents.push([.114,.067,.673,.116],[.143,.82,.65,.09]);
   led(.895,.146,3,.022);
   levers.push([.12,.937,.144],[.88,.937,.144]);
  }else{
   led(.31,.099,3,.193);
   vents.push([.16,.122,.68,.035],[.16,.858,.68,.045]);
   levers.push([.51,.061,.065],[.51,.94,.065]);
  }
 }else if(card){
  if(type==='IPU'){
   const m8=frames[id].count===8;
   vents.push([.106,.2,.107,.57],[.369,.2,.103,.57]);
   led(.049,.323,6,.0098);
   const x=m8?.55:.658,y=m8?.44:.398;
   ctrl(x,y,'rj','ETH/OAM',14.6,11.8);
   ctrl(x+.046,y,'rj','CLK/TOD',14.6,11.8);
   ctrl(x+.099,y,m8?'rj':'sfp',m8?'ALM':'HP-GE',14.5,11.7);
   ctrl(m8?.743:.9,y,'usb','USB',13.5,6);
   ctrl(m8?.84:.943,y,'coax','CLK/TEST',7,7);
   if(!m8)for(let j=0;j<2;j++)ctrl(.816+j*.045,.61,'cap','GE'+j,13,9);
   levers.push([.147,.938,.22],[.853,.938,.22]);
  }else if(type==='MPU'){
   // Huawei X Series Hardware Guide, fig. 3-73 and table 3-98.
   vents.push([.081,.14,.083,.53]);
   const columns=[['FSP0','FSP1'],['SFP+2','SFP+3'],['SFP+0','SFP+1'],['ETH','CONSOLE'],['CLK','TOD'],['HP-GE','USB'],['485','ALM IN']];
   columns.forEach((names,n)=>names.forEach((name,j)=>{
    const kind=name==='USB'?'usb':name.startsWith('SFP')||name==='HP-GE'?'sfp':'rj';
    ctrl(.221+n*.095,.329+j*.336,kind,name,14,kind==='usb'?6:11.6);
   }));
   ctrl(.882,.612,'coax','CLK/TEST',6,6);led(.856,.289,4,.017);
   levers.push([.141,.921,.197],[.859,.921,.197]);
  }else{
   led(.28,.162,4,.018,true);vents.push([.16,.106,.68,.034],[.14,.742,.72,.131]);
   ctrl(.5,.3,'cap','CF',17,53);
   for(let k=0;k<4;k++)ctrl(.5,.42+.075*k,k<2?'rj':'sfp',['CONSOLE','ETH','CLK 0','CLK 1'][k],14,16);
   ctrl(.5,.687,'usb','USB',13,6);
   levers.push([.51,.062,.065],[.51,.94,.065]);
  }
 }
 return {slot,holes,cages,lamps,vents,levers,tall};
}
