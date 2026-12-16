import assert from 'node:assert/strict';
import {service,arrival,guideDoor,onPlatform} from '../station/src/boarding.ts';

let front=service(0).front;
for(let frame=1;frame<=Math.ceil((arrival+3)*60);frame++){
 const s=service(frame/60);
 assert(s.front>=front&&s.front<=62.5);
 if(s.open>0)assert.equal(s.speed,0);
 if(s.speed>0)assert.equal(s.open,0);
 front=s.front;
}
assert.equal(service(arrival).open,0);
assert(service(arrival+1).open>0&&service(arrival+1).open<1);
const stopped=service(arrival+2);
assert.deepEqual(stopped,{front:62.5,speed:0,open:1});
const trainDoors=Array.from({length:12},(_,i)=>[-7.5,-2.5,2.5,7.5].map(d=>stopped.front-10-i*20+d)).flat();
for(let z=-50;z<=50;z+=5){
 assert(trainDoors.includes(z),'gate at '+z+' must match a train door');
 assert.equal(onPlatform(-5.2,z,false),-3.433);
 assert.equal(onPlatform(-5.2,z,true),-5.2);
 assert.equal(onPlatform(-5.2,z+.7,true),-3.433);
 assert.equal(onPlatform(5,z,true),3.433);
}
console.log('PASS Mo Chit deceleration, gate timing and alignment of all 21 boarding points.');

// The original start angle is slightly off axis. Holding A from spawn
// should still pass through the opening centred on z=10.
for(const dt of [1/144,1/60,.072]){
 let x=2.36,z=10.26
 for(let t=0;t<5;t+=dt){
  const step=1.69*dt
  const next=x-Math.cos(.046)*step
  z=guideDoor(next,z+Math.sin(.046)*step,z,true)
  x=onPlatform(next,z,true)
 }
 assert(x< -4.99&&Math.abs(z-10)<.45)
}
