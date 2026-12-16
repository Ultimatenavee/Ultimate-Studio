// At the stop, the lead cab is 62.5 m from the platform centre. The
// original train doors are ±2.5 / ±7.5 m from each 20 m car's centre.
const stop=62.5
const braking=5
const speed=14.85
const coast=(stop+76)/speed-braking/2
export const arrival=coast+braking

export function service(seconds:number){
  const remaining=Math.max(0,arrival-seconds)
  const progress=Math.max(0,Math.min(1,(seconds-arrival-.55)/1.35))
  const front=seconds<coast?seconds*speed-76:stop-speed*remaining**2/(2*braking)
  return {front,speed:speed*Math.min(1,remaining/braking),open:progress*progress*(3-2*progress)}
}

// The screen gate is wider than the train door. Ease the player from
// the gate into the narrower opening, then slide along the door jamb.
export function guideDoor(x:number,z:number,previousZ:number,open:boolean){
  if(!open||x>=-3.433)return z
  const centre=5*Math.round(previousZ/5)
  if(Math.abs(centre)>50||Math.abs(previousZ-centre)>.64)return z
  const halfWidth=Math.max(.43,.64-(Math.abs(x)-3.433)*.25)
  return centre+Math.max(-halfWidth,Math.min(halfWidth,z-centre))
}

export function onPlatform(x:number,z:number,open:boolean){
  const aligned=Math.abs(z-5*Math.round(z/5))<=.641 && Math.abs(z)<50.65
  const limit=open&&aligned?-5.3:-3.433
  return Math.max(limit,Math.min(x,3.433))
}

export const boarding={ready:false,transferring:false}

// One clock drives the doors, carriage, passenger and fade. Keep the camera
// inside the same doorway as the car accelerates down the track.
export const doorsClose=1.5
export const rollOut=3.15
export const blackout=7.8
function ease(value:number){
  const u=Math.max(0,Math.min(1,value))
  return u*u*(3-2*u)
}
export function departure(time:number){
  const moving=Math.max(0,time-rollOut)
  const distance=1.05*moving*moving
  return {
    open:1-ease((time-doorsClose)/1.3), speed:2.1*moving,
    distance,front:stop+distance,step:ease(time/1.05),turn:ease(time/1.45),
    fade:ease((time-6)/(blackout-6)),done:time>=blackout
  }
}

export function atPlatformEnd(z:number){return Math.abs(z)>=51.5}
