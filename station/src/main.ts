import { compatibleFilm, readCompatibleTexture } from './compatibility'
import * as T from 'three'
import { PMREMGenerator, WebGPURenderer } from 'three/webgpu'
import { buildModel, futureModel } from './model'
import { batchScene, setMaxAtlasSize } from './batch'
import { isMobile } from './device'
import { sectionStation } from './visibility'
import { ageMaps, breeze } from './patina'
import { stationUI, StartupError } from './ui'
import { illuminate } from './illumination'
import { gatePanels } from './railsGates'
import { boarding,departure,doorsClose,rollOut,service } from './boarding'
import { trainSpeed } from './daylight'
import { checkTextureSupport, readTexture } from './ktx'
import { loadSurfaces, scuffMap, setScuffMap } from './surface'
import { compressCanvases, prewarmCompression, releaseCompression, releaseUploadedCpuMemory } from './compress'
import { perfMonitor } from './perf'
import { lightMaterials, loadProbes } from './materials'
import { optics } from './optics'
import { walker } from './walk'
import { passingTrain } from './train'
import { dust } from './dust'
import { windfall } from './windfall'
import { pondPlants } from './pond'
import { riverGrass } from './rivergrass'
import { shoals } from './fish'
import { transit } from './transit'
import { suspendedDebris } from './lift'
import { yieldPage } from './startup'

const params=new URLSearchParams(location.search)
const startInFuture=params.get('year')==='2126'
const showPerf=params.get('perf')==='1'
const ui=stationUI(startInFuture)

