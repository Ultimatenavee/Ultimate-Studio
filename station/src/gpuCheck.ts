// Optional, per-device diagnostics. No network requests or global WebGPU patches.
// These are requested resource sizes, not measured VRAM residency.
type Resource={destroy():void}
type Texture=Resource & {
  format:string, width:number, height:number, depthOrArrayLayers:number,
  dimension:string, sampleCount:number, mipLevelCount:number
}
type ModuleInfo={messages:ReadonlyArray<{type:string,message:string}>}
type Device={
  createTexture(desc:unknown):Texture
  createBuffer(desc:unknown):Resource & {size:number}
  createShaderModule(desc:unknown):{getCompilationInfo():Promise<ModuleInfo>}
  addEventListener(type:'uncapturederror',fn:(event:{error:Error})=>void):void
}

export function textureBytes(t:Texture){
  const f=t.format,bc=f.startsWith('bc'),block=bc?4:1
  const size=bc?(/^bc[14]/.test(f)?8:16):
    /^rgba32/.test(f)?16:/^(rgba16|rg32|depth32float-stencil8)/.test(f)?8:
    /^(rg8|r16|depth16)/.test(f)?2:/^(r8|stencil8)/.test(f)?1:4
  let total=0
  for(let m=0;m<t.mipLevelCount;m++){
    const blocks=(n:number)=>Math.ceil(Math.max(1,n>>m)/block)
    const layers=t.dimension==='3d'?Math.max(1,t.depthOrArrayLayers>>m):t.depthOrArrayLayers
    total+=blocks(t.width)*blocks(t.height)*layers*t.sampleCount*size
  }
  return total
}

export function gpuCheck(profile:'low'|'normal'){
  const panel=document.createElement('details')
  panel.id='gpuCheck'
  panel.open=true
  panel.innerHTML='<summary>ทดสอบ GPU · <span></span></summary><div></div><button type="button">คัดลอกผล</button>'
  document.body.append(panel)
  const title=panel.querySelector('span')!,values=panel.querySelector('div')!,copy=panel.querySelector('button')!
  const key='mo-chit-gpu-check-'+profile
  let previous=''
  try{previous=sessionStorage.getItem(key)??''}catch{/* blocked storage */}
  let live=0,peak=0,modules=0,checked=0,errors=0,warnings=0,unread=0
  let failure='',detail='',state='กำลังเปิด WebGPU',shadows='',report=''
  const mib=(n:number)=>(n/1048576).toFixed(1)
  function update(){
    const current=failure||state
    const data=[
      shadows?'เงา '+shadows+' × 2 ฉาก':'',
      'ขนาดที่ขอโดยประมาณ · MiB',
      mib(live)+' ตอนนี้  /  '+mib(peak)+' สูงสุด',
      'Shader ตรวจแล้ว '+checked+' / '+modules,
      'ผิดพลาด '+errors+'  ·  เตือน '+warnings+(unread?'  ·  อ่านไม่ได้ '+unread:'')
    ].filter(Boolean).join('\n')
    title.textContent=current
    values.textContent=data
    panel.classList.toggle('issue',!!(failure||errors))
    const summary=['Mo Chit',profile,current,shadows,mib(live)+' MiB',mib(peak)+' MiB peak',
      checked+'/'+modules+' shaders',errors+' errors',warnings+' warnings',unread+' unread',detail].filter(Boolean).join(' | ')
    report=summary+(previous?'\nก่อนหน้า '+previous:'')
    try{if(sessionStorage.getItem(key)!==summary)sessionStorage.setItem(key,summary)}catch{/* optional */}
  }
  copy.onclick=async()=>{
    try{await navigator.clipboard.writeText(report);copy.textContent='คัดลอกแล้ว'}
    catch{window.prompt('คัดลอกผลตรวจด้วย Ctrl+C',report)}
    window.setTimeout(()=>{copy.textContent='คัดลอกผล'},1600)
  }
  function issue(msg:string){errors++;detail||=msg.slice(0,180);update()}
  function track(obj:Resource,bytes:number){
    live+=bytes
    peak=Math.max(peak,live)
    const destroy=obj.destroy.bind(obj)
    obj.destroy=()=>{live-=bytes;bytes=0;destroy()}
  }
  let dirty=false
  update()
  window.setInterval(()=>{if(dirty){dirty=false;update()}},500)
  return {
    watch(device:Device,width:number){
      shadows=width+'×'+width/2
      const texture=device.createTexture.bind(device),buffer=device.createBuffer.bind(device)
      const shader=device.createShaderModule.bind(device)
      device.createTexture=desc=>{
        const t=texture(desc)
        track(t,textureBytes(t));dirty=true
        return t
      }
      device.createBuffer=desc=>{
        const b=buffer(desc)
        track(b,b.size);dirty=true
        return b
      }
      device.createShaderModule=desc=>{
        const m=shader(desc)
        modules++;dirty=true
        m.getCompilationInfo().then(info=>{
          checked++;dirty=true
          for(const msg of info.messages){
            if(msg.type==='error')issue(msg.message)
            if(msg.type==='warning')warnings++
          }
        },()=>{unread++;dirty=true})
        return m
      }
      device.addEventListener('uncapturederror',e=>issue(e.error.message))
    },
    progress(n:number){state=n===100?'พร้อมใช้งาน':'โหลด '+n+'%';update()},
    fail(reason:string){failure=reason;panel.open=true;update()}
  }
}
