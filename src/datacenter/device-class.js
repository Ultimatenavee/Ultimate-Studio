// Phones and tablets, judged by how they are used and not by width alone.
// An iPad in landscape is wider than 800 px but shares a phone's thermal budget.
export function smallTouchDevice(){
 if(matchMedia('(max-width: 800px)').matches)return true;
 const agent=typeof navigator==='undefined'?'':navigator.userAgent||'';
 return matchMedia('(pointer: coarse)').matches||/Mobi|Android|iPhone|iPad|iPod/i.test(agent);
}
