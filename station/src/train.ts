import * as T from 'three'
import { box, label, paint, rod, slab } from './parts'
import { group, rect, sheet, txt } from './stationArt'
import { batchScene } from './batch'
import { compressCanvases } from './compress'
import { lightMaterials } from './materials'
import { nose, trainLength } from './daylight'

const silver=paint(0xc1c4c1,.39,.57)
const shade=paint(0x7e8584,.42,.7)
const edge=paint(0xced3cf,.29,.76)
const rubber=paint(0x1b2122,.49,.2)
const enamel=paint(0xe3e1d4,.38,.24)
const seats=paint(0x815448,.76,0)
const orange=paint(0xdf5412,.44,.24)
const dark=paint(0x343536,.59,.54)
const warm=paint(0xfff6df,.46,.07,1.67)
const windscreen=paint(0x233238,.16,.55)
const glass=new T.MeshStandardMaterial({
  color:0x1a373b,roughness:.12,metalness:.33,transparent:true,opacity:.56,depthWrite:false
})
const count=trainLength/20

function screens() {
  const destination=label(800,140,c=>{
    rect(c,'#0b1010',0,0,800,140)
    rect(c,'#ce4611',11,10,284,120)
    txt(c,'ด่วน',152,62,75,'white')
    txt(c,'ขบวนพิเศษ',151,112,30,'white')
    txt(c,'ศูนย์ข้อมูล',550,54,72,'#fff2c9',700,undefined,465)
    txt(c,'ปลายทาง',544,112,33,'#ffedcc')
    for(let j=0;j<800;j+=4)rect(c,'#0403028c',j,0,1,140)
    for(let j=0;j<140;j+=4)rect(c,'#04030277',0,j,800,1)
  },1.65)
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
  return {destination,notice,number}
}

function chassis(g:T.Group,power:boolean) {
  box(g,dark,0,-.126,0,2.69,.284,19.57)
  box(g,shade,0,-.352,.42,2.34,.448,7.13)
  for(const z of [-6.67,6.67]) {
    box(g,dark,0,-.559,z,1.76,.489,3.24)
    for(const k of [-1,1]) {
      const dz=z+k*.99
      rod(g,dark,-.689,-.68,dz,.689,-.68,dz,.416,16)
      rod(g,shade,-.821,-.68,dz,.821,-.68,dz,.18,12)
    }
  }
  slab(g,silver,0,2.496,0,2.849,.46,19.55,.213)
  box(g,shade,0,2.785,0,1.84,.204,4.9)
  box(g,silver,0,2.897,0,1.789,.042,4.64)
  for(let i=-12;i<=12;i++)box(g,dark,0,2.801,i*.176,1.848,.107,.081)
  if(power) {
    box(g,dark,0,2.744,5.72,1.629,.144,1.994)
    for(const s of [-1,1]){
      const x=s*.24
      rod(g,dark,x,2.785,5.34,x,3.43,6.71,.046)
      rod(g,dark,x,3.43,6.71,x,3.935,5.47,.032)
      rod(g,shade,x,3.43,6.71,x,3.924,5.71,.021)
    }
    for(const k of [-1,1])rod(g,dark,-.786,3.97,5.6+k*.129,.786,3.97,5.6+k*.129,.025)
  }
}

