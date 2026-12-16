import { ImageLoader } from 'three'
import { label, random } from './parts'
import { rect, txt, ink, mincho, white, orange, type Page } from './stationArt'

function paper(c: Page) {
  const rand = random(207)
  const v = c.createLinearGradient(0,40,792,0)
  for (let i = 0; i <= 31; i++) v.addColorStop(i/31, i%7 === 0 ? '#ffffff1b' : '#2818050c')
  c.fillStyle = v
  c.fillRect(0,0,800,1100)
  for (let i = 0; i < 7000; i++) {
    rect(c, i%3 === 0 ? '#ffffff35' : '#301a1018',rand()*790,rand()*1100,rand()*2+1,1)
  }
}

function vertical(c: Page, str: string, x: number, y: number, size: number, color: string) {
  c.save(); c.translate(x,y); c.rotate(Math.PI/2); txt(c,str,size*1.5,0,size*.77,color); c.restore()
}

function fareMap() {
  return label(800, 1100, c => {
    const blue = '#172f54'
    rect(c, white, 0, 0, 800, 1100)
    rect(c, blue, 0, 0, 800, 94)
    txt(c,'แผนที่รถไฟฟ้ากรุงเทพฯ',251,49,41,white,700,undefined,462)
    txt(c,'เส้นทางจำลอง',637,48,26,white,700,undefined,264)
    const lines = [
      [orange, 0, 380, 420,380, 492,452, 642,452, 687,407, 687,256],
      ['#f8bf04', 0, 394, 412,394, 484,466, 760,466, 800,426],
      ['#569ecb', 555,100,555,194, 662,301,662,716,780,834,780,931],
      ['#57a347', 368,370,368,602,461,695,648,695,648,306,539,197,442,197,368,271,368,370],
      ['#e34842',800,250,734,250,585,399,505,399,473,367,301,367,280,388,280,597],
      ['#19549d', 0, 725,155,725,326,554,504,554,615,443,615,223,727,111],
      ['#be5199',0,809,138,809,301,646,457,646,740,363,800,363],
      ['#8856b3',260,922,260,867,557,570,675,570,769,664,800,664],
      ['#066961',162,94,162,155,700,693,700,926],
      ['#ec8121',0,288,260,288,443,105],
      ['#66ac96',0,553,211,553,531,233,800,233],
      ['#9e493b',112,96,112,505,0,617],
      ['#ddba83',56,925,220,761,493,761,619,887,800,887],
      ['#2486a5',0,199,268,199,382,313,610,313,800,123],
    ] as const
    for (const [color, ...points] of lines) {
      c.beginPath()
      c.moveTo(points[0],points[1])
      for (let i=2;i<points.length;i+=2) c.lineTo(points[i],points[i+1])
      c.strokeStyle=color
      c.lineWidth=8
      c.stroke()
      for(let i=2;i<points.length;i+=2) {
        const x=points[i-2], y=points[i-1], dx=points[i]-x, dy=points[i+1]-y
        const n=Math.ceil(Math.hypot(dx,dy)/50)
        for(let j=0;j<n;j++) {
          const px=x+dx*j/n, py=y+dy*j/n
          rect(c,ink,px-6,py-6,12,12,5)
          rect(c,white,px-4,py-4,8,8,4)
        }
      }
    }
    const names: [string,number,number][] = [
      ['อารีย์',368,393],['สยาม',395,642],['สนามเป้า',268,379],['พญาไท',84,378],['อโศก',665,451],
      ['ชิดลม',662,576],['คูคต',404,236],['ลาดพร้าว',650,288],['พร้อมพงษ์',611,697],['เพลินจิต',367,569],
      ['เคหะฯ',292,826],['ศาลาแดง',497,696],['นานา',541,397],['ห้าแยก',474,195],['สะพานควาย',144,381],
    ]
    for (const [name,x,y] of names) {
      rect(c,white,x-37,y-16,74,30,3)
      txt(c,name,x,y,18)
    }
    rect(c,'#d1212c',158,302,118,49,9)
    txt(c,'หมอชิต',217,326,31,white)
    rect(c,'#d1212c',211,339,12,45)
    rect(c, blue, 0, 935, 800, 165)
    txt(c,'สายสุขุมวิท',173,991,36,white)
    txt(c,'จุดเปลี่ยนเส้นทาง',536,989,28,white)
    txt(c,'ไปศูนย์ข้อมูล กรุณาใช้ชานชาลา ๑',387,1052,24,white)
    paper(c)
  },.16)
}

