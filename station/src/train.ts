import * as T from 'three'
import { ball, box, label, paint, rod, slab } from './parts'
import { group, rect, sheet, txt } from './stationArt'
import { batchScene } from './batch'
import { compressCanvases } from './compress'
import { lightMaterials } from './materials'
import { carDoors, nose, trainLength } from './daylight'
import { isMobile } from './device'
import {
  Panel, grid, grow, lay, put, reveal, roundedRect, steps,
  type P2, type Surface, type Zone
} from './shell'

// Metres. The car body is a thin curved skin with real door and window
// openings, an inner lining 10 cm behind it, and sliding leaves in between.
const half=1.426          // side sheet, before the slight barrel of the body
const long=9.755          // half length of one body shell
const cant=2.3            // where the sides turn into the roof
const crown=.415          // roof rise above that line
const doorsAt=[-7.5,-2.5,2.5,7.5]
const baysAt=[-5,0,5]
const slide=.64
const count=trainLength/20
// Cars that never come to rest beside the platform keep the same shell, but
// their furniture is only seen as a blur through the glass.
const furnished=isMobile?4:6

const steel=paint(0xc6c8c4,.3,.8)
const satin=paint(0xd6d8d3,.4,.6)
const trim=paint(0xdadcd8,.2,.9)
const shade=paint(0x747a7a,.5,.6)
const seam=paint(0x8d9291,.4,.7)
const rubber=paint(0x15191a,.6,0)
const enamel=paint(0xe3e1d4,.3,.1)
const lining=paint(0xd9d5c9,.5,0)
const screen=paint(0xcfc8bb,.4,0)
const ceiling=paint(0xe6e3da,.6,0)
const orange=paint(0xdf5412,.4,.1)
const dark=paint(0x2b2d2e,.7,.4)
const iron=paint(0x3b3a38,.8,.4)
const roofing=paint(0xa9aca8,.6,.3)
const gloss=paint(0x0b0d0e,.1,.2)
const vinyl=paint(0xb7ab97,.5,0)
const aisle=paint(0xc8bda9,.4,0)
const doorway=paint(0x8f877a,.6,0)
const caution=paint(0xf0b90f,.5,0)
const cushion=[paint(0x9c4a35,.9,0),paint(0x94432f,.9,0),paint(0xa2503a,.9,0)]
const priority=[paint(0x355c7a,.9,0),paint(0x2f5470,.9,0),paint(0x3c6584,.9,0)]
const strapBelt=paint(0xb9b4a6,.7,0)
const strapRing=paint(0xf4f1e6,.4,0)
const porcelain=paint(0xd9d2c2,.3,0)
const tube=paint(0xfff6df,.5,0,1.9)
const lampLit=paint(0xffefc5,.2,.2,6.3)
const lampOff=paint(0xb9bdb9,.1,.5)
const tailLit=paint(0xcb2208,.2,.2,3)
const tailOff=paint(0x5a0f08,.2,.2)
const console=paint(0x9fd6c9,.4,0,.9)

const pane=new T.MeshStandardMaterial({
  color:0x71807d,roughness:.05,metalness:.6,transparent:true,opacity:.3,depthWrite:false
})
pane.userData.finish='glass'

const bulge=(y:number)=>y>1.2 ? .026-.058*((y-1.2)/1.1)**2 : y<.3 ? .026-.034*((.3-y)/.5)**2 : .026
// Side panels run along local x. Inward facing panels mirror x, so each
// surface keeps its normal on the side it is seen from.
const outward=(depth:number):Surface=>(x,y)=>[x,y,bulge(y)-depth]
const inward=(depth:number):Surface=>(x,y)=>[-x,y,bulge(y)-depth]
const wall:Surface=(x,y)=>[-x,y,-.078]
const mirror=(shape:P2[])=>shape.map(([x,y]):P2=>[-x,y]).reverse()

const bend=isMobile?2:3
const doorShape=(x:number)=>roundedRect(x-.65,.02,x+.65,1.95,.045,1)
const leafWindow=(x:number)=>roundedRect(x-.212,.88,x+.212,1.8,.085,bend)
const bayWindows=(x:number)=>[roundedRect(x-1.14,.82,x+.35,1.84,.085,bend),roundedRect(x+.42,.82,x+1.14,1.84,.085,bend)]
const endWindow=(sign:number)=>roundedRect(sign*8.975-.4,.82,sign*8.975+.4,1.84,.085,bend)
const strip=(y0:number,y1:number):P2[]=>[[-12,y0],[12,y0],[12,y1],[-12,y1]]

function columns() {
  const at=[-long,long]
  for(const x of doorsAt)at.push(x-.72,x+.72)
  for(const x of baysAt)at.push(x-1.2,x+1.2)
  return at.sort((a,b)=>a-b)
}
const skinCells=grid(columns(),[-.2,.05,.3,1.2,1.6,1.95,cant])
const wallCells=grid(columns(),[.02,2])

