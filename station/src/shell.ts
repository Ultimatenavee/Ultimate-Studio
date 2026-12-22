import * as T from 'three'

// Curved body panels with real openings. A panel is a grid laid over a surface.
// Every convex opening is cut out of the grid cells it touches, so windows keep
// round corners and the skin keeps one continuous highlight.
export type P2=[number,number]
export type Surface=(u:number,v:number)=>[number,number,number]

export function roundedRect(x0:number,y0:number,x1:number,y1:number,r:number,n=5):P2[] {
  const out:P2[]=[]
  for(const [cx,cy,from] of [[x1-r,y0+r,-.5],[x1-r,y1-r,0],[x0+r,y1-r,.5],[x0+r,y0+r,1]] as const) {
    for(let i=0;i<=n;i++) {
      const a=(from+.5*i/n)*Math.PI
      out.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])
    }
  }
  return out
}

function clip(poly:P2[],a:P2,b:P2,keepLeft:boolean):P2[] {
  const side=(p:P2)=>((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))*(keepLeft?1:-1)
  const out:P2[]=[]
  for(let i=0;i<poly.length;i++) {
    const p=poly[i],q=poly[(i+1)%poly.length],sp=side(p),sq=side(q)
    if(sp>=0)out.push(p)
    if((sp>0&&sq<0)||(sp<0&&sq>0)) {
      const t=sp/(sp-sq)
      out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])
    }
  }
  return out
}

function area(p:P2[]) {
  let sum=0
  for(let i=0;i<p.length;i++) {
    const q=p[(i+1)%p.length]
    sum+=p[i][0]*q[1]-q[0]*p[i][1]
  }
  return sum/2
}

// The part of a cell inside a counter-clockwise opening, and what is left of the cell.
function split(cell:P2[],hole:P2[]) {
  const outside:P2[][]=[]
  let rest=cell
  for(let i=0;i<hole.length&&rest.length>2;i++) {
    const a=hole[i],b=hole[(i+1)%hole.length]
    if(Math.hypot(b[0]-a[0],b[1]-a[1])<1e-7)continue
    const cut=clip(rest,a,b,false)
    if(cut.length>2&&area(cut)>1e-9)outside.push(cut)
    rest=clip(rest,a,b,true)
  }
  const inside=rest.length>2&&area(rest)>1e-9?rest:null
  return {inside,outside:inside?outside:[cell]}
}

export class Panel {
  private positions:number[]=[]
  private normals:number[]=[]
  private index:number[]=[]
  constructor(private surface:Surface,private lift=0) {}

  private point(u:number,v:number) {
    const e=.0008,s=this.surface
    const p=s(u,v),a=s(u-e,v),b=s(u+e,v),c=s(u,v-e),d=s(u,v+e)
    const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-c[0],vy=d[1]-c[1],vz=d[2]-c[2]
    let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
    const l=Math.hypot(nx,ny,nz)||1
    nx/=l;ny/=l;nz/=l
    const k=this.lift
    this.positions.push(p[0]+nx*k,p[1]+ny*k,p[2]+nz*k)
    this.normals.push(nx,ny,nz)
  }

  add(poly:P2[]) {
    const base=this.positions.length/3
    for(const [u,v] of poly)this.point(u,v)
    for(let i=1;i<poly.length-1;i++)this.index.push(base,base+i,base+i+1)
  }

  geometry() {
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.positions,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(this.normals,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(this.positions.length/3*2),2))
    g.setIndex(this.index)
    return g
  }
}

export type Zone={shape:P2[],panel?:Panel}

export function grid(us:number[],vs:number[]) {
  const cells:P2[][]=[]
  for(let i=0;i<us.length-1;i++)for(let j=0;j<vs.length-1;j++) {
    cells.push([[us[i],vs[j]],[us[i+1],vs[j]],[us[i+1],vs[j+1]],[us[i],vs[j+1]]])
  }
  return cells
}

// Hand each zone its share of every convex cell. Zones are tried in order.
// A zone without a panel leaves an opening.
export function lay(source:P2[][],body:Panel|null,zones:Zone[]=[]) {
  for(const cell of source) {
    if(area(cell)<1e-9)continue
    let cells:P2[][]=[cell]
    for(const {shape,panel} of zones) {
      const next:P2[][]=[]
      for(const cell of cells) {
        const {inside,outside}=split(cell,shape)
        if(inside)panel?.add(inside)
        next.push(...outside)
      }
      cells=next
    }
    if(body)for(const cell of cells)body.add(cell)
  }
}

export function steps(from:number,to:number,count:number) {
  return Array.from({length:count+1},(_,i)=>from+(to-from)*i/count)
}

// The wall thickness around an opening, or a flat trim ring around it.
export function reveal(shape:P2[],near:Surface,far:Surface) {
  const positions:number[]=[],index:number[]=[],n=shape.length
  for(let i=0;i<n;i++) {
    const [a,b]=[shape[i],shape[(i+1)%n]]
    if(Math.hypot(b[0]-a[0],b[1]-a[1])<1e-6)continue
    const base=positions.length/3
    positions.push(...near(...a),...near(...b),...far(...b),...far(...a))
    index.push(base,base+1,base+2,base,base+2,base+3)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setIndex(index)
  g.computeVertexNormals()
  g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(positions.length/3*2),2))
  return g
}

// Move a convex outline outwards (negative: inwards) by a constant distance.
export function grow(shape:P2[],d:number):P2[] {
  const n=shape.length
  return shape.map((p,i)=>{
    let a=shape[(i+n-1)%n],b=shape[(i+1)%n]
    if(Math.hypot(a[0]-p[0],a[1]-p[1])<1e-6)a=shape[(i+n-2)%n]
    if(Math.hypot(b[0]-p[0],b[1]-p[1])<1e-6)b=shape[(i+2)%n]
    let tx=b[0]-a[0],ty=b[1]-a[1]
    const l=Math.hypot(tx,ty)||1
    tx/=l;ty/=l
    return [p[0]+ty*d,p[1]-tx*d]
  })
}

export function put(parent:T.Object3D,material:T.Material,geometry:T.BufferGeometry) {
  const mesh=new T.Mesh(geometry,material)
  parent.add(mesh)
  return mesh
}
