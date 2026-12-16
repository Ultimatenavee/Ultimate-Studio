import { waterSSR } from './waterline'
import { isMobile } from './device'

const thai={
  controls:{reflectionTitle:'เงาสะท้อนบนผิวน้ำ',planar:'ระนาบ'},
  touch:{crouch:'ย่อตัว',mute:'ปิดเสียง',restart:'เริ่มใหม่',perf:'สถิติ'},
  canvas:'สถานีหมอชิต คลิกเพื่อเริ่ม ใช้เมาส์มองรอบตัว กด WASD เพื่อเดิน เมื่อประตูเปิดให้เดินเข้ารถไฟทางซ้ายเพื่อไปศูนย์ข้อมูล',
  nowTitle:'สถานีหมอชิต เวลา 17:24 น. · กรุงเทพมหานคร',futureTitle:'สถานีหมอชิต ฤดูร้อน ปี 2126 · กรุงเทพมหานคร',
  now:'ปัจจุบัน',future:'อีก 100 ปีข้างหน้า',station:'หมอชิต',forward:'ข้ามไปปี 2126',back:'กลับปี 2026',
  graphics:'เปิด WebGPU และ WebGL 2 ไม่ได้ กรุณาเปิดการเร่งกราฟิกในเบราว์เซอร์แล้วลองอีกครั้ง',
  hdr:'ฉากนี้ต้องใช้การ์ดจอที่รองรับภาพแบบ HDR',
  lost:'การเชื่อมต่อกับการ์ดจอขาดหาย กรุณาโหลดหน้าใหม่',
  compression:'การ์ดจอต้องรองรับการบีบอัดพื้นผิว',
  load:'โหลดสถานีไม่สำเร็จ กรุณาโหลดหน้าใหม่ หรือเลือกไปศูนย์ข้อมูลทันที'
}

export class StartupError extends Error {
  constructor(readonly reason:'graphics'|'hdr'|'compression'|'lost',readonly detail='',cause?:unknown){
    super(reason+' '+detail,{cause})
  }
}

export function stationUI(startInFuture:boolean){
  if(isMobile)document.body.classList.add('mobile')
  const reflections=document.getElementById('reflections')!
  const ssr=document.getElementById('ssr')!
  const planar=document.getElementById('planar')!
  const year=document.getElementById('year')!
  const era=document.getElementById('era')!
  const next=document.getElementById('destination')!
  const mobileCross=document.getElementById('mobileCross')!
  const touchUI=document.getElementById('touchUI')!
  const btnCrouch=document.getElementById('btnCrouch')!
  const btnMute=document.getElementById('btnMute')!
  const btnRestart=document.getElementById('btnRestart')!
  const btnPerf=document.getElementById('btnPerf')!
  const cross=document.querySelector<HTMLButtonElement>('#cross')!
  const returnHint=document.getElementById('returnHint')!
  const loading=document.getElementById('loading')!
  const line=loading.querySelector<HTMLElement>('.line')!
  const retry=document.querySelector<HTMLButtonElement>('#retryStation')!
  const tryWebGL=document.querySelector<HTMLButtonElement>('#tryWebGL')!
  retry.onclick=()=>location.reload()
  tryWebGL.onclick=()=>{
    const url=new URL(location.href)
    url.searchParams.set('renderer','webgl2')
    location.replace(url)
  }
  document.getElementById('goHall')!.onclick=()=>{
    if(parent===window)location.assign('../?view=aisle')
    else parent.postMessage('mo-chit:boarded',location.origin)
  }
  const text=thai
  let compatible=false
  let age=startInFuture?1:0, future=startInFuture, finish=0
  let crossed=startInFuture
  let failure:StartupError | 'load' | undefined
  let peekTimer=0
  let onPerfToggle:(()=>boolean)|undefined
  const travelKey='koenji.travelUsed'
  let travelUsed=false
  try { travelUsed=localStorage.getItem(travelKey)==='1' } catch { /* Storage may be blocked. */ }

  function setSSR(enabled:boolean){
    waterSSR.value=enabled
    ssr.setAttribute('aria-pressed',String(enabled))
    planar.setAttribute('aria-pressed',String(!enabled))
  }
  ssr.onclick=()=>setSSR(true)
  planar.onclick=()=>setSSR(false)
  setSSR(waterSSR.value)

  function updateTime(){
    reflections.hidden=compatible||age===0
    if(age===1)crossed=true
    mobileCross.hidden=!crossed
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
    btnMute.setAttribute('aria-label',text.touch.mute)
    btnRestart.setAttribute('aria-label',text.touch.restart)
    btnPerf.setAttribute('aria-label',text.touch.perf)
    document.querySelector('canvas')!.setAttribute('aria-label',text.canvas)
    updateTime()
    if(failure){
      document.getElementById('status')!.textContent=failure==='load'?text.load:
        [text[failure.reason],failure.detail].filter(Boolean).join(' ')
    }
  }
  localize()
  window.addEventListener('languagechange',localize)

  return {
    compatibility(){
      compatible=true
      reflections.hidden=true
      document.getElementById('status')!.textContent='กำลังโหลดสถานีด้วย WebGL 2…'
      document.getElementById('perfMode')!.textContent='WebGL 2'
    },
    ready(){
      cross.disabled=false
      touchUI.setAttribute('aria-hidden',String(!isMobile))
      document.body.classList.add('ready')
    },
    resetCrossing(){
      crossed=false
      mobileCross.hidden=true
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
    toggleReflections(){
      if(reflections.hidden)return
      setSSR(!waterSSR.value)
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
      document.body.classList.remove('ready')
      if(document.pointerLockElement)document.exitPointerLock()
      tryWebGL.hidden=document.querySelector('canvas')?.dataset.renderer!=='webgpu'
      loading.classList.add('failed')
      retry.focus({preventScroll:true})
      localize()
    }
  }
}