// Every car shares these side panels. Only signs and furniture differ.
function sidePanels() {
  const windows=[...baysAt.flatMap(bayWindows),endWindow(-1),endWindow(1)]
  const doors=doorsAt.map(doorShape)
  const skin=new Panel(outward(0)),band=new Panel(outward(0)),glazing=new Panel(outward(.03))
  const gasket=new Panel(outward(0),.004),portal=new Panel(outward(0),.005)
  lay(skinCells,skin,[
    ...windows.map((shape):Zone=>({shape,panel:glazing})),
    ...doors.map((shape):Zone=>({shape})),
    ...windows.map((shape):Zone=>({shape:grow(shape,.024),panel:gasket})),
    ...doors.map((shape):Zone=>({shape:grow(shape,.03),panel:portal})),
    {shape:strip(.35,.57),panel:band},{shape:strip(2.185,2.225),panel:band}
  ])
  const inner=new Panel(wall),frame=new Panel(wall,.006),jamb=new Panel(wall,.006)
  lay(wallCells,inner,[
    ...windows.map((shape):Zone=>({shape:mirror(shape)})),
    ...doors.map((shape):Zone=>({shape:mirror(shape)})),
    ...windows.map((shape):Zone=>({shape:grow(mirror(shape),.034),panel:frame})),
    ...doors.map((shape):Zone=>({shape:grow(mirror(shape),.028),panel:jamb}))
  ])
  const inside:Surface=(x,y)=>[x,y,-.078]
  const parts:[T.Material,T.BufferGeometry][]=[
    [steel,skin.geometry()],[orange,band.geometry()],[pane,glazing.geometry()],[rubber,gasket.geometry()],
    [trim,portal.geometry()],[lining,inner.geometry()],[satin,frame.geometry()],[satin,jamb.geometry()]
  ]
  for(const shape of windows) {
    parts.push([rubber,reveal(shape,outward(0),outward(.034))],[satin,reveal(shape,outward(.034),inside)])
  }
  for(const shape of doors) {
    parts.push([rubber,reveal(shape,outward(0),outward(.033))],[satin,reveal(shape,outward(.069),inside)])
  }
  const arc=steps(0,1,isMobile?6:8)
  const outer=new Panel((x,t)=>{
    const c=Math.cos(t*Math.PI/2),s=Math.sin(t*Math.PI/2),p=2/2.6
    return [x,cant+crown*Math.max(0,s)**p,-half+(half+bulge(cant))*Math.max(0,c)**p]
  })
  lay(grid([-long,long],arc),outer)
  const under=new Panel((x,t)=>{
    const c=Math.cos(t*Math.PI/2),s=Math.sin(t*Math.PI/2)
    return [-x,1.99+.26*Math.max(0,s)**.72,-half+(half-.078)*Math.max(0,c)**.72]
  })
  lay(grid([-9.7,9.7],arc),under)
  parts.push([roofing,outer.geometry()],[ceiling,under.geometry()])
  return parts
}

// One sliding leaf, with its window, seen from the platform and from the seats.
function leafPanels(d:number) {
  const x=.325*d,shape=leafWindow(x)
  const area:P2[]=[[x-.32,.03],[x+.32,.03],[x+.32,1.94],[x-.32,1.94]]
  const cells=grid([x-.33,x+.33],[.03,.3,1.2,1.6,1.95])
  const face=new Panel(outward(.034)),band=new Panel(outward(.034)),ring=new Panel(outward(.034),.004),glass=new Panel(outward(.05))
  lay(cells,null,[{shape,panel:glass},{shape:grow(shape,.022),panel:ring},{shape:clampBand(area),panel:band},{shape:area,panel:face}])
  const back=new Panel(inward(.066)),tape=new Panel(inward(.066),.001),ringIn=new Panel(inward(.066),.004)
  const from=d>0?-.034:.006
  lay(grid([-x-.33,-x+.33],[.03,1.2,1.95]),null,[
    {shape:mirror(shape)},{shape:grow(mirror(shape),.022),panel:ringIn},
    {shape:[[from,.03],[from+.028,.03],[from+.028,1.94],[from,1.94]],panel:tape},{shape:mirror(area),panel:back}
  ])
  return [
    [steel,face.geometry()],[orange,band.geometry()],[rubber,ring.geometry()],[pane,glass.geometry()],
    [satin,back.geometry()],[caution,tape.geometry()],[rubber,ringIn.geometry()],
    [rubber,reveal(shape,outward(.034),outward(.066))],
    [satin,reveal([...area].reverse(),outward(.034),outward(.066))]
  ] as [T.Material,T.BufferGeometry][]
}
function clampBand(area:P2[]):P2[] {
  const xs=area.map(p=>p[0]),a=Math.min(...xs),b=Math.max(...xs)
  return [[a,.35],[b,.35],[b,.57],[a,.57]]
}

