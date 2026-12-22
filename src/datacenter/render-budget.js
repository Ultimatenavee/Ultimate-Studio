// Original/High/Ultra preserve native sharpness up to their DPR cap, regardless of viewport size.
// Pixel-area limits apply only to explicitly chosen Performance/Low profiles.
// Resolution budgets, not FPS guarantees. Native rAF follows the display/browser refresh.
export function pixelRatioBudget(quality,width,height,nativeRatio=1,scale=1){
 const profile={performance:[1,1.6e6],low:[.9,1.1e6],balanced:[1.5,Infinity],high:[1.75,Infinity],ultra:[2,Infinity]}[quality]||[1.5,Infinity];
 return Math.max(.35,Math.min(nativeRatio,profile[0],Math.sqrt(profile[1]/Math.max(1,width*height)))*scale);
}
// The rate the display really runs at, read from the frame clock itself. Late
// frames only lengthen intervals, so the quick quarter of them shows the true
// period. The best window wins: a slow scene never lowers the goal by itself.
export function displayPace(){
 const gaps=[];let last=0,best=60;
 return {
  sample(t){
   const gap=t-last;last=t;
   if(gap>2&&gap<50)gaps.push(gap);
   if(gaps.length<48)return;
   gaps.sort((a,b)=>a-b);
   best=Math.max(best,Math.min(360,Math.round(1000/gaps[12])));gaps.length=0;
  },
  pause(){last=0;},
  rate:()=>best
 };
}
// Resolution first, one step at a time, and back up again once there is room.
// The chosen quality only changes when mode is 'full', which is a user setting.
// Above 60 the picture stays at least 80% sharp: speed must not cost legibility.
export function adaptRenderBudget(quality,scale,fps,slowWindows,refresh=60,mode='full',state={}){
 const same={quality,scale,slowWindows:0};
 if(!fps||quality==='ultra'&&mode!=='full')return same;
 if(fps>=refresh*.93||fps>=refresh-3){
  if(scale>=1||(state.calm=(state.calm||0)+1)<(state.patience||3))return same;
  state.calm=0;state.raised=true;return {...same,scale:Math.min(1,scale/.92)};
 }
 state.calm=0;
 if(++slowWindows<2)return {quality,scale,slowWindows};
 // A step up that did not hold: wait longer before the next try.
 if(state.raised){state.patience=Math.min(48,(state.patience||3)*2);state.raised=false;}
 const floor=fps<Math.min(55,refresh*.9)?.65:.8;
 if(scale>floor+.01)return {quality,scale:Math.max(floor,scale*(fps<refresh*.7?.85:.92)),slowWindows:0};
 if(fps<35&&mode==='full'){const next=quality==='ultra'?'high':quality==='high'?'balanced':quality==='balanced'?'performance':'low';return {quality:next,scale:next===quality?scale:1,slowWindows:0};}
 return same;
}
