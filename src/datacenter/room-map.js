export function roomMap(area,boxes=[],flooded=false){
 const size=320,museum=area==='museum',name=museum?'Device Library 3D':'Datacenter';
 const point=(x,z)=>museum?{x:160+(x+26)*8,y:160+z*10}:{x:160+x*14,y:160+z*12};
 const unpoint=(x,y)=>museum?{x:(x-160)/8-26,z:(y-160)/10}:{x:(x-160)/14,z:(y-160)/12};
 const title='<text x="160" y="22" text-anchor="middle" fill="#fff" font-size="14">'+name+'</text>';
 let content='<rect x="24" y="36" width="272" height="248" fill="#344951"/><text x="160" y="304" text-anchor="middle" font-size="12" fill="#ffd581">↓ '+(museum?'Datacenter':'Device Library 3D')+'</text>';
 if(flooded){
  const start=point(museum?-45:9,museum?-4.9:-3),end=point(museum?-43:11,museum?7.1:9);
  content+='<rect x="'+start.x+'" y="'+start.y+'" width="'+(end.x-start.x)+'" height="'+(end.y-start.y)+'" fill="#349799" stroke="#74e7db" stroke-width="1.5"/>';
 }
 const marker='<g id="campusMapPlayer" visibility="hidden"><circle r="5" fill="#ffb46b" stroke="#fff" stroke-width="2"/><path d="M0-14 5-6-5-6Z" fill="#ffb46b"/></g>';
 for(const b of boxes){if(b.polygons){for(const poly of b.polygons)content+=`<polygon points="${poly.map(([x,z])=>{const p=point(x,z);return `${p.x},${p.y}`;}).join(' ')}" fill="#77928d" stroke="#c7d5c1" stroke-width=".3"/>`;continue;}const a=point(b.minX,b.minZ),c=point(b.maxX,b.maxZ);const x=Math.max(0,a.x),y=Math.max(30,a.y),w=Math.min(320,c.x)-x,h=Math.min(320,c.y)-y;if(w>0&&h>0)content+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#77928d" stroke="#c7d5c1" stroke-width=".3"/>`;}
 return {point,unpoint,zone:()=>area,svg:`<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="แผนที่ ${name}"><rect width="320" height="320" fill="#20333c"/>${content}${title}${marker}</svg>`};
}