// A padded block: flat faces joined by one soft bevel (44 triangles).
const pads=new Map<string,T.BufferGeometry>()
function pad(parent:T.Object3D,material:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,r:number,rx=0) {
  const key=[w,h,d,r].join('/')
  let g=pads.get(key)
  if(!g) {
    const p:number[]=[],n:number[]=[],index:number[]=[],size=[w/2,h/2,d/2]
    const at=(axis:number,s:number[])=>{
      for(let k=0;k<3;k++) {
        p.push(s[k]*(size[k]-(k===axis?0:r)))
        n.push(k===axis?s[k]:0)
      }
      return p.length/3-1
    }
    const ids=new Map<string,number>()
    const signs=[-1,1].flatMap(a=>[-1,1].flatMap(b=>[-1,1].map(c=>[a,b,c])))
    for(let axis=0;axis<3;axis++)for(const s of signs)ids.set(axis+s.join(),at(axis,s))
    const face=(list:[number,number[]][])=>{
      const v=list.map(([axis,s])=>ids.get(axis+s.join())!)
      const q=(i:number)=>new T.Vector3().fromArray(p,v[i]*3)
      const outward=q(1).sub(q(0)).cross(q(2).sub(q(0))).dot(q(0).add(q(2)))>0
      for(let i=1;i<v.length-1;i++)index.push(v[0],outward?v[i]:v[i+1],outward?v[i+1]:v[i])
    }
    const point=(axis:number,a:number,b:number,sa:number,sb:number,s:number)=>{
      const out=[0,0,0];out[axis]=s;out[a]=sa;out[b]=sb
      return out
    }
    for(let axis=0;axis<3;axis++) {
      const a=(axis+1)%3,b=(axis+2)%3
      for(const s of [-1,1])face([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[axis,point(axis,a,b,u,v,s)]))
      for(const u of [-1,1])for(const v of [-1,1])face([
        [a,point(axis,a,b,u,v,-1)],[a,point(axis,a,b,u,v,1)],[b,point(axis,a,b,u,v,1)],[b,point(axis,a,b,u,v,-1)]
      ])
    }
    for(const s of signs)face([[0,s],[1,s],[2,s]])
    g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2))
    g.setIndex(index)
    pads.set(key,g)
  }
  const mesh=put(parent,material,g)
  mesh.position.set(x,y,z)
  mesh.rotation.x=rx
}

const poles=new Map<string,T.BufferGeometry>()
function pole(parent:T.Object3D,x:number,points:[number,number][]) {
  const key=points.join()
  if(!poles.has(key)) {
    const path=new T.CatmullRomCurve3(points.map(([y,z])=>new T.Vector3(0,y,z)),false,'catmullrom',.3)
    poles.set(key,new T.TubeGeometry(path,isMobile?5:8,.0165,isMobile?5:7))
  }
  put(parent,trim,poles.get(key)!).position.x=x
}

// A flat board standing across the car, such as the screen beside a seat.
function board(parent:T.Object3D,material:T.Material,shape:P2[],x:number,thick:number) {
  const right=new Panel((u,y)=>[x+thick/2,y,-u]),left=new Panel((u,y)=>[x-thick/2,y,u])
  right.add(shape)
  left.add(mirror(shape))
  put(parent,material,right.geometry())
  put(parent,material,left.geometry())
  put(parent,material,reveal([...shape].reverse(),(u,y)=>[x+thick/2,y,-u],(u,y)=>[x-thick/2,y,-u]))
}

const handle=(()=>{
  if(isMobile)return new T.TorusGeometry(.055,.008,5,3).rotateZ(Math.PI/2)
  const points:T.Vector3[]=[]
  for(let k=0;k<3;k++)for(const t of [-.26,0,.26]) {
    const a=Math.PI/2+k*Math.PI*2/3+t,r=t?.0565:.06
    points.push(new T.Vector3(r*Math.cos(a),r*Math.sin(a),0))
  }
  return new T.TubeGeometry(new T.CatmullRomCurve3(points,true,'catmullrom',.35),9,.0078,4,true)
})()

function screens() {
  const led=(w:number,h:number,draw:(c:CanvasRenderingContext2D)=>void)=>label(w,h,c=>{
    rect(c,'#0b1010',0,0,w,h)
    draw(c)
    for(let j=0;j<w;j+=4)rect(c,'#0403028c',j,0,1,h)
    for(let j=0;j<h;j+=4)rect(c,'#04030277',0,j,w,1)
  },1.65)
  const destination=led(800,140,c=>{
    rect(c,'#ce4611',11,10,284,120)
    txt(c,'ด่วน',152,62,75,'white')
    txt(c,'ขบวนพิเศษ',151,112,30,'white')
    txt(c,'ศูนย์ข้อมูล',550,54,72,'#fff2c9',700,undefined,465)
    txt(c,'ปลายทาง',544,112,33,'#ffedcc')
  })
  const notice=label(256,160,c=>{
    rect(c,'#fffaf2',0,0,256,160)
    rect(c,'#2c576d',0,0,256,60)
    txt(c,'ที่นั่งพิเศษ',128,33,47,'#fffaf2')
    txt(c,'โปรดเอื้อเฟื้อ',128,83,26)
    for (let i=0;i<4;i++){
      rect(c,'#245470',18+i*57,105,49,49,7)
      txt(c,'♿',42+i*57,132,31,'white')
    }
  })
  const number=label(256,88,c=>{
    rect(c,'#111517',0,0,256,88)
    txt(c,'๑๗๑๘',128,45,62,'#fc7d32')
  },1.65)
  const mind=label(128,160,c=>{
    rect(c,'#fdfbf2',0,0,128,160,10)
    rect(c,'#d5281c',0,0,128,42,10)
    rect(c,'#d5281c',0,20,128,22)
    txt(c,'ระวัง',64,23,31,'white')
    rect(c,'#f0b90f',20,52,88,60,6)
    rect(c,'#3a3f41',26,58,34,48,4)
    rect(c,'#3a3f41',68,58,34,48,4)
    txt(c,'ประตูปิด',64,134,28,'#1c2224')
  })
  const next=label(512,128,c=>{
    rect(c,'#f7f7f1',0,0,512,128)
    rect(c,'#d9480f',0,0,132,128)
    txt(c,'ถัดไป',66,40,34,'white')
    txt(c,'Next',66,88,28,'white',600)
    txt(c,'ศูนย์ข้อมูล',318,48,62,'#14202a',700,undefined,350)
    txt(c,'Datacenter',318,102,30,'#3a4a55',600)
  },.75)
  const route=label(512,128,c=>{
    rect(c,'#10202b',0,0,512,128)
    rect(c,'#dfe6e4',36,58,440,9)
    rect(c,'#ee6a22',36,58,146,9)
    const stops=['ห้าแยก','หมอชิต','สะพานควาย','ศูนย์ข้อมูล']
    stops.forEach((name,i)=>{
      const x=36+i*146.6
      c.fillStyle=i===1?'#ffcf47':'#ffffff'
      c.beginPath();c.arc(x,62,i===1?14:10,0,7);c.fill()
      txt(c,name,Math.max(48,Math.min(452,x)),i%2?101:26,25,'white',600)
    })
  },.75)
  const poster=(bg:string,accent:string,big:string,small:string,note:string)=>label(512,256,c=>{
    const g=c.createLinearGradient(0,0,512,256)
    g.addColorStop(0,bg);g.addColorStop(1,accent)
    c.fillStyle=g;c.fillRect(0,0,512,256)
    c.fillStyle='#ffffff22'
    for(let i=0;i<5;i++){c.beginPath();c.arc(420+i*9,58+i*11,96-i*16,0,7);c.fill()}
    txt(c,big,240,96,72,'white',700,undefined,440)
    txt(c,small,240,160,34,'#fff6dc',600,undefined,440)
    rect(c,'#ffffffe6',0,204,512,52)
    txt(c,note,256,231,27,'#1b262c',600,undefined,480)
  })
  const posters=[
    poster('#0d5c63','#44a1a0','เที่ยวสวนรถไฟ','ปั่นจักรยานรับลมเช้า','เดินจากสถานี 10 นาที'),
    poster('#8f2d1b','#e07a2f','กาแฟเย็นหมอชิต','หอมเข้มทุกเที่ยวรถ','พบกันที่ตู้กดบนชานชาลา'),
    poster('#233a73','#7a6fd0','คืนดูดาว ๒๑๒๖','นิทรรศการหลุมดำ','ปลายชานชาลาทั้งสองด้าน'),
    poster('#26533a','#8fae3c','ตลาดต้นไม้จตุจักร','ไม้ใบ ไม้น้ำ กล้วยไม้','เปิดทุกวันพุธและพฤหัส')
  ]
  return {destination,notice,number,mind,next,route,posters}
}
type Art=ReturnType<typeof screens>

