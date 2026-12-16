// Keep the same two worlds, light probes and walk/boarding timeline when
// WebGPURenderer selects its WebGL 2 backend. Avoid WebGPU-only BC decoding,
// compute passes, floating-point reflection buffers and reversed-depth optics.
import * as T from 'three'
import { MeshBasicNodeMaterial, NodeMaterial, QuadMesh, type WebGPURenderer } from 'three/webgpu'
import { abs, cameraPosition, clamp, float, mix, normalize, positionWorld, reflect, smoothstep, texture, uniform, uv, vec2, vec3 } from 'three/tsl'
import { skyRadianceTSL, summerSun } from './daylight'
import { createTimeFrontTSL } from './chronology'
import { transit } from './transit'
import { trackLevel, puddleLevel, waterMarginTSL } from './waterline'
import type { AgeMaps } from './patina'
import { yieldPage } from './startup'

const images=new T.TextureLoader()
export async function readCompatibleTexture(name:string) {
  const map=await images.loadAsync(import.meta.env.BASE_URL+'compat/'+name+'.webp')
  map.name=name
  map.wrapS=T.RepeatWrapping
  if(name!=='summer'&&name!=='sunrise')map.wrapT=T.RepeatWrapping
  if(!name.endsWith('-normal'))map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}

function water(scene:T.Scene,summer:T.Texture,weather:AgeMaps){
  const p=positionWorld.xz
  const waves=texture(weather.waves,p.mul(.42).add(weather.breeze.mul(vec2(.017,-.023)))).rg.sub(.5)
  const normal=normalize(vec3(waves.x.mul(.15),1,waves.y.mul(.15)))
  const ray=normalize(positionWorld.sub(cameraPosition))
  const sky=skyRadianceTSL(summer,summerSun,reflect(ray,normal),true)
  const angle=clamp(abs(ray.dot(normal)),0,1).oneMinus().pow(4)
  for(const pool of [true,false]){
    const mat=new MeshBasicNodeMaterial({transparent:true,depthWrite:false})
    mat.colorNode=mix(vec3(.03,.17,.15),sky,angle.mul(.44).add(.46))
    const mask=pool?float(1):smoothstep(0,.05,waterMarginTSL(weather.bank,p))
    mat.opacityNode=angle.mul(.52).add(pool?.28:.14).mul(mask)
    const plane=new T.Mesh(new T.PlaneGeometry(pool?17:8.5,108),mat)
    plane.rotation.x=-Math.PI/2
    plane.position.y=pool?trackLevel:puddleLevel
    scene.add(plane)
  }
}

export function compatibleFilm(renderer:WebGPURenderer,camera:T.PerspectiveCamera,
  scene:T.Scene,later:T.Scene,summer:T.Texture,weather:AgeMaps){
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.08
  water(later,summer,weather)
  const time=uniform(0)
  const target=()=>new T.RenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1)})
  const a=target(),b=target()
  const depth=(rt:T.RenderTarget,q:any)=>{
    const z=texture(rt.depthTexture!,q).r
    const normalized=renderer.reversedDepthBuffer?z.oneMinus():z
    return float(camera.near*camera.far).div(float(camera.far).sub(normalized.mul(camera.far-camera.near)))
  }
  const flip=(q:any)=>vec2(q.x,q.y.oneMinus())
  const mat=new NodeMaterial()
  mat.depthTest=mat.depthWrite=mat.fog=false
  mat.fragmentNode=createTimeFrontTSL(flip(uv()),flip,a.texture,b.texture,weather.erosion,transit.age,time,
    q=>[depth(a,q),depth(b,q)])
  const crossing=new QuadMesh(mat)
  return {
    resize(w:number,h:number){
      const scale=Math.min(1,devicePixelRatio,Math.sqrt(1440000/(w*h)))
      const width=Math.ceil(w*scale),height=Math.ceil(h*scale)
      renderer.setSize(width,height,false)
      for(const rt of [a,b])rt.setSize(width,height)
    },
    async prepare(progress:(i:number)=>void){
      // The second world is only uploaded when the player travels.
      progress(1)
      await yieldPage()
    },
    draw(t:number){
      const age=transit.age.value
      if(age===0||age===1){
        renderer.render(age===0?scene:later,camera)
        return
      }
      time.value=t
      try{
        renderer.setRenderTarget(a)
        renderer.render(scene,camera)
        renderer.setRenderTarget(b)
        renderer.render(later,camera)
      }finally{renderer.setRenderTarget(null)}
      crossing.render(renderer)
    }
  }
}
