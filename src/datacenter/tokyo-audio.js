// Tokyo Platform (norio, MIT) heel, toe and splash envelopes adapted to UTS.
// Only measured ground displacement drives the steps. The app has its own mute.
import {crossingScore} from './tokyo-score.js';
export function createFootsteps(button,signal){
 const key='uts.walk.sound';
 let ctx,out,noise,puddles,loading,side=1,count=0,splashes=0,futureRoom=false,callTimer,breeze,enabled=true,retries=0;
 const recent=[],Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
 try{enabled=localStorage.getItem(key)!=='off'}catch{}
 function sync(){
  button.hidden=!Audio;
  button.title=enabled?'ปิดเสียงทั้งหมด':'เปิดเสียงทั้งหมด';
  button.setAttribute('aria-label',button.title);
  button.setAttribute('aria-pressed',String(enabled));
  button.textContent=enabled?'🔊':'🔇';
  if(out)out.gain.setTargetAtTime(enabled&&!document.hidden ? .32 : 0,ctx.currentTime,.014);
 }
 function wake(e){
  if(!Audio||!enabled||signal.aborted||document.hidden||e?.target===button)return;
  if(!ctx){
   try{ctx=new Audio()}catch{return}
   out=ctx.createGain();out.connect(ctx.destination);
   noise=ctx.createBuffer(1,Math.ceil(.42*ctx.sampleRate),ctx.sampleRate);
   const data=noise.getChannelData(0);
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
   sync();
  }
  if(futureRoom&&!callTimer)season(2126);
  if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
 }
 let cue,voice,runId=0,crossings=0;
 function prepare(){
  if(!enabled||!ctx||!globalThis.OfflineAudioContext)return;
  cue??=crossingScore().catch(()=>null);
 }
 function stopCrossing(){
  runId++;
  if(!voice)return;
  const {source,level}=voice,now=ctx.currentTime;
  level.gain.cancelScheduledValues(now);level.gain.setTargetAtTime(0,now,.012);
  source.stop(now+.06);voice=null;
 }
 function crossing(start){
  stopCrossing();
  if(!start||!enabled||!ctx||document.hidden)return;
  prepare();
  const token=runId;
  cue?.then(buffer=>{
   const elapsed=Math.max(0,(performance.now()-start)/1000);
   if(!buffer||token!==runId||signal.aborted||document.hidden||!enabled||elapsed>=buffer.duration-.1)return;
   const source=ctx.createBufferSource(),level=ctx.createGain(),now=ctx.currentTime;
   source.buffer=buffer;source.connect(level).connect(out);
   level.gain.setValueAtTime(0,now);
   level.gain.linearRampToValueAtTime(.83,now+.018);
   level.gain.setTargetAtTime(0,now+Math.max(.02,7.57-elapsed),.085);
   source.onended=()=>{source.disconnect();level.disconnect();if(voice?.source===source)voice=null};
   source.start(now,elapsed);voice={source,level};crossings++;
  });
 }
 function loadWet(){
  if(loading||puddles||signal.aborted||!ctx||!enabled||!futureRoom)return;
  loading=fetch('assets/datacenter/tokyo/puddles.wav',{signal}).then(r=>{
   if(!r.ok)throw Error(String(r.status));
   return r.arrayBuffer();
  }).then(b=>ctx.decodeAudioData(b)).then(b=>{puddles=b}).catch(()=>{
   loading=null;
   if(++retries<=2&&!signal.aborted)setTimeout(loadWet,600*retries);
  });
 }
 function hit(dest,hz,delay,volume,length,q){
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),env=ctx.createGain();
  source.buffer=noise;filter.type='bandpass';filter.frequency.value=hz*(.96+.08*Math.random());filter.Q.value=q;
  const at=ctx.currentTime+delay;
  env.gain.setValueAtTime(.00001,at);env.gain.linearRampToValueAtTime(volume,at+.006);
  env.gain.exponentialRampToValueAtTime(.00001,at+length);
  source.connect(filter).connect(env).connect(dest);
  source.start(at,Math.random()*.15,length);
 }
 function splash(dest,wet,speed){
  const choices=[0,1,2,3,4,5,6,7,8].filter(i=>!recent.includes(i)),slot=choices[Math.floor(Math.random()*choices.length)];
  recent.push(slot);if(recent.length>4)recent.shift();
  const source=ctx.createBufferSource(),level=ctx.createGain(),length=puddles.duration/9;
  source.buffer=puddles;source.playbackRate.value=.85+.049*speed+.09*Math.random();
  level.gain.value=wet*Math.pow(speed/1.69,.61);
  source.connect(level).connect(dest);source.start(ctx.currentTime,slot*length,length);
  splashes++;
 }
 // The station's short glissandi move between quiet stereo positions.
 function birds(){
  if(!futureRoom||signal.aborted)return;
  callTimer=setTimeout(birds,6000+Math.random()*9000);
  if(!enabled||ctx.state!=='running'||document.hidden||document.querySelector('dialog[open]'))return;
  const now=ctx.currentTime,base=1750+Math.random()*990,pan=ctx.createStereoPanner?.();
  if(pan){pan.pan.value=Math.random()*1.75-.875;pan.connect(out)}
  const notes=Math.random()<.5?[1,1.17,.91]:[.87,1.14,1.08,1.22,.97];
  notes.forEach((ratio,i)=>{
   const t=now+i*.164,pitch=base*ratio,bird=ctx.createOscillator(),g=ctx.createGain();
   bird.frequency.setValueAtTime(pitch*.83,t);
   bird.frequency.exponentialRampToValueAtTime(pitch*1.07,t+.052);
   bird.frequency.exponentialRampToValueAtTime(pitch*(i%2?.76:.97),t+.141);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.019*(1-.095*i),t+.032);
   g.gain.exponentialRampToValueAtTime(.0001,t+.142);
   bird.connect(g).connect(pan||out);bird.start(t);bird.stop(t+.15);
  });
 }
 function season(year){
  futureRoom=year===2126;
  clearTimeout(callTimer);callTimer=null;
  if(!ctx||!enabled)return;
  if(futureRoom){
   loadWet();callTimer=setTimeout(birds,4500);
   if(!breeze){
    const air=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
    air.buffer=noise;air.loop=true;air.playbackRate.value=.4;
    filter.type='lowpass';filter.frequency.value=430;
    breeze=ctx.createGain();breeze.gain.value=0;
    air.connect(filter).connect(breeze).connect(out);air.start();
   }
  }
  if(breeze)breeze.gain.setTargetAtTime(futureRoom ? .054 : 0,ctx.currentTime,.34);
 }
 function stride(speed,future,proximity){
  if(!enabled||ctx?.state!=='running'||document.hidden)return;
  count++;side*=-1;
  const dest=ctx.createStereoPanner?.()||out;
  if(dest!==out){dest.pan.value=.12*side;dest.connect(out)}
  const wet=future&&puddles?Math.max(.25,.97-proximity*.107):0,dry=speed*(1-wet);
  hit(dest,168,0,(1.18-.41*wet)*speed,.21,3);
  if(wet)splash(dest,wet,speed);
  hit(dest,980,.016,.195*dry,.126,1);
  hit(dest,future?2450:3640,.082,.086*dry,.19,.6);
  if(future)for(let i=0;i<4;i++)hit(dest,1860+Math.random()*4160,.018*i+Math.random()*.02,.058*dry,.024+.08*Math.random(),1.5);
 }
 button.onclick=()=>{
  enabled=!enabled;if(!enabled)stopCrossing();
  try{localStorage.setItem(key,enabled?'on':'off')}catch{}
  sync();wake();season(futureRoom?2126:2026);
 };
 for(const type of ['keydown','pointerdown','touchend'])window.addEventListener(type,wake,{signal,capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCrossing();sync()},{signal});
 signal.addEventListener('abort',()=>{stopCrossing();clearTimeout(callTimer);ctx?.close().catch(()=>{})},{once:true});
 sync();
 return {stride,season,prepare,crossing,stats:()=>({crossings,playing:!!voice,enabled,state:ctx?.state||'idle',count,splashes,water:!!puddles})};
}