function bogie(g:T.Group,z:number,full:boolean) {
  const b=group(g,0,0,z)
  for(const k of [-1,1]) {
    const dz=k*1.05
    rod(b,iron,-.8,-.68,dz,.8,-.68,dz,.075,8)
    if(!full)for(const s of [-1,1])rod(b,shade,s*.515,-.68,dz,s*.64,-.68,dz,.416,14)
    else for(const s of [-1,1]) {
      rod(b,shade,s*.515,-.68,dz,s*.64,-.68,dz,.416,24)
      rod(b,trim,s*.5,-.68,dz,s*.515,-.68,dz,.445,24)
      rod(b,iron,s*.638,-.68,dz,s*.646,-.68,dz,.31,20)
      rod(b,dark,s*.646,-.68,dz,s*.7,-.68,dz,.12,12)
      slab(b,iron,s*.96,-.67,dz,.22,.27,.33,.05)
      rod(b,shade,s*1.07,-.67,dz,s*1.095,-.67,dz,.1,12)
      for(let j=0;j<4;j++)rod(b,dark,s*.96,-.52+.045*j,dz,s*.96,-.498+.045*j,dz,.085,8)
    }
  }
  for(const s of [-1,1]) {
    box(b,iron,s*.96,-.43,0,.17,.15,2.5)
    if(!full)continue
    slab(b,iron,s*.96,-.57,0,.17,.2,1.0,.05)
    rod(b,rubber,s*.9,-.36,0,s*.9,-.2,0,.25,18)
    rod(b,shade,s*1.05,-.47,-.42,s*1.05,-.24,.38,.03,8)
  }
  box(b,iron,0,-.42,0,1.9,.16,.46)
}

function underframe(g:T.Group,i:number,full:boolean) {
  box(g,dark,0,-.1,0,2.6,.2,19.4)
  for(const s of [-1,1])box(g,iron,s*1.36,-.25,0,.08,.14,19.4)
  for(const z of [-6.67,6.67])bogie(g,z,full)
  const kit=[[-3.75,1.5,.5],[-1.95,1.6,.6],[0,1.9,.52],[2.05,1.7,.6],[3.8,1.3,.44]]
  for(const s of [-1,1])for(const [k,[z,w,h]] of kit.entries()) {
    const y=-.26-h/2,x=s*1.02
    box(g,(k+i)%2?shade:iron,x,y,z,.6,h,w)
    if(!full)continue
    box(g,dark,x+s*.302,y,z,.008,h*.76,w*.86)
    if((k+i)%2)for(let j=0;j<5;j++)box(g,shade,x+s*.309,y-h*.27+j*h*.135,z,.012,.02,w*.74,0,0,s*.5)
    else {
      box(g,iron,x+s*.306,y,z,.012,h*.62,w*.74)
      for(const t of [-1,1])box(g,trim,x+s*.314,y+h*.2,z+t*w*.3,.012,.05,.028)
    }
  }
  for(const x of [-.25,.28])rod(g,shade,x,-.52,-2.7,x,-.52,2.2,.16,14)
  for(const s of [-1,1])rod(g,rubber,s*.62,-.24,-9.6,s*.62,-.24,9.6,.026,6)
}