function festival() {
  return label(800,1100,c => {
    const blue='#113462',red='#eb4417'
    rect(c,'#f9e9ce',0,0,800,1100)
    for(const x of [87,226,350,462,591,735]) {
      const y = 230+70*Math.sin(x*2)
      rect(c,blue,x-6,0,12,y)
      rect(c,ink,x-48,y-137,96,279)
      rect(c,red,x-61,y-116,122,234,53)
      for(let i=-8;i<=8;i++) rect(c,'#712a224c',x-51,y+i*13,102,3)
      vertical(c,'หมอชิต',x,y-52,45,'#ffebc5')
    }
    txt(c,'เทศกาลจตุจักร',400,442,38,blue)
    txt(c,'กรุงเทพฯ หมอชิต',400,565,121,blue,700,mincho)
    txt(c,'งานดนตรี',400,731,141,red,700,mincho)
    rect(c,blue,0,843,800,257)
    txt(c,'๒๙–๓๐ ส.ค.',400,931,85,white)
    txt(c,'ห้าโมงเย็นถึงสองทุ่ม สวนจตุจักร',400,1028,34,white)
    paper(c)
  },.11)
}

export async function posters() {
  const loader = new ImageLoader().setPath(import.meta.env.BASE_URL + 'station/')
  const [kanchanaburi, ramen] = await Promise.all([loader.loadAsync('kanchanaburi.webp'), loader.loadAsync('ramen.webp')])
  const journey = label(800,1100,c => {
    rect(c,'#f9f4e9',0,0,800,1100)
    c.drawImage(kanchanaburi,0,0,800,534)
    c.save()
    c.shadowColor='#092041'
    c.shadowBlur=14
    txt(c,'นั่งรถไฟเที่ยวไทย',312,87,64,white)
    c.restore()
    txt(c,'เส้นทางสายกาญจน์',400,634,64,'#142444')
    txt(c,'เลียบลำน้ำแควน้อย ผ่านสะพานถ้ำกระแซ',400,730,36,'#112243',500,undefined,716)
    rect(c,orange,67,795,665,4)
    txt(c,'นิทรรศการภาพถ่ายรถไฟไทย',400,870,43)
    txt(c,'10:00–18:00   ปิดวันจันทร์   เข้าชมฟรี',400,953,34)
    txt(c,'หอนิทรรศการ สถานีหมอชิต',400,1030,28,'#1c5889')
    paper(c)
  },.14)
  const noodles = label(800,1100,c => {
    rect(c,'#241c1b',0,0,800,1100)
    c.drawImage(ramen,-237,229,1333,751)
    const v=c.createLinearGradient(0,90,0,1000)
    v.addColorStop(.14,'#241c1b')
    v.addColorStop(.36,'#241c1b00')
    v.addColorStop(.77,'#241c1b00')
    v.addColorStop(.98,'#241c1b')
    c.fillStyle=v
    c.fillRect(0,90,800,910)
    txt(c,'อร่อยทุกหยด',402,153,88,white,700,mincho)
    rect(c,'#c32815',639,323,98,435)
    vertical(c,'รสจัดจ้าน',687,425,64,white)
    txt(c,'ร้านราเมง',329,924,78,white,700,mincho)
    txt(c,'เดินจากสถานีหมอชิต ๑ นาที',302,1028,34,white,700,undefined,522)
    txt(c,'เปิดทุกวัน',670,1028,30,'#ffc756')
    paper(c)
  },.13)
  return [journey,noodles,festival(),fareMap()]
}