async function boot() {
  const canvas=document.querySelector('canvas')!
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(61,innerWidth/innerHeight,.045,420)
  let renderer:WebGPURenderer
  const forceWebGL=params.get('renderer')==='webgl2'||!('gpu' in navigator)
  try {
    renderer=new WebGPURenderer({canvas,powerPreference:'high-performance',forceWebGL,
      reversedDepthBuffer:!forceWebGL,trackTimestamp:!forceWebGL})
    await renderer.init()
  } catch(error) {
    // A failed WebGPU configuration can leave the canvas bound to that
    // context, preventing Three's built-in WebGL fallback from using it.
    if(!forceWebGL){
      const url=new URL(location.href)
      url.searchParams.set('renderer','webgl2')
      location.replace(url)
      return
    }
    throw new StartupError('graphics', '', error)
  }
  const gpu=!!(renderer.backend as {isWebGPUBackend?:boolean}).isWebGPUBackend
  canvas.dataset.renderer=gpu?'webgpu':'webgl2'
  if(gpu){
    camera.coordinateSystem=T.WebGPUCoordinateSystem
    ;(camera as unknown as {_reversedDepth:boolean})._reversedDepth=true
    // The WebGPU film handles its own display encoding.
    renderer.outputColorSpace=T.LinearSRGBColorSpace
  }else ui.compatibility()
  // A lost WebGPU device can leave pending startup work unanswered.
  let lost=false
  const onLost=()=>{
    lost=true
    ui.fail(new StartupError('lost'))
  }
  renderer.onDeviceLost=onLost
  if(gpu)checkTextureSupport(renderer)
  const maxTexDim=(renderer.backend as unknown as {device?:{limits?:{maxTextureDimension2D?:number}}}).device?.limits?.maxTextureDimension2D??4096
  setMaxAtlasSize(isMobile?Math.min(4096,maxTexDim):maxTexDim,gpu?1:.5)
  const compressionReady=gpu?prewarmCompression(renderer):Promise.resolve()
  ui.progress(2)
  let loaded=0
  function loadedAsset<A extends T.Texture>(asset:A){
    loaded++
    ui.progress(2+2*loaded)
    return asset
  }
  const texture=(name:string)=>(gpu?readTexture(name):readCompatibleTexture(name)).then(loadedAsset)
  const [sky,summer,probes,afterlight,weather]=await Promise.all([
    texture('sunrise'),texture('summer'),loadProbes().then(loadedAsset),loadProbes(true).then(loadedAsset),
    ageMaps(loadSurfaces(texture))
  ])
  ui.progress(39)
  await yieldPage()
  await document.fonts.load('700 36px MoChit','หมอชิต')
  const raw=await buildModel()
  ui.progress(45)
  await yieldPage()
  const model=await batchScene(raw)
  ui.progress(48)
  await yieldPage()
  const gates:T.Group[]=[]
  for(const group of gatePanels)gates.push(await batchScene(group))
  raw.add(...gatePanels)
  const ruins=await futureModel(raw)
  ui.progress(55)
  await yieldPage()
  pondPlants(ruins)
  await yieldPage()
  await riverGrass(ruins)
  const fish=shoals(ruins)
  fish(0)
  const leaves=windfall(ruins)
  leaves(0)
  await compressionReady
  const scuffs=scuffMap()
  await compressCanvases(
    [model,ruins,...gates],
    scuffs instanceof T.CanvasTexture
      ? [{texture:scuffs,hint:'singleChannel',colorSpace:'linear',apply:setScuffMap}]
      : []
  )
  await yieldPage()
  lightMaterials(model,probes)
  lightMaterials(ruins,afterlight,false,weather)
  scene.add(model,...gates)
  for(const gate of gates)lightMaterials(gate,probes)
  const later=new T.Scene()
  later.add(ruins)
  ui.progress(58)
  await yieldPage()
  const filter=gpu?new PMREMGenerator(renderer):null
  const sun=await illuminate(scene,renderer,sky,await sectionStation(model),filter,i=>ui.progress(62+4*i))
  ui.progress(72)
  await yieldPage()
  const futureSun=await illuminate(later,renderer,summer,await sectionStation(ruins),filter,i=>ui.progress(76+4*i),true)
  filter?.dispose()
  ui.progress(86)
  await yieldPage()
  const train=await passingTrain(scene,probes)
  await releaseCompression()
  const particles=gpu?dust(scene,sun):()=>{}
  const pollen=gpu?dust(later,futureSun):()=>{}
  const lift=suspendedDebris(scene)
  ui.progress(88)
  await yieldPage()
  const film=gpu?optics(renderer,camera,{scene,sun},{scene:later,sun:futureSun},weather)
    :compatibleFilm(renderer,camera,scene,later,summer,weather)
  const perf=perfMonitor(renderer,showPerf)
  ui.bindPerf(()=>perf.toggle())
  ui.syncPerf(showPerf)
  const walk=walker(canvas,camera,ui)
  if(startInFuture){
    transit.travel()
    transit.age.value=1
  }
  function layout() {
    const vw=window.visualViewport?.width??innerWidth
    const vh=window.visualViewport?.height??innerHeight
    camera.aspect=vw/vh
    camera.fov=camera.aspect<1
      ? T.MathUtils.clamp(68+(1-camera.aspect)*28,67,84)
      : T.MathUtils.clamp(68-(camera.aspect-1)*9,52,67)
    camera.updateProjectionMatrix()
    film.resize(vw,vh)
  }
  const width=innerWidth,height=innerHeight,dpr=devicePixelRatio
  layout()
  // Compile both sets of shaders and allocate the transition targets before
  // the first crossing, while the loading sign still covers the canvas.
  walk(0,0)
  ui.progress(90)
  await film.prepare(i=>ui.progress(91+2*i))
  if(gpu)releaseUploadedCpuMemory(
    renderer,
    [scene,later],
    [sky,summer,probes,afterlight,weather.erosion,weather.bank,weather.waves]
  )
  if(lost)return
  if(width!==innerWidth||height!==innerHeight||dpr!==devicePixelRatio)layout()
  window.addEventListener('resize',layout)
  window.visualViewport?.addEventListener('resize',layout)
  const prompt=document.getElementById('boarding')!
  const shade=document.getElementById('rideFade')!
  const seat=new T.Vector3()
  const facing=new T.Quaternion()
  const doorView=new T.Quaternion().setFromEuler(new T.Euler(-.12,-Math.PI/2,0,'YXZ'))
  let rideTime=0
  let prev=performance.now(),elapsed=0,dustTime=0
  function frame(now:number) {
    const wallTime=Math.max(0,Math.min((now-prev)*.001,.5))
    const dt=Math.min(wallTime,.072)
    prev=now
    if(lost)return
    if(document.hidden) {
      requestAnimationFrame(frame)
      return
    }
    elapsed+=dt
    transit.advance(wallTime,camera.position.z)
    breeze.value=elapsed
    ui.display(elapsed,transit.age.value,transit.future)
    dustTime+=dt*(transit.running?transit.velocity.value/trainSpeed:1)
    const ride=boarding.transferring?departure(rideTime+=wallTime):null
    const state=ride??service(transit.railSeconds)
    if(transit.age.value<1){
      train(state.front,state.open)
      gates[0].position.z=-1.09*state.open
      gates[1].position.z=1.09*state.open
      transit.velocity.value=transit.running?state.speed:0
      lift()
      particles(dustTime)
    }
    if(transit.age.value>0){
      pollen(elapsed)
      leaves(elapsed)
      fish(elapsed)
    }
    const crossing=transit.seconds>=0
    boarding.ready=!ride&&!crossing&&!transit.future&&transit.age.value===0&&state.open===1
    const speed=walk(dt,elapsed)
    if(ride){
      camera.position.set(T.MathUtils.lerp(seat.x,-6.24,ride.step),
        T.MathUtils.lerp(seat.y,1.51,ride.step),
        T.MathUtils.lerp(seat.z,Math.round(seat.z/5)*5,ride.step)+ride.distance)
      camera.quaternion.copy(facing).slerp(doorView,ride.turn)
      shade.style.opacity=String(ride.fade)
      const phase=rideTime<doorsClose?'boarding':rideTime<rollOut?'closing':ride.fade?'fade':'departing'
      if(document.body.dataset.ride!==phase)document.body.dataset.ride=phase
      if(ride.done){
        document.exitPointerLock?.()
        window.parent.postMessage('mo-chit:boarded',location.origin)
        return
      }
    }else if(camera.position.x< -4.99 && boarding.ready){
      boarding.transferring=true
      seat.copy(camera.position)
      facing.copy(camera.quaternion)
      window.parent.postMessage('mo-chit:departing',location.origin)
    }
    const message=ride ? (rideTime<doorsClose?'ขึ้นรถไฟแล้ว':rideTime<rollOut?'ประตูกำลังปิด':'กำลังออกจากสถานีหมอชิต')
      : crossing?'':transit.future?'กด T เพื่อกลับมาขึ้นรถไฟ'
      : boarding.ready?'ประตูเปิดแล้ว · ขึ้นรถไฟไปศูนย์ข้อมูล หรือเดินไปสุดชานชาลาเพื่อข้ามเวลา'
      : transit.running?'รอรถไฟหลังเส้นสีเหลือง · เดินไปสุดชานชาลาเพื่อข้ามเวลา':'คลิกเพื่อเริ่มเดินทางไปศูนย์ข้อมูล'
    if(prompt.textContent!==message)prompt.textContent=message
    perf.setFuture(transit.age.value>=.5)
    perf.begin(now)
    film.draw(elapsed,speed)
    perf.end(now)
    requestAnimationFrame(frame)
  }
  frame(prev)
  ui.progress(100)
  ui.ready()
}
boot().catch(error=>{
  void releaseCompression()
  console.error(error)
  ui.fail(error)
})