function roofGear(g:T.Group,power:boolean,full:boolean) {
  slab(g,satin,0,2.79,0,1.86,.24,4.7,.07)
  box(g,shade,0,2.912,0,1.62,.02,4.4)
  if(full)for(const z of [-1.35,1.35]) {
    rod(g,dark,0,2.915,z,0,2.93,z,.52,24)
    rod(g,iron,0,2.93,z,0,2.938,z,.13,12)
    for(let j=0;j<4;j++)box(g,shade,0,2.936,z,1.02,.007,.014,0,j*Math.PI/4)
  }
  if(full)for(const s of [-1,1])for(let j=-9;j<=9;j++)box(g,dark,s*.925,2.785,j*.225,.02,.13,.15)
  for(const z of [-7.4,7.4])slab(g,roofing,0,2.72,z,.7,.09,.95,.03)
  rod(g,dark,.52,2.705,-9.4,.52,2.705,9.4,.022,6)
  if(!power)return
  for(const s of [-1,1])for(const z of [5.05,6.55]) {
    for(let j=0;j<4;j++)rod(g,porcelain,s*.62,2.68+j*.034,z,s*.62,2.7+j*.034,z,j%2?.06:.045,10)
  }
  for(const s of [-1,1])box(g,iron,s*.62,2.835,5.8,.06,.05,1.75)
  for(const z of [5.05,6.55])box(g,iron,0,2.835,z,1.3,.05,.06)
  rod(g,iron,-.28,2.87,6.5,.28,2.87,6.5,.05,10)
  rod(g,iron,0,2.88,6.5,0,3.42,5.32,.045,10)
  for(const s of [-1,1])rod(g,iron,s*.08,3.42,5.32,s*.42,3.93,6.16,.022,8)
  rod(g,shade,.1,2.86,6.2,.05,3.38,5.24,.014,6)
  rod(g,iron,-.12,3.42,5.32,.12,3.42,5.32,.04,10)
  for(const k of [-1,1]) {
    rod(g,dark,-.5,3.97,6.16+k*.14,.5,3.97,6.16+k*.14,.02,8)
    for(const s of [-1,1])rod(g,dark,s*.5,3.97,6.16+k*.14,s*.79,3.86,6.16+k*.14,.018,8)
  }
  for(const s of [-1,1])rod(g,iron,s*.42,3.945,6.0,s*.42,3.945,6.32,.018,6)
}

function bench(side:T.Group,x:number,seats:number,colors:T.Material[],full:boolean,ends=[-1,1]) {
  const w=seats*.448
  box(side,shade,x,.2,-.235,w,.3,.29)
  box(side,dark,x,.1,-.383,w-.1,.06,.006)
  box(side,satin,x,.365,-.335,w,.03,.47)
  if(!full) {
    pad(side,colors[0],x,.42,-.345,w,.095,.47,.035,.05)
    pad(side,colors[0],x,.69,-.165,w,.44,.085,.034,.14)
    return
  }
  for(let i=0;i<seats;i++) {
    const at=x+(i-(seats-1)/2)*.448,color=colors[i%colors.length]
    pad(side,color,at,.425,-.348,.444,.1,.472,.036,.05)
    pad(side,color,at,.69,-.168,.444,.45,.09,.034,.14)
    pad(side,color,at,.8,-.18,.36,.17,.09,.034,.14)
  }
  for(const d of ends) {
    const at=x+d*(w/2+.03)
    board(side,screen,roundedRect(.1,.31,.585,1.27,.15,4),at,.032)
    board(side,pane,roundedRect(.12,1.27,.5,1.6,.05,2),at,.01)
    pole(side,at,[[.4,-.6],[1.18,-.62],[1.6,-.52],[2.12,-.5]])
  }
  if(seats>4)pole(side,x,[[.4,-.58],[1.08,-.645],[1.7,-.53],[2.15,-.5]])
  // Luggage rack: a front bar, four thin rods and a bracket at each end.
  for(const z of [-.14,-.2,-.26,-.32])rod(side,trim,x-w/2,1.89,z,x+w/2,1.89,z,.006,6)
  rod(side,trim,x-w/2,1.905,-.385,x+w/2,1.905,-.385,.014,8)
  for(const d of [-1,0,1])box(side,satin,x+d*(w/2-.02),1.878,-.235,.022,.014,.31)
}

function furniture(side:T.Group,art:Art,full:boolean,cabEnd:number,i:number,s:number) {
  for(const x of baysAt)bench(side,x,7,cushion,full)
  for(const d of [-1,1])if(d!==cabEnd)bench(side,d*8.96,3,priority,full,[-d])
  box(side,tube,0,2.236,-.8,19.1,.014,.15)
  for(const t of [-1,1])box(side,satin,0,2.236,-.8+t*.085,19.1,.02,.016)
  if(!full)return
  rod(side,trim,-9.35,1.985,-.66,9.35,1.985,-.66,.0145,8)
  for(let x=-8.75;x<9;x+=2.5)rod(side,trim,x,1.985,-.66,x,2.24,-.66,.011,6)
  for(const x of baysAt)for(let j=-4;j<=4;j++) {
    const at=x+j*.36
    box(side,strapBelt,at,1.985,-.66,.034,.04,.036)
    box(side,strapBelt,at,1.875,-.66,.022,.2,.006)
    const ring=new T.Mesh(handle,strapRing)
    ring.position.set(at,1.73,-.66)
    side.add(ring)
  }
  for(const x of doorsAt) {
    // Display case over the doorway, tilted slightly toward the passengers.
    slab(side,lining,x,2.055,-.155,1.34,.165,.115,.02)
    box(side,gloss,x,2.055,-.2135,1.24,.128,.004)
    sheet(side,art.next,x+.31,2.055,-.217,.5,.118,Math.PI)
    sheet(side,art.route,x-.31,2.055,-.217,.5,.118,Math.PI)
  }
  for(const [k,x] of baysAt.entries())for(const d of [-1,1]) {
    sheet(side,art.posters[(k+i+(d>0?1:0)+(s>0?2:0))%4],x+d*.72,2.025,-.105,.66,.2,Math.PI,.33)
  }
}

