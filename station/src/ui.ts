import { waterSSR, waterShine } from './waterline'
import { isMobile } from './device'

const thai={
  controls:{reflectionTitle:'เงาสะท้อนบนผิวน้ำ',planar:'ระนาบ'},
  touch:{jump:'กระโดด',sit:'นั่งหรือยืน',crouch:'ย่อตัว',mute:'ปิดเสียง',restart:'เริ่มใหม่',perf:'สถิติ'},
  canvas:'สถานีหมอชิต คลิกเพื่อเริ่ม ใช้เมาส์มองรอบตัว กด WASD เพื่อเดิน เมื่อประตูเปิดให้เดินเข้ารถไฟทางซ้ายเพื่อไปศูนย์ข้อมูล',
  nowTitle:'สถานีหมอชิต เวลา 17:24 น. · กรุงเทพมหานคร',futureTitle:'สถานีหมอชิต ฤดูร้อน ปี 2126 · กรุงเทพมหานคร',
  now:'ปัจจุบัน',future:'อีก 100 ปีข้างหน้า',station:'หมอชิต',forward:'ข้ามไปปี 2126',back:'กลับปี 2026',
  webgpu:'เปิด WebGPU ไม่ได้ โปรดใช้เบราว์เซอร์ที่รองรับและเปิดการเร่งกราฟิก หรือเลือกไปศูนย์ข้อมูลทันที',
  hdr:'ฉากนี้ต้องใช้การ์ดจอที่รองรับภาพแบบ HDR',
  lost:'การเชื่อมต่อกับการ์ดจอขาดหาย กรุณาโหลดหน้าใหม่',
  compression:'การ์ดจอต้องรองรับการบีบอัดพื้นผิว',
  load:'โหลดสถานีไม่สำเร็จ กรุณาโหลดหน้าใหม่ หรือเลือกไปศูนย์ข้อมูลทันที'
}

export class StartupError extends Error {
  constructor(readonly reason:'webgpu'|'hdr'|'compression'|'lost',readonly detail='',cause?:unknown){
    super(reason+' '+detail,{cause})
  }
}