// Geometry inside the cars continues behind the tinted sliding windows.
function carriage(g:T.Group,panels:T.Group[],i:number,art:ReturnType<typeof screens>) {
  chassis(g,i%3===2)
  const cab=i===0||i===count-1
  for(const s of [-1,1]) {
    const side=group(g,s*1.426,0,0,s*Math.PI/2)
    // Keep the original side profiles, cutting the four openings only
    // on the platform side. The opposite side stays sealed.
    for(const [mid,width] of s<0?[[0,19.51]]:[[-8.975,1.55],[-5,3.6],[0,3.6],[5,3.6],[8.975,1.55]]){
      box(side,silver,mid,.332,0,width,.802,.044)
      box(side,orange,mid,.462,.025,width,.216,.011)
    }
    box(side,silver,0,2.29,0,19.501,.233,.054)
    box(side,orange,0,2.348,.031,19.52,.044,.008)
    box(side,edge,0,.032,.047,19.53,.049,.054)
    rod(side,warm,-9.653,2.196,-.754,9.653,2.196,-.754,.037)
    for(const t of [-1,1])box(side,silver,9.132*t,1.288,0,1.244,1.31,.057)
    for(const x of [-7.5,-2.5,2.5,7.5]) {
      if(s<0){
        box(side,silver,x,1.323,0,2.061,1.22,.058)
        box(side,rubber,x,1.065,.036,1.397,2.075,.038)
      }else{
        for(const d of [-1,1])box(side,silver,x+.863*d,1.446,0,.335,1.45,.058)
        box(side,silver,x,2.146,0,1.4,.086,.058)
      }
      for(const d of [-1,1]) {
        const panel=s<0?side:group(panels[d===1?0:1],1.426,0,g.position.z,Math.PI/2)
        const px=x+.34*d
        // The original passing train used an opaque window decal. Cut a
        // real aperture through the platform-side doors for the ride out.
        if(s>0){
          for(const sign of [-1,1]){
            box(panel,edge,px+sign*.272,1.067,.08,.112,2.034,.045)
            box(panel,rubber,px+sign*.209,1.36,.08,.025,1.026,.047)
          }
          box(panel,rubber,px-.334*d,1.067,.08,.014,2.034,.049)
          box(panel,edge,px,.45,.08,.432,.8,.045)
          box(panel,edge,px,1.978,.08,.432,.212,.045)
          for(const y of [.861,1.859])box(panel,rubber,px,y,.08,.42,.029,.047)
          box(panel,glass,px,1.36,.08,.4,.976,.014)
          box(panel,orange,px,.721,.08,.656,.045,.05)
          continue
        }
        box(panel,shade,px,1.067,.063,.656,2.034,.029)
        box(panel,edge,px,1.062,.08,.638,1.997,.01)
        slab(panel,rubber,px,1.362,.095,.463,1.058,.039,.019)
        box(panel,windscreen,px,1.36,.119,.402,.976,.015)
        box(panel,enamel,px,1.255,.129,.391,.093,.004)
        box(panel,orange,px,1.257,.132,.381,.026,.003)
        box(panel,shade,px+d*.307,1.057,.087,.024,2,.025)
        box(panel,rubber,px+d*.374,.89,.079,.026,.26,.012)
      }
      box(side,dark,x,2.18,.041,.056,.122,.042)
      box(side,paint(0xd47345,.26,.32),x,2.188,.066,.04,.064,.021)
    }
    for(const x of [-5,0,5]) {
      box(side,seats,x,.445,-2.383,3.289,.173,.516)
      box(side,seats,x,.729,-2.574,3.292,.526,.126)
      for(const y of [.749,1.858])box(side,rubber,x,y,.019,3.005,.066,.053)
      for(const d of [-1,1]){
        box(side,glass,x+d*.741,1.306,.032,1.47,1.08,.012)
        box(side,shade,x+d*1.464,1.306,.035,.039,1.124,.051)
        rod(side,edge,x+d*1.487,.343,-.457,x+d*1.487,2.201,-.457,.021)
      }
      box(side,rubber,x,1.298,.048,.051,1.092,.041)
      box(side,edge,x+.004,1.29,.069,.023,1.094,.015)
      box(side,shade,x,1.004,.039,2.93,.024,.022)
      for(let j=-3;j<=3;j++) {
        const dx=x+.386*j
        box(side,enamel,dx,2.033,-.726,.028,.297,.025)
        rod(side,enamel,dx,1.909,-.726,dx-.062,1.808,-.726,.014,5)
        rod(side,enamel,dx,1.909,-.726,dx+.062,1.808,-.726,.014,5)
        box(side,enamel,dx,1.808,-.726,.125,.022,.023)
      }
    }
    sheet(side,art.destination,4.383,2.122,.06,1.39,.244)
    sheet(side,art.notice,-5.963,1.236,.058,.46,.287)
    const plate=label(128,128,c=>{
      rect(c,'#383f42',0,0,128,128)
      txt(c,String(i+1),64,66,95,'#fffff8')
    })
    sheet(side,plate,8.435,1.809,.056,.228,.228)
    if(cab) {
      const end=(i===0?-1:1)*s
      box(side,rubber,end*9.082,1.406,.04,.692,1.268,.042)
      box(side,windscreen,end*9.082,1.418,.067,.642,1.184,.025)
    }
  }
  for(const d of [-1,1]) {
    box(g,shade,0,1.203,d*9.702,2.815,2.435,.079)
    if((i===0 && d===1)||(i===count-1 && d===-1))continue
    box(g,rubber,0,1.028,d*9.862,1.876,2.269,.274)
    for(let j=0;j<3;j++)box(g,dark,0,1.056,d*(9.775+j*.092),1.972,2.367,.045)
  }
  if(cab) noseEnd(g,i===0,art)
}

function noseEnd(g:T.Group,lead:boolean,art:ReturnType<typeof screens>) {
  const n=group(g,0,0,lead?9.75:-9.75,lead?0:Math.PI)
  slab(n,enamel,0,1.273,0,2.88,2.758,.449,.204)
  slab(n,rubber,0,1.564,.175,2.694,2.035,.195,.095)
  slab(n,windscreen,0,1.532,.25,2.543,1.325,.085,.038)
  box(n,shade,0,1.532,.302,.042,1.336,.025)
  box(n,orange,0,.425,.231,2.727,.38,.033)
  box(n,shade,0,-.187,.01,2.564,.388,.272)
  box(n,dark,0,-.184,.198,.698,.457,.262)
  sheet(n,art.destination,.089,2.371,.287,1.428,.246)
  sheet(n,art.number,-.898,.739,.289,.571,.173)
  for(const s of [-1,1]) {
    box(n,lead?paint(0xffefc5,.2,.2,6.3):paint(0xcb2208,.2,.2,3),s*1.012,2.363,.279,.29,.142,.021)
    rod(n,rubber,s*.713,.939,.316,s*.366,1.296,.316,.019)
    box(n,dark,s*.488,1.171,.339,.734,.032,.026,0,0,s*.211)
    box(n,edge,s*.835,-.485,.026,.689,.352,.257,.34)
  }
}

export async function passingTrain(scene:T.Scene,probes:T.Data3DTexture) {
  const root=new T.Group()
  const panels=[new T.Group(),new T.Group()]
  const art=screens()
  for(let i=0;i<count;i++)carriage(group(root,0,0,-10-i*20),panels,i,art)
  const cars=await batchScene(root)
  const [left,right]=await Promise.all(panels.map(batchScene))
  cars.add(left,right)
  scene.add(cars)
  cars.traverse(o=>{
    if(o instanceof T.Mesh) {
      o.castShadow=false
      o.material=o.material.clone()
    }
  })
  await compressCanvases([cars])
  lightMaterials(cars,probes,true)
  return (front:number,open:number)=>{
    cars.position.set(-5.99,0,front)
    left.position.z=-.73*open
    right.position.z=.73*open
    nose.value=front
  }
}