function endWalls(g:T.Group,d:number,open:boolean) {
  const door=roundedRect(-.44,.02,.44,1.95,.06,4)
  const inner:Surface=d>0?(u,y)=>[-u,y,9.7]:(u,y)=>[u,y,-9.7]
  const outer:Surface=d>0?(u,y)=>[u,y,long]:(u,y)=>[-u,y,-long]
  const cells=grid(steps(-1.36,1.36,4),[.02,1,2.02,2.26])
  const face=new Panel(inner),frame=new Panel(inner,.006)
  lay(cells,face,[{shape:door},{shape:grow(door,.05),panel:frame}])
  put(g,lining,face.geometry())
  put(g,satin,frame.geometry())
  const cap=new Panel(outer)
  const sides:P2[][]=grid([-half,-.7,0,.7,half],[-.2,.9,cant])
  lay(sides,cap,[{shape:door}])
  const arch:P2[]=[[-half,cant],[half,cant]]
  for(let k=1;k<12;k++) {
    const t=k/12*Math.PI,p=2/2.6,c=Math.cos(t)
    arch.push([half*Math.sign(c)*Math.abs(c)**p,cant+crown*Math.sin(t)**p])
  }
  cap.add(arch)
  put(g,shade,cap.geometry())
  put(g,satin,reveal(door,outer,d>0?(u,y)=>[u,y,9.7]:(u,y)=>[-u,y,-9.7]))
  if(!open)return
  for(let k=0;k<5;k++) {
    const z=d*(9.77+k*.05),o=k%2?.035:0
    for(const s of [-1,1])box(g,rubber,s*(.53-o/2),1.03,z,.13-o,2.12-o,.03)
    box(g,rubber,0,2.04-o/2,z,1.18-o,.13-o,.03)
  }
  for(const s of [-1,1])box(g,dark,s*.462,1,d*9.88,.012,1.98,.26)
  box(g,dark,0,1.985,d*9.88,.94,.012,.26)
  box(g,shade,0,.004,d*9.88,.92,.02,.27)
}

let panels:ReturnType<typeof sidePanels>|null=null
const leaves=new Map<number,ReturnType<typeof leafPanels>>()

function carriage(g:T.Group,moving:T.Group[],i:number,art:Art) {
  const full=i<furnished
  const cab=i===0?1:i===count-1?-1:0
  underframe(g,i,full)
  roofGear(g,i%3===2,full)
  box(g,vinyl,0,.006,0,2.7,.028,19.4)
  box(g,aisle,0,.0215,0,.92,.003,19.4)
  for(const s of [-1,1]) {
    const side=group(g,s*half,0,0,s*Math.PI/2)
    const cabEnd=-cab*s
    for(const [material,geometry] of panels??=sidePanels())put(side,material,geometry)
    for(const x of doorsAt) {
      for(const d of [-1,1]) {
        // Only the platform-side leaves move. They share the car's own frame.
        const holder=s<0?side:group(moving[d===1?0:1],half,0,g.position.z,Math.PI/2)
        const leaf=group(holder,x,0,0)
        if(!leaves.has(d))leaves.set(d,leafPanels(d))
        for(const [material,geometry] of leaves.get(d)!)put(leaf,material,geometry)
        box(leaf,rubber,.004*d,.985,-.024,.012,1.9,.036)
        if(!full)continue
        slab(leaf,shade,.1*d,1.02,-.011,.034,.13,.012,.005)
        sheet(leaf,art.mind,.325*d,1.12,-.0165,.115,.144)
        sheet(leaf,art.mind,.325*d,1.12,-.028,.115,.144,Math.PI)
      }
      box(side,trim,x,.017,-.03,1.29,.012,.1)
      box(side,caution,x,.0225,-.115,1.29,.003,.045)
      box(side,doorway,x,.0218,-.34,1.29,.003,.4)
      box(side,shade,x,1.994,.028,1.42,.014,.034)
      slab(side,gloss,x,2.085,.03,.062,.12,.03,.01)
      box(side,paint(0xe2743a,.3,.1),x,2.104,.047,.04,.05,.006)
      if(full)box(side,lining,x,1.99,-.13,1.32,.03,.11)
    }
    // Pressed double bead under the windows.
    for(const y of [.655,.69])box(side,seam,0,y,.0263,19.46,.0045,.001)
    for(const x of [...baysAt.map(x=>x+.385)])box(side,gloss,x,1.33,-.004,.072,1.02,.04)
    slab(side,gloss,5,2.02,.01,1.16,.235,.03,.012)
    sheet(side,art.destination,5,2.02,.0265,1.1,.193)
    sheet(side,art.notice,-8.975,.95,.003,.3,.1875)
    sheet(side,art.notice,-8.975,.95,-.03,.3,.1875,Math.PI)
    const plate=label(128,128,c=>{
      rect(c,'#383f42',0,0,128,128)
      txt(c,String(i+1),64,66,95,'#fffff8')
    })
    sheet(side,plate,8.345,1.9,.0135,.18,.18)
    furniture(side,art,full,cabEnd,i,s)
    if(cab)for(const x of [8.24,9.47])rod(side,trim,cabEnd*x,.62,.075,cabEnd*x,1.78,.06,.013,8)
  }
  if(full) {
    for(const x of [-.17,.17])box(g,dark,x,2.249,0,.05,.004,19)
    for(let k=0;k<7;k++) {
      const z=-7.5+k*2.5
      for(const d of [-1,1])sheet(g,art.posters[(k+i+(d>0?1:0))%4],0,2.035,z+d*.006,.76,.38,d>0?0:Math.PI)
      box(g,satin,0,2.232,z,.8,.018,.03)
      box(g,satin,0,1.842,z,.76,.008,.016)
    }
  }
  for(const d of [-1,1]) {
    if(d===cab)cabBulkhead(g,d)
    else endWalls(g,d,true)
  }
  if(cab)noseEnd(g,i===0,art)
}