export function stationUI(startInFuture:boolean){
  if(isMobile)document.body.classList.add('mobile')
  const reflections=document.getElementById('reflections')!
  const ssr=document.getElementById('ssr')!
  const planar=document.getElementById('planar')!
  const dull=document.getElementById('dull')!
  const waterState=document.getElementById('waterState')!
  const year=document.getElementById('year')!
  const era=document.getElementById('era')!
  const next=document.getElementById('destination')!
  const mobileCross=document.getElementById('mobileCross')!
  const mobileReflections=document.getElementById('mobileReflections')!
  const touchUI=document.getElementById('touchUI')!
  const btnCrouch=document.getElementById('btnCrouch')!
  const btnMute=document.getElementById('btnMute')!
  const btnRestart=document.getElementById('btnRestart')!
  const btnPerf=document.getElementById('btnPerf')!
  const cross=document.querySelector<HTMLButtonElement>('#cross')!
  const returnHint=document.getElementById('returnHint')!
  const loading=document.getElementById('loading')!
  document.getElementById('retryStation')!.onclick=()=>location.reload()
  const line=loading.querySelector<HTMLElement>('.line')!
  const text=thai
  let age=startInFuture?1:0, future=startInFuture, finish=0
  let failure:StartupError | 'load' | undefined
  let peekTimer=0
  let onPerfToggle:(()=>boolean)|undefined
  const travelKey='koenji.travelUsed'
  let travelUsed=false
  try { travelUsed=localStorage.getItem(travelKey)==='1' } catch { /* Storage may be blocked. */ }

  type Mirror='off'|'ssr'|'planar'
  const waterKey='mochit.water', keysKey='mochit.keys'
  const recall=(key:string)=>{try{return localStorage.getItem(key)}catch{return null}}
  const remember=(key:string,value:string)=>{try{localStorage.setItem(key,value)}catch{/* This page only. */}}
  const mirror=():Mirror=>!waterShine.value?'off':waterSSR.value?'ssr':'planar'
  function setMirror(mode:Mirror){
    waterShine.value=mode==='off'?0:1
    // Off keeps the chosen method, so F brings the same picture back.
    if(mode!=='off')waterSSR.value=mode==='ssr'
    ssr.setAttribute('aria-pressed',String(mode==='ssr'))
    planar.setAttribute('aria-pressed',String(mode==='planar'))
    dull.setAttribute('aria-pressed',String(mode==='off'))
    waterState.textContent=mode==='off'?'ปิด':'เปิด'
    waterState.parentElement!.classList.toggle('off',mode==='off')
    mobileReflections.textContent='เงาน้ำ · '+(mode==='off'?'ปิด':mode==='ssr'?'บนจอ':thai.controls.planar)
    mobileReflections.setAttribute('aria-pressed',String(mode!=='off'))
    remember(waterKey,mode)
  }
  mobileReflections.onclick=()=>setMirror(({ssr:'planar',planar:'off',off:'ssr'} as const)[mirror()])
  ssr.onclick=()=>setMirror('ssr')
  planar.onclick=()=>setMirror('planar')
  dull.onclick=()=>setMirror('off')
  const saved=recall(waterKey)
  setMirror(saved==='off'||saved==='planar'?saved:'ssr')
  document.body.classList.toggle('keys',recall(keysKey)!=='0')

  function updateTime(){
    reflections.hidden=age===0
    waterState.parentElement!.hidden=age===0
    mobileReflections.hidden=age===0
    year.textContent=String(2026+Math.round(age*100))
    era.textContent=age===1?text.future:age===0?text.now:text.station
    const dest=future?text.back:text.forward
    next.textContent=dest
    mobileCross.textContent=dest
    const title=age>=.5?text.futureTitle:text.nowTitle
    if(document.title!==title)document.title=title
  }

  function localize(){

    for(const [id,label] of Object.entries(text.controls))document.getElementById(id)!.textContent=label
    btnCrouch.setAttribute('aria-label',text.touch.crouch)
    for(const id of ['jump','sit'] as const)document.getElementById('btn'+id[0].toUpperCase()+id.slice(1))!.setAttribute('aria-label',text.touch[id])
    btnMute.setAttribute('aria-label',text.touch.mute)
    btnRestart.setAttribute('aria-label',text.touch.restart)
    btnPerf.setAttribute('aria-label',text.touch.perf)
    document.querySelector('canvas')!.setAttribute('aria-label',isMobile?'สถานีหมอชิต ดันจอยเพื่อเดิน ลากนิ้วบนฉากเพื่อมองรอบตัว เมื่อประตูเปิดให้เดินเข้ารถไฟทางซ้าย':text.canvas)
    updateTime()
    if(failure){
      document.getElementById('status')!.textContent=failure==='load'?text.load:
        [text[failure.reason],failure.detail].filter(Boolean).join(' ')
    }
  }
  localize()
  window.addEventListener('languagechange',localize)

  return {
    ready(){
      cross.disabled=false
      touchUI.setAttribute('aria-hidden',String(!isMobile))
      document.body.classList.add('ready')
    },
    resetCrossing(){
      age=0;future=false;finish=0
      updateTime()
    },
    acknowledgeTravel(){
      if(travelUsed)return
      travelUsed=true
      returnHint.classList.remove('show')
      try { localStorage.setItem(travelKey,'1') } catch { /* Remember for this page only. */ }
    },
    bindPerf(handler:()=>boolean){
      onPerfToggle=handler
      btnPerf.onclick=()=>{
        const on=handler()
        btnPerf.setAttribute('aria-pressed',String(on))
      }
    },
    syncPerf(on:boolean){
      btnPerf.setAttribute('aria-pressed',String(on))
    },
    togglePerf(){
      const on=onPerfToggle?.()
      if(typeof on==='boolean')btnPerf.setAttribute('aria-pressed',String(on))
    },
    toggleKeys(){
      remember(keysKey,document.body.classList.toggle('keys')?'1':'0')
    },
    toggleReflections(){
      if(reflections.hidden)return
      setMirror(waterShine.value?'off':waterSSR.value?'ssr':'planar')
      if(!document.body.classList.contains('help')){
        reflections.classList.add('peek')
        clearTimeout(peekTimer)
        peekTimer=window.setTimeout(()=>reflections.classList.remove('peek'),1600)
      }
    },
    progress(percent:number){
      line.style.setProperty('--progress',String(percent/100))
      line.setAttribute('aria-valuenow',String(Math.round(percent)))
    },
    display(t:number,value:number,target:boolean){
      if(age!==value||future!==target){
        // Only a completed crossing can prompt. Loading directly in 2126 doesn't count.
        returnHint.classList.toggle('show',value===1 && target && !travelUsed)
        finish=t+2.15
        age=value
        future=target
        updateTime()
      }
      document.body.classList.toggle('travel',t<finish)
    },
    fail(error:unknown){
      if(failure instanceof StartupError&&failure.reason==='lost')return
      failure=error instanceof StartupError?error:'load'
      loading.classList.add('failed')
      localize()
    }
  }
}