function cabBulkhead(g:T.Group,d:number) {
  const z=d*8.2
  const back:Surface=d>0?(u,y)=>[-u,y,z]:(u,y)=>[u,y,z]
  const front:Surface=d>0?(u,y)=>[u,y,z+.05]:(u,y)=>[-u,y,z-.05]
  const windows=[roundedRect(-1.02,1,-.44,1.75,.05,3),roundedRect(-.28,.9,.28,1.8,.05,3),roundedRect(.44,1,1.02,1.75,.05,3)]
  const cells=grid(steps(-1.35,1.35,4),[.02,1,2,2.26])
  for(const [surface,material] of [[back,lining],[front,shade]] as const) {
    const face=new Panel(surface),glass=new Panel(surface,-.02)
    lay(cells,face,windows.map(shape=>({shape:surface===front?mirror(shape):shape,panel:glass})))
    put(g,material,face.geometry())
    if(surface===back)put(g,pane,glass.geometry())
  }
  for(const shape of windows)put(g,rubber,reveal(shape,back,d>0?(u,y)=>[-u,y,z+.05]:(u,y)=>[u,y,z-.05]))
}

// The cab face is one surface that curls into the sides and the roof. The
// superellipse keeps it nearly flat across the glass and tight at the edges.
const roofHalf=half+bulge(cant)
function noseDepth(x:number,y:number) {
  const ax=Math.abs(x)
  const edge=y<=cant?ax/(half+bulge(y))
    :((ax/roofHalf)**2.6+((y-cant)/crown)**2.6)**(1/2.6)
  const depth=y>.95?.46-.17*(y-.95):y<.1?.46-.22*(.1-y):.46
  return depth*Math.max(0,1-Math.min(1,edge)**5)**.2
}

function noseEnd(g:T.Group,lead:boolean,art:Art) {
  const n=group(g,0,0,lead?long:-long,lead?0:Math.PI)
  const face:Surface=(x,y)=>[x,y,noseDepth(x,y)]
  const across=[0,.22,.42,.58,.71,.81,.88,.93,.965,.988,1]
  const xs=[...across.slice(1).reverse().map(t=>-t),...across]
  const cells:P2[][]=[]
  const ys=[-.2,0,.1,.3,.55,.75,.95,1.15,1.4,1.65,1.9,2.1,cant]
  for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++) {
    const a=half+bulge(ys[j]),b=half+bulge(ys[j+1])
    cells.push([[xs[i]*a,ys[j]],[xs[i+1]*a,ys[j]],[xs[i+1]*b,ys[j+1]],[xs[i]*b,ys[j+1]]])
  }
  const rise=[0,.25,.45,.62,.76,.87,.95,1]
  const top=(t:number,q:number):P2=>[t*roofHalf,cant+q*crown*Math.max(0,1-Math.abs(t)**2.6)**(1/2.6)]
  for(let j=0;j<rise.length-1;j++)for(let i=0;i<xs.length-1;i++) {
    cells.push([top(xs[i],rise[j]),top(xs[i+1],rise[j]),top(xs[i+1],rise[j+1]),top(xs[i],rise[j+1])])
  }
  const shell=new Panel(face),band=new Panel(face),mask=new Panel(face),glass=new Panel(face,-.012),rim=new Panel(face,.003)
  const windscreen=roundedRect(-1.11,1.0,1.11,1.98,.12,6)
  lay(cells,shell,[
    {shape:windscreen,panel:glass},{shape:grow(windscreen,.018),panel:rim},
    {shape:roundedRect(-1.265,.9,1.265,2.46,.24,6),panel:mask},
    {shape:strip(.3,.62),panel:band},{shape:strip(.665,.69),panel:band}
  ])
  put(n,enamel,shell.geometry())
  put(n,orange,band.geometry())
  put(n,gloss,mask.geometry())
  put(n,pane,glass.geometry())
  put(n,rubber,rim.geometry())
  put(n,gloss,reveal(windscreen,face,(x,y)=>[x,y,noseDepth(x,y)-.05]))
  // Destination, headlights and number share the black band above the glass.
  const at=(x:number,y:number,lift=.012)=>noseDepth(x,y)+lift
  sheet(n,art.destination,.27,2.215,at(.27,2.215,.022),1.1,.193,0,-.19)
  sheet(n,art.number,-.62,2.215,at(-.62,2.215,.02),.4,.1375,0,-.19)
  for(const s of [-1,1]) {
    for(const k of [0,1]) {
      const x=s*(.985+.13*k),y=2.215,z=at(x,y,0)
      rod(n,trim,x,y,z-.03,x,y,z+.012,.055,16)
      rod(n,lead?lampLit:lampOff,x,y,z,x,y,z+.017,.046,16)
    }
    const y=.81,x=s*.98,z=at(x,y,0)
    slab(n,gloss,x,y,z,.36,.085,.03,.014,0,s*.09)
    box(n,lead?tailOff:tailLit,x,y,z+.012,.31,.042,.012,0,s*.09)
    // Fine gap of the emergency door in the middle of the front.
    for(const [a,b] of [[-.18,.28],[.28,.62],[.62,.9]])rod(n,rubber,s*.4,a,at(s*.4,a,-.002),s*.4,b,at(s*.4,b,-.002),.0045,4)
    rod(n,trim,s*1.2,.98,at(s*1.2,.98,.045),s*1.2,1.78,at(s*1.2,1.78,.045),.011,8)
    // Wipers rest across the lower glass.
    const px=s*.2,qx=s*.78
    rod(n,rubber,px,.985,at(px,.985,.026),qx,1.5,at(qx,1.5,.03),.0085,6)
    rod(n,rubber,qx-s*.2,1.2,at(qx,1.2,.014),qx+s*.13,1.76,at(qx,1.76,.014),.0085,6)
    ball(n,dark,px,.98,at(px,.98,.02),.026,.026,.018)
  }
  // Skirt, coupler and hoses.
  const apron:Surface=(x,y)=>[x,y,.4*Math.max(0,1-Math.min(1,Math.abs(x)/1.36)**4)**.25-.12*(-.2-y)]
  const skirt=new Panel(apron)
  lay(grid(across.slice(1).reverse().map(t=>-t*1.36).concat(across.map(t=>t*1.36)),[-.64,-.42,-.2]),skirt,
    [{shape:roundedRect(-.4,-.8,.4,-.3,.08,3)}])
  put(n,shade,skirt.geometry())
  put(n,shade,reveal(roundedRect(-.4,-.8,.4,-.3,.08,3),apron,(x,y)=>[x,y,apron(x,y)[2]-.06]))
  box(n,dark,0,-.42,-.2,2.4,.4,.3)
  slab(n,iron,0,-.5,.26,.3,.3,.52,.04)
  slab(n,shade,0,-.5,.53,.36,.36,.06,.03)
  rod(n,dark,.07,-.47,.55,.07,-.47,.62,.075,14)
  box(n,iron,-.09,-.52,.57,.1,.17,.05)
  for(const s of [-1,1]) {
    rod(n,rubber,s*.24,-.3,.3,s*.31,-.6,.42,.022,8)
    rod(n,rubber,s*.31,-.6,.42,s*.26,-.72,.3,.022,8)
  }
  // Cab: desk, screens, controller and the driver's chair behind real glass.
  slab(n,iron,0,.82,-.04,2.45,.2,.55,.05,.12)
  slab(n,dark,0,1.0,.16,2.3,.16,.18,.04)
  for(const x of [-.72,-.36,.4])box(n,console,x,1.0,.062,.3,.12,.006,-.12)
  rod(n,dark,-.1,.9,-.16,-.1,1.05,-.2,.02,8)
  slab(n,rubber,-.45,.5,-.78,.46,.1,.44,.04)
  slab(n,rubber,-.45,.86,-1.0,.44,.62,.09,.04,-.1)
  rod(n,iron,-.45,.03,-.8,-.45,.48,-.8,.05,10)
}

export async function passingTrain(scene:T.Scene,probes:T.Data3DTexture) {
  const doors=[new T.Group(),new T.Group()]
  const art=screens()
  const cars=new T.Group()
  // Two cars share one set of draws, so the half of the train behind the
  // passenger is skipped. The tail never reaches the platform.
  for(let from=0;from<count;from+=from<furnished?2:count) {
    const root=new T.Group()
    for(let i=from;i<count&&(from>=furnished||i<from+2);i++)carriage(group(root,0,0,-10-i*20),doors,i,art)
    cars.add(await batchScene(root))
  }
  const [left,right]=await Promise.all(doors.map(batchScene))
  cars.add(left,right)
  scene.add(cars)
  const finishes=new Map<T.Material,T.Material>()
  cars.traverse(o=>{
    if(o instanceof T.Mesh) {
      o.castShadow=false
      const source=o.material as T.Material
      if(!finishes.has(source)) {
        const material=source.clone()
        // Painted parts carry roughness and metalness per vertex already.
        if(material.userData.finish==='paint'&&!material.userData.paintEmissive)material.userData.finish='coach'
        finishes.set(source,material)
      }
      o.material=finishes.get(source)!
      if((o.material as T.Material).transparent)o.renderOrder=2
    }
  })
  await compressCanvases([cars])
  lightMaterials(cars,probes,true)
  return (front:number,open:number)=>{
    cars.position.set(-5.99,0,front)
    left.position.z=-slide*open
    right.position.z=slide*open
    nose.value=front
    carDoors.value=open
  }
}
