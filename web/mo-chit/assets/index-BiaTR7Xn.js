import{i as e,n as t,r as n,t as r}from"./three-renderer-AIvyeI1w.js";import{A as i,At as a,B as o,Bn as s,Bt as c,Ct as l,D as u,Dn as d,Et as f,Fn as p,G as m,H as h,I as g,J as _,L as v,Ln as y,Lt as b,Mt as x,N as S,O as C,On as w,P as T,Pt as E,R as D,S as O,U as k,Un as ee,Ut as te,Vn as ne,Wn as A,X as re,Xn as ie,Y as ae,Zn as oe,a as se,an as ce,at as le,b as ue,cr as de,f as fe,fn as pe,fr as me,ft as he,g as ge,gt as j,h as _e,hn as ve,ht as ye,i as be,j as xe,k as Se,kt as Ce,l as we,lr as M,lt as Te,mt as Ee,o as De,ot as Oe,s as ke,st as Ae,tr as je,u as Me,ur as Ne,wn as Pe,xn as Fe,y as Ie,zn as Le}from"./three-core-CgASBzMb.js";import{A as Re,At as ze,Br as Be,Ci as Ve,Cr as He,Ei as Ue,En as We,Er as Ge,Fr as Ke,Gn as qe,It as Je,J as Ye,Lt as Xe,Mr as Ze,Mt as Qe,N as $e,Nt as N,O as et,Ot as tt,Pt as nt,Rn as rt,Rt as it,Si as at,Sr as ot,T as st,Ti as P,Tn as ct,Ur as lt,Vn as ut,Vr as dt,Xr as ft,Xt as pt,Z as mt,Zt as ht,_ as gt,_t,an as vt,ar as F,at as yt,bi as bt,br as xt,bt as St,ci as Ct,ct as wt,di as I,ei as Tt,f as Et,fi as Dt,fn as Ot,fr as kt,gr as At,gt as jt,hn as Mt,hr as Nt,in as Pt,ir as Ft,it as It,ji as Lt,jr as Rt,jt as zt,mi as Bt,mn as Vt,mr as Ht,ni as L,nt as Ut,o as Wt,oi as Gt,or as Kt,ot as qt,q as Jt,qr as Yt,ti as Xt,tr as R,u as Zt,ut as Qt,vi as $t,vr as en,vt as tn,wi as z,wr as nn,wt as rn,xi as an,xr as on,y as sn,yi as B,yr as cn,yt as ln,z as V,zr as un}from"./three-tsl-2hnscLQd.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var dn=new M;function fn(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;dn.copy(t),dn[r]=0,dn.normalize();let l=.5*o/(o+s),u=1-dn.angleTo(e)/c;return Math.sign(dn[n])===1?u*l:s/(o+s)+l+l*(1-u)}var pn=class e extends se{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new M,c=new M,l=new M(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new M,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=fn(m,c,`z`,`y`,i,n),f[a+1]=1-fn(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-fn(m,c,`z`,`y`,i,n),f[a+1]=1-fn(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-fn(m,c,`x`,`z`,i,e),f[a+1]=fn(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-fn(m,c,`x`,`z`,i,e),f[a+1]=1-fn(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-fn(m,c,`x`,`y`,i,e),f[a+1]=1-fn(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=fn(m,c,`x`,`y`,i,e),f[a+1]=1-fn(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},mn=new se,hn=new A(1,12,8),gn=new Map,_n=new Map,vn=new M(0,1,0),yn=new M,bn={polygonOffset:!0,polygonOffsetUnits:-4};function H(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=new j(mn,t);return d.position.set(n,r,i),d.scale.set(a,o,s),d.rotation.set(c,l,u),e.add(d),d}function U(e,t,n,r,i,a,o,s,c,l=0,u=0,d=0){let f=[a,o,s,c].join(`/`);gn.has(f)||gn.set(f,new pn(a,o,s,1,c));let p=new j(gn.get(f),t);return p.position.set(n,r,i),p.rotation.set(l,u,d),e.add(p),p}function W(e,t,n,r,i,a,o,s,c,l=8){let u=`r`+l;gn.has(u)||gn.set(u,new Ie(1,1,1,l));let d=new j(gn.get(u),t);return yn.set(a-n,o-r,s-i),d.position.set((n+a)/2,(r+o)/2,(i+s)/2),d.scale.set(c,yn.length(),c),d.quaternion.setFromUnitVectors(vn,yn.normalize()),e.add(d),d}function xn(e,t,n,r,i,a,o,s){let c=new j(hn,t);return c.position.set(n,r,i),c.scale.set(a,o,s),e.add(c),c}function G(e,t=.65,n=.1,r=0){let i=[new fe(e).getHex(),t,n,r].join(`/`);return _n.has(i)||_n.set(i,new l({color:e,roughness:t,metalness:n,emissive:e,emissiveIntensity:r})),_n.get(i)}function K(e,t,n,r=0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new we(i);return a.colorSpace=p,a.anisotropy=8,new l({map:a,emissiveMap:r?a:null,emissive:0xffffff,emissiveIntensity:r,roughness:.53})}var Sn=[];function Cn(e,t,n,r){Sn.push({x:e,z:t,w:n/2,d:r/2})}function wn(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}var Tn=new Map;async function En(e){let t=[`asphalt_02`,`concrete_floor`,`concrete_floor_worn_001`,`corrugated_iron`,`ballast`],n=[...t,...t.map(e=>e+`-normal`),`concrete_moss`,`forest_floor`,`rusty_metal_04`];await Promise.all(n.map(async t=>Tn.set(t,await e(t))))}function Dn(e){let t=Tn.get(e);if(!t)throw Error(`未読込のテクスチャ `+e);return t}function On(e,t,n,r,i=``){let a=new l({color:t,roughness:n,map:Dn(e),roughnessMap:Dn(e),normalMap:Dn(e+`-normal`),normalScale:new de(r,r)});return a.userData.finish=i,a}function kn(e,t,n,r,i,a,o,s=0){let c=new E(i,a),l=c.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,(n+(l.getX(e)-.5)*i)/o,(-r+(l.getY(e)-.5)*a)/o);let u=new j(c,t);return u.rotation.x=-Math.PI/2,u.position.set(n,s,r),e.add(u),u}var An;function jn(e){An=e}function Mn(){if(An)return An;let e=document.createElement(`canvas`),t=e.width=e.height=2048,n=e.getContext(`2d`),r=wn(912);n.fillStyle=`white`,n.fillRect(0,0,t,t);for(let e=0;e<760;e++){let e=r()*t,i=r()*t,a=r()*6.28,o=r()*350+18;n.beginPath(),n.arc(e,i,o,a,a+r()*.47),n.strokeStyle=`rgba(20,15,5,`+(.04+r()*.17)+`)`,n.lineWidth=.4+r()*3,n.stroke()}for(let e=0;e<100;e++){n.save(),n.translate(r()*t,r()*t),n.rotate(r()*.8-.4),n.fillStyle=`rgba(40,25,10,`+(.015+r()*.05)+`)`;for(let e=0;e<11;e++)n.fillRect(-7,e*4,(e>6?13:17)*(.8+r()*.2),r()*3);n.restore()}for(let e=0;e<3700;e++)n.fillStyle=`rgba(20,15,0,`+r()*.6+`)`,n.fillRect(t*r(),t*r(),.5+r()**4*4,.8+r()**3*4);let i=new we(e);return i.wrapS=i.wrapT=w,i.anisotropy=8,An=i,An}var Nn=`#121820`,Pn=`#f06415`,q=`#fafbf3`,Fn=`"Yu Mincho", "Hiragino Mincho ProN", "MS Mincho", serif`;function J(e,t,n,r,i,a,o=0){e.fillStyle=t,o===0?e.fillRect(n,r,i,a):(e.beginPath(),e.roundRect(n,r,i,a,o),e.fill())}function Y(e,t,n,r,i,a=Nn,o=700,s=`Arial, "BIZ UDGothic", Meiryo, sans-serif`,c){e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`,e.font=o+` `+i+`px MoChit, `+s,c===void 0?e.fillText(t,n,r):e.fillText(t,n,r,c)}function X(e,t,n,r,i=0){let a=new h;return a.position.set(t,n,r),a.rotation.y=i,e.add(a),a}function In(e,t,n,r,i,a,o,s=0,c=0,l=0){let u=new j(new E(a,o),t);return u.position.set(n,r,i),u.rotation.set(c,s,l,`YXZ`),e.add(u),u}var Ln=G(0xa9aeab,.41,.65),Rn=G(4803918,.49,.46),zn=G(1646110,.47),Bn=G(0xe0ddd2,.44,.28);function Vn(e,t,n,r,i){let a=i/2;J(e,Pn,n-a,r-a,i,i,.15*i),J(e,q,n-.78*a,r-.78*a,i*.78,i*.78,.06*i),Y(e,`น`,n,r-.175*i,i*.26),Y(e,t,n,r+.155*i,i*.405)}function Hn(e){let t=K(1840,572,t=>{J(t,`#f0f4ef`,0,0,1840,572),Vn(t,`08`,466,149,173),Y(t,`หมอชิต`,880,122,147,Nn,700,void 0,570),Y(t,`สายสุขุมวิท`,915,252,61),Y(t,`จตุจักร`,1326,119,44,Nn,400),Y(t,`กรุงเทพฯ`,1325,179,40,Nn,400,`"Malgun Gothic",sans-serif`),t.save(),e||(t.translate(1840,0),t.scale(-1,1)),t.fillStyle=`#208238`,t.beginPath(),t.moveTo(0,310),t.lineTo(1717,310),t.lineTo(1835,354),t.lineTo(1717,398),t.lineTo(0,398),t.fill(),t.restore(),J(t,Pn,874,310,92,88),Y(t,`หมอชิต`,920,481,92);for(let n of[!1,!0]){let r=e===n,i=n?1450:390;Vn(t,r?`09`:`07`,n?1712:128,477,113),Y(t,r?`ห้าแยกลาดพร้าว`:`สะพานควาย`,i,447,49,Nn,700,void 0,380),Y(t,r?`ไปคูคต`:`ไปเคหะฯ`,i,521,52)}let n=t.createLinearGradient(0,0,0,572);n.addColorStop(0,`#4c534f58`),n.addColorStop(.08,`#ffffff00`),n.addColorStop(.85,`#ffffff00`),n.addColorStop(1,`#63604d42`),t.fillStyle=n,t.fillRect(0,0,1840,572)},.9);return t.userData.finish=`enamel`,t}function Un(e){return K(1536,430,t=>{J(t,q,0,0,1536,430),J(t,Nn,0,0,354,430),J(t,Pn,354,0,57,430),Y(t,e?`2`:`1`,176,238,396,q),Y(t,`สายสุขุมวิท`,795,97,85),Y(t,`สถานีหมอชิต`,796,177,46),Vn(t,`08`,1376,110,152),J(t,`#acb0b2`,452,216,1036,3),Y(t,e?`ห้าแยกลาดพร้าว • คูคต`:`ขบวนพิเศษไปศูนย์ข้อมูล`,964,293,82),Y(t,e?`มุ่งหน้าทางเหนือ`:`เดินเข้ารถเมื่อประตูเปิด`,968,383,49)},.65)}function Wn(e){return K(1536,428,t=>{J(t,`#12171a`,0,0,1536,428),J(t,Pn,4,4,1528,10),Y(t,e?`๒   สายสุขุมวิท   ไปคูคต`:`๑   ขบวนพิเศษ   ไปศูนย์ข้อมูล`,412,61,47,q),Y(t,`รถไฟขบวนถัดไป`,1211,63,38,q);for(let n of[0,1]){let r=178+152*n,i=`#ff8c24`;J(t,`#050807`,12,r-64,1512,141),J(t,`#ff661e`,36,r-50,254,111),Y(t,`ด่วน`,163,r+7,88,Nn),Y(t,e?[`17:26`,`17:32`][n]:[`17:25`,`17:30`][n],485,r+12,115,i),Y(t,e?[`คูคต`,`คูคต`][n]:`ศูนย์ข้อมูล`,925,r+8,84,i),Y(t,`12 ตู้`,1343,r+9,89,`#87ff80`)}for(let e=0;e<1536;e+=6)J(t,`#00000077`,e,103,1.8,325);for(let e=104;e<428;e+=6)J(t,`#00000088`,0,e,1536,2)},2.1)}function Gn(){return K(1280,357,e=>{J(e,`#ffda13`,0,0,1280,357),J(e,Nn,37,37,275,275,24),Y(e,`↓`,174,152,249,`#ffda13`),Y(e,`ทางออก`,550,116,112,Nn,700,void 0,405),Y(e,`หมอชิต`,550,253,73),J(e,Nn,786,38,5,277),Y(e,`สวนจตุจักร`,1034,102,58),Y(e,`ตลาดนัด`,1034,199,50),Y(e,`เปลี่ยนสายรถไฟ`,1034,277,38)},.81)}function Kn(e,t,n,r,i,a,o=a,{casing:s=Rn,y:c=2.42,yaw:l=0,roof:u=4.03}={}){let d=X(e,t,c+i/2,n,l),f=e=>u+.051*Math.abs(t+e*Math.cos(l))-d.position.y;U(d,s,0,0,0,r,i,.17,.015);for(let e of[-1,1]){let t=e*r*.35,n=f(t);W(d,Ln,t,i/2,0,t,n,0,.017),W(d,Rn,t,i/2,0,t,i/2+.074,0,.03),H(d,s,t,n-.046,0,.17,.096,.21),H(d,zn,0,0,e*.087,r-.043,i-.044,.008);let c=e===1?a:o;c.setValues(bn),In(d,c,0,0,e*.092,r-.063,i-.062,e===1?0:Math.PI);for(let t of[-1,1])for(let n of[-1,1]){let a=t*(r/2-.016),o=n*(i/2-.016);W(d,Ln,a,o,e*.082,a,o,e*.089,.005)}for(let t=0;t<5;t++)H(d,zn,e*(r/2+.001),t*.021-i*.33,0,.003,.008,.103)}let p=f(r*.35);W(d,zn,r*.35-.032,i/2,0,r*.35-.032,p,0,.008)}function qn(e,t,n,r,i=r){Kn(e,0,t,2.32,.767,r,i,{casing:Bn,y:2.38,yaw:Math.PI/2,roof:n})}function Jn(e,t,n){let r=X(e,0,2.78,t);W(r,Ln,0,.24,0,0,1.21,0,.023),W(r,Rn,0,0,-.104,0,0,.104,.284,48);for(let e of[-1,1]){W(r,Bn,0,0,e*.092,0,0,e*.123,.27,48);let t=X(r,0,0,e*.124,e>0?0:Math.PI);In(t,n,0,0,0,.52,.52);for(let[e,n,r]of[[.45,.152,.011],[.4,.218,.008],[46/60,.23,.003]])W(t,r<.005?G(0xee512a):zn,0,0,.008,n*Math.sin(e*2*Math.PI),n*Math.cos(e*2*Math.PI),.008,r);W(t,zn,0,0,.003,0,0,.024,.018)}}function Yn(e){let t=K(192,1024,e=>{J(e,q,0,0,192,1024),J(e,Pn,0,0,192,84),Vn(e,`08`,96,189,153),e.save(),e.translate(96,590),e.rotate(-Math.PI/2),Y(e,`หมอชิต`,0,0,127),e.restore(),J(e,`#43972c`,0,901,192,123),Y(e,`หมอชิต`,96,941,47,q),Y(e,`หมอชิต`,96,992,35,q)},.08),n=K(400,257,e=>{J(e,q,0,0,400,257),J(e,`#d4060b`,8,8,384,156),Y(e,`หยุด`,200,86,85,q),Y(e,`ปุ่มหยุดฉุกเฉิน`,200,197,45),Y(e,`ใช้เมื่อเกิดเหตุเท่านั้น`,200,237,23)});for(let r=-6;r<=6;r++)if(r!==-2)for(let i of[-1,1]){let a=X(e,.201*i,0,r*8,Math.PI*.5*i);r%3!=0||i<0?(H(a,Rn,0,1.745,0,.218,1.141,.032),In(a,t,0,1.745,.017,.211,1.127)):(H(a,Ln,0,2.12,.025,.027,1.94,.039),U(a,G(0xd35013),0,1.29,.09,.247,.377,.21,.015),H(a,zn,0,1.29,.192,.202,.285,.014),W(a,G(0xf1ba22),0,1.31,.195,0,1.31,.219,.084,24),W(a,G(0xdb1917,.25,.13,.27),0,1.31,.219,0,1.31,.253,.054,20),H(a,Ln,0,1.66,.042,.368,.248,.023),In(a,n,0,1.66,.055,.36,.231))}}function Xn(e){let t=Hn(!1),n=Hn(!0),r=Gn(),i=K(512,512,e=>{e.beginPath(),e.arc(256,256,255,0,Math.PI*2),e.fillStyle=`#ade8b3`,e.fill(),e.translate(256,256);for(let t=0;t<60;t++)J(e,Nn,-3,-250,t%5==0?11:5,t%5==0?35:10),e.rotate(Math.PI/30);for(let t=1;t<=12;t++)Y(e,String(t),175*Math.sin(t*Math.PI/6),-175*Math.cos(t*Math.PI/6),54);Y(e,`กรุงเทพฯ`,0,-100,20)},.47);i.alphaTest=.5;for(let r of[-37.7,-21.7,-5.7,5.7,21.7,37.7])qn(e,r,3.96,n,t);for(let t of[-1,1]){let n=Un(t>0),r=Wn(t>0);for(let r of[-26.4,13.7,45.7])Kn(e,t*1.83,r,2.19,.655,n);for(let n of[-9.3,25.9])Kn(e,t*1.66,n,2.34,.7,r)}Kn(e,0,-19.82,1.78,.54,r);for(let t of[-9.3,25.9])Jn(e,t,i);Yn(e)}var Zn=G(7829099,.63,.42),Qn=G(9212304,.37,.69),$n=G(7379092,.53,.21),er=G(0xc9c9b9,.6,.24),tr=G(0xa9aaa0,.68,.29),nr=G(6836287,.89,.24),rr=G(2631463,.66,.09),ir=G(0xe0e3dd,.53,.02),ar=G(0xe6fcff,.29,.07,6.7),or=G(9523242,.81,.18),sr=2.97;function cr(e,t,n,r){Cn(0,t,.71,.72),U(e,tr,0,.047,t,.668,.117,.66,.022),H(e,nr,0,.132,t,.536,.054,.54),U(e,er,0,1.92,t,.38,3.61,.38,.017),H(e,$n,0,1.679,t,.383,1.54,.383),H(e,G(0xb3cac5),0,1.684,t,.386,1.346,.386),H(e,Zn,0,.29,t,.399,.27,.397);for(let n of[-1,1]){H(e,Zn,n*.208,.27,t,.026,.234,.384),H(e,Zn,n*.222,.187,t,.074,.058,.29);for(let r of[-1,1]){let i=.226*n,a=.227*r;W(e,Zn,i,.149,t+a,i,.197,t+a,.026,6),W(e,Qn,i,.188,t+a,i,.209,t+a,.014,8)}}H(e,n,0,2.565,t,.389,.177,.39),H(e,r,0,2.229,t,.14,.184,.392),H(e,tr,0,3.385,t,.44,.163,.464),H(e,Zn,0,3.383,t,.56,.044,.56);for(let n=0;n<2;n++){let r=-.123+.06*n;W(e,n?Zn:er,r,.05,t-.222,r,3.37,t-.222,n?.017:.024,10);for(let n of[.46,1.32,2.78])H(e,Qn,r,n,t-.219,.066,.025,.07),W(e,Zn,r,n,t-.254,r,n,t-.263,.009,6)}t%16==0&&(U(e,tr,0,.83,t-.274,.309,.422,.148,.021),H(e,rr,0,.83,t-.349,.298,.411,.006),U(e,er,0,.83,t-.359,.297,.408,.022,.01),H(e,Zn,-.111,.82,t-.383,.023,.125,.026),H(e,Qn,0,.926,t-.373,.075,.029,.007))}function lr(e,t,n,r){for(let r of[-1,1])W(e,Zn,t,3.325,n+r*1.045,t,4.04,n+r*1.045,.013),H(e,tr,t,3.292,n+r*1.045,.19,.1,.033);H(e,Zn,t,3.291,n,.131,.098,2.717),H(e,ir,t,3.237,n,.206,.032,2.73);for(let i of[-1,1]){H(e,er,t+i*.102,3.213,n,.014,.064,2.734,0,0,.32*i);for(let a of[-1,1]){let o=t+a*.045;W(e,r&&a<0?ir:ar,o,3.198,n+i*.043,o,3.198,n+i*1.313,.021,10);for(let t of[.029,1.327])H(e,er,o,3.201,n+i*t,.058,.071,.038)}}}function ur(e,t,n){for(let r of[-1,1]){let i=.051*r,a=r*2.064;H(e,tr,a,3.735,t,4.15,.38,.039,0,0,i);for(let n of[3.56,3.91])H(e,er,a,n,t,4.162,.037,.177,0,0,i);for(let n=0;n<6;n++){let a=.25+.668*n;H(e,tr,a*r,3.632+a*.051,t,.027,.328,.158,0,0,i)}if(n){for(let n of[-1,1]){let i=t+n*.112;H(e,Zn,r*.248,3.633,t+.044*n,.438,.298,.021);for(let i=0;i<3;i++)for(let a of[3.533,3.722])W(e,Qn,r*(.109+i*.124),a,t+.05*n,r*(.109+i*.124),a,t+.083*n,.021,6);t!==-16&&(H(e,tr,r*.689,3.23,i,1.35,.084,.027,0,0,r*.44),H(e,er,r*.697,3.206,i,1.36,.016,.084,0,0,r*.44))}H(e,$n,4.058*r,3.842,t,.18,.275,.2),H(e,Zn,4.148*r,3.844,t,.035,.319,.27);for(let n of[3.768,3.887])W(e,nr,4.149*r,n,t,4.189*r,n,t,.023,6)}}}function dr(e){let t=wn(46863);for(let n of[-1,1]){let r=n*1.307;for(let t of[-1,1])H(e,Zn,r+.181*t,3.321,0,.022,.112,99.98);for(let t=0;t<5;t++)W(e,t===3?nr:rr,r+.064*(t-2),3.315,-50,r+.064*(t-2),3.315,50,.029);for(let t=-138;t<=138;t++)H(e,tr,r,3.277,t*.36,.385,.022,.036);W(e,er,n*.741,3.331,-50,n*.741,3.331,50,.051,12),W(e,Zn,n*.603,3.337,-50,n*.603,3.337,50,.032),W(e,rr,n*3.133,3.416,-50,n*3.133,3.416,50,.015,7),W(e,Zn,n*sr,3.391,-50,n*sr,3.391,50,.027);for(let t=-48;t<=48;t+=2){H(e,Qn,n*.998,3.249,t,1.225,.033,.045);for(let r of[.47,1.565])W(e,Zn,n*r,3.235,t,n*r,3.966,t,.011);W(e,Zn,n*.741,3.331,t-.044,n*.741,3.331,t+.046,.065)}for(let i=-12;i<12;i++){let a=i*4;if(lr(e,n*sr,a+2,i===5||i===-5),i%2!=0)continue;let o=.32+t()*.13;for(let t=0;t<2;t++){let i=new Me([new M(r,3.341,a+.45),new M(r+n*.366,3.45,a+.52),new M(n*2.41,3.69-o,a+.71+t*.09),new M(n*3.139,3.446,a+.7)]);e.add(new j(new oe(i,11,.01+t*.004,5,!1),t?rr:nr))}}}}function fr(e){let t=K(512,256,e=>{e.fillStyle=`#e0e3dc`,e.fillRect(0,0,512,256),e.fillStyle=`#b9382a`,e.transform(1,0,-.84,1,0,0);for(let t=0;t<740;t+=155)e.fillRect(t,0,73,256)}),n=On(`corrugated_iron`,9606537,1,.72);n.metalness=.24;let r=K(128,168,e=>{e.fillStyle=`#36444a`,e.fillRect(0,0,128,168),e.fillStyle=`#fff`,e.font=`bold 31px MoChit,sans-serif`,e.fillText(`จตุจักร`,20,43),e.font=`bold 72px MoChit,sans-serif`,e.fillText(`08`,23,130)});for(let n=-48;n<=48;n+=8)if(ur(e,n,!0),n!==-16)cr(e,n,t,r);else for(let t of[-1,1])H(e,er,t*1.002,2.167,n,.226,2.829,.25);H(e,Zn,0,4.019,0,.46,.151,100);for(let t of[-1,1]){for(let n of[.28,1.21,2.24,3.27,4.078]){let r=3.907+n*.054;H(e,Zn,n*t,r,0,.064,.144,100),H(e,tr,n*t,r-.08,0,.138,.024,100)}for(let r=-25;r<25;r++){let i=(r+24)%8==0,a=r*2+1,o=H(e,n,t*2.084,4.131,a,4.199,.053,i?.913:1.995,0,0,.051*t);i&&(o.position.z+=.54),H(e,tr,t*2.08,4.054,a+1,4.212,.131,.053,0,0,.051*t),i&&H(e,Zn,t*2.08,4.054,a+.08,4.212,.131,.054,0,0,.051*t),H(e,nr,t*4.124,4.087,a,.156,.055,.054)}H(e,$n,t*4.153,4.061,0,.096,.39,100),H(e,er,t*4.163,3.878,0,.14,.05,100),H(e,or,t*4.111,3.906,0,.018,.012,100);for(let n=-48;n<48;n+=8)for(let r of[-1,1])W(e,Zn,t*(r===1?.38:3.95),3.876,n,t*(r===1?3.95:.38),3.892,n+8,.017)}dr(e)}function pr(e,t=On(`concrete_floor_worn_001`,0xe4e2d4,.98,.74,`edge`)){let n=new h;n.position.set(-12.075,0,0),e.add(n),kn(n,t,0,0,7.45,112,2.94),H(n,Zn,0,-.902,0,7.45,1.791,112);for(let e=-28;e<28;e++){let t=e*2+.99;H(n,e%4==0?tr:Zn,3.708,-.119,t,.066,.229,1.99),H(n,nr,3.718,-.416,t,.091,.042,1.99),H(n,G(0xbf6228),3.648,.003,t,.075,.007,1.995);for(let e=0;e<6;e++)H(n,rr,3.271,.003,t-.84+e*.329,.009,.005,.286),H(n,er,3.548,.006,t-.842+e*.329,.137,.008,.048);e%2==0&&H(n,tr,3.667,-.804,t,.185,1.33,.326)}for(let e of[-.33,-.405,-.504])W(n,rr,3.812,e,-56,3.812,e,56,.033);H(n,Zn,0,3.895,0,7.38,.169,99);let r=K(768,260,e=>{e.fillStyle=`#eff4ed`,e.fillRect(0,0,768,260),e.fillStyle=`#242729`,e.font=`bold 92px MoChit,sans-serif`,e.fillText(`หมอชิต`,208,94),e.fillStyle=`#3c9339`,e.fillRect(0,115,768,46),e.fillStyle=`#ffcc24`,e.fillRect(349,115,72,46),e.fillStyle=`#292b28`,e.font=`bold 60px MoChit,Arial`,e.fillText(`สายสุขุมวิท`,286,226)},.52);for(let e of[-1,1]){H(n,mr,e*3.04,0,0,.354,.018,112);for(let t of[.634,1.9,3.2])H(n,tr,e*t,3.755,0,.126,.193,99);H(n,$n,e*3.65,3.734,0,.134,.418,99)}let i=K(1088,350,e=>{e.fillStyle=`#eee8dc`,e.fillRect(0,0,1088,350),e.fillStyle=`#323939`,e.fillRect(0,0,268,350),e.fillStyle=`#f9ca13`,e.fillRect(268,0,55,350),e.fillStyle=`white`,e.font=`bold 324px MoChit,Arial`,e.fillText(`2`,46,291),e.fillStyle=`#262823`,e.font=`bold 98px MoChit,"Yu Gothic",sans-serif`,e.fillText(`สายสุขุมวิท`,374,139),e.font=`bold 65px MoChit,"Yu Gothic",sans-serif`,e.fillText(`ห้าแยกลาดพร้าว • คูคต`,371,268)},.29);for(let e of[-44,-28,-12,4,12,28,44])qn(n,e,3.83,r);for(let e=-48;e<=48;e+=8){H(n,er,0,1.814,e,.411,3.625,.411),H(n,$n,0,1.563,e,.426,1.182,.426),H(n,tr,0,3.46,e,7.156,.317,.2),H(n,Zn,0,.193,e,.521,.386,.524);for(let t of[-1,1])H(n,tr,t*.664,3.155,e,1.339,.114,.163,0,0,t*.449);for(let t of[-1,1])H(n,Zn,2.61,3.42,e+t*2,.162,.215,3.4),H(n,ar,2.61,3.309,e+t*2,.106,.042,3.4);if(e%16!=0){H(n,Zn,1.7,2.74,e,.23,.739,2.24),H(n,i,1.823,2.74,e,2.17,.678,.014,0,Math.PI/2);for(let t of[-1,1])W(n,Zn,1.7,2.98,e+t*.908,1.7,3.906,e+t*.908,.024)}}return n}var mr=G(0xce9e2f),hr=G(0x999997,.3,.78),gr=G(0xdddacb),_r=G(2369320),vr=G(5129788,.84,.21),yr=G(0xe9b229,.61,.08),br=Math.PI*2;function xr(e){let t=wn(121),n=[0xe0ab26,0xd19a1b,0xdaa418,0xe6af25,0xeab334].map(e=>G(e,.5,.08)),r=new Ie(.0105,.013,.0055,10),i=G(0xf7be36,.41,.12),a=()=>new re(r,i,1e3),o=a(),s=0,c=()=>{o.count=s,o.userData.studs=!0,e.add(o),o=a(),s=0},l=new ye,u=(r,i)=>{s===o.instanceMatrix.count&&c(),H(e,n[Math.floor(t()*5)],r,.002,i,.298,.01,.298);for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)o.setMatrixAt(s++,l.makeTranslation(r+e*.054,.0097,i+t*.054))};for(let t of[-1,1]){for(let r=0;r<360;r++){let i=-53.85+r*.3;u(3.18*t,i),H(e,n[r%4],2.997*t,.002,i,.062,.01,.298),H(e,n[r%4],2.992*t,.009,i,.028,.005,.278)}for(let r=0;r<7;r++){let i=t*(1.047+.295*r);H(e,n[0],i,.002,-11.25,.293,.01,.298);for(let t=-2;t<2;t++)H(e,n[4],i,.009,-11.217+t*.069,.271,.005,.034)}for(let e of[-11.25,-11.55])for(let n of[.15,.45,.75])u(t*n,e);c()}}function Sr(e){let t=wn(3978);function n(e){return K(768,224,n=>{n.fillStyle=`#ddd8be`,n.fillRect(0,0,768,224),n.fillStyle=`#c05018`,n.fillRect(7,7,754,210),n.fillStyle=`#f1e7d5`,n.textAlign=`center`,n.font=`900 87px MoChit,"Yu Gothic", sans-serif`,n.fillText(e,384,111),n.font=`bold 54px MoChit,Arial`,n.fillText(`จุดขึ้นรถไฟ`,384,183),n.globalCompositeOperation=`destination-out`;for(let e=0;e<12500;e++)n.fillRect(t()*768,t()*224,t()**4*5,t()*3);for(let e=0;e<140;e++)n.fillRect(t()*768,t()*224,t()*47,t()*2)})}let r=K(128,128,e=>{e.fillStyle=`#fff5da`,e.beginPath(),e.moveTo(64,6),e.lineTo(125,67),e.lineTo(91,67),e.lineTo(91,120),e.lineTo(37,120),e.lineTo(37,67),e.lineTo(3,67),e.closePath(),e.fill(),e.globalCompositeOperation=`destination-out`;for(let n=0;n<2400;n++)e.fillRect(t()*128,t()*128,t()*3,t()*2)}),i=n(`ขึ้นรถ`);for(let e of[i,r])e.transparent=!0,e.depthWrite=!1,e.opacity=.8,e.roughness=.82;for(let t of[-1,1])for(let n=-50;n<=50;n+=5){for(let[a,o,s,c]of[[i,0,.62,.18],[r,-.54,.17,.17],[r,.54,.17,.17]]){let r=new j(new E(s,c),a);r.position.set(t*2.766,.002,n+o),r.rotation.set(-Math.PI/2,0,-t*Math.PI/2),e.add(r)}for(let r of[-.74,.74])H(e,gr,t*2.49,.001,n+r,.72,.001,.035),H(e,gr,t*2.05,.001,n+r,.078,.001,.035)}}function Cr(e){let t=G(0x9fa4a3,.45,.38);for(let t=0;t<24;t++){let n=-.157*(t+1),r=-12-.304*(t+.5);H(e,G(7960172),0,n-.097,r,2,.194,.304),H(e,hr,0,n,r-.125,1.994,.009,.048),H(e,yr,0,n+.004,r-.08,1.994,.008,.033),H(e,_r,0,n+.003,r-.044,1.994,.006,.031)}H(e,K(512,1024,e=>{e.fillStyle=`#827c71`,e.fillRect(0,0,512,1024);for(let t=0;t<16;t++)for(let n=0;n<4;n++)e.fillStyle=[6,7].includes(t)?`#ae5421`:`#d3cfc1`,e.fillRect(n*128+1,t*64+1,126,62)},.25),0,-1.94,-19.5,2,3.8,.25),H(e,vr,0,-.676,-19.274,1.99,.148,.245),H(e,G(0xf3edc6,.5,0,3),0,-.761,-19.224,1.8,.075,.125);for(let t=0;t<5;t++)H(e,hr,0,-3.448+t*.068,-19.299,1.91,.027,.16);for(let n of[-1,1]){H(e,t,+n,-1.31,-15.82,.1,4.38,7.72);for(let t=0;t<13;t++){let r=-12.25-.596*t;H(e,gr,n*1.052,.501,r,.026,.815,.586),H(e,hr,n*1.05,.075,r,.05,.15,.596)}for(let t of[.87,1.04])W(e,hr,n*1.02,t,-11.97,n*1.02,t,-19.69,.044,12);W(e,hr,n*.852,.91,-11.8,n*.852,-2.95,-19.3,.035,14),W(e,hr,n*.852,.91,-11.8,n*1.022,.91,-11.996,.035,14);for(let t=0;t<6;t++){let r=-12.03-t*1.52;W(e,hr,n*1.02,.04,r,n*1.02,1.04,r,.031);let i=.91+(r+11.8)*.5147;W(e,hr,n*.852,i,r,n*.852,i-.104,r,.018),W(e,hr,n*.852,i-.104,r,n*.977,i-.104,r,.018)}}H(e,t,0,.49,-19.72,2.12,1,.12),H(e,hr,0,1,-19.72,2.19,.068,.157),Cn(0,-15.85,2.12,7.95);let n=K(1024,256,e=>{e.fillStyle=`#fbbd00`,e.fillRect(0,0,1024,256),e.fillStyle=`#181815`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold 144px Arial`,e.fillText(`↓`,86,122,120),e.font=`bold 104px MoChit`,e.fillText(`ทางออก`,337,128,350),e.fillRect(543,34,5,188),e.font=`bold 60px MoChit`,e.fillText(`สวนจตุจักร`,785,86,420),e.font=`600 44px MoChit`,e.fillText(`ตลาดนัดจตุจักร`,785,172,420)},.38);H(e,_r,0,2.68,-11.79,2.1,.55,.16),H(e,n,0,2.68,-11.701,2.05,.515,.012),H(e,n,0,-1.456,-19.315,1.821,.466,.067);for(let t of[-1,1])W(e,hr,.72*t,2.9,-11.79,.72*t,4,-11.79,.021)}function wr(e){let t=K(512,256,e=>{e.fillStyle=`#e8e6d9`,e.fillRect(0,0,512,256),e.fillStyle=`#b42e17`,e.fillRect(6,6,500,156),e.fillStyle=`white`,e.font=`bold 100px MoChit,"Yu Gothic",sans-serif`,e.fillText(`ห้ามเข้า`,52,124),e.fillStyle=`#252525`,e.font=`bold 49px MoChit,Arial`,e.fillText(`เขตหวงห้าม`,123,225)});for(let n of[-1,1]){let r=n*53.72;for(let t=-4;t<=4;t++)W(e,hr,t,0,r,t,1.25,r,.043,12),H(e,vr,t,.04,r,.21,.08,.19);for(let t=0;t<=3;t++)W(e,hr,-4,.163+t*.36,r,4,.163+t*.36,r,.036,12);for(let t=-31;t<=31;t++)W(e,hr,t*.125,.14,r,t*.125,1.22,r,.012,6);for(let n of[-2.5,.5,2.5])H(e,t,n,.858,r,.68,.34,.12)}}function Tr(e){let t=wn(7530),n=[9724726,0xad7e35,7166002,9929800].map(e=>G(e,.78,0)),r=new Le;r.moveTo(-.03,0),r.lineTo(-.011,.012),r.lineTo(.014,.01),r.lineTo(.045,-.001),r.lineTo(0,-.013),r.closePath();let i=new s(r);for(let r=0;r<285;r++){let a=(t()<.5?-1:1)*(t()<.75?3.47+t()*.16:.32+t()*2.5),o=new j(i,n[r%4]);o.rotation.set(-1.54,0,t()*br),o.position.set(a,.003,t()*105-52),o.scale.setScalar(.32+t()*.95),e.add(o)}let a=K(320,170,e=>{e.fillStyle=`#e2c3a7`,e.fillRect(0,0,320,170),e.fillStyle=`#484039`,e.font=`bold 34px MoChit,sans-serif`,e.fillText(`หมอชิต → ๓๐ บาท`,26,71),e.font=`20px MoChit,sans-serif`,e.fillText(`ใช้ได้เฉพาะวันนี้เท่านั้น`,17,119)});for(let[t,n]of[[.51,6.78],[-1.196,-14.6],[2.81,25.6]])H(e,a,t,.002,n,.086,.046,.001,-Math.PI/2,0,-.57),xn(e,_r,t+.019,.003,n+.002,.0016,7e-4,.0016)}function Er(e){let t=On(`concrete_floor`,7633796,.92,.8),n=On(`concrete_floor`,0xbcd8ff,.68,.6,`floor`),r=On(`concrete_floor_worn_001`,0xffffff,1.18,.74,`edge`);r.color.multiplyScalar(2.35);for(let[r,i,a,o]of[[0,8.5,21,66],[0,8.5,-36.84,34.32],[2.625,3.25,-15.84,7.68],[-2.625,3.25,-15.84,7.68]])H(e,t,r,-.892,a,i,1.754,o),kn(e,n,r?Math.sign(r)*1.985:0,a,r?1.97:5.94,o,3.54);for(let t of[-1,1]){kn(e,r,t*3.61,0,1.28,108,2.32);for(let n of[-41.25,-28,-11.97,3.8,18.01,38.4,49])H(e,vr,t*2.01,8e-4,n,1.91,.001,.013);H(e,_r,t*3.58,.001,0,.052,.002,108),H(e,G(0xc47134),t*4.127,.003,0,.077,.005,108),H(e,hr,t*4.22,.002,0,.047,.005,108);for(let n=-53;n<54;n++){for(let r of[-.017,.017])H(e,hr,t*3.58+r,.003,n+.5,.009,.007,.998);for(let r=0;r<16;r++)H(e,vr,t*3.58,.004,n+r/16,.046,.006,.01)}}xr(e),Sr(e),Cr(e),wr(e),Tr(e)}function Dr(){return K(680,816,e=>{let t=e.createRadialGradient(390,242,43,523,291,810);t.addColorStop(0,`#d95123`),t.addColorStop(.69,`#801a11`),t.addColorStop(1,`#310f10`),e.fillStyle=t,e.fillRect(0,0,680,816);let n=wn(321);for(let t=0;t<270;t++){let t=n()*680,r=n()*790,i=1+n()**5*25;J(e,`#ffd3771a`,t,r,i,i,i/2)}e.save(),e.translate(431,396),e.rotate(.205);function r(t,n,r,i){let a=e.createLinearGradient(-n*.5,0,n*.5,0);i.forEach((e,t)=>a.addColorStop(t/(i.length-1),e)),e.fillStyle=a,e.beginPath(),e.roundRect(-n/2,t,n,r,13),e.fill()}let i=[`#55382c`,`#f0d5a7`,`#fff4d7`,`#ddb571`,`#c99853`,`#ffdfa9`,`#755433`];r(-234,247,479,i),r(-207,274,439,[`#100e14`,`#3c3936`,`#211e1f`,`#11101a`,`#0b0b0d`,`#2b2825`,`#111015`]),r(-221,262,27,i),r(202,264,24,i),Y(e,`กาแฟ`,0,-89,82,`#eae4d3`,900,Fn),Y(e,`คั่วเข้ม`,0,-13,31,`#f3ba65`),Y(e,`ดำ`,0,60,66,q,900,`Georgia`),Y(e,`ไม่หวาน`,0,132,44,`#ead39c`);for(let t=0;t<430;t++){let t=n()*250-125,r=n()*402-200,i=n()**3*6+.6;J(e,`#00000073`,t,r,i,i,i*.5),J(e,`#ffffff92`,t+1,r-.5,i*.6,i*.4,i*.2)}e.restore(),e.save(),e.translate(108,336),e.rotate(Math.PI/2),Y(e,`พักสักครู่`,0,0,80,q),e.restore(),J(e,`#110e11`,0,698,680,118),Y(e,`กาแฟหมอชิต`,340,763,62,`#e9d8ba`,700,`Georgia`)},.063)}function Or(){return K(400,410,e=>{J(e,`#f3f5e9`,0,0,400,410),J(e,`#226854`,10,10,380,390),Y(e,`รีไซเคิล`,200,72,58,q);for(let t=0;t<3;t++){e.save(),e.translate(200,205),e.rotate(2.094395*t),e.translate(0,-57),e.fillStyle=q,e.beginPath();for(let[t,n]of[[-62,-14],[25,-14],[25,-34],[64,0],[25,34],[25,14],[-80,14]])e.lineTo(t,n);e.fill(),e.restore()}Y(e,`เฉพาะขวดน้ำ`,200,349,48,q)},.058)}var kr=G(0xe2e1d8,.37,.25),Ar=G(0xb2b8b7,.28,.7),jr=G(5593432,.45,.56),Mr=G(2040868,.4,.18),Nr=G(1214373,.32,.28),Pr=G(0xff9816,.28,.12,.34),Fr=G(0xe2f9fe,.5,.08,1.42),Ir=new l({color:0x9dc3c7,transparent:!0,depthWrite:!1,opacity:.079,roughness:.081,metalness:.26}),Lr=[[`น้ำแร่`,`ธรรมชาติ`,`#daebfb`,`#077597`,0xb3dbed],[`ชาเขียว`,`ใบชา`,`#6cb122`,`#f8ffdc`,0xb1a12e],[`ชาเข้ม`,`หอม`,`#165e32`,`#f3de79`,0x9e8b1d],[`โซดา`,`ซ่า`,`#0849c4`,`#f2f7ff`,0x9de1ff],[`กาแฟ`,`ดำ`,`#14171c`,`#dca865`,1775121],[`ลาเต้`,`นม`,`#ded9bb`,`#3b2117`,0xbf7d38],[`แอปเปิล`,`สด`,`#da2b16`,`#ffffff`,0xff9915],[`มะนาว`,`เปรี้ยว`,`#f4d929`,`#186346`,0xffd839],[`กาแฟ`,`หวานน้อย`,`#a8511d`,`#ffdb7c`,3219731],[`โคล่า`,`ดั้งเดิม`,`#be071e`,`#ffeee7`,2757905],[`เกลือแร่`,`กีฬา`,`#79d5de`,`#0949a7`,0xb2dcdf],[`ชาแดง`,`ยามบ่าย`,`#f5cda9`,`#932718`,0xd87b23]];function Rr(){let e=K(2048,1536,e=>{Lr.forEach(([t,n,r,i],a)=>{e.save(),e.translate(a%4*512,Math.floor(a/4)*512),J(e,r,0,0,512,512),J(e,i,0,14,512,8),J(e,i,0,473,512,21),Y(e,n,256,81,42,i),e.save(),e.translate(256,239),e.rotate(-.14),e.scale(1,1.87),Y(e,t,0,0,284/t.length,i,900),e.restore(),J(e,i,175,401,162,47,6),Y(e,a===4||a===8?`185 ก.`:`500 มล.`,256,426,35,r);for(let t=0;t<21;t++)J(e,i,12+t*4,97,1+t%4,233);let o=e.createLinearGradient(86,0,421,0);for(let[e,t]of[[0,.6],[.22,0],[.27,.25],[.55,0],[.61,.43],[.74,0],[1,.62]])o.addColorStop(e,`rgba(255,255,255,`+t+`)`);e.fillStyle=o,e.fillRect(0,0,512,512),e.restore()})},.42);return e.roughness=.28,Lr.map(([,,,,t],n)=>{let r=new Ie(.032,.032,.11,12,1,!0,-Math.PI),i=r.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setXY(e,(n%4+.004+i.getX(e)*.992)/4,(2-Math.floor(n/4)+.004+i.getY(e)*.992)/3);return{bottle:r,print:e,liquid:G(t,.145,.21,.45),can:n===4||n===8}})}function zr(){return{prices:[!1,!0].map(e=>K(1550,51,t=>{J(t,e?`#bd1e16`:`#1177ce`,0,0,1550,51);for(let n=0;n<12;n++){let r=(n+.5)*1550/12;J(t,q,r-53,15,106,34,5),Y(t,e?`เครื่องดื่มร้อน`:`เครื่องดื่มเย็น`,r,8,13,q),Y(t,[`๑๔ บาท`,`๑๖ บาท`,`๑๕ บาท`,`๑๓ บาท`][n%4],r,33,30,Nn,900)}},.48)),ic:K(288,381,e=>{J(e,Nn,0,0,288,381),J(e,`#93dfcd`,18,21,252,89,6),Y(e,`รับชำระเงิน`,144,52,29),Y(e,`๐ บาท`,222,86,28),J(e,`#27a4d2`,26,133,236,159,30),Y(e,`แตะ`,144,196,92,q),Y(e,`แตะบัตรที่นี่`,144,264,21,q),Y(e,`บัตรโดยสาร`,144,335,23,q)},.64),logo:K(731,105,e=>{J(e,`#f3faf7`,0,0,731,105),Y(e,`น้ำใส`,158,45,91,`#00a3bc`,900),Y(e,`พักที่สถานี`,492,51,35,`#045672`),J(e,`#0885b0`,652,0,79,105),Y(e,`๒๔ ชม.`,690,59,31,q)},.78),advert:K(850,300,e=>{let t=e.createLinearGradient(0,0,830,300);t.addColorStop(0,`#01558d`),t.addColorStop(1,`#73c9db`),e.fillStyle=t,e.fillRect(0,0,850,300);let n=wn(51);for(let t=0;t<70;t++){let t=n()*850,r=n()*300,i=n()**3*28+3;J(e,`#ffffff20`,t-i,r-i,i*2,i*2,i),J(e,`#ffffff50`,t-i*.58,r-i*.46,i*.37,i*.32,i)}Y(e,`น้ำจากต้นธาร`,318,112,70,q,600,Fn),Y(e,`สดชื่นจากธรรมชาติ`,315,225,36,q),e.translate(734,141),e.rotate(.25),J(e,`#a1deff`,-51,-92,102,219,24),J(e,q,-26,-117,52,29,6),J(e,`#f4fcff`,-52,-42,104,122,3),Y(e,`น้ำแร่`,0,15,30,`#116887`)}),info:K(412,400,e=>{J(e,q,0,0,412,400),J(e,`#156287`,0,0,412,61),Y(e,`หมายเลขตู้เครื่องดื่ม`,207,32,35,q),Y(e,`ก ท – ๐ ๘ ๓ ๔`,206,113,53),Y(e,`กรณีไม่ได้รับสินค้าหรือเงินทอน`,206,181,23),Y(e,`แจ้งยอดเงินและชื่อสินค้า`,206,221,23),J(e,`#fbe53a`,16,260,380,66),Y(e,`กรุณาติดต่อเจ้าหน้าที่สถานี`,206,296,28),Y(e,`ศูนย์บริการเครื่องดื่ม`,206,362,31)}),stock:Rr()}}function Br(e,t,n){H(e,Fr,0,1.36,.241,1.113,.88,.03),H(e,Fr,0,1.737,.345,1.105,.015,.155);for(let r=0;r<3;r++){let i=.953+r*.268,a=r===0&&n,o=a?G(0xff400e,.27,.12,1.75):G(3717375,.25,.1,1.8);H(e,kr,0,i-.026,.349,1.109,.065,.193),In(e,t.prices[+a],0,i-.012,.447,1.1,.036),H(e,jr,0,i-.047,.445,1.102,.025,.012);for(let s=0;s<12;s++){let c=(s-5.5)*1.1/12,l=a?[4,8,5][s%3]:(s+r*3+ +!!n)%12,{bottle:u,print:d,liquid:f,can:p}=t.stock[l],m=new j(u,d);m.position.set(c,i+.079,.367),m.rotation.y=.085*Math.sin(31*s+r),e.add(m),W(e,p?Ar:f,c,i+.006,.367,c,i+.025,.367,.031,12),W(e,p?Ar:f,c,i+.133,.367,c,i+(p?.14:.168),.367,.031,12),p||(W(e,f,c,i+.167,.367,c,i+.18,.367,.023),W(e,l===1?Nr:kr,c,i+.18,.367,c,i+.201,.367,.015)),W(e,Ar,c,i-.047,.449,c,i-.047,.463,.011,10).scale.x*=2.42,W(e,o,c,i-.047,.463,c,i-.047,.466,.008,10).scale.x*=2.41}}H(e,Ir,0,1.319,.433,1.105,.847,.002);for(let t of[-1,1])H(e,kr,.585*t,1.374,.359,.061,.973,.187),H(e,Ar,.553*t,1.374,.445,.009,.964,.01)}function Vr(e,t,n,r,i){Cn(.28*r,n,.928,1.237);let a=X(e,.28*r,0,n,r*Math.PI*.5),o=i?Nr:kr;U(a,o,0,.973,-.05,1.224,1.804,.643,.031),U(a,o,0,.481,.336,1.225,.819,.219,.019),H(a,jr,0,.892,.35,1.198,.009,.194),U(a,kr,0,1.793,.356,1.224,.139,.207,.013),In(a,t.logo,0,1.794,.46,.895,.124);for(let e of[-1,1]){H(a,jr,0,.057,e*.284,1.225,.077,.136),H(a,Mr,e*.606,.975,.255,.009,1.762,.024),W(a,Ar,.505*e,.027,.36,.505*e,.127,.36,.021),H(a,Mr,.49*e,.014,.1,.105,.027,.72),In(a,t.logo,.613*e,1.498,-.049,.58,.092,e*Math.PI*.5),In(a,t.info,.614*e,.609,.088,.18,.173,e*Math.PI*.5);for(let t=0;t<9;t++)H(a,jr,e*.6125,.153+t*.019,-.068,.002,.008,.357);for(let t=0;t<2;t++)H(a,Ar,.614*e,.353+t*.994,.255,.017,.115,.037)}Br(a,t,i),U(a,Ar,.352,.68,.455,.415,.356,.031,.013),U(a,Mr,.266,.69,.495,.182,.261,.076,.019),In(a,t.ic,.266,.692,.534,.155,.211),W(a,Ar,.464,.762,.461,.464,.762,.502,.06,16),H(a,Mr,.464,.761,.505,.009,.067,.007),W(a,Pr,.465,.619,.479,.465,.619,.509,.029,12),U(a,Pr,.487,.617,.516,.084,.021,.025,.007,0,0,-.34),H(a,Mr,.339,.45,.459,.222,.061,.039),H(a,Pr,.339,.451,.482,.175,.006,.008),U(a,Ar,.353,.303,.455,.197,.129,.028,.009),H(a,Mr,.353,.302,.474,.175,.106,.009),H(a,Ar,.353,.325,.481,.163,.052,.009,-.18),W(a,jr,.553,.424,.438,.553,.424,.462,.016),H(a,Mr,.553,.424,.463,.004,.019,.006),U(a,Ar,-.223,.392,.461,.689,.223,.043,.016),U(a,Mr,-.223,.392,.482,.641,.192,.026,.009),H(a,jr,-.223,.421,.497,.612,.121,.014,-.11),H(a,Ar,-.223,.337,.495,.619,.014,.036),H(a,Fr,-.223,.472,.507,.556,.006,.006),In(a,t.advert,-.219,.687,.447,.653,.227);for(let e=0;e<6;e++)H(a,jr,-.079,.128+e*.019,.447,.918,.006,.004);for(let e=0;e<12;e++)H(a,o,-.546+e*.083,.167,.45,.008,.122,.005);H(a,jr,0,.94,-.376,1.135,1.652,.014),H(a,o,0,.94,-.384,1.106,1.634,.016);for(let e=0;e<10;e++)H(a,jr,0,.233+e*.02,-.394,.68,.009,.005);W(a,Mr,-.5,.049,-.411,-.5,.45,-.39,.019),W(a,Mr,-.5,.049,-.411,.59,.033,-.415,.019)}function Hr(e,t,n){Cn(.258*n,t,.577,.655);let r=X(e,.258*n,0,t,n*Math.PI/2);U(r,jr,0,.552,0,.65,1.043,.554,.028),U(r,Mr,0,.58,.275,.605,.968,.023,.011),H(r,jr,0,.376,.298,.567,.512,.018),H(r,Mr,0,.041,0,.629,.082,.486),H(r,Ar,0,.651,.313,.58,.015,.012),In(r,K(620,107,e=>{J(e,q,0,0,620,107),J(e,`#0684b2`,0,0,310,34),J(e,`#19824c`,310,0,310,34),Y(e,`กระป๋องและขวด`,156,18,25,q),Y(e,`ขวดพลาสติก`,465,18,25,q),Y(e,`ขวดแก้ว`,156,75,34),Y(e,`ขวดน้ำ`,465,75,34)}),0,.744,.288,.57,.098),In(r,Or(),-.326,.711,.03,.241,.248,-Math.PI*.5);for(let e of[-.326,.326]){H(r,Mr,e,.153,0,.004,.006,.496),H(r,Mr,e,.99,0,.004,.007,.496);for(let t=-1;t<=1;t++)H(r,Mr,e,.231+t*.022,0,.004,.007,.28)}for(let e of[-1,1])W(r,Ar,.141*e,.909,.285,.141*e,.909,.306,.099,24),W(r,G(461066),.141*e,.909,.305,.141*e,.909,.312,.081,24),W(r,Ar,.256*e,.598,.307,.256*e,.598,.316,.011)}function Ur(e){let t=zr();Vr(e,t,4.55,1,!1),In(e,Dr(),.24,1.43,5.166,.568,.681),Vr(e,t,3.21,1,!0),Vr(e,t,-28.36,-1,!1),Hr(e,5.57,1),Hr(e,-29.38,-1);let n=new j(t.stock[9].bottle,t.stock[9].print);n.rotation.set(.17,.4,1.58),n.position.set(.501,.029,5.17),n.scale.set(.89,.72,.92),e.add(n),W(e,Ar,.464,.029,5.187,.539,.029,5.154,.026,12)}function Wr(e){let t=wn(207),n=e.createLinearGradient(0,40,792,0);for(let e=0;e<=31;e++)n.addColorStop(e/31,e%7==0?`#ffffff1b`:`#2818050c`);e.fillStyle=n,e.fillRect(0,0,800,1100);for(let n=0;n<7e3;n++)J(e,n%3==0?`#ffffff35`:`#301a1018`,t()*790,t()*1100,t()*2+1,1)}function Gr(e,t,n,r,i,a){e.save(),e.translate(n,r),e.rotate(Math.PI/2),Y(e,t,i*1.5,0,i*.77,a),e.restore()}function Kr(){return K(800,1100,e=>{let t=`#172f54`;J(e,q,0,0,800,1100),J(e,t,0,0,800,94),Y(e,`แผนที่รถไฟฟ้ากรุงเทพฯ`,251,49,41,q,700,void 0,462),Y(e,`เส้นทางจำลอง`,637,48,26,q,700,void 0,264);let n=[[Pn,0,380,420,380,492,452,642,452,687,407,687,256],[`#f8bf04`,0,394,412,394,484,466,760,466,800,426],[`#569ecb`,555,100,555,194,662,301,662,716,780,834,780,931],[`#57a347`,368,370,368,602,461,695,648,695,648,306,539,197,442,197,368,271,368,370],[`#e34842`,800,250,734,250,585,399,505,399,473,367,301,367,280,388,280,597],[`#19549d`,0,725,155,725,326,554,504,554,615,443,615,223,727,111],[`#be5199`,0,809,138,809,301,646,457,646,740,363,800,363],[`#8856b3`,260,922,260,867,557,570,675,570,769,664,800,664],[`#066961`,162,94,162,155,700,693,700,926],[`#ec8121`,0,288,260,288,443,105],[`#66ac96`,0,553,211,553,531,233,800,233],[`#9e493b`,112,96,112,505,0,617],[`#ddba83`,56,925,220,761,493,761,619,887,800,887],[`#2486a5`,0,199,268,199,382,313,610,313,800,123]];for(let[t,...r]of n){e.beginPath(),e.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.strokeStyle=t,e.lineWidth=8,e.stroke();for(let t=2;t<r.length;t+=2){let n=r[t-2],i=r[t-1],a=r[t]-n,o=r[t+1]-i,s=Math.ceil(Math.hypot(a,o)/50);for(let t=0;t<s;t++){let r=n+a*t/s,c=i+o*t/s;J(e,Nn,r-6,c-6,12,12,5),J(e,q,r-4,c-4,8,8,4)}}}for(let[t,n,r]of[[`อารีย์`,368,393],[`สยาม`,395,642],[`สนามเป้า`,268,379],[`พญาไท`,84,378],[`อโศก`,665,451],[`ชิดลม`,662,576],[`คูคต`,404,236],[`ลาดพร้าว`,650,288],[`พร้อมพงษ์`,611,697],[`เพลินจิต`,367,569],[`เคหะฯ`,292,826],[`ศาลาแดง`,497,696],[`นานา`,541,397],[`ห้าแยก`,474,195],[`สะพานควาย`,144,381]])J(e,q,n-37,r-16,74,30,3),Y(e,t,n,r,18);J(e,`#d1212c`,158,302,118,49,9),Y(e,`หมอชิต`,217,326,31,q),J(e,`#d1212c`,211,339,12,45),J(e,t,0,935,800,165),Y(e,`สายสุขุมวิท`,173,991,36,q),Y(e,`จุดเปลี่ยนเส้นทาง`,536,989,28,q),Y(e,`ไปศูนย์ข้อมูล กรุณาใช้ชานชาลา ๑`,387,1052,24,q),Wr(e)},.16)}function qr(){return K(800,1100,e=>{let t=`#113462`,n=`#eb4417`;J(e,`#f9e9ce`,0,0,800,1100);for(let r of[87,226,350,462,591,735]){let i=230+70*Math.sin(r*2);J(e,t,r-6,0,12,i),J(e,Nn,r-48,i-137,96,279),J(e,n,r-61,i-116,122,234,53);for(let t=-8;t<=8;t++)J(e,`#712a224c`,r-51,i+t*13,102,3);Gr(e,`หมอชิต`,r,i-52,45,`#ffebc5`)}Y(e,`เทศกาลจตุจักร`,400,442,38,t),Y(e,`กรุงเทพฯ หมอชิต`,400,565,121,t,700,Fn),Y(e,`งานดนตรี`,400,731,141,n,700,Fn),J(e,t,0,843,800,257),Y(e,`๒๙–๓๐ ส.ค.`,400,931,85,q),Y(e,`ห้าโมงเย็นถึงสองทุ่ม สวนจตุจักร`,400,1028,34,q),Wr(e)},.11)}async function Jr(){let e=new m().setPath(`./station/`),[t,n]=await Promise.all([e.loadAsync(`kanchanaburi.webp`),e.loadAsync(`ramen.webp`)]);return[K(800,1100,e=>{J(e,`#f9f4e9`,0,0,800,1100),e.drawImage(t,0,0,800,534),e.save(),e.shadowColor=`#092041`,e.shadowBlur=14,Y(e,`นั่งรถไฟเที่ยวไทย`,312,87,64,q),e.restore(),Y(e,`เส้นทางสายกาญจน์`,400,634,64,`#142444`),Y(e,`เลียบลำน้ำแควน้อย ผ่านสะพานถ้ำกระแซ`,400,730,36,`#112243`,500,void 0,716),J(e,Pn,67,795,665,4),Y(e,`นิทรรศการภาพถ่ายรถไฟไทย`,400,870,43),Y(e,`10:00–18:00   ปิดวันจันทร์   เข้าชมฟรี`,400,953,34),Y(e,`หอนิทรรศการ สถานีหมอชิต`,400,1030,28,`#1c5889`),Wr(e)},.14),K(800,1100,e=>{J(e,`#241c1b`,0,0,800,1100),e.drawImage(n,-237,229,1333,751);let t=e.createLinearGradient(0,90,0,1e3);t.addColorStop(.14,`#241c1b`),t.addColorStop(.36,`#241c1b00`),t.addColorStop(.77,`#241c1b00`),t.addColorStop(.98,`#241c1b`),e.fillStyle=t,e.fillRect(0,90,800,910),Y(e,`อร่อยทุกหยด`,402,153,88,q,700,Fn),J(e,`#c32815`,639,323,98,435),Gr(e,`รสจัดจ้าน`,687,425,64,q),Y(e,`ร้านราเมง`,329,924,78,q,700,Fn),Y(e,`เดินจากสถานีหมอชิต ๑ นาที`,302,1028,34,q,700,void 0,522),Y(e,`เปิดทุกวัน`,670,1028,30,`#ffc756`),Wr(e)},.13),qr(),Kr()]}var Yr=new WeakSet;function Xr(){return new Promise(e=>setTimeout(e,0))}async function Zr(e,t){let n=new Set;t.traverse(e=>{if(!(e instanceof j))return;let t=e.material.map;(t instanceof we||t instanceof _e)&&n.add(t)});let r=0;for(let t of n){if(Yr.has(t))continue;Yr.add(t),e.initTexture(t);let n=t.image,i=n?.width??t.mipmaps?.[0]?.width??0,a=n?.height??t.mipmaps?.[0]?.height??0;r+=i*a,r>=4194304&&(r=0,await Xr())}await Qr(e)}async function Qr(e){let t=e.backend;t.device?.queue&&await t.device.queue.onSubmittedWorkDone()}var $r=G(0x989c9a,.34,.72),ei=G(5725017,.55,.53),ti=G(0xb8b6a9,.52,.31),ni=G(2631976,.6,.12),ri=G(0xc47732,.34,.055),ii=G(0xd38f43,.35,.05),ai=G(0xcead79,.4,.055);function oi(e,t,n,r){e.position.x===0&&Cn(0,t,.55,1.997);let i=X(e,0,0,t,Math.PI/2);H(i,ei,0,1.434,0,1.978,1.462,.125),U(i,$r,0,2.167,0,2.023,.063,.192,.011),H(i,ei,0,.688,0,1.976,.039,.156);for(let e of[-1,1]){let t=.941*e;H(i,$r,t,1.076,0,.069,2.152,.16),H(i,ei,t,.023,0,.139,.045,.505),H(i,$r,t,.108,0,.084,.143,.197);for(let e of[-1,1])W(i,$r,t,.045,.19*e,t,.063,.19*e,.019,6);let a=X(i,0,1.436,.067*e,e===1?0:Math.PI);H(a,ni,0,0,0,1.814,1.395,.024),H(a,ti,0,0,.012,1.793,1.366,.018),H(a,$r,0,0,.032,.024,1.371,.023),H(a,$r,0,-.661,.027,1.82,.033,.031),H(a,$r,0,.661,.027,1.82,.033,.031);for(let t of[-1,1]){let i=(r+(e>0?0:2)+(t<0?0:1))%n.length,o=t*.449;In(a,n[i],o,.006,.024,.856,1.205,0,0,.003*e*t);for(let e of[-1,1])W(a,$r,o+e*.375,.578,.024,o+e*.375,.578,.03,.009,6);H(a,ei,o,.636,.043,.121,.018,.011)}}}function si(){let e=[[.337,.537],[.37,.552],[.427,.547],[.447,.514],[.451,.447],[.422,.244],[.43,.171],[.469,.13],[.525,.128],[.613,.105],[.729,.068],[.783,.052],[.799,.031],[.793,.008],[.77,.002],[.686,.024],[.568,.065],[.46,.082],[.411,.106],[.384,.179],[.39,.373],[.407,.478],[.387,.504],[.328,.508]],t=[-1,-.962,-.82,-.5,0,.5,.82,.962,1],n=[],r=[],i=[];for(let a=0;a<e.length;a++){let[o,s]=e[a],c=Math.min(1,Math.max(0,(o-.43)/.13));for(let l=0;l<t.length;l++){let u=t[l],d=u**2,f=(c*.057+(1-c)*.029)*d,p=Math.abs(u)===1?-.012:0,m=.239-.022*c-.015*(Math.max(.75,o)-.75)/.05;if(n.push(m*u,o+(f+p)*(1-c)-.028*d**4*c,s+(f+p)*c-.019*d**3*(1-c)),r.push(u*.5+.5,a/e.length),l===0)continue;let h=a*t.length+l-1,g=(a+1)%e.length*t.length+l-1;i.push(h,h+1,g,g,h+1,g+1)}}for(let a of[0,t.length-1]){let o=n.length/3,s=[];for(let i=0;i<e.length;i++){let e=(i*t.length+a)*3;n.push(n[e],n[e+1],n[e+2]),r.push(n[e+2],n[e+1]),s.push(new de(n[e+1],n[e+2]))}for(let[e,t,n]of ne.triangulateShape(s,[]))a===0?i.push(o+e,o+n,o+t):i.push(o+e,o+t,o+n)}let a=new ke;return a.setAttribute(`position`,new g(n,3)),a.setAttribute(`uv`,new g(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function ci(e,t,n,r,i){let a=n*.53;e.position.x===0&&Cn(0,t,1.28,a+.11);let o=X(e,0,0,t,Math.PI/2);for(let e of[a*.382,-a*.382]){U(o,ei,e,.052,0,.104,.098,.955,.024);for(let t of[-1,1])H(o,ni,e,.016,t*.425,.126,.031,.169),W(o,$r,e,.086,t*.421,e,.112,t*.421,.015,6),H(o,ei,e,.211,t*.232,.069,.322,.126,-.225*t);H(o,ei,e,.302,0,.067,.072,.988)}for(let e of[-1,1]){let t=X(o,0,0,e*.041,e<0?Math.PI:0);H(t,ei,0,.34,.266,a+.047,.079,.193),H(t,$r,0,.342,.373,a+.038,.019,.025);for(let a=0;a<n;a++){let o=(a-(n-1)*.5)*.53,s=new j(r,a===0||a===n-1?i:(a+e)%2?ri:ii);s.position.set(o,0,0),t.add(s),H(t,ei,o,.386,.245,.285,.044,.199);for(let e of[-1,1])W(t,$r,o+.135*e,.68,.056,o+.135*e,.68,.108,.009)}for(let e=0;e<=n;e++){if(e!==0&&e!==n&&e%2==1)continue;let r=(e-n*.5)*.53;H(t,ei,r,.403,.271,.039,.124,.138),W(t,$r,r,.401,.24,r,.608,.129,.019),W(t,$r,r,.421,.309,r,.614,.405,.019),U(t,ni,r,.618,.266,.05,.045,.355,.02)}}}function li(e){let t=K(480,680,e=>{J(e,`#cec7b3`,0,0,480,680),Y(e,`ข่าววันนี้`,242,64,73,Nn,700,Fn),J(e,Nn,18,119,444,3),Y(e,`ฉบับเย็น ศิลปวัฒนธรรม กรุงเทพฯ`,239,148,23),J(e,Nn,18,172,444,6),J(e,`#75838a`,32,195,197,133),J(e,`#333837`,32,275,197,53);let t=wn(275);for(let n=0;n<32;n++){let r=t()*80;J(e,n%2?`#323736`:`#656560`,33+n*6,289-r,8,r)}e.save(),e.translate(398,416),e.rotate(Math.PI/2),Y(e,`ร้อนนี้ที่จตุจักร`,0,0,47),e.restore();for(let n=24;n<338;n+=20)for(let r=n<230?356:204;r<645;r+=15)t()>.1&&J(e,`#504a40`,n,r,12,t()*6+4)});H(e,G(0xaf9d7e),.374,.449,-3.97,.22,.012,.165,0,.17,.142),In(e,t,.374,.458,-3.97,.165,.22,Math.PI/2+.17,-Math.PI/2-.142)}function ui(e,t,n,r){let i=X(e,t,.016,n,r);i.rotation.z=.216;let a=G(2437713,.71,0),o=G(6838342,.48,.12);W(i,$r,0,0,0,0,.761,0,.006),W(i,ni,0,-.012,0,0,.038,0,.008);for(let e=0;e<9;e++){let t=e*2*Math.PI/9,n=.034*Math.cos(t),r=.034*Math.sin(t);W(i,a,n*.17,.077,r*.17,n*.84,.626,r*.84,.014,6),W(i,a,n*.84,.626,r*.84,n,.718+Math.cos(t*7)*.013,r,.017,6)}W(i,o,0,.59,0,0,.617,0,.047);let s=new Me([new M(0,.744,0),new M(0,.84,0),new M(.012,.871,0),new M(.057,.88,0),new M(.081,.863,0),new M(.081,.834,0)]);i.add(new j(new oe(s,16,.012,8,!1),o))}async function di(e,t){let n=await Jr();await Xr();let r=X(e,0,0,0);r.name=`อุปกรณ์สถานีหมอชิต`,Xn(r),await Xr(),Ur(r),await Xr();let i=si();for(let e of[-44,-20,-4,28,44])ci(t,e,6,i,ai);for(let[e,r]of[-35,-28,-11,5,12,20,35].entries())oi(t,r,n,e%4);for(let e of[-43.84,-34.8,-4,20.33,35.7,45.6])ci(r,e,5,i,e<0?ai:ii);li(r),ui(r,.394,7.917,-.3),ui(r,-.171,-2.483,-Math.PI/2),[-38.12,-21.67,-6.56,1.52,12.68,27.4,42.41].forEach((e,t)=>oi(r,e,n,(t*3+2)%4))}function fi(e,t,n,r,i,a=`#202528`){e.font=`bold `+n+`px MoChit,Arial, "Yu Gothic", Meiryo, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=a,e.fillText(t,r,i)}function pi(e,t,n,r){let i=wn(r),a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,`rgba(48,34,16,0.38)`),a.addColorStop(.04,`rgba(70,57,19,.04)`),a.addColorStop(.64,`rgba(70,57,19,0)`),a.addColorStop(.94,`rgba(50,36,19,.12)`),a.addColorStop(1,`rgba(36,27,21,.45)`),e.fillStyle=a,e.fillRect(0,0,t,n);for(let r=0;r<280;r++){let r=i()*t,a=.5+i()**3*12,o=e.createLinearGradient(0,0,0,n*(.06+i()**2));o.addColorStop(0,`rgba(76,46,21,`+(.02+i()**2*.17)+`)`),o.addColorStop(1,`rgba(120,65,28,0)`),e.fillStyle=o,e.fillRect(r,0,a,n)}for(let r=0;r<8e3;r++)e.fillStyle=r%4?`#26170e22`:`#dad5bd24`,e.fillRect(i()*t,n*(1-i()**2),i()*1.8,i()*2);for(let r=0;r<80;r++){let a=i()*t,o=n*(1-i()**3);e.strokeStyle=r%3?`#150e0c29`:`#faf4da65`,e.lineWidth=i()*2,e.beginPath(),e.moveTo(a,o),e.lineTo(a+(i()-.5)*150,o+(i()-.5)*30),e.stroke()}}function mi(){let e=K(768,576,e=>{e.fillStyle=`rgba(97,159,152,.105)`,e.fillRect(0,0,768,576),e.fillStyle=`#b7c7c6ce`;for(let t of[102,115,128])for(let n=0;n<768;n+=16)e.beginPath(),e.arc(n+8,t,t===115?3:1.5,0,2*Math.PI),e.fill();fi(e,`กระจกนิรภัย   ●   12`,8,104,556,`#9daba9cf`),pi(e,768,576,56)});e.transparent=!0,e.depthWrite=!1,e.side=2,e.forceSinglePass=!0,e.roughness=.17,e.metalness=.24;let t=K(1536,1344,e=>{for(let t=0;t<21;t++){let n=t%3*512,r=Math.floor(t/3)*192;e.save(),e.translate(n,r),e.fillStyle=`#332e29`,e.fillRect(0,0,512,192),e.fillStyle=`#f6f5ed`,e.fillRect(4,4,504,184),e.fillStyle=`#e6580a`,e.fillRect(4,4,504,12),fi(e,String(3+Math.floor(t/4)),132,78,92),fi(e,`ตู้ที่`,46,191,103),fi(e,String(t%4+1),124,329,96),fi(e,`ประตู`,39,432,106),fi(e,`ขบวน`,24,184,153),fi(e,`ลำดับ`,24,420,153),e.fillStyle=`#585955`,e.fillRect(255,29,2,142),e.restore()}}),n=K(768,200,e=>{e.fillStyle=`#eee9db`,e.fillRect(0,0,768,200),e.fillStyle=`#fac500`,e.fillRect(3,3,762,72),e.fillStyle=`#1f2426`,e.beginPath(),e.moveTo(94,14),e.lineTo(177,159),e.lineTo(11,159),e.fill(),fi(e,`!`,100,94,112,`#ffce24`),fi(e,`ระวังประตูกั้นชานชาลา`,41,470,41),fi(e,`กรุณายืนห่างจากประตู`,34,469,113),fi(e,`โปรดรอหลังเส้นสีเหลือง`,24,466,166),pi(e,768,200,82)}),r=K(384,432,e=>{e.fillStyle=`#c22518`,e.fillRect(0,0,384,432),e.fillStyle=`#fffefa`,e.fillRect(7,7,370,321),e.fillStyle=`#1c1c1a`,e.fillRect(82,104,33,149),e.fillRect(116,143,42,77),e.fillRect(153,147,116,24);for(let t=0;t<4;t++)e.fillRect(118+t*20,170,15,49-t*3);e.strokeStyle=`#d12317`,e.lineWidth=24,e.beginPath(),e.arc(192,168,132,0,Math.PI*2),e.moveTo(92,75),e.lineTo(280,264),e.stroke(),fi(e,`ห้ามจับ`,49,192,367,`#fffcf5`),fi(e,`ระวังหนีบมือ`,24,192,409,`#fffcf5`)}),i=[24,573,4612].map(e=>{let t=K(320,640,t=>{t.fillStyle=`#dbdcd5`,t.fillRect(0,0,320,640),t.fillStyle=`#ec600d`,t.fillRect(0,62,320,52),t.fillStyle=`#d34009`,t.fillRect(0,119,320,9),t.fillStyle=`#232426`,t.fillRect(19,510,65,31),fi(t,`รหัสผลิต`,8,52,518,`#bdbdb1`),fi(t,`๒๑-`+(7e3+e),8,52,530,`#bdbdb1`);for(let e=0;e<10;e++)t.fillStyle=`#a3a29a`,t.fillRect(168,481+e*9,120,5),t.fillStyle=`#35342e`,t.fillRect(170,482+e*9,116,2);pi(t,320,640,e)});return t.roughness=.5,t.metalness=.18,t}),a=K(320,304,e=>{e.fillStyle=`#b61a12`,e.fillRect(0,0,320,304),fi(e,`เปิดฉุกเฉิน`,40,160,43,`#fffaec`),fi(e,`ฉุกเฉิน`,24,160,272,`#fffaec`)}),o=K(768,384,e=>{let t=wn(48792);e.fillStyle=`#c5c8c4`,e.fillRect(0,0,768,384);for(let n=0;n<5400;n++)e.fillStyle=n%3?`#eae5d831`:`#3830292a`,e.fillRect(t()*900-132,t()*384,15+t()*117,.65);pi(e,768,384,17);for(let t of[33,735])for(let n of[35,349])e.fillStyle=`#3d3c37`,e.beginPath(),e.arc(t,n,10,0,Math.PI*2),e.fill(),e.fillStyle=`#bab9b2`,e.beginPath(),e.arc(t,n,8.4,0,Math.PI*2),e.fill(),e.fillStyle=`#342e27`,e.fillRect(t-6,n-1.5,12,3),e.fillRect(t-1.5,n-6,3,12)});return o.metalness=.73,o.roughness=.35,o.bumpMap=o.map,o.bumpScale=35e-5,{glass:e,boards:t,notice:n,red:r,panels:i,stop:a,brushed:o}}function hi(e,t,n,r,i,a,o,s,c=3,l=7){let u=new E(a,o);if(s!==void 0){let e=u.attributes.uv;for(let t=0;t<e.count;t++){let n=(s%c+.003+e.getX(t)*.994)/c,r=(l-1-Math.floor(s/c)+.006+e.getY(t)*.988)/l;e.setXY(t,n,r)}}let d=new j(u,t);return d.position.set(n,r,i),e.add(d),d}var gi=G(0xc6cbc6,.32,.69),_i=G(0xd9dcd6,.21,.77),vi=G(9013633,.56,.56),yi=G(2106146,.75),bi=G(3422262,.81),xi=G(0xe75e10,.48),Si=G(0xfab620,.47),Ci=G(0xd6d8d1,.47,.18),wi=G(0xa1fdb6,.18,.15,1.4);function Ti(e,t,n){let r=t*.55;hi(e,n.glass,r,.614,0,1.048,.815);for(let[t,n]of[[.171,.104],[1.05,.126]])U(e,gi,r,t,0,1.089,n,.069,.008),H(e,yi,r,t>.5?.984:.226,.003,1.08,.014,.043),H(e,_i,r,t+n/2-.006,.035,1.076,.008,.004);H(e,bi,t*.009,.618,0,.017,.966,.054),H(e,yi,t*.065,.604,0,.017,.762,.037),H(e,gi,t*.041,.611,0,.049,.819,.061),H(e,Si,t*.04,.611,.031,.036,.81,.003),H(e,yi,t*1.079,.601,0,.025,.8,.069),H(e,xi,r,1.038,.0356,1.054,.049,.003),H(e,xi,r,.154,.035,1.048,.011,.003);for(let n of[0,1])for(let r of[-1,1])H(e,Ci,t*(.124+n*.033),1.038+r*.01,.038,.01,.03,.002,0,0,t*r*.78);t===1&&hi(e,n.red,.906,.775,.004,.106,.12)}function Ei(e,t,n,r){let i=t*1.39;H(e,bi,i,.026,0,.61,.05,.348),H(e,vi,i,.089,0,.555,.095,.29),U(e,Ci,i,.646,0,.58,1.111,.307,.02),H(e,yi,i,.654,.151,.534,1.064,.012),hi(e,r.panels[(n+t+3)%3],i,.654,.159,.527,1.056),U(e,vi,i,1.209,0,.574,.038,.307,.009),U(e,gi,i,1.229,0,.582,.033,.315,.013),hi(e,r.brushed,i,1.246,0,.555,.287).rotation.x=-Math.PI/2,t>0&&n%4!=0?hi(e,r.notice,i,1.247,.008,.312,.081).rotation.x=-Math.PI/2:(H(e,yi,i,1.248,.044,.202,.004,.049),H(e,bi,i,1.251,.044,.177,.003,.029),H(e,wi,i,1.253,.044,.118,.002,.013)),H(e,bi,t*1.096,.657,0,.017,1.067,.217),H(e,yi,t*1.112,1.061,.073,.034,.244,.085),H(e,Si,t*1.12,.615,.146,.012,1.013,.016);for(let t of[-1,1]){for(let n of[.166,1.142]){let r=i+.229*t;W(e,vi,r,n,.159,r,n,.164,.009,6),H(e,yi,r,n,.1645,.009,.0026,.001,0,0,t*.69)}W(e,gi,i+t*.172,.046,.156,i+t*.172,.062,.156,.018,6)}W(e,vi,i,.866,.159,i,.866,.174,.021,10),H(e,yi,i,.866,.175,.006,.022,.002),H(e,yi,i,1.196,.155,.243,.026,.012),H(e,wi,i,1.196,.162,.149,.012,.005),t===1?(hi(e,r.boards,i,1.047,.162,.313,.118,n),n%4==0?(hi(e,r.stop,i,.656,.162,.192,.184),W(e,yi,i,.656,.163,i,.656,.187,.054,12),W(e,Di,i,.656,.187,i,.656,.219,.042,12),H(e,gi,i,.745,.213,.206,.008,.104)):hi(e,r.notice,i,.693,.161,.359,.094)):hi(e,r.red,i,1.046,.161,.091,.102)}var Di=G(0xbf2314,.45);function Oi(e,t,n){if(H(e,yi,2.5,1.186,0,1.646,.045,.242),U(e,gi,2.5,1.213,0,1.636,.05,.258,.012),U(e,Ci,2.5,1.061,0,1.637,.242,.217,.014),H(e,xi,2.5,1.037,.109,1.63,.086,.004),H(e,xi,2.5,.972,.109,1.63,.015,.004),H(e,vi,2.5,.925,0,1.64,.037,.151),H(e,vi,2.5,.105,0,1.64,.133,.182),H(e,Ci,2.5,.195,0,1.64,.083,.2),t%4==3){H(e,bi,2.5,.566,0,1.641,.69,.158);for(let t of[-1,1]){let n=2.5+t*.407;U(e,Ci,n,.57,.054,.808,.667,.093,.01);for(let r of[.34,.81])W(e,gi,n+t*.39,r-.045,.113,n+t*.39,r+.045,.113,.014,8);H(e,yi,n-t*.317,.622,.104,.069,.108,.01),H(e,gi,n-t*.317,.617,.115,.024,.077,.012)}hi(e,n.notice,2.5,1.058,.117,.434,.113)}else for(let t=-5;t<=5;t++)H(e,gi,2.5+t*.14,.57,-.003,t?.025:.049,.69,.052)}var ki=[new h,new h];function Ai(e){let t=mi();for(let n of[1,-1])for(let r=0;r<=20;r++){let i=new h;i.rotation.y=-n*Math.PI/2,i.position.set(n*3.9,0,(r-10)*5*n),e.add(i);for(let e of[-1,1]){if(n===-1){let n=new h;n.position.copy(i.position),n.rotation.copy(i.rotation),ki[e===1?0:1].add(n),Ti(n,e,t)}else Ti(i,e,t);Ei(i,e,r,t)}r<20?Oi(i,r,t):ji(i,1),r===0&&ji(i,-1)}}function ji(e,t){for(let n=0;n<12;n++){let r=t*(1.77+n*.164);W(e,vi,r,.159,0,r,1.121,0,.013)}for(let n of[2.68,3.65])H(e,vi,t*n,.566,0,.077,1.132,.077),H(e,yi,t*n,.022,0,.161,.044,.193);for(let n of[.159,1.121])W(e,gi,t*1.68,n,0,t*3.72,n,0,.034)}var Mi=G(6314834,.92,.015),Ni=G(7226155,.83,.31),Pi=G(3155233,.75,.25),Fi=G(0xc8c5b8,.22,.86),Ii=G(6510409,.49,.53),Li=G(2170653,.83,.05),Ri=G(8486769,.73,.32),zi=G(0xc89235,.61,.17);function Bi(){let e=Dn(`ballast`);return new l({map:e,normalMap:Dn(`ballast-normal`),normalScale:new de(1.23,1.23),roughness:.92,aoMap:e,aoMapIntensity:.82})}function Vi(e,t,n,r,i,a,o,s){let c=wn(s),l=new E(i,a,9,Math.ceil(a*1.6)),{position:u,uv:d}=l.attributes;for(let e=0;e<d.count;e++){let t=u.getX(e),a=u.getY(e),o=Math.min(0,i/2-.68-Math.abs(t));u.setZ(e,o*.3+(c()-.5)*.04),d.setXY(e,(n+t)/3,(a-r)/3)}l.computeVertexNormals();let f=new j(l,t);f.rotation.x=-Math.PI/2,f.position.set(n,o,r),e.add(f)}function Hi(e,t){for(let n of[-1,1]){let r=t+n*.5675;H(e,Ii,r,-1.109,0,.069,.018,360),H(e,Fi,r,-1.099,0,.063,.004,360),H(e,Ni,r,-1.131,0,.064,.026,360),H(e,Ni,r,-1.194,0,.018,.104,360),H(e,Pi,r,-1.247,0,.095,.019,360),H(e,Ni,r,-1.258,0,.144,.016,360);for(let t=-5;t<=5;t++){let n=12.5*t+4.5;H(e,Ii,r,-1.194,n,.047,.079,.67);for(let t=-2;t<=2;t++)W(e,Pi,r-.036,-1.19,n+t*.128,r+.036,-1.19,n+t*.128,.019,6)}}}function Ui(e,t){let n=[Mi,G(7169623,.91,.04),G(5525575,.95,.02)],r=wn(43299);for(let i=-288;i<288;i++){let a=(i+.5)*.625;if(H(e,n[Math.floor(r()*3)],t,-1.365,a,2.08,.16,.246,0,(r()-.5)*.019),!(Math.abs(a)>61))for(let n of[-1,1]){let r=t+n*.5675;H(e,Pi,r,-1.274,a,.325,.024,.187);for(let t of[-1,1]){let n=r+t*.112;H(e,Ii,n-.025*t,-1.236,a,.093,.023,.097,0,0,-.29*t),W(e,Ni,n,-1.244,a,n,-1.207,a,.024,6)}}}}function Wi(e,t){let n=wn(52642),r=[7103062,4801090,8946042],i=new a,o=i.attributes.position;for(let a of r){let r=i.clone(),s=[],c=[];for(let e=0;e<1050;e++){let e=t+(n()-.5)*2.86,r=(n()-.5)*112;if(Math.abs(r-Math.round(r/.625)*.625)>.21&&Math.abs(e-t)<1.06)continue;let i=n()*6.283,a=.017+n()*.037,l=.02+n()*.042,u=.014+n()*.035,d=(n()-.5)*.025,f=-1.372+n()*.022;for(let t=0;t<o.count;t++){let n=a*o.getX(t)+d*o.getY(t),p=l*o.getZ(t);s.push(e+n*Math.cos(i)-p*Math.sin(i),f+u*o.getY(t),r+p*Math.cos(i)+n*Math.sin(i)),c.push(n,p)}}r.setAttribute(`position`,new g(s,3)),r.setAttribute(`uv`,new g(c,2)),r.deleteAttribute(`normal`),r.computeVertexNormals(),e.add(new j(r,G(a,.91,.025)))}}function Gi(e,t){let n=7.58*t;H(e,Mi,n,-1.382,0,.391,.32,360),H(e,Ri,n,-1.202,0,.397,.042,360);for(let t of[-.13,-.04,.037])W(e,Li,n+t,-1.142,-180,n+t,-1.142,180,.04,7);for(let r=-25;r<=25;r++){let i=r*2.5;if(H(e,Ii,n,-1.092,i,.354,.016,.038),H(e,Pi,n,-1.179,i+.05,.391,.009,.018),r%3==0){let r=7.166*t;H(e,Mi,r,-1.267,i,.314,.216,.516),H(e,Ri,r,-1.11,i,.274,.164,.429),H(e,Ii,r,-1.028,i,.309,.031,.459),H(e,zi,r,-1.009,i,.144,.009,.257);for(let t of[-1,1])W(e,Li,r,-1.113,i+t*.191,n,-1.133,i+t*.854,.022)}}for(let n=-3;n<=3;n++){let r=5.99*t,i=n*15+2;H(e,Pi,r,-1.242,i,.51,.082,.451),H(e,zi,r,-1.189,i,.483,.049,.414),H(e,Ri,r,-1.161,i,.202,.012,.158);for(let t of[-1,1])W(e,Li,r+.123*t,-1.24,i,r+.267*t,-1.296,i+.416,.018)}}function Ki(e){let t=Bi();for(let n of[-1,1]){let r=5.99*n;H(e,Mi,6.285*n,-1.965,0,4.13,.57,360),Vi(e,t,6.285*n,0,4.13,360,-1.351,n+142),H(e,Mi,0,-1.965,n*117,8.44,.57,126),Vi(e,t,0,n*117,8.44,126,-1.36,839+n),H(e,Mi,0,-1.297,n*117.36,1.45,.34,125.23);for(let t of[-1,1]){H(e,Ri,t*1.08,-1.267,n*117.36,.44,.29,125.23);for(let r=0;r<3;r++)W(e,Li,t*(1.01+.106*r),-1.095,n*54.72,t*(1.01+.106*r),-1.095,n*179.98,.05)}for(let t=0;t<79;t++){let r=n*(55.58+t*1.58);if(H(e,Ri,0,-1.096,r,1.385,.077,1.549),t%8==1&&(H(e,Ii,1.125,-1.03,r,.511,.046,.078),H(e,Ii,-1.125,-1.03,r,.511,.046,.078)),t%19==2){H(e,Ii,-2.81,-1.177,r,1.341,.499,.91),H(e,Ri,-2.81,-.38,r,1.168,1.143,.735),H(e,Ii,-2.81,.229,r,1.26,.086,.847),H(e,Pi,-2.81,-.38,r+n*.37,.018,1.048,.021);for(let t of[-.047,.047])H(e,Fi,-2.81+t,-.417,r+n*.385,.021,.137,.051)}}Hi(e,r),Ui(e,r),Wi(e,r),Gi(e,n)}}var qi=G(9013889,.65,.36),Ji=G(5854541,.72,.44),Yi=G(8750718,.42,.64),Xi=G(8749431,.84,.05),Zi=G(3156003,.46,.53),Qi=G(2237473,.82,.14),$i=G(0xcac8ae,.29,.04),ea=G(8078640,.88,.25),ta=G(2039839,.72,.29);function na(e,t,n){for(let r of[5.62,6.21])if(H(e,Ji,0,r,t,16.12,.106,.292),n)for(let n of[-1,1])H(e,qi,0,r,t+n*.132,16.12,.135,.034);for(let n=0;n<26;n++){let r=(n-12.5)*.61;H(e,Yi,r,5.916,t,.058,.847,.22,0,0,n%2?.802:-.802),n%2==0&&H(e,qi,r-.305,5.916,t,.069,.602,.252)}for(let r of[-1,1]){let i=8.03*r;W(e,Xi,i,-1.55,t,i,6.82,t,.147,12),H(e,Xi,i,-1.17,t,.438,.613,.484),H(e,Ji,i,5.924,t,.408,.723,.459),W(e,Ji,i,4.32,t,6.87*r,5.62,t,.054);for(let n of[5.15,6.52])W(e,Yi,i,n,t,i,n+.062,t,.17,12);H(e,qi,7.341*r,6.562,t,1.624,.108,.098),W(e,Yi,i,5.914,t,6.651*r,6.562,t,.021);for(let i of[6.723,7.58]){let a=i*r;if(W(e,$i,a,6.6,t,a,6.843,t,.046),n)for(let n of[6.664,6.75,6.8])W(e,$i,a,n,t,a,n+.033,t,.089,9)}if(n){H(e,ea,i,-.845,t,.342,.07,.344);for(let n of[-.62,1.82,3.45,4.31])W(e,Ji,i,n,t,i,n+.052,t,.166,12);W(e,ta,i-r*.164,-.86,t,i-r*.164,4.312,t,.026);for(let n=0;n<15;n++){let r=.853+n*.303,a=i+(n%2?.284:-.284);W(e,Ji,i,r,t,a,r,t,.014),W(e,Ji,a,r-.026,t,a,r+.031,t,.022)}H(e,ta,i-r*.151,.198,t,.067,.831,.319),H(e,qi,i-r*.206,.205,t,.094,.807,.284),H(e,Yi,i-r*.228,.607,t,.183,.034,.376)}}}function ra(e,t,n,r,i){let a=8.03*n;if(W(e,Yi,t,5.028,r,t,5.631,r,.028),W(e,$i,t,5.152,r,t,5.484,r,.054),i)for(let n=0;n<5;n++){let i=5.172+n*.065;W(e,$i,t,i,r,t,i+.026,r,.105,10)}if(W(e,Yi,a,4.42,r,t+n*.385,4.13,r,.038),W(e,Yi,a,3.3,r,t+n*.785,4.2,r,.027),W(e,Ji,t+n*.422,4.139,r,t,4,r,.023),H(e,Ji,t,4.021,r,.074,.049,.116),i)for(let t=0;t<4;t++){let i=.244+t*.073;W(e,$i,a-n*i,4.42-i*.171,r,a-n*(i+.04),4.42-(i+.04)*.171,r,.089)}}function ia(e,t,n,r,i){W(e,Zi,t,4,i,n,4,i+30,.012,6);let a=e=>4*e*(1-e);for(let o=0;o<6;o++){let s=o/6,c=(o+1)/6,l=t+(n-t)*s,u=t+(n-t)*c,d=5.04-.53*a(s),f=5.04-.53*a(c),p=i+o*5,m=p+5;W(e,Zi,l,d,p,u,f,m,.018,6),o&&W(e,Zi,l,4,p,l,d,p,.008,4);for(let t of[6.723,7.58])W(e,Qi,r*t,6.85-.417*a(s),p,r*t,6.85-.417*a(c),m,.023,6);let h=8.178*r;W(e,Qi,h,3.473-.369*a(s),p,h,3.473-.369*a(c),m,.019,6)}}var aa=[[4.086,-57,1,2,4],[-4.086,57,-1,0,3],[7.901,75,-1,0,12],[-7.901,-75,1,0,10],[4.086,-142,1,0,9],[-4.086,142,-1,0,7]];function oa(e,t,n){let[r,i,a,o]=aa[n],s=new h;e.add(s),s.position.set(r,0,i),s.rotation.y=a>0?0:Math.PI;let c=[G(0xff2411,.2,.08,10),G(0xffac17,.2,.08,8),G(3142307,.2,.08,6)],l=G(1383453,.17,.36);H(s,Xi,0,-1.147,0,.528,.672,.537),W(s,qi,0,-.992,0,0,2.702,0,.084,12),W(s,ta,-.09,-1.24,0,-.09,2.417,0,.025);for(let e of[-.62,.521,1.42,2.491])W(s,Ji,0,e,0,0,e+.065,0,.143);for(let e of[-1,1]){H(s,Yi,.204*e,.751,-.297,.052,3.339,.053);for(let t of[.362,1.937])W(s,Ji,0,t,0,.204*e,t,-.297,.026)}for(let e=0;e<12;e++){let t=-.756+e*.279;W(s,Ji,-.204,t,-.297,.204,t,-.297,.017)}U(s,ta,0,2.235,.239,.566,1.256,.361,.18);for(let e=0;e<3;e++){let t=1.878+e*.356;W(s,qi,0,t,.405,0,t,.452,.161,20),W(s,ta,0,t,.446,0,t,.478,.146,20),W(s,e===o?c[e]:l,0,t,.469,0,t,.487,.109,20);for(let e=-3;e<=3;e++){let n=e*.368;H(s,ta,Math.sin(n)*.161,t+Math.cos(n)*.156,.569,.064,.013,.28,0,0,-n)}}H(s,ta,0,1.416,.101,.309,.251,.053),hi(s,t,0,1.416,.129,.303,.247,n,aa.length,1)}function sa(e){Ai(e),Ki(e);for(let t=-6;t<=6;t++){let n=30*t,r=Math.abs(n)<80;na(e,n,r);for(let i of[-1,1]){let a=t%2?.152:-.152,o=5.99*i+a;ra(e,o,i,n,r),t<6&&ia(e,o,o-2*a,i,n)}}let t=K(192*aa.length,156,e=>{e.fillStyle=`#21231f`,e.fillRect(0,0,192*aa.length,156),e.fillStyle=`#e5e3d3`,e.font=`bold 112px MoChit,Arial`,e.textAlign=`center`,aa.forEach((t,n)=>e.fillText(String(t[4]),96+192*n,120))});aa.forEach((n,r)=>oa(e,t,r))}var ca=[`#c6b9a8`,`#b0afa7`,`#927965`,`#d6d1c7`,`#814f42`,`#bdbdb2`,`#8c9592`,`#d2bf9f`];function la(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function ua(e,t=!0){let n=new we(e.canvas);return t&&(n.colorSpace=p),n.anisotropy=4,n}function Z(e,t,n,r,i,a){e.fillStyle=t,e.fillRect(n,r,i,a)}function da(e,t,n){let r=[13,32,9,64,9,16,32,8][n],i=[6,24,6,64,6,16,32,7][n];Z(e,ca[n],0,0,256,256);for(let a=0;a<256;a+=i){Z(e,`#2422224b`,0,a,256,1),Z(e,`#ffffff35`,0,a+1,256,1);for(let o=n===4&&a%12?-r/2:0;o<256;o+=r)Z(e,`#21191b3f`,o,a,1,i),e.globalAlpha=t()*.052,Z(e,t()<.52?`black`:`white`,o+1,a,r-1,i),e.globalAlpha=1}let a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,`#140f0c8f`),a.addColorStop(.19,`#120f0c09`),a.addColorStop(.76,`#180d0b00`),a.addColorStop(1,`#25130031`),Z(e,a,0,0,256,256);for(let n=0;n<45;n++){let n=t()*256,r=t()**3*102,i=e.createLinearGradient(n,0,n,r);i.addColorStop(0,`#27201542`),i.addColorStop(1,`#261b1300`),Z(e,i,n,0,t()*12+1,r)}}function fa(e,t,n,r,i,a){if(a===7)return;let o=a===6,s=i===1||i===3||i===6,c=o?84:s?1:39,l=o?60:s?37:42,u=256-2*c,d=o?62:s?145:i===4?132:184,f=i===2||i===4?`#705646`:`#969996`,p=o||!s?2:3,m=(u-6)/p,h=!o&&r()<.14,g=Math.floor(r()*7),_=e.createLinearGradient(0,l,0,l+d);_.addColorStop(0,`#39474e`),_.addColorStop(.42,h?`#af8966`:`#6a7b7e`),_.addColorStop(.46,h?`#907651`:`#5a6769`),_.addColorStop(1,h?`#66513b`:`#232b2f`),Z(e,`#33251c36`,c-1,l+d+2,u+2,10),Z(e,`#322820`,c-1,l-1,u+2,d+4),Z(e,f,c+1,l+1,u-2,d),Z(e,`#161919`,c+2,l+2,u-4,d-4);for(let i=0;i<p;i++){let a=c+5+m*i,u=m-4;if(Z(e,_,a,l+4,u,d-9),Z(t,`#ff3474`,a,l+4,u,d-9),h&&Z(n,`#b37239`,a,l+4,u,d-9),g<4&&!o){let t=(g===0?r()*.75:.9)*(d-9);if(Z(e,h?`#ebd9b67d`:`#b7b3ac78`,a,l+4,u,t),s)for(let n=0;n<t;n+=3)Z(e,`#181b184d`,a,l+4+n,u,.85);else for(let n=0;n<u;n+=5)Z(e,r()<.42?`#151c1942`:`#eee8e22e`,a+n,l+4,r()*4,t)}for(let t=0;t<u;t+=14){let n=(.14+r()*.28)*(d-9);Z(e,`#16212444`,a+t,l+d-5-n,Math.min(14,u-t),n)}h&&s&&Z(n,`#fff5de`,a+4,l+17,u-8,3),Z(e,f,a-4,l+3,3,d-6),Z(e,`#d4d2c6`,a-3,l+3,1,d-6),Z(e,`#1118176c`,a,l+3,2,d-7)}if(!o&&i!==3){let t=l+d*(s?.22:.63);Z(e,`#1b1c1d`,c,t,u,4),Z(e,f,c,t,u,2.7)}if(a===5&&!s){Z(e,`#665f58`,c+3,l+3,u-6,d-6);for(let t=4;t<d-3;t+=5)Z(e,`#c3b9a8`,c+3,l+t,u-6,3);Z(t,`#ffae32`,c+3,l+3,u-6,d-6),Z(n,`#000000`,c+3,l+3,u-6,d-6)}Z(e,`#1016166e`,c+3,l+2,u-6,6),Z(e,`#cecfc7`,c-2,l+d-1,u+4,2);for(let t of[c,c+u-4]){let n=e.createLinearGradient(0,l+d+3,0,256);n.addColorStop(0,`#291f1588`),n.addColorStop(1,`#291f1500`),Z(e,n,t,l+d+3,4,256-l-d)}}function pa(e,t){return Array.from({length:e*t},(n,r)=>{let i=new E,a=i.attributes.uv;for(let n=0;n<4;n++)a.setXY(n,(r%e+.006+.988*a.getX(n))/e,1-(Math.floor(r/e)+.006+.988*(1-a.getY(n)))/t);return i})}function ma(e,t,n){let r=pa(t,n);return(t,n,i,a,o,s,c,l=0)=>{let u=new j(r[n],e);u.scale.set(s,c,1),u.position.set(i,a,o),u.rotation.y=l,t.add(u)}}function ha(e){let t=la(2048,2048),n=la(1024,1024),r=la(1024,1024);Z(n,`#ffdf08`,0,0,1024,1024),Z(r,`#000000`,0,0,1024,1024),n.scale(.5,.5),r.scale(.5,.5);for(let i=0;i<ca.length;i++)for(let a=0;a<8;a++){for(let e of[t,n,r])e.save(),e.translate(a*256,i*256),e.beginPath(),e.rect(0,0,256,256),e.clip();da(t,e,i),fa(t,n,r,e,i,a);for(let e of[t,n,r])e.restore()}let i=ua(n,!1);return ma(new l({map:ua(t),roughnessMap:i,metalnessMap:i,metalness:1,emissive:0xffffff,emissiveMap:ua(r),emissiveIntensity:.86}),8,8)}var ga=[[`ติวเข้ม`,`สอนเสริม`,`หมอชิต`,`#00589d`,`#ffffff`],[`หาห้องพัก`,`บ้านและที่ดิน`,`เช่า`,`#087768`,`#fbf6d9`],[`ร้านยา`,`เวชสำอาง`,`ใบสั่งยา`,`#fcf6e6`,`#ae181c`],[`คลินิกทันตกรรม`,`เปิดเสาร์อาทิตย์`,`ใกล้สถานี`,`#f4f6f3`,`#18538f`],[`คาราโอเกะ`,`ห้องดนตรี`,`๒๔ชั่วโมง`,`#a00e19`,`#f9f3e5`],[`ร้านกาแฟ`,`ชากาแฟ`,`ชา`,`#443024`,`#f8e6ca`],[`ธนาคาร`,`บริการการเงิน`,`หมอชิต`,`#f7f5ea`,`#175182`],[`ตลาดนัด`,`อุดหนุนชุมชน`,`จตุจักร`,`#c03821`,`#ffefce`],[`ตลาดปลา`,`สดจากทะเล`,`ทุกวัน`,`#f1e8cd`,`#24252b`],[`กวดวิชา`,`ประถมและมัธยม`,`เรียนฟรี`,`#214d80`,`#ffffed`],[`เสื้อผ้า`,`แฟชั่นมือสอง`,`หมอชิต`,`#d7aa39`,`#20252a`],[`บ้านกรุงเทพ`,`รับปรึกษาที่พัก`,`ซื้อขาย`,`#ffefe1`,`#077278`]];function _a(){let e=la(2048,1536);ga.forEach(([t,n,r,i,a],o)=>{if(e.save(),e.translate(o%2*1024,Math.floor(o/2)*256),Z(e,i,0,0,1024,256),e.textAlign=`center`,[2,3,6].includes(o)){if(o===6){e.strokeStyle=a,e.lineWidth=20;for(let t of[112,180])e.beginPath(),e.arc(t,125,61,0,2*Math.PI),e.stroke()}else Z(e,a,102,32,71,189),Z(e,a,42,91,191,71);e.fillStyle=a,e.font=`900 144px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(t,635,154,676),e.font=`bold 44px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(n+`    `+r,635,219,670)}else[5,7,8,10].includes(o)?(e.strokeStyle=a,e.lineWidth=3,e.strokeRect(17,15,990,226),e.fillStyle=a,e.font=`bold 137px MoChit,"Yu Mincho", serif`,e.fillText(t,512,156,880),e.font=`38px MoChit,"Yu Mincho", serif`,e.fillText(n+`    /    `+r,512,217,840)):(Z(e,a,741,36,251,165),e.fillStyle=a,e.font=`900 157px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(t,378,158,675),e.font=`bold 43px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(n,378,225,640),e.fillStyle=i,e.font=`bold 62px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(r,866,139,233));for(let t=0;t<1024;t+=256)Z(e,`#18121630`,t,0,2,256),Z(e,`#ffffff42`,t+2,0,2,256);let s=e.createLinearGradient(0,0,0,256);s.addColorStop(0,`#25100045`),s.addColorStop(.09,`#25100000`),s.addColorStop(.84,`#25100000`),s.addColorStop(1,`#2510001a`),Z(e,s,0,0,1024,256),e.restore()});let t=ua(e);return ma(new l({...bn,map:t,roughness:.62,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.19}),2,6)}function va(){let e=la(1536,512);ga.forEach(([t,,n,r,i],a)=>{e.save(),e.translate(a*128,0),Z(e,r,0,0,128,512),Z(e,i,5,5,118,70),e.textAlign=`center`,e.fillStyle=r,e.font=`bold 30px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(n,64,51,109),e.fillStyle=i,e.save(),e.translate(64,281),e.rotate(Math.PI/2),e.font=`bold 71px MoChit,sans-serif`,e.fillText(t,0,20,395),e.restore(),e.restore()});let t=ua(e);return ma(new l({...bn,map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.42}),12,1)}function ya(e){return{facade:ha(e),sign:_a(),projectingSign:va()}}function ba(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=[`#72833a`,`#51672d`,`#44572a`,`#687e38`,`#8e9241`,`#39472b`];function i(t,a,o,s,c){let l=t+Math.sin(s)*o,u=a-Math.cos(s)*o;if(n.beginPath(),n.strokeStyle=`#423927`,n.lineWidth=c*1.3,n.moveTo(t,a),n.lineTo(l,u),n.stroke(),c>1)for(let t of[-1,0,1])i(l,u,o*.64,s+(t+e()-.5)*.7,c-1);else for(let t=0;t<83;t++){let t=Math.sqrt(e())*62,i=e()*Math.PI*2;n.fillStyle=r[Math.floor(e()*r.length)],n.beginPath(),n.ellipse(l+t*Math.sin(i),u+t*Math.cos(i),1+e()*4,4+e()*8,e()*Math.PI,0,Math.PI*2),n.fill()}}for(let e of[-1,0,1])i(256,443,118,e*.55,4);let a=ua(n),o=new l({map:a,alphaTest:.48,roughness:.82,side:2});return o.userData={organic:!0,finish:`crown`},o}function xa(e,t){let n=G(4536106,.82),r=ba(t),i=new E;return(a,o,s,c)=>{W(e,n,a,o,s,a,o+.81*c,s,.18,7);for(let l=0;l<12;l++){let u=2.4*l,d=(1-l/15)*c*(.175+.107*t()),f=a+d*Math.cos(u),p=s+d*Math.sin(u),m=o+c*(.5+.032*l);W(e,n,a,m-.17*c,s,f,m,p,.069,5);for(let n=0;n<5;n++){let a=new j(i,r),o=(.19+t()*.23)*c;a.position.set(f,m+.074*c,p),a.rotation.set(t()*1.6-.8,n*.79+u,t()*2-1),a.scale.set(o,o,1),e.add(a)}}}}function Sa(e,t,n){let r=G(9801601,.89),i=G(0xc1c2af,.4),a=G(7763829,.45,.45),o=G(2237477,.55),s=G(8685704,.56,.5),c=[.1,-.1],l=[[-1.24,.19,.014],[.12,.19,.013],[1.24,.19,.014],[-.82,-2.49,.035],[-.54,-2.5,.019],[.92,-2.53,.025],[.52,-3.58,.029],[.32,-4.18,.031],[.48,-4.46,.017]],u;for(let d=-108;d<130;d+=22+n()*6){let f=5.4+n()*1.7,p=Math.abs(d)<82;W(e,r,t,-7.5,d,t,f+.4,d,.148,9),H(e,a,t,f,d+.16,2.84,.12,.09),H(e,a,t,f-2.69,d+.17,2.17,.1,.1),H(e,a,t+.29,f-4.18,d+.19,1.15,.1,.09);for(let r of[-1,1]){if(W(e,a,t,f-1,d+.16,t+r*1.16,f,d+.16,.035,5),!p||n()<.27)continue;let c=t+r*.63;W(e,s,c,f-2.61,d,c,f-1.54,d,.36,10),W(e,a,c,f-1.55,d,c,f-1.45,d,.39,10);for(let t of[-1,1]){let n=t*.16;W(e,i,c+n,f-1.5,d,c+n,f-1.27,d,.061,6),W(e,o,c+n,f-1.27,d,c+n*2,f,d+.16,.017,5)}}if(p){H(e,s,t,f-3.48,d+.27,.57,.53,.29);for(let n=0;n<13;n++)H(e,a,t+c[n%2]*2,f-5.2+.36*n,d,.29,.033,.034);for(let n=0;n<8;n++)W(e,a,t,f-n*.76,d,t,f-n*.76+.07,d,.17)}for(let[r,a,s]of l){let c=t+r;if(a>-3&&W(e,i,c,f+a-.23,d+.16,c,f+a,d+.16,.062),!u)continue;let l=.28+s*11+n()*.18,m=p?7:4,h=e=>u.h+(f-u.h)*e+a-l*4*e*(1-e),g=d-u.z;for(let t=0;t<m;t++){let n=t/m,r=(t+1)/m;W(e,o,c,h(n),u.z+n*g+.16,c,h(r),u.z+r*g+.16,s,4)}}u={z:d,h:f}}}function Ca(e,t){let n=On(`concrete_floor_worn_001`,0xa6a3a0,.84,.4),r=G(6513502,.55,.32),i=G(4670269,.88),a=G(0xaca9a1,.82),o=K(256,128,e=>{e.fillStyle=`#d7d4c0`,e.fillRect(0,0,256,128),e.fillStyle=`#292624`,e.font=`800 101px MoChit,sans-serif`,e.fillText(`1 5`,81,96),e.fillRect(14,22,17,81),e.fillRect(41,22,11,81)}),s=Math.sign(t),c=t-s*.18;H(e,i,t,-1.14,0,.24,2.2,360),H(e,n,t-s*.28,-1.965,0,.39,.57,360);for(let l=-178.5;l<180;l+=3)if(H(e,n,t,-1.13,l,.3,2.24,2.983),H(e,a,t,0,l,.346,.099,2.985),!(Math.abs(l)>84)){for(let t of[-.8,-.98])W(e,i,c,t,l-1.5,c,t,l+1.5,.04);H(e,r,t-s*.22,-.88,l,.09,.42,.088),(l-1.5)%24==0&&(H(e,r,t-s*.2,-.49,l,.09,.38,.55),H(e,o,t-s*.252,-.49,l,.51,.31,.01,0,-s*Math.PI/2))}}function wa(e){let t=new h;e.add(t),t.position.set(29,.12,-3.18),t.rotation.y=-Math.PI/2;let n=G(0xb54b28,.63,.23),r=G(5650994,.61,.45),i=G(0xe7daba,.73),a=G(0xffebc1,.46,.06,.88),o=new Le;o.moveTo(-3.46,.01),o.quadraticCurveTo(-2.84,1.93,0,3.05),o.quadraticCurveTo(2.84,1.93,3.46,.01),o.lineTo(3,.01),o.quadraticCurveTo(2.26,1.73,0,2.67),o.quadraticCurveTo(-2.26,1.73,-3,.01),o.closePath();let s=new j(new T(o,{bevelSize:.033,bevelThickness:.03,bevelSegments:1,depth:.75}),n);t.add(s);let c=new Le;c.moveTo(-3.1,.29),c.lineTo(-2.91,.6),c.quadraticCurveTo(-1.17,2.24,0,2.58),c.quadraticCurveTo(1.17,2.24,2.91,.6),c.lineTo(3.1,.29),c.closePath();let l=new j(new T(c,{depth:.42,bevelEnabled:!1}),i);l.position.z=.15,t.add(l);for(let e of[-1,1]){W(t,r,e*3.92,-7.62,.29,e*3.92,.72,.29,.158,12),H(t,n,e*3.92,.71,.33,.72,2.15,.82),H(t,n,e*3.44,.82,.29,.64,.88,.57);for(let n of[e*.57,e*1.77])H(t,r,n,.252,.34,.42,.09,.39),H(t,a,n,.146,.34,.31,.22,.31)}W(t,r,-3.92,-.74,.28,3.92,-.74,.28,.041);function u(e,n,r,i,a){let o=K(1024,224,t=>{t.font=`900 200px MoChit,"Yu Mincho", "Meiryo", serif`,t.textAlign=`center`,t.textBaseline=`middle`,1024/e.length;for(let r=0;r<1;r++)t.fillStyle=`#564739`,t.fillText(e,518,135,960),t.fillStyle=n,t.fillText(e,512,119,960)},.13);o.alphaTest=.42;let s=new j(new E(r,i),o);s.position.set(0,a,.62),t.add(s)}u(`หมอชิต`,`#cb501f`,2.14,.76,1.67),u(`ตลาดจตุจักร`,`#0085a8`,4.57,.82,.82)}function Ta(e,t){let n=On(`asphalt_02`,9144452,.86,.4),r=G(0xb7b4ae,.81),i=G(0xd8d5c3,.8),a=G(0x9c9e9d,.45,.52),o=G(0xffecd5,.47,0,1.21),s=xa(e,t);kn(e,n,0,0,516,530,5,-7.5);for(let n of[1,-1]){let c=n===1?8.5:-16,l=c+n*5.45;Ca(e,c),Sa(e,c+n*2,t);for(let t of[-1,1])H(e,r,l+t*4.1,-7.443,0,1.44,.14,278),H(e,i,l+t*3.05,-7.485,0,.132,.02,278);for(let t=-117;t<120;t+=9)H(e,i,l,-7.48,t,.14,.025,4.43);for(let t of[-50,-11,39])for(let n=-4;n<=4;n++)H(e,i,l+n*.7,-7.463,t,.37,.019,2.94);for(let r=-85;r<96;r+=16.5){let i=l+n*3.76;W(e,a,i,-7.5,r,i,-.41,r,.081),W(e,a,i,-.53,r,i-n*1.46,-.04,r,.055),H(e,a,i-n*1.49,-.08,r,.74,.16,.37),H(e,o,i-n*1.49,-.17,r,.625,.068,.33),s(i,-7.36,r+5.4,6.61+t()*3.14)}}wa(e);for(let[e,n]of[[21,4.35],[22,-9.83],[25,-10.4],[26,3.95]])s(e,-7.5,n,8.9+t()*2.34)}var Ea=-7.5,Da=Math.PI*.5;function Oa(e,t){let n=document.createElement(`canvas`);n.width=768,n.height=1024;let r=n.getContext(`2d`);r.fillStyle=ca[t],r.fillRect(0,0,n.width,n.height);let i=t===6?12:6,a=n.width/i,o=t===4?22:t===6?2:12;for(let n=0;n<12;n++){let s=Math.floor(n*1024/12);for(let t=0;t<i;t++){let n=t*a,i=44+e()*78;r.fillStyle=e()<.06?`#ce9e62`:`rgb(${i},${i+12},${i+17})`,r.fillRect(n+o,s+8,a-2*o,59),r.fillStyle=`#121f239b`,r.fillRect(n+o,s+8,a-2*o,6),r.fillStyle=`#ccccbe`,r.fillRect(n+a/2-2,s+8,3,59)}r.fillStyle=`#0b0d1055`,r.fillRect(0,s,768,t===4?20:5),r.fillStyle=`#f0efdb`,r.fillRect(0,s-5,768,4)}return new l({map:ua(r),roughness:.48,metalness:.24})}function ka(){return K(240,164,e=>{e.fillStyle=`#bcbaaf`,e.fillRect(0,0,240,164),e.fillStyle=`#464742`,e.beginPath(),e.arc(86,82,76,0,Math.PI*2),e.fill(),e.strokeStyle=`#adaea3`,e.lineWidth=2;for(let t=8;t<80;t+=6)e.beginPath(),e.arc(86,82,t,0,2*Math.PI),e.stroke();e.fillStyle=`#727573`,e.fillRect(174,0,2,164),e.fillStyle=`#467793`,e.fillRect(190,20,40,8),e.fillStyle=`#efe6cf`,e.fillRect(190,34,40,22)})}async function Aa(e){let t=wn(8715),n=(e,n)=>e+(n-e)*t(),r=e=>Math.floor(t()*e),{facade:i,sign:a,projectingSign:o}=ya(wn(322)),c=G(6908262,.48,.6),l=G(0xd2cfc0,.7,.21),u=G(4670013,.82),d=G(0xb8b8b0,.35,.67),f=G(9212304,.73,.15),p=G(4280411,.3,.42),m=G(5592920,.47,.47),g=ca.map(e=>G(e,.85,.04)),_=ka(),v=new se,y=[1,4,5,6].map(e=>Oa(t,e));function b(e,t,n,r){let i=Math.min(9,t*.92),o=i*.25;for(let t of[-.43,0,.43]){let r=t*i;H(e,c,r,n+o*.5+.42,-.6,.095,o+.92,.11),W(e,c,r,n+o+.68,-.6,r,n,-2.4,.048,4),W(e,m,r,n+o+.79,-.56,r,n+o+1.14,.12,.032,5),H(e,u,r,n+o+1.07,.16,.44,.1,.18,-.35)}H(e,c,0,n+o*.5+.78,-.46,i+.09,o+.09,.2),a(e,r,0,n+o*.5+.78,-.349,i,o)}function x(e,r,i,a,o){let s=(t()<.5?1:-1)*r*.24;if(t()<.72){let u=n(1.85,2.65);if(H(e,g[o],s,a+u/2,-.62*i,r*.32,u,3.25),H(e,f,s,a+u,-.62*i,r*.32+.22,.12,3.46),H(e,c,s,a+.93,-.62*i+1.67,.88,1.86,.09),t()<.44){let t=a+u,n=-.62*i,r=.2;for(let i of[.25,1.05,1.85])W(e,l,s,t+r,n,s,t+i,n,.93,12),r=i+.08,W(e,d,s,t+i,n,s,t+r,n,.97,12);W(e,l,s,t+r,n,s,t+2,n,.93,12)}}if(t()<.65){W(e,c,-s,a,-i*.53,-s,a+2.8,-i*.53,.04);for(let t of[a+1.9,a+2.5]){let n=-.53*i;W(e,c,-s-.81,t,n,-s+.59,t,n,.026,4);for(let r=0;r<6;r++)W(e,c,-s-.75+r*.24,t,n-.43,-s-.75+r*.24,t,n+.43,.014,4)}}for(let t=0;t<3;t++)H(e,f,-s,a+.44,-1.6-1.15*t,1.5,.9,.88),H(e,u,-s,a+.9,-1.6-1.15*t,1.32,.06,.71)}function S(e,i,a,o,s,c){let u=1.155;H(e,g[c],0,o+.05,u/2,i,.21,u),H(e,c===0||c===2?p:g[c],0,o+.68,1.105,i,.84,.115),H(e,d,0,o+1.24,1.1,i+.06,.06,.07);for(let u=0;u<=a;u++){let f=(u/a-.5)*i;if(H(e,m,f,o+.72,1.165,.06,1.09,.059),u===0||u===a?H(e,g[c],f,o+s/2,.54,.15,s,1.14):H(e,l,f,o+s*.4,.56,.04,s*.77,.95),!(u===a||t()>.26)){H(e,d,f+1.2,o+1.79,.74,1.82,.05,.05);for(let t=0;t<3;t++)H(e,[l,p,g[7]][r(3)],f+.67+.53*t,o+1.44,.77,.45,.74,.055,n(-.15,.15))}}}let C=0;function w(s,u,p,m,v,y){let w=new h;e.add(w),w.position.set(s*u,Ea,p),w.rotation.y=-s*Da;let T=r(ca.length),E=[1,3,6].includes(T),D=E?n(3.2,3.48):n(2.84,3.14),O=v*D,k=n(8,13),ee=Math.max(2,Math.round(m/n(2.45,3.46))),te=Math.round(k/3.43),ne=!E&&t()<.72,A=!ne&&t()<.8;if(i(w,T*8+7,0,O/2,-k,m,O,Math.PI),H(w,f,0,O+.045,-.5*k,m+.45,.21,k+.38),y){if(H(w,g[T],0,O+.33,.02,m+.1,.54,.17),H(w,c,0,O+.59,.02,m+.17,.079,.22),t()<.91&&x(w,m,k,O,T),W(w,c,-.48*m,.14,.11,-.48*m,O+.37,.11,.078),W(w,d,.478*m,.14,.1,.478*m,O+.4,.1,.05),E)for(let e=0;e<=ee;e++){let t=m*(e/ee-.5);H(w,T===6?d:g[T],t,O/2,.094,.153,O+.12,.32)}}else H(w,f,.21*m,O+.98,-.61*k,.37*m,1.96,4);for(let e=0;e<v;e++){let n=D*e,a=n+D/2;for(let o=0;o<ee;o++){let s=m*((o+.5)/ee-.5),c=!E&&t()<.12?5:r(5);if(i(w,T*8+c,s,a,0,m/ee,D),y&&!ne&&e>0&&!E&&t()<.27){let e=s+m/ee*.2;H(w,l,e,n+.39,.21,.83,.58,.41),H(w,_,e,n+.39,.421,.78,.54,.02),W(w,l,e+.4,n+.36,.22,e+.62,n+1.55,.08,.047)}}for(let e of[-1,1])for(let t=0;t<te;t++){let n=E||t===0?r(5):t%2==0?6:7;i(w,T*8+n,e*m/2,a,-k*(t+.5)/te,k/te,D,e*Da)}y&&(ne&&e>0?S(w,m,ee,n,D,T):(H(w,T===4?g[4]:f,0,n+.17,.12,m+.2,.25,.31),H(w,d,0,n+D-.38,.11,m+.12,.08,.28)))}if(y&&A){let e=C++%12;if(O<14&&t()<.62&&!(s>0&&p<-8&&p>-45)||s>0&&p>-20&&p<-12)b(w,m,O,e);else{let t=Math.min(m-.32,6),n=Math.min((3+e%2)*D,O-1.04);H(w,c,0,n,.46,t+.1,t*.25+.1,.28),a(w,e,0,n,.612,t,t*.25)}let n=(t()<.5?1:-1)*(m*.5-.23),r=Math.min(O-1.05,8.5+e%4*.41);for(let e of[-1.7,1.7])H(w,c,n,r+e,.23,.11,.1,.56);H(w,c,n,r,.82,.28,4.67,1.14);for(let t of[1,-1])o(w,e,n+t*.149,r,.82,1.08,4.52,t*Da)}}for(let i of[1,-1]){await Xr();for(let e=0;e<2;e++){let a=-139;for(;a<129;){let o=e?n(10,18):n(6.84,13.92);if(!(i>0&&!e&&a<3&&a+o>-11)){let t=(i>0?19:26.3)+n(.2,3.6)+e*23,s=i>0&&a<6&&a>-122?e?4+r(3):3+r(2):e?4+r(6):3+r(i>0?4:5);w(i,t,a+o/2,o,s,!e&&Math.abs(a)<85)}a+=o+(t()<.31?n(5.35,9.62):n(.36,1.65))}}for(let t=0;t<3;t++)for(let a=-196;a<196;a+=n(18,27)){let o=(i>0?76:85)+t*38+n(0,9),s=i>0?n(12,.397*o):n(17,46+13*t),c=new j(v,y[r(y.length)]);c.position.set(i*o,Ea+s/2,a),c.scale.set(n(14,24),s,n(11,17)),e.add(c),H(e,f,i*(o+3),s+Ea+2,a+1,7.3,4,9)}}for(let t of[-1,1])for(let i=-3;i<=3;i++){let a=n(18,46),o=new j(v,y[r(y.length)]);o.position.set(i*18,Ea+a/2,t*n(201,246)),o.scale.set(n(12,16),a,n(11,19)),e.add(o)}for(let t of[-1,1]){let n=new h;e.add(n),n.position.set(t===-1?30.1:31.7,Ea,-2.88+t*6.03),n.rotation.y=-Da;let s=t===-1?3:4,l=t===-1?5:4,u=l*3.1;i(n,s*8+7,0,u/2,-9,5.24,u,Math.PI),i(n,s*8+7,t*2.62,u/2,-4.5,9,u,t*Da),H(n,f,0,u,-4.51,5.52,.25,9.34),H(n,g[s],1,u+1.14,-5.2,2.41,2.28,3.1),H(n,c,-2.45,u/2,.06,.12,u+.1,.24);for(let e=0;e<l;e++){let a=e*3.1+1.55;for(let e of[-1,1])i(n,s*8+r(5),1.31*e,a,0,2.62,3.1);for(let e=0;e<3;e++)i(n,s*8+r(5),-t*2.62,a,-1.5-3*e,3,3.1,-t*Da);H(n,g[s],0,a-1.37,.16,5.28,.28,.54)}H(n,c,0,6.8,.42,5.13,1.31,.14),a(n,t===-1?3:10,0,6.8,.5,5.01,1.23),H(n,c,-t*2.36,9,.64,1.02,4.12,.37),o(n,t===-1?3:10,-t*2.36,9,.848,.94,4.02)}let E=G(4673621,.54,.43),D=new s(new Le().moveTo(-3.25,0).lineTo(3.25,0).lineTo(0,1.14)),O=new Le().moveTo(-3.88,6.38).lineTo(0,7.74).lineTo(3.88,6.38).lineTo(3.88,6.58).lineTo(0,7.94).lineTo(-3.88,6.58),k=new T(O,{depth:6.03,bevelEnabled:!1});for(let t of[-65.58,16.37]){let n=new h;e.add(n),n.position.set(23.7,Ea,t),n.rotation.y=-Da;let a=t<0?2:7;i(n,a*8+7,0,3.32,-6.5,5.56,6.64,Math.PI);let o=new j(k,E);o.position.set(3.015,0,-3.25),o.rotation.y=-Da,n.add(o);for(let e of[-1,1]){for(let t=-5;t<=5;t++)H(n,c,.54*t,7.26,-3.25+e*1.94,.047,.11,4.02,e*.337);let t=new j(D,g[a]);t.position.set(e*2.78,6.64,-3.25),t.rotation.y=e*Da,n.add(t);for(let t=0;t<2;t++){let o=1.66+t*3.32;i(n,a*8+r(5),1.39*e,o,0,2.78,3.32),i(n,a*8+7,e*2.78,o,-1.27,2.54,3.32,e*Da),i(n,a*8+6,e*2.78,o,-3.9,2.72,3.32,e*Da),i(n,a*8+7,e*2.78,o,-5.88,1.24,3.32,e*Da)}}W(n,c,-3,7.87,-3.25,3,7.87,-3.25,.11),W(n,c,-2.9,6.43,.68,2.9,6.43,.68,.082),W(n,c,-1.5,7.7,-3.25,-1.5,10.07,-3.25,.037),W(n,c,-2.45,9.91,-3.25,-.65,9.91,-3.25,.019);for(let e=0;e<8;e++)W(n,c,-2.43+e*.24,9.91,-3.74,-2.43+e*.24,9.91,-2.76,.017,5)}await Xr(),Ta(e,wn(2966))}var ja=4,Ma=4160;function Na(e){Ma=Math.max(1024,Math.min(4160,e))}var Pa=new WeakMap,Fa=1;function Ia(e){let t=[...e].sort((e,t)=>t.w*t.h-e.w*e.h||Math.max(t.w,t.h)-Math.max(e.w,e.h)),n=[],r=(e,t)=>{let n=[];for(let r of e)t.x>=r.x+r.w||t.x+t.w<=r.x||t.y>=r.y+r.h||t.y+t.h<=r.y?n.push(r):(t.x>r.x&&n.push({x:r.x,y:r.y,w:t.x-r.x,h:r.h}),t.x+t.w<r.x+r.w&&n.push({x:t.x+t.w,y:r.y,w:r.x+r.w-(t.x+t.w),h:r.h}),t.y>r.y&&n.push({x:r.x,y:r.y,w:r.w,h:t.y-r.y}),t.y+t.h<r.y+r.h&&n.push({x:r.x,y:t.y+t.h,w:r.w,h:r.y+r.h-(t.y+t.h)}));let r=[];for(let e=0;e<n.length;e++){let t=n[e],i=!1;for(let r=0;r<n.length;r++){if(e===r)continue;let a=n[r];if(t.x>=a.x&&t.y>=a.y&&t.x+t.w<=a.x+a.w&&t.y+t.h<=a.y+a.h){i=!0;break}}i||r.push(t)}return r};for(let e of t){let t=e.w+8,i=e.h+8,a=null,o=null,s=1/0,c=1/0;for(let e of n)for(let n of e.free)if(t<=n.w&&i<=n.h){let t=n.y+i;(t<s||t===s&&n.x<c)&&(s=t,c=n.x,a=e,o=n)}a||(a={free:[{x:0,y:0,w:Ma,h:Ma}],placements:[],maxX:0,maxY:0},n.push(a),o=a.free[0]);let l={x:o.x,y:o.y,w:t,h:i};a.placements.push({tex:e.tex,x:l.x+ja,y:l.y+ja,w:e.w,h:e.h}),l.x+t>a.maxX&&(a.maxX=l.x+t),l.y+i>a.maxY&&(a.maxY=l.y+i),a.free=r(a.free,l)}return n.map(e=>({placements:e.placements,width:Math.min(Ma,Math.max(16,Math.ceil(e.maxX/16)*16)),height:Math.min(Ma,Math.max(16,Math.ceil(e.maxY/16)*16))}))}function La(e){let t=e.filter(e=>!Pa.has(e));if(!t.length)return;let n=Ia(t.map(e=>{let t=e.image;return{tex:e,w:t.width,h:t.height}}));for(let e of n){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`),r=new we(t);r.colorSpace=p,r.anisotropy=8;let i=Fa++;for(let{tex:t,x:a,y:o,w:s,h:c}of e.placements){let l=t.image,u=ja;n.drawImage(l,0,0,s,c,a,o,s,c),n.drawImage(l,0,0,s,1,a,o-u,s,u),n.drawImage(l,0,c-1,s,1,a,o+c,s,u),n.drawImage(l,0,0,1,c,a-u,o,u,c),n.drawImage(l,s-1,0,1,c,a+s,o,u,c),n.drawImage(l,0,0,1,1,a-u,o-u,u,u),n.drawImage(l,s-1,0,1,1,a+s,o-u,u,u),n.drawImage(l,0,c-1,1,1,a-u,o+c,u,u),n.drawImage(l,s-1,c-1,1,1,a+s,o+c,u,u),Pa.set(t,{atlas:r,id:i,x:a,y:o,w:s,h:c,aw:e.width,ah:e.height})}}}function Ra(e){if(!(e instanceof l))return!1;let t=e.map;if(!(t instanceof we)||t.colorSpace!==`srgb`||!t.flipY)return!1;let n=t.image;return!(!n||n.width+8>Ma||n.height+8>Ma||e.normalMap||e.roughnessMap||e.aoMap||e.alphaMap||e.metalnessMap||e.transparent||e.alphaTest||e.vertexColors||e.userData.organic||e.emissiveMap&&(e.emissiveMap!==t||e.emissive.getHex()!==0xffffff)||!e.emissiveMap&&e.emissiveIntensity>0&&e.emissive.getHex()!==0)}function za(e){let t=e.attributes.uv;if(!t)return!1;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e);if(n<-.001||n>1.001||r<-.001||r>1.001)return!1}return!0}async function Ba(e){let{meshes:t,material:n,tint:r,atlasSlots:i,emissiveAttr:a}=e,o=0,s=0;for(let{geometry:e}of t)o+=e.attributes.position.count,s+=e.index?.count??e.attributes.position.count;let c=new Float32Array(o*3),l=new Int16Array(o*3),u=r?new Uint8Array(o*2):new Float32Array(o*2),d=r?new Uint16Array(o*3):n.vertexColors?new Float32Array(o*3):null,f=a?new Float32Array(o):null,p=o>65535?new Uint32Array(s):new Uint16Array(s),m=new M,h=new Ee,g=0,_=0,v=1e5;for(let{geometry:e,matrixWorld:n,material:o}of t){g>=v&&(await Xr(),v=g+1e5),e.attributes.normal||e.computeVertexNormals();let{position:t,normal:s,uv:y,color:b}=e.attributes,x=o,{color:S,roughness:C,metalness:w}=x,T=i?.get(x.map),E=Math.round(C*10),D=Math.round(w*10);h.getNormalMatrix(n);for(let e=0;e<t.count;e++){let i=(g+e)*3;if(m.fromBufferAttribute(t,e).applyMatrix4(n).toArray(c,i),m.fromBufferAttribute(s,e).applyNormalMatrix(h),l[i]=Math.round(m.x*32767),l[i+1]=Math.round(m.y*32767),l[i+2]=Math.round(m.z*32767),r)a?(u[(g+e)*2]=Math.round(C*255),u[(g+e)*2+1]=Math.round(w*255)):(u[(g+e)*2]=Math.round(E*25.5),u[(g+e)*2+1]=Math.round(D*25.5));else if(y&&T){let t=Math.max(0,Math.min(1,y.getX(e))),n=Math.max(0,Math.min(1,y.getY(e)));u[(g+e)*2]=(T.x+t*T.w)/T.aw,u[(g+e)*2+1]=(T.ah-T.y-T.h+n*T.h)/T.ah}else y&&(u[(g+e)*2]=y.getX(e),u[(g+e)*2+1]=y.getY(e));f&&(f[g+e]=x.emissiveIntensity),d&&(r?(d[i]=Math.round(S.r*65535),d[i+1]=Math.round(S.g*65535),d[i+2]=Math.round(S.b*65535)):b?m.fromBufferAttribute(b,e).toArray(d,i):d.fill(1,i,i+3))}let O=e.index?.count??t.count,k=n.determinant()<0;for(let t=0;t<O;t+=3){p[_++]=g+(e.index?.getX(t)??t);let n=g+(e.index?.getX(t+1)??t+1),r=g+(e.index?.getX(t+2)??t+2);p[_++]=k?r:n,p[_++]=k?n:r}g+=t.count}let y=new ke;return y.setIndex(new De(p,1)),y.setAttribute(`position`,new De(c,3)),y.setAttribute(`normal`,new De(l,3,!0)),y.setAttribute(`uv`,new De(u,2,r)),d&&y.setAttribute(`color`,new De(d,3,r)),f&&y.setAttribute(`emissiveGain`,new De(f,1)),new j(y,n)}async function Va(e){let t=new Map,n=new h,r=[],i=new Set,a=new Set;e.updateMatrixWorld(!0),e.traverseVisible(e=>{if(!(e instanceof j))return;let t=e.material;if(e instanceof re||Array.isArray(t)){let t=e.clone(!1);t.matrix.copy(e.matrixWorld),t.matrixAutoUpdate=!1,n.add(t)}else if(r.push(e),Ra(t)){let n=t.map;za(e.geometry)?i.add(n):a.add(n)}});for(let e of a)i.delete(e);La([...i]);for(let e of r){let n=e.material,r=n instanceof l&&!n.map&&!n.emissiveIntensity&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic,a=Ra(n)&&i.has(n.map)?Pa.get(n.map):void 0;if(a){let r=n,i=!!(r.emissiveMap&&r.emissiveIntensity>0),o=[`atlas`,a.id,r.userData.finish||``,r.side,r.polygonOffset,r.polygonOffsetUnits,r.roughness,r.metalness,r.color.getHex(),+!!i].join(`/`);if(!t.has(o)){let e=new l({map:a.atlas,color:r.color.clone(),roughness:r.roughness,metalness:r.metalness,side:r.side,polygonOffset:r.polygonOffset,polygonOffsetFactor:r.polygonOffsetFactor,polygonOffsetUnits:r.polygonOffsetUnits,emissiveMap:i?a.atlas:null,emissive:i?0xffffff:0,emissiveIntensity:+!!i});e.userData={...r.userData,atlasEmissive:i},t.set(o,{meshes:[],material:e,tint:!1,atlasSlots:new Map,emissiveAttr:i})}let s=t.get(o);s.atlasSlots.set(r.map,a),s.meshes.push(e);continue}if(n instanceof l&&!n.map&&n.emissiveIntensity>0&&n.emissive.getHex()===n.color.getHex()&&!n.emissiveMap&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic){let r=`paintEm/`+n.side;if(!t.has(r)){let e=new l({side:n.side,vertexColors:!0,emissive:0xffffff,emissiveIntensity:1});e.userData={finish:`paint`,paintEmissive:!0},t.set(r,{meshes:[],material:e,tint:!0,emissiveAttr:!0})}t.get(r).meshes.push(e);continue}let o=r?`paint/`+n.side:n.uuid;if(!t.has(o)){let e=r?new l({side:n.side,vertexColors:!0}):n;r&&(e.userData.finish=`paint`),t.set(o,{meshes:[],material:e,tint:r})}t.get(o).meshes.push(e)}await Xr();let o=performance.now();for(let e of t.values())n.add(await Ba(e)),performance.now()-o>16&&(await Xr(),o=performance.now());return n.traverse(e=>{e instanceof j&&(e.castShadow=!e.material.transparent,e.receiveShadow=!0,e.matrixAutoUpdate=!1)}),n}var Ha=Math.PI*2;function Ua(e){let t=document.createElement(`canvas`);return t.width=t.height=e,t.getContext(`2d`)}function Wa(){let e=Ua(512),t=wn(4432);e.fillStyle=`#534538`,e.fillRect(0,0,512,512);for(let n=0;n<440;n++){let n=t()*512,r=t()*Ha,i=1+22*t()**3,a=12+t()*145,o=t()*512,s=t()<.48?`#231d13`:`#9e9071`;e.globalAlpha=.14+t()*.39;for(let c=0;c<a;c+=2){let l=(o+c)%512,u=n+Math.sin(l*Ha/128+r)*4+7*Math.sin(l*Ha/512),d=i*Math.sin(c*Math.PI/a)*.5+t()*2;e.fillStyle=s,e.fillRect(u-d,l,2*d,3),e.fillStyle=`#271e13`,e.fillRect(u-d,l,1.1,2.2)}}for(let n=0;n<570;n++){let n=t()*512,r=t()*512;e.globalAlpha=t()*.43+.1,e.fillStyle=t()<.66?`#838554`:`#bbbd9b`;for(let i=0;i<16;i++)e.fillRect(n+t()*10,r+t()*13,1+t()*3,2)}let n=new we(e.canvas);n.colorSpace=p,n.wrapS=n.wrapT=w,n.anisotropy=4;let r=new l({map:n,roughness:.91});return r.userData.organic=!0,r}function Ga(e,t,n){let r=[85,77,97,81][n];function i(n,i,a,o){let s=o*(.135+.24*t()),c=t()*.67-.33,l=22+21*t()+7*(1-i/768),u=r+t()*19-8;e.save(),e.translate(n,i),e.rotate(a),e.strokeStyle=`#524a21`,e.lineWidth=1.5,e.beginPath(),e.moveTo(0,0),e.lineTo(s*c,-.24*o),e.stroke(),e.translate(s*c,-.21*o);for(let n of[-1,1])e.fillStyle=`hsl(${u+n*3},${42+t()*23}%,${l+n*4}%)`,e.beginPath(),e.moveTo(-n*.65,0),e.bezierCurveTo(n*s,-.13*o,n*s+c*s,-.55*o,c*s,-o),e.quadraticCurveTo(s*c*.18-n,-.6*o,-n*.65,0),e.fill();e.restore()}function a(n,r,o,s,c){e.strokeStyle=c>1?`#443620`:`#66552b`,e.lineWidth=1.2+c*c*.64;let l=Math.sin(o)*s,u=-Math.cos(o)*s,d=(t()-.5)*.17;if(e.beginPath(),e.moveTo(n,r),e.quadraticCurveTo(n+.5*l+d*u,r+.5*u-d*l,n+l,r+u),e.stroke(),c===0){for(let e=0;e<7;e++){let a=.14+.134*e,s=2*(1-a)*a*d;i(n+l*a+s*u,r+u*a-s*l,o+(e%2?-1:1)*(.48+t()*.98),19+t()*23)}i(n+l,r+u,o,25+t()*23);return}let f=c===1?5:3;for(let e=0;e<f;e++){let i=(e+1.7)/(f+.7),p=e===f-1?t()*.47-.235:(e%2?-1:1)*(.46+t()*.68),m=2*(1-i)*i*d;a(n+l*i+m*u,r+u*i-m*l,o*.87+p,s*(.55+t()*.21),c-1)}}e.lineCap=`round`;for(let e of[-1,1,0])a(384,760,e*(.61+t()*.26)+(n-1.5)*.084,e===0?239:192,3)}function Ka(){let e=Ua(1536),t=wn(21621);for(let n=0;n<4;n++)e.save(),e.translate(n%2*768,(n>>1)*768),e.beginPath(),e.rect(5,5,758,758),e.clip(),Ga(e,t,n),e.restore();let n=new we(e.canvas);n.colorSpace=p,n.anisotropy=4;let r=new l({map:n,vertexColors:!0,side:2,alphaTest:.31,roughness:.83});return r.userData={organic:!0,sway:!0,finish:`crown`},r}function qa(e,t,n,r=3){e.setAttribute(t,new g(n,r))}function Ja(e,t){let n=new ke,r=[],i=[],a=[],o=[],s=t?2:1;for(let n=0;n<=s;n++)for(let c=0;c<=s;c++){let l=c/s,u=n/s,d=l-.5;r.push(d,u,t?d*d*.44-u*u*.21:0),i.push((l+e%2)/2,(u+1-(e>>1))/2);let f=.37+.63*u;a.push(f,f,f);let p=n*(s+1)+c;c&&n&&o.push(p-s-2,p-s-1,p,p-s-2,p,p-1)}return qa(n,`position`,r),qa(n,`uv`,i,2),qa(n,`color`,a),n.setIndex(o),n.computeVertexNormals(),n}function Ya(e,t,n,r){let i=new ke,a=[],o=[],s=[],c=0,l=new M,u=new M,d=new M,f=new M(1,0,0);Math.abs(e[1].clone().sub(e[0]).normalize().x)>.85&&f.set(0,0,1);for(let i=0;i<e.length;i++){let p=i/(e.length-1),m=n+(t-n)*(1-p)**1.3;i>0&&(c+=e[i].distanceTo(e[i-1])),l.subVectors(e[Math.min(i+1,e.length-1)],e[Math.max(i-1,0)]).normalize(),d.crossVectors(l,f).normalize(),f.crossVectors(d,l).normalize();for(let n=0;n<=r;n++){let l=Ha*n/r,h=m*(1+.105*Math.cos(5*l+p*1.86)+.087*Math.sin(3*l+p));if(u.copy(e[i]).addScaledVector(f,h*Math.cos(l)).addScaledVector(d,h*Math.sin(l)),a.push(u.x,u.y,u.z),o.push(n/r,c/(t*4+.75)),n&&i){let e=i*(r+1)+n;s.push(e-r-2,e-r-1,e,e-r-2,e,e-1)}}}return qa(i,`position`,a),qa(i,`uv`,o,2),i.setIndex(s),i.computeVertexNormals(),i}function Xa(e){let t=wn(62631),n=Wa(),r=Ka(),i=Array.from({length:8},(e,t)=>Ja(t%4,t>=4)),a=new M(0,1,0),o=new M,s=new M,c=(e,n)=>e+t()*(n-e);function l(t,r,i,a){e.add(new j(Ya(t,r,i,a),n))}function u(e){if(Math.abs(e.position.x)>4.3+1.6*e.scale.y)return!1;e.updateMatrix();let t=e.geometry.attributes.position;for(let n=0;n<t.count;n++)if(s.fromBufferAttribute(t,n).applyMatrix4(e.matrix),Math.abs(s.x)<4.3&&s.y<4.34)return!0;return!1}function d(n,s,l,d,f=0){let p=t()*Ha;for(let m=0;m<d;m++){let d=p+m*2.4,h=c(.14,1.65)+f,g=c(.69,1.2)*s,_=i[(l?4:0)+Math.floor(t()*4)],v=new j(_,r);o.set(Math.sin(h)*Math.cos(d),Math.cos(h),Math.sin(h)*Math.sin(d)),v.quaternion.setFromUnitVectors(a,o),v.rotateY(c(-1.6,1.6)),v.position.copy(n),v.scale.set(g*c(.73,1.31),g,g),u(v)||e.add(v)}}function f(e,n){for(let r=0;r<9;r++){let i=r*Ha/9+t()*.24,o=[e.clone().addScaledVector(a,.82*n)];for(let r=1;r<=4;r++){let a=r*.51*n,s=i+t()*.29;o.push(new M(e.x+a*Math.cos(s),e.y+(.76/r-r*.069)*n,e.z+a*Math.sin(s)))}l(o,.185*n,.01,7)}}function p(e,n,r){let i=e.map(e=>new M(...e));l(i,n,.025,8),d(i[i.length-1],r,!0,7);for(let e=0;e<8;e++){let a=e*2.4+t()*.48,o=i[1+e%(i.length-1)],s=c(.35,.96)*r,u=o.clone().add(new M(.51*s*Math.sin(a),s*c(-.19,.25),.51*s*Math.cos(a))),f=o.clone().add(new M(s*Math.sin(a),s*c(.19,.78),s*Math.cos(a)));l([o,u,f],n*.285,.008,5),t()<.94&&d(f,r*c(.53,.9),!0,4)}}function m(e,t,n,r){let i=(i,a,o)=>[e+i*n,-1.52+a*n,t+o*n*r],o=[i(0,-.12,0),i(.05,.19,.05),i(.16,.78,.06),i(-.03,1.49,-.16),i(-.49,2.6,-.81),i(-.61,3.44,-1.24),i(-.43,4.22,-1.53),i(-.27,4.94,-1.57),i(-.34,5.52,-1.14),i(-.78,6.44,-.81),i(-.66,7.44,-.67),i(-.16,8.21,-.93),i(-.47,9.03,-.55)],s=o.map(e=>new M(...e));l(s,.485*n,.07,15),f(s[0],n),p([o[5],i(-1.32,4.15,-1.1),i(-2.02,4.55,-.71),i(-2.28,4.73,-.15),i(-2.39,5.21,.32)],.206*n,1.15*n),p([o[6],i(.19,4.52,-2.27),i(.64,4.75,-3.37),i(.75,5.53,-4.24)],.17*n,1.7*n),p([o[7],i(.46,5.2,-1.93),i(1.29,5.09,-2.66),i(2.29,5.81,-3.27)],.149*n,1.42*n),p([o[7],i(-1.14,5.45,-2.36),i(-1.88,5.61,-3.47),i(-2.42,6.45,-3.82)],.163*n,1.68*n),p([o[8],i(-1.05,5.73,-.04),i(-1.84,5.32,.72),i(-2.06,5.52,1.63)],.143*n,1.35*n);for(let e=0;e<6;e++){let t=2.4*e,r=s[8+e%4],i=new M(Math.cos(t)*n,c(.18,.54)*n,Math.sin(t)*n),o=r.clone().addScaledVector(i,1.39),l=r.clone().addScaledVector(i,2.69).addScaledVector(a,n);p([r.toArray(),o.toArray(),l.toArray()],.14*n,1.85*n)}d(s[12],1.91*n,!0,11);for(let e=1;e<5;e++)d(s[e],.56*n,!0,5)}function h(e,n,r,i,a=!1){let o=[],s=c(-.133,.133),u=t()*Ha,f=i*c(.017,.041);for(let t=0;t<=6;t++){let a=t/6;o.push(new M(e+i*a*(s+.053*Math.sin(u+t*1.45)),n+i*a*.86,r+a*i*.079*Math.cos(u+t)))}l(o,f,f*.115,a?5:8);let p=a?7:13,m=c(.18,.33)*i;for(let e=0;e<p;e++){let t=e/p,n=o[2+Math.floor(t*4)],r=u+e*2.4,s=m*c(.71,1.21)*(1-t*.56),h=n.clone().add(new M(s*Math.cos(r),i*c(.115,.235),s*Math.sin(r))),g=n.clone().lerp(h,.55);g.y-=.065*i,l([n,g,h],f*(.51-t*.23),f*.053,a?4:5),d(h,i*c(.19,.29),!1,a?5:7),!a&&e%2==0&&d(g,i*.19,!1,4)}d(o[6],i*.257,!1,7)}function g(e){l(e,.051,.018,5)}return{tree:h,trackTree:m,cluster:d,vine:g}}var Za=G(7433054,.91,.06),Qa=G(4928550,.76,.52),$a=G(2697249,.93,.03);function eo(e,t,n){let r=e.scale.x,i=e.scale.y,a=new h;a.position.copy(e.position),a.quaternion.copy(e.quaternion),e.parent.add(a),e.visible=!1,H(a,$a,0,0,-1.61,r,i,.17),H(a,Za,0,-i/2+.11,-.78,r,.22,1.72);for(let e of[-1,1])H(a,$a,e*(r*.5-.09),0,-.88,.16,i,1.48),(!n||t()<.58)&&H(a,Za,e*(r*.5-.09),0,-.09,.18,i,.26);let o=n?.12:.38,s=[],c=[];for(let e=0;e<=10;e++){let n=(e/10-.5)*r,a=i*(-.42+t()*o+.064*Math.abs(e-5));s.push(n,-.49*i,0,n,a,-.08*t()),e&&c.push(e*2-2,e*2,e*2+1,e*2-2,e*2+1,e*2-1)}let l=new ke;l.setAttribute(`position`,new g(s,3)),l.setIndex(c),l.computeVertexNormals(),a.add(new j(l,Za)),n||(H(a,Qa,0,i*.31,-.05,r,.094,.11),H(a,Qa,t()-.5,.12,-.06,.08,i*.68,.08,-.19,0,t()*.27));for(let e=0;e<3;e++){let e=(t()-.5)*r;W(a,Qa,e,-.38*i,-.072,e+t()*.37,-.51+t()*1.16,.33*t(),.019,4)}}function to(e,t,n,r,i,a,o,s){let c=t*.5,l=(c-a)*i,u=new Le().moveTo(-c*i,0).lineTo(l,0);for(let t=1;t<=12;t++){let n=t/12,c=l+i*(a*n+(s()-.5)*.51),d=o*(.53*Math.sqrt(n)+.47*n)+s()*.37;u.lineTo(c,d),t%2==1&&W(e,Qa,c,r,-d-.42,c+.04,r+s()*.5-.3,-d+.54,.022,4)}u.lineTo(c*i,o+.41).lineTo(c*i,n).lineTo(-c*i,n).closePath();let d=new j(new T(u,{depth:.24,bevelEnabled:!1}),Za);d.rotation.x=-Math.PI/2,d.position.y=r-.13,e.add(d),H(e,Za,l,r-1.38,-.066,.22,2.79,.28),H(e,Za,c*i,r-1.35,-o,.29,2.84,.33);for(let t=0;t<4;t++){let t=l+s()*.15;W(e,Qa,t,r-.05,-.04,t+s()*.28,r+.32+s()*.75,-.16,.02,4)}}function no(e,t,n){let r=e.children[0];if(!(r instanceof j)||!r.material.metalnessMap||Math.abs(r.rotation.y-Math.PI)>.01)return;let i=r.scale.x,a=r.scale.y,o=-r.position.z,s=Math.abs(e.position.x)<38,c=[...e.children].filter(e=>e instanceof j),u=c.find(e=>e.material===r.material&&Math.abs(e.position.z)<.001&&e!==r);if(!u||o<7)return;let d=u.scale.y,f=n()<.5?-1:1,p=u.scale.x*(i>9&&n()<.4?2:1),m=o/Math.round(o/3.43),h=n()<.46,g=e.position.z,_=e.position.x>0&&g>-55&&g<-9,v=n()<.76;for(let e of c){let{x:t,y:o,z:c}=e.position;if(e===r)continue;let u=f*t>i/2-p-.04&&c>-m-.02;if(e.material===r.material)h&&u&&o>a-d?eo(e,n,!0):s&&o>4&&Math.abs(t)<=i/2&&n()<.13&&eo(e,n,!1);else if(h&&(o>=a||o>a-d&&u))e.visible=!1;else if(v&&e.material instanceof l&&e.material.polygonOffset&&e.material.map&&e.geometry.type===`PlaneGeometry`&&(e.visible=!1),h&&o+e.scale.y/2>=a&&u&&e.scale.y>d+.2){let t=Math.min(d,e.scale.y-.13);e.scale.y-=t,e.position.y-=t*.5}}h&&to(e,i,o,a,f,p,m,n);let y=a+e.position.y,b=(t,n,r)=>new M(t,n,r).applyQuaternion(e.quaternion).add(e.position);if(n()<(s?.73:.42)){let e=b(-f*i*.27,a+.07,-o*.39),r=_?1.1+n()*1.2:2.2+n()*4.35;t.tree(e.x,e.y,e.z,r,!0)}if(s)for(let r=0;r<8;r++){let o=(n()-.5)*(i-.36),s=h&&f*o>i/2-p?a-d+.15:a+.34,c=.72+n()*1.29,l=b(o,s,-.17);if(t.cluster(l,c,!1,6),r%2==0)continue;let u=Math.floor(3+6*n()),m=b(o,s,.35),g=[l,m.clone()];for(let r=0;r<u;r++)m.x-=Math.sign(e.position.x)*.071,m.y=Math.min(y+.33,m.y)-.52,m.z+=n()*.37-.185,g.push(m.clone()),t.cluster(m,c*(1-.69*r/u),!1,4,1.72);t.vine(g)}}function ro(e,t){for(let n of[1,-1]){let r=n>0?8.51:-16;for(let i=0;i<2;i++)for(let a=-86;a<92;a+=4.3+t()*6.7){let o=1.57+i*3.95+t()*1.93,s=n>0&&a<3.5&&a>-13?9.82+t()*2.93:11.75+t()*7.53;e.tree(r+n*o,-7.5,a,s,i>0||Math.abs(a)>56)}for(let i=-66;i<66;i+=1.43+t()*3.89){let a=t()<.21&&!(n>0&&i>-7&&i<9),o=new M(r,.04,i);a&&e.tree(o.x,o.y,o.z,1.86+t()*2.89,!0);for(let n=0;n<3;n++)e.cluster(o,.56+t()*1.1,!0,6),o.z+=.33+t()*.49;(a||t()<.37)&&(o.x-=.21*n,e.cluster(o,1.27,!0,5,1.65))}}}function io(e){let t=new h,n=Xa(t),r=wn(991877);n.trackTree(7.84,-.85,1,1),n.trackTree(7.91,-12.84,1.15,-1);for(let t of e.children)t instanceof h&&t.position.y===-7.5&&Math.abs(t.position.x)>17&&no(t,n,r);ro(n,r);for(let[e,t,r]of[[7.5,-47.25,8.56],[7.72,-28.08,5.6],[7.89,24.63,8.92],[7.14,41.45,6.45],[-7.47,11.52,7.82],[-7.11,34.05,8.04],[2.6,-60.3,12.04],[-3.27,-62.6,9.34],[.35,-73,15.5],[3.87,58,9.58],[-4.63,63.2,11.32],[.08,70.1,14.5]])n.tree(e,-1.47,t,r);e.add(t)}var ao=G(2039838,.89,.09),oo=G(8601893,.87,.24),so=G(6705989,.69,.49),co=G(0xaeab96,.73,.24),lo=G(9531471,.66,.43),uo=G(2697512,.68,.38),fo=G(7374980,.27,.46),po=[ao,oo,lo,uo,G(2638144,.81,.14)];function mo(e,t,n,...r){let i=new Me(r.map(e=>new M(...e)));e.add(new j(new oe(i,r.length*3,n,5),t))}function ho(e,t,n,r,i=.016){if(!(e.geometry instanceof E))return;let{width:a,height:o}=e.geometry.parameters,s=Math.max(8,Math.round(33*a)),c=[],l=[],u=[],d=r()*6;for(let e=0;e<=s;e++){let f=e/s,p=(f-.5)*a,m=he.lerp(t,n,f),h=(.43*Math.sin(d+f*11)+r()-.52)*Math.min(.14,m*.65),g=Math.min(1,Math.max(.006,m+h));for(let t=0;t<3;t++){let n=g*t*.5,a=i*(.22+.35*Math.cos(f*17+d)+r()*.44);if(c.push(p,(.5-n)*o,Math.max(0,a)*(t*.5)**3),l.push(f,1-n),!e||!t)continue;let s=e*3+t;u.push(s-4,s-3,s-1,s-3,s,s-1)}}let f=new ke;f.setAttribute(`position`,new g(c,3)),f.setAttribute(`uv`,new g(l,2)),f.setIndex(u),f.computeVertexNormals(),e.geometry=f}function go(e,t,n,r,i){let a=new Le(n.map(([e,t])=>new de(e,t))),o=new T(a,{depth:i,bevelEnabled:!1}),s=new j(o,t);return s.position.z=r,e.add(s),s}function _o(e,t){for(let n of[-1,1]){let r=.554*n;for(let i=0;i<7;i++){if(t()<.32)continue;let a=.887+i*.118;go(e,fo,[[r,a],[r,a+.117],[r-n*.017,a+.104],[r-n*(.026+t()*.083),a+.026+t()*.081],[r-n*.017,a+.023]],.429,.004)}}for(let n=0;n<28;n++){let r=.009+t()**2*.061,i=go(e,n%3==0?so:fo,[[0,0],[r,r*.21],[r*.76,r*.47],[-r*.4,r*.83]],0,.003);i.position.set((t()-.5)*1.28,.004+t()*.004,.491+t()**3*.43),i.rotation.set(-Math.PI/2,.03*t(),t()*6)}}function vo(e,t,n,r){let i=t.filter(e=>e.position.y>.895&&e.position.y<1.75&&e.position.z>.305);for(let e of i)e instanceof j&&e.material.transparent&&(e.visible=!1);for(let t=0;t<3;t++){let a=.953+.268*t,o=X(e,-.548,a,.349),s=n&&t===1?-.19:-.028*r(),c=Array.from({length:12},()=>r()<(n?.82:.52));for(let e of i){let i=e.position;i.y<a-.066||i.y>a+.202||Math.abs(i.x)>.548||!e.visible||(Math.abs(i.z-.367)<.001?(c[Math.round(i.x/1.1*12+5.5)]||s<-.1)&&(e.visible=!1):i.z>.45&&r()<.62?e.visible=!1:e instanceof j&&e.geometry instanceof E&&(n&&t!==2?e.visible=!1:t===1&&ho(e,1,.1,r,.005)),i.sub(o.position),o.add(e))}o.rotation.set(s*1.46,0,s);for(let e=0;e<5;e++){let e=.017+r()*.032;H(o,so,r()*1.03+.026,.011,.037,e,.008,.06,0,r()*.41)}}H(e,uo,0,1.322,.276,1.112,.856,.009);for(let t=-5;t<=5;t++){let n=t*.102;H(e,so,n,1.307,.288,.009,.788,.018);for(let t of[1.07,1.36,1.612])H(e,ao,n+.021,t,.282,.014,.057,.004)}for(let t=0;t<(n?6:2);t++){let n=r()*.931-.47,i=1.63-r()*.59;mo(e,po[t%5],.004+r()*.004,[n,1.738,.386],[n+.013,1.662,.379],[n+.042,i+.01,.449],[n+.008,i-.065,.469],[n-.029,i-.043,.489]),W(e,lo,n-.029,i-.043,.489,n-.041,i-.04,.493,.003)}_o(e,r)}function yo(e,t){H(e,ao,0,.496,.278,1.192,.807,.011);for(let t of[-1,1]){H(e,so,.596*t,.478,.349,.028,.805,.185),H(e,oo,.579*t,.478,.437,.048,.819,.021);for(let n=0;n<6;n++)H(e,ao,.58*t,.146+n*.126,.448,.018,.048,.006)}H(e,so,0,.105,.351,1.18,.037,.152),H(e,so,0,.858,.408,1.164,.042,.038);for(let t=0;t<17;t++)H(e,uo,-.504+t*.026,.536,.307,.017,.477,.04);for(let t=0;t<10;t++){let n=.339+t*.044;W(e,so,-.521,n,.342,-.075,n,.342,.012);let r=t%2?.448:0;t!==9&&mo(e,lo,.009,[r-.521,n,.342],[r-.541+t%2*.04,n+.023,.342],[r-.521,n+.044,.342])}let n=X(e,.257,.554,.309);W(n,uo,0,0,-.015,0,0,.007,.214,32);for(let e=0;e<7;e++){if(e===5)continue;let t=X(n,0,0,.022);t.rotation.z=e*Math.PI*2/7,H(t,so,.098,.014,0,.167,.055,.012,.41,0,.17)}W(n,oo,0,0,0,0,0,.061,.051,14);for(let e=1;e<=6;e++){let t=new j(new ie(e*.035,.0036,5,28,e===6?Math.PI*1.63:Math.PI*2),so);t.position.z=.064+e*.001,n.add(t)}for(let e=0;e<5;e++){let t=e*2*Math.PI/5;W(n,so,0,0,.071,.21*Math.cos(t),.21*Math.sin(t),.071,.005)}H(e,uo,.048,.216,.31,.846,.128,.048);for(let n=0;n<5;n++){let r=.453-n*.037;H(e,lo,r,.217,.347,.013,.041,.026),mo(e,po[n],.007,[r,.22,.348],[r,.186,.39],[r-.044,.125,.414],[r-.108,.137,.391],[r-.112,.211+t()*.12,.369])}for(let n=0;n<7;n++){let r=.539-n*.013;mo(e,po[n%5],.005,[r,.84,.329],[r-.033,.795,.389],[r-.19,.789-t()*.07,.445],[r-.41,.45+t()*.24,.499],[r-.467,.434+t()*.19,.475])}}function bo(e,t,n){let r=X(e,-.602,.087,.45,-.103);r.rotation.z=-.064,go(r,t,[[0,0],[1.181,0],[1.175,.064],[.9,.079],[.885,.055],[.821,.116],[.786,.082],[.69,.093],[.603,.1],[.52,.119],[.434,.226],[.423,.163],[.336,.275],[.343,.231],[.243,.352],[.24,.498],[.201,.524],[.214,.598],[.174,.611],[.15,.78],[0,.78]],0,.021);for(let e of[.14,.684])W(r,oo,0,e-.052,.015,0,e+.05,.015,.016),H(r,oo,.038,e,.027,.071,.041,.01),W(r,uo,.055,e,.029,.055,e,.04,.008);for(let e=0;e<9;e++)H(r,ao,.132+e*.083,.046,.023,.062,.009,.003);for(let e=0;e<10;e++){let e=.2+n()*.37,t=.005+n()*.017;H(r,oo,.053+n()*.112,e,.022,t,.011,.006,0,0,n()*1.6)}let i=X(e,.231,.099,.543);i.rotation.set(-.51,-.13,-.105);for(let e=-3;e<=3;e++)H(i,so,0,e*.018,0,.578,.006,.012,0,n()*.04);for(let e=-2;e<=2;e++)H(i,oo,e*.131,0,.004,.013,.134,.018)}function xo(e,t){let n=e.position.z===4.55,r=e.children.slice(),i=co;for(let e of r){if(!(e instanceof j))continue;let{x:r,y:a,z:o}=e.position;e.geometry instanceof E&&Math.abs(r)>.6&&(a<1||n?e.visible=!1:ho(e,.32,.85,t,.004)),a===.481&&(i=e.material),a>.112&&a<.89&&o>.3&&((n||e.geometry instanceof E&&a>.665)&&(e.visible=!1),!n&&a===.421&&(e.rotation.x=.89),!n&&Math.abs(a-.619)<.008&&(e.visible=!1)),a===1.794&&(n?e.visible=!1:ho(e,.92,.39,t,.005))}if(vo(e,r,n,t),n){yo(e,t),bo(e,i,t),H(e,so,0,1.793,.462,1.165,.101,.012),H(e,ao,0,1.793,.471,.924,.059,.008);for(let n=0;n<22;n++)H(e,oo,n*.039-.417,1.793,.478,.006,.062,.007,0,0,t()-.5)}else{H(e,uo,.266,.692,.534,.155,.209,.005);for(let n=0;n<3;n++)mo(e,po[n],.005,[.437,.626,.501],[.438,.564,.551],[.45-n*.024,.425,.559],[.442-n*.029,.36+t()*.12,.512]);H(e,so,-.214,.709,.447,.645,.208,.011);for(let t=0;t<7;t++)H(e,uo,-.212,.631+t*.024,.454,.505,.009,.007)}}function So(e,t){let n=e.position.z>0,r=X(e,-.309,.127,.302,n?-.145:-.074);for(let i of e.children.slice()){if(!(i instanceof j))continue;let{x:e,y:a,z:o}=i.position;i.geometry instanceof E?ho(i,n?.78:.24,.12,t,.009):a===.376||a===.598?(i.position.sub(r.position),r.add(i)):a===.909&&e>0||a===.552?i.visible=!1:a===.58&&(i.scale.y=.43,i.position.y=.852),a===.651&&(i.rotation.z=.098),Math.abs(e)>.324&&a<.69&&n&&e<0&&(i.visible=!1)}if(H(e,uo,0,1.042,0,.64,.058,.553),H(e,uo,0,.533,-.266,.64,1.005,.028),H(e,uo,.307,.527,0,.031,.994,.542),H(e,so,-.307,.83,0,.034,.39,.552),H(e,oo,-.311,.526,.25,.022,.986,.039),H(e,so,-.31,.52,-.239,.026,.958,.068),H(e,uo,0,.542,.014,.53,.197,.477),W(e,ao,.141,.908,.284,.141,.908,.289,.084,24),mo(e,oo,.012,[.219,.956,.299],[.125,.999,.319],[.052,.904,.336],[.102,.836,.345],[.181,.842,.358]),!n)H(e,so,-.307,.361,0,.032,.557,.547);else{let t=X(e,-.318,.077,-.217,-.15);go(t,so,[[0,0],[.436,0],[.436,.067],[.32,.144],[.296,.112],[.166,.23],[.128,.216],[.04,.329],[0,.293]],0,.008).rotation.y=-Math.PI/2}for(let n=0;n<10;n++){let r=t()*.335-.216,i=t()*.265-.149,a=X(e,r,.132+Math.floor(n/4)*.071,i,t()*2);W(a,n%2?oo:so,-.052,0,0,.047,0,0,.034,10),W(a,co,-.057,0,0,-.052,0,0,.032,10),W(a,ao,-.059,.014,0,-.057,.014,0,.009,8)}r.rotation.z=-.1,r.rotation.x=.06}var Co=G(2435625,.57,.22),wo=G(1448215,.78,.04),To=G(0xc6b9a1,.58,.19);function Eo(e,t,n){t.visible=!1;let r=X(e,0,0,t.position.z,t.rotation.y);for(let e=0;e<8;e++){let t=(e-3.5)*.279;for(let e of[-.143,.086])if(n()<.17){for(let n of[-1,1]){H(r,so,t+n*.116,e,.006,.012,.182,.009);for(let i=0;i<3;i++)H(r,oo,t+n*.071,e-.062+i*.053,.004,.017,.028,.008)}mo(r,ao,.006,[t-.087,e+.086,.01],[t-.08,e-.12,.062],[t+.068,e-.154,.105],[t+.09,e+.05,.009])}else{H(r,n()<.31?wo:Co,t,e,.006,.269,.216,.012);for(let n=-3;n<=3;n++)H(r,ao,t,e+n*.029,.013,.261,.003,.003)}H(r,so,t,.265,.005,.273,.028,.011)}}function Do(e,t,n,r){let{width:i,height:a}=t.geometry.parameters,o=i*.5,s=a*.5,c=X(e,0,0,t.position.z,t.rotation.y),l=t.position.z>0?1:-1,u=l*(o-.135),d=-s+.092;for(let[e,t]of[[l*o,d-.046],[u-l*.2,-s],[u-.26*l,d+.27]]){let r=u,i=d;for(let a=1;a<=7;a++){let o=u+(e-u)*a/7+(n()-.5)*.017,s=d+(t-d)*a/7+(n()-.5)*.017;W(c,ao,r,i,.003,o,s,.003,.003,4),a%3==0&&W(c,so,o,s,.003,o-.053*l,s+.011,.003,.002,4),r=o,i=s}}for(let e=0;e<12;e++){let t=.008+.03*n();H(c,e%4?so:To,u+(n()-.5)*.085,d+(n()-.5)*.048,.003,t,.009,.008,0,0,n()*2)}!r&&n()<.4&&ho(t,1,.34+n()*.34,n,.004)}function Oo(e,t,n){let r=e.children.slice(),i=r.find(e=>e instanceof j&&e.geometry instanceof E);if(!(i instanceof j))return;let a=i.geometry.parameters.width+.063,o=i.geometry.parameters.height+.062,s=!n&&e.position.z===5.7,c=Math.abs(e.position.x)===1.66,l=a*.35,u=s?.18:.016+t()*(n?.101:.13),d=X(e,0,0,0),f=0;for(let e of r)e instanceof j&&(e.position.y>o/2+.095?e.geometry.type===`BoxGeometry`?e.position.x>0&&(f=e.position.y):e.position.x>0&&(e.visible=!1):(d.add(e),e.geometry instanceof E&&(c?Eo(d,e,t):Do(d,e,t,s))));d.rotation.set(s?.042:t()*.053,s?-.48:(t()-.5)*.183,-u,`YXZ`);let p=new M(-l,o/2+.036,0);d.position.copy(p).sub(p.clone().applyQuaternion(d.quaternion)),d.updateMatrix();let m=new M(l,o/2+.051,0).applyMatrix4(d.matrix),h=f-.195;W(e,oo,l,f,0,l+.041,h,.024,.02),W(e,so,l+.041,h,.024,l+.051,h-.073,.036,.012),mo(e,ao,.014,[l-.032,f,0],[l-.025,h-.026,.076],[m.x+.019,m.y+.289,m.z*.91],m.toArray());let g=m.clone().add(new M(-.036,-.076,.057));if(mo(e,oo,.007,[l,h,.032],[l-.12,h-.24,.099],[m.x-.158,m.y+.191,m.z+.014],g.toArray()),H(d,oo,l,o/2+.019,0,.202,.033,.128,0,0,.062),s){mo(e,ao,.005,[l+.048,h,.029],[l+.108,h-.192,.022],[l+.118,h-.304,.006],[l+.067,h-.354,.02]);for(let t of[-.012,.01])W(e,so,l+.067,h-.354,.02,l+.056+t,h-.398,.04+.5*t,.002);H(d,oo,l-.023,-o/2-.033,.104,.645,.014,.02,0,0,-.107);for(let e=0;e<3;e++){let t=.531+.138*e;W(d,so,t,-o/2-.012,.08,t,-o/2-.033,.109,.009)}}}function ko(e,t){let n=e.children.find(e=>e.position.y>.36);if(!(n instanceof j))return;let r=X(e,0,0,0);for(let i of e.children.slice())if(i!==r&&i!==n&&(r.add(i),i instanceof h)){for(let e of i.children)if(e.position.z===.008){if(e.scale.x<.005)e.visible=!1;else{let n=t()<.5?.11:-.19,r=e.scale.y;e.position.set(Math.sin(n)*r/2,-Math.cos(n)*r/2,.009),e.rotation.set(0,0,n)}}mo(X(i,0,0,.012),ao,.003,[.007,.256,0],[.046,.199,.001],[.051,.132,0],[.092,.103,0],[.083,.079,0])}r.rotation.z=.135+t()*.22,r.position.x=.25*Math.sin(r.rotation.z),r.position.y=.25*(1-Math.cos(r.rotation.z))}function Ao(e,t){for(let n of e.children){if(!(n instanceof h))continue;let e=n.children.filter(e=>e instanceof j),r=e.filter(e=>e.geometry.type===`BufferGeometry`&&e.position.y===0);for(let i of r){let r=i.position.x,a=e.filter(e=>e.position.y===.68&&Math.abs(e.position.x-r)<.16),o=t();if(o<.34){i.visible=!1;for(let e of a)e.visible=!1;for(let e of[-1,1])H(n,so,r+e*.133,.412,.243,.031,.017,.196,t()*.33,0,0),W(n,oo,r+e*.079,.404,.22,r+e*.079,.441,.22,.012,6);if(t()<.52){let e=i.clone();e.visible=!0,e.rotation.set(.031,t()*.5,0),e.scale.set(.79,.11,.56),e.position.set(r,-.018,.086),n.add(e)}}else if(o<.81){let e=i.geometry.clone(),n=e.attributes.position,r=t()*7;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e),o=.508+.037*Math.sin(51*t+r)+t*.181;i>o&&n.setXYZ(e,t,o+.067*(i-o),.084+.024*Math.cos(15*t+r)+.08*a)}e.computeVertexNormals(),i.geometry=e;for(let e of a)e.visible=!1;i.rotation.y=(t()-.5)*.193}}for(let n of e)if(n.position.y===.618&&t()<.55){n.visible=!1;let r=n.position.x;for(let n of e)n.position.x!==r||n.position.y<.49||n.position.y>.56||(n.material=oo,t()<.4&&(n.visible=!1))}}}function jo(e,t,n){let r=X(e,0,.684,0),i=t()<(n?.43:.18);for(let n of e.children.slice())if(n!==r&&!(n instanceof j&&(Math.abs(n.position.x)>.915||n.position.y<.64))){if(n.position.y-=.684,r.add(n),i)n.visible=!1;else if(n instanceof h){for(let e of n.children.slice())if(e instanceof j){if(e.geometry instanceof E){let r=t()<.21?.32:.035;ho(e,.018+t()*r,.037+t()*r,t,.033);let i=e.position.x;for(let e=0;e<6;e++){let r=.01+t()*.047;H(n,e%2?oo:so,i+(t()-.5)*.73,.43-t()*.923,.023,r,.1*t()+.017,.003,0,0,t()*.21)}}else e.position.z===.012&&(e.material=t()<.5?so:G(9011819,.82,.21))}}}if(i){H(e,so,0,.717,0,1.893,.053,.094);let n=t()<.5?-.923:.923;H(e,oo,n*.51,1.927,0,.995,.054,.101,0,0,.458*Math.sign(n)),mo(e,so,.009,[n,1.91,.036],[n*.88,1.55,.063],[n*.77,.991,.013],[n*.87,.741,.02])}else r.rotation.set((t()-.5)*.172,0,-.014-t()*.079),r.position.y-=.014}function Mo(e,t){e.clear(),e.position.set(e.position.z>0?.405:-.184,.017,e.position.z>0?7.5:-2.337),e.rotation.set(0,e.position.z>0?.094:Math.PI*.5,0),W(e,so,0,0,0,0,0,.771,.007);for(let n=0;n<6;n++){let r=(t()-.5)*.224;mo(e,n%2?oo:so,.003,[0,0,.081],[r*.34,t()*.039,.316],[r*.84,t()*.011,.52],[r,0,.624+t()*.076])}mo(e,oo,.012,[0,0,.745],[0,.002,.819],[.036,0,.849],[.067,0,.83],[.071,0,.795])}function No(e,t){let n=wn(t?5793:5109);for(let r of e.children.slice()){let{x:e,y:i,z:a}=r.position;r instanceof h?i>2.3?i===2.78?ko(r,n):Oo(r,n,t):Math.abs(e)===.28?xo(r,n):Math.abs(e)===.258?So(r,n):i===.016?Mo(r,n):e===0&&i===0&&r.rotation.y===Math.PI/2&&(r.children.some(e=>e instanceof h&&e.position.y===1.436)?jo(r,n,t):Ao(r,n)):!t&&r instanceof j&&((a===-3.97||i===.029)&&(r.visible=!1),a===5.166&&ho(r,.083,.51,n,.012))}}function Po(e){let t=e.getObjectByName(`高円寺・駅設備`);t instanceof h&&No(t,!1);for(let t of e.children)t instanceof h&&t.position.x===-12.075&&No(t,!0),t instanceof j&&(t.position.y===.002&&t.scale.x===.086&&t.scale.z===.001&&(t.visible=!1),t.position.y===.003&&t.scale.x===.0016&&(t.visible=!1))}var Fo=G(6108198,.83,.2),Io=G(3417121,.83,.2),Lo=G(9128747,.83,.2),Ro=G(2301725,.83,.2),zo=G(0xb4a286,.83,.2),Bo=G(8878180,.65,.38),Vo=G(6178107,.91,0),Ho=new l({color:4743514,roughness:.23,metalness:.32,side:2,transparent:!0,opacity:.67,depthWrite:!1,forceSinglePass:!0}),Uo=new l({roughness:.83,metalness:.27,side:2,vertexColors:!0});function Wo(e,t,n,r,i,a,o,s,c=!1){let l=Math.max(3,Math.ceil(a*10)),u=Math.max(3,Math.ceil(o*12)),d=new E(a,o,l,u),f=d.attributes.position,p=new Float32Array(f.count),m=new Float32Array(f.count*3),h=Array.from({length:Math.ceil(a*o*2.5+s)},()=>({x:a*(t()-.5),y:o*(t()-.5),width:.06+t()**2*.48,height:.11+t()*.39})),_=new fe;for(let e=0;e<f.count;e++){let n=f.getX(e),i=f.getY(e),a=e%(l+1),o=Math.floor(e/(l+1)),d=.065+.18*s+t()*.19;for(let e of h){let t=(n-e.x)/e.width,r=(i-e.y)/e.height;d+=Math.max(0,1-t*t-r*r)*(.5+s*.59)}let g=a===0||o===0||a===l||o===u;g&&(d+=t()*.24),p[e]=d;let v=c?.206*(1-(n/1.42)**6):0,y=Math.min(.13,.013+d**4*.05),b=g?.009:.051;f.setXYZ(e,n+(t()-.5)*b,i+(t()-.5)*b,v+(t()-.52)*y);let x=!c&&(Math.abs(r+i-.445)<.13||Math.abs(r+i-2.323)<.039);_.set(x?0xe78728:c?0xb5b8ab:0xede6c9),_.lerp(Lo.color,Math.min(1,d**2.2*1.29)),_.lerp(Io.color,Math.min(1,Math.max(0,d-.71)*2.25)),_.multiplyScalar(.74+t()*.36).toArray(m,e*3)}let v=d.index,y=[];for(let e=0;e<v.count;e+=3){let t=v.getX(e),n=v.getX(e+1),r=v.getX(e+2);p[t]+p[n]+p[r]<3.28-.77*s&&y.push(t,n,r)}d.setIndex(y),d.setAttribute(`color`,new g(m,3)),d.computeVertexNormals();let b=new j(d,Uo);return b.position.set(n,r,i),c&&(b.rotation.x=-Math.PI/2),e.add(b),b}function Go(e,t,n,r,i,a,o,c){for(let l of[-1,1]){if(t()>.41+c)continue;let u=new Le;u.moveTo(-a/2,0),u.lineTo(a/2,0);let d=Math.ceil(a*14);for(let e=d;e>=0;e--){let n=e/d,r=c*(.13+(n-.5)**2*2.2)+.22*t()**3;u.lineTo((n-.5)*a,-l*o*Math.min(.463,r))}u.closePath();let f=new j(new s(u),Ho);f.position.set(n,r+l*o/2,i),e.add(f)}}function Ko(e,t,n){for(let t of[-1,1])H(e,Io,t*1.31,-.115,0,.148,.229,19.45),H(e,Fo,t*1.407,-.049,0,.056,.074,19.5),W(e,Ro,t*.937,-.202,-9.6,t*.937,-.202,9.6,.053);for(let r=-9;r<=9;r++)H(e,Fo,0,-.143,r,2.623,.126,.117),(n<2||t()>.38)&&H(e,G(4340784,.91,0),0,-.052,r,2.62,.092,.992);for(let t of[-6.65,6.65]){for(let n of[-1,1]){let r=t+n*.978;W(e,Io,-.883,-.695,r,.883,-.695,r,.096,10);for(let t of[-1,1])W(e,Fo,t*.498,-.695,r,t*.631,-.695,r,.41,18),W(e,Io,t*.632,-.695,r,t*.677,-.695,r,.303,16),W(e,Lo,t*.79,-.695,r,t*.926,-.695,r,.137,10),H(e,Io,t*.849,-.584,r,.197,.269,.351)}for(let n of[-1,1])H(e,Fo,n*.878,-.531,t,.22,.238,2.72),W(e,Io,n*.78,-.54,t,n*.78,-.192,t,.233)}for(let n=-3;n<=3;n++){let r=t()*.138;H(e,n%2?Io:Fo,0,-.413-r,n,2.21,.405,.974,0,0,r-.05);for(let t=0;t<6;t++)H(e,Ro,1.102,-.456+t*.043-r,n,.023,.024,.766)}}function qo(e,t,n){for(let r=-9;r<=9;r++){let i=n===2&&r<-1;if(i&&t()<.47)continue;let a=X(e,0,i?.22+t()*.74:2.38,r);i&&(a.rotation.z=t()*.48-.24);for(let e of[-1,1])W(a,Fo,e*1.411,0,0,e*1.135,.145,0,.044,6),W(a,Io,e*1.135,.145,0,e*.758,.201,0,.042,6);H(a,Fo,0,.202,0,1.558,.073,.078)}for(let t of[-1,1])n<2&&H(e,Io,t*.792,2.526,0,.085,.108,19.5),W(e,Lo,t*1.383,2.381,n<2?-9.7:-.94,t*1.383,2.381,9.732,.045);for(let r=-6;r<=6;r++)n===2&&r<0||(n>0||r<0)&&t()<.23+.146*n||Wo(e,t,0,2.412,r*1.5,2.844,1.498,.45+.2*n,!0);if(n===2)return;let r=X(e,0,2.582,0);H(r,Io,0,.044,0,1.794,.123,4.364);for(let e=-13;e<=13;e++)t()>.79||H(r,Fo,0,.158,e*.155,1.822,.128,.046,t()*.46);if(n===1){H(e,Ro,0,2.648,5.34,1.657,.092,1.917);for(let t of[-1,1])W(e,Io,t*.246,2.699,5,t*.246,3.06,6.242,.041),W(e,Lo,t*.246,3.06,6.242,.426+t*.246,2.89,5.088,.034);W(e,Ro,-.271,2.967,5.04,1.215,2.785,5.091,.034)}}function Jo(e,t,n,r,i){let a=r?.94:2.34;for(let r=-3;r<=3;r++){let a=n+r*.439;if(t()>.78)continue;let o=t()<.13+i*.4,s=X(e,a,o?.119:.386,o?-.8:-.367);o&&s.rotation.set(-.31,.14,t()-.52),H(s,Fo,0,0,0,.425,.062,.526),t()>.34&&U(s,Vo,0,.071,0,.409,.103,.479,.039),H(s,Vo,0,.298,.213,.414,.536,.091,.11),r%2==0&&!o&&H(e,Io,a,.174,-.49,.054,.351,.044)}H(e,Io,n,.321,-.387,3.201,.116,.203),H(e,Fo,n,.692,0,3.11,.068,.077);for(let r of[-1,1]){let i=n+r*1.487;W(e,Bo,i,.323,-.571,i+(t()-.5)*.182,a,-.556,.023),H(e,Io,i,a/2,0,.058,a,.071)}if(!r){if(H(e,Ro,n,1.886,0,3.039,.061,.067),t()>.19){H(e,Io,n,1.288,0,.043,1.149,.044,0,0,(t()-.5)*.076);for(let r of[-1,1])Go(e,t,n+r*.746,1.289,.003,1.46,1.149,t()*.79)}if(t()>.4){let r=t()**3*.43;W(e,Bo,n-1.51,1.016,.026,n+1.51,1.016-r,.026,.013)}W(e,Fo,n-1.63,2.233,-.69,n+1.63,2.233,-.69,.027);for(let t of[-1,1])W(e,Io,n+t*1.51,2.225,-.69,n+t*1.51,2.392,-.048,.023);for(let r=-3;r<=3;r++){if(t()>.61)continue;let i=n+r*.416,a=1.845+.095*t();if(H(e,zo,i,(a+2.24)*.5,-.69,.024,2.24-a,.012),!(t()>.71)){for(let t of[-1,1])W(e,Bo,i,a,-.69,i+.065*t,a-.109,-.69,.012,5);H(e,Bo,i,a-.109,-.69,.132,.022,.019)}}}}function Yo(e,t,n,r,i){for(let a of[-1,1]){if(H(e,Fo,n+a*.686,1.024,0,.054,2.043,.079),r||t()<i*.66)continue;let o=t(),s=o<.31?.463:o<.48?.166:0,c=X(e,n+a*(.33+s),.016,s?-.078:.012);o>.66&&i>.37&&(c.rotation.x=-.14-.39*t(),c.rotation.z=a*.027),Wo(c,t,0,.424,0,.638,.808,i),Wo(c,t,0,1.899,0,.638,.189,i);for(let e of[-1,1]){let t=e*.268;H(c,e===a?Fo:Io,t,1.01,0,.099,2.008,.048),H(c,Ro,e*.315,1.01,.018,.017,2.008,.039)}for(let e of[.822,1.81])H(c,Ro,0,e,.006,.447,.057,.065);Go(c,t,0,1.31,.007,.446,.983,.27+t()*.48),H(c,Bo,a*.28,.898,.039,.023,.138,.012),H(c,Io,0,.036,0,.628,.061,.042)}H(e,Io,n,2.045,0,1.442,.065,.09),H(e,Bo,n,.011,.019,1.418,.037,.116),r||Wo(e,t,n,2.214,.043,1.334,.321,i)}function Xo(e,t,n){let r=[.35,.59,.85][n];for(let i of[-1,1]){let a=X(e,i*1.421,0,0,i*Math.PI/2);for(let e of[-5,0,5]){let o=n===2&&e*i>0;if(Jo(a,t,e,o,r),Wo(a,t,e,.338,.042,3.596,.663,r),!o){Wo(a,t,e,2.136,.042,3.592,.467,r);for(let n of[-1,1])Wo(a,t,e+n*1.642,1.294,.041,.287,1.211,r)}t()<.72&&Wo(a,t,e-.44,.297,.064,1.422,.098,r).rotation.set(.144,.066,-.225)}for(let e of[-7.5,-2.5,2.5,7.5])Yo(a,t,e,n===2&&e*i>0,r);for(let e of[-1,1]){let o=e===-i&&n===0,s=e*8.977;if(Wo(a,t,s,.361,.042,1.538,.711,r),n!==2||e!==i){for(let e of[-1,1]){let n=s+e*.592;H(a,Io,n,1.194,0,.088,2.358,.068),Wo(a,t,n,1.347,.045,.325,1.277,r)}Wo(a,t,s,2.168,.041,1.536,.442,r),Go(a,t,s,1.335,.003,.857,1.251,o?.67:.23);for(let e of[.718,1.956])H(a,Ro,s,e,0,.937,.061,.094);o&&H(a,Bo,s+e*.542,1.044,.073,.043,.23,.041)}}for(let e=-9;e<=9;e++){let r=-e*i,o=n===2&&r<-1,s=o?.474+.893*t():2.284;if(Math.abs(e)%5==2&&!o||e%5==0&&!o)continue;let c=o?.36*(t()-.5):0;H(a,Fo,e,.327,-.047,.049,.651,.091),o?H(a,Fo,e,s*.5,-.047,.061,s,.084,c):H(a,Fo,e,2.11,-.047,.049,.443,.091)}}}function Zo(e,t){let n=X(e,0,0,9.748);U(n,Io,0,2.329,.017,2.855,.493,.343,.131),U(n,Ro,0,2.303,.127,2.662,.372,.185,.089),U(n,Fo,0,.132,.037,2.745,.25,.37,.108),U(n,Io,0,.755,.048,2.677,.189,.341,.076),Wo(n,t,0,.424,.223,2.726,.653,.273),H(n,Ro,0,.817,.227,2.609,.104,.057),H(n,Lo,0,1.482,.159,.064,1.272,.086,0,0,-.027),H(n,Bo,0,1.482,.213,.032,1.278,.018,0,0,-.027),In(n,K(640,118,e=>{e.fillStyle=`#242320`,e.fillRect(0,0,640,118),Y(e,`หมอชิต ๐๘`,320,58,78,`#c3b692`);for(let n=0;n<1772;n++)e.fillStyle=n%2?`#271d1b98`:`#73402279`,e.fillRect(t()*640,t()*118,t()**4*18,t()*9)}),-.718,.723,.263,.683,.126,0,0,-.046),U(n,Ro,0,2.348,.231,1.455,.263,.049,.018);for(let e=0;e<5;e++)H(n,Io,0,2.25+e*.046,.258,1.384,.017,.006);for(let e of[-1,1]){U(n,Fo,e*1.35,1.28,.017,.187,2.391,.328,.083),H(n,Ro,e*1.255,1.484,.164,.061,1.398,.083),H(n,Bo,e*1.389,1.401,.146,.056,1.744,.042,0,0,e*.035);let r=e*1.007;U(n,Bo,r,2.319,.221,.431,.201,.079,.038),H(n,Ro,r,2.319,.262,.38,.167,.024);for(let t of[-1,1])W(n,Lo,r+t*.091,2.319,.268,r+t*.091,2.319,.306,.073,14),W(n,Ro,r+t*.091,2.319,.304,r+t*.091,2.319,.309,.058,14),e>0&&W(n,Bo,r+t*.091,2.319,.308,r+t*.091,2.319,.315,.027,10);Go(n,t,e*.633,1.491,.164,1.209,1.277,e>0?.86:.45),W(n,Io,e*.746,.832,.249,e*.41,e>0?1.226:.891,.278,.018),H(n,Ro,e*.489,e>0?1.172:.938,.287,.702,.034,.027,0,0,e>0?.151:-.073),H(n,Fo,e*.863,-.314,.056,.876,.447,.225,.193,0,-.147*e),W(n,Io,e*.682,-.139,.11,e*.476,-.546,-.03,.042),W(n,Ro,e*.51,-.55,0,e*.281,-.326,.088,.024)}let r=[1.252,1.926,.203];for(let e=1;e<=12;e++){let t=e/12,i=[1.252-.176*Math.sin(t*4.14),1.926-t*1.123,.203+.23*t*t];W(n,Ro,r[0],r[1],r[2],i[0],i[1],i[2],.015,6),r=i}for(let[e,t]of[[-.983,2.31],[-1.056,2.274]])W(n,Fo,e,t,.285,e+.052,t-.11,.383,.009,5),W(n,Ro,e+.052,t-.11,.383,e+.061,t-.412,.341,.009,5);H(n,Io,0,-.175,.203,.563,.354,.632),H(n,Fo,0,-.194,.536,.686,.329,.197,.034,0,-.102),H(n,Ro,0,-.171,.635,.39,.082,.024),H(n,Io,0,.777,-.281,2.422,.116,.646),H(n,Ro,.43,.897,-.351,1.283,.207,.289,-.263);for(let e=0;e<4;e++)W(n,Bo,.086+.202*e,.961,-.415,.086+.202*e,1.048,-.426,.055,10);W(n,Fo,.648,0,-1.07,.648,.66,-1.07,.062),U(n,Vo,.648,.638,-1.07,.571,.157,.527,.057),U(n,Vo,.648,1.022,-1.32,.507,.773,.153,.059,-.256);for(let e of[-1,1])Wo(n,t,e*.881,.569,-1.578,.982,1.123,.53),H(n,Io,e*.415,1.145,-1.574,.084,2.284,.084)}function Qo(e,t,n){let r=X(e,0,0,9.682*n);for(let e of[-1,1]){Wo(r,t,e*.951,1.171,0,.913,2.321,.72),H(r,Io,e*.508,1.102,0,.123,2.21,.119);for(let t=0;t<3;t++)H(r,Ro,e*.628,1.09,(.072+t*.094)*n,.098,2.239,.051)}H(r,Io,0,2.217,0,1.281,.171,.166),H(r,Fo,0,-.143,0,.565,.312,.688)}function $o(e){let t=wn(217033),n=X(e,-5.99,0,-12.25);for(let e=0;e<3;e++){let r=X(n,0,-.06*e,-20*e);r.rotation.z=[0,-.017,.042][e],Ko(r,t,e),qo(r,t,e),Xo(r,t,e),e===0?Zo(r,t):Qo(r,t,1),e!==2&&Qo(r,t,-1);for(let e=0;e<166;e++){let n=(t()-.5)*2.586,i=(t()-.5)*18.4;H(r,e%4==0?zo:e%3?Lo:Io,n,t()*.04,i,.027+t()**3*.21,.024,.082+t()**4*.41,.016,t()*Math.PI,t()*.123)}}}var es=G(3483680,.84,.21),ts=G(8931622,.84,.21),ns=G(2502705,.63,.36);function rs(e,t){let n=e.position.x<0&&e.position.z<=0,r=Math.abs(e.position.z)>=50,i=t(),a=!r&&i<.22,o=a?n?.24:1.14+t()*.38:t()**2*.14,s=e.children.slice();for(let r of[-1,1]){let i=t(),c=a?i<.61:i<.27,l=X(e,r*1.087,.124,0),u=X(e,r*1.385,.041,0),d=!a&&i<.64,f=c&&t()<.36,p=c||d||t()<.74;for(let t of s){let n=r*t.position.x;if(t.parent!==e||n<=0||n>1.69||!(t instanceof j))continue;let i=n<1.091;t.material.emissiveIntensity>0&&(t.material=ns),i&&p&&(t.material.transparent||t.geometry.type===`PlaneGeometry`)&&(t.visible=!1),!i&&f&&t.position.y>.092&&(t.visible=!1);let a=i?l:u;t.position.sub(a.position),a.add(t)}u.rotation.x=-o;let m=.142*Math.sin(o);if(u.position.y+=m,l.visible=!c,c){H(e,ts,r*1.062,.159,0,.155,.087,.063);for(let n=0;n<3;n++){let n=r*(1.09-.63*t());W(e,ts,r*1.1,.171,0,n,.046+.173*t(),-.157*t(),.013,5)}}else{let e=d?t()*(n?.22:1.32):0;l.position.y+=m-.083*(1-Math.cos(o)),l.position.z-=Math.sin(o)*.083,l.rotation.set(-o-e,-r*(d?.12*t():0),r*(.007+(d?.093:.008)*t()),`YXZ`)}if(f)for(let n=0;n<5;n++){let n=r*(1.158+t()*.45);W(e,ts,n,.066,.054,n+.081*t(),.14+.25*t(),-.095,.017,6)}else if(c||d){let n=new M(r*1.12,.041+m+.478*Math.cos(o),-.478*Math.sin(o)),i=new M(r*(1.1-.23*t()),.16,-.113),a=new M(r*(1-.74*t()),.035,-.23);W(e,es,n.x,n.y,n.z,i.x,i.y,i.z,.012),W(e,es,i.x,i.y,i.z,a.x,a.y,a.z,.012)}}if(r)return;let c=X(e,2.5,.085,0);for(let n of s)n.position.x<=1.69||n.parent!==e||(n.position.sub(c.position),c.add(n),n.scale.y===.69&&n.scale.x<.05&&t()<.32&&(n.visible=t()>.52,n.rotation.z=(t()-.5)*.58));c.rotation.x=-Math.min(1.5,o+t()**3*(n?.094:.56)),a&&(c.position.y+=.06),i>.91&&(c.visible=!1)}function is(e,t,n){let r=t<0&&n<0,i=n%60?.152:-.152,a=5.99*t;function o(e,o){let s=4*e*(1-e),c=Math.sin(n*.41+t)*.51,l=o?5.04-(r?1.42:2.24)*s:4-(r?1.21:2.06)*s;return new M(a+i*(1-2*e)+c*s,l,n+e*30)}function s(t,n,r){W(e,es,t.x,t.y,t.z,n.x,n.y,n.z,r,6)}for(let t=0;t<24;t++){let n=t/24,i=n+1/24;if(s(o(n,!0),o(i,!0),.022),t%4==0&&t>0){let i=o(n,!1);t===12&&!r&&(i.y+=.46),s(o(n,!0),i,.011),H(e,ts,i.x,i.y,i.z,.055,.066,.095)}(r||t<8||t>=16)&&s(o(n,!1),o(i,!1),.017)}if(!r)for(let e of[-1,1]){let t=o(.5-e/6,!1);for(let n=0;n<2;n++){let r=t,i=e===1?3.26:2.29;for(let a=1;a<=14;a++){let o=a/14,c=new M(t.x+Math.sin(o*(n?8:4))*o*.214,t.y-i*o**1.49+n*o*.39,t.z+e*(1-Math.exp(-4*o))*(1.42-n*.31));s(r,c,n?.009:.017),r=c}}}}function as(e){let t=wn(49166),n=new Set;for(let r of e.children){let{x:i,y:a,z:o}=r.position;if(r instanceof h&&Math.abs(i)===3.9&&a===0&&o%5==0&&Math.abs(r.rotation.y)===Math.PI/2&&(rs(r,t),(i>0?[-40,-35,-20,0,5,10,25,30,35]:[-35,-15,0,5,10,25,30,45]).includes(o))){r.visible=!1;for(let t of[-1,1])H(e,ts,i,.027,o+t*1.39,.224,.053,.281),W(e,ns,i,.05,o+t*1.39,i,.102,o+t*1.39,.021)}if(!(r instanceof j)||!(r.geometry instanceof Ie)||Math.abs(Math.abs(i)-5.99)>.16||a<4||a>5.04||![.008,.012,.018].includes(r.scale.x))continue;let s=Math.sign(i),c=30*Math.floor(o/30);c<-60||c>30||s<0&&c===30||(r.visible=!1,n.add(s+`/`+c))}for(let t of n){let[n,r]=t.split(`/`).map(Number);is(e,n,r)}$o(e)}var os=[[1,-44,-32],[1,-25,-15],[1,-12,10.8],[1,14,24],[1,29,45],[-1,-39,-33],[-1,-30,-21],[-1,-8,6],[-1,9,16],[-1,23,36],[-1,42,50]];function ss(e,t){return os.some(([n,r,i])=>n*e>0&&t>r&&t<i)}function cs(e){let t=wn(823),n=G(5850163,.81,.41),r=G(2565152,.82,.07),i=G(9520678,.8,.32);for(let n of[...e.children]){if(!(n instanceof j))continue;let{x:r,y:i,z:a}=n.position;if(i<3.12||i>4.36||Math.abs(r)>4.24)continue;let o=n.scale;i>4.1&&n.geometry.type===`BoxGeometry`&&o.x>4.19&&o.y<.06&&(ss(r,a)||t()<.19?n.visible=!1:t()<.31&&(n.rotation.x=(t()-.5)*.36,n.position.y+=.045));let s=Math.sign(r);if((Math.abs(r)>4.1||Math.abs(Math.abs(r)-2.24)<.001)&&o.z>90&&n.geometry.type===`BoxGeometry`){n.visible=!1;for(let t=-49;t<50;t+=2)ss(r,t)||H(e,n.material,r,i,t,o.x,o.y,1.998)}if(Math.abs(r)>2.77&&Math.abs(r)<3.15&&i<3.76&&o.z<5&&o.y<3){let e=Math.floor(a/4)*4+2;(ss(r,e)||Math.sin(e*19+s*63)>.35)&&(n.visible=!1)}i>3.94&&o.x>4&&o.z<.06&&ss(r,a)&&t()<.89&&(n.visible=!1)}for(let[a,o,s]of os){let c=a*3.27,l=s-o;for(let r=0;r<5;r++){let s=o+.15+t()*.8,c=a*(.7+r*.72),l=.24+t()*.89,u=.36+t()*.89,d=l/Math.sin(u),f=s+d*Math.cos(u);H(e,r===3?i:n,c,4.01-l/2,(s+f)/2,.45+t()*.23,.031,d,u,0,a*.053);for(let t=-2;t<=2;t++)W(e,n,c+t*.102,4.032,s,c+t*.102,4.032-l,f,.016,5)}let u=o+l*.56,d=a*(.16+t()*.3),f=new h;f.position.set(a*2.96,3.03,u),f.rotation.x=d,f.rotation.y=a*.22,e.add(f),H(f,n,0,0,0,.19,.085,2.51),W(f,G(0xaeab95,.72),-.055,-.065,-1.206,-.055,-.065,1.206,.022);for(let t of[-1,1]){let n=new M(0,.025,t*1.12).applyEuler(f.rotation).add(f.position);W(e,r,n.x,n.y,n.z,c,4.067,n.z+.18,.014),H(f,i,0,-.051,1.218*t,.19,.089,.046)}for(let n=0;n<4;n++){let i=1.53+t()*(l*.63),s=o+.35+t()*(l-i-.4),c=(n<2?4.078:1.3)*a,u=.46+t()*(n<2?2.09:.72),d=Array.from({length:8},(e,t)=>{let r=t/7;return new M(c+.35*Math.sin(r*3.1+n)*4*r*(1-r),(n<2?4.06:3.31)-u*r*(1-r)*4,s+i*r)});e.add(new j(new oe(new Me(d),14,.009+.009*t(),5),r))}}}function ls(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=wn(2618),r=(e,n,r,i,a,o)=>{t.lineWidth=a,t.strokeStyle=o,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(.62*e+.38*r,.38*n+.62*i,r,i),t.stroke()};function i(e){t.fillStyle=`#ebedc8`,t.beginPath(),t.moveTo(256,457);for(let n of[-1,1])t.moveTo(256,457),e?(t.bezierCurveTo(256+n*57,493,256+n*137,439,256+n*232,430),t.quadraticCurveTo(256+n*205,356,256+n*155,289),t.quadraticCurveTo(256+n*150,254,256+n*221,241),t.quadraticCurveTo(256+n*150,193,256+n*95,191),t.quadraticCurveTo(256+n*53,180,256,9)):t.bezierCurveTo(256+n*295,392,256+n*241,176,256,9),t.closePath();t.fill(),t.save(),t.clip();for(let n of[1,-1]){let i=t.createLinearGradient(256,0,256+n*226,0);i.addColorStop(0,`#232d2188`),i.addColorStop(.31,n===1?`#66755561`:`#52603c27`),i.addColorStop(1,`#78835112`),t.fillStyle=i,t.fillRect(256,0,n*247,512);for(let e=0;e<19;e++){let t=454-e*22,i=256+n*(50+Math.sin(e*.19)*192);r(256,t,i,t-114,1.77,`#f6edbb6e`);for(let e=1;e<7;e++){let a=256+(i-256)*e/7;r(a,t-114*e/7,a+n*41,t-114*e/7-14,.88,`#f4e9a957`)}}if(e)for(let[e,t]of[[219,429],[218,239],[145,282]])r(256,453,256+n*e,t,5,`#fafadfbb`)}for(let e=0;e<22e3;e++)t.fillStyle=n()<.56?`#1d311025`:`#fdfcb930`,t.fillRect(n()*512,n()*512,1+n()**5*8,2+n()**5*6);t.restore(),r(256,510,256,20,5,`#fffecc`),r(259,450,259,21,2,`#4a582964`)}i(!0),t.save(),t.translate(512,0),i(!1),t.restore(),t.save(),t.translate(0,512);for(let e=0;e<27;e++){let i=443-e*15.6,a=(.46+.54*Math.sin((e+1)/28*Math.PI))*(1-e/33)*234;for(let o of[-1,1]){t.save(),t.translate(256,i+n()*6),t.scale(o,1),t.rotate(-.32-e*.02);let s=a*(.84+n()*.22);for(let e=0;e<19;e++){let t=s*e/20,i=(1-e/23)*(.7+n()*.5);r(t,0,t+s*.09,-13*i,7*i,`#c9d5a3`),r(t,0,t+s*.09,12*i,6*i,`#acb483`)}r(0,0,s,0,2,`#e6e8ae`),t.restore()}}r(256,510,256,8,5,`#b4ab6d`),t.restore(),t.translate(512,512);for(let e=0;e<66;e++){let e=130+n()*252,r=17+n()**1.23*300,i=(e-256)*.64+n()*154-77,a=2+n()*6,o=t.createLinearGradient(0,r,0,510);o.addColorStop(0,n()<.22?`#fffac0`:`#e8f2cf`),o.addColorStop(.51,`#bec691`),o.addColorStop(1,`#393924`),t.fillStyle=o,t.beginPath(),t.moveTo(e,510),t.quadraticCurveTo(e+i*.18,r+44,e+i,r),t.quadraticCurveTo(e+i*.18+a,r+48,e+a,510),t.fill()}let a=new we(e);a.colorSpace=p,a.anisotropy=4;let o=new l({map:a,roughness:.8,vertexColors:!0,alphaTest:.34,side:2});return o.userData={organic:!0,sway:!0,finish:`groundcover`},o}function us(e){let t=wn(2416),n=(e,n)=>e+t()*(n-e),r=[5657418,8747885,5789513,9602677].map(e=>G(e,.96,.01)),i=G(6110502,.94,.43),a=Array.from({length:9},()=>{let e=new Se(1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.84+.27*Math.sin((n+r*29+i*53)*12);t.setXYZ(e,n*a,r*a,i*a)}return e.computeVertexNormals(),e});for(let o=0;o<315;o++){let o=n(-4.02,4.02),s=n(-53,53);if(Math.abs(o)<1.6&&s>-21&&s<-11)continue;let c=Math.abs(o)>3||Math.abs(o)<.62,l=c?n(.12,.34):n(.034,.12);for(let i=0;i<13;i++){let c=l*n(.12,1)*(1-i/16),u=t()*6.283,d=i*.055,f=new j(a[Math.floor(t()*a.length)],r[Math.floor(t()*4)]);f.rotation.set(n(-.41,.41),u,n(-.6,.6)),f.position.set(o+Math.cos(u)*d,.003+c*.17,s+Math.sin(u)*d),f.scale.set(c,c*n(.28,.73),c*n(.46,1.54)),e.add(f)}if(c&&t()<.46){let t=n(.48,1.57),r=n(-.7,.7);for(let a=0;a<4;a++)H(e,i,o+a*.058,.053+a*.005,s,.061,.017,t,n(-.056,.086),r,a%2?.43:-.43)}}for(let t of[-45,-26,-6.82,2.08,18,37]){let n=t%2?1:-1;H(e,i,n*3.06,.12,t,.11,.14,2.45,.036,.28),W(e,i,n*3.29,.03,t-1.05,n*2.53,.24,t+.83,.018);for(let i=0;i<4;i++)H(e,r[1],n*3.03,.106,t+.216*i,.773,.024,.213,0,.45,.22)}}var ds=-.5,fs=.008,ps=new M(.66,.28,.19),ms=B(-1e3).setGroup(Ke),hs=B(!0),gs=B(1),_s=384,vs=4096,{sin:ys,cos:bs,abs:xs,max:Ss,min:Cs}=Math,ws=new Map;function Ts(e,t,n,r,i){let a=n/r;for(let o=Math.floor(t-r-.7/a);o<=t+r+.7/a;o++)ws.has(o)||ws.set(o,[]),ws.get(o).push([e,t,n,a,i])}for(let e of[-1,1])for(let t=-8;t<=8;t++){let n=t*4.41+e*2.5,r=t*6.32+ys(n)*.87+(e<0?1.14:0),i=e*(2.13+.54*ys(n*1.62));t!==1&&t!==0&&(Ts(i,r,.75+.26*bs(n*1.41),1.63+.48*ys(n),.2*bs(n)),Ts(i-.67*e,r+.82,.34,.83,-.31),Ts(i+.44*e,r-2.41,.34,.44,.17))}Ts(2.08,5.24,1.06,2.14,-.14),Ts(1.29,6.31,.47,.55,.11),Ts(2.53,9.17,.61,.68,0),Ts(1.78,.1,.72,1.17,.23),Ts(2.64,-.43,.33,.58,.09),Ts(-2.17,6.44,1.02,1.72,.32),Ts(-2.76,8.34,.57,.47,.02),Ts(-1.45,3.55,.38,.51,0),Ts(-2.53,.15,.91,1.92,-.25);var Es=[];function Ds(e,t){let n=-.66;for(let[r,i,a,o,s]of ws.get(Math.floor(t))??Es){let c=e-r-(t-i)*s,l=(t-i)*o;n=Ss(n,a-Math.sqrt(c*c+l*l))}return xs(n)<.56&&(n+=.123*ys(t*4.34+e*3.2)+.081*bs(e*11.53-t*6.48)+.046*ys(t*13.7+ys(e*17.9)*2.6)+.033*bs(e*29.4+t*24.6)),Cs(n,3.98-xs(e),53.57-xs(t),Ss(xs(e)-1.19,t+11.81,-19.93-t))}async function Os(){let e=new Uint8Array(_s*vs);for(let t=0;t<vs;t++){t%512==0&&await Xr();let n=((t+.5)/vs-.5)*108;for(let r=0;r<_s;r++){let i=((r+.5)/_s-.5)*8.5;e[r+_s*t]=he.clamp(127.5+Ds(i,n)*205,0,255)}}let t=new O(e,_s,vs,Pe);return t.magFilter=t.minFilter=le,t.needsUpdate=!0,t}function ks(e,t){let n=V(t.x).greaterThan(4.25).or(V(t.y).greaterThan(54)),r=t.div(z(8.5,108)).add(.5);return Yt(n,N(-.62),I(e,r).r.sub(.5).mul(1.244))}var As=Array.from({length:6},()=>new M(0,0,-10)),js=0;function Ms(e,t,n){As[js].set(e,t,n),js=(js+1)%As.length}var Ns=M,Ps=2*Math.PI,{sin:Fs,cos:Is}=Math;function Ls(e,t){let n=[],r=[],i=[],a=[],o=[9022763,3895325,8826406,0xa6c639,5541396,6528298,2650419,0xc4c946,5017379].map(e=>new fe(e)),s=new Ns,c=new Ns,l=new fe;function u(e,u,d,f,p,m,h,g,_=0,v=!1){let y=n.length/3;c.set(Is(d)*Is(m),Fs(m),Fs(d)*Is(m)),s.set(-Fs(d),0,Is(d)).applyAxisAngle(c,_),v?l.setHex(0xe8c784):l.copy(o[Math.floor(g*o.length)%o.length]),l.multiplyScalar(.59+t()*.72);let b=u===3?1:2;for(let t=0;t<=b;t++){let o=t/b,d=f*h*o*o;for(let t of[-1,1]){let a=t*p*.5;n.push(e.x+c.x*f*o+s.x*a,e.y+c.y*f*o+s.y*a-d,e.z+c.z*f*o+s.z*a);let m=.69+o*.45;r.push(l.r*m,l.g*m,l.b*m),i.push((u%2+.5+.49*t)*.5,1-(Math.floor(u/2)+.994-o*.988)*.5)}if(t){let e=y+(t-1)*2;a.push(e,e+1,e+2,e+1,e+3,e+2)}}}return{blade:u,finish(){let t=new ke;t.setIndex(a),t.setAttribute(`position`,new g(n,3)),t.setAttribute(`color`,new g(r,3)),t.setAttribute(`uv`,new g(i,2)),t.computeVertexNormals(),e.add(new j(t,ls()))}}}async function Rs(e){let t=wn(832177),n=(e,n)=>e+(n-e)*t(),{blade:r,finish:i}=Ls(e,t),a=new l({color:4800805,roughness:.95});a.userData.organic=!0;let o=(e,t,i,a)=>{let o=t*n(.72,1.38);r(e,0,i,o,o*n(.79,1.04),n(-1.1,.12),.27,a,n(-.86,.86))};function s(r,i,s,c,l=.124,u=.07){let d=Math.ceil(c/.066),f=new Ns(r,i,s),p=t()*Ps,m=n(-.19,.19),h=t();for(let n=1;n<=d;n++){let g=n/d,_=new Ns(r+m*c*g+u*Fs(g*8+p),i-c*g,s+u*Is(g*9+p));if((n%3==0||n===d)&&(W(e,a,f.x,f.y,f.z,_.x,_.y,_.z,.0045*(1.18-g*.81),4),f=_),t()<.08)continue;let v=p+n*2.32,y=l*(1.25-g*.63);o(_,y,v,h+.28*t()),t()<.43&&o(_,y*.86,v+2.7,h+.33*t())}}function c(e,t,r,i,a,o){for(let c=0;c<o;c++)s(e+n(-.12,.12),t+n(-.04,.06),r+n(-i,i),a*n(.22,1.14),n(.088,.18))}function u(e,i,a,o,s=!1){let c=t(),l=s?10:13,u=new Ns(e,i,a);for(let e=0;e<l;e++){let i=e*2.399+a,d=o*n(.77,1.45);r(u,s?2:1,i,d,d*(s?.47:.34),.59+.94*e/l,n(.18,.38),c+t()*.19,n(-.65,.65))}}function d(e,i,a,o){let s=t()*Ps,c=t(),l=t()<.042;for(let t=0;t<3;t++){let u=new Ns(e+n(-.06,.06),i-.034,a+n(-.06,.06));r(u,3,s+t*2.08,o*n(.7,1.31),Math.min(.56,o)*n(.74,1.24),n(.94,1.54),.02,c+t*.04,0,l)}}for(let r of[-1,1]){for(let e=0;e<41;e++){let e=n(-48,48);c(r*n(4.045,4.1),4.066,e,.79,n(.6,2.96),Math.floor(n(3,9)))}for(let e=0;e<22;e++)c(r*1.32,3.35,n(-48,48),.54,n(.48,1.18),4);for(let i of e.children.filter(e=>e instanceof h&&e.position.x===3.9*r))i.traverseVisible(e=>{if(!(e instanceof j)||e.position.y!==1.246||t()<.2)return;let i=e.getWorldPosition(new Ns);if(!(i.y<.6)){c(i.x-.09*r,i.y,i.z,.24,n(.45,1.18),5);for(let e=0;e<5;e++)u(i.x,i.y-.03,i.z+n(-.22,.22),n(.12,.38))}});await Xr();for(let e=0;e<1620;e++){let t=n(-54,54),i=r*n(3.51,4.21),a=Ds(i,t);if(a>.23)continue;let o=t>-2&&t<13,s=Math.max(.084,.3+.21*Fs(t*1.37)+.17*Fs(t*3.6)+.1*Fs(t*5.8))*(o?.39:a>-.1?.52:.84);d(i,0,t,s*n(.55,1.4)),e%4==0&&u(i,0,t,s*n(.6,1.45),e%12==0)}for(let e=0;e<1300;e++){let t=n(-77,77),i=r*n(7.57,8.31),a=n(.13,.85)+Math.max(0,Fs(t*.91))*.48;d(i,ds-.1,t,a+.12),e%6==0&&u(i,ds-.082,t,Math.min(.91,a*.94))}await Xr();for(let e=0;e<390;e++){let e=n(-15.4,-8.55),t=n(-53,53),r=.45+.29*Fs(t*1.14+Is(e*1.89))+.21*Is(e*2.62-t*.42);d(e,0,t,n(.12,1.2)*r)}for(let e=0;e<170;e++){let i=n(-52,52),a=r*(t()<.5?n(.22,.94):n(2.64,3.63));if(Ds(a,i)>.06||Math.abs(a)<1.1&&i>-20&&i<-11.7)continue;let o=n(.08,.65);for(let e=0;e<7;e++)d(a+n(-.2,.2),0,i+n(-.56,.56),o*n(.31,1.13));e%2==0&&u(a,0,i,o*n(.51,1.22),e%4==0)}for(let e=0;e<66;e++){let e=r*n(1.01,2.8),t=n(-52.7,52.7);if(!(Ds(e,t)>0))for(let r=0;r<6;r++)d(e+.07*r,0,t+n(-.031,.031),n(.06,.21))}}await Xr();for(let e of[-7.25,-12.25,-17.25,-27.25,-32.25,-38,-43]){c(-4.53,2.4,e,1.43,2.26,16);for(let t=0;t<17;t++)u(n(-5.9,-4.63),2.41,e+n(-1.52,1.52),n(.23,.73))}for(let e of[-4.98,-6.96])for(let t=0;t<12;t++)s(e+n(-.37,.37),2.36,-2.22,n(.46,2.35));for(let e=0;e<40;e++)u(n(-7.28,-4.71),2.42,n(-3.66,-2.49),n(.23,.62),e%3==0);for(let e=0;e<5400;e++){let t=n(-4.2,4.2),r=n(-53.9,53.9),i=Ds(t,r);if(i>.028||i<-.39||Math.abs(t)<1&&r<-11.8&&r>-19.7)continue;let a=n(.088,.226)*(.84+.33*Fs(r*4.52));d(t,0,r,a),e%5==0&&u(t,0,r,a*1.12,e%4==0)}await Xr();for(let r=-48;r<=48;r+=8)if(r!==-16)for(let i=0;i<6;i++){let s=t()*Ps,c=new Ns(0,0,r);for(let l=0;l<50;l++){let u=l/50,d=s+u*5.2+.3*Fs(10*u+i),f=.242+.074*Fs(u*17+i)**2,p=new Ns(f*Is(d),u*3.55,r+f*Fs(d));W(e,a,c.x,c.y,c.z,p.x,p.y,p.z,.012*(1.7-u),5),t()<.87&&o(p,n(.07,.186),d+n(-1.25,1.25),i*.2+.35*t()),c=p}let l=s,f=n(.48,1.92);c.set(.21*Is(l),.082,r+.21*Fs(l));for(let i=1;i<=15;i++){let o=i/15,s=l+.12*Fs(i*.85),u=new Ns((.21+f*o)*Is(s),.012+.06*(1-o)**4,r+(.21+f*o)*Fs(s));W(e,a,c.x,c.y,c.z,u.x,u.y,u.z,.036*(1-o)+.005,6),t()<.58&&d(u.x,0,u.z,n(.12,.32)),c=u}u(n(-.36,.36),0,r+n(-.52,.52),n(.32,.91),i%2==0)}c(.48,1.86,4.33,1.44,1.86,12),c(-.49,1.85,-28.45,.69,1.7,8),c(.05,3.09,6.53,.26,1.1,6);for(let e of[-19.8,-12.18,-11.96])for(let t=0;t<19;t++)s(n(-1.05,1.05),1.06,e,n(.9,2.64));for(let e=0;e<70;e++)d(n(-.9,.9),ds-.08,n(-19.4,-13),n(.21,.77));for(let e=0;e<92;e++){let r=n(-14.97,-8.83),i=n(-51,51),a=n(.29,1.14);for(let e=0;e<21;e++){let o=e/21,s=t()*Ps;d(r+Is(s)*o*.58,0,i+Fs(s)*o*1.85,(1-o*.73)*a*n(.42,1.12))}u(r,0,i,a,e%2==0)}await Xr(),i(),await Xr(),us(e)}async function zs(){let e=new h,t=pr(e);return await Xr(),Er(e),fr(e),await Xr(),sa(e),await Xr(),await Aa(e),await di(e,t),e}async function Bs(e){cs(e),Po(e),await Xr(),as(e),await Xr(),io(e),await Xr(),await Rs(e),await Xr();let t=new Map;return e.traverse(e=>{if(!(e instanceof j)||!(e.material instanceof l))return;let n=e.material;if(!t.has(n)){let e=n.clone();e.userData.organic||(n.emissiveIntensity>1.8&&n.emissiveMap&&e.color.multiplyScalar(.038),n.emissiveIntensity>1&&!n.map&&e.color.setHex(9341817),e.emissiveIntensity=0,e.emissiveMap=null),t.set(n,e)}e.material=t.get(n)}),Va(e)}var Vs=new URLSearchParams(location.search),Hs=Vs.get(`mobile`)===`1`||typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent),Us=Vs.get(`nobc`)===`1`,Ws=Vs.get(`gpuTest`),Gs=Ws===`low`||Ws===`normal`?Ws:null,Ks=Hs||Gs===`low`?4096:8192;function qs(e){let t=e.format,n=t.startsWith(`bc`),r=n?4:1,i=n?/^bc[14]/.test(t)?8:16:/^rgba32/.test(t)?16:/^(rgba16|rg32|depth32float-stencil8)/.test(t)?8:/^(rg8|r16|depth16)/.test(t)?2:/^(r8|stencil8)/.test(t)?1:4,a=0;for(let t=0;t<e.mipLevelCount;t++){let n=e=>Math.ceil(Math.max(1,e>>t)/r),o=e.dimension===`3d`?Math.max(1,e.depthOrArrayLayers>>t):e.depthOrArrayLayers;a+=n(e.width)*n(e.height)*o*e.sampleCount*i}return a}function Js(e){let t=document.createElement(`details`);t.id=`gpuCheck`,t.open=!0,t.innerHTML=`<summary>ทดสอบ GPU · <span></span></summary><div></div><button type="button">คัดลอกผล</button>`,document.body.append(t);let n=t.querySelector(`span`),r=t.querySelector(`div`),i=t.querySelector(`button`),a=`mo-chit-gpu-check-`+e,o=``;try{o=sessionStorage.getItem(a)??``}catch{}let s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=``,h=``,g=`กำลังเปิด WebGPU`,_=``,v=``,y=e=>(e/1048576).toFixed(1);function b(){let i=m||g,b=[_?`เงา `+_+` × 2 ฉาก`:``,`ขนาดที่ขอโดยประมาณ · MiB`,y(s)+` ตอนนี้  /  `+y(c)+` สูงสุด`,`Shader ตรวจแล้ว `+u+` / `+l,`ผิดพลาด `+d+`  ·  เตือน `+f+(p?`  ·  อ่านไม่ได้ `+p:``)].filter(Boolean).join(`
`);n.textContent=i,r.textContent=b,t.classList.toggle(`issue`,!!(m||d));let x=[`Mo Chit`,e,i,_,y(s)+` MiB`,y(c)+` MiB peak`,u+`/`+l+` shaders`,d+` errors`,f+` warnings`,p+` unread`,h].filter(Boolean).join(` | `);v=x+(o?`
ก่อนหน้า `+o:``);try{sessionStorage.getItem(a)!==x&&sessionStorage.setItem(a,x)}catch{}}i.onclick=async()=>{try{await navigator.clipboard.writeText(v),i.textContent=`คัดลอกแล้ว`}catch{window.prompt(`คัดลอกผลตรวจด้วย Ctrl+C`,v)}window.setTimeout(()=>{i.textContent=`คัดลอกผล`},1600)};function x(e){d++,h||=e.slice(0,180),b()}function S(e,t){s+=t,c=Math.max(c,s);let n=e.destroy.bind(e);e.destroy=()=>{s-=t,t=0,n()}}let C=!1;return b(),window.setInterval(()=>{C&&(C=!1,b())},500),{watch(e,t){_=t+`×`+t/2;let n=e.createTexture.bind(e),r=e.createBuffer.bind(e),i=e.createShaderModule.bind(e);e.createTexture=e=>{let t=n(e);return S(t,qs(t)),C=!0,t},e.createBuffer=e=>{let t=r(e);return S(t,t.size),C=!0,t},e.createShaderModule=e=>{let t=i(e);return l++,C=!0,t.getCompilationInfo().then(e=>{u++,C=!0;for(let t of e.messages)t.type===`error`&&x(t.message),t.type===`warning`&&f++},()=>{p++,C=!0}),t},e.addEventListener(`uncapturederror`,e=>x(e.error.message))},progress(e){g=e===100?`พร้อมใช้งาน`:`โหลด `+e+`%`,b()},fail(e){m=e,t.open=!0,b()}}}var Ys=new o,Xs=new ye,Zs=new ye;function Qs(e){let t=e.geometry,n=e.material,r=t.index,i=t.attributes.position.array,a=r.count/3,o=r.array,s=new Uint32Array(1280),c=new Uint16Array(a);for(let e=0;e<a;e++){let t=o[e*3]*3,r=o[e*3+1]*3,l=o[e*3+2]*3,u=(i[t]+i[r]+i[l])/3,d=Math.min(i[t+2],i[r+2],i[l+2]),f=Math.max(i[t+2],i[r+2],i[l+2]),p=Math.max(0,Math.min(127,64-Math.floor((d+f)/8))),m=Math.max(i[t+1],i[r+1],i[l+1])<ds-.02,h=0;a>=5e4&&(h=u<-8.4?1:u<-4.25?2:u<0?3:u<4.25?4:u<8.4?5:6,m&&n.userData.finish===`paint`&&(h=u<0?7:8),f-d>9&&(h=9)),c[e]=h*128+p,s[c[e]]+=3}let l=o instanceof Uint16Array?new Uint16Array(o.length):new Uint32Array(o.length),u=new Uint32Array(s.length+1);for(let e=0;e<s.length;e++)u[e+1]=u[e]+s[e];let d=u.slice();for(let e=0;e<a;e++){let t=c[e],n=d[t];l[n]=o[3*e],l[n+1]=o[3*e+1],l[n+2]=o[3*e+2],d[t]+=3}let f=new De(l,1),p=[],m=new M;for(let r=0;r<10;r++){let a=r*128;if(u[a]===u[a+128])continue;let o=new ke;o.attributes=t.attributes,o.setIndex(f);let c=[],d=new be;for(let e=a;e<a+128;e++){if(!s[e])continue;let t=new be,r=u[e],a=u[e+1];for(let e=r;e<a;e++)t.expandByPoint(m.fromArray(i,3*l[e]));n.userData.organic&&t.expandByScalar(.07),d.union(t),c.push({box:t,start:r,end:a})}o.boundingBox=d,o.boundingSphere=d.getBoundingSphere(new ee),o.setDrawRange(u[a],u[a+128]-u[a]);let h=new j(o,n);h.castShadow=e.castShadow,h.receiveShadow=e.receiveShadow,h.matrixAutoUpdate=!1,p.push({mesh:h,box:d,spans:c})}return p}function $s(e){return e.max.y>=ms.value&&Ys.intersectsBox(e)}async function ec(e){let t=[],n=[],r=[10,6,4].map(e=>{let t=new Ie(.0105,.013,.0055,e);return t.setDrawRange(0,t.groups[2].start),t});for(let r of[...e.children]){if(!(r instanceof j))continue;if(r instanceof re){r.userData.studs&&(r.computeBoundingBox(),n.push(r));continue}let i=r.geometry;if(i.index&&i.index.count>24e3&&!r.material.transparent){e.remove(r);for(let n of Qs(r))e.add(n.mesh),t.push(n);i.index.count>18e4&&await Xr()}else{i.computeBoundingBox();let e=i.boundingBox.clone();r.material.userData.organic&&e.expandByScalar(.07),t.push({mesh:r,box:e,spans:[]})}}e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1,e.traverse(e=>{e instanceof j&&(e.matrixWorldAutoUpdate=!1)});for(let{mesh:e,box:n}of t){let t=e.material;e.frustumCulled=!1,e.static=!0,t.transparent||(n.min.x>8.3||n.max.x<-8.3?e.renderOrder=3:t.userData.finish===`floor`||t.userData.finish===`edge`?e.renderOrder=-3:t.userData.finish===`paint`?e.renderOrder=n.max.y<-.5?1:-2:t.userData.organic&&(e.renderOrder=2))}return(e,i)=>{if(Xs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i?.scissorTest){let{x:e,y:t,z:n,w:r}=i.scissor,{width:a,height:o}=i;Zs.set(a/n,0,0,(a-2*e-n)/n,0,o/r,0,(2*t+r-o)/r,0,0,1,0,0,0,0,1),Xs.premultiply(Zs)}Ys.setFromProjectionMatrix(Xs,me,e.reversedDepth);let a=e.projectionMatrix.elements[5]*Math.max(1,(i?.height??1080)/1080),o=ms.value<-500;for(let t of n){let n=t.boundingBox;if(t.visible=o&&$s(n),!t.visible)continue;let i=a/n.distanceToPoint(e.position);t.geometry=r[i>.23?0:i>.077?1:2]}for(let{mesh:e,box:n,spans:r}of t){if(e.visible=$s(n),!e.visible||!r.length)continue;let t=0,i=r.length-1;for(;t<=i&&!$s(r[t].box);)t++;if(t>i)e.visible=!1;else{for(;i>t&&!$s(r[i].box);)i--;e.geometry.setDrawRange(r[t].start,r[i].end-r[t].start)}}}}async function tc(){let e=wn(51512),t=new Float32Array(147456),n=new Float32Array(147456),r=new Float32Array(147456),i=new Uint8Array(589824),a=(e,t)=>(e+384)%384+(t+384)%384*384;for(let r=0;r<26;r++){r%4==0&&await Xr();let i=e()*6.283,a=2+e()**1.55*21,o=Math.round(Math.cos(i)*a),s=Math.round(Math.sin(i)*a),c=e()*6.283,l=.33/(1+a*.025);for(let e=0;e<384;e++)for(let r=0;r<384;r++){let i=l*Math.sin((o*r+s*e)*2*Math.PI/384+c);t[e*384+r]+=i*o/a,n[e*384+r]+=i*s/a}}for(let e=0;e<384;e++)for(let o=0;o<384;o++){let s=e*384+o,c=o-t[s]*6.4,l=e-n[s]*6.4,u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d;r[a(u,d)]+=(1-f)*(1-p),r[a(u+1,d)]+=f*(1-p),r[a(u,d+1)]+=(1-f)*p,r[a(u+1,d+1)]+=f*p,i[s*4]=he.clamp(128+t[s]*66,0,255),i[s*4+1]=he.clamp(128+n[s]*66,0,255),i[s*4+3]=255}for(let e=0;e<384;e++)for(let t=0;t<384;t++){let n=e*384+t,o=r[n]*4+r[a(t-1,e)]+r[a(t+1,e)]+r[a(t,e+1)]+r[a(t,e-1)];i[n*4+2]=Math.min(255,o*5.6)}let o=new O(i,384,384);return o.wrapS=o.wrapT=w,o.minFilter=Ae,o.magFilter=le,o.generateMipmaps=!0,o.needsUpdate=!0,o}function nc(e){return Je(Je(ze(e,z(.06711056,.00583715))).mul(52.9829189))}function rc(e,t,n){let r=bt(t,`vec3`),i=N(0);function a(e,t,n){let r=vt(e),i=r.sub(t.mul(n)),a=zt(V(i).mul(-11)).add(zt(V(i.add(.19)).mul(-6)).mul(.44)),o=jt(i.mul(59)).mul(a).mul(L(0,.09,t)).mul(L(.17,1.68,t).oneMinus());return e.mul(o).div(R(r,.014))}function o(t,o){let s=Yt(o,N(1),N(.33)),c=z(.028,-.052).mul(n),l=I(e,t.mul(z(.33,.51)).add(c)).level(i).rg.sub(.5),u=I(e,t.yx.mul(z(.61,.38)).sub(c.mul(.77))).level(i).gr.sub(.5),d=I(e,t.mul(z(1.64,2.1)).add(c.mul(1.62))).level(i).rg.sub(.5),f=l.mul(.047).add(u.mul(.031)).add(d.mul(.015)).mul(s).toVar(),p=nt(t.mul(.48)),m=nc(p),h=Kt(n.add(m.mul(24)),4.8),g=p.add(.3).add(z(m,nc(p.add(16))).mul(.4)).div(.48);return f.addAssign(a(t.sub(g),h,.47).mul(.023)),sn(o.not(),()=>{st(6,({i:e})=>{let i=r.element(e),o=n.sub(i.z);sn(o.lessThan(1.68),()=>{f.addAssign(a(t.sub(i.xy),o,.9).mul(.13))})})}),f}function s(t){let r=z(.019,-.031).mul(n),a=t.mul(.446),o=I(e,a.add(r)).level(i).b,s=I(e,a.yx.mul(1.38).sub(r.mul(.81))).level(i).b;return o.mul(s).mul(1.8).add(o.add(s).mul(.54))}return{waterSlope:o,caustic:s}}async function ic(){let e=1024,t=wn(101027),n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);function i(e,n,a,o,s){for(let c=0;c<o;c++){a+=(t()-.5)*1.18;let l=e+Math.cos(a)*(3+15*t()),u=n+Math.sin(a)*(3+15*t());r.lineWidth=s*(1-c/o)+.36,r.beginPath(),r.moveTo(e,n),r.lineTo(l,u),r.stroke(),s>1.12&&t()<.17&&i(l,u,a+(t()<.5?-1:1),12+t()*8,s*.52),e=l,n=u}}for(let n=0;n<22;n++)i(e*t(),e*t(),t()*6.28,17+33*t(),.97+3*t());let a=r.getImageData(0,0,e,e).data,o=new Uint8Array(a.length),s=he.lerp,c=new Float32Array(e*e);for(let n=0;n<8;n++){n%2==0&&await Xr();let r=4<<n,i=e/r,a=Float32Array.from({length:r*r},()=>t()-.5),o=158*.694**n;for(let t=0;t<e;t++){let n=Math.floor(t/i),l=(n+1)%r,u=he.smoothstep(t/i-n,0,1);for(let d=0;d<e;d++){let f=Math.floor(d/i),p=(f+1)%r,m=he.smoothstep(d/i-f,0,1);c[t*e+d]+=o*s(s(a[n*r+f],a[n*r+p],m),s(a[l*r+f],a[l*r+p],m),u)}}}for(let e=0;e<c.length;e++)o[4*e]=he.clamp(128+c[e],0,255),o[4*e+1]=a[4*e+3],o[4*e+2]=t()*255,o[4*e+3]=255;let l=new O(o,e,e);return l.minFilter=Ae,l.magFilter=le,l.wrapS=l.wrapT=w,l.generateMipmaps=!0,l.needsUpdate=!0,l}var ac=B(0).setGroup(Ke);async function oc(e){let[t,n,r]=await Promise.all([ic(),Os(),tc(),e]);return{erosion:t,bank:n,waves:r,breeze:ac,oxide:Dn(`rusty_metal_04`),moss:Dn(`concrete_moss`),litter:Dn(`forest_floor`)}}function sc(e,t,n,r,i,a,o,s){let c=V(Nt).toVar(),l=Yt(c.x.greaterThan(.7),z(e.z,e.y.negate()),z(e.x,e.y.negate())),u=Yt(c.y.greaterThan(.68),e.xz,l).toVar(),d=I(i.erosion,u.mul(.143)).r.toVar(),f=I(i.erosion,u.mul(.851)).rgb.toVar(),p=I(i.erosion,u.mul(z(2.64,.149))).r.toVar(),m=I(a,u.mul(.7)).r.toVar(),h=I(i.moss,u.mul(.39)).rgb.mul(P(1.08,1.77,.94)),g=P(.098,.233,.019).mul(N(.26).add(f.r.mul(.85)).add(m.mul(2.24))),_=F(h,g,.43).toVar(),v=d.mul(.58).add(f.r.mul(.35)).add(p.mul(.26)).add(f.b.mul(.076)).add(.052).add(m.mul(.63)).toVar(),y=I(i.erosion,u.mul(.151)).g.toVar(),b=t.toVar(),x=L(.08,.52,r).toVar(),S=L(.77,1.08,v.add(x.mul(.078))).toVar();if(o){let a=V(e.x),o=L(.21,1.23,Ft(a,V(a.sub(3.86)))).oneMinus(),s=ks(i.bank,u).toVar(),c=L(.015,.35,V(s)).oneMinus(),l=d.mul(.57).add(f.r.mul(.46)).add(m.mul(.69)).add(o.mul(.29)).add(c.mul(.31)),p=L(.623,.851,l),h=I(i.litter,u.mul(.364)).rgb,g=F(_,h,L(.7,.95,d).mul(.47)),v=L(-.022,.091,s),x=F(b.mul(1.27).mul(N(.57).add(f.r)),g,p.mul(N(1).sub(v.mul(.81)))).mul(N(1).sub(y.mul(.81))).toVar(),C=m.mul(.002).add(f.r.mul(.0014)).add(S.mul(85e-5)).sub(y.mul(.002)).add(p.mul(.006)).add(ze(x,P(.3,.62,.08)).mul(.006)).sub(y.mul(.009)).mul(N(1).sub(v.mul(.7)));return r.mulAssign(N(.24).mul(S.oneMinus())),n.assign(.9),t.assign(x),C}let C=V(e.y),w=Ct(.68,c.y),T=L(.05,.89,C).oneMinus(),E=I(i.oxide,u.mul(z(.445,.42))).rgb.toVar(),D=L(.47,.99,v),O=F(b,P(ze(b,P(.26,.6,.14))),.43),k=nn(R(O,P(.001)),P(.84)).mul(P(.89,.93,.887)).toVar(),ee=Qt(N(.07).add(x.mul(.84)).add(Ct(2.8,e.y).mul(.26)),0,.89).toVar();s&&(S.mulAssign(.47),ee.assign(.3),k.mulAssign(1.14));let te=F(P(.115,.124,.103).mul(m.mul(4).add(.5)),E,ee),ne=F(k,te,S.mul(.94)).mul(Qt(N(.89).add(m.mul(.22)).add(f.r.mul(.26)).sub(D.mul(.35)).sub(y.mul(.25)),.14,1.05)),A=L(.92,1.21,v.add(T.mul(.348)).add(w.mul(.141))),re=F(ne,_,A.mul(.94)).toVar(),ie=V(e.x),ae=Ft(ie.sub(4.25),N(8.35).sub(ie)),oe=L(.002,.03,ae);sn(oe.greaterThan(0).and(e.y.lessThan(-1.07)),()=>{let t=V(ie.sub(5.99)),n=V(t.sub(.5675)).lessThan(.083).and(e.y.greaterThan(-1.27)),r=P(0).toVar();sn(n,()=>{let e=F(P(.17,.062,.019),P(.51,.24,.078),f.r.mul(.66).add(f.b.mul(.24)));r.assign(F(e,E,.48).mul(N(.74).add(m).add(d.mul(.24))))}).Else(()=>{let n=L(.54,.87,f.r.mul(.66).add(d.mul(.41)).add(m.mul(.22))),i=Ct(V(Je(e.z.div(.625)).sub(.5)),.199).mul(Ct(t,1.045)),a=b.mul(P(1.47,1.34,1.14)),o=F(b.mul(P(1.37,1.01,.76)),E,.18).mul(N(.58).add(p.mul(.66)).add(f.b.mul(.16)));r.assign(F(F(a,o,i),_.mul(P(.84,1.17,.71)),n.mul(.72)))}),re.assign(F(re,r,oe))});let se=m.mul(.002).add(f.r.mul(.0014)).add(S.mul(85e-5)).sub(y.mul(.002));return r.mulAssign(N(.24).mul(S.oneMinus())),n.assign(Qt(N(.66).add(f.r.mul(.27)).sub(x.mul(.14)),.47,1)),t.assign(re),se}function cc(e,t){let n=ln(on),r=St(on),i=_t(r,e),a=_t(e,n),o=ze(n,i),s=Tt(o).mul(i.mul(ln(t)).add(a.mul(St(t))));return At(e.sub(s.div(R(V(o),1e-6))))}function lc(){let e=Je(an().y.mul(2)),t=Xt(xt.x.mul(2.48).add(xt.z.mul(1.76)).add(ac.mul(2.3))),n=Xt(xt.z.mul(4.61).sub(ac.mul(4.1)));return xt.add(P(e.mul(t.mul(.014).add(n.mul(.008))),e.mul(t.mul(.006)),e.mul(.012).mul(jt(xt.x.add(xt.z).add(ac.mul(2))))))}var uc={controls:{reflectionTitle:`เงาสะท้อนบนผิวน้ำ`,planar:`ระนาบ`},touch:{jump:`กระโดด`,sit:`นั่งหรือยืน`,crouch:`ย่อตัว`,mute:`ปิดเสียง`,restart:`เริ่มใหม่`,perf:`สถิติ`},canvas:`สถานีหมอชิต คลิกเพื่อเริ่ม ใช้เมาส์มองรอบตัว กด WASD เพื่อเดิน เมื่อประตูเปิดให้เดินเข้ารถไฟทางซ้ายเพื่อไปศูนย์ข้อมูล`,nowTitle:`สถานีหมอชิต เวลา 17:24 น. · กรุงเทพมหานคร`,futureTitle:`สถานีหมอชิต ฤดูร้อน ปี 2126 · กรุงเทพมหานคร`,now:`ปัจจุบัน`,future:`อีก 100 ปีข้างหน้า`,station:`หมอชิต`,forward:`ข้ามไปปี 2126`,back:`กลับปี 2026`,webgpu:`เปิด WebGPU ไม่ได้ โปรดใช้เบราว์เซอร์ที่รองรับและเปิดการเร่งกราฟิก หรือเลือกไปศูนย์ข้อมูลทันที`,hdr:`ฉากนี้ต้องใช้การ์ดจอที่รองรับภาพแบบ HDR`,lost:`การเชื่อมต่อกับการ์ดจอขาดหาย กรุณาโหลดหน้าใหม่`,compression:`การ์ดจอต้องรองรับการบีบอัดพื้นผิว`,load:`โหลดสถานีไม่สำเร็จ กรุณาโหลดหน้าใหม่ หรือเลือกไปศูนย์ข้อมูลทันที`},dc=class extends Error{reason;detail;constructor(e,t=``,n){super(e+` `+t,{cause:n}),this.reason=e,this.detail=t}};function fc(e){Hs&&document.body.classList.add(`mobile`);let t=document.getElementById(`reflections`),n=document.getElementById(`ssr`),r=document.getElementById(`planar`),i=document.getElementById(`dull`),a=document.getElementById(`waterState`),o=document.getElementById(`year`),s=document.getElementById(`era`),c=document.getElementById(`destination`),l=document.getElementById(`mobileCross`),u=document.getElementById(`mobileReflections`),d=document.getElementById(`touchUI`),f=document.getElementById(`btnCrouch`),p=document.getElementById(`btnMute`),m=document.getElementById(`btnRestart`),h=document.getElementById(`btnPerf`),g=document.querySelector(`#cross`),_=document.getElementById(`returnHint`),v=document.getElementById(`loading`);document.getElementById(`retryStation`).onclick=()=>location.reload();let y=v.querySelector(`.line`),b=uc,x=+!!e,S=e,C=0,w,T=0,E,D=`koenji.travelUsed`,O=!1;try{O=localStorage.getItem(D)===`1`}catch{}let k=`mochit.water`,ee=`mochit.keys`,te=e=>{try{return localStorage.getItem(e)}catch{return null}},ne=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},A=()=>gs.value?hs.value?`ssr`:`planar`:`off`;function re(e){gs.value=e===`off`?0:1,e!==`off`&&(hs.value=e===`ssr`),n.setAttribute(`aria-pressed`,String(e===`ssr`)),r.setAttribute(`aria-pressed`,String(e===`planar`)),i.setAttribute(`aria-pressed`,String(e===`off`)),a.textContent=e===`off`?`ปิด`:`เปิด`,a.parentElement.classList.toggle(`off`,e===`off`),u.textContent=`เงาน้ำ · `+(e===`off`?`ปิด`:e===`ssr`?`บนจอ`:uc.controls.planar),u.setAttribute(`aria-pressed`,String(e!==`off`)),ne(k,e)}u.onclick=()=>re({ssr:`planar`,planar:`off`,off:`ssr`}[A()]),n.onclick=()=>re(`ssr`),r.onclick=()=>re(`planar`),i.onclick=()=>re(`off`);let ie=te(k);re(ie===`off`||ie===`planar`?ie:`ssr`),document.body.classList.toggle(`keys`,te(ee)!==`0`);function ae(){t.hidden=x===0,a.parentElement.hidden=x===0,u.hidden=x===0,o.textContent=String(2026+Math.round(x*100)),s.textContent=x===1?b.future:x===0?b.now:b.station;let e=S?b.back:b.forward;c.textContent=e,l.textContent=e;let n=x>=.5?b.futureTitle:b.nowTitle;document.title!==n&&(document.title=n)}function oe(){for(let[e,t]of Object.entries(b.controls))document.getElementById(e).textContent=t;f.setAttribute(`aria-label`,b.touch.crouch);for(let e of[`jump`,`sit`])document.getElementById(`btn`+e[0].toUpperCase()+e.slice(1)).setAttribute(`aria-label`,b.touch[e]);p.setAttribute(`aria-label`,b.touch.mute),m.setAttribute(`aria-label`,b.touch.restart),h.setAttribute(`aria-label`,b.touch.perf),document.querySelector(`canvas`).setAttribute(`aria-label`,Hs?`สถานีหมอชิต ดันจอยเพื่อเดิน ลากนิ้วบนฉากเพื่อมองรอบตัว เมื่อประตูเปิดให้เดินเข้ารถไฟทางซ้าย`:b.canvas),ae(),w&&(document.getElementById(`status`).textContent=w===`load`?b.load:[b[w.reason],w.detail].filter(Boolean).join(` `))}return oe(),window.addEventListener(`languagechange`,oe),{ready(){g.disabled=!1,d.setAttribute(`aria-hidden`,String(!Hs)),document.body.classList.add(`ready`)},resetCrossing(){x=0,S=!1,C=0,ae()},acknowledgeTravel(){if(!O){O=!0,_.classList.remove(`show`);try{localStorage.setItem(D,`1`)}catch{}}},bindPerf(e){E=e,h.onclick=()=>{let t=e();h.setAttribute(`aria-pressed`,String(t))}},syncPerf(e){h.setAttribute(`aria-pressed`,String(e))},togglePerf(){let e=E?.();typeof e==`boolean`&&h.setAttribute(`aria-pressed`,String(e))},toggleKeys(){ne(ee,document.body.classList.toggle(`keys`)?`1`:`0`)},toggleReflections(){t.hidden||(re(gs.value?`off`:hs.value?`ssr`:`planar`),document.body.classList.contains(`help`)||(t.classList.add(`peek`),clearTimeout(T),T=window.setTimeout(()=>t.classList.remove(`peek`),1600)))},progress(e){y.style.setProperty(`--progress`,String(e/100)),y.setAttribute(`aria-valuenow`,String(Math.round(e)))},display(e,t,n){(x!==t||S!==n)&&(_.classList.toggle(`show`,t===1&&n&&!O),C=e+2.15,x=t,S=n,ae()),document.body.classList.toggle(`travel`,e<C)},fail(e){w instanceof dc&&w.reason===`lost`||(w=e instanceof dc?e:`load`,v.classList.add(`failed`),oe())}}}var pc=new M(.55,.245,-.8).normalize(),mc=new fe(15.8,9.18,4.77),hc=new M(.729,1,.534).normalize(),gc=new fe(9.6,9.26,8.12),_c=new M(32,12,224),vc=new M(-7.75,-.75,-55.75),yc=.5,bc=14.85,xc=B(-180).setGroup(Ke),Sc=B(0).setGroup(Ke);function Cc(e,t,n,r){let i=Jt(Qt(n.y,-1,1)),a=Ye(n.z,n.x).sub(Math.atan2(t.z,t.x)),o=N(0);if(r){let t=z(a.mul(.15915494).add(.595),i.mul(.31830989).add(.5));return I(e,t).level(o).rgb}let s=Math.asin(t.y),c=N(s-.0399).mul(L(s,1.55,i).oneMinus()),l=z(a.mul(.15915494).add(.60034),i.sub(c).mul(.31830989).add(.5));return I(e,l).level(o).rgb}var wc=62.5,Tc=5,Ec=14.85,Dc=138.5/Ec-Tc/2,Oc=11.826599326599327;function kc(e){let t=Math.max(0,Oc-e),n=Math.max(0,Math.min(1,(e-Oc-.55)/1.35));return{front:e<Dc?e*Ec-76:wc-Ec*t**2/10,speed:Ec*Math.min(1,t/Tc),open:n*n*(3-2*n)}}function Ac(e,t,n,r){if(!r||e>=-3.433)return t;let i=5*Math.round(n/5);if(Math.abs(i)>50||Math.abs(n-i)>.64)return t;let a=Math.max(.43,.64-(Math.abs(e)-3.433)*.25);return i+Math.max(-a,Math.min(a,t-i))}function jc(e,t,n){let r=Math.abs(t-5*Math.round(t/5))<=.641&&Math.abs(t)<50.65;return Math.max(n&&r?-5.3:-3.433,Math.min(e,3.433))}var Mc={ready:!1,transferring:!1},Nc=1.5,Pc=3.15,Fc=7.8;function Ic(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Lc(e){let t=Math.max(0,e-Pc),n=1.05*t*t;return{open:1-Ic((e-Nc)/1.3),speed:2.1*t,distance:n,front:wc+n,step:Ic(e/1.05),turn:Ic(e/1.45),fade:Ic((e-6)/1.7999999999999998),done:e>=Fc}}function Rc(e){return Math.abs(e)>=51.5}var{smoothstep:zc}=he,Bc=2.05,Vc=12.25,Hc=14.65,Q={running:!1,triggered:!1,railSeconds:0,seconds:-1,impactZ:0,future:!1,manual:!1,age:B(0),travel(){this.future=!this.future,this.triggered=!0,this.manual=!0},field:B(new Ne(-1,0,0,0)).setGroup(Ke),velocity:B(bc),restart(){this.future=!1,this.manual=!1,this.age.value=0,this.railSeconds=0,this.triggered=!1,this.seconds=-1,this.running=!0},advance(e,t){!this.future&&!this.age.value&&this.seconds<0&&Math.abs(t)<46&&(this.triggered=!1),!this.triggered&&this.running&&!Mc.transferring&&Rc(t)?(this.manual=!1,this.seconds=0,this.impactZ=t,this.triggered=!0):this.seconds>=0&&(!this.manual&&this.seconds<12.15&&this.seconds+e>=12.15&&(this.future=!0),this.seconds+=e,this.seconds>14.65&&(this.seconds=-1)),this.age.value=he.clamp(this.age.value+(this.future?1:-1)*e/3.35,0,1),this.age.value===1&&(this.seconds=-1);let n=this.seconds,r=1-zc(n,.05,1.12)+zc(n,Vc,12.91);this.running&&(this.railSeconds+=e*r),this.velocity.value=this.running?bc*r:0;let i=zc(n,.47,1.3)*(1-zc(n,12.17,12.99)),a=zc(n,Bc,2.9499999999999997)*(1-zc(n,10.94,Vc)),o=Math.max(0,n-Bc-.89);this.field.value.set(n,i,a*(1+.12*Math.sin(o*4.6)*Math.exp(-o*1.57)),this.impactZ)}};function Uc(e,t){let n=e-t;return n>=0?Math.exp(-4.1*n)*Math.sin(22*n):0}function Wc(){let e=wn(4413),t=new Uint8Array(262144);for(let n=0;n<t.length;n++)t[n]=Math.floor(e()*256);let n=new O(t,256,256);return n.wrapS=n.wrapT=w,n.magFilter=le,n.minFilter=Oe,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Gc(e,t,n){let r=N(0),i=gt(([t])=>{let n=t.toVar(),r=N(0).toVar(),i=Vt(1.73,1.27,-1.27,1.73);return st(6,({i:t})=>{r.addAssign(I(e,n.div(256)).r.mul(Qe(N(t).mul(-.8)))),n.assign(z(i.mul(n)).add(z(4.7,3.2)))}),r.mul(.457)}),a=gt(([t])=>{let n=nt(t),i=I(e,Kt(n,256).add(.5).div(256)).level(r),a=Je(t).sub(.14).sub(i.xy.mul(.72)),o=nn(i.z,26).mul(zt(ze(a,a).mul(-116)));return F(P(.33,.66,1),P(1,.74,.57),i.w).mul(o).mul(2.6)}),o=gt(([t,n,i,a])=>{let o=L(1.42,1.84,t),s=zt(R(0,t.sub(2.18)).mul(-.43)).mul(L(7,11,t).oneMinus()),c=n.sub(i.mul(3.8).mul(nn(R(t,1.35),-1.29))),l=z(jt(c),Xt(c)),u=I(e,l.mul(t).mul(1.42).add(9).div(256)).level(r).r.sub(.5),d=Ot(R(1,t)).add(u.mul(.042)),f=z(d.mul(69),l.x.mul(4).add(l.y.mul(3))),p=I(e,f.div(256)).level(r).rgb,m=I(e,f.mul(3.3).add(z(0,i.mul(.38))).div(256)).level(r).rgb,h=p.r.mul(.5).add(m.g.mul(.3)).add(I(e,f.mul(8.7).div(256)).level(r).b.mul(.2)),g=N(.67).add(zt(V(t.sub(1.86)).mul(-2.6)).mul(2.4)),_=o.mul(s).mul(g).mul(a).mul(N(.27).add(h.mul(h).mul(3.7)));return F(P(1,.158,.024),P(1,.74,.4),L(.25,3.9,_)).mul(_)});return gt(([s,c])=>{let l=c.toVar(),u=n.y;return sn(u.greaterThan(0),()=>{let d=n.x,f=n.z,p=At(t.add(P(.041,.061,.03).mul(f))),m=At(_t(p,P(0,1,0))),h=_t(m,p),g=ze(s,p),_=z(ze(m,s),ze(h,s)),v=vt(_),y=f.mul(.136),b=L(0,.8,g).mul(y).mul(y).div(R(1e-4,v.mul(v))),x=At(s.sub(m.mul(_.x).add(h.mul(_.y)).mul(b))),S=z(Ye(x.z,x.x),Jt(Qt(x.y,-1,1))),C=i(S.mul(z(4,7)).add(z(d.mul(.024),0))).toVar(),w=i(S.mul(z(11,24)).add(C.mul(2))).toVar(),T=F(P(.044,.129,.176),P(.001,.004,.019),L(-.14,.56,s.y)).toVar();T.mulAssign(N(.62).add(C.mul(.92))),T.addAssign(P(.017,.116,.173).mul(L(.43,.76,C.mul(.56).add(w.mul(.44))))),T.addAssign(a(S.mul(114)).add(a(S.mul(232)).mul(.44)).mul(L(.07,.37,s.y))),T.mulAssign(N(.34).add(f.mul(.66)));let E=T.toVar();sn(g.greaterThan(0).and(f.greaterThan(.003)),()=>{let t=Vt(.985,.173,-.173,.985),n=z(t.mul(_)).div(R(y,1e-4)).toVar(),i=R(.001,vt(n)),a=V(i.sub(1)),s=N(.93).sub(Qt(n.x.mul(.51),-1,1).mul(.48)),c=N(.35).add(w.mul(.95)).add(C.mul(.45)),l=P(1,.292,.058);E.addAssign(l.mul(c).mul(zt(a.mul(-1.91)).mul(.35).add(zt(i.mul(-.6)).mul(.095)))),E.addAssign(P(1,.45,.138).mul(.128).mul(zt(V(n.y).mul(-4.6))).mul(zt(V(n.x).mul(-.21))));let u=n.mul(N(1).sub(N(1).div(i.mul(i)))).toVar();u.y.mulAssign(Yt(n.y.greaterThan(0),N(5.3),N(13)));let f=vt(u),p=Ye(V(u.y),u.x),m=s.mul(Yt(n.y.greaterThan(0),N(1.21),N(.42)));E.addAssign(o(f,p,d,m).mul(L(1,1.04,i))),E.mulAssign(L(.986,1.009,i));let h=I(e,n.mul(.054).add(z(d.mul(.024),d.mul(.006)))).level(r).r;E.addAssign(P(1,.56,.227).mul(N(.52).add(h)).mul(s).mul(zt(a.mul(-166)).mul(8.4).add(zt(a.mul(-24)).mul(.87))));let b=z(n.x,n.y.add(.015).mul(8.7)),x=vt(b),S=Ye(b.y,b.x),D=o(x,S,d,s.mul(1.97)).toVar(),O=L(-.036,.022,n.y).oneMinus();E.assign(F(E,E.mul(zt(D.r.mul(-.82))).add(D),O)),E.addAssign(l.mul(c).mul(.077).mul(zt(V(n.y.add(.18)).mul(-2))).mul(L(.8,1.5,i)));let k=d.sub(Bc);E.addAssign(l.mul(zt(V(v.sub(k.mul(.85))).mul(-54))).mul(zt(R(0,k).mul(-2))).mul(2.3)),E.assign(F(T,E,L(0,.59,g)))}),l.assign(F(c,E,u))}),l})}function Kc(e,t){let n=ft(e,t);return n.setupRenderTarget=(e,t)=>{let n=new u(e.mapSize.width,e.mapSize.height);n.name=`ShadowDepthTexture`,n.compareFunction=t.renderer.reversedDepthBuffer?518:515;let r=t.createRenderTarget(e.mapSize.width,e.mapSize.height,{count:0});return r.depthTexture=n,{shadowMap:r,depthTexture:n}},n}function qc(e,t){let n=t?hc:pc,r=B(n),i=B(t?new Ne(-1,0,0,0):Q.field.value),a=at(cn,`vSkyDir`),o=new et;o.side=1,o.depthWrite=!1,o.fog=!1,o.vertexNode=gt(()=>{let e=Mt(qt).mul(cn),t=yt.mul(Ue(e,1));return Ue(t.xy,0,t.w)})();let s=t?null:Gc(Wc(),r,i);o.fragmentNode=gt(()=>{let i=At(a),o=tt(i,r),c=R(Cc(e,n,i,t),P(0));if(t){let e=L(.46,.93,c.r.div(R(.001,c.b))),t=F(P(.097,.41,1.04),P(.012,.146,.69),L(.02,.75,i.y)).mul(N(.67).add(Ft(2,c.b).mul(1.34))),n=F(t,c.mul(P(1.83,2.02,2.26)),e).add(P(1,.94,.82).mul(N(.006).div(o.mul(o).add(.002)).add(L(.005,.008,o).oneMinus().mul(35))));return Ue(Ft(n,P(42)),1)}let l=P(.19,.4,.78),u=F(l,c.mul(P(.38,.46,.65)),.71),d=F(P(.89,.485,.232),P(.27,.51,.85),L(.015,.52,i.y)),f=F(d,u,L(.23,.57,i.y)),p=P(1,.465,.091).mul(N(.047).div(o.mul(o).add(.014)).add(L(.007,.009,o).oneMinus().mul(38))),m=P(1,.53,.19).mul(Ft(P(.53),c.mul(.049))).mul(zt(o.mul(-2.9))),h=f.add(p).add(m);return Ue(s(i,h),1)})();let c=new j(new A(1,48,24),o);return c.frustumCulled=!1,c.renderOrder=1e3,c}function Jc(){let e=new Zt(256,{type:k,minFilter:Ae,colorSpace:Te,depthBuffer:!1,generateMipmaps:!1});e.texture.isPMREMTexture=!0,e.texture.mipmapsAutoUpdate=!1;let t=[];for(let n=e.width;n>=8;n>>=1)t.push({width:n,height:n});return e.texture.mipmaps=t,e}async function Yc(e,t,n,r,i,a,o=!1){let s=new fe(.65,.556,.46),c=new fe(.037,.082,.106);o&&s.setRGB(.255,.529,.83);let l=e.fog=new D(s,.0076),u=!1;e.onBeforeRender=(e,n,i)=>{u&&r(i,t.getRenderTarget());let a=o?0:Q.field.value.y;l.color.lerpColors(s,c,a),l.density=o?.0079:.0076+.003*a};let d=new C(o?gc:mc,1);d.position.copy(o?hc:pc).multiplyScalar(128),d.castShadow=!0;let{shadow:f}=d,p=t.backend.device?.limits.maxTextureDimension2D??8192,m=Math.min(Ks,p);f.mapSize.set(m,m/2),Object.assign(f.camera,{left:-46,right:46,bottom:-22,top:24,near:2,far:223}),o&&Object.assign(f.camera,{left:-54,right:54,bottom:-38,top:38}),f.camera.updateProjectionMatrix(),f.normalBias=.008,f.bias=-13e-6,f.radius=1.58,f.autoUpdate=!1,f.needsUpdate=!0,f.shadowNode=Kc(d,f),t.shadowMap.enabled=!0,t.shadowMap.type=1,e.add(d,d.target,qc(n,o));let h=new Zt(384,{type:k}),g=new ge(.05,385,h);g.position.set(2,1.57,8.4);let _=Jc();t.initRenderTarget(_),e.environment=_.texture,e.environmentIntensity=0,t.setRenderTarget(h),a(0),await i.compileCubemapShader();let v=t.compileAsync(e,g.children[0]);return t.setRenderTarget(null),await Promise.all([v,Zr(t,e)]),a(1),g.update(t,e),u=!0,await Qr(t),a(2),i.fromCubemap(h.texture,_),e.environmentIntensity=.88,await Qr(t),h.dispose(),d}var Xc,Zc,Qc,$c={env:{emscripten_notify_memory_growth:function(e){Qc=new Uint8Array(Zc.exports.memory.buffer)}}},el=class{init(){return Xc||(Xc=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+tl).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,$c)).then(this._init):WebAssembly.instantiate(Buffer.from(tl,`base64`),$c).then(this._init),Xc)}_init(e){Zc=e.instance,$c.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Zc)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=Zc.exports.malloc(n);Qc.set(e,r),t||=Number(Zc.exports.ZSTD_findDecompressedSize(r,n));let i=Zc.exports.malloc(t),a=Zc.exports.ZSTD_decompress(i,t,r,n),o=Qc.slice(i,i+a);return Zc.exports.free(r),Zc.exports.free(i),o}},tl=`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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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`;function nl(){return{vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null}}var rl=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var il=[171,75,84,88,32,50,48,187,13,10,26,10];function al(e){return new TextDecoder().decode(e)}function ol(e){let t=new Uint8Array(e.buffer,e.byteOffset,il.length);if(t[0]!==il[0]||t[1]!==il[1]||t[2]!==il[2]||t[3]!==il[3]||t[4]!==il[4]||t[5]!==il[5]||t[6]!==il[6]||t[7]!==il[7]||t[8]!==il[8]||t[9]!==il[9]||t[10]!==il[10]||t[11]!==il[11])throw Error(`Missing KTX 2.0 identifier.`);let n=nl(),r=17*Uint32Array.BYTES_PER_ELEMENT,i=new rl(e,il.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=Math.max(n.levelCount,1)*3*8,f=new rl(e,il.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new rl(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};t.channelType&64?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new rl(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=al(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=al(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}let i=e%4?4-e%4:0;b._skip(i)}if(u<=0)return n;let x=new rl(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,ee=k+w,te=ee+T,ne=te+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+ee,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+te,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+ne,D)},n}var sl={COPY_DST:8,UNIFORM:64,STORAGE:128},cl={COPY_SRC:1,COPY_DST:2,TEXTURE_BINDING:4,STORAGE_BINDING:8},ll=`
struct Params { width: u32, height: u32, blocksX: u32, _pad: u32 };
@group(0) @binding(0) var<storage, read> blocks: array<vec4<u32>>;
@group(0) @binding(1) var outTex: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(2) var<uniform> p: Params;

fn decodeBC4Channel(w0: u32, w1: u32, idx: u32) -> f32 {
  let e0 = f32(w0 & 0xffu);
  let e1 = f32((w0 >> 8u) & 0xffu);
  let bitPos = 16u + idx * 3u;
  var code: u32;
  if (bitPos + 3u <= 32u) {
    code = (w0 >> bitPos) & 7u;
  } else if (bitPos >= 32u) {
    code = (w1 >> (bitPos - 32u)) & 7u;
  } else {
    let lo = w0 >> bitPos;
    let hi = w1 << (32u - bitPos);
    code = (lo | hi) & 7u;
  }
  var val = 0.0;
  if (code == 0u) {
    val = e0;
  } else if (code == 1u) {
    val = e1;
  } else if (e0 > e1) {
    let k = f32(code - 1u);
    val = ((7.0 - k) * e0 + k * e1) / 7.0;
  } else if (code < 6u) {
    let k = f32(code - 1u);
    val = ((5.0 - k) * e0 + k * e1) / 5.0;
  } else if (code == 6u) {
    val = 0.0;
  } else {
    val = 255.0;
  }
  return val / 255.0;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.width || gid.y >= p.height) { return; }
  let bx = gid.x >> 2u;
  let by = gid.y >> 2u;
  let b = blocks[by * p.blocksX + bx];
  let idx = ((gid.y & 3u) << 2u) | (gid.x & 3u);
  let r = decodeBC4Channel(b.x, b.y, idx);
  let g = decodeBC4Channel(b.z, b.w, idx);
  textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(r, g, 0.0, 1.0));
}
`,ul=`
struct Params { width: u32, height: u32, blocksX: u32, _pad: u32 };
@group(0) @binding(0) var<storage, read> blocks: array<vec4<u32>>;
@group(0) @binding(1) var outTex: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(2) var<uniform> p: Params;

// 2-subset partition table (64 entries, 16 bits each: 1 bit per texel)
const PART2 = array<u32, 64>(
  0xccccu, 0x8888u, 0xeeeeu, 0xecc8u, 0xc880u, 0xfeecu, 0xfec8u, 0xec80u,
  0xc800u, 0xffecu, 0xfe80u, 0xe800u, 0xffe8u, 0xff00u, 0xfff0u, 0xf000u,
  0xf710u, 0x008eu, 0x7100u, 0x08ceu, 0x008cu, 0x7310u, 0x3100u, 0x8cceu,
  0x088cu, 0x3110u, 0x6666u, 0x366cu, 0x17e8u, 0x0ff0u, 0x718eu, 0x399cu,
  0xaaaau, 0xf0f0u, 0x5a5au, 0x33ccu, 0x3c3cu, 0x55aau, 0x9696u, 0xa55au,
  0x73ceu, 0x13c8u, 0x324cu, 0x3bdcu, 0x6996u, 0xc33cu, 0x9966u, 0x0660u,
  0x0272u, 0x04e4u, 0x4e40u, 0x2720u, 0xc936u, 0x936cu, 0x39c6u, 0x639cu,
  0x9336u, 0x9cc6u, 0x817eu, 0xe718u, 0xccf0u, 0x0fccu, 0x7744u, 0xee22u
);

// 3-subset partition table (64 entries, 32 bits each: 2 bits per texel)
const PART3 = array<u32, 64>(
  0xaa685050u, 0x6a5a5040u, 0x5a5a4200u, 0x5450a0a8u, 0xa5a50000u, 0xa0a05050u, 0x5555a0a0u, 0x5a5a5050u,
  0xaa550000u, 0xaa555500u, 0xaaaa5500u, 0x90909090u, 0x94949494u, 0xa4a4a4a4u, 0xa9a59450u, 0x2a0a4250u,
  0xa5945040u, 0x0a425054u, 0xa5a5a500u, 0x55a0a0a0u, 0xa8a85454u, 0x6a6a4040u, 0xa4a45000u, 0x1a1a0500u,
  0x0050a4a4u, 0xaaa59090u, 0x14696914u, 0x69691400u, 0xa08585a0u, 0xaa821414u, 0x50a4a450u, 0x6a5a0200u,
  0xa9a58000u, 0x5090a0a8u, 0xa8a09050u, 0x24242424u, 0x00aa5500u, 0x24924924u, 0x24499224u, 0x50a50a50u,
  0x500aa550u, 0xaaaa4444u, 0x66660000u, 0xa5a0a5a0u, 0x50a050a0u, 0x69286928u, 0x44aaaa44u, 0x66666600u,
  0xaa444444u, 0x54a854a8u, 0x95809580u, 0x96969600u, 0xa85454a8u, 0x80959580u, 0xaa141414u, 0x96960000u,
  0xaaaa1414u, 0xa05050a0u, 0xa0a5a5a0u, 0x96000000u, 0x40804080u, 0xa9a8a9a8u, 0xaaaaaa44u, 0x2a4a5254u
);

const ANCHOR2 = array<u32, 64>(
  15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,
  15u, 2u, 8u, 2u, 2u, 8u, 8u,15u, 2u, 8u, 2u, 2u, 8u, 8u, 2u, 2u,
  15u,15u, 6u, 8u, 2u, 8u,15u,15u, 2u, 8u, 2u, 2u, 2u,15u,15u, 6u,
   6u, 2u, 6u, 8u,15u,15u, 2u, 2u,15u,15u,15u,15u,15u, 2u, 2u,15u
);

const ANCHOR3A = array<u32, 64>(
   3u, 3u,15u,15u, 8u, 3u,15u,15u, 8u, 8u, 6u, 6u, 6u, 5u, 3u, 3u,
   3u, 3u, 8u,15u, 3u, 3u, 6u,10u, 5u, 8u, 8u, 6u, 8u, 5u,15u,15u,
   8u,15u, 3u, 5u, 6u,10u, 8u,15u,15u, 3u,15u, 5u,15u,15u,15u,15u,
   3u,15u, 5u, 5u, 5u, 8u, 5u,10u, 5u,10u, 8u,13u,15u,12u, 3u, 3u
);

const ANCHOR3B = array<u32, 64>(
  15u, 8u, 8u, 3u,15u,15u, 3u, 8u,15u,15u,15u,15u,15u,15u,15u, 8u,
  15u, 8u,15u, 3u,15u, 8u,15u, 8u, 3u,15u, 6u,10u,15u,15u,10u, 8u,
  15u, 3u,15u,10u,10u, 8u, 9u,10u, 6u,15u, 8u,15u, 3u, 6u, 6u, 8u,
  15u, 3u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u, 3u,15u,15u, 8u
);

const W2 = array<u32, 4>(0u, 21u, 43u, 64u);
const W3 = array<u32, 8>(0u, 9u, 18u, 27u, 37u, 46u, 55u, 64u);
const W4 = array<u32, 16>(0u, 4u, 9u, 13u, 17u, 21u, 26u, 30u, 34u, 38u, 43u, 47u, 51u, 55u, 60u, 64u);

fn readBits(b: vec4<u32>, pos: u32, count: u32) -> u32 {
  if (count == 0u) { return 0u; }
  let wIdx = pos >> 5u;
  let bit = pos & 31u;
  let mask = (1u << count) - 1u;
  let lo = select(select(b.x, b.y, wIdx == 1u), select(b.z, b.w, wIdx == 3u), wIdx >= 2u);
  if (bit + count <= 32u) {
    return (lo >> bit) & mask;
  }
  let hiIdx = wIdx + 1u;
  let hi = select(select(b.x, b.y, hiIdx == 1u), select(b.z, b.w, hiIdx == 3u), hiIdx >= 2u);
  return ((lo >> bit) | (hi << (32u - bit))) & mask;
}

fn unquant(v: u32, bits: u32) -> u32 {
  let s = v << (8u - bits);
  return s | (s >> bits);
}

fn interp(e0: u32, e1: u32, w: u32) -> u32 {
  return ((64u - w) * e0 + w * e1 + 32u) >> 6u;
}

fn weightFor(idx: u32, bits: u32) -> u32 {
  if (bits == 2u) { return W2[idx]; }
  if (bits == 3u) { return W3[idx]; }
  return W4[idx];
}

fn indexBitOffset(texel: u32, bits: u32, a1: u32, a2: u32) -> u32 {
  var o = texel * bits;
  if (texel > 0u) { o -= 1u; }
  if (a1 < 16u && texel > a1) { o -= 1u; }
  if (a2 < 16u && texel > a2) { o -= 1u; }
  return o;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.width || gid.y >= p.height) { return; }
  let bx = gid.x >> 2u;
  let by = gid.y >> 2u;
  let b = blocks[by * p.blocksX + bx];
  let texel = ((gid.y & 3u) << 2u) | (gid.x & 3u);

  let modeByte = b.x & 0xffu;
  if (modeByte == 0u) {
    textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(0.0));
    return;
  }
  let mode = countTrailingZeros(modeByte);
  var pos = mode + 1u;

  var ns = 1u; var pb = 0u; var rb = 0u; var isb = 0u;
  var cb = 0u; var ab = 0u; var epb = 0u; var spb = 0u;
  var ib = 0u; var ib2 = 0u;
  if (mode == 0u) { ns = 3u; pb = 4u; cb = 4u; epb = 1u; ib = 3u; }
  else if (mode == 1u) { ns = 2u; pb = 6u; cb = 6u; spb = 1u; ib = 3u; }
  else if (mode == 2u) { ns = 3u; pb = 6u; cb = 5u; ib = 2u; }
  else if (mode == 3u) { ns = 2u; pb = 6u; cb = 7u; epb = 1u; ib = 2u; }
  else if (mode == 4u) { ns = 1u; rb = 2u; isb = 1u; cb = 5u; ab = 6u; ib = 2u; ib2 = 3u; }
  else if (mode == 5u) { ns = 1u; rb = 2u; cb = 7u; ab = 8u; ib = 2u; ib2 = 2u; }
  else if (mode == 6u) { ns = 1u; cb = 7u; ab = 7u; epb = 1u; ib = 4u; }
  else { ns = 2u; pb = 6u; cb = 5u; ab = 5u; epb = 1u; ib = 2u; }

  let part = readBits(b, pos, pb); pos += pb;
  let rot = readBits(b, pos, rb); pos += rb;
  let idxSel = readBits(b, pos, isb); pos += isb;

  var subset = 0u;
  var a1 = 16u;
  var a2 = 16u;
  if (ns == 2u) {
    subset = (PART2[part] >> texel) & 1u;
    a1 = ANCHOR2[part];
  } else if (ns == 3u) {
    subset = (PART3[part] >> (texel * 2u)) & 3u;
    a1 = ANCHOR3A[part];
    a2 = ANCHOR3B[part];
  }

  let nEp = ns * 2u;
  let rBase = pos;
  let gBase = rBase + nEp * cb;
  let bBase = gBase + nEp * cb;
  let aBase = bBase + nEp * cb;
  let pBase = aBase + nEp * ab;
  let pCount = epb * nEp + spb * ns;
  let idxBase = pBase + pCount;

  let e0i = subset * 2u;
  let e1i = e0i + 1u;

  var r0 = readBits(b, rBase + e0i * cb, cb);
  var r1 = readBits(b, rBase + e1i * cb, cb);
  var g0 = readBits(b, gBase + e0i * cb, cb);
  var g1 = readBits(b, gBase + e1i * cb, cb);
  var b0 = readBits(b, bBase + e0i * cb, cb);
  var b1 = readBits(b, bBase + e1i * cb, cb);
  var a0 = 255u;
  var a1v = 255u;
  if (ab > 0u) {
    a0 = readBits(b, aBase + e0i * ab, ab);
    a1v = readBits(b, aBase + e1i * ab, ab);
  }

  let cbEff = cb + epb + spb;
  let abEff = ab + epb;
  if (epb == 1u) {
    let p0 = readBits(b, pBase + e0i, 1u);
    let p1 = readBits(b, pBase + e1i, 1u);
    r0 = (r0 << 1u) | p0; r1 = (r1 << 1u) | p1;
    g0 = (g0 << 1u) | p0; g1 = (g1 << 1u) | p1;
    b0 = (b0 << 1u) | p0; b1 = (b1 << 1u) | p1;
    if (ab > 0u) { a0 = (a0 << 1u) | p0; a1v = (a1v << 1u) | p1; }
  } else if (spb == 1u) {
    let ps = readBits(b, pBase + subset, 1u);
    r0 = (r0 << 1u) | ps; r1 = (r1 << 1u) | ps;
    g0 = (g0 << 1u) | ps; g1 = (g1 << 1u) | ps;
    b0 = (b0 << 1u) | ps; b1 = (b1 << 1u) | ps;
  }

  r0 = unquant(r0, cbEff); r1 = unquant(r1, cbEff);
  g0 = unquant(g0, cbEff); g1 = unquant(g1, cbEff);
  b0 = unquant(b0, cbEff); b1 = unquant(b1, cbEff);
  if (ab > 0u) {
    a0 = unquant(a0, abEff); a1v = unquant(a1v, abEff);
  }

  let isAnchor = (texel == 0u) || (texel == a1) || (texel == a2);
  let i1Bits = select(ib, ib - 1u, isAnchor);
  let i1Pos = idxBase + indexBitOffset(texel, ib, a1, a2);
  let idx1 = readBits(b, i1Pos, i1Bits);
  let w1 = weightFor(idx1, ib);

  var wC = w1;
  var wA = w1;
  if (ib2 > 0u) {
    let idx2Base = idxBase + 16u * ib - 1u;
    let i2Bits = select(ib2, ib2 - 1u, texel == 0u);
    let i2Pos = idx2Base + select(texel * ib2 - 1u, 0u, texel == 0u);
    let idx2 = readBits(b, i2Pos, i2Bits);
    let w2 = weightFor(idx2, ib2);
    if (idxSel == 1u) {
      wC = w2;
      wA = w1;
    } else {
      wC = w1;
      wA = w2;
    }
  }

  var R = interp(r0, r1, wC);
  var G = interp(g0, g1, wC);
  var B = interp(b0, b1, wC);
  var A = select(255u, interp(a0, a1v, wA), ab > 0u);

  if (rot == 1u) { let tmp = A; A = R; R = tmp; }
  else if (rot == 2u) { let tmp = A; A = G; G = tmp; }
  else if (rot == 3u) { let tmp = A; A = B; B = tmp; }

  textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(f32(R), f32(G), f32(B), f32(A)) / 255.0);
}
`,dl=`
struct Params { outWidth: u32, outHeight: u32, blocksX: u32, _pad: u32 };
@group(0) @binding(0) var<storage, read> blocks: array<vec4<u32>>;
@group(0) @binding(1) var outTex: texture_storage_2d<rgba16float, write>;
@group(0) @binding(2) var<uniform> p: Params;

const PART2 = array<u32, 32>(
  0xccccu, 0x8888u, 0xeeeeu, 0xecc8u, 0xc880u, 0xfeecu, 0xfec8u, 0xec80u,
  0xc800u, 0xffecu, 0xfe80u, 0xe800u, 0xffe8u, 0xff00u, 0xfff0u, 0xf000u,
  0xf710u, 0x008eu, 0x7100u, 0x08ceu, 0x008cu, 0x7310u, 0x3100u, 0x8cceu,
  0x088cu, 0x3110u, 0x6666u, 0x366cu, 0x17e8u, 0x0ff0u, 0x718eu, 0x399cu
);

const ANCHOR2 = array<u32, 32>(
  15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,15u,
  15u, 2u, 8u, 2u, 2u, 8u, 8u,15u, 2u, 8u, 2u, 2u, 8u, 8u, 2u, 2u
);

const W3 = array<u32, 8>(0u, 9u, 18u, 27u, 37u, 46u, 55u, 64u);
const W4 = array<u32, 16>(0u, 4u, 9u, 13u, 17u, 21u, 26u, 30u, 34u, 38u, 43u, 47u, 51u, 55u, 60u, 64u);

fn rb(b: vec4<u32>, pos: u32, count: u32) -> u32 {
  if (count == 0u) { return 0u; }
  let wIdx = pos >> 5u;
  let bit = pos & 31u;
  let mask = (1u << count) - 1u;
  let lo = select(select(b.x, b.y, wIdx == 1u), select(b.z, b.w, wIdx == 3u), wIdx >= 2u);
  if (bit + count <= 32u) { return (lo >> bit) & mask; }
  let hiIdx = wIdx + 1u;
  let hi = select(select(b.x, b.y, hiIdx == 1u), select(b.z, b.w, hiIdx == 3u), hiIdx >= 2u);
  return ((lo >> bit) | (hi << (32u - bit))) & mask;
}

fn rbit(b: vec4<u32>, pos: u32) -> u32 { return rb(b, pos, 1u); }

fn revBits(v: u32, n: u32) -> u32 {
  var r = 0u;
  for (var i = 0u; i < n; i++) {
    r = (r << 1u) | ((v >> i) & 1u);
  }
  return r;
}

fn signExt(v: u32, bits: u32) -> i32 {
  let sh = 32u - bits;
  return bitcast<i32>(v << sh) >> sh;
}

fn unquantU(v: u32, prec: u32) -> u32 {
  if (prec >= 15u) { return v; }
  if (v == 0u) { return 0u; }
  if (v == ((1u << prec) - 1u)) { return 0xffffu; }
  return ((v << 16u) + 0x8000u) >> prec;
}

fn f16ToF32(h: u32) -> f32 {
  let v = unpack2x16float(h & 0xffffu);
  return v.x;
}

fn finishU(v: u32) -> f32 {
  let h = (v * 31u) >> 6u;
  return f16ToF32(min(h, 0x7bffu));
}

fn decodeBC6H(b: vec4<u32>, texels: vec4<u32>) -> vec3<f32> {
  let m2 = b.x & 3u;
  let m5 = b.x & 31u;
  var twoSub = true;
  var prec = 10u;
  var dBits = vec3<u32>(5u);
  var transformed = true;
  var rw = array<u32, 4>(0u, 0u, 0u, 0u);
  var gw = array<u32, 4>(0u, 0u, 0u, 0u);
  var bw = array<u32, 4>(0u, 0u, 0u, 0u);
  var part = 0u;

  if (m2 == 0u) {
    // Mode 1: 10.5.5.5
    prec = 10u; dBits = vec3<u32>(5u, 5u, 5u);
    rw[0] = rb(b, 5u, 10u);
    gw[0] = rb(b, 15u, 10u);
    bw[0] = rb(b, 25u, 10u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 2u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 3u) << 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 4u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m2 == 1u) {
    // Mode 2: 7.6.6.6
    prec = 7u; dBits = vec3<u32>(6u, 6u, 6u);
    rw[0] = rb(b, 5u, 7u);
    gw[0] = rb(b, 15u, 7u);
    bw[0] = rb(b, 25u, 7u);
    rw[1] = rb(b, 35u, 6u);
    gw[1] = rb(b, 45u, 6u);
    bw[1] = rb(b, 55u, 6u);
    rw[2] = rb(b, 65u, 6u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u) | (rbit(b, 2u) << 5u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u) | (rbit(b, 22u) << 5u);
    rw[3] = rb(b, 71u, 6u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 3u) << 4u) | (rbit(b, 4u) << 5u);
    bw[3] = rbit(b, 12u) | (rbit(b, 13u) << 1u) | (rbit(b, 23u) << 2u) | (rbit(b, 32u) << 3u) | (rbit(b, 34u) << 4u) | (rbit(b, 33u) << 5u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 2u) {
    // Mode 3: 11.5.4.4
    prec = 11u; dBits = vec3<u32>(5u, 4u, 4u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 40u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 49u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 59u) << 10u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 4u);
    bw[1] = rb(b, 55u, 4u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u);
    bw[2] = rb(b, 61u, 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 6u) {
    // Mode 4: 11.4.5.4
    prec = 11u; dBits = vec3<u32>(4u, 5u, 4u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 39u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 50u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 59u) << 10u);
    rw[1] = rb(b, 35u, 4u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 4u);
    rw[2] = rb(b, 65u, 4u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 75u) << 4u);
    bw[2] = rb(b, 61u, 4u);
    rw[3] = rb(b, 71u, 4u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 69u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 10u) {
    // Mode 5: 11.4.4.5
    prec = 11u; dBits = vec3<u32>(4u, 4u, 5u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 39u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 49u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 60u) << 10u);
    rw[1] = rb(b, 35u, 4u);
    gw[1] = rb(b, 45u, 4u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 4u);
    gw[2] = rb(b, 41u, 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 40u) << 4u);
    rw[3] = rb(b, 71u, 4u);
    gw[3] = rb(b, 51u, 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 69u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 75u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 14u) {
    // Mode 6: 9.5.5.5
    prec = 9u; dBits = vec3<u32>(5u, 5u, 5u);
    rw[0] = rb(b, 5u, 9u);
    gw[0] = rb(b, 15u, 9u);
    bw[0] = rb(b, 25u, 9u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 34u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 18u) {
    // Mode 7: 8.6.5.5
    prec = 8u; dBits = vec3<u32>(6u, 5u, 5u);
    rw[0] = rb(b, 5u, 8u);
    gw[0] = rb(b, 15u, 8u);
    bw[0] = rb(b, 25u, 8u);
    rw[1] = rb(b, 35u, 6u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 6u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u);
    rw[3] = rb(b, 71u, 6u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 13u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 60u) << 1u) | (rbit(b, 23u) << 2u) | (rbit(b, 33u) << 3u) | (rbit(b, 34u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 22u) {
    // Mode 8: 8.5.6.5
    prec = 8u; dBits = vec3<u32>(5u, 6u, 5u);
    rw[0] = rb(b, 5u, 8u);
    gw[0] = rb(b, 15u, 8u);
    bw[0] = rb(b, 25u, 8u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 6u);
    bw[1] = rb(b, 55u, 5u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u) | (rbit(b, 23u) << 5u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u) | (rbit(b, 33u) << 5u);
    bw[3] = rbit(b, 13u) | (rbit(b, 60u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 34u) << 4u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 26u) {
    // Mode 9: 8.5.5.6
    prec = 8u; dBits = vec3<u32>(5u, 5u, 6u);
    rw[0] = rb(b, 5u, 8u);
    gw[0] = rb(b, 15u, 8u);
    bw[0] = rb(b, 25u, 8u);
    rw[1] = rb(b, 35u, 5u);
    gw[1] = rb(b, 45u, 5u);
    bw[1] = rb(b, 55u, 6u);
    rw[2] = rb(b, 65u, 5u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u) | (rbit(b, 23u) << 5u);
    rw[3] = rb(b, 71u, 5u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 40u) << 4u);
    bw[3] = rbit(b, 50u) | (rbit(b, 13u) << 1u) | (rbit(b, 70u) << 2u) | (rbit(b, 76u) << 3u) | (rbit(b, 34u) << 4u) | (rbit(b, 33u) << 5u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 30u) {
    // Mode 10: 6.6.6.6 (untransformed!)
    prec = 6u; transformed = false;
    rw[0] = rb(b, 5u, 6u);
    gw[0] = rb(b, 15u, 6u);
    bw[0] = rb(b, 25u, 6u);
    rw[1] = rb(b, 35u, 6u);
    gw[1] = rb(b, 45u, 6u);
    bw[1] = rb(b, 55u, 6u);
    rw[2] = rb(b, 65u, 6u);
    gw[2] = rb(b, 41u, 4u) | (rbit(b, 24u) << 4u) | (rbit(b, 21u) << 5u);
    bw[2] = rb(b, 61u, 4u) | (rbit(b, 14u) << 4u) | (rbit(b, 22u) << 5u);
    rw[3] = rb(b, 71u, 6u);
    gw[3] = rb(b, 51u, 4u) | (rbit(b, 11u) << 4u) | (rbit(b, 31u) << 5u);
    bw[3] = rbit(b, 12u) | (rbit(b, 13u) << 1u) | (rbit(b, 23u) << 2u) | (rbit(b, 32u) << 3u) | (rbit(b, 34u) << 4u) | (rbit(b, 33u) << 5u);
    part = rb(b, 77u, 5u);
  } else if (m5 == 3u) {
    // Mode 11: 10.10 (1 subset, untransformed)
    twoSub = false; transformed = false; prec = 10u;
    rw[0] = rb(b, 5u, 10u);
    gw[0] = rb(b, 15u, 10u);
    bw[0] = rb(b, 25u, 10u);
    rw[1] = rb(b, 35u, 10u);
    gw[1] = rb(b, 45u, 10u);
    bw[1] = rb(b, 55u, 10u);
  } else if (m5 == 7u) {
    // Mode 12: 11.9 (1 subset)
    twoSub = false; prec = 11u; dBits = vec3<u32>(9u, 9u, 9u);
    rw[0] = rb(b, 5u, 10u) | (rbit(b, 44u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (rbit(b, 54u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (rbit(b, 64u) << 10u);
    rw[1] = rb(b, 35u, 9u);
    gw[1] = rb(b, 45u, 9u);
    bw[1] = rb(b, 55u, 9u);
  } else if (m5 == 11u) {
    // Mode 13: 12.8 (1 subset)
    twoSub = false; prec = 12u; dBits = vec3<u32>(8u, 8u, 8u);
    rw[0] = rb(b, 5u, 10u) | (revBits(rb(b, 43u, 2u), 2u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (revBits(rb(b, 53u, 2u), 2u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (revBits(rb(b, 63u, 2u), 2u) << 10u);
    rw[1] = rb(b, 35u, 8u);
    gw[1] = rb(b, 45u, 8u);
    bw[1] = rb(b, 55u, 8u);
  } else if (m5 == 15u) {
    // Mode 14: 16.4 (1 subset)
    twoSub = false; prec = 16u; dBits = vec3<u32>(4u, 4u, 4u);
    rw[0] = rb(b, 5u, 10u) | (revBits(rb(b, 39u, 6u), 6u) << 10u);
    gw[0] = rb(b, 15u, 10u) | (revBits(rb(b, 49u, 6u), 6u) << 10u);
    bw[0] = rb(b, 25u, 10u) | (revBits(rb(b, 59u, 6u), 6u) << 10u);
    rw[1] = rb(b, 35u, 4u);
    gw[1] = rb(b, 45u, 4u);
    bw[1] = rb(b, 55u, 4u);
  } else {
    return vec3<f32>(0.0);
  }

  let pMask = (1u << prec) - 1u;
  if (transformed) {
    let nEp = select(2u, 4u, twoSub);
    for (var i = 1u; i < nEp; i++) {
      rw[i] = u32(i32(rw[0]) + signExt(rw[i], dBits.x)) & pMask;
      gw[i] = u32(i32(gw[0]) + signExt(gw[i], dBits.y)) & pMask;
      bw[i] = u32(i32(bw[0]) + signExt(bw[i], dBits.z)) & pMask;
    }
  }
  let nEp = select(2u, 4u, twoSub);
  for (var i = 0u; i < nEp; i++) {
    rw[i] = unquantU(rw[i], prec);
    gw[i] = unquantU(gw[i], prec);
    bw[i] = unquantU(bw[i], prec);
  }

  let anchor = select(16u, ANCHOR2[part], twoSub);
  let idxBase = select(65u, 82u, twoSub);
  let idxBits = select(4u, 3u, twoSub);
  var sum = vec3<f32>(0.0);
  for (var k = 0u; k < 4u; k++) {
    let t = texels[k];
    let sub = select(0u, (PART2[part] >> t) & 1u, twoSub);
    let isAnc = (t == 0u) || (t == anchor);
    var off = t * idxBits;
    if (t > 0u) { off -= 1u; }
    if (twoSub && t > anchor) { off -= 1u; }
    let idx = rb(b, idxBase + off, select(idxBits, idxBits - 1u, isAnc));
    let w = select(W4[idx], W3[idx], twoSub);
    let e0 = sub * 2u;
    let e1 = e0 + 1u;
    let r = ((64u - w) * rw[e0] + w * rw[e1] + 32u) >> 6u;
    let g = ((64u - w) * gw[e0] + w * gw[e1] + 32u) >> 6u;
    let bl = ((64u - w) * bw[e0] + w * bw[e1] + 32u) >> 6u;
    sum += vec3<f32>(finishU(r), finishU(g), finishU(bl));
  }
  return sum * 0.25;
}

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.outWidth || gid.y >= p.outHeight) { return; }
  // Each output pixel averages a 2x2 quad inside a single 4x4 BC6H block!
  let bx = gid.x >> 1u;
  let by = gid.y >> 1u;
  let b = blocks[by * p.blocksX + bx];
  let qx = (gid.x & 1u) << 1u;
  let qy = (gid.y & 1u) << 1u;
  let t0 = (qy << 2u) | qx;
  let texels = vec4<u32>(t0, t0 + 1u, t0 + 4u, t0 + 5u);
  let rgb = decodeBC6H(b, texels);
  textureStore(outTex, vec2<i32>(gid.xy), vec4<f32>(rgb, 1.0));
}
`,fl=new WeakMap;function pl(e,t){let n=fl.get(e);if(n||(n={},fl.set(e,n)),!n[t]){let r=t===`bc5`?ll:t===`bc7`?ul:dl,i=e.createShaderModule({label:`bc-decode-${t}`,code:r});n[t]=e.createComputePipelineAsync({label:`bc-decode-${t}-pipe`,layout:`auto`,compute:{module:i,entryPoint:`main`}})}return n[t]}async function ml(e,t,n,r){let i=await pl(e,t),a=i.getBindGroupLayout(0);if(t===`bc6h`){let t=n[0],r=Math.max(1,t.width>>1),o=Math.max(1,t.height>>1),s=Math.ceil(t.width/4),c=e.createTexture({label:`bc6h-decoded-${r}x${o}`,size:[r,o,1],mipLevelCount:1,format:`rgba16float`,usage:cl.TEXTURE_BINDING|cl.STORAGE_BINDING}),l=e.createBuffer({size:t.data.byteLength,usage:sl.STORAGE|sl.COPY_DST});e.queue.writeBuffer(l,0,t.data);let u=e.createBuffer({size:16,usage:sl.UNIFORM|sl.COPY_DST});e.queue.writeBuffer(u,0,new Uint32Array([r,o,s,0]));let d=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:l}},{binding:1,resource:c.createView()},{binding:2,resource:{buffer:u}}]}),f=e.createCommandEncoder({label:`bc6h-decode`}),p=f.beginComputePass();return p.setPipeline(i),p.setBindGroup(0,d),p.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(o/8),1),p.end(),e.queue.submit([f.finish()]),l.destroy(),u.destroy(),{gpuTexture:c,width:r,height:o,format:`rgba16float`,mipLevelCount:1}}let o=r&&n.length>1?1:0,s=n.slice(o),c=s[0].width,l=s[0].height,u=t===`bc7`,d=e.createTexture({label:`${t}-decoded-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm`,usage:cl.TEXTURE_BINDING|cl.STORAGE_BINDING|(u?cl.COPY_SRC:0)}),f=[],p=e.createCommandEncoder({label:`${t}-decode-chain`}),m=p.beginComputePass();m.setPipeline(i);for(let t=0;t<s.length;t++){let n=s[t],r=Math.ceil(n.width/4),i=e.createBuffer({size:n.data.byteLength,usage:sl.STORAGE|sl.COPY_DST});e.queue.writeBuffer(i,0,n.data);let o=e.createBuffer({size:16,usage:sl.UNIFORM|sl.COPY_DST});e.queue.writeBuffer(o,0,new Uint32Array([n.width,n.height,r,0])),f.push(i,o);let c=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:i}},{binding:1,resource:d.createView({baseMipLevel:t,mipLevelCount:1})},{binding:2,resource:{buffer:o}}]});m.setBindGroup(0,c),m.dispatchWorkgroups(Math.ceil(n.width/8),Math.ceil(n.height/8),1)}m.end();let h=d,g=`rgba8unorm`;if(u){let t=e.createTexture({label:`bc7-srgb-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm-srgb`,usage:cl.TEXTURE_BINDING|cl.COPY_DST});for(let e=0;e<s.length;e++){let n=s[e];p.copyTextureToTexture({texture:d,mipLevel:e},{texture:t,mipLevel:e},[n.width,n.height,1])}h=t,g=`rgba8unorm-srgb`}e.queue.submit([p.finish()]),h!==d&&d.destroy();for(let e of f)e.destroy();return{gpuTexture:h,width:c,height:l,format:g,mipLevelCount:s.length}}var hl=new el,gl=new Map([[141,c],[143,ve],[146,ce]]),_l=!0,vl=null;function yl(e){_l=!Us&&e.hasFeature(`texture-compression-bc`),vl=e.backend.device??null}async function bl(e){let t=`./textures/`+e+`.ktx2`,[n]=await Promise.all([fetch(t).then(e=>{if(!e.ok)throw Error(`読込エラー `+t);return e.arrayBuffer()}),hl.init()]),r=ol(new Uint8Array(n)),{pixelWidth:i,pixelHeight:a,vkFormat:o}=r,s=gl.get(o);if(!s||r.supercompressionScheme!==2)throw Error(`未対応のKTX2形式 `+e);let c=o===143,l=r.levels.map(({levelData:t,uncompressedByteLength:n},r)=>{let o=Math.max(1,i>>r),s=Math.max(1,a>>r),c=16*Math.ceil(o/4)*Math.ceil(s/4);if(n!==c)throw Error(`KTX2ブロック数エラー `+e);let l=hl.decode(t,c);if(l.length!==c)throw Error(`KTX2展開エラー `+e);return{data:l,width:o,height:s}});if(!_l&&vl){let t=await ml(vl,o===141?`bc5`:c?`bc6h`:`bc7`,l,Hs||!_l),n=new S(t.gpuTexture);n.image={width:t.width,height:t.height},n.name=e,n.colorSpace=c?Te:o===146?p:``,n.wrapS=w,n.generateMipmaps=!1,n.flipY=!1,c?(n.minFilter=le,n.magFilter=le):(n.wrapT=w,n.minFilter=t.mipLevelCount>1?Ae:le,n.magFilter=le,n.anisotropy=Hs?4:8);let r=n.dispose.bind(n);return n.dispose=()=>{t.gpuTexture.destroy(),r()},n}let u=new _e(l,i,a,s);return u.name=e,u.colorSpace=c?Te:o===146?p:``,u.wrapS=w,c?u.minFilter=le:(u.wrapT=w,u.anisotropy=8),u.needsUpdate=!0,u}var $={BC1:`BC1`,BC1_SRGB:`BC1_SRGB`,BC4:`BC4`,BC5:`BC5`,BC7:`BC7`,BC7_SRGB:`BC7_SRGB`,ASTC_4x4:`ASTC_4x4`,ASTC_4x4_SRGB:`ASTC_4x4_SRGB`,ETC2_RGB8:`ETC2_RGB8`,ETC2_RGB8_SRGB:`ETC2_RGB8_SRGB`,EAC_R11:`EAC_R11`},xl={BC:`texture-compression-bc`,ASTC:`texture-compression-astc`,ETC2:`texture-compression-etc2`},Sl={[xl.BC]:[$.BC1,$.BC1_SRGB,$.BC4,$.BC5,$.BC7,$.BC7_SRGB],[xl.ASTC]:[$.ASTC_4x4,$.ASTC_4x4_SRGB],[xl.ETC2]:[$.ETC2_RGB8,$.ETC2_RGB8_SRGB,$.EAC_R11]};function Cl(e){if(!e||!e.features||typeof e.features.has!=`function`)throw TypeError(`detectCapabilities: adapter.features (Set-like) is required`);let t=t=>e.features.has(t),n=t(xl.BC),r=t(xl.ASTC),i=t(xl.ETC2),a=[];return n&&a.push(...Sl[xl.BC]),r&&a.push(...Sl[xl.ASTC]),i&&a.push(...Sl[xl.ETC2]),{bc:n,astc:r,etc2:i,supportedFormats:a}}function wl(e,t,n,r,i,a){if(n instanceof ImageData&&!a){if(t.format===`rg8unorm`){let a=n.data,o=new Uint8Array(r*i*2);for(let e=0;e<r*i;e++)o[e*2]=a[e*4],o[e*2+1]=a[e*4+1];e.queue.writeTexture({texture:t},o,{bytesPerRow:r*2},[r,i,1]);return}if(t.format===`r8unorm`){let a=n.data,o=new Uint8Array(r*i);for(let e=0;e<r*i;e++)o[e]=a[e*4];e.queue.writeTexture({texture:t},o,{bytesPerRow:r},[r,i,1]);return}e.queue.writeTexture({texture:t},n.data,{bytesPerRow:r*4},[r,i,1])}else e.queue.copyExternalImageToTexture({source:n,flipY:a},{texture:t},[r,i,1])}var Tl=256,El=32,Dl=/@binding\(3\)\s+var\s+\w+\s*:\s*sampler\s*;/,Ol=256,kl=8,Al=2<<20;function jl(e,t,n){let r=Math.min(kl,Math.max(1,Math.round(t/Al))),i=Math.ceil(e/r/n)*n,a=[];for(let t=0;t<e;t+=i)a.push({y0:t,rows:Math.min(i,e-t)});return a}function Ml(e){let t=new Uint8Array(e);for(let n=0;n<e;n+=4096)t[n]=0;return t}var Nl=class{static requiredFeature=null;static async create(){if(typeof navigator>`u`||!navigator.gpu)throw Error(`WebGPU not available in this browser`);let e=await navigator.gpu.requestAdapter();if(!e)throw Error(`No WebGPU adapter`);let t=[];this.requiredFeature&&e.features.has(this.requiredFeature)&&t.push(this.requiredFeature),e.features.has(`shader-f16`)&&t.push(`shader-f16`),e.features.has(`timestamp-query`)&&t.push(`timestamp-query`);let n=await e.requestDevice({requiredFeatures:t});return new this({device:n,adapter:e,ownsDevice:!0})}device;adapter;ownsDevice;disableF16;_pipelineReady;_prepPipelineReady=null;_opaquePipelineReady=null;_opaqueUsesSampler=!1;_cachedSrcTex=null;_cachedSrcW=0;_cachedSrcH=0;_cachedSrcSource=null;_cachedSrcFlipY=!1;_cachedDst=null;_cachedStagings=[];_cachedParams=null;_lastParamsKey=null;_cachedBindGroups=[];_cachedBindGroupsPipeline=null;_cachedPrepPlanes=null;_cachedPrepBindGroup=null;_resourcesBusy=!1;_usesSampler=!1;_sampler=null;_chainSig=null;_chainTextures=[];_chainPrepPlanes=[];_chainPrepBindGroups=[];_chainParams=null;_chainBindGroups=[];_chainBandBindGroups=[];_chainDst=null;_chainStagings=[];_chainBusy=!1;constructor({device:e,adapter:t,ownsDevice:n=!1,disableF16:r=!1}){this.device=e,this.adapter=t,this.ownsDevice=n,this.disableF16=r,this._buildPipeline()}_buildPipeline(){let e=this.device,t=this._useF16,n=t?this.wgslSourceFastF16():this.wgslSource();this._usesSampler=Dl.test(n);let r=e.createShaderModule({label:`${this.label}-encoder${t?`-f16`:``}`,code:n});this._pipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-pipeline${t?`-f16`:``}`,layout:`auto`,compute:{module:r,entryPoint:`encode`}});let i=this.wgslPrepSource();if(i){let t=e.createShaderModule({label:`${this.label}-prep`,code:i});this._prepPipelineReady=e.createComputePipelineAsync({label:`${this.label}-prep-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._prepPipelineReady.catch(()=>{})}let a=t?this.wgslSourceOpaqueF16():null;if(a){this._opaqueUsesSampler=Dl.test(a);let t=e.createShaderModule({label:`${this.label}-encoder-opaque-f16`,code:a});this._opaquePipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-opaque-pipeline-f16`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._opaquePipelineReady.catch(()=>{})}this._pipelineReady.catch(()=>{})}async _pipelineFor(e){return e&&this._opaquePipelineReady?{pipeline:await this._opaquePipelineReady,usesSampler:this._opaqueUsesSampler,isOpaque:!0}:{pipeline:await this._pipelineReady,usesSampler:this._usesSampler,isOpaque:!1}}async ready(){await this._pipelineReady,this._prepPipelineReady&&await this._prepPipelineReady,this._opaquePipelineReady&&await this._opaquePipelineReady}destroy(){if(this._cachedSrcTex?.destroy(),this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=null,this._cachedPrepBindGroup=null,this._cachedDst?.destroy();for(let e of this._cachedStagings)e.destroy();this._cachedParams?.destroy(),this._cachedSrcTex=null,this._cachedSrcSource=null,this._cachedDst=null,this._cachedStagings=[],this._cachedParams=null,this._cachedBindGroups=[];for(let e of this._chainTextures)e.destroy();this._chainTextures=[];for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainPrepPlanes=[],this._chainPrepBindGroups=[],this._chainParams?.destroy(),this._chainDst?.destroy();for(let e of this._chainStagings)e.destroy();this._chainParams=null,this._chainDst=null,this._chainStagings=[],this._chainBindGroups=[],this._chainBandBindGroups=[],this._chainSig=null,this.ownsDevice&&this.device.destroy()}get workgroupSize(){return[8,8,1]}get supportsSrgb(){return!0}get srcTextureFormat(){return`rgba8unorm`}wgslSourceFastF16(){return null}wgslSourceOpaqueF16(){return null}get _useF16(){return!this.disableF16&&this.wgslSourceFastF16()!==null&&this.device.features.has(`shader-f16`)}wgslPrepSource(){return null}prepPlanes(e,t){return[]}prepDispatch(e,t){return[e,t]}_createPrepPlanes(e,t){return this.prepPlanes(e,t).map((e,t)=>this.device.createTexture({label:`${this.label}-prep-${t}`,size:[e.width,e.height,1],format:e.format,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}))}_createPrepBindGroup(e,t,n,r,i=0){return this.device.createBindGroup({label:`${this.label}-prep-bg`,layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:n[0].createView()},{binding:2,resource:{buffer:r,offset:i,size:El}},{binding:3,resource:n[1].createView()}]})}get supportsSampling(){let e=this.constructor.requiredFeature;return!e||this.device.features.has(e)}async encodeToBytes(e,{flipY:t=!1,withGpuTime:n=!1,opaque:r=!1}={}){let i=this.device,a=e.width,o=e.height;if(!a||!o)throw Error(`${this.label}Encoder: source has no dimensions`);let s=a+3&-4,c=o+3&-4,l=s>>2,u=c>>2,d=l*u*this.bytesPerBlock,{pipeline:f,usesSampler:p}=await this._pipelineFor(r),m=this._prepPipelineReady?await this._prepPipelineReady:null,h=!this._resourcesBusy;h&&(this._resourcesBusy=!0);let g,_,v,y=[],b=[],x=null;try{let r=!0;h&&this._cachedSrcTex&&this._cachedSrcW===s&&this._cachedSrcH===c?(g=this._cachedSrcTex,r=!1):(g=i.createTexture({label:`${this.label}-src`,size:[s,c,1],format:this.srcTextureFormat,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),h&&(this._cachedSrcTex?.destroy(),this._cachedSrcTex=g,this._cachedSrcW=s,this._cachedSrcH=c));let S=null,C=!1;if(m){if(h&&!r&&this._cachedPrepPlanes)S=this._cachedPrepPlanes;else if(S=this._createPrepPlanes(s,c),C=!0,h){if(this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=S,this._cachedPrepBindGroup=null}else x=S}!r&&e instanceof ImageBitmap&&this._cachedSrcSource===e&&this._cachedSrcFlipY===t||wl(i,g,e,a,o,t),h&&(this._cachedSrcSource=e instanceof ImageBitmap?e:null,this._cachedSrcFlipY=t);let w=!0;h&&this._cachedDst&&this._cachedDst.size>=d?(_=this._cachedDst,w=!1):(_=i.createBuffer({label:`${this.label}-dst`,size:d,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),h&&(this._cachedDst?.destroy(),this._cachedDst=_));let[T,E]=this.workgroupSize,D=jl(u,d,E),O=l*this.bytesPerBlock;for(let e=0;e<D.length;e++){let t=D[e].rows*O,n=h?this._cachedStagings[e]:void 0;(!n||n.size<t)&&(n=i.createBuffer({label:`${this.label}-staging-${e}`,size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),h?(this._cachedStagings[e]?.destroy(),this._cachedStagings[e]=n):b.push(n)),y.push(n)}let k=new Uint32Array(kl*Ol/4);D.forEach((e,t)=>{k.set([l,u,a,o,e.y0],t*Ol/4)});let ee=`${l},${u},${a},${o},${D.length}`;h?(this._cachedParams||(this._cachedParams=i.createBuffer({label:`${this.label}-params`,size:kl*Ol,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._lastParamsKey=null),v=this._cachedParams,this._lastParamsKey!==ee&&(i.queue.writeBuffer(v,0,k),this._lastParamsKey=ee)):(v=i.createBuffer({label:`${this.label}-params`,size:kl*Ol,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i.queue.writeBuffer(v,0,k)),h&&(r||w||C||this._cachedBindGroupsPipeline!==f)&&(this._cachedBindGroups=[],this._cachedBindGroupsPipeline=f);let te=[];for(let e=0;e<D.length;e++){let t=h?this._cachedBindGroups[e]:void 0;if(!t){let n=[{binding:0,resource:S?S[0].createView():g.createView()},{binding:1,resource:{buffer:_}},{binding:2,resource:{buffer:v,offset:e*Ol,size:El}}];S?n.push({binding:3,resource:S[1].createView()}):p&&(this._sampler??=i.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),n.push({binding:3,resource:this._sampler})),t=i.createBindGroup({label:`${this.label}-bg-${e}`,layout:f.getBindGroupLayout(0),entries:n}),h&&(this._cachedBindGroups[e]=t)}te.push(t)}let ne=h&&!C&&!r?this._cachedPrepBindGroup:null;m&&S&&!ne&&(ne=this._createPrepBindGroup(m,g.createView(),S,v),h&&(this._cachedPrepBindGroup=ne));let A=n?this._createTiming():null,re=performance.now(),ie=[];for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e],r=e===0,a=e===D.length-1,o=i.createCommandEncoder({label:`${this.label}-encode-${e}`});if(r&&m&&ne){let e=o.beginComputePass(A?{timestampWrites:{querySet:A.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(m),e.setBindGroup(0,ne);let[t,n]=this.prepDispatch(l,u);e.dispatchWorkgroups(Math.ceil(t/T),Math.ceil(n/E),1),e.end()}let s=A&&(r||a)?{querySet:A.querySet,...r&&!m?{beginningOfPassWriteIndex:0}:{},...a?{endOfPassWriteIndex:1}:{}}:void 0,c=o.beginComputePass(s?{timestampWrites:s}:void 0);c.setPipeline(f),c.setBindGroup(0,te[e]),c.dispatchWorkgroups(Math.ceil(l/T),Math.ceil(n/E),1),c.end(),o.copyBufferToBuffer(_,t*O,y[e],0,n*O),A&&a&&(o.resolveQuerySet(A.querySet,0,2,A.resolve,0),o.copyBufferToBuffer(A.resolve,0,A.staging,0,16)),i.queue.submit([o.finish()]),ie.push(y[e].mapAsync(GPUMapMode.READ,0,n*O))}let ae=Ml(d);for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e];await ie[e],ae.set(new Uint8Array(y[e].getMappedRange(0,n*O)),t*O),y[e].unmap()}return{width:a,height:o,paddedWidth:s,paddedHeight:c,data:ae,encodeMs:performance.now()-re,gpuMs:A?await this._readTimingMs(A):void 0}}finally{if(h)this._resourcesBusy=!1;else{g?.destroy(),_?.destroy();for(let e of b)e.destroy();if(v?.destroy(),x)for(let e of x)e.destroy()}}}async encodeMipChainToBytes(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device;if(e.length===0)throw Error(`${this.label}Encoder: encodeMipChainToBytes needs at least one level`);let{pipeline:i,usesSampler:a,isOpaque:o}=await this._pipelineFor(n),s=this._prepPipelineReady?await this._prepPipelineReady:null,c=performance.now();e.forEach((e,t)=>{if(!e.width||!e.height)throw Error(`${this.label}Encoder: mip level ${t} has no dimensions`);if(e.data.length<e.width*e.height*4)throw Error(`${this.label}Encoder: mip level ${t} has ${e.data.length} bytes, expected ${e.width*e.height*4}`)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(e),f=l.map(e=>`${e.width}x${e.height}`).join()+(o?`|opaque`:``),p=!this._chainBusy;p&&(this._chainBusy=!0);let m,h,g,_,v,y,b,x=[],S=!1;try{let n=!0;if(p&&this._chainDst&&this._chainDst.size>=u?(b=this._chainDst,n=!1):(b=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),p&&(this._chainDst?.destroy(),this._chainDst=b)),p&&!n&&this._chainSig===f&&this._chainParams)m=this._chainTextures,_=this._chainParams,v=this._chainBindGroups,y=this._chainBandBindGroups,h=this._chainPrepPlanes,g=this._chainPrepBindGroups;else{let e=l.map((e,t)=>r.createTexture({label:`${this.label}-chain-src-${t}`,size:[e.paddedWidth,e.paddedHeight,1],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING}));m=e,_=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let t=b,n=_,o=s?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):[];h=o,g=s?l.map((t,r)=>this._createPrepBindGroup(s,e[r].createView(),o[r],n,r*Tl)):[];let c=(c,u)=>{let d=l[c],f=[{binding:0,resource:s?o[c][0].createView():e[c].createView()},{binding:1,resource:{buffer:t,offset:d.dstOffset,size:d.byteLen}},{binding:2,resource:{buffer:n,offset:u*Tl,size:El}}];return s?f.push({binding:3,resource:o[c][1].createView()}):a&&f.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${c}`,layout:i.getBindGroupLayout(0),entries:f})};if(v=l.map((e,t)=>c(t,t)),y=d.map((e,t)=>c(0,l.length+t)),p){for(let e of this._chainTextures)e.destroy();for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainParams?.destroy(),this._chainTextures=m,this._chainPrepPlanes=o,this._chainPrepBindGroups=g,this._chainParams=_,this._chainBindGroups=v,this._chainBandBindGroups=y,this._chainSig=f}else S=!0}for(let t=0;t<e.length;t++){let n=e[t];r.queue.writeTexture({texture:m[t]},n.data,{bytesPerRow:n.width*4},[n.width,n.height,1])}return await this._submitChainAndRead(i,l,u,d,v,y,b,p,x,t,c,s&&g?{pipeline:s,bindGroups:g}:null)}finally{p?this._chainBusy=!1:b?.destroy();for(let e of x)e.destroy();if(S){if(m)for(let e of m)e.destroy();if(h)for(let e of h)for(let t of e)t.destroy();_?.destroy()}}}async encodeMipChainFromTexture(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device,{pipeline:i,usesSampler:a}=await this._pipelineFor(n),o=this._prepPipelineReady?await this._prepPipelineReady:null,s=performance.now(),c=[];for(let t=0;t<e.mipLevelCount;t++)c.push({width:Math.max(1,e.width>>t),height:Math.max(1,e.height>>t)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(c),f=!this._chainBusy;f&&(this._chainBusy=!0);let p,m=[],h,g=null;try{f&&this._chainDst&&this._chainDst.size>=u?p=this._chainDst:(p=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),f&&(this._chainDst?.destroy(),this._chainDst=p,this._chainSig=null)),h=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let n=p,c=h;g=o?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let _=g,v=o&&_?l.map((t,n)=>this._createPrepBindGroup(o,e.createView({baseMipLevel:n,mipLevelCount:1}),_[n],c,n*Tl)):null,y=(t,o)=>{let s=l[t],u=[{binding:0,resource:_?_[t][0].createView():e.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:{buffer:n,offset:s.dstOffset,size:s.byteLen}},{binding:2,resource:{buffer:c,offset:o*Tl,size:El}}];return _?u.push({binding:3,resource:_[t][1].createView()}):a&&u.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${t}`,layout:i.getBindGroupLayout(0),entries:u})},b=l.map((e,t)=>y(t,t)),x=d.map((e,t)=>y(0,l.length+t));return await this._submitChainAndRead(i,l,u,d,b,x,p,f,m,t,s,o&&v?{pipeline:o,bindGroups:v}:null)}finally{f?this._chainBusy=!1:p?.destroy();for(let e of m)e.destroy();if(h?.destroy(),g)for(let e of g)for(let t of e)t.destroy()}}_chainGeometry(e){let t=0,n=e.map(({width:e,height:n})=>{let r=e+3&-4,i=n+3&-4,a=r>>2,o=i>>2,s=a*o*this.bytesPerBlock,c=t;return t=Math.ceil((t+s)/Tl)*Tl,{width:e,height:n,paddedWidth:r,paddedHeight:i,blocksX:a,blocksY:o,byteLen:s,dstOffset:c}}),r=n[n.length-1],i=n[0];return{geoms:n,byteSpan:r.dstOffset+r.byteLen,bands:jl(i.blocksY,i.byteLen,this.workgroupSize[1])}}_createChainParams(e,t){let n=e.length+t.length,r=this.device.createBuffer({label:`${this.label}-chain-params`,size:n*Tl,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i=new Uint32Array(n*Tl/4);e.forEach((e,t)=>i.set([e.blocksX,e.blocksY,e.width,e.height,0],t*Tl/4));let a=e[0];return t.forEach((t,n)=>i.set([a.blocksX,a.blocksY,a.width,a.height,t.y0],(e.length+n)*Tl/4)),this.device.queue.writeBuffer(r,0,i),r}async _submitChainAndRead(e,t,n,r,i,a,o,s,c,l,u,d=null){let f=this.device,p=l?this._createTiming():null,[m,h]=this.workgroupSize,g=t[0],_=g.blocksX*this.bytesPerBlock,v=r.map((e,t)=>{let i=g.dstOffset+e.y0*_;return{start:i,len:(t===r.length-1?n:i+e.rows*_)-i}}),y=v.map(({len:e},t)=>{let n=s?this._chainStagings[t]:void 0;return(!n||n.size<e)&&(n=f.createBuffer({label:`${this.label}-chain-staging-${t}`,size:e,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),s?(this._chainStagings[t]?.destroy(),this._chainStagings[t]=n):c.push(n)),n}),b=[];for(let n=0;n<r.length;n++){let s=n===0,c=n===r.length-1,l=f.createCommandEncoder({label:`${this.label}-encode-chain-${n}`});if(s&&d){let e=l.beginComputePass(p?{timestampWrites:{querySet:p.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(d.pipeline);for(let n=0;n<t.length;n++){let r=t[n];e.setBindGroup(0,d.bindGroups[n]);let[i,a]=this.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/m),Math.ceil(a/h),1)}e.end()}let u=p&&(s||c)?{querySet:p.querySet,...s&&!d?{beginningOfPassWriteIndex:0}:{},...c?{endOfPassWriteIndex:1}:{}}:void 0,_=l.beginComputePass(u?{timestampWrites:u}:void 0);if(_.setPipeline(e),_.setBindGroup(0,a[n]),_.dispatchWorkgroups(Math.ceil(g.blocksX/m),Math.ceil(r[n].rows/h),1),c)for(let e=1;e<t.length;e++){let n=t[e];_.setBindGroup(0,i[e]),_.dispatchWorkgroups(Math.ceil(n.blocksX/m),Math.ceil(n.blocksY/h),1)}_.end(),l.copyBufferToBuffer(o,v[n].start,y[n],0,v[n].len),p&&c&&(l.resolveQuerySet(p.querySet,0,2,p.resolve,0),l.copyBufferToBuffer(p.resolve,0,p.staging,0,16)),f.queue.submit([l.finish()]),b.push(y[n].mapAsync(GPUMapMode.READ,0,v[n].len))}let x=t.map(e=>({width:e.width,height:e.height,paddedWidth:e.paddedWidth,paddedHeight:e.paddedHeight,data:Ml(e.byteLen)}));for(let e=0;e<r.length;e++){let{start:n,len:i}=v[e];await b[e];let a=y[e].getMappedRange(0,i);if(e<r.length-1)x[0].data.set(new Uint8Array(a),n-g.dstOffset);else{let e=g.dstOffset+g.byteLen-n;x[0].data.set(new Uint8Array(a,0,e),n-g.dstOffset);for(let e=1;e<t.length;e++){let r=t[e];x[e].data.set(new Uint8Array(a,r.dstOffset-n,r.byteLen))}}y[e].unmap()}return{levels:x,encodeMs:performance.now()-u,gpuMs:p?await this._readTimingMs(p):void 0}}_createTiming(){let e=this.device;return e.features.has(`timestamp-query`)?{querySet:e.createQuerySet({type:`timestamp`,count:2}),resolve:e.createBuffer({label:`${this.label}-ts-resolve`,size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),staging:e.createBuffer({label:`${this.label}-ts-staging`,size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}:null}async _readTimingMs(e){await e.staging.mapAsync(GPUMapMode.READ);let[t,n]=new BigUint64Array(e.staging.getMappedRange().slice(0));if(e.staging.unmap(),e.staging.destroy(),e.resolve.destroy(),e.querySet.destroy(),n!==void 0&&t!==void 0&&n>t)return Number(n-t)/1e6}},Pl=`// BC1 (DXT1) compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into an 8-byte BC1 block
// written as 2 x u32 into the destination storage buffer. This is the f32
// fallback; bc1_fast_f16.wgsl is the same algorithm and is preferred when
// the device reports shader-f16.
//
// BC1 block layout (little-endian):
//   u32[0]: color0 (low 16) | color1 (high 16)   both in RGB565
//   u32[1]: 16 x 2-bit indices, pixel 0 = bits 0..1, pixel 15 = bits 30..31
//
// We always force the 4-color mode (color0 > color1, numeric 16-bit):
//   idx 0 -> color0
//   idx 1 -> color1
//   idx 2 -> (2*color0 +   color1) / 3
//   idx 3 -> (  color0 + 2*color1) / 3
//
// ALGORITHM (same as bc1_fast_f16.wgsl, which documents the measurements):
// near-flat blocks take a solid colour — per channel the endpoint pair whose
// ⅔/⅓ interpolant lands nearest the block mean; other blocks get a
// principal-axis endpoint seed (covariance power-iteration; inset bbox on
// degenerate blocks), inset by ~half a 565 cell along the axis. A
// projection pass then assigns every pixel the rounded projection onto the
// decoded-endpoint line (the 4 palette entries are colinear and evenly
// spaced, so that is the nearest entry) while accumulating the block error
// and projection moments, followed by up to TWO least-squares refit rounds
// solved from those moments (re-quantise, reproject, accept only on lower
// block error).

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

fn to565(c: vec3<f32>) -> u32 {
  // Round-to-nearest quantization into 5-6-5, packed in float (exact) and
  // converted once.
  let q = clamp(floor(c * vec3<f32>(31.0, 63.0, 31.0) + 0.5), vec3<f32>(0.0), vec3<f32>(31.0, 63.0, 31.0));
  return bitcast<u32>(dot(q, vec3<f32>(2048.0, 32.0, 1.0)) + MAGIC) ^ MAGIC_BITS;
}

fn from565(c: u32) -> vec3<f32> {
  let r = (c >> 11u) & 31u;
  let g = (c >>  5u) & 63u;
  let b =  c         & 31u;
  // 5/6-bit -> 8-bit: (x*527+23)>>6 (6-bit: 259/33) — round-to-nearest
  // scaling, matching bc1_ref.ts and typical hardware decoders (white ->
  // 255). Integer u32 math is exact. NOTE: this is NOT plain bit-replication
  // ((x<<3)|(x>>2)) — they differ for some codes (e.g. 5-bit 3 -> 25 vs 24).
  // Selecting indices against this palette is what makes the encoder agree
  // with what the GPU will actually sample.
  let r8 = (r * 527u + 23u) >> 6u;
  let g8 = (g * 259u + 33u) >> 6u;
  let b8 = (b * 527u + 23u) >> 6u;
  return vec3<f32>(vec3<u32>(r8, g8, b8)) / 255.0;
}

// Force 4-colour mode: c0 > c1 strictly.
fn order565(a: u32, b: u32) -> vec2<u32> {
  var c0 = a; var c1 = b;
  if (c0 == c1) {
    if (c1 > 0u) { c1 = c1 - 1u; } else { c0 = c0 + 1u; }
  } else if (c0 < c1) {
    let t = c0; c0 = c1; c1 = t;
  }
  return vec2<u32>(c0, c1);
}

// One projection pass against the decoded endpoints of (c0,c1): levels
// L = 0..3 along p0→p1 (palette = p0, p0+⅓d, p0+⅔d, p1 — colinear, evenly
// spaced, so rounding the projection IS the nearest-entry search), the
// packed indices, the block's squared error, and the projection MOMENTS a
// refit needs: ΣL, ΣL², Σu, ΣL·u (u = v − p0). Level → BC1 index: 0→0
// (c0), 1→2 (⅔c0+⅓c1), 2→3, 3→1 (c1); as a packed LUT: (0x78 >> 2L) & 3.
struct Moments { sL: f32, sLL: f32, sU: vec3<f32>, sLu: vec3<f32>, indices: u32, err: f32 };
fn project(m: ptr<function, Moments>, v: vec3<f32>, p0: vec3<f32>, dir: vec3<f32>, inv: f32, k: u32) {
  let u = v - p0;
  let L = clamp(floor(dot(u, dir) * inv + 0.5), 0.0, 3.0);
  (*m).sL = (*m).sL + L;
  (*m).sLL = (*m).sLL + L * L;
  (*m).sU = (*m).sU + u;
  (*m).sLu = (*m).sLu + L * u;
  // 2L read out of the float by the MAGIC trick (no u32() conversion).
  (*m).indices = (*m).indices | (((0x78u >> (bitcast<u32>(L * 2.0 + MAGIC) & 7u)) & 3u) << (k * 2u));
  let e = u - L * (1.0 / 3.0) * dir;
  (*m).err = (*m).err + dot(e, e);
}
// Unrolled over constant texel indices (see bc1_fast_f16.wgsl).
fn moments(pix: ptr<function, array<vec3<f32>, 16>>, c0: u32, c1: u32) -> Moments {
  let p0 = from565(c0);
  let dir = from565(c1) - p0;
  let inv = 3.0 / dot(dir, dir);
  var out = Moments(0.0, 0.0, vec3<f32>(0.0), vec3<f32>(0.0), 0u, 0.0);
  project(&out, (*pix)[0], p0, dir, inv, 0u);
  project(&out, (*pix)[1], p0, dir, inv, 1u);
  project(&out, (*pix)[2], p0, dir, inv, 2u);
  project(&out, (*pix)[3], p0, dir, inv, 3u);
  project(&out, (*pix)[4], p0, dir, inv, 4u);
  project(&out, (*pix)[5], p0, dir, inv, 5u);
  project(&out, (*pix)[6], p0, dir, inv, 6u);
  project(&out, (*pix)[7], p0, dir, inv, 7u);
  project(&out, (*pix)[8], p0, dir, inv, 8u);
  project(&out, (*pix)[9], p0, dir, inv, 9u);
  project(&out, (*pix)[10], p0, dir, inv, 10u);
  project(&out, (*pix)[11], p0, dir, inv, 11u);
  project(&out, (*pix)[12], p0, dir, inv, 12u);
  project(&out, (*pix)[13], p0, dir, inv, 13u);
  project(&out, (*pix)[14], p0, dir, inv, 14u);
  project(&out, (*pix)[15], p0, dir, inv, 15u);
  return out;
}

// One least-squares refit from moments (b = L/3, a = 1 − b):
//   sBB = ΣL²/9   sAB = ΣL/3 − ΣL²/9   sAA = 16 − 2ΣL/3 + ΣL²/9
//   Σb·u = ΣL·u/3   Σa·u = Σu − Σb·u
// clamped to [lim_lo, lim_hi], re-quantised and ordered. Returns (c0, c1)
// unchanged when every pixel sits on ONE level (16·ΣL² == (ΣL)², singular).
fn solve(m: Moments, c0: u32, c1: u32, lim_lo: vec3<f32>, lim_hi: vec3<f32>) -> vec2<u32> {
  if (16.0 * m.sLL == m.sL * m.sL) { return vec2<u32>(c0, c1); }
  let sBB = m.sLL * (1.0 / 9.0);
  let sAB = m.sL * (1.0 / 3.0) - sBB;
  let sAA = 16.0 - m.sL * (2.0 / 3.0) + sBB;
  let det = sAA * sBB - sAB * sAB;
  let p0 = from565(c0);
  let sBu = m.sLu * (1.0 / 3.0);
  let sAu = m.sU - sBu;
  let e0 = clamp(p0 + (sBB * sAu - sAB * sBu) / det, lim_lo, lim_hi);
  let e1 = clamp(p0 + (sAA * sBu - sAB * sAu) / det, lim_lo, lim_hi);
  return order565(to565(e0), to565(e1));
}

// Solid-colour channel code: the pair (a, b) of \`bits\`-bit codes whose ⅔/⅓
// interpolant (2·dec(a) + dec(b))/3 — palette index 2 — lands nearest v
// (8-bit units). See bc1_fast_f16.wgsl.
fn solid_pair(v: f32, bits: u32) -> vec2<u32> {
  let maxc = (1u << bits) - 1u;
  let q = min(u32(v * f32(maxc) / 255.0), maxc - 1u);
  var x: f32; var y: f32;
  if (bits == 5u) {
    x = f32((q * 527u + 23u) >> 6u);
    y = f32(((q + 1u) * 527u + 23u) >> 6u);
  } else {
    x = f32((q * 259u + 33u) >> 6u);
    y = f32(((q + 1u) * 259u + 33u) >> 6u);
  }
  var best = vec2<u32>(q, q);
  var be = abs(x - v);
  let c1 = (2.0 * x + y) / 3.0;
  if (abs(c1 - v) < be) { be = abs(c1 - v); best = vec2<u32>(q, q + 1u); }
  let c2 = (x + 2.0 * y) / 3.0;
  if (abs(c2 - v) < be) { be = abs(c2 - v); best = vec2<u32>(q + 1u, q); }
  if (abs(y - v) < be) { best = vec2<u32>(q + 1u, q + 1u); }
  return best;
}

// Principal colour axis via covariance power-iteration, seeded with the bbox
// diagonal. Returns a unit axis, or vec3(0) for a degenerate (constant)
// block. The bbox diagonal alone is sign-blind and points across
// anti-correlated data (normal maps, hue edges) instead of along it.
fn principal_axis(
  pixels: ptr<function, array<vec3<f32>, 16>>,
  mean: vec3<f32>,
  seed: vec3<f32>,
) -> vec3<f32> {
  // Symmetric 3x3 covariance, stored as its three rows.
  var c0v = vec3<f32>(0.0);
  var c1v = vec3<f32>(0.0);
  var c2v = vec3<f32>(0.0);
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let d = (*pixels)[k] - mean;
    c0v = c0v + d.x * d;
    c1v = c1v + d.y * d;
    c2v = c2v + d.z * d;
  }
  var v = seed;
  var len = length(v);
  if (len < 1e-9) { return vec3<f32>(0.0); }
  v = v / len;
  for (var iter: u32 = 0u; iter < 8u; iter = iter + 1u) {
    let nv = vec3<f32>(dot(c0v, v), dot(c1v, v), dot(c2v, v));
    len = length(nv);
    if (len < 1e-12) { return vec3<f32>(0.0); }
    v = nv / len;
  }
  return v;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let bx = gid.x;
  let by = gid.y;
  let block_index = by * params.blocks_x + bx;

  let base = vec2<i32>(i32(bx) * 4, i32(by) * 4);
  let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  var pixels: array<vec3<f32>, 16>;
  var bb_min = vec3<f32>(1.0, 1.0, 1.0);
  var bb_max = vec3<f32>(0.0, 0.0, 0.0);
  var mean = vec3<f32>(0.0);
  var gd = 0.0;

  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let lx = i32(i & 3u);
    let ly = i32(i >> 2u);
    // Clamp to edge for non-multiple-of-4 textures.
    let p  = min(base + vec2<i32>(lx, ly), max_xy);
    let c  = textureLoad(src_tex, p, 0).rgb;
    pixels[i] = c;
    bb_min = min(bb_min, c);
    bb_max = max(bb_max, c);
    mean = mean + c;
    gd = max(gd, max(abs(c.x - c.y), abs(c.x - c.z)));
  }
  mean = mean * (1.0 / 16.0);
  // Exactly-gray blocks free the refit from the bbox clamp (no hue to
  // protect; smooth gradients want endpoints outside the data range) —
  // see bc1_fast_f16.wgsl.
  let gray = gd == 0.0;
  let lim_lo = select(bb_min, vec3<f32>(0.0), gray);
  let lim_hi = select(bb_max, vec3<f32>(1.0), gray);

  // Near-flat blocks (every channel within 3 levels): solid colour at the
  // block mean, per channel the endpoint pair whose ⅔/⅓ interpolant lands
  // nearest; they share the index pass below and skip the seed + refits.
  let span = bb_max - bb_min;
  let flat = max(max(span.x, span.y), span.z) <= 3.0 / 255.0;
  var c0: u32;
  var c1: u32;
  if (flat) {
    let m8 = mean * 255.0;
    let pr = solid_pair(m8.x, 5u);
    let pg = solid_pair(m8.y, 6u);
    let pb = solid_pair(m8.z, 5u);
    let s0 = (pr.x << 11u) | (pg.x << 5u) | pb.x;
    let s1 = (pr.y << 11u) | (pg.y << 5u) | pb.y;
    c0 = max(s0, s1);
    c1 = min(s0, s1);
  } else {
    // Seed endpoints from the block's principal colour axis at the exact
    // projection extents, inset by ~half a 565 cell along the axis
    // (stb_dxt heuristic). Degenerate blocks keep the inset-bbox seed.
    var seed_hi: vec3<f32>;
    var seed_lo: vec3<f32>;
    let axis = principal_axis(&pixels, mean, bb_max - bb_min);
    if (dot(axis, axis) > 0.0) {
      var t_min: f32 = 1e30;
      var t_max: f32 = -1e30;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pixels[k] - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      let pad = (t_max - t_min) / 16.0;
      seed_hi = clamp(mean + (t_max - pad) * axis, vec3<f32>(0.0), vec3<f32>(1.0));
      seed_lo = clamp(mean + (t_min + pad) * axis, vec3<f32>(0.0), vec3<f32>(1.0));
    } else {
      let inset = (bb_max - bb_min) / 16.0;
      seed_hi = clamp(bb_max - inset, vec3<f32>(0.0), vec3<f32>(1.0));
      seed_lo = clamp(bb_min + inset, vec3<f32>(0.0), vec3<f32>(1.0));
    }
    let seed = order565(to565(seed_hi), to565(seed_lo));
    c0 = seed.x;
    c1 = seed.y;
  }

  // Projection pass on the seed, then up to two least-squares refit rounds
  // (solve() off the previous pass's moments), each re-projected and
  // accepted only if the block error drops — the refit minimises a
  // continuous objective and can lose after 565 quantisation. Equal flat
  // codes encode the colour itself: index 0 (opaque in either mode).
  var indices = 0u;
  if (c0 != c1) {
    var cur = moments(&pixels, c0, c1);
    for (var it: u32 = 0u; it < select(2u, 0u, flat); it = it + 1u) {
      let cand = solve(cur, c0, c1, lim_lo, lim_hi);
      if (cand.x == c0 && cand.y == c1) { break; }
      let nxt = moments(&pixels, cand.x, cand.y);
      if (nxt.err >= cur.err) { break; }
      c0 = cand.x;
      c1 = cand.y;
      cur = nxt;
    }
    indices = cur.indices;
  }

  let out = block_index * 2u;
  dst[out]      = c0 | (c1 << 16u);
  dst[out + 1u] = indices;
}
`,Fl=`// bc1 encoder — f16 variant (requires the shader-f16 feature).
//
// BC1 quantises endpoints to RGB565 anyway, so nothing here needs f32
// precision except the refit sums (see moments()). Same algorithm as the
// f32 fallback in bc1.wgsl:
//
//   1. NEAR-FLAT blocks (every channel within 3 levels) take a solid colour
//      at the block mean: per channel the endpoint pair whose ⅔/⅓
//      interpolant lands nearest (solid_pair — the stb_dxt single-colour
//      idea). Direct 565 quantisation is up to 4 levels off on R/B there,
//      and a line fit has nothing to fit. +0.05..3.9 dB on content with
//      flat regions (displacement/AO maps, UI, the normal card).
//   2. Otherwise a principal-axis endpoint seed (covariance power
//      iteration; inset bbox on degenerate blocks), inset by ~half a 565
//      cell (stb_dxt heuristic), quantised to 565 in 4-colour mode (c0 > c1).
//   3. Projection passes: every pixel's level is the rounded projection
//      onto the decoded-endpoint line (the 4 palette entries are colinear
//      and evenly spaced, so that IS the nearest entry), packed as indices
//      on the fly, with the block error and projection MOMENTS accumulated.
//   4. Up to TWO least-squares refit rounds solved from those moments
//      (solve()), each re-projected and accepted only if the block error
//      drops. The moments replace the full normal-equation sums a refit
//      used to accumulate per pixel (the refit rounds were ~60% of the
//      kernel): −10..15% GPU on non-flat content at equal quality.
//
// The host selects this module only when the device reports shader-f16,
// falling back to bc1.wgsl otherwise.
enable f16;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
alias h = f16;
alias h3 = vec3<f16>;
// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

// Packed in float (r·2048 + g·32 + b, exact), then ONE conversion (−2% GPU
// over three u32() conversions).
fn to565(c: h3) -> u32 {
  let q = clamp(floor(c * h3(31.0, 63.0, 31.0) + h(0.5)), h3(0.0), h3(31.0, 63.0, 31.0));
  return bitcast<u32>(dot(vec3<f32>(q), vec3<f32>(2048.0, 32.0, 1.0)) + MAGIC) ^ MAGIC_BITS;
}

// Decode a 565 endpoint to [0,1]: (x*527+23)>>6 (6-bit: 259/33) —
// round-to-nearest scaling, matching bc1_ref.ts / bc1.wgsl and typical
// hardware decoders. Exact in u32 integer math (f16 could not evaluate the
// products exactly).
fn from565(c: u32) -> h3 {
  let r = (c >> 11u) & 31u;
  let g = (c >> 5u) & 63u;
  let b = c & 31u;
  let r8 = (r * 527u + 23u) >> 6u;
  let g8 = (g * 259u + 33u) >> 6u;
  let b8 = (b * 527u + 23u) >> 6u;
  return h3(vec3<f32>(vec3<u32>(r8, g8, b8))) * h(1.0 / 255.0);
}

// Force 4-colour mode: c0 > c1 strictly.
fn order565(a: u32, b: u32) -> vec2<u32> {
  var c0 = a; var c1 = b;
  if (c0 == c1) {
    if (c1 > 0u) { c1 = c1 - 1u; } else { c0 = c0 + 1u; }
  } else if (c0 < c1) {
    let t = c0; c0 = c1; c1 = t;
  }
  return vec2<u32>(c0, c1);
}

// Projection MOMENTS against the decoded endpoints of (c0, c1): levels
// L = 0..3 along p0→p1 (the rounded projection — the palette is colinear
// and evenly spaced, so that IS the nearest entry), their BC1 indices, and
// ΣL, ΣL² (exact small integers), Σu, ΣL·u (u = v − p0, f32: the f16 block
// mean is off by up to ~½ level — its running sum reaches ~8, where f16's
// ulp is a whole level — which skews the closed-form solve by several
// levels) — plus the block's exact squared error against this palette.
// Level → BC1 index: 0→0 (c0), 1→2, 2→3, 3→1 (c1); packed LUT
// (0x78 >> 2L) & 3, with 2L read out of the float by the MAGIC trick (a
// u32(L) conversion per texel cost ~5% GPU).
struct Moments { sL: f32, sLL: f32, sU: vec3<f32>, sLu: vec3<f32>, indices: u32, err: f32 };
struct MomAcc { sL: f16, sLL: f16, err: f16, sU: vec3<f32>, sLu: vec3<f32>, indices: u32 };
fn project(a: ptr<function, MomAcc>, v: h3, p0: h3, dir: h3, inv: f16, k: u32) {
  let u = v - p0;
  let L = clamp(floor(dot(u, dir) * inv + h(0.5)), h(0.0), h(3.0));
  (*a).sL = (*a).sL + L;
  (*a).sLL = (*a).sLL + L * L;
  let uf = vec3<f32>(u);
  (*a).sU = (*a).sU + uf;
  (*a).sLu = (*a).sLu + f32(L) * uf;
  (*a).indices = (*a).indices | (((0x78u >> (bitcast<u32>(f32(L) * 2.0 + MAGIC) & 7u)) & 3u) << (k * 2u));
  let e = u - L * h(1.0 / 3.0) * dir;
  (*a).err = (*a).err + dot(e, e);
}
// Unrolled over constant texel indices: a pix[k] loop kept the array in
// indexable memory (−3.5% GPU unrolled; the f16/f32 sums then reassociate
// differently, moving ~0.5% of blocks by ±0.001 dB).
fn moments(pix: ptr<function, array<h3, 16>>, c0: u32, c1: u32) -> Moments {
  let p0 = from565(c0);
  let dir = from565(c1) - p0;
  let inv = h(3.0) / dot(dir, dir);
  var a = MomAcc(h(0.0), h(0.0), h(0.0), vec3<f32>(0.0), vec3<f32>(0.0), 0u);
  project(&a, (*pix)[0], p0, dir, inv, 0u);
  project(&a, (*pix)[1], p0, dir, inv, 1u);
  project(&a, (*pix)[2], p0, dir, inv, 2u);
  project(&a, (*pix)[3], p0, dir, inv, 3u);
  project(&a, (*pix)[4], p0, dir, inv, 4u);
  project(&a, (*pix)[5], p0, dir, inv, 5u);
  project(&a, (*pix)[6], p0, dir, inv, 6u);
  project(&a, (*pix)[7], p0, dir, inv, 7u);
  project(&a, (*pix)[8], p0, dir, inv, 8u);
  project(&a, (*pix)[9], p0, dir, inv, 9u);
  project(&a, (*pix)[10], p0, dir, inv, 10u);
  project(&a, (*pix)[11], p0, dir, inv, 11u);
  project(&a, (*pix)[12], p0, dir, inv, 12u);
  project(&a, (*pix)[13], p0, dir, inv, 13u);
  project(&a, (*pix)[14], p0, dir, inv, 14u);
  project(&a, (*pix)[15], p0, dir, inv, 15u);
  var out: Moments;
  out.sU = a.sU;
  out.sLu = a.sLu;
  out.indices = a.indices;
  out.err = f32(a.err);
  out.sL = f32(a.sL);
  out.sLL = f32(a.sLL);
  return out;
}

// One least-squares refit from moments: every normal-equation sum is an
// O(1) function of them (b = L/3, a = 1 − b)
//   sBB = ΣL²/9   sAB = ΣL/3 − ΣL²/9   sAA = 16 − 2ΣL/3 + ΣL²/9
//   Σb·u = ΣL·u/3   Σa·u = Σu − Σb·u
// solved in f32 for endpoints relative to p0, clamped to [lim_lo, lim_hi]
// (the block bbox, except exactly-gray blocks — see the load pass: on
// multi-cluster blocks the unconstrained solve extrapolates outside the
// block's colours and the clamp would bend the hue), re-quantised and
// ordered for 4-colour mode. Returns (c0, c1) unchanged when every pixel
// sits on ONE level — then 16·ΣL² == (ΣL)² exactly and the system is
// singular.
fn solve(m: Moments, c0: u32, c1: u32, lim_lo: h3, lim_hi: h3) -> vec2<u32> {
  if (16.0 * m.sLL == m.sL * m.sL) { return vec2<u32>(c0, c1); }
  let sBB = m.sLL * (1.0 / 9.0);
  let sAB = m.sL * (1.0 / 3.0) - sBB;
  let sAA = 16.0 - m.sL * (2.0 / 3.0) + sBB;
  let det = sAA * sBB - sAB * sAB;
  let p0 = vec3<f32>(from565(c0));
  let sBu = m.sLu * (1.0 / 3.0);
  let sAu = m.sU - sBu;
  let e0 = clamp(p0 + (sBB * sAu - sAB * sBu) / det, vec3<f32>(lim_lo), vec3<f32>(lim_hi));
  let e1 = clamp(p0 + (sAA * sBu - sAB * sAu) / det, vec3<f32>(lim_lo), vec3<f32>(lim_hi));
  return order565(to565(h3(e0)), to565(h3(e1)));
}

// Solid-colour channel code: the pair (a, b) of \`bits\`-bit codes whose ⅔/⅓
// interpolant (2·dec(a) + dec(b))/3 — palette index 2 — lands nearest v
// (8-bit units). With a == b it's a plain endpoint; straddling pairs reach
// the ~2.7-level sub-steps between codes that direct quantisation (steps of
// ~8 levels at 5 bits) cannot.
fn solid_pair(v: f32, bits: u32) -> vec2<u32> {
  let maxc = (1u << bits) - 1u;
  let q = min(u32(v * f32(maxc) / 255.0), maxc - 1u);
  var x: f32; var y: f32;
  if (bits == 5u) {
    x = f32((q * 527u + 23u) >> 6u);
    y = f32(((q + 1u) * 527u + 23u) >> 6u);
  } else {
    x = f32((q * 259u + 33u) >> 6u);
    y = f32(((q + 1u) * 259u + 33u) >> 6u);
  }
  var best = vec2<u32>(q, q);
  var be = abs(x - v);
  let c1 = (2.0 * x + y) / 3.0;
  if (abs(c1 - v) < be) { be = abs(c1 - v); best = vec2<u32>(q, q + 1u); }
  let c2 = (x + 2.0 * y) / 3.0;
  if (abs(c2 - v) < be) { be = abs(c2 - v); best = vec2<u32>(q + 1u, q); }
  if (abs(y - v) < be) { best = vec2<u32>(q + 1u, q + 1u); }
  return best;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  var pix: array<h3, 16>;
  var mn = h3(1.0);
  var mxv = h3(0.0);
  var mean = h3(0.0);
  var gd = h(0.0);
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let p = min(base + vec2<i32>(i32(i & 3u), i32(i >> 2u)), mx);
    let px = h3(textureLoad(src_tex, p, 0).rgb);
    pix[i] = px; mn = min(mn, px); mxv = max(mxv, px);
    mean = mean + px;
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }
  mean = mean * h(1.0 / 16.0);
  // Exactly-gray blocks free the refit from the bbox clamp below: a gray
  // block has no hue to bend (the clamp's whole purpose), and on smooth
  // gradients the LSQ optimum often lies OUTSIDE the data range — endpoints
  // spread wider than the block so the 1/3-2/3 interpolants land on the
  // values. Same rationale as the BC5 scalar channels (+0.32 dB there).
  let gray = gd == h(0.0);
  let lim_lo = select(mn, h3(0.0), gray);
  let lim_hi = select(mxv, h3(1.0), gray);

  // NEAR-FLAT blocks (every channel within 3 levels) take a solid colour
  // at the block mean: per channel the endpoint pair whose ⅔/⅓ interpolant
  // lands nearest (see solid_pair). A line fit has nothing to fit there,
  // and direct 565 quantisation is up to 4 levels off on R/B. They share
  // the index pass below (pixels ±1 level off the mean may sit closer to
  // an endpoint than to the interpolant) and skip the PCA seed and refits.
  let span = mxv - mn;
  let flat = max(max(span.x, span.y), span.z) <= h(3.0 / 255.0);
  var c0: u32;
  var c1: u32;
  if (flat) {
    let m8 = vec3<f32>(mean) * 255.0;
    let pr = solid_pair(m8.x, 5u);
    let pg = solid_pair(m8.y, 6u);
    let pb = solid_pair(m8.z, 5u);
    let s0 = (pr.x << 11u) | (pg.x << 5u) | pb.x;
    let s1 = (pr.y << 11u) | (pg.y << 5u) | pb.y;
    // c0 > c1 keeps 4-colour mode (index 2 = ⅔·c0 + ⅓·c1; swapped, the
    // same colour is index 3). Equal codes encode the colour itself.
    c0 = max(s0, s1);
    c1 = min(s0, s1);
  } else {
    // Seed endpoints from the block's principal colour axis (covariance
    // power-iteration, seeded with the bbox diagonal). The bbox diagonal is
    // sign-blind: on anti-correlated channels (normal maps, hue edges) it
    // points across the data instead of along it, the projection indices
    // come out garbage, and the LSQ refit — which fits endpoints GIVEN
    // those indices — can't recover. Deviations are pre-scaled ×16 so
    // covariance entries for shallow blocks stay in f16's normal range
    // (span ~1/255 → d² ≈ 1e-3) while full-range sums stay ≤4096; the
    // iteration renormalises by the max component (a plain length() of the
    // matvec output could overflow f16), so only the direction survives.
    var seed_hi: h3;
    var seed_lo: h3;
    var c0v = h3(0.0);
    var c1v = h3(0.0);
    var c2v = h3(0.0);
    for (var k: u32 = 0u; k < 16u; k = k + 1u) {
      let d = (pix[k] - mean) * h(16.0);
      c0v = c0v + d.x * d;
      c1v = c1v + d.y * d;
      c2v = c2v + d.z * d;
    }
    var axis = mxv - mn;
    var axis_ok = true;
    for (var it: u32 = 0u; it < 4u; it = it + 1u) {
      let nv = h3(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), abs(nv.z));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      var t_min = h(4.0);
      var t_max = h(-4.0);
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pix[k] - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      // Inset along the axis by ~half a 565 cell (stb_dxt heuristic,
      // matching the degenerate-case bbox inset below).
      let pad = (t_max - t_min) * h(1.0 / 16.0);
      seed_hi = clamp(mean + (t_max - pad) * axis, h3(0.0), h3(1.0));
      seed_lo = clamp(mean + (t_min + pad) * axis, h3(0.0), h3(1.0));
    } else {
      // Degenerate block: inset bbox seed.
      let inset = (mxv - mn) * h(1.0 / 16.0);
      seed_hi = clamp(mxv - inset, h3(0.0), h3(1.0));
      seed_lo = clamp(mn + inset, h3(0.0), h3(1.0));
    }
    let seed = order565(to565(seed_hi), to565(seed_lo));
    c0 = seed.x;
    c1 = seed.y;
  }

  // Projection pass on the seed, then up to two refit rounds (solve() off
  // the previous pass's moments), each re-projected and accepted only if
  // the block error drops — the refit minimises a continuous objective and
  // can lose after 565 quantisation. Flat blocks keep their solid pair
  // (equal codes: the colour itself, index 0 — opaque in either mode).
  var indices = 0u;
  if (c0 != c1) {
    var cur = moments(&pix, c0, c1);
    for (var it: u32 = 0u; it < select(2u, 0u, flat); it = it + 1u) {
      let cand = solve(cur, c0, c1, lim_lo, lim_hi);
      if (cand.x == c0 && cand.y == c1) { break; }
      let nxt = moments(&pix, cand.x, cand.y);
      if (nxt.err >= cur.err) { break; }
      c0 = cand.x;
      c1 = cand.y;
      cur = nxt;
    }
    indices = cur.indices;
  }

  let o = bi * 2u;
  dst[o] = c0 | (c1 << 16u);
  dst[o + 1u] = indices;
}
`,Il=class extends Nl{static requiredFeature=xl.BC;static textureFormats=[$.BC1,$.BC1_SRGB];get label(){return`bc1`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return Pl}wgslSourceFastF16(){return Fl}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc1-rgba-unorm-srgb`:`bc1-rgba-unorm`}},Ll=`// BC4 (RGTC1) compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block of the source's R channel into
// an 8-byte BC4 block written as 2 x u32 into the destination storage
// buffer. This is the f32 fallback; bc4_fast_f16.wgsl is the same algorithm
// and is preferred when the device reports shader-f16.
//
// BC4 block (8 bytes):
//   byte 0     : red0 (8-bit endpoint)
//   byte 1     : red1 (8-bit endpoint)
//   bytes 2..7 : 16 × 3-bit indices, LSB-first, pixel 0 at bit 0
//
// We always produce the 6-interpolation mode (red0 > red1). The algorithm is
// the single-channel half of bc5.wgsl — a BC4 block is byte-identical to the
// R half of the BC5 block for the same texels (see bc5_fast_f16.wgsl for the
// full notes):
//   • seed at the extremes (spans ≤ 7: a lossless 7-wide window); pass-1
//     levels come from that range inset by ~5.5/256 of the span and
//     accumulate MOMENTS (ΣL, ΣL², Σd, ΣL·d with d = v − r0);
//   • refit = the least-squares line through those levels straight off the
//     moments (den = 16ΣL² − (ΣL)² = 0 keeps the seed);
//   • pass 2 derives the levels once, against the refit endpoints, then an
//     offset round shifts both endpoints by the rounded mean residual;
//   • the 16 texel reads are 4 textureGather fetches through a clamp-to-edge
//     sampler, byte-identical to per-texel loads;
//   • 3-bit levels pack as Σ L·8^k in f32 (exact below 2^24), then one SWAR
//     level → BC4 index map (0→0, 7→1, L→L+1) per 24-bit word.
// Values are kept in the [0,255] f32 domain throughout.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order (w=(0,0) z=(1,0) x=(0,1)
  // y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2)). Interior blocks read via 4
  // gathers normalised by the PHYSICAL (padded) texture size; blocks
  // straddling the source edge of a non-multiple-of-4 image fall back to
  // per-texel loads clamped to the last real texel.
  var v: array<vec4<f32>, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    v[0] = textureGather(0, src_tex, smp, cc) * 255.0;
    v[1] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0;
    v[2] = textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0;
    v[3] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0;
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    v[0] = load_quad(base + vec2<i32>(0, 0), mx) * 255.0;
    v[1] = load_quad(base + vec2<i32>(2, 0), mx) * 255.0;
    v[2] = load_quad(base + vec2<i32>(0, 2), mx) * 255.0;
    v[3] = load_quad(base + vec2<i32>(2, 2), mx) * 255.0;
  }
  let mn = min(min(v[0], v[1]), min(v[2], v[3]));
  let mxv = max(max(v[0], v[1]), max(v[2], v[3]));
  let vmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let vmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));

  // Seed endpoints at the extremes (round-to-nearest, the same rule the CPU
  // reference uses); spans ≤ 7 (incl. flat blocks) seed a 7-wide window
  // instead — lossless, and the refit keeps it.
  let vhi = clamp(floor(vmax + 0.5), 0.0, 255.0);
  let vlo = clamp(floor(vmin + 0.5), 0.0, 255.0);
  let small = vhi - vlo <= 7.0;
  let r1f = select(vlo, min(vlo, 248.0), small);
  let r0f = select(vhi, r1f + 7.0, small);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span:
  // scale ×7.3125/7, offset ½ − 0.15625 (exact dyadic constants).
  let scale = 7.3125 / (r1f - r0f);

  // Pass 1 — MOMENTS only. t = d·scale ∈ [0,7.3125] (the seed covers the
  // data), L = floor(t + 11/32) ∈ [0,7], no clamp.
  var sL = 0.0; var sLL = 0.0; var sd = 0.0; var sLd = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = v[q] - r0f;
    let L = floor(d * scale + 0.34375);
    sL = sL + dot(L, vec4<f32>(1.0));
    sLL = sLL + dot(L, L);
    sd = sd + dot(d, vec4<f32>(1.0));
    sLd = sLd + dot(L, d);
  }

  // Refit: least-squares line v ≈ r0 + α + β·L through the pass-1 levels;
  // den = 0 ⟺ every pixel on one level — keep the seed then. Endpoints
  // clamp to [0,255], NOT the block's value range.
  let den = 16.0 * sLL - sL * sL;
  let beta = (16.0 * sLd - sL * sd) / den;
  let e0 = r0f + (sd - beta * sL) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, 0.0, 255.0) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, 0.0, 255.0) + 0.5);
  let acc = (den > 0.0) & (q0f > q1f);
  let n0f = select(r0f, q0f, acc);
  let n1f = select(r1f, q1f, acc);

  // Pass 2 — levels against the refit endpoints, packed as Σ L·8^k
  // (A = pixels 0..7, B = pixels 8..15), plus ΣL for the offset round.
  let sc2 = 7.0 / (n1f - n0f);
  var pk = vec2<f32>(0.0);
  var sL2 = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let L = clamp(floor((v[q] - n0f) * sc2 + 0.5), vec4<f32>(0.0), vec4<f32>(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let p = dot(L, w);
    pk = pk + vec2<f32>(select(p, 0.0, hi), select(0.0, p, hi));
    sL2 = sL2 + dot(L, vec4<f32>(1.0));
  }

  // Offset round: shift both endpoints by the rounded mean residual of the
  // shipped levels (never worse on those indices, under any decoder).
  let res = sd + 16.0 * (r0f - n0f) - (n1f - n0f) * sL2 * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -n1f, 255.0 - n0f);
  let m0 = fu(n0f + sh);
  let m1 = fu(n1f + sh);
  let iA = lvl_to_idx(u32(pk.x));
  let iB = lvl_to_idx(u32(pk.y));

  // BC4 block = 2 endpoint bytes + 48 index bits = 2 u32s.
  let o = bi * 2u;
  dst[o] = m0 | (m1 << 8u) | (iA << 16u);
  dst[o + 1u] = (iA >> 16u) | (iB << 8u);
}
`,Rl=`// bc4 "fast" encoder — f16 variant (requires the shader-f16 feature).
// One BC4 (RGTC1) block per 4×4 tile, from the source's R channel: the
// single-channel half of bc5_fast_f16.wgsl — same seed, same refit, same
// offset round, so a BC4 block is byte-identical to the R half of the BC5
// block for the same texels. See that file for the full notes and
// measurements; in short:
//
//   • The 8-entry palette in 6-interpolation mode is colinear and evenly
//     spaced from r0 to r1, so the nearest entry is the rounded projection
//     of v onto the r0→r1 axis.
//   • Math runs in the exact-integer [0,255] f16 domain.
//   • The 16 texel reads are 4 textureGather fetches for interior blocks;
//     blocks straddling the source edge of a non-multiple-of-4 image use
//     clamped per-texel loads (the upload pads the texture with zeros).
//   • SEED: endpoints at the extremes, pass-1 levels assigned against that
//     range inset by ~5.5/256 of the span (scale ×7.3125/7, offset 11/32).
//     Spans ≤ 7 (incl. flat blocks) seed a 7-wide window instead, whose
//     levels land on every integer the block holds: lossless.
//   • Pass 1 accumulates the moments ΣL, ΣL², Σd, ΣL·d (d = v − r0); the
//     refit is the least-squares line through those levels, accepted
//     whenever it stays in 6-interpolation mode.
//   • Pass 2 derives the shipped levels against the refit endpoints, then
//     an offset round shifts both endpoints by the rounded mean residual.
//   • 3-bit indices are packed as float (Σ L·8^k, exact below 2^24) and
//     mapped level → BC4 index with SWAR bit tricks.
//
// The host selects this module only when the device reports shader-f16,
// falling back to bc4.wgsl otherwise.
enable f16;
alias h = f16;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order: component w=(0,0)
  // z=(1,0) x=(0,1) y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2). ×255 then f16
  // lands every value on an exact integer.
  var v: array<h4, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    v[0] = h4(textureGather(0, src_tex, smp, cc) * 255.0);
    v[1] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0);
    v[2] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0);
    v[3] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    v[0] = h4(load_quad(base + vec2<i32>(0, 0), mx) * 255.0);
    v[1] = h4(load_quad(base + vec2<i32>(2, 0), mx) * 255.0);
    v[2] = h4(load_quad(base + vec2<i32>(0, 2), mx) * 255.0);
    v[3] = h4(load_quad(base + vec2<i32>(2, 2), mx) * 255.0);
  }
  let mn = min(min(v[0], v[1]), min(v[2], v[3]));
  let mxv = max(max(v[0], v[1]), max(v[2], v[3]));
  let vmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let vmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));

  // Seed endpoints at the exact extremes; spans ≤ 7 (incl. flat blocks)
  // seed a 7-wide window instead — lossless, and the refit keeps it.
  let small = vmax - vmin <= h(7.0);
  let r1 = fu(f32(select(vmin, min(vmin, h(248.0)), small)));
  let r0 = select(fu(f32(vmax)), r1 + 7u, small);

  let r0h = h(f32(r0));
  let dirf = f32(r1) - f32(r0);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span.
  let scale = h(7.3125 / dirf);

  // Pass 1 — t = d·scale ∈ [0,7.3125] by construction (seed covers the
  // data), so L = floor(t + 11/32) ∈ [0,7] needs no clamp.
  var sL = h(0.0); var sLL = h(0.0); var sd = 0.0; var sLd = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = v[q] - r0h;
    let L = floor(d * scale + h(0.34375));
    sL = sL + dot(L, h4(1.0)); sLL = sLL + dot(L, L);
    sd = sd + f32(dot(d, h4(1.0)));
    sLd = sLd + dot(vec4<f32>(L), vec4<f32>(d));
  }

  // Refit in f32: least-squares line v ≈ r0 + α + β·L through the pass-1
  // levels. den = 0 ⟺ every pixel on one level — keep the seed then.
  let sLf = f32(sL);
  let den = 16.0 * f32(sLL) - sLf * sLf;
  let beta = (16.0 * sLd - sLf * sd) / den;
  let e0 = f32(r0) + (sd - beta * sLf) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, 0.0, 255.0) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, 0.0, 255.0) + 0.5);
  let acc = (den > 0.0) & (q0f > q1f);
  let n0 = select(r0, fu(q0f), acc);
  let n1 = select(r1, fu(q1f), acc);

  // Pass 2 — levels against the FINAL endpoints, accumulated as 3-bit
  // fields in f32 (Σ L·8^k ≤ 2^24 − 1, exact): A = pixels 0..7, B = 8..15.
  let n0h = h(f32(n0));
  let sc2 = h(7.0 / (f32(n1) - f32(n0)));
  var pk = vec2<f32>(0.0);
  var sLq = h(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let L = clamp(floor((v[q] - n0h) * sc2 + h(0.5)), h4(0.0), h4(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let p = dot(vec4<f32>(L), w);
    pk = pk + vec2<f32>(select(p, 0.0, hi), select(0.0, p, hi));
    sLq = sLq + dot(L, h4(1.0));
  }
  // Offset round: shift both endpoints by the rounded mean residual.
  let n0f = f32(n0);
  let res = sd + 16.0 * (f32(r0) - n0f) - (f32(n1) - n0f) * f32(sLq) * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -f32(n1), 255.0 - n0f);
  let m0 = fu(n0f + sh);
  let m1 = fu(f32(n1) + sh);
  let iA = lvl_to_idx(u32(pk.x));
  let iB = lvl_to_idx(u32(pk.y));

  // BC4 block = 2 endpoint bytes + 48 index bits = 2 u32s.
  let o = bi * 2u;
  dst[o] = m0 | (m1 << 8u) | (iA << 16u);
  dst[o + 1u] = (iA >> 16u) | (iB << 8u);
}
`,zl=class extends Nl{static requiredFeature=xl.BC;static textureFormats=[$.BC4];get label(){return`bc4`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return Ll}wgslSourceFastF16(){return Rl}gpuTextureFormat(){return`bc4-r-unorm`}},Bl=`// BC5 (RGTC2) compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into a 16-byte BC5 block
// written as 4 x u32 into the destination storage buffer. This is the f32
// fallback; bc5_fast_f16.wgsl is the same algorithm and is preferred when
// the device reports shader-f16.
//
// BC5 = two BC4 blocks concatenated:
//   block bytes  0..7  : BC4 of R channel (normal.x for tangent-space normals)
//   block bytes  8..15 : BC4 of G channel (normal.y)
//
// Each BC4 half-block (8 bytes):
//   byte 0     : red0 (8-bit endpoint)
//   byte 1     : red1 (8-bit endpoint)
//   bytes 2..7 : 16 × 3-bit indices, LSB-first, pixel 0 at bit 0
//
// We always produce the 6-interpolation mode (red0 > red1). See \`bc4_ref.ts\`
// for the reference this encoder is validated against.
//
// Same algorithm as bc5_fast_f16.wgsl (see that file for the full notes):
//   • both channels processed in the same fused passes, texels held as
//     quad-major vec4s per channel (the gather layout);
//   • seed at the per-channel extremes (spans ≤ 7: a lossless 7-wide
//     window); pass-1 levels come from that range inset by ~5.5/256 of the
//     span and accumulate MOMENTS (ΣL, ΣL², Σd, ΣL·d with d = v − r0) — the
//     seed covers the data, so pass 1 needs no clamp;
//   • refit = the least-squares line through those levels straight off the
//     moments (den = 16ΣL² − (ΣL)² = 0 keeps the seed), both channels as
//     branch-free vec2 lanes;
//   • pass 2 derives the levels ONCE, against the refit endpoints — full
//     reprojection quality — then an offset round shifts both endpoints by
//     the rounded mean residual of those levels (never worse on them);
//   • the 16 texel reads are 8 textureGather fetches (4 quads × R,G)
//     through a clamp-to-edge sampler, byte-identical to per-texel loads;
//   • 3-bit levels pack as Σ L·8^k in f32 (exact below 2^24), then one
//     SWAR level → BC4 index map (0→0, 7→1, L→L+1) per 24-bit word.
// Values are kept in the [0,255] f32 domain throughout.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu2(x: vec2<f32>) -> vec2<u32> {
  return bitcast<vec2<u32>>(x + MAGIC) ^ vec2<u32>(MAGIC_BITS);
}

// Edge blocks: one quad's R and G from four clamped texel loads, in gather
// order (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
struct QuadRG {
  r: vec4<f32>,
  g: vec4<f32>,
};
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> QuadRG {
  let cx = textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0);
  let cy = textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0);
  let cz = textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0);
  let cw = textureLoad(src_tex, min(qo, mx), 0);
  return QuadRG(vec4<f32>(cx.r, cy.r, cz.r, cw.r), vec4<f32>(cx.g, cy.g, cz.g, cw.g));
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R and G as quad-major vec4s in gather order (w=(0,0) z=(1,0)
  // x=(0,1) y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2)). Interior blocks read
  // via 8 gathers normalised by the PHYSICAL (padded) texture size; blocks
  // straddling the source edge of a non-multiple-of-4 image fall back to
  // per-texel loads clamped to the last real texel (the padding strip is
  // zero-initialised — see bc5_fast_f16.wgsl).
  var vr: array<vec4<f32>, 4>;
  var vg: array<vec4<f32>, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    // Unrolled: runtime-indexed vr[q]/vg[q] writes cost ~1% GPU.
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    vr[0] = textureGather(0, src_tex, smp, cc) * 255.0;
    vg[0] = textureGather(1, src_tex, smp, cc) * 255.0;
    vr[1] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0;
    vg[1] = textureGather(1, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0;
    vr[2] = textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0;
    vg[2] = textureGather(1, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0;
    vr[3] = textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0;
    vg[3] = textureGather(1, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0;
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let l0 = load_quad(base + vec2<i32>(0, 0), mx);
    let l1 = load_quad(base + vec2<i32>(2, 0), mx);
    let l2 = load_quad(base + vec2<i32>(0, 2), mx);
    let l3 = load_quad(base + vec2<i32>(2, 2), mx);
    vr[0] = l0.r * 255.0;
    vg[0] = l0.g * 255.0;
    vr[1] = l1.r * 255.0;
    vg[1] = l1.g * 255.0;
    vr[2] = l2.r * 255.0;
    vg[2] = l2.g * 255.0;
    vr[3] = l3.r * 255.0;
    vg[3] = l3.g * 255.0;
  }
  let mnr = min(min(vr[0], vr[1]), min(vr[2], vr[3]));
  let mxr = max(max(vr[0], vr[1]), max(vr[2], vr[3]));
  let mng = min(min(vg[0], vg[1]), min(vg[2], vg[3]));
  let mxg = max(max(vg[0], vg[1]), max(vg[2], vg[3]));
  let vmin = vec2<f32>(min(min(mnr.x, mnr.y), min(mnr.z, mnr.w)), min(min(mng.x, mng.y), min(mng.z, mng.w)));
  let vmax = vec2<f32>(max(max(mxr.x, mxr.y), max(mxr.z, mxr.w)), max(max(mxg.x, mxg.y), max(mxg.z, mxg.w)));

  // Seed endpoints at the per-channel extremes (round-to-nearest, the same
  // rule the CPU reference uses); spans ≤ 7 (incl. flat blocks) seed a
  // 7-wide window instead, whose levels land on every integer the block
  // holds — lossless, and the refit keeps it.
  let vhi = clamp(floor(vmax + 0.5), vec2<f32>(0.0), vec2<f32>(255.0));
  let vlo = clamp(floor(vmin + 0.5), vec2<f32>(0.0), vec2<f32>(255.0));
  let small = vhi - vlo <= vec2<f32>(7.0);
  let r1f = select(vlo, min(vlo, vec2<f32>(248.0)), small);
  let r0f = select(vhi, r1f + 7.0, small);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span
  // on both ends: scale ×7.3125/7, offset ½ − 0.15625 (exact dyadic
  // constants, so the WebGL port folds them identically).
  let scale = vec2<f32>(7.3125) / (r1f - r0f);

  // Pass 1, both channels — MOMENTS only. t = d·scale ∈ [0,7.3125] (the seed
  // covers the data), L = floor(t + 11/32) ∈ [0,7], no clamp.
  var sL = vec2<f32>(0.0); var sLL = vec2<f32>(0.0);
  var sd = vec2<f32>(0.0); var sLd = vec2<f32>(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let dr = vr[q] - r0f.x;
    let dg = vg[q] - r0f.y;
    let Lr = floor(dr * scale.x + 0.34375);
    let Lg = floor(dg * scale.y + 0.34375);
    sL = sL + vec2<f32>(dot(Lr, vec4<f32>(1.0)), dot(Lg, vec4<f32>(1.0)));
    sLL = sLL + vec2<f32>(dot(Lr, Lr), dot(Lg, Lg));
    sd = sd + vec2<f32>(dot(dr, vec4<f32>(1.0)), dot(dg, vec4<f32>(1.0)));
    sLd = sLd + vec2<f32>(dot(Lr, dr), dot(Lg, dg));
  }

  // Refit: least-squares line v ≈ r0 + α + β·L through the pass-1 levels,
  // straight off the moments; den = 0 ⟺ every pixel on one level — keep
  // the seed then. Endpoints clamp to [0,255], NOT the block's value
  // range: for a scalar channel, endpoints beyond the data range are often
  // genuinely optimal and there is no colour axis to bend.
  let den = 16.0 * sLL - sL * sL;
  let beta = (16.0 * sLd - sL * sd) / den;
  let e0 = r0f + (sd - beta * sL) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let acc = (den > vec2<f32>(0.0)) & (q0f > q1f);
  let n0f = select(r0f, q0f, acc);
  let n1f = select(r1f, q1f, acc);

  // Pass 2, both channels — levels against the refit endpoints, packed as
  // Σ L·8^k (A = pixels 0..7, B = pixels 8..15), plus ΣL for the offset
  // round.
  let sc2 = vec2<f32>(7.0) / (n1f - n0f);
  var pk = vec4<f32>(0.0); // (Ax, Bx, Ay, By)
  var sL2 = vec2<f32>(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let Lr = clamp(floor((vr[q] - n0f.x) * sc2.x + 0.5), vec4<f32>(0.0), vec4<f32>(7.0));
    let Lg = clamp(floor((vg[q] - n0f.y) * sc2.y + 0.5), vec4<f32>(0.0), vec4<f32>(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let pr = dot(Lr, w);
    let pg = dot(Lg, w);
    pk = pk + vec4<f32>(select(pr, 0.0, hi), select(0.0, pr, hi), select(pg, 0.0, hi), select(0.0, pg, hi));
    sL2 = sL2 + vec2<f32>(dot(Lr, vec4<f32>(1.0)), dot(Lg, vec4<f32>(1.0)));
  }

  // Offset round: shift both endpoints by the rounded mean residual of the
  // shipped levels (a whole-level shift moves every palette entry equally,
  // so the error on these indices can only drop, under any decoder).
  let res = sd + 16.0 * (r0f - n0f) - (n1f - n0f) * sL2 * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -n1f, vec2<f32>(255.0) - n0f);
  let m0 = fu2(n0f + sh);
  let m1 = fu2(n1f + sh);
  let iAx = lvl_to_idx(u32(pk.x));
  let iBx = lvl_to_idx(u32(pk.y));
  let iAy = lvl_to_idx(u32(pk.z));
  let iBy = lvl_to_idx(u32(pk.w));

  // BC5 block = R half (bytes 0..7) || G half (bytes 8..15) = 4 u32s.
  let o = bi * 4u;
  dst[o] = m0.x | (m1.x << 8u) | (iAx << 16u);
  dst[o + 1u] = (iAx >> 16u) | (iBx << 8u);
  dst[o + 2u] = m0.y | (m1.y << 8u) | (iAy << 16u);
  dst[o + 3u] = (iAy >> 16u) | (iBy << 8u);
}
`,Vl=`// bc5 "fast" encoder — f16 variant (requires the shader-f16 feature).
// Two BC4 halves (R and G) — same output family as bc5.wgsl, tuned for
// throughput:
//
//   • The 8-entry palette in 6-interpolation mode is COLINEAR and EVENLY
//     spaced from r0 to r1 (levels 0..7 in palette order 0,2,3,4,5,6,7,1),
//     so the nearest entry is the rounded projection of v onto the r0→r1
//     axis — O(1) per pixel instead of an 8-entry distance search.
//   • Math runs in the exact-integer [0,255] f16 domain: endpoints and pixel
//     values are whole numbers ≤ 255 (exact in f16), so the only rounding is
//     the single 1/(r1−r0) division.
//   • BOTH channels ride the same fused passes — each loop computes
//     projections and moments for R and G at once instead of two scalar
//     encode_bc4 calls.
//   • The 16 texel reads are 8 textureGather fetches (4 quads × R,G) for
//     interior blocks — byte-identical output to per-texel loads, −3.6%
//     GPU on 4096² (/ab, 2026-07). Blocks straddling the source edge of a
//     non-multiple-of-4 image use clamped per-texel loads instead: the
//     upload pads the texture with ZEROS, so a normalised-coordinate
//     gather there would read padding (or mis-scale against the padded
//     size) instead of replicating the last real texel.
//   • SEED: endpoints at the per-channel extremes, but pass-1 levels are
//     assigned against that range INSET by ~5.5/256 of the span on both
//     ends (level scale ×7.3125/7, offset ½ − 0.15625 = 11/32 — exact dyadic
//     constants so every backend folds them identically), so each extreme level
//     gathers the pixels NEAR the extremes instead of only the extreme
//     pixel itself — the refit then lands much closer to the optimum
//     (an exhaustive search over all endpoint pairs showed the plain
//     bbox seed leaving 0.7–6 dB on the table). Swept 0..20/256; 5.5 wins
//     under both the /7 spec decode and Apple's hardware decode (below),
//     and per-block adaptive insets (variance, extreme gaps) all lost.
//     Spans ≤ 7 (incl. flat blocks) seed a 7-wide window instead, whose
//     levels land on every integer the block holds: lossless.
//   • Pass 1 accumulates MOMENTS ΣL, ΣL², Σd, ΣL·d per channel (d = v − r0,
//     exact integers). ΣL ≤ 112 and ΣL² ≤ 784 are exact f16 integers; ΣL·d
//     (≤ 28560) and Σd accumulate in f32 so they stay exact too. The seed
//     covers the data, so t ∈ [0,7.3125] and L = floor(t + 11/32) ∈ [0,7] needs
//     no clamp.
//   • REFIT = the least-squares line v ≈ r0 + α + β·L through those levels,
//     straight off the moments: β = (16ΣLd − ΣL·Σd)/(16ΣL² − (ΣL)²), α =
//     (Σd − βΣL)/16 — ~12 ops per channel. den = 0 ⟺ every pixel on one
//     level (exact integer test) keeps the seed. Accepted whenever it stays
//     in 6-interp mode: on the inset partition, pricing it against the seed
//     (the previous E(δ) closed form) changed nothing, and dropping that
//     pricing is what pays for the offset round below.
//   • Pass 2 derives the shipped levels ONCE, against the refit endpoints —
//     full reprojection quality — as a LOOP over quads (the unrolled form
//     with all eight level vectors live measured ~6% slower once ΣL was
//     added).
//   • OFFSET ROUND: both endpoints shift by round(mean residual) of the
//     shipped levels (Σv is exact from pass 1, so only ΣL is new). A
//     whole-level shift moves every palette entry equally, so the error on
//     these indices can only drop, under ANY decoder's weights. Buys half
//     of a full second refit round (+0.05 dB) for ~1/4 of its cost; the
//     full round (ΣL², ΣL·v in pass 2 + a second solve) measured +0.1 dB
//     more but +18% GPU at 1K — rejected.
//   • Apple GPUs (M3 measured) decode BC4/BC5 with BC7-style 6-bit weights
//     (0,9,18,27,37,46,55,64)/64, not exact sevenths — up to ±0.0067·span
//     off the spec palette. The encoder targets the spec (/7) palette;
//     /eval's hardware-decoded PSNR sits ~0.07 dB under the CPU-decoded one.
//   • Texels live as quad-major vec4<f16> per channel (the gather layout),
//     so min/max reduce as vectors and both passes run 4-wide; edge blocks
//     load into the same layout.
//   • 3-bit indices are packed as FLOAT: each group of 8 pixels'
//     levels accumulates as Σ L·8^k in f32 (≤ 2^24 − 1, exact) — one fma
//     per texel — and the level → BC4 index map (0→0, 7→1, L→L+1) is
//     applied to the whole 24-bit word with SWAR bit tricks.
//   The moment/float-packing structure measured −22% GPU vs the kernel
//   before it (rg8 source; 2K/4K normal maps sit at the read floor on rgba8
//   either way) — the 1K case is ALU-bound, not read-bound (/eval 2026-09).
//   The inset seed + regression refit + offset round then lowered MSE by
//   3.8–9% on every real texture (normals 3.8–6.4%, displacement 9–60%,
//   hardware decode) at equal GPU time (/eval 2026-09-24).
//
// The host selects this module only when the device reports shader-f16,
// falling back to bc5.wgsl otherwise.
enable f16;
alias h = f16;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x. WGSL's u32(float) is a
// SATURATING conversion (compares + selects around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fu2(x: vec2<f32>) -> vec2<u32> {
  return bitcast<vec2<u32>>(x + MAGIC) ^ vec2<u32>(MAGIC_BITS);
}

// Edge blocks: one quad's R and G from four clamped texel loads, in gather
// order (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
struct QuadRG {
  r: vec4<f32>,
  g: vec4<f32>,
};
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> QuadRG {
  let cx = textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0);
  let cy = textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0);
  let cz = textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0);
  let cw = textureLoad(src_tex, min(qo, mx), 0);
  return QuadRG(vec4<f32>(cx.r, cy.r, cz.r, cw.r), vec4<f32>(cx.g, cy.g, cz.g, cw.g));
}

// 8 packed 3-bit levels → BC4 indices (0→0, 7→1, L→L+1 otherwise).
fn lvl_to_idx(x: u32) -> u32 {
  let y = ((x & 0x6DB6DBu) + 0x249249u) ^ (x & 0x924924u);
  return y ^ (~((y >> 1u) | (y >> 2u)) & 0x249249u);
}

// Per-quad pixel weights 8^k (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const W0 = vec4<f32>(4096.0, 32768.0, 8.0, 1.0);
const W1 = vec4<f32>(262144.0, 2097152.0, 512.0, 64.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R and G as quad-major vec4s in gather order: component
  // w=(0,0) z=(1,0) x=(0,1) y=(1,1) of quad q = (x ≥ 2) + 2·(y ≥ 2).
  // INTERIOR blocks — every block when the source is a multiple of 4, so
  // the branch is wavefront-uniform on benchmark-shaped content — read via
  // 8 gathers; the gather point (base+quad+1) normalised by the PHYSICAL
  // (padded) texture size sits exactly between the quad's texel centers,
  // and interior quads never touch the zero-initialised padding strip.
  // Blocks straddling the source edge of a non-multiple-of-4 image fall
  // back to per-texel loads clamped to the last real texel (gather cannot
  // replicate an edge texel mid-quad). ×255 then f16 lands every value on
  // an exact integer.
  var vr: array<h4, 4>;
  var vg: array<h4, 4>;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    // Unrolled: runtime-indexed vr[q]/vg[q] writes cost ~1% GPU.
    let cc = (vec2<f32>(base) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    vr[0] = h4(textureGather(0, src_tex, smp, cc) * 255.0);
    vg[0] = h4(textureGather(1, src_tex, smp, cc) * 255.0);
    vr[1] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0);
    vg[1] = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 0)) * 255.0);
    vr[2] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0);
    vg[2] = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(0, 2)) * 255.0);
    vr[3] = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0);
    vg[3] = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 2)) * 255.0);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let l0 = load_quad(base + vec2<i32>(0, 0), mx);
    let l1 = load_quad(base + vec2<i32>(2, 0), mx);
    let l2 = load_quad(base + vec2<i32>(0, 2), mx);
    let l3 = load_quad(base + vec2<i32>(2, 2), mx);
    vr[0] = h4(l0.r * 255.0);
    vg[0] = h4(l0.g * 255.0);
    vr[1] = h4(l1.r * 255.0);
    vg[1] = h4(l1.g * 255.0);
    vr[2] = h4(l2.r * 255.0);
    vg[2] = h4(l2.g * 255.0);
    vr[3] = h4(l3.r * 255.0);
    vg[3] = h4(l3.g * 255.0);
  }
  let mnr = min(min(vr[0], vr[1]), min(vr[2], vr[3]));
  let mxr = max(max(vr[0], vr[1]), max(vr[2], vr[3]));
  let mng = min(min(vg[0], vg[1]), min(vg[2], vg[3]));
  let mxg = max(max(vg[0], vg[1]), max(vg[2], vg[3]));
  let vmin = vec2<h>(min(min(mnr.x, mnr.y), min(mnr.z, mnr.w)), min(min(mng.x, mng.y), min(mng.z, mng.w)));
  let vmax = vec2<h>(max(max(mxr.x, mxr.y), max(mxr.z, mxr.w)), max(max(mxg.x, mxg.y), max(mxg.z, mxg.w)));

  // Seed endpoints at the exact per-channel extremes; spans ≤ 7 (incl.
  // flat blocks) seed a 7-wide window instead, whose levels land on every
  // integer the block holds — lossless, and the refit keeps it.
  let small = vmax - vmin <= vec2<h>(7.0);
  let r1 = fu2(vec2<f32>(select(vmin, min(vmin, vec2<h>(248.0)), small)));
  let r0 = select(fu2(vec2<f32>(vmax)), r1 + 7u, small);

  let r0h = vec2<h>(vec2<f32>(r0));
  let dirf = vec2<f32>(r1) - vec2<f32>(r0);
  // Pass-1 levels come from the seed range INSET by ~5.5/256 of the span
  // on both ends (see header).
  let scale = vec2<h>(vec2<f32>(7.3125) / dirf);

  // Pass 1 — t = d·scale ∈ [0,7.3125] by construction (seed covers the
  // data), so L = floor(t + 11/32) ∈ [0,7] needs no clamp.
  var sLr = h(0.0); var sLLr = h(0.0); var sdr = 0.0; var sLdr = 0.0;
  var sLg = h(0.0); var sLLg = h(0.0); var sdg = 0.0; var sLdg = 0.0;
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let dr = vr[q] - r0h.x;
    let dg = vg[q] - r0h.y;
    let Lr = floor(dr * scale.x + h(0.34375));
    let Lg = floor(dg * scale.y + h(0.34375));
    sLr = sLr + dot(Lr, h4(1.0)); sLLr = sLLr + dot(Lr, Lr);
    sLg = sLg + dot(Lg, h4(1.0)); sLLg = sLLg + dot(Lg, Lg);
    sdr = sdr + f32(dot(dr, h4(1.0)));
    sdg = sdg + f32(dot(dg, h4(1.0)));
    sLdr = sLdr + dot(vec4<f32>(Lr), vec4<f32>(dr));
    sLdg = sLdg + dot(vec4<f32>(Lg), vec4<f32>(dg));
  }

  // Per-block refit in f32: least-squares line v ≈ r0 + α + β·L through
  // the pass-1 levels, straight off the (exact-integer) moments. den = 0
  // ⟺ every pixel on one level (rank-deficient) — keep the seed then.
  let sLf = vec2<f32>(f32(sLr), f32(sLg));
  let sLLf = vec2<f32>(f32(sLLr), f32(sLLg));
  let sdf = vec2<f32>(sdr, sdg);
  let den = 16.0 * sLLf - sLf * sLf;
  let beta = (16.0 * vec2<f32>(sLdr, sLdg) - sLf * sdf) / den;
  let e0 = vec2<f32>(r0) + (sdf - beta * sLf) * (1.0 / 16.0);
  let q0f = floor(clamp(e0, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let q1f = floor(clamp(e0 + 7.0 * beta, vec2<f32>(0.0), vec2<f32>(255.0)) + 0.5);
  let acc = (den > vec2<f32>(0.0)) & (q0f > q1f);
  let n0 = select(r0, fu2(q0f), acc);
  let n1 = select(r1, fu2(q1f), acc);

  // Pass 2 — levels against the FINAL endpoints (rejected channels
  // re-derive their seed assignment), accumulated as 3-bit fields in f32
  // (Σ L·8^k ≤ 2^24 − 1, exact): iA = pixels 0..7, iB = pixels 8..15.
  let n0h = vec2<h>(vec2<f32>(n0));
  let sc2 = vec2<h>(vec2<f32>(7.0) / (vec2<f32>(n1) - vec2<f32>(n0)));
  var pk = vec4<f32>(0.0);   // (Ax, Bx, Ay, By) level words
  var sLq = vec2<h>(0.0);
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let Lr = clamp(floor((vr[q] - n0h.x) * sc2.x + h(0.5)), h4(0.0), h4(7.0));
    let Lg = clamp(floor((vg[q] - n0h.y) * sc2.y + h(0.5)), h4(0.0), h4(7.0));
    let w = select(W0, W1, (q & 1u) == 1u);
    let hi = q >= 2u;
    let pr = dot(vec4<f32>(Lr), w);
    let pg = dot(vec4<f32>(Lg), w);
    pk = pk + vec4<f32>(select(pr, 0.0, hi), select(0.0, pr, hi), select(pg, 0.0, hi), select(0.0, pg, hi));
    sLq = sLq + vec2<h>(dot(Lr, h4(1.0)), dot(Lg, h4(1.0)));
  }
  let n0f = vec2<f32>(n0);
  let sL2 = vec2<f32>(sLq);
  let res = sdf + 16.0 * (vec2<f32>(r0) - n0f) - (vec2<f32>(n1) - n0f) * sL2 * (1.0 / 7.0);
  let sh = clamp(floor(res * (1.0 / 16.0) + 0.5), -vec2<f32>(n1), vec2<f32>(255.0) - n0f);
  let m0 = fu2(n0f + sh);
  let m1 = fu2(vec2<f32>(n1) + sh);
  let iAx = lvl_to_idx(u32(pk.x));
  let iBx = lvl_to_idx(u32(pk.y));
  let iAy = lvl_to_idx(u32(pk.z));
  let iBy = lvl_to_idx(u32(pk.w));

  // BC5 block = R half (bytes 0..7) || G half (bytes 8..15) = 4 u32s.
  let o = bi * 4u;
  dst[o] = m0.x | (m1.x << 8u) | (iAx << 16u);
  dst[o + 1u] = (iAx >> 16u) | (iBx << 8u);
  dst[o + 2u] = m0.y | (m1.y << 8u) | (iAy << 16u);
  dst[o + 3u] = (iAy >> 16u) | (iBy << 8u);
}
`,Hl=class extends Nl{static requiredFeature=xl.BC;static textureFormats=[$.BC5];get label(){return`bc5`}get bytesPerBlock(){return 16}get supportsSrgb(){return!1}get srcTextureFormat(){return`rg8unorm`}wgslSource(){return Bl}wgslSourceFastF16(){return Vl}gpuTextureFormat(){return`bc5-rg-unorm`}},Ul=`// BC7 (BPTC) compute shader encoder — modes 6 and 4.
//
// One invocation per 4×4 block. Emits 16 bytes = 4 u32s into the storage
// buffer at \`dst[block_index * 4 .. + 3]\`. This is the f32 fallback;
// bc7_fast_f16.wgsl is the same algorithm (see its header for the design,
// the mode-decision model and the measurements) and is preferred when the
// device reports shader-f16. This module works in the 8-bit integer domain
// (texels rounded to 0..255), so covariance-scaled constants are the f16
// module's × 65025/256.
//
// ALGORITHM: per block, the covariance picks mode 6 (one RGBA line, 16
// levels) or mode 4 (one channel split off into its own scalar plane, the
// other three on a line; 2-bit + 3-bit index sets) by comparing the
// variance each explains net of quantisation; the principal axis comes
// from a power iteration seeded with the largest-variance column. Both
// modes then share ONE extents pass whose stored projections become the
// indices, one endpoint quantiser (7-bit + p / 5-bit) and an anchor rule
// applied before indexing. Gray + opaque blocks take an integer 1-D tail:
// lossless for spans ≤ 15 with odd endpoints (alpha exactly 255),
// alpha-aware scalar LSQ refit above.
//
// MODE 6 LAYOUT (LSB-first, bit 0 = byte 0's bit 0)
//   bits 0..6    mode field      (0b0000001 — only bit 6 is 1)
//   bits 7..13   R0 (7-bit)   bits 14..20 R1   bits 21..27 G0   bits 28..34 G1
//   bits 35..41  B0   bits 42..48 B1   bits 49..55 A0   bits 56..62 A1
//   bit  63      P0   bit 64 P1
//   bits 65..67  pixel 0 index (3 bits; anchor, MSB implicit 0)
//   bits 68..71  pixel 1 index (4 bits) ... bits 124..127 pixel 15 index
//
// Effective 8-bit endpoint channel = (7_bit_value << 1) | p_bit.
// Palette[i] = ((64 − W4[i]) × e0_8 + W4[i] × e1_8 + 32) >> 6, integer.
//
// MODE 4 LAYOUT: see bc7_fast_f16.wgsl (decode reference in bc7_ref.ts).
//
// The block is assembled with straight-line constant shifts — a generic
// write_bits() helper's dynamic word indexing keeps the output array out of
// registers.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's u32(float) is a SATURATING conversion (compares + selects
// around the convert): the gray path's per-texel ones cost ~5% on gray maps.
// (The colour path's endpoint conversions measured faster left as u32().)
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fbits(x: f32, mask: u32) -> u32 {
  return bitcast<u32>(x + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}

// Mode-4 endpoint-precision charge (8-bit² covariance units; see the f16
// module's header — 0.15 there).
const N4: f32 = 38.1;

// Nibble-slot compaction for the mode-4 index fields (see bc7_fast_f16.wgsl).
fn compact2(x: u32) -> u32 {
  var y = (x | (x >> 2u)) & 0x0F0F0F0Fu;
  y = (y | (y >> 4u)) & 0x00FF00FFu;
  return (y | (y >> 8u)) & 0x0000FFFFu;
}
fn compact3(x: u32) -> u32 {
  var y = (x & 0x07070707u) | ((x >> 1u) & 0x38383838u);
  y = (y & 0x003F003Fu) | ((y >> 2u) & 0x0FC00FC0u);
  return (y & 0x00000FFFu) | ((y >> 4u) & 0x00FFF000u);
}

// ------------------------------- Entry --------------------------------- //

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let block_index = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  // Load 16 RGBA pixels (8-bit integer domain), the per-channel bbox and
  // the gray test.
  var pixels: array<vec4<f32>, 16>;
  var lo = vec4<f32>(255.0);
  var hi = vec4<f32>(0.0);
  var gd = 0.0;
  let xs = min(vec4<i32>(base.x) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.x));
  let ys = min(vec4<i32>(base.y) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.y));
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let px = clamp(floor(textureLoad(src_tex, vec2<i32>(xs[i & 3u], ys[i >> 2u]), 0) * 255.0 + 0.5), vec4<f32>(0.0), vec4<f32>(255.0));
    pixels[i] = px;
    lo = min(lo, px);
    hi = max(hi, px);
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }

  // Gray + opaque blocks: 1-D, own tail (see bc7_fast_f16.wgsl) — lossless
  // for spans ≤ 15 with odd endpoints (alpha exactly 255), closed-form
  // scalar LSQ refit with alpha-aware p-bit pricing above that.
  if (lo.w == 255.0 && gd == 0.0) {
    let vmin = lo.x;
    let vmax = hi.x;
    var e0 = vmin;
    var e1 = vmax;
    if (vmax - vmin <= 15.0) {
      if (fract(e0 * 0.5) == 0.0 && e0 > 0.0 && e1 - e0 < 15.0) { e0 = e0 - 1.0; }
      if (fract(e1 * 0.5) == 0.0 && e1 < 255.0 && e1 - e0 < 15.0) { e1 = e1 + 1.0; }
    } else {
      let k1 = 15.0 / (vmax - vmin);
      let k0 = 0.5 - vmin * k1;
      var sL = 0.0;
      var sLL = 0.0;
      var sv = 0.0;
      var sLv = 0.0;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let v = pixels[k].x;
        let L = floor(v * k1 + k0);
        sL = sL + L;
        sLL = sLL + L * L;
        sv = sv + v;
        sLv = sLv + L * v;
      }
      let C = sLL * (1.0 / 225.0);
      let B = sL * (1.0 / 15.0) - C;
      let A = 16.0 - sL * (2.0 / 15.0) + C;
      let Y = sLv * (1.0 / 15.0);
      let X = sv - Y;
      let det = A * C - B * B;
      if (det > 1e-3) {
        let s0 = clamp((C * X - B * Y) / det, 0.0, 255.0);
        let s1 = clamp((A * Y - B * X) / det, 0.0, 255.0);
        // price(e0, e1, p0, p1) up to the block constant: RGB ×3 + alpha.
        let ps0 = vmin - 2.0 * floor(vmin * 0.5);
        let ps1 = vmax - 2.0 * floor(vmax * 0.5);
        var best = 3.0 * (A * vmin * vmin + 2.0 * B * vmin * vmax + C * vmax * vmax - 2.0 * (X * vmin + Y * vmax))
          + A * (1.0 - ps0) + 2.0 * B * (1.0 - ps0) * (1.0 - ps1) + C * (1.0 - ps1);
        for (var pc: u32 = 0u; pc < 4u; pc = pc + 1u) {
          let p0 = f32(pc & 1u);
          let p1 = f32(pc >> 1u);
          let c0 = 2.0 * clamp(floor((s0 - p0) * 0.5 + 0.5), 0.0, 127.0) + p0;
          let c1 = 2.0 * clamp(floor((s1 - p1) * 0.5 + 0.5), 0.0, 127.0) + p1;
          let pr = 3.0 * (A * c0 * c0 + 2.0 * B * c0 * c1 + C * c1 * c1 - 2.0 * (X * c0 + Y * c1))
            + A * (1.0 - p0) + 2.0 * B * (1.0 - p0) * (1.0 - p1) + C * (1.0 - p1);
          if (pr < best) {
            best = pr;
            e0 = c0;
            e1 = c1;
          }
        }
      }
    }
    var glo = 0u;
    var ghi = 0u;
    if (e1 != e0) {
      let k1 = 15.0 / (e1 - e0);
      let k0 = 0.5 - e0 * k1;
      for (var k: u32 = 0u; k < 8u; k = k + 1u) {
        let sg = clamp(floor(pixels[k].x * k1 + k0), 0.0, 15.0);
        glo = glo | (fbits(sg, 15u) << (k * 4u));
      }
      for (var k: u32 = 8u; k < 16u; k = k + 1u) {
        let sg = clamp(floor(pixels[k].x * k1 + k0), 0.0, 15.0);
        ghi = ghi | (fbits(sg, 15u) << ((k - 8u) * 4u));
      }
    }
    var u0 = fu(e0);
    var u1 = fu(e1);
    if ((glo & 0x8u) != 0u) {
      let t = u0; u0 = u1; u1 = t;
      glo = ~glo; ghi = ~ghi;
    }
    let q0 = u0 >> 1u;
    let q1 = u1 >> 1u;
    let og = block_index * 4u;
    dst[og] = 0x40u | (q0 << 7u) | (q1 << 14u) | (q0 << 21u) | (q1 << 28u);
    dst[og + 1u] = (q1 >> 4u) | (q0 << 3u) | (q1 << 10u) | (127u << 17u) | (127u << 24u) | ((u0 & 1u) << 31u);
    dst[og + 2u] = (u1 & 1u) | ((glo & 0x7u) << 1u) | (glo & 0xFFFFFFF0u);
    dst[og + 3u] = ghi;
    return;
  }

  // Covariance (10 symmetric products) over d = px − p0, stored back into
  // pixels: every later pass works block-relative.
  let p0v = pixels[0];
  pixels[0] = vec4<f32>(0.0);
  var sd = vec4<f32>(0.0);
  var cx = vec4<f32>(0.0);
  var cy = vec3<f32>(0.0);
  var cz = vec2<f32>(0.0);
  var cw = 0.0;
  for (var i: u32 = 1u; i < 16u; i = i + 1u) {
    let d = pixels[i] - p0v;
    pixels[i] = d;
    sd = sd + d;
    cx = cx + d.x * d;
    cy = cy + d.y * d.yzw;
    cz = cz + d.z * d.zw;
    cw = cw + d.w * d.w;
  }
  let md = sd * (1.0 / 16.0);
  let sd4 = sd * 0.25;
  cx = cx - sd4.x * sd4;
  cy = cy - sd4.y * sd4.yzw;
  cz = cz - sd4.z * sd4.zw;
  cw = cw - sd4.w * sd4.w;
  let diag = vec4<f32>(cx.x, cy.x, cz.x, cw);
  let trace = diag.x + diag.y + diag.z + diag.w;

  // Mode decision + fit axis (see bc7_fast_f16.wgsl). Flat blocks keep
  // axis 0: every index 0, both endpoints at the mean.
  var use4 = false;
  var idx1 = false;
  var ch = 0u;
  var cmask = vec4<f32>(1.0);
  var axisF = vec4<f32>(0.0);
  if (trace > 0.254) {
    let s = 1.0 / trace;
    let m0 = cx * s;
    let m1 = vec4<f32>(cx.y, cy) * s;
    let m2 = vec4<f32>(cx.z, cy.y, cz) * s;
    let m3 = vec4<f32>(cx.w, cy.z, cz.y, cw) * s;
    var axis = m0;
    var dm = diag.x;
    if (diag.y > dm) { axis = m1; dm = diag.y; }
    if (diag.z > dm) { axis = m2; dm = diag.z; }
    if (diag.w > dm) { axis = m3; }
    axis = axis * inverseSqrt(dot(axis, axis));
    axis = vec4<f32>(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    axis = vec4<f32>(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    let a4 = max(dot(axis, axis), 1e-12);
    axis = axis * inverseSqrt(a4);
    let lamn = sqrt(sqrt(a4));
    let lam = lamn * trace;

    // λ3 for all four scalar-channel candidates at once (lane c).
    let a2 = axis * axis;
    var nn = vec4<f32>(0.0);
    { let wr = lamn * axis.x - axis * m0; nn = nn + wr * wr * vec4<f32>(0.0, 1.0, 1.0, 1.0); }
    { let wr = lamn * axis.y - axis * m1; nn = nn + wr * wr * vec4<f32>(1.0, 0.0, 1.0, 1.0); }
    { let wr = lamn * axis.z - axis * m2; nn = nn + wr * wr * vec4<f32>(1.0, 1.0, 0.0, 1.0); }
    { let wr = lamn * axis.w - axis * m3; nn = nn + wr * wr * vec4<f32>(1.0, 1.0, 1.0, 0.0); }
    var l3v = sqrt(nn / max(vec4<f32>(1.0) - a2, vec4<f32>(1e-3))) * trace;
    let d1 = max(max(diag.x, diag.y), max(diag.z, diag.w));
    let oh1 = diag == vec4<f32>(d1);
    let dr = select(diag, vec4<f32>(-1.0), oh1);
    let d2 = max(max(dr.x, dr.y), max(dr.z, dr.w));
    l3v = clamp(l3v, select(vec4<f32>(d1), vec4<f32>(d2), oh1), vec4<f32>(trace) - diag);

    let sb = max(l3v, diag) * (48.0 / 49.0) + min(l3v, diag) * (8.0 / 9.0);
    let smax = max(max(sb.x, sb.y), max(sb.z, sb.w));
    use4 = smax - N4 > lam * (224.0 / 225.0);
    if (sb.y == smax) { ch = 1u; }
    if (sb.z == smax) { ch = 2u; }
    if (sb.w == smax) { ch = 3u; }
    let ohc = select(vec4<f32>(0.0), vec4<f32>(1.0), vec4<u32>(ch) == vec4<u32>(0u, 1u, 2u, 3u));
    idx1 = dot(l3v - diag, ohc) > 0.0;

    let col = select(select(select(m0, m1, ch == 1u), m2, ch == 2u), m3, ch == 3u);
    cmask = select(vec4<f32>(1.0), vec4<f32>(1.0) - ohc, use4);
    var v = select(axis, (lamn * axis - dot(axis, ohc) * col) * cmask + (hi - lo) * cmask * (1e-3 / 255.0), use4);
    v = v * inverseSqrt(max(dot(v, v), 1e-12));
    v = vec4<f32>(dot(m0, v), dot(m1, v), dot(m2, v), dot(m3, v)) * cmask;
    let vv = dot(v, v);
    axisF = select(vec4<f32>(0.0), v * inverseSqrt(max(vv, 1e-12)), vv > 1e-6);
  }

  // Mode-4 scalar plane: 6-bit codes at the channel's exact extremes, index
  // map v = ⌊d·ks + os⌋. chs = 0 leaves ks = 0 for mode 6.
  let chs = vec4<f32>(1.0) - cmask;
  let Ls = select(7.0, 3.0, idx1);
  var A0 = u32(floor(dot(lo, chs) * (63.0 / 255.0) + 0.5));
  var A1 = u32(floor(dot(hi, chs) * (63.0 / 255.0) + 0.5));
  var ks = vec4<f32>(0.0);
  var os = 0.0;
  {
    let d0a = f32((A0 << 2u) | (A0 >> 4u));
    let d1a = f32((A1 << 2u) | (A1 >> 4u));
    let aspan = d1a - d0a;
    if (aspan > 0.0) {
      let sca = Ls / aspan;
      ks = chs * sca;
      os = (dot(p0v, chs) - d0a) * sca + 0.5;
    }
    // Anchor rule up front: pixel 0 (the d-space origin) indexes at ⌊os⌋.
    if (floor(os) >= (Ls + 1.0) * 0.5) {
      let t = A0; A0 = A1; A1 = t;
      ks = -ks;
      os = Ls + 1.0 - os;
    }
  }

  // ONE extents pass along the fit axis: projections kept for the colour
  // indices, scalar-plane indices ride along as float nibble fields.
  var tv: array<f32, 16>;
  var t_min = 1e30;
  var t_max = -1e30;
  var ga = 0.0;
  var gb = 0.0;
  var gc = 0.0;
  var w3 = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let t = dot(pixels[k], axisF);
    tv[k] = t;
    t_min = min(t_min, t);
    t_max = max(t_max, t);
    var v = clamp(floor(dot(pixels[k], ks) + os), 0.0, Ls);
    if (k == 0u) { v = min(v, floor(Ls * 0.5)); }
    if (k < 6u) { ga = ga + v * w3; } else if (k < 12u) { gb = gb + v * w3; } else { gc = gc + v * w3; }
    w3 = select(w3 * 16.0, 1.0, k == 5u || k == 11u);
  }
  let tm = dot(md, axisF);
  let mean = p0v + md;
  let seed_lo = clamp(mean + (t_min - tm) * axisF, vec4<f32>(0.0), vec4<f32>(255.0));
  let seed_hi = clamp(mean + (t_max - tm) * axisF, vec4<f32>(0.0), vec4<f32>(255.0));

  // Endpoint codes, one quantiser for both modes: mode 6 = 7-bit + p-bit
  // (per endpoint, by quantisation error), mode 4 colour = 5-bit.
  let sc = select(0.5, 31.0 / 255.0, use4);
  let cmax = select(127.0, 31.0, use4);
  let y0 = seed_lo * sc;
  let y1 = seed_hi * sc;
  let r0 = min(floor(y0 + 0.5), vec4<f32>(cmax));
  let r1 = min(floor(y1 + 0.5), vec4<f32>(cmax));
  let f0 = min(floor(y0), vec4<f32>(cmax));
  let f1 = min(floor(y1), vec4<f32>(cmax));
  let e0r = r0 - y0;
  let e0f = f0 + 0.5 - y0;
  let e1r = r1 - y1;
  let e1f = f1 + 0.5 - y1;
  let pp0 = !use4 && dot(e0f, e0f) < dot(e0r, e0r);
  let pp1 = !use4 && dot(e1f, e1f) < dot(e1r, e1r);
  let g0 = select(r0, f0, pp0);
  let g1 = select(r1, f1, pp1);
  var q0c = vec4<u32>(g0);
  var q1c = vec4<u32>(g1);
  var P0 = u32(pp0);
  var P1 = u32(pp1);
  // Decoded 8-bit endpoints: mode 6 2q + p, mode 4 q << 3 | q >> 2.
  let d0 = select(g0 * 2.0 + f32(P0), g0 * 8.0 + floor(g0 * 0.25), use4);
  let d1 = select(g1 * 2.0 + f32(P1), g1 * 8.0 + floor(g1 * 0.25), use4);
  let Lc = select(15.0, select(3.0, 7.0, idx1), use4);

  let tau0 = dot(d0 - p0v, axisF);
  let tau1 = dot(d1 - p0v, axisF);
  let span = tau1 - tau0;
  var kc = 0.0;
  var oc = 0.0;
  if (abs(span) > 0.25) {
    kc = Lc / span;
    oc = 0.5 - tau0 * kc;
  }
  // Anchor rule up front (pixel 0 projects to t = 0, index ⌊oc⌋).
  if (min(floor(oc), Lc) >= (Lc + 1.0) * 0.5) {
    let tq = q0c; q0c = q1c; q1c = tq;
    let tp = P0; P0 = P1; P1 = tp;
    oc = 0.5 + tau1 * kc;
    kc = -kc;
  }
  var fa = 0.0;
  var fb = 0.0;
  var fc = 0.0;
  var w = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    var sg = clamp(floor(tv[k] * kc + oc), 0.0, Lc);
    if (k == 0u) { sg = min(sg, floor(Lc * 0.5)); }
    if (k < 6u) { fa = fa + sg * w; } else if (k < 12u) { fb = fb + sg * w; } else { fc = fc + sg * w; }
    w = select(w * 16.0, 1.0, k == 5u || k == 11u);
  }
  let ub = u32(fb);
  let ilo = u32(fa) | (ub << 24u);
  let ihi = (ub >> 8u) | (u32(fc) << 16u);

  let o = block_index * 4u;
  if (!use4) {
    dst[o] = 0x40u | (q0c.x << 7u) | (q1c.x << 14u) | (q0c.y << 21u) | (q1c.y << 28u);
    dst[o + 1u] = (q1c.y >> 4u) | (q0c.z << 3u) | (q1c.z << 10u) | (q0c.w << 17u) | (q1c.w << 24u) | (P0 << 31u);
    dst[o + 2u] = P1 | ((ilo & 0x7u) << 1u) | (ilo & 0xFFFFFFF0u);
    dst[o + 3u] = ihi;
  } else {
    let vb = u32(gb);
    let slo = u32(ga) | (vb << 24u);
    let shi = (vb >> 8u) | (u32(gc) << 16u);
    let c2 = compact2(select(ilo, slo, idx1)) | (compact2(select(ihi, shi, idx1)) << 16u);
    let iA = compact3(select(slo, ilo, idx1));
    let iB = compact3(select(shi, ihi, idx1));
    let R0 = select(q0c.x, q0c.w, ch == 0u);
    let G0 = select(q0c.y, q0c.w, ch == 1u);
    let B0 = select(q0c.z, q0c.w, ch == 2u);
    let R1 = select(q1c.x, q1c.w, ch == 0u);
    let G1 = select(q1c.y, q1c.w, ch == 1u);
    let B1 = select(q1c.z, q1c.w, ch == 2u);
    let rot = (ch + 1u) & 3u;
    let field2 = (c2 & 1u) | ((c2 >> 2u) << 1u);
    let f_lo = (iA & 3u) | ((iA >> 3u) << 2u) | (iB << 23u);
    let f_hi = iB >> 9u;
    dst[o] = 0x10u | (rot << 5u) | (u32(idx1) << 7u) | (R0 << 8u) | (R1 << 13u) | (G0 << 18u) | (G1 << 23u) | (B0 << 28u);
    dst[o + 1u] = (B0 >> 4u) | (B1 << 1u) | (A0 << 6u) | (A1 << 12u) | ((field2 & 0x3FFFu) << 18u);
    dst[o + 2u] = (field2 >> 14u) | (f_lo << 17u);
    dst[o + 3u] = (f_lo >> 15u) | (f_hi << 17u);
  }
}
`,Wl=`// bc7 encoder — f16 variant (requires the shader-f16 feature). The host
// selects this module when the device reports shader-f16, falling back to
// bc7.wgsl (the same algorithm in f32) otherwise.
//
// TWO BC7 MODES, chosen per block from the covariance and then encoded ONCE
// by the same per-pixel code:
//   • mode 6: one RGBA line, 16 levels, 7-bit + p-bit endpoints — the best
//     single-subset mode when the block's colours lie near one line.
//   • mode 4: "rotation": one channel (ch) becomes its own scalar plane with
//     6-bit endpoints at its exact extremes, the other three share a 5-bit
//     line; a 2-bit and a 3-bit index set, the 3-bit set going to whichever
//     plane carries more variance (idxMode). Decorrelated channels — normal
//     maps, channel-packed atlases, noisy chroma in photos, independent
//     alpha — are exactly where any single 4-D line fails.
//   Measured on the /eval corpus vs the mode-6-only encoder (hardware
//   decode, RGBA PSNR): rock colour +1.1..+2.2 dB, normal maps +2.4..+4.5,
//   packed atlases +0.1..+4.4, proc/cutout/alpha test images +2.6..+7.8;
//   gray maps unchanged (own tail below), wood colour ±0.03. MSE −33%
//   geomean over all 41 images. An exhaustive oracle (every mode-6/4/5
//   candidate encoded, exact error, best kept) sits only 0.1–0.9 dB higher.
//
// MODE DECISION (per block, no pixel pass): score = variance a candidate
// explains net of its quantisation, in the ×256 covariance units below:
//   mode 6:  λ·(1 − 1/225)                     (λ = principal eigenvalue)
//   mode 4:  (48/49)·max(λ3, σ²ch) + (8/9)·min(λ3, σ²ch) − N4
// with σ²ch the scalar channel's variance, λ3 the principal eigenvalue of
// the other three channels, N4 a flat charge for mode 4's coarser endpoint
// codes (tuned: 0.1 over-picks mode 4 on smooth wood, 0.3 under-picks it on
// normal maps). λ3 for all four candidate channels comes from ONE
// closed-form power step: with Ma = λa, M·a_m = λa − a_c·col_c for the axis
// restricted to the plane (a_m), and |M·a_m| / |a_m| bounds λ3 from below;
// the plane's largest variance is a second lower bound that takes over for
// the channel dominating the axis (a_m ≈ 0 there). Exact per-plane power
// iterations measured within 0.05 dB of this at +60% GPU. (A per-block
// per-candidate noise model from the actual 5/6-bit rounding errors of the
// bbox corners was within ±0.05 dB of the flat N4 — not worth its ALU.)
//
// PERFORMANCE DESIGN — both modes run the SAME instructions wherever
// possible, because content that benefits from mode 4 mixes it with mode 6
// in nearly every SIMD group (5–10% scattered coverage poisons most warps;
// the previous gated/opt-in mode 4 paid 1.4–1.5× for exactly that):
//   • Covariance over d = (px − pixel0)·16, stored back into the pixel
//     array (block-relative, so f16 sums don't cancel), 10 symmetric
//     products per pixel instead of 16.
//   • Power iteration on C/trace seeded with the largest-variance column
//     (a free step) and ONE step pair; λ = |M²a|^½ comes out of the pair's
//     normalisation. (The old bbox seed needed 8 iterations; a single step
//     loses 0.1–0.2 dB.) One further masked step refines the fit axis: mode
//     4 from its closed-form plane vector, mode 6 on its own axis.
//   • ONE extents pass along the fit axis keeps every pixel's projection t;
//     the indices come straight from those (decoded endpoints' positions
//     along the axis set the level scale — the off-axis part of endpoint
//     quantisation enters only at second order; exact projection onto the
//     quantised line measured ≤0.05 dB better). The same pass computes the
//     mode-4 scalar-plane indices (zero weights for mode 6).
//   • One quantiser for both endpoint formats (7-bit + p / 5-bit).
//   • The anchor rule is applied BEFORE indexing: pixel 0 is the d-space
//     origin, so its index is ⌊offset⌋ and a flip just mirrors the map — no
//     post-hoc index inversion in either packing path.
//   • Indices accumulate as float nibble fields (≤ 2^24, exact) for both
//     modes; mode 4 squeezes its nibbles into 2/3-bit fields at pack time.
//   Net: GPU time ×0.98 geomean vs the mode-6-only kernel over the corpus
//   (1K colour/normal textures ≤ +3%, 2K/4K ≈ par, low-mode-4 content
//   faster). All in f16 ([0,1] domain) except the float index fields.
//
//   • GRAY + opaque blocks (every texel R == G == B, A == 1) are a 1-D
//     problem and take their own tail in the integer domain (no power
//     iteration, no extents pass, no covariance — −34% GPU on roughness/
//     AO/displacement content vs the generic path):
//       – span ≤ 15: LOSSLESS. With integer endpoints ≤ 15 apart, mode 6's
//         rounded palette covers every integer between them and
//         round(15·(v − e0)/d) selects it (exhaustively verified, either
//         tie rounding). Even endpoints step outward while the span stays
//         ≤ 15 so both p-bits are 1 and alpha decodes to exactly 255 —
//         free for RGB (alpha = 254 + p is otherwise wrong on up to half
//         the texels, which capped RGBA PSNR at ~51 dB on smooth maps).
//       – span > 15: closed-form scalar LSQ refit off BC5-style moments
//         (ΣL, ΣL², Σv, ΣL·v of the seed levels), with all four p-bit
//         combinations priced INCLUDING the alpha term, accept-if-better.
//
// HISTORY: a MODE 1 (2-subset) candidate bought ~+1.3 dB on multi-modal
// content for up to ~3× the pass (2026-07, dropped). Mode 4 then shipped as
// an opt-in behind a pipeline constant with a variance-ratio gate and
// separate per-mode passes (+2..3 dB where used, 1.4–1.5× GPU from warp
// divergence); it is replaced by this always-on design. Mode 5 was priced
// by the oracle: +0.0–0.3 dB on real textures — not worth a third packing.
// The CPU reference decoder handles modes 1, 4 and 6 (bc7_ref.ts).
//
// MODE 6 BIT LAYOUT (LSB-first): see bc7.wgsl. Summary:
//   w0: mode(7 bits, 0x40) R0 R1 G0 G1[3:0]
//   w1: G1[6:4] B0 B1 A0 A1 P0
//   w2: P1, pixel0 index (3 bits), pixels 1..7 (4 bits each)
//   w3: pixels 8..15 (4 bits each)
// MODE 4 BIT LAYOUT (LSB-first): mode 0b00001, rotation @5 (channel swapped
// with alpha), idxMode @7 (0 = colour → 2-bit set, scalar → 3-bit set),
// colour endpoints 6×5 bits @8, alpha endpoints 2×6 @38, 31-bit 2-bit index
// field @50 (pixel 0 anchored to 1 bit), 47-bit 3-bit index field @81
// (pixel 0 anchored to 2 bits). Validated bit-exact against hardware
// bc7-rgba-unorm sampling; decode reference in bc7_ref.ts.
enable f16;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
alias h = f16;
alias h4 = vec4<f16>;

// Mode-4 endpoint-precision charge (×256 covariance units; see header).
const N4: f16 = 0.15;

// Nibble-slot compaction for the mode-4 index fields: both index streams are
// accumulated 4 bits per pixel like mode 6's, then squeezed here.
// compact2: eight 2-bit values in nibbles → 16 bits; compact3: eight 3-bit
// values in nibbles → 24 bits.
fn compact2(x: u32) -> u32 {
  var y = (x | (x >> 2u)) & 0x0F0F0F0Fu;
  y = (y | (y >> 4u)) & 0x00FF00FFu;
  return (y | (y >> 8u)) & 0x0000FFFFu;
}
fn compact3(x: u32) -> u32 {
  var y = (x & 0x07070707u) | ((x >> 1u) & 0x38383838u);
  y = (y & 0x003F003Fu) | ((y >> 2u) & 0x0FC00FC0u);
  return (y & 0x00000FFFu) | ((y >> 4u) & 0x00FFF000u);
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  // Load pass: texels, bbox and the gray test (edge blocks of odd-sized
  // images replicate the last row/column). The covariance is accumulated
  // only on the colour path below (gray blocks never use it).
  var pix: array<h4, 16>;
  var lo = h4(1.0);
  var hi = h4(0.0);
  var gd = h(0.0);
  let xs = min(vec4<i32>(base.x) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.x));
  let ys = min(vec4<i32>(base.y) + vec4<i32>(0, 1, 2, 3), vec4<i32>(mx.y));
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let px = h4(textureLoad(src_tex, vec2<i32>(xs[i & 3u], ys[i >> 2u]), 0));
    pix[i] = px; lo = min(lo, px); hi = max(hi, px);
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }

  if (lo.w == h(1.0) && gd == h(0.0)) {
    // GRAY + opaque: always mode 6, fully specialised tail (see header) —
    // gray textures are warp-uniform, and routing them through the shared
    // colour path measured +28% on displacement content. Integer domain: f16 holds k/255 to ±0.06 levels, so the
    // rounding recovers the exact 8-bit value. 8-bit endpoints E = 2q + p;
    // RGB share q, alpha is 254 + p.
    var gv: array<f32, 16>;
    for (var k: u32 = 0u; k < 16u; k = k + 1u) { gv[k] = floor(f32(pix[k].x) * 255.0 + 0.5); }
    let vmin = floor(f32(lo.x) * 255.0 + 0.5);
    let vmax = floor(f32(hi.x) * 255.0 + 0.5);
    var e0 = vmin;
    var e1 = vmax;
    if (vmax - vmin <= 15.0) {
      // LOSSLESS: with integer endpoints ≤ 15 apart, the rounded palette
      // covers every integer in [e0, e1] and round(15·(v − e0)/d) picks it
      // (exhaustively verified, either tie rounding). Odd endpoints keep
      // alpha exactly 255 (p = 1), so even ones step outward while the
      // span stays ≤ 15 — free for RGB.
      if (fract(e0 * 0.5) == 0.0 && e0 > 0.0 && e1 - e0 < 15.0) { e0 = e0 - 1.0; }
      if (fract(e1 * 0.5) == 0.0 && e1 < 255.0 && e1 - e0 < 15.0) { e1 = e1 + 1.0; }
    } else {
      // Closed-form scalar LSQ refit (BC5-style moments): seed levels
      // L = round(15·(v − vmin)/d) against the exact extremes, then the
      // endpoint pair minimising Σ(v − (1−t)e0 − t·e1)² (t = L/15), priced
      // for all four p-bit combinations INCLUDING the alpha channel
      // (254 + p vs 255) and accepted only if it beats the seed.
      let k1 = 15.0 / (vmax - vmin);
      let k0 = 0.5 - vmin * k1;
      var sL = 0.0;
      var sLL = 0.0;
      var sv = 0.0;
      var sLv = 0.0;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let v = gv[k];
        let L = floor(v * k1 + k0);
        sL = sL + L;
        sLL = sLL + L * L;
        sv = sv + v;
        sLv = sLv + L * v;
      }
      let C = sLL * (1.0 / 225.0);
      let B = sL * (1.0 / 15.0) - C;
      let A = 16.0 - sL * (2.0 / 15.0) + C;
      let Y = sLv * (1.0 / 15.0);
      let X = sv - Y;
      let det = A * C - B * B;
      if (det > 1e-3) {
        let s0 = clamp((C * X - B * Y) / det, 0.0, 255.0);
        let s1 = clamp((A * Y - B * X) / det, 0.0, 255.0);
        // price(e0, e1, p0, p1) − Σv²·3, RGB ×3 plus alpha.
        let ps0 = vmin - 2.0 * floor(vmin * 0.5);
        let ps1 = vmax - 2.0 * floor(vmax * 0.5);
        var best = 3.0 * (A * vmin * vmin + 2.0 * B * vmin * vmax + C * vmax * vmax - 2.0 * (X * vmin + Y * vmax))
          + A * (1.0 - ps0) + 2.0 * B * (1.0 - ps0) * (1.0 - ps1) + C * (1.0 - ps1);
        for (var pc: u32 = 0u; pc < 4u; pc = pc + 1u) {
          let p0 = f32(pc & 1u);
          let p1 = f32(pc >> 1u);
          let c0 = 2.0 * clamp(floor((s0 - p0) * 0.5 + 0.5), 0.0, 127.0) + p0;
          let c1 = 2.0 * clamp(floor((s1 - p1) * 0.5 + 0.5), 0.0, 127.0) + p1;
          let pr = 3.0 * (A * c0 * c0 + 2.0 * B * c0 * c1 + C * c1 * c1 - 2.0 * (X * c0 + Y * c1))
            + A * (1.0 - p0) + 2.0 * B * (1.0 - p0) * (1.0 - p1) + C * (1.0 - p1);
          if (pr < best) {
            best = pr;
            e0 = c0;
            e1 = c1;
          }
        }
      }
    }
    // Index pass against the final endpoints: levels accumulate as float
    // nibble fields (≤ 2^24, exact), 6 + 6 + 4 pixels per accumulator.
    var ilo = 0u;
    var ihi = 0u;
    if (e1 != e0) {
      let k1 = 15.0 / (e1 - e0);
      let k0 = 0.5 - e0 * k1;
      var fa = 0.0;
      var fb = 0.0;
      var fc = 0.0;
      var w = 1.0;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let sg = clamp(floor(gv[k] * k1 + k0), 0.0, 15.0);
        if (k < 6u) { fa = fa + sg * w; } else if (k < 12u) { fb = fb + sg * w; } else { fc = fc + sg * w; }
        w = select(w * 16.0, 1.0, k == 5u || k == 11u);
      }
      let ua = u32(fa);
      let ub = u32(fb);
      let uc = u32(fc);
      ilo = ua | (ub << 24u);
      ihi = (ub >> 8u) | (uc << 16u);
    }
    var u0 = u32(e0);
    var u1 = u32(e1);
    if ((ilo & 0x8u) != 0u) {
      let t = u0; u0 = u1; u1 = t;
      ilo = ~ilo; ihi = ~ihi;
    }
    let q0 = u0 >> 1u;
    let q1 = u1 >> 1u;
    let og = bi * 4u;
    dst[og] = 0x40u | (q0 << 7u) | (q1 << 14u) | (q0 << 21u) | (q1 << 28u);
    dst[og + 1u] = (q1 >> 4u) | (q0 << 3u) | (q1 << 10u) | (127u << 17u) | (127u << 24u) | ((u0 & 1u) << 31u);
    dst[og + 2u] = (u1 & 1u) | ((ilo & 0x7u) << 1u) | (ilo & 0xFFFFFFF0u);
    dst[og + 3u] = ihi;
    return;
  }

  // Covariance (10 symmetric products) over d = (px − p0)·16, stored back
  // into pix: every later pass works block-relative. The ×16 pre-scale
  // lifts shallow blocks (span ~1/255 → d² ≈ 4e-3) off the f16 subnormal
  // floor while full-range sums stay ≤ 4096. C = Σddᵀ − (Σd)(Σd)ᵀ/16 is the
  // ×256-scaled covariance.
  let p0v = pix[0];
  let p016 = p0v * h(16.0);
  pix[0] = h4(0.0);
  var sd = h4(0.0);
  var cx = h4(0.0);
  var cy = vec3<f16>(0.0);
  var cz = vec2<f16>(0.0);
  var cw = h(0.0);
  for (var i: u32 = 1u; i < 16u; i = i + 1u) {
    let d = pix[i] * h(16.0) - p016;
    pix[i] = d;
    sd = sd + d;
    cx = cx + d.x * d;
    cy = cy + d.y * d.yzw;
    cz = cz + d.z * d.zw;
    cw = cw + d.w * d.w;
  }
  let md = sd * h(1.0 / 16.0);
  // Mean correction via sd4 = Σd/4: every product ≤ 4096 (Σd·Σdᵀ could
  // reach 65536 and overflow f16).
  let sd4 = sd * h(0.25);
  cx = cx - sd4.x * sd4;
  cy = cy - sd4.y * sd4.yzw;
  cz = cz - sd4.z * sd4.zw;
  cw = cw - sd4.w * sd4.w;
  let diag = h4(cx.x, cy.x, cz.x, cw);
  let trace = diag.x + diag.y + diag.z + diag.w;

  // Mode decision + fit axis (see header). Flat blocks (trace ≈ 0) keep
  // axis 0: every index 0, both endpoints at the mean.
  var use4 = false;
  var idx1 = false;
  var ch = 0u;
  var cmask = h4(1.0);
  var axisF = h4(0.0);
  if (trace > h(1e-3)) {
    // M = C/trace: eigenvalues ≤ 1, the dominant one ≥ ¼.
    let s = h(1.0) / trace;
    let m0 = cx * s;
    let m1 = h4(cx.y, cy) * s;
    let m2 = h4(cx.z, cy.y, cz) * s;
    let m3 = h4(cx.w, cy.z, cz.y, cw) * s;
    var axis = m0;
    var dm = diag.x;
    if (diag.y > dm) { axis = m1; dm = diag.y; }
    if (diag.z > dm) { axis = m2; dm = diag.z; }
    if (diag.w > dm) { axis = m3; }
    axis = axis * inverseSqrt(dot(axis, axis));
    axis = h4(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    axis = h4(dot(m0, axis), dot(m1, axis), dot(m2, axis), dot(m3, axis));
    let a4 = max(dot(axis, axis), h(6.2e-5));
    axis = axis * inverseSqrt(a4);
    let lamn = sqrt(sqrt(a4));
    let lam = lamn * trace;

    // λ3 for all four scalar-channel candidates at once (lane c).
    let a2 = axis * axis;
    var nn = h4(0.0);
    { let wr = lamn * axis.x - axis * m0; nn = nn + wr * wr * h4(0.0, 1.0, 1.0, 1.0); }
    { let wr = lamn * axis.y - axis * m1; nn = nn + wr * wr * h4(1.0, 0.0, 1.0, 1.0); }
    { let wr = lamn * axis.z - axis * m2; nn = nn + wr * wr * h4(1.0, 1.0, 0.0, 1.0); }
    { let wr = lamn * axis.w - axis * m3; nn = nn + wr * wr * h4(1.0, 1.0, 1.0, 0.0); }
    var l3v = sqrt(nn / max(h4(1.0) - a2, h4(1e-3))) * trace;
    // Bounds: ≥ the plane's largest variance, ≤ the plane's trace.
    let d1 = max(max(diag.x, diag.y), max(diag.z, diag.w));
    let oh1 = diag == h4(d1);
    let dr = select(diag, h4(-1.0), oh1);
    let d2 = max(max(dr.x, dr.y), max(dr.z, dr.w));
    l3v = clamp(l3v, select(h4(d1), h4(d2), oh1), h4(trace) - diag);

    let sb = max(l3v, diag) * h(48.0 / 49.0) + min(l3v, diag) * h(8.0 / 9.0);
    let smax = max(max(sb.x, sb.y), max(sb.z, sb.w));
    use4 = smax - N4 > lam * h(224.0 / 225.0);
    if (sb.y == smax) { ch = 1u; }
    if (sb.z == smax) { ch = 2u; }
    if (sb.w == smax) { ch = 3u; }
    let ohc = select(h4(0.0), h4(1.0), vec4<u32>(ch) == vec4<u32>(0u, 1u, 2u, 3u));
    idx1 = dot(l3v - diag, ohc) > h(0.0);

    // Fit axis, branch-free for both modes: mode 4 starts from its plane's
    // closed-form vector (plus a whisker of the bbox diagonal for the
    // dominant-channel case where that vector vanishes), mode 6 from its
    // own axis; one masked power step each.
    let col = select(select(select(m0, m1, ch == 1u), m2, ch == 2u), m3, ch == 3u);
    cmask = select(h4(1.0), h4(1.0) - ohc, use4);
    var v = select(axis, (lamn * axis - dot(axis, ohc) * col) * cmask + (hi - lo) * cmask * h(1e-3), use4);
    v = v * inverseSqrt(max(dot(v, v), h(6.2e-5)));
    v = h4(dot(m0, v), dot(m1, v), dot(m2, v), dot(m3, v)) * cmask;
    let vv = dot(v, v);
    axisF = select(h4(0.0), v * inverseSqrt(max(vv, h(6.2e-5))), vv > h(1e-6));
  }

  // Mode-4 scalar plane: 6-bit codes at the channel's exact extremes, index
  // map v = ⌊d·ks + os⌋ in d space. chs = 0 leaves ks = 0 for mode 6.
  let chs = h4(1.0) - cmask;
  let Ls = select(h(7.0), h(3.0), idx1);
  var A0 = u32(floor(dot(lo, chs) * h(63.0) + h(0.5)));
  var A1 = u32(floor(dot(hi, chs) * h(63.0) + h(0.5)));
  var ks = h4(0.0);
  var os = h(0.0);
  {
    let d0a = h(f32((A0 << 2u) | (A0 >> 4u))) * h(1.0 / 255.0);
    let d1a = h(f32((A1 << 2u) | (A1 >> 4u))) * h(1.0 / 255.0);
    let aspan = d1a - d0a;
    if (aspan > h(0.001)) {
      let sca = Ls / aspan;
      ks = chs * (sca * h(1.0 / 16.0));
      os = (dot(p0v, chs) - d0a) * sca + h(0.5);
    }
    // Anchor rule up front: pixel 0 (the d-space origin) indexes at ⌊os⌋;
    // if its MSB would be set, swap the endpoints and mirror the map.
    if (floor(os) >= (Ls + h(1.0)) * h(0.5)) {
      let t = A0; A0 = A1; A1 = t;
      ks = -ks;
      os = Ls + h(1.0) - os;
    }
  }

  // ONE extents pass along the fit axis: projections kept for the colour
  // indices; the scalar-plane indices ride along as float nibble fields
  // (pixels 0–5, 6–11, 12–15; ≤ 2^24, exact).
  var tv: array<h, 16>;
  var t_min = h(64.0);
  var t_max = h(-64.0);
  var ga = 0.0;
  var gb = 0.0;
  var gc = 0.0;
  var w3 = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let t = dot(pix[k], axisF);
    tv[k] = t;
    t_min = min(t_min, t);
    t_max = max(t_max, t);
    var v = f32(clamp(floor(dot(pix[k], ks) + os), h(0.0), Ls));
    // (an exact tie at the mirrored anchor rounds down — equal error)
    if (k == 0u) { v = min(v, f32(floor(Ls * h(0.5)))); }
    if (k < 6u) { ga = ga + v * w3; } else if (k < 12u) { gb = gb + v * w3; } else { gc = gc + v * w3; }
    w3 = select(w3 * 16.0, 1.0, k == 5u || k == 11u);
  }
  let tm = dot(md, axisF);
  let base01 = p0v + md * h(1.0 / 16.0);
  let seed_lo = clamp(base01 + (t_min - tm) * h(1.0 / 16.0) * axisF, h4(0.0), h4(1.0));
  let seed_hi = clamp(base01 + (t_max - tm) * h(1.0 / 16.0) * axisF, h4(0.0), h4(1.0));

  // Endpoint codes, one quantiser for both modes: mode 6 = 7-bit + p-bit
  // (chosen per endpoint by quantisation error, alpha included), mode 4
  // colour = 5-bit.
  let sc = select(h(127.5), h(31.0), use4);
  let cmax = select(h(127.0), h(31.0), use4);
  let y0 = seed_lo * sc;
  let y1 = seed_hi * sc;
  let r0 = min(floor(y0 + h(0.5)), h4(cmax));
  let r1 = min(floor(y1 + h(0.5)), h4(cmax));
  let f0 = min(floor(y0), h4(cmax));
  let f1 = min(floor(y1), h4(cmax));
  let e0r = r0 - y0;
  let e0f = f0 + h(0.5) - y0;
  let e1r = r1 - y1;
  let e1f = f1 + h(0.5) - y1;
  let pp0 = !use4 && dot(e0f, e0f) < dot(e0r, e0r);
  let pp1 = !use4 && dot(e1f, e1f) < dot(e1r, e1r);
  let g0 = select(r0, f0, pp0);
  let g1 = select(r1, f1, pp1);
  var q0c = vec4<u32>(g0);
  var q1c = vec4<u32>(g1);
  var P0 = u32(pp0);
  var P1 = u32(pp1);
  // Decoded: mode 6 (2q + p)/255, mode 4 (q << 3 | q >> 2)/255 = (8q + ⌊q/4⌋)/255.
  let d0 = select(g0 * h(2.0) + h(f32(P0)), g0 * h(8.0) + floor(g0 * h(0.25)), use4) * h(1.0 / 255.0);
  let d1 = select(g1 * h(2.0) + h(f32(P1)), g1 * h(8.0) + floor(g1 * h(0.25)), use4) * h(1.0 / 255.0);
  let Lc = select(h(15.0), select(h(3.0), h(7.0), idx1), use4);

  // Index map from the stored projections: the decoded endpoints'
  // positions along the axis (tau) set the level scale.
  let tau0 = dot((d0 - p0v) * h(16.0), axisF);
  let tau1 = dot((d1 - p0v) * h(16.0), axisF);
  let span = tau1 - tau0;
  var kc = h(0.0);
  var oc = h(0.0);
  if (abs(span) > h(1.0 / 64.0)) {
    kc = Lc / span;
    oc = h(0.5) - tau0 * kc;
  }
  // Anchor rule up front (pixel 0 projects to t = 0, index ⌊oc⌋).
  if (min(floor(oc), Lc) >= (Lc + h(1.0)) * h(0.5)) {
    let tq = q0c; q0c = q1c; q1c = tq;
    let tp = P0; P0 = P1; P1 = tp;
    oc = h(0.5) + tau1 * kc;
    kc = -kc;
  }
  var fa = 0.0;
  var fb = 0.0;
  var fc = 0.0;
  var w = 1.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    var sg = f32(clamp(floor(tv[k] * kc + oc), h(0.0), Lc));
    if (k == 0u) { sg = min(sg, f32(floor(Lc * h(0.5)))); }
    if (k < 6u) { fa = fa + sg * w; } else if (k < 12u) { fb = fb + sg * w; } else { fc = fc + sg * w; }
    w = select(w * 16.0, 1.0, k == 5u || k == 11u);
  }
  let ub = u32(fb);
  let ilo = u32(fa) | (ub << 24u);
  let ihi = (ub >> 8u) | (u32(fc) << 16u);

  let o = bi * 4u;
  if (!use4) {
    dst[o] = 0x40u | (q0c.x << 7u) | (q1c.x << 14u) | (q0c.y << 21u) | (q1c.y << 28u);
    dst[o + 1u] = (q1c.y >> 4u) | (q0c.z << 3u) | (q1c.z << 10u) | (q0c.w << 17u) | (q1c.w << 24u) | (P0 << 31u);
    dst[o + 2u] = P1 | ((ilo & 0x7u) << 1u) | (ilo & 0xFFFFFFF0u);
    dst[o + 3u] = ihi;
  } else {
    let vb = u32(gb);
    let slo = u32(ga) | (vb << 24u);
    let shi = (vb >> 8u) | (u32(gc) << 16u);
    // 2-bit field ← colour (idxMode 0) or scalar (1); 3-bit field ← the other.
    let c2 = compact2(select(ilo, slo, idx1)) | (compact2(select(ihi, shi, idx1)) << 16u);
    let iA = compact3(select(slo, ilo, idx1));
    let iB = compact3(select(shi, ihi, idx1));
    // Rotated-space RGB: position ch carries the original alpha.
    let R0 = select(q0c.x, q0c.w, ch == 0u);
    let G0 = select(q0c.y, q0c.w, ch == 1u);
    let B0 = select(q0c.z, q0c.w, ch == 2u);
    let R1 = select(q1c.x, q1c.w, ch == 0u);
    let G1 = select(q1c.y, q1c.w, ch == 1u);
    let B1 = select(q1c.z, q1c.w, ch == 2u);
    let rot = (ch + 1u) & 3u;
    // Index fields drop the anchors' MSBs: 31 bits (2-bit set) and 47 bits
    // (3-bit set).
    let field2 = (c2 & 1u) | ((c2 >> 2u) << 1u);
    let f_lo = (iA & 3u) | ((iA >> 3u) << 2u) | (iB << 23u);
    let f_hi = iB >> 9u;
    dst[o] = 0x10u | (rot << 5u) | (u32(idx1) << 7u) | (R0 << 8u) | (R1 << 13u) | (G0 << 18u) | (G1 << 23u) | (B0 << 28u);
    dst[o + 1u] = (B0 >> 4u) | (B1 << 1u) | (A0 << 6u) | (A1 << 12u) | ((field2 & 0x3FFFu) << 18u);
    dst[o + 2u] = (field2 >> 14u) | (f_lo << 17u);
    dst[o + 3u] = (f_lo >> 15u) | (f_hi << 17u);
  }
}
`,Gl=class extends Nl{static requiredFeature=xl.BC;static textureFormats=[$.BC7,$.BC7_SRGB];get label(){return`bc7`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return Ul}wgslSourceFastF16(){return Wl}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc7-rgba-unorm-srgb`:`bc7-rgba-unorm`}},Kl=`// ASTC 4×4 LDR compute shader encoder.
//
// One invocation per 4×4 block. Emits 16 bytes = 4 u32s into the storage
// buffer at \`dst[block_index * 4 .. + 3]\`. This is the f32 fallback;
// astc4x4_fast_f16.wgsl is the same algorithm (and documents the design
// measurements) and is preferred when the device reports shader-f16.
//
// ALGORITHM: per-block class selection, then a single-line fit:
//   gray + opaque → CEM 0  (luminance), 5-bit weights, block mode 0x253 —
//                   scalar path: exact min/max endpoints, 32-level weight
//                   assignment, no covariance / iteration / refit needed
//   opaque        → CEM 8  (RGB), 3-channel PCA extents, two bit budgets:
//                   span > 12 → QUANT_192 endpoints (trit ISE) + 4-bit
//                   weights, mode 0x242; span ≤ 12 → 8-bit endpoints +
//                   3-bit weights, mode 0x053
//   translucent   → CEM 12 (RGBA), 2-bit weights, block mode 0x042 — PCA
//                   seed → fused projection + least-squares refit, the fit
//                   pass's weights shipped
// The palette entries of a single-line fit are colinear, so the nearest is
// the rounded projection — no per-entry search. The endpoint ordering rule
// is applied before the weight pass, so no reflection is needed.
//
// RESTRICTED SUBSET + BLOCK LAYOUT: see astc4x4_ref.ts (single partition,
// no dual-plane, CEM 0/8/12, plain-bit weights; block mode derivations,
// the QUANT_192 trit ISE and the weight-stream bit order are documented
// there).
//
// WEIGHT PLACEMENT: stream bit q (bit j of weight k, q = nBits·k + j) lives
// at block bit 127 − q, so a stream word assembled LSB-first maps onto a
// block word with a single reverseBits().
//
// ENDPOINT ORDERING: CEM 8/12 decoders branch into blue contraction when
// sum(e0.rgb) > sum(e1.rgb) (unquantised values); the encoder swaps
// endpoints up front (weights are assigned after the swap, so no
// reflection pass). CEM 0 has no rule (L0 ≤ L1 by construction).

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> int for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's float -> int conversions SATURATE (compares + selects
// around the convert) — to8's four per texel were the costliest.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn fbits(x: f32, mask: u32) -> u32 {
  return bitcast<u32>(x + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}
fn fu3(x: vec3<f32>) -> vec3<u32> {
  return bitcast<vec3<u32>>(x + MAGIC) ^ vec3<u32>(MAGIC_BITS);
}
fn fi4(x: vec4<f32>) -> vec4<i32> {
  return bitcast<vec4<i32>>(bitcast<vec4<u32>>(x + MAGIC) ^ vec4<u32>(MAGIC_BITS));
}

fn to8(v: vec4<f32>) -> vec4<i32> {
  return fi4(clamp(floor(v * 255.0 + 0.5), vec4<f32>(0.0), vec4<f32>(255.0)));
}

// One pass over the block: project every pixel onto the e0→e1 line
// (lmax + 1 colinear levels, so the nearest entry is the rounded
// projection) and accumulate the least-squares normal-equation sums;
// solve for the refit endpoints. Weights are not produced here — the
// caller reprojects against the quantised refit endpoints anyway.
struct Fit { e0: vec4<i32>, e1: vec4<i32>, valid: bool, wstream: u32 };
fn proj_fit(pixels: ptr<function, array<vec4<i32>, 16>>, e0: vec4<i32>, e1: vec4<i32>) -> Fit {
  var out: Fit;
  out.valid = false;
  out.wstream = 0u;
  let dir = vec4<f32>(e1 - e0);
  let dd = dot(dir, dir);
  if (dd == 0.0) { return out; }
  let e0f = vec4<f32>(e0);
  let inv = 3.0 / dd;
  var sAA: f32 = 0.0; var sBB: f32 = 0.0; var sAB: f32 = 0.0;
  var sAV: vec4<f32> = vec4<f32>(0.0); var sBV: vec4<f32> = vec4<f32>(0.0);
  var s_min = 3.0; var s_max = 0.0;
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let v = vec4<f32>((*pixels)[k]);
    let s = clamp(floor(dot(v - e0f, dir) * inv + 0.5), 0.0, 3.0);
    out.wstream = out.wstream | (fbits(s, 3u) << (2u * k));
    s_min = min(s_min, s); s_max = max(s_max, s);
    let b = s * (1.0 / 3.0); let a = 1.0 - b;
    sAA = sAA + a * a; sBB = sBB + b * b; sAB = sAB + a * b;
    sAV = sAV + a * v; sBV = sBV + b * v;
  }
  // Rank-1 guard: if every pixel projects to ONE level the system is
  // singular — det and the numerators are pure float rounding noise and the
  // solve returns garbage endpoints. With ≥2 levels det ≥ 15·(1/3)² ≈ 1.67.
  if (s_min == s_max) { return out; }
  let det = sAA * sBB - sAB * sAB;
  if (abs(det) < 1e-3) { return out; }
  out.e0 = fi4(clamp(round((sBB * sAV - sAB * sBV) / det), vec4<f32>(0.0), vec4<f32>(255.0)));
  out.e1 = fi4(clamp(round((sAA * sBV - sAB * sAV) / det), vec4<f32>(0.0), vec4<f32>(255.0)));
  out.valid = true;
  return out;
}

// Principal colour axis via covariance power-iteration (RGBA, 8-bit integer
// pixel domain), seeded with the bbox diagonal. Returns a unit axis, or
// vec4(0) for a degenerate (constant) block. Used to seed the LSQ fit — the
// bbox diagonal is sign-blind and points across anti-correlated data (normal
// maps, hue edges) instead of along it.
fn principal_axis4(
  pixels: ptr<function, array<vec4<i32>, 16>>,
  mean: vec4<f32>,
  seed: vec4<f32>,
  iters: u32,
) -> vec4<f32> {
  var c0v = vec4<f32>(0.0);
  var c1v = vec4<f32>(0.0);
  var c2v = vec4<f32>(0.0);
  var c3v = vec4<f32>(0.0);
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let d = vec4<f32>((*pixels)[k]) - mean;
    c0v = c0v + d.x * d;
    c1v = c1v + d.y * d;
    c2v = c2v + d.z * d;
    c3v = c3v + d.w * d;
  }
  var v = seed;
  var len = length(v);
  if (len < 1e-9) { return vec4<f32>(0.0); }
  v = v / len;
  for (var iter: u32 = 0u; iter < iters; iter = iter + 1u) {
    let nv = vec4<f32>(dot(c0v, v), dot(c1v, v), dot(c2v, v), dot(c3v, v));
    len = length(nv);
    if (len < 1e-12) { return vec4<f32>(0.0); }
    v = nv / len;
  }
  return v;
}

// Principal RGB axis for opaque blocks (alpha is constant there, so the
// 4th covariance lane is dead weight). Same iteration as principal_axis4.
fn principal_axis3(
  pixels: ptr<function, array<vec4<i32>, 16>>,
  mean: vec3<f32>,
  seed: vec3<f32>,
) -> vec3<f32> {
  var c0v = vec3<f32>(0.0);
  var c1v = vec3<f32>(0.0);
  var c2v = vec3<f32>(0.0);
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let d = vec3<f32>((*pixels)[k].xyz) - mean;
    c0v = c0v + d.x * d;
    c1v = c1v + d.y * d;
    c2v = c2v + d.z * d;
  }
  var v = seed;
  var len = length(v);
  if (len < 1e-9) { return vec3<f32>(0.0); }
  v = v / len;
  for (var iter: u32 = 0u; iter < 8u; iter = iter + 1u) {
    let nv = vec3<f32>(dot(c0v, v), dot(c1v, v), dot(c2v, v));
    len = length(nv);
    if (len < 1e-12) { return vec3<f32>(0.0); }
    v = nv / len;
  }
  return v;
}

// ISE trit-block encoder: 5 trits → the 8-bit T field (the inverse of the
// spec's trit-block decode; see astc4x4_ref.ts).
fn trit_enc(t0: u32, t1: u32, t2: u32, t3: u32, t4: u32) -> u32 {
  let c = select(select((t2 << 4u) | (t1 << 2u) | t0, (t1 << 4u) | (t0 << 2u) | 3u, t2 == 2u), 12u | t0, t2 == 2u && t1 == 2u);
  return select(select((t4 << 7u) | (t3 << 5u) | c, (t3 << 7u) | 96u | c, t4 == 2u), ((c >> 2u) << 5u) | 28u | (c & 3u), t3 == 2u && t4 == 2u);
}

// Nearest QUANT_192 endpoint to x ∈ [0,255]; returns (ISE value =
// trit·64 + bits, unquantised level). See astc4x4_fast_f16.wgsl.
fn q192(x: f32) -> vec2<u32> {
  let v = fu(clamp(floor(x + 0.5), 0.0, 255.0));
  let up = v > 127u;
  var u = select(v, 255u - v, up);
  if ((u & 3u) == 3u) {
    let xu = select(x, 255.0 - x, up);
    u = select(u - 1u, u + 1u, xu > f32(u) && u < 127u);
  }
  return vec2<u32>(((u & 3u) << 6u) | ((u >> 2u) << 1u) | u32(up), select(u, 255u - u, up));
}

// ------------------------------- Entry ---------------------------------- //

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let bx = gid.x;
  let by = gid.y;
  let block_index = by * params.blocks_x + bx;

  let base   = vec2<i32>(i32(bx) * 4, i32(by) * 4);
  let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  var pixels: array<vec4<i32>, 16>;
  var lo = vec4<i32>(255);
  var hi = vec4<i32>(0);
  var isum = vec4<i32>(0);
  var gd = 0; // max |R−G|, |R−B| over the block; 0 ⇔ exactly grayscale
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let p = clamp(base + vec2<i32>(i32(i & 3u), i32(i >> 2u)), vec2<i32>(0, 0), max_xy);
    let px = to8(textureLoad(src_tex, p, 0));
    pixels[i] = px;
    lo = min(lo, px);
    hi = max(hi, px);
    isum = isum + px;
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }
  let opaque = lo.w == 255;

  var w0: u32; var w1: u32; var w2: u32; var w3: u32;

  if (opaque && gd == 0) {
    // ---------------- Luminance path: CEM 0, 5-bit weights ----------------
    // Endpoints at the exact extremes; 32 palette levels make an LSQ refit
    // unnecessary.
    let L0 = u32(lo.x);
    let L1 = u32(hi.x);
    var s0 = 0u; var s1 = 0u; var s2 = 0u;
    if (L1 > L0) {
      let sc = 64.0 / f32(hi.x - lo.x);
      // Exact nearest entry of the QUANT_32 grid: unq = 2w for w ≤ 15,
      // 2w + 2 for w ≥ 16 (4-wide gap at the middle, so uniform rounding
      // is wrong there). Best candidate of each half, keep the closer.
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let u = clamp(f32(pixels[k].x - lo.x) * sc, 0.0, 64.0);
        let wlo = clamp(floor(u * 0.5 + 0.5), 0.0, 15.0);
        let whi = clamp(floor((u - 2.0) * 0.5 + 0.5), 16.0, 31.0);
        let pick = abs(u - wlo * 2.0) <= abs(u - (whi * 2.0 + 2.0));
        let w = fbits(select(whi, wlo, pick), 31u);
        // Stream bit q = 5k + j; straddles handled with constant shifts.
        let off = 5u * k;
        if (off < 28u) { s0 = s0 | (w << off); }
        else if (off == 30u) { s0 = s0 | (w << 30u); s1 = s1 | (w >> 2u); }
        else if (off < 60u) { s1 = s1 | (w << (off - 32u)); }
        else if (off == 60u) { s1 = s1 | (w << 28u); s2 = s2 | (w >> 4u); }
        else { s2 = s2 | (w << (off - 64u)); }
      }
    }
    // Mode 0x253, partitions−1 = 0, CEM 0, L0 @17, L1 @25 (top bit spills
    // into w1 bit 0); stream words map onto block words via reverseBits.
    w0 = 0x253u | (L0 << 17u) | (L1 << 25u);
    w1 = (L1 >> 7u) | reverseBits(s2);
    w2 = reverseBits(s1);
    w3 = reverseBits(s0);
  } else if (opaque) {
    // ------------- Opaque colour: CEM 8, two bit budgets -------------------
    // span > 12 → QUANT_192 endpoints + 4-bit weights (mode 0x242), else
    // exact 8-bit endpoints + 3-bit weights (mode 0x053); endpoints are the
    // bbox-clamped PCA extents. See astc4x4_fast_f16.wgsl for the design
    // and measurements.
    let mean3 = vec3<f32>(isum.xyz) * (1.0 / 16.0);
    let lo3 = vec3<f32>(lo.xyz);
    let hi3 = vec3<f32>(hi.xyz);
    var x0 = lo3;
    var x1 = hi3;
    let axis = principal_axis3(&pixels, mean3, hi3 - lo3);
    if (dot(axis, axis) > 0.0) {
      var t_min: f32 = 1e30;
      var t_max: f32 = -1e30;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(vec3<f32>(pixels[k].xyz) - mean3, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      x0 = clamp(mean3 + t_min * axis, lo3, hi3);
      x1 = clamp(mean3 + t_max * axis, lo3, hi3);
    }
    let span3 = hi.xyz - lo.xyz;
    let small = max(max(span3.x, span3.y), span3.z) <= 12;
    var r0: vec2<u32>; var g0: vec2<u32>; var b0: vec2<u32>;
    var r1: vec2<u32>; var g1: vec2<u32>; var b1: vec2<u32>;
    if (small) {
      let q0 = fu3(clamp(floor(x0 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      let q1 = fu3(clamp(floor(x1 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      r0 = vec2<u32>(q0.x); g0 = vec2<u32>(q0.y); b0 = vec2<u32>(q0.z);
      r1 = vec2<u32>(q1.x); g1 = vec2<u32>(q1.y); b1 = vec2<u32>(q1.z);
    } else {
      r0 = q192(x0.x); g0 = q192(x0.y); b0 = q192(x0.z);
      r1 = q192(x1.x); g1 = q192(x1.y); b1 = q192(x1.z);
    }
    // Blue-contraction ordering on the unquantised levels.
    if (r0.y + g0.y + b0.y > r1.y + g1.y + b1.y) {
      let tr = r0; r0 = r1; r1 = tr;
      let tg = g0; g0 = g1; g1 = tg;
      let tb = b0; b0 = b1; b1 = tb;
    }
    let d0 = vec3<f32>(vec3<u32>(r0.y, g0.y, b0.y));
    let d1 = vec3<f32>(vec3<u32>(r1.y, g1.y, b1.y));
    // One weight loop for both budgets; weights as 4-bit nibbles.
    let lmax = select(15.0, 7.0, small);
    let dir = d1 - d0;
    let dd = dot(dir, dir);
    var s0 = 0u; var s1 = 0u;
    if (dd > 0.0) {
      let inv = lmax / dd;
      for (var k: u32 = 0u; k < 8u; k = k + 1u) {
        let w = fbits(clamp(floor(dot(vec3<f32>(pixels[k].xyz) - d0, dir) * inv + 0.5), 0.0, lmax), 15u);
        s0 = s0 | (w << (4u * k));
      }
      for (var k: u32 = 8u; k < 16u; k = k + 1u) {
        let w = fbits(clamp(floor(dot(vec3<f32>(pixels[k].xyz) - d0, dir) * inv + 0.5), 0.0, lmax), 15u);
        s1 = s1 | (w << (4u * (k - 8u)));
      }
    }
    if (small) {
      // Mode 0x053: plain 8-bit endpoints; the 3-bit weight stream is the
      // nibbles compacted (8 nibbles → 24 bits).
      var c0 = (s0 & 0x07070707u) | ((s0 & 0x70707070u) >> 1u);
      c0 = (c0 & 0x003F003Fu) | ((c0 & 0x3F003F00u) >> 2u);
      c0 = (c0 & 0x00000FFFu) | ((c0 & 0x0FFF0000u) >> 4u);
      var c1 = (s1 & 0x07070707u) | ((s1 & 0x70707070u) >> 1u);
      c1 = (c1 & 0x003F003Fu) | ((c1 & 0x3F003F00u) >> 2u);
      c1 = (c1 & 0x00000FFFu) | ((c1 & 0x0FFF0000u) >> 4u);
      w0 = 0x053u | (8u << 13u) | (r0.x << 17u) | (r1.x << 25u);
      w1 = (r1.x >> 7u) | (g0.x << 1u) | (g1.x << 9u) | (b0.x << 17u) | (b1.x << 25u);
      w2 = (b1.x >> 7u) | reverseBits(c1 >> 8u);
      w3 = reverseBits(c0 | (c1 << 24u));
    } else {
      // Mode 0x242: trit-ISE QUANT_192 endpoints (v0..v5 = R0 R1 G0 G1 B0
      // B1, 46 bits from bit 17: group 1 = v0..v4 with trit field T, group
      // 2 = v5 with its lone trit as 2 bits), 4-bit weights.
      let tg = trit_enc(r0.x >> 6u, r1.x >> 6u, g0.x >> 6u, g1.x >> 6u, b0.x >> 6u);
      w0 = 0x242u | (8u << 13u) | ((r0.x & 63u) << 17u) | ((tg & 3u) << 23u) | ((r1.x & 63u) << 25u) | (((tg >> 2u) & 1u) << 31u);
      w1 = ((tg >> 3u) & 1u) | ((g0.x & 63u) << 1u) | (((tg >> 4u) & 1u) << 7u) | ((g1.x & 63u) << 8u)
        | (((tg >> 5u) & 3u) << 14u) | ((b0.x & 63u) << 16u) | ((tg >> 7u) << 22u) | ((b1.x & 63u) << 23u)
        | ((b1.x >> 6u) << 29u);
      w2 = reverseBits(s1);
      w3 = reverseBits(s0);
    }
  } else {
    // ------------- Translucent: CEM 12, 2-bit weights, PCA seed + refit ----
    let mean = vec4<f32>(isum) * (1.0 / 16.0);

    // Fused LSQ fit seeded from the block's principal RGBA axis (4 power
    // iterations — the refit absorbs residual axis error) at the exact
    // projection extents. The refit is clamped to the block bbox: on
    // multi-cluster blocks the unconstrained solve extrapolates outside the
    // block's colours and the per-channel clamp would bend the hue.
    var seed0 = lo;
    var seed1 = hi;
    let axis = principal_axis4(&pixels, mean, vec4<f32>(hi - lo), 4u);
    if (dot(axis, axis) > 0.0) {
      var t_min: f32 = 1e30;
      var t_max: f32 = -1e30;
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(vec4<f32>(pixels[k]) - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      seed0 = fi4(clamp(round(mean + t_min * axis), vec4<f32>(0.0), vec4<f32>(255.0)));
      seed1 = fi4(clamp(round(mean + t_max * axis), vec4<f32>(0.0), vec4<f32>(255.0)));
    }
    var e0 = lo;
    var e1 = hi;
    var fitStream = 0u;
    var haveFitWeights = false;
    let r = proj_fit(&pixels, seed0, seed1);
    if (r.valid) {
      e0 = clamp(r.e0, lo, hi);
      e1 = clamp(r.e1, lo, hi);
      fitStream = r.wstream;
      haveFitWeights = true;
    }
    var swapped = false;
    if (e0.x + e0.y + e0.z > e1.x + e1.y + e1.z) {
      let tmp = e0; e0 = e1; e1 = tmp;
      swapped = true;
    }
    let E0 = vec4<u32>(e0);
    let E1 = vec4<u32>(e1);
    // Valid fits ship the fit-pass weights; the blue-contraction swap is a
    // full reflection w → 3−w = bitwise NOT of the packed stream.
    var s0 = 0u;
    if (haveFitWeights) {
      s0 = select(fitStream, ~fitStream, swapped);
    } else {
      let dir = vec4<f32>(e1 - e0);
      let dd = dot(dir, dir);
      let e0f = vec4<f32>(e0);
      if (dd > 0.0) {
        let inv = 3.0 / dd;
        for (var k: u32 = 0u; k < 16u; k = k + 1u) {
          let w = fbits(clamp(floor(dot(vec4<f32>(pixels[k]) - e0f, dir) * inv + 0.5), 0.0, 3.0), 3u);
          s0 = s0 | (w << (2u * k));
        }
      }
    }
    // Mode 0x042, CEM 12 @13, endpoints R0 R1 G0 G1 B0 B1 A0 A1 from 17.
    w0 = 0x042u | (12u << 13u) | (E0.x << 17u) | (E1.x << 25u);
    w1 = (E1.x >> 7u) | (E0.y << 1u) | (E1.y << 9u) | (E0.z << 17u) | (E1.z << 25u);
    w2 = (E1.z >> 7u) | (E0.w << 1u) | (E1.w << 9u);
    w3 = reverseBits(s0);
  }

  let out = block_index * 4u;
  dst[out + 0u] = w0;
  dst[out + 1u] = w1;
  dst[out + 2u] = w2;
  dst[out + 3u] = w3;
}
`,ql=`// astc4x4 encoder — f16 variant (requires the shader-f16 feature). Same
// algorithm as the f32 fallback in astc4x4.wgsl, with the projection / fit
// math in f16:
//
//   • THREE block classes, picked per block from the loaded pixels (the
//     ASTC bit budget trades endpoint bits against weight bits, so a block
//     only pays for the channels it uses):
//       gray + opaque → CEM 0  (luminance), 5-bit weights, mode 0x253
//       opaque        → CEM 8  (RGB), two budgets:
//                         span > 12  → QUANT_192 endpoints + 4-bit
//                                      weights (QUANT_16), mode 0x242
//                         span ≤ 12  → QUANT_256 endpoints + 3-bit
//                                      weights (QUANT_8), mode 0x053
//       translucent   → CEM 12 (RGBA), 2-bit weights, mode 0x042
//     "gray" = every texel R == G == B exactly (f16 equality is exact for
//     8-bit sources), "opaque" = every texel A == 1. Every class fills the
//     128-bit block; the old opaque layout (8-bit endpoints + 3-bit weights
//     for every block) left 15 bits unused.
//   • OPAQUE BUDGETS. 16 weight levels need QUANT_192 endpoints (46 bits)
//     to fit — trit-ISE coded, 1/4 of the 8-bit values fall on excluded
//     slots and round to a neighbour. On wide blocks the finer weights win
//     by far (+0.6..1.2 dB on photographic colour); when the block's colour
//     span is small the endpoint error dominates instead (the weight error
//     scales with the span, the endpoint error doesn't), and exact 8-bit
//     endpoints with 8 levels win (the 12-level threshold was swept:
//     8/12/16/24 on the /eval corpus). Both budgets share ONE weight loop
//     (weights accumulate as 4-bit nibbles; the 3-bit stream is compacted
//     afterwards) — two loops measured ~8% slower on mixed warps.
//   • The opaque path runs in 3-channel math (alpha is constant): the dead
//     4th lane in the covariance, power iteration, extents and weight
//     loops cost ~10% of the kernel. Opaque endpoints are the PCA extents
//     (8 power iterations; 6 measured −0.1 dB on normal maps), bbox-clamped
//     — no LSQ refit: with 8–16 weight levels a converged axis carries the
//     quality.
//   • QUANT_16 weight levels are not uniform (0 4 8 12 17 21 25 29 35 …);
//     the weights are the uniformly rounded projection anyway — the exact
//     nearest-level mapping measured +0.03..0.06 dB for +15% GPU.
//   • The GRAY path is scalar — no covariance, no power iteration — in
//     [0,255]-integer f16 math (exact endpoints, and 64/span ≤ 64 never
//     overflows f16, unlike a [0,1]-domain 1/dd).
//   • TRANSLUCENT blocks: PCA seed (4 power iterations) → fused projection
//     + LSQ refit (the 4-level grid is coarse enough to need it, and the fit
//     pulls the line through the dominant cluster of multi-cluster blocks)
//     → the fit-pass weights are shipped without a reprojection. A
//     3-bit-weight + QUANT_192 translucent budget measured +1.5 dB on
//     translucent content but +10..20% GPU there — not taken.
//   • f16 range: projection directions are pre-scaled by 32 — a shallow
//     block (endpoints ~1/255 apart) has dd ≈ 1.5e-5, where L/dd overflows
//     f16 (max 65504) and the projection dots go subnormal, turning weights
//     and the refit to garbage (banding on smooth gradients). Scaled, every
//     intermediate stays in f16's normal range (worst case, 16 levels:
//     inv = 480/0.0157 ≈ 3.1e4).
//   • Endpoint ordering (the blue-contraction rule: sum(e0.rgb) must not
//     exceed sum(e1.rgb), compared on the UNQUANTISED values) is applied
//     BEFORE the weight pass, so no weight-reflection pass is needed.
//   • Weight streams are accumulated LSB-first into u32 words and placed
//     into the block's reversed-bit-order field with reverseBits() —
//     stream bit q lives at block bit 127 − q.
//
// BLOCK LAYOUTS + ISE: see astc4x4_ref.ts (single partition, CEM 0/8/12,
// trit-ISE QUANT_192 endpoints, plain-bit weights, block modes
// 0x253/0x242/0x053/0x042).
//
// The host selects this module only when the device reports shader-f16,
// falling back to astc4x4.wgsl otherwise.
enable f16;
alias h = f16;
alias h3 = vec3<f16>;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's u32(float) is a SATURATING conversion (compares + selects
// around the convert): the per-texel weight conversions alone cost ~1.5% GPU.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn hbits(x: f16, mask: u32) -> u32 {
  return bitcast<u32>(f32(x) + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}
fn fu3(x: vec3<f32>) -> vec3<u32> {
  return bitcast<vec3<u32>>(x + MAGIC) ^ vec3<u32>(MAGIC_BITS);
}
fn fu4(x: vec4<f32>) -> vec4<u32> {
  return bitcast<vec4<u32>>(x + MAGIC) ^ vec4<u32>(MAGIC_BITS);
}

// Fused projection + least-squares refit against the 4-level QUANT_4
// palette (translucent blocks). Returns the refit endpoints and the
// projection's packed weight stream.
struct Fit { e0: h4, e1: h4, valid: bool, wstream: u32 };
fn proj_fit(pix: ptr<function, array<h4, 16>>, e0: h4, e1: h4) -> Fit {
  var out: Fit;
  out.valid = false;
  out.wstream = 0u;
  // Spans below ~0.7 of an 8-bit step (dd₃₂ < 0.008, possible only for
  // non-8-bit sources) are treated as flat.
  let dir = (e1 - e0) * h(32.0);
  let dd = dot(dir, dir);
  if (dd < h(0.008)) { return out; }
  let inv = h(96.0) / dd; // 32·3/dd₃₂ ≡ 3/dd
  var sAA = h(0.0); var sBB = h(0.0); var sAB = h(0.0);
  var sAV = h4(0.0); var sBV = h4(0.0);
  var s_min = h(3.0); var s_max = h(0.0);
  // Value sums accumulate v − e0 (the basis is affine, a + b = 1, so the fit
  // commutes with the shift): accumulators scale with the block span, keeping
  // f16 rounding a fraction of the span instead of ±1 level at high absolute
  // values.
  for (var k: u32 = 0u; k < 16u; k = k + 1u) {
    let vr = (*pix)[k] - e0;
    let s = clamp(floor(dot(vr, dir) * inv + h(0.5)), h(0.0), h(3.0));
    out.wstream = out.wstream | (hbits(s, 3u) << (2u * k));
    s_min = min(s_min, s); s_max = max(s_max, s);
    let b = s * h(1.0 / 3.0);
    let a = h(1.0) - b;
    sAA = sAA + a * a; sBB = sBB + b * b; sAB = sAB + a * b;
    sAV = sAV + a * vr; sBV = sBV + b * vr;
  }
  // Rank-1 guard: if every pixel projects to ONE level the system is
  // singular — det/numerators are pure f16 rounding noise. With ≥2 distinct
  // levels det = Σ_i<j (b_j − b_i)² ≥ 15·(1/3)² ≈ 1.67 — 0.5 separates
  // cleanly.
  if (s_min == s_max) { return out; }
  let det = sAA * sBB - sAB * sAB;
  if (abs(det) < h(0.5)) { return out; }
  out.e0 = clamp(e0 + (sBB * sAV - sAB * sBV) / det, h4(0.0), h4(1.0));
  out.e1 = clamp(e0 + (sAA * sBV - sAB * sAV) / det, h4(0.0), h4(1.0));
  out.valid = true;
  return out;
}

// ISE trit-block encoder: 5 trits → the 8-bit T field (the inverse of the
// spec's trit-block decode; all 243 tuples round-trip — see the ref tests).
fn trit_enc(t0: u32, t1: u32, t2: u32, t3: u32, t4: u32) -> u32 {
  let c = select(select((t2 << 4u) | (t1 << 2u) | t0, (t1 << 4u) | (t0 << 2u) | 3u, t2 == 2u), 12u | t0, t2 == 2u && t1 == 2u);
  return select(select((t4 << 7u) | (t3 << 5u) | c, (t3 << 7u) | 96u | c, t4 == 2u), ((c >> 2u) << 5u) | 28u | (c & 3u), t3 == 2u && t4 == 2u);
}

// Nearest QUANT_192 endpoint (one trit + 6 bits) to x ∈ [0,255]. The 192
// unquantised levels are every value ≤ 127 that is not ≡ 3 (mod 4), plus
// their mirror images 255 − u above: lower-half value u = 4q + t (t < 3)
// is ISE value trit t, bits q << 1; the upper half sets bit 0 (the spec's
// A-mask inversion). A value that falls on an excluded slot moves to the
// nearer representable neighbour (a fixed direction instead costs up to
// 0.4 dB on smooth content). Returns (ISE value = trit·64 + bits, level).
fn q192(x: f32) -> vec2<u32> {
  let v = fu(clamp(floor(x + 0.5), 0.0, 255.0));
  let up = v > 127u;
  var u = select(v, 255u - v, up);
  if ((u & 3u) == 3u) {
    let xu = select(x, 255.0 - x, up);
    u = select(u - 1u, u + 1u, xu > f32(u) && u < 127u);
  }
  return vec2<u32>(((u & 3u) << 6u) | ((u >> 2u) << 1u) | u32(up), select(u, 255u - u, up));
}

fn q8(e: h4) -> vec4<u32> {
  return fu4(vec4<f32>(clamp(floor(e * h(255.0) + h(0.5)), h4(0.0), h4(255.0))));
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);
  let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);

  // Load pass. gd tracks the largest chroma deviation — 0 iff the block is
  // exactly grayscale (equal 8-bit channels convert to identical f16s).
  var pix: array<h4, 16>;
  var lo = h4(1.0);
  var hi = h4(0.0);
  var mean = h4(0.0);
  var gd = h(0.0);
  for (var i: u32 = 0u; i < 16u; i = i + 1u) {
    let p = clamp(base + vec2<i32>(i32(i & 3u), i32(i >> 2u)), vec2<i32>(0), mx);
    let px = h4(textureLoad(src_tex, p, 0));
    pix[i] = px; lo = min(lo, px); hi = max(hi, px);
    mean = mean + px;
    gd = max(gd, max(abs(px.x - px.y), abs(px.x - px.z)));
  }
  mean = mean * h(1.0 / 16.0);
  let opaque = lo.w == h(1.0);

  var w0: u32; var w1: u32; var w2: u32; var w3: u32;

  if (opaque && gd == h(0.0)) {
    // ---------------- Luminance path: CEM 0, 5-bit weights ----------------
    // Scalar [0,255]-integer domain. Endpoints at the exact extremes (the
    // 8-bit values round-trip f16 exactly); 32 palette levels make an LSQ
    // refit unnecessary.
    let L0 = hbits(floor(lo.x * h(255.0) + h(0.5)), 255u);
    let L1 = hbits(floor(hi.x * h(255.0) + h(0.5)), 255u);
    var s0 = 0u; var s1 = 0u; var s2 = 0u;
    if (L1 > L0) {
      let l0f = h(f32(L0));
      let sc = h(64.0) / h(f32(L1 - L0)); // span ≥ 1 → sc ≤ 64, no overflow
      // Exact nearest entry of the QUANT_32 grid: unq = 2w for w ≤ 15,
      // 2w + 2 for w ≥ 16 (the grid has a 4-wide gap at the middle, so
      // uniform rounding is wrong there). Evaluate the best candidate of
      // each half and keep the closer.
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let v = floor(pix[k].x * h(255.0) + h(0.5)) - l0f; // exact integer
        let u = clamp(v * sc, h(0.0), h(64.0));
        let wlo = clamp(floor(u * h(0.5) + h(0.5)), h(0.0), h(15.0));
        let whi = clamp(floor((u - h(2.0)) * h(0.5) + h(0.5)), h(16.0), h(31.0));
        let pick = abs(u - wlo * h(2.0)) <= abs(u - (whi * h(2.0) + h(2.0)));
        let w = hbits(select(whi, wlo, pick), 31u);
        // Stream bit q = 5k + j; straddles handled with constant shifts.
        let off = 5u * k;
        if (off < 28u) { s0 = s0 | (w << off); }
        else if (off == 30u) { s0 = s0 | (w << 30u); s1 = s1 | (w >> 2u); }
        else if (off < 60u) { s1 = s1 | (w << (off - 32u)); }
        else if (off == 60u) { s1 = s1 | (w << 28u); s2 = s2 | (w >> 4u); }
        else { s2 = s2 | (w << (off - 64u)); }
      }
    }
    // Mode 0x253, partitions−1 = 0, CEM 0, L0 @17, L1 @25 (top bit spills
    // into w1 bit 0); stream word q∈[0,31] → block bits 127…96 via
    // reverseBits, q∈[32,63] → 95…64, q∈[64,79] → 63…48.
    w0 = 0x253u | (L0 << 17u) | (L1 << 25u);
    w1 = (L1 >> 7u) | reverseBits(s2);
    w2 = reverseBits(s1);
    w3 = reverseBits(s0);
  } else if (opaque) {
    // ------------- Opaque colour: CEM 8, two bit budgets (header) -------------
    // 3-channel math throughout (alpha is constant 1 here, so a 4-lane
    // pass would carry a dead lane through the covariance, iteration,
    // extents and weight loops).
    //
    // Seed endpoints from the block's principal colour axis (covariance
    // power-iteration, seeded with the bbox diagonal). The bbox diagonal is
    // sign-blind: on anti-correlated channels (normal maps, hue edges) it
    // points across the data instead of along it. Deviations are
    // pre-scaled ×16 so covariance entries for shallow blocks stay in f16's
    // normal range (span ~1/255 → d² ≈ 1e-3) while full-range sums stay
    // ≤4096; the iteration renormalises by the max component (a plain
    // length() of the matvec output could overflow f16), so only the
    // direction survives.
    let lo3 = lo.xyz;
    let hi3 = hi.xyz;
    let mean3 = mean.xyz;
    var c0v = h3(0.0);
    var c1v = h3(0.0);
    var c2v = h3(0.0);
    for (var k: u32 = 0u; k < 16u; k = k + 1u) {
      let d = (pix[k].xyz - mean3) * h(16.0);
      c0v = c0v + d.x * d;
      c1v = c1v + d.y * d;
      c2v = c2v + d.z * d;
    }
    var seed_lo = lo3;
    var seed_hi = hi3;
    var axis = hi3 - lo3;
    var axis_ok = true;
    // 8 iterations: the axis IS the endpoint quality here (no refit).
    for (var it: u32 = 0u; it < 8u; it = it + 1u) {
      let nv = h3(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), abs(nv.z));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      var t_min = h(4.0);
      var t_max = h(-4.0);
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pix[k].xyz - mean3, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      seed_lo = mean3 + t_min * axis;
      seed_hi = mean3 + t_max * axis;
    }
    // Endpoints: the PCA extents, bbox-clamped (on multi-cluster blocks the
    // axis extents overshoot the data per channel and would decode to
    // colours that exist nowhere in the block).
    let x0 = vec3<f32>(clamp(seed_lo, lo3, hi3)) * 255.0;
    let x1 = vec3<f32>(clamp(seed_hi, lo3, hi3)) * 255.0;
    // Bit budget: span ≤ 12 → exact QUANT_256 endpoints + 8 weight levels
    // (mode 0x053), wider → QUANT_192 endpoints + 16 levels (mode 0x242).
    let span3 = hi3 - lo3;
    let small = max(max(span3.x, span3.y), span3.z) <= h(12.0 / 255.0);
    var r0: vec2<u32>; var g0: vec2<u32>; var b0: vec2<u32>;
    var r1: vec2<u32>; var g1: vec2<u32>; var b1: vec2<u32>;
    if (small) {
      let e0 = fu3(clamp(floor(x0 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      let e1 = fu3(clamp(floor(x1 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      r0 = vec2<u32>(e0.x); g0 = vec2<u32>(e0.y); b0 = vec2<u32>(e0.z);
      r1 = vec2<u32>(e1.x); g1 = vec2<u32>(e1.y); b1 = vec2<u32>(e1.z);
    } else {
      r0 = q192(x0.x); g0 = q192(x0.y); b0 = q192(x0.z);
      r1 = q192(x1.x); g1 = q192(x1.y); b1 = q192(x1.z);
    }
    // Blue-contraction ordering on the UNQUANTISED levels, before the
    // weight pass so the weights come out oriented (no reflection).
    if (r0.y + g0.y + b0.y > r1.y + g1.y + b1.y) {
      let tr = r0; r0 = r1; r1 = tr;
      let tg = g0; g0 = g1; g1 = tg;
      let tb = b0; b0 = b1; b1 = tb;
    }
    let d0 = h3(vec3<f32>(vec3<u32>(r0.y, g0.y, b0.y))) * h(1.0 / 255.0);
    let d1 = h3(vec3<f32>(vec3<u32>(r1.y, g1.y, b1.y))) * h(1.0 / 255.0);
    // Weight pass — ONE loop for both budgets (mixed warps would otherwise
    // run two): weights land as 4-bit nibbles, levels = 16 or 8. ×32
    // pre-scale as in the other formats (distinct levels are ≥1/255 apart,
    // so dd₃₂ ≥ 0.0157 and the flat threshold only catches identical ones).
    let lmax = select(h(15.0), h(7.0), small);
    let dir = (d1 - d0) * h(32.0);
    let dd = dot(dir, dir);
    var s0 = 0u; var s1 = 0u;
    if (dd >= h(0.008)) {
      let inv = lmax * h(32.0) / dd;
      for (var k: u32 = 0u; k < 8u; k = k + 1u) {
        let w = hbits(clamp(floor(dot(pix[k].xyz - d0, dir) * inv + h(0.5)), h(0.0), lmax), 15u);
        s0 = s0 | (w << (4u * k));
      }
      for (var k: u32 = 8u; k < 16u; k = k + 1u) {
        let w = hbits(clamp(floor(dot(pix[k].xyz - d0, dir) * inv + h(0.5)), h(0.0), lmax), 15u);
        s1 = s1 | (w << (4u * (k - 8u)));
      }
    }
    if (small) {
      // Mode 0x053: endpoints as plain bytes from bit 17; the 3-bit weight
      // stream (48 bits) is the nibbles compacted: 8 nibbles → 24 bits.
      var c0 = (s0 & 0x07070707u) | ((s0 & 0x70707070u) >> 1u);
      c0 = (c0 & 0x003F003Fu) | ((c0 & 0x3F003F00u) >> 2u);
      c0 = (c0 & 0x00000FFFu) | ((c0 & 0x0FFF0000u) >> 4u);
      var c1 = (s1 & 0x07070707u) | ((s1 & 0x70707070u) >> 1u);
      c1 = (c1 & 0x003F003Fu) | ((c1 & 0x3F003F00u) >> 2u);
      c1 = (c1 & 0x00000FFFu) | ((c1 & 0x0FFF0000u) >> 4u);
      w0 = 0x053u | (8u << 13u) | (r0.x << 17u) | (r1.x << 25u);
      w1 = (r1.x >> 7u) | (g0.x << 1u) | (g1.x << 9u) | (b0.x << 17u) | (b1.x << 25u);
      w2 = (b1.x >> 7u) | reverseBits(c1 >> 8u);
      w3 = reverseBits(c0 | (c1 << 24u));
    } else {
      // Mode 0x242, CEM 8 @13. Endpoint ISE (v0..v5 = R0 R1 G0 G1 B0 B1,
      // 46 bits from bit 17): group 1 = v0..v4 with trit field T, group 2 =
      // v5 with its lone trit as 2 bits (T of (t5,0,0,0,0) is t5 itself).
      // Weight stream bit q = 4k + j lives at block bit 127 − q.
      let tg = trit_enc(r0.x >> 6u, r1.x >> 6u, g0.x >> 6u, g1.x >> 6u, b0.x >> 6u);
      w0 = 0x242u | (8u << 13u) | ((r0.x & 63u) << 17u) | ((tg & 3u) << 23u) | ((r1.x & 63u) << 25u) | (((tg >> 2u) & 1u) << 31u);
      w1 = ((tg >> 3u) & 1u) | ((g0.x & 63u) << 1u) | (((tg >> 4u) & 1u) << 7u) | ((g1.x & 63u) << 8u)
        | (((tg >> 5u) & 3u) << 14u) | ((b0.x & 63u) << 16u) | ((tg >> 7u) << 22u) | ((b1.x & 63u) << 23u)
        | ((b1.x >> 6u) << 29u);
      w2 = reverseBits(s1);
      w3 = reverseBits(s0);
    }
  } else {
    // ------ Translucent: CEM 12, 2-bit weights, PCA seed + LSQ refit ------
    // Seed from the principal RGBA axis (covariance power iteration, bbox
    // diagonal start — sign-blind on anti-correlated channels, hence the
    // iteration). Deviations pre-scaled ×16 (f16 normal range for shallow
    // blocks, full-range sums ≤4096); renormalised by the max component.
    var c0v = h4(0.0);
    var c1v = h4(0.0);
    var c2v = h4(0.0);
    var c3v = h4(0.0);
    for (var k: u32 = 0u; k < 16u; k = k + 1u) {
      let d = (pix[k] - mean) * h(16.0);
      c0v = c0v + d.x * d;
      c1v = c1v + d.y * d;
      c2v = c2v + d.z * d;
      c3v = c3v + d.w * d;
    }
    var seed_lo = lo;
    var seed_hi = hi;
    var axis = hi - lo;
    var axis_ok = true;
    // 4 iterations: the refit absorbs residual axis error (4 more measured
    // 0.000 dB on the alpha card).
    for (var it: u32 = 0u; it < 4u; it = it + 1u) {
      let nv = h4(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis), dot(c3v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), max(abs(nv.z), abs(nv.w)));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      var t_min = h(4.0);
      var t_max = h(-4.0);
      for (var k: u32 = 0u; k < 16u; k = k + 1u) {
        let t = dot(pix[k] - mean, axis);
        t_min = min(t_min, t);
        t_max = max(t_max, t);
      }
      seed_lo = clamp(mean + t_min * axis, h4(0.0), h4(1.0));
      seed_hi = clamp(mean + t_max * axis, h4(0.0), h4(1.0));
    }
    // Refit result clamped to the block bbox: on multi-cluster blocks the
    // unconstrained solve extrapolates outside the block's colours and the
    // per-channel [0,1] clamp would bend the hue.
    var e0 = lo;
    var e1 = hi;
    var fitStream = 0u;
    var haveFitWeights = false;
    let r = proj_fit(&pix, seed_lo, seed_hi);
    if (r.valid) {
      e0 = clamp(r.e0, lo, hi);
      e1 = clamp(r.e1, lo, hi);
      fitStream = r.wstream;
      haveFitWeights = true;
    }
    var E0 = q8(e0);
    var E1 = q8(e1);
    var swapped = false;
    if (E0.x + E0.y + E0.z > E1.x + E1.y + E1.z) {
      let t = E0; E0 = E1; E1 = t;
      swapped = true;
    }
    // Valid fits ship the FIT-PASS weights instead of reprojecting (a whole
    // 16-pixel pass for −0.09 dB on the alpha card); the swap is a full
    // reflection w → 3 − w, i.e. bitwise NOT of the stream. Degenerate fits
    // reproject against the bbox endpoints.
    var s0 = 0u;
    if (haveFitWeights) {
      s0 = select(fitStream, ~fitStream, swapped);
    } else {
      let d0 = h4(vec4<f32>(E0)) * h(1.0 / 255.0);
      let d1 = h4(vec4<f32>(E1)) * h(1.0 / 255.0);
      let dir = (d1 - d0) * h(32.0);
      let dd = dot(dir, dir);
      if (dd >= h(0.008)) {
        let inv = h(96.0) / dd;
        for (var k: u32 = 0u; k < 16u; k = k + 1u) {
          let w = hbits(clamp(floor(dot(pix[k] - d0, dir) * inv + h(0.5)), h(0.0), h(3.0)), 3u);
          s0 = s0 | (w << (2u * k));
        }
      }
    }
    // Mode 0x042, CEM 12 @13, endpoints R0 R1 G0 G1 B0 B1 A0 A1 from 17.
    w0 = 0x042u | (12u << 13u) | (E0.x << 17u) | (E1.x << 25u);
    w1 = (E1.x >> 7u) | (E0.y << 1u) | (E1.y << 9u) | (E0.z << 17u) | (E1.z << 25u);
    w2 = (E1.z >> 7u) | (E0.w << 1u) | (E1.w << 9u);
    w3 = reverseBits(s0);
  }

  let o = bi * 4u;
  dst[o] = w0; dst[o + 1u] = w1; dst[o + 2u] = w2; dst[o + 3u] = w3;
}
`,Jl=`// astc4x4 encoder for OPAQUE sources — f16 (requires the shader-f16 feature).
//
// The host selects this module instead of astc4x4_fast_f16.wgsl when the
// caller promises that every texel of the source has alpha 255 (see
// \`EncodeOptions.opaque\`; \`compressTexture\` derives the promise from the
// image file itself — JPEG, PNG without an alpha channel or tRNS chunk, WebP
// without alpha). It is the general kernel's algorithm restricted to the
// two opaque block classes, and produces blocks of the same quality (within
// 0.02 dB on real textures, +0.08 dB on the colour test card):
//
//       gray   → CEM 0 (luminance), 5-bit weights, mode 0x253
//       colour → CEM 8 (RGB): QUANT_192 endpoints + 4-bit weights (mode
//                0x242) when the block spans more than 12 levels, exact
//                8-bit endpoints + 3-bit weights (mode 0x053) otherwise
//
// (principal-axis endpoints from a covariance power iteration seeded with
// the largest-variance column, bbox-clamped; rounded-projection weights —
// astc4x4_fast_f16.wgsl documents the design measurements, astc4x4_ref.ts
// the block layouts and ISE.)
//
// What the promise buys is a different SHAPE, which is where the time goes
// on mobile GPUs:
//   • 12 texture fetches per block instead of 16: three channels × four
//     textureGather quads, no alpha. Adreno's cost is close to proportional
//     to the fetch count.
//   • No translucent path. The general kernel's RGBA covariance + refit is
//     the largest part of its code, and mobile shader compilers price the
//     WHOLE shader: with that path present the same colour-path code ran
//     up to 2× slower on Mali and 3× on Adreno (register allocation falls
//     off a cliff), whichever way the path was written.
//   • Quad-major data: the block is twelve vec4s (one per channel per 2×2
//     quad) held in registers, and every per-texel pass is four vec4
//     operations — no function-local texel array (a memory round trip per
//     access on Mali) and no 16-step loops.
// Per-dispatch compute time against the general kernel on the same opaque
// 1024² images (interleaved, same session):
//       Mali-G76 (Galaxy S10)   colour ×0.68–0.73   gray ×0.38–0.39
//       Adreno 620 (Pixel 5)    colour ×0.84–0.92   gray ×0.76
//       Apple M3                colour ×0.92–0.94   gray ×0.88
// The same quad-major rewrite of the general kernel (all three classes) did
// NOT pay: translucent content 1.3–2.2× slower on Mali and everything ~3×
// slower on Adreno — which is why this is a second module and not a
// replacement.
enable f16;
alias h = f16;
alias h3 = vec3<f16>;
alias h4 = vec4<f16>;
struct Params { blocks_x: u32, blocks_y: u32, width: u32, height: u32, y0: u32, };
@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x (or masked, for small
// fields). WGSL's u32(float) is a SATURATING conversion (compares + selects
// around the convert).
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;
fn hbits(x: f16, mask: u32) -> u32 {
  return bitcast<u32>(f32(x) + MAGIC) & mask;
}
fn fu(x: f32) -> u32 {
  return bitcast<u32>(x + MAGIC) ^ MAGIC_BITS;
}
fn fu3(x: vec3<f32>) -> vec3<u32> {
  return bitcast<vec3<u32>>(x + MAGIC) ^ vec3<u32>(MAGIC_BITS);
}
fn hu2(x: vec2<f16>) -> vec2<u32> {
  return bitcast<vec2<u32>>(vec2<f32>(x) + MAGIC) ^ vec2<u32>(MAGIC_BITS);
}
fn hu4(x: h4) -> vec4<u32> {
  return bitcast<vec4<u32>>(vec4<f32>(x) + MAGIC) ^ vec4<u32>(MAGIC_BITS);
}

// Horizontal reductions of one quad.
fn hmin(v: h4) -> h { return min(min(v.x, v.y), min(v.z, v.w)); }
fn hmax(v: h4) -> h { return max(max(v.x, v.y), max(v.z, v.w)); }
fn hsum(v: h4) -> h { return (v.x + v.y) + (v.z + v.w); }

// One 2×2 quad, one vec4 per channel, in textureGather component order:
// x = (0,1), y = (1,1), z = (1,0), w = (0,0).
struct Quad { r: h4, g: h4, b: h4, };
// Edge blocks (sources whose size is not a multiple of 4): four texel loads
// clamped to the last real row / column, arranged like a gather.
fn load_quad(p: vec2<i32>, mx: vec2<i32>) -> Quad {
  let t00 = textureLoad(src_tex, min(p, mx), 0);
  let t10 = textureLoad(src_tex, min(p + vec2<i32>(1, 0), mx), 0);
  let t01 = textureLoad(src_tex, min(p + vec2<i32>(0, 1), mx), 0);
  let t11 = textureLoad(src_tex, min(p + vec2<i32>(1, 1), mx), 0);
  return Quad(
    h4(vec4<f32>(t01.r, t11.r, t10.r, t00.r)),
    h4(vec4<f32>(t01.g, t11.g, t10.g, t00.g)),
    h4(vec4<f32>(t01.b, t11.b, t10.b, t00.b)),
  );
}


// ISE trit-block encoder: 5 trits → the 8-bit T field (the inverse of the
// spec's trit-block decode; all 243 tuples round-trip — see the ref tests).
fn trit_enc(t0: u32, t1: u32, t2: u32, t3: u32, t4: u32) -> u32 {
  let c = select(select((t2 << 4u) | (t1 << 2u) | t0, (t1 << 4u) | (t0 << 2u) | 3u, t2 == 2u), 12u | t0, t2 == 2u && t1 == 2u);
  return select(select((t4 << 7u) | (t3 << 5u) | c, (t3 << 7u) | 96u | c, t4 == 2u), ((c >> 2u) << 5u) | 28u | (c & 3u), t3 == 2u && t4 == 2u);
}

// Nearest QUANT_192 endpoint (one trit + 6 bits) to x ∈ [0,255]. The 192
// unquantised levels are every value ≤ 127 that is not ≡ 3 (mod 4), plus
// their mirror images 255 − u above: lower-half value u = 4q + t (t < 3)
// is ISE value trit t, bits q << 1; the upper half sets bit 0 (the spec's
// A-mask inversion). A value that falls on an excluded slot moves to the
// nearer representable neighbour (a fixed direction instead costs up to
// 0.4 dB on smooth content). Returns (ISE value = trit·64 + bits, level).
fn q192(x: f32) -> vec2<u32> {
  let v = fu(clamp(floor(x + 0.5), 0.0, 255.0));
  let up = v > 127u;
  var u = select(v, 255u - v, up);
  if ((u & 3u) == 3u) {
    let xu = select(x, 255.0 - x, up);
    u = select(u - 1u, u + 1u, xu > f32(u) && u < 127u);
  }
  return vec2<u32>(((u & 3u) << 6u) | ((u >> 2u) << 1u) | u32(up), select(u, 255u - u, up));
}


// Luminance weights of one quad: exact nearest entry of the QUANT_32 grid
// (unq = 2w for w ≤ 15, 2w + 2 for w ≥ 16 — a 4-wide gap at the middle, so
// uniform rounding is wrong there): best candidate of each half, keep the
// closer.
fn wl(x: h4, l0f: h, sc: h) -> vec4<u32> {
  let v = floor(x * h(255.0) + h(0.5)) - l0f; // exact integers
  let u = clamp(v * sc, h4(0.0), h4(64.0));
  let wlo = clamp(floor(u * h(0.5) + h(0.5)), h4(0.0), h4(15.0));
  let whi = clamp(floor((u - h(2.0)) * h(0.5) + h(0.5)), h4(16.0), h4(31.0));
  let pick = abs(u - wlo * h(2.0)) <= abs(u - (whi * h(2.0) + h(2.0)));
  return hu4(select(whi, wlo, pick));
}

// Colour weights of one quad on the d0 → d0 + dir/32 line, packed as two
// bytes of 4-bit weights: x = texels (0,0),(1,0), y = texels (0,1),(1,1).
fn wq(r: h4, g: h4, b: h4, d0: h3, dir: h3, inv: h, lmax: h) -> vec2<u32> {
  let w = clamp(floor(((r - d0.x) * dir.x + (g - d0.y) * dir.y + (b - d0.z) * dir.z) * inv + h(0.5)), h4(0.0), h4(lmax));
  return hu2(vec2<f16>(w.w + w.z * h(16.0), w.x + w.y * h(16.0)));
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) { return; }
  let bi = gid.y * params.blocks_x + gid.x;
  let base = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load pass: the block as four 2×2 quads per channel (cr0 = red of the
  // top-left quad; quad 1 = top-right, 2 = bottom-left, 3 = bottom-right).
  var cr0: h4; var cg0: h4; var cb0: h4;
  var cr1: h4; var cg1: h4; var cb1: h4;
  var cr2: h4; var cg2: h4; var cb2: h4;
  var cr3: h4; var cg3: h4; var cb3: h4;
  if (u32(base.x) + 4u <= params.width && u32(base.y) + 4u <= params.height) {
    let cc = (vec2<f32>(base) + vec2<f32>(1.0)) / vec2<f32>(textureDimensions(src_tex));
    cr0 = h4(textureGather(0, src_tex, smp, cc));
    cg0 = h4(textureGather(1, src_tex, smp, cc));
    cb0 = h4(textureGather(2, src_tex, smp, cc));
    cr1 = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)));
    cg1 = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 0)));
    cb1 = h4(textureGather(2, src_tex, smp, cc, vec2<i32>(2, 0)));
    cr2 = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)));
    cg2 = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(0, 2)));
    cb2 = h4(textureGather(2, src_tex, smp, cc, vec2<i32>(0, 2)));
    cr3 = h4(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)));
    cg3 = h4(textureGather(1, src_tex, smp, cc, vec2<i32>(2, 2)));
    cb3 = h4(textureGather(2, src_tex, smp, cc, vec2<i32>(2, 2)));
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let q0 = load_quad(base + vec2<i32>(0, 0), mx); cr0 = q0.r; cg0 = q0.g; cb0 = q0.b;
    let q1 = load_quad(base + vec2<i32>(2, 0), mx); cr1 = q1.r; cg1 = q1.g; cb1 = q1.b;
    let q2 = load_quad(base + vec2<i32>(0, 2), mx); cr2 = q2.r; cg2 = q2.g; cb2 = q2.b;
    let q3 = load_quad(base + vec2<i32>(2, 2), mx); cr3 = q3.r; cg3 = q3.g; cb3 = q3.b;
  }
  let lo3 = h3(hmin(min(min(cr0, cr1), min(cr2, cr3))), hmin(min(min(cg0, cg1), min(cg2, cg3))), hmin(min(min(cb0, cb1), min(cb2, cb3))));
  let hi3 = h3(hmax(max(max(cr0, cr1), max(cr2, cr3))), hmax(max(max(cg0, cg1), max(cg2, cg3))), hmax(max(max(cb0, cb1), max(cb2, cb3))));
  // Exactly grayscale: R == G == B in every texel (equal 8-bit channels
  // convert to identical f16s).
  let gray = all(cr0 == cg0) && all(cr0 == cb0) && all(cr1 == cg1) && all(cr1 == cb1) && all(cr2 == cg2) && all(cr2 == cb2) && all(cr3 == cg3) && all(cr3 == cb3);

  var w0: u32; var w1: u32; var w2: u32; var w3: u32;

  if (gray) {
    // ---------------- Luminance path: CEM 0, 5-bit weights ----------------
    // Scalar [0,255]-integer domain. Endpoints at the exact extremes (the
    // 8-bit values round-trip f16 exactly); 32 palette levels make an LSQ
    // refit unnecessary.
    let L0 = hbits(floor(lo3.x * h(255.0) + h(0.5)), 255u);
    let L1 = hbits(floor(hi3.x * h(255.0) + h(0.5)), 255u);
    var s0 = 0u; var s1 = 0u; var s2 = 0u;
    if (L1 > L0) {
      let l0f = h(f32(L0));
      let sc = h(64.0) / h(f32(L1 - L0)); // span ≥ 1 → sc ≤ 64, no overflow
      let g0 = wl(cr0, l0f, sc); let g1 = wl(cr1, l0f, sc); let g2 = wl(cr2, l0f, sc); let g3 = wl(cr3, l0f, sc);
      // Stream bit q = 5k + j for texel k = 4y + x; quad components are
      // w = (0,0), z = (1,0), x = (0,1), y = (1,1).
      s0 = g0.w | (g0.z << 5u) | (g1.w << 10u) | (g1.z << 15u) | (g0.x << 20u) | (g0.y << 25u) | (g1.x << 30u);
      s1 = (g1.x >> 2u) | (g1.y << 3u) | (g2.w << 8u) | (g2.z << 13u) | (g3.w << 18u) | (g3.z << 23u) | (g2.x << 28u);
      s2 = (g2.x >> 4u) | (g2.y << 1u) | (g3.x << 6u) | (g3.y << 11u);
    }
    // Mode 0x253, partitions−1 = 0, CEM 0, L0 @17, L1 @25 (top bit spills
    // into w1 bit 0); stream word q∈[0,31] → block bits 127…96 via
    // reverseBits, q∈[32,63] → 95…64, q∈[64,79] → 63…48.
    w0 = 0x253u | (L0 << 17u) | (L1 << 25u);
    w1 = (L1 >> 7u) | reverseBits(s2);
    w2 = reverseBits(s1);
    w3 = reverseBits(s0);
  } else {
    // ------------- Colour: CEM 8, two bit budgets (header) -------------
    // Seed endpoints from the block's principal colour axis (covariance
    // power-iteration from the largest-variance column; the bbox diagonal
    // is sign-blind on anti-correlated channels). Deviations are
    // pre-scaled ×16 so covariance entries for shallow blocks stay in
    // f16's normal range (span ~1/255 → d² ≈ 1e-3) while full-range sums
    // stay ≤4096; the iteration renormalises by the max component (a
    // plain length() of the matvec output could overflow f16), so only the
    // direction survives.
    let mean3 = h3(hsum(((cr0 + cr1) + (cr2 + cr3))), hsum(((cg0 + cg1) + (cg2 + cg3))), hsum(((cb0 + cb1) + (cb2 + cb3)))) * h(1.0 / 16.0);
    let dr0 = (cr0 - mean3.x) * h(16.0); let dr1 = (cr1 - mean3.x) * h(16.0); let dr2 = (cr2 - mean3.x) * h(16.0); let dr3 = (cr3 - mean3.x) * h(16.0);
    let dg0 = (cg0 - mean3.y) * h(16.0); let dg1 = (cg1 - mean3.y) * h(16.0); let dg2 = (cg2 - mean3.y) * h(16.0); let dg3 = (cg3 - mean3.y) * h(16.0);
    let db0 = (cb0 - mean3.z) * h(16.0); let db1 = (cb1 - mean3.z) * h(16.0); let db2 = (cb2 - mean3.z) * h(16.0); let db3 = (cb3 - mean3.z) * h(16.0);
    let cxx = ((dot(dr0, dr0) + dot(dr1, dr1)) + (dot(dr2, dr2) + dot(dr3, dr3)));
    let cyy = ((dot(dg0, dg0) + dot(dg1, dg1)) + (dot(dg2, dg2) + dot(dg3, dg3)));
    let czz = ((dot(db0, db0) + dot(db1, db1)) + (dot(db2, db2) + dot(db3, db3)));
    let cxy = ((dot(dr0, dg0) + dot(dr1, dg1)) + (dot(dr2, dg2) + dot(dr3, dg3)));
    let cxz = ((dot(dr0, db0) + dot(dr1, db1)) + (dot(dr2, db2) + dot(dr3, db3)));
    let cyz = ((dot(dg0, db0) + dot(dg1, db1)) + (dot(dg2, db2) + dot(dg3, db3)));
    let c0v = h3(cxx, cxy, cxz);
    let c1v = h3(cxy, cyy, cyz);
    let c2v = h3(cxz, cyz, czz);
    var seed_lo = lo3;
    var seed_hi = hi3;
    // The seed column's largest entry is its diagonal one (|cov_ij| ≤
    // √(var_i·var_j) ≤ the largest variance), so dividing by it normalises
    // the seed the same way the iteration does. A zero variance everywhere
    // is a flat block: keep the bbox endpoints (lo == hi).
    let dmax = max(cxx, max(cyy, czz));
    var axis = c0v;
    if (cyy > cxx) { axis = c1v; }
    if (czz > max(cxx, cyy)) { axis = c2v; }
    axis = axis / max(dmax, h(1e-4));
    var axis_ok = dmax >= h(1e-4);
    // 6 iterations: the axis IS the endpoint quality here (no refit).
    for (var it: u32 = 0u; it < 6u; it = it + 1u) {
      let nv = h3(dot(c0v, axis), dot(c1v, axis), dot(c2v, axis));
      let m = max(max(abs(nv.x), abs(nv.y)), abs(nv.z));
      if (m < h(1e-4)) { axis_ok = false; break; }
      axis = nv / m;
    }
    if (axis_ok) {
      axis = axis / length(axis);
      // Extents along the axis, from the ×16 deviations.
      let t0 = dr0 * axis.x + dg0 * axis.y + db0 * axis.z; let t1 = dr1 * axis.x + dg1 * axis.y + db1 * axis.z; let t2 = dr2 * axis.x + dg2 * axis.y + db2 * axis.z; let t3 = dr3 * axis.x + dg3 * axis.y + db3 * axis.z;
      let t_min = hmin(min(min(t0, t1), min(t2, t3))) * h(1.0 / 16.0);
      let t_max = hmax(max(max(t0, t1), max(t2, t3))) * h(1.0 / 16.0);
      seed_lo = mean3 + t_min * axis;
      seed_hi = mean3 + t_max * axis;
    }
    // Endpoints: the PCA extents, bbox-clamped (on multi-cluster blocks the
    // axis extents overshoot the data per channel and would decode to
    // colours that exist nowhere in the block).
    let x0 = vec3<f32>(clamp(seed_lo, lo3, hi3)) * 255.0;
    let x1 = vec3<f32>(clamp(seed_hi, lo3, hi3)) * 255.0;
    // Bit budget: span ≤ 12 → exact QUANT_256 endpoints + 8 weight levels
    // (mode 0x053), wider → QUANT_192 endpoints + 16 levels (mode 0x242).
    let span3 = hi3 - lo3;
    let small = max(max(span3.x, span3.y), span3.z) <= h(12.0 / 255.0);
    var r0: vec2<u32>; var g0: vec2<u32>; var b0: vec2<u32>;
    var r1: vec2<u32>; var g1: vec2<u32>; var b1: vec2<u32>;
    if (small) {
      let e0 = fu3(clamp(floor(x0 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      let e1 = fu3(clamp(floor(x1 + 0.5), vec3<f32>(0.0), vec3<f32>(255.0)));
      r0 = vec2<u32>(e0.x); g0 = vec2<u32>(e0.y); b0 = vec2<u32>(e0.z);
      r1 = vec2<u32>(e1.x); g1 = vec2<u32>(e1.y); b1 = vec2<u32>(e1.z);
    } else {
      r0 = q192(x0.x); g0 = q192(x0.y); b0 = q192(x0.z);
      r1 = q192(x1.x); g1 = q192(x1.y); b1 = q192(x1.z);
    }
    // Blue-contraction ordering on the UNQUANTISED levels, before the
    // weight pass so the weights come out oriented (no reflection).
    if (r0.y + g0.y + b0.y > r1.y + g1.y + b1.y) {
      let tr = r0; r0 = r1; r1 = tr;
      let tg = g0; g0 = g1; g1 = tg;
      let tb = b0; b0 = b1; b1 = tb;
    }
    let d0 = h3(vec3<f32>(vec3<u32>(r0.y, g0.y, b0.y))) * h(1.0 / 255.0);
    let d1 = h3(vec3<f32>(vec3<u32>(r1.y, g1.y, b1.y))) * h(1.0 / 255.0);
    // Weight pass — one code path for both budgets (mixed warps would
    // otherwise run two): weights land as 4-bit nibbles, levels = 16 or 8.
    // ×32 pre-scale as in the other formats (distinct levels are ≥1/255
    // apart, so dd₃₂ ≥ 0.0157 and the flat threshold only catches identical
    // ones).
    let lmax = select(h(15.0), h(7.0), small);
    let dir = (d1 - d0) * h(32.0);
    let dd = dot(dir, dir);
    var s0 = 0u; var s1 = 0u;
    if (dd >= h(0.008)) {
      let inv = lmax * h(32.0) / dd;
      let p0 = wq(cr0, cg0, cb0, d0, dir, inv, lmax); let p1 = wq(cr1, cg1, cb1, d0, dir, inv, lmax); let p2 = wq(cr2, cg2, cb2, d0, dir, inv, lmax); let p3 = wq(cr3, cg3, cb3, d0, dir, inv, lmax);
      // Texel k = 4y + x carries stream bits 4k…4k+3.
      s0 = p0.x | (p1.x << 8u) | (p0.y << 16u) | (p1.y << 24u);
      s1 = p2.x | (p3.x << 8u) | (p2.y << 16u) | (p3.y << 24u);
    }
    if (small) {
      // Mode 0x053: endpoints as plain bytes from bit 17; the 3-bit weight
      // stream (48 bits) is the nibbles compacted: 8 nibbles → 24 bits.
      var c0 = (s0 & 0x07070707u) | ((s0 & 0x70707070u) >> 1u);
      c0 = (c0 & 0x003F003Fu) | ((c0 & 0x3F003F00u) >> 2u);
      c0 = (c0 & 0x00000FFFu) | ((c0 & 0x0FFF0000u) >> 4u);
      var c1 = (s1 & 0x07070707u) | ((s1 & 0x70707070u) >> 1u);
      c1 = (c1 & 0x003F003Fu) | ((c1 & 0x3F003F00u) >> 2u);
      c1 = (c1 & 0x00000FFFu) | ((c1 & 0x0FFF0000u) >> 4u);
      w0 = 0x053u | (8u << 13u) | (r0.x << 17u) | (r1.x << 25u);
      w1 = (r1.x >> 7u) | (g0.x << 1u) | (g1.x << 9u) | (b0.x << 17u) | (b1.x << 25u);
      w2 = (b1.x >> 7u) | reverseBits(c1 >> 8u);
      w3 = reverseBits(c0 | (c1 << 24u));
    } else {
      // Mode 0x242, CEM 8 @13. Endpoint ISE (v0..v5 = R0 R1 G0 G1 B0 B1,
      // 46 bits from bit 17): group 1 = v0..v4 with trit field T, group 2 =
      // v5 with its lone trit as 2 bits (T of (t5,0,0,0,0) is t5 itself).
      // Weight stream bit q = 4k + j lives at block bit 127 − q.
      let tg = trit_enc(r0.x >> 6u, r1.x >> 6u, g0.x >> 6u, g1.x >> 6u, b0.x >> 6u);
      w0 = 0x242u | (8u << 13u) | ((r0.x & 63u) << 17u) | ((tg & 3u) << 23u) | ((r1.x & 63u) << 25u) | (((tg >> 2u) & 1u) << 31u);
      w1 = ((tg >> 3u) & 1u) | ((g0.x & 63u) << 1u) | (((tg >> 4u) & 1u) << 7u) | ((g1.x & 63u) << 8u)
        | (((tg >> 5u) & 3u) << 14u) | ((b0.x & 63u) << 16u) | ((tg >> 7u) << 22u) | ((b1.x & 63u) << 23u)
        | ((b1.x >> 6u) << 29u);
      w2 = reverseBits(s1);
      w3 = reverseBits(s0);
    }
  }

  let o = bi * 4u;
  dst[o] = w0; dst[o + 1u] = w1; dst[o + 2u] = w2; dst[o + 3u] = w3;
}
`,Yl=class extends Nl{static requiredFeature=xl.ASTC;static textureFormats=[$.ASTC_4x4,$.ASTC_4x4_SRGB];get label(){return`astc4x4`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return Kl}wgslSourceFastF16(){return ql}wgslSourceOpaqueF16(){return Jl}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`astc-4x4-unorm-srgb`:`astc-4x4-unorm`}},Xl=`// ETC2 RGB8 compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into an 8-byte ETC2 RGB8 block
// written as 2 x u32 into the destination storage buffer. ETC2 blocks are
// big-endian on the wire (byte 0 = bits 63..56), so both words are byte-
// swapped on the way out. This is the f32 fallback; the f16 module
// (etc2_fast_f16.wgsl) is an EXACT-VALUE port of it — byte-identical where
// the sampler's unorm→float conversion is exact; see its header.
//
// ALGORITHM — scalar-luma selection:
//
//   • The ETC1 modifier is a SCALAR shift along (1,1,1), so per texel
//     err(m) = ||e||² − 2mD + 3m² with D = luma(p) − luma(base), where
//     luma(x) = x.r+x.g+x.b. Selection therefore needs only |D| threshold
//     tests, and Σ||e||² per subblock is O(1) from the quadrant sums. The
//     block-constant Σ||p||² is dropped from EVERY estimate (ETC1 flips and
//     planar alike): only differences between estimates are ever used.
//     The estimate is exact for unclamped decode and an upper bound on the
//     true clamped error.
//   • Loads: 4 textureGather quads × R,G,B for interior blocks (the gather
//     point, normalised by the PHYSICAL texture size, sits exactly between
//     the quad's texel centres, the other three quads by constant texel
//     offsets; interior quads never touch the zeroed padding strip). Blocks
//     straddling the edge of a non-multiple-of-4 image build the same quads
//     from clamped per-texel loads — never a runtime-indexed loop: one that
//     wrote col[x][y]/qsum[q] cost ~2% on EVERY block. Lumas are kept as 4
//     COLUMN vectors — wire pixel order is x·4 + y — so both flips' half-
//     blocks and the index packing use only constant indexing.
//   • Channel sums stay in the sampler's UNIT domain: the ×255 lives in
//     the constants that consume them (quantisers, estimates), not in 48
//     per-texel multiplies (−3..4% GPU). Lumas are exact integers (one FMA
//     chain per texel). The unit sums carry f32 rounding noise, which only
//     moves exact decision ties (quality-neutral: ~0.1-0.5% of colour
//     blocks change bytes, ΔPSNR ±0.001 dB); the gray path, where the two
//     flips often tie exactly, rounds its five scalars back to integers
//     and stays byte-identical to the integer-domain form.
//   • Flip preselect, O(1): per subblock the residual after continuous luma
//     modulation is within-variance − κ·(luma variance)/3, κ = 0.9. κ = 1
//     is the exact chroma residual; keeping a tenth of the luma variance
//     prefers the split with less luma spread for the 4-level tables to
//     cover (+0.07-0.10 dB on photo colour vs κ = 1, free). Only the chosen
//     flip is searched. Evaluated in half-difference form (only the two
//     halves' difference varies between flips; −1..2% GPU).
//   • Exactly-gray blocks (R = G = B in every texel, tested on the raw
//     gathers before any luma or sum is formed; their lumas and sums then
//     come from R alone — a third of the load-side ALU, −4..5% on gray
//     maps) have no chroma to steer the preselect, so both flips
//     are scored — worth ~0.3 dB on roughness/AO content over any O(1)
//     proxy tried (luma variance, luma range, squared range all land at
//     −0.30 dB; deciding the flip on the cover table's score alone loses
//     0.3-0.5 dB). They use a one-channel copy of the fit (fit_gray), the
//     second flip is a separate straight-line call (the older
//     single-call-site loop cost 7-9% even on colour content that never ran
//     its second iteration), and their planar solve runs on two channels:
//     R and B share the 6-bit code, G takes the 7-bit one (−4..5% on gray
//     maps).
//     Widening the second evaluation to chroma near-ties (the previous
//     rule) cost 12-25% on colour textures through warp divergence for
//     ≤ 0.015 dB.
//   • Table search is pruned to two candidates — the table whose LARGE
//     magnitude covers max|D| and its lower neighbour (outlier hedge).
//     One candidate loses ~0.7-2.9 dB; all eight gain ≤ 0.05 dB. Scores use
//     the min form: per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) is the
//     threshold rule exactly, summed as an |x| form (see table_score). A flip's
//     two subblocks are searched together (sb_pair): the lower-neighbour
//     scores sit behind ONE branch, skipped when both covers are table 0 —
//     then the lower neighbour IS the cover table. Smooth content skips it
//     wholesale (−9..16% on displacement maps at 2K/4K); a per-subblock
//     branch cost 2-4% on noisy content by splitting the score pair.
//   • NO base refit (worth ~0.2 dB on photo colour for ≥ 13% GPU).
//   • PLANAR runs unconditionally: the LSQ solve is O(1) from the block sum
//     and the first moments Σx·p, Σy·p (the Gram inverse of the fixed
//     sample positions is a constant; folding it into fewer coefficients
//     saved ~1% but resolved rounding ties unlike the CPU mirror on ~9% of
//     the colour card's blocks), and its residual is the closed form
//     −2·θ·rhs + θᵀGθ evaluated with the QUANTISED, clamped corners —
//     clamp-aware, which a continuous-corner estimate is not. Gating the
//     quantised evaluation on the continuous plane's residual (an exact
//     lower bound) is byte-identical but measured 0-1%: ~half the warps
//     still hold a block that needs it.
//   • T and H modes are decoded by hardware but never emitted — their win
//     is limited to two-chroma-cluster blocks and needs a clustering pass.
//
// Numeric notes: every m3 in A3/B3 is divisible by 3 so m = m3/3 is exact;
// the table-search terms are integer sums held exactly in f32 (< 2^24).

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<vec2<u32>>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

const A3  = array<f32, 8>(6.0, 15.0, 27.0, 39.0, 54.0, 72.0, 99.0, 141.0);
const B3  = array<f32, 8>(24.0, 51.0, 87.0, 126.0, 180.0, 240.0, 318.0, 549.0);
const THR = array<f32, 8>(15.0, 33.0, 57.0, 82.5, 117.0, 156.0, 208.5, 345.0);

// Planar's closed-form estimate models the QUANTISED corners exactly; only
// decode's floor-rounding (±½ per sample) is unmodelled. This small bias
// keeps near-ties on the predictable ETC1 side.
const PLANAR_FUDGE = 8.0;
// Fraction of the luma variance the flip preselect treats as absorbed.
const KAPPA = 0.9;
const ONE3 = vec3<f32>(1.0);
const ONE4 = vec4<f32>(1.0);
// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x, and a left shift by
// >= 8 drops the exponent bits on its own. WGSL's u32(f32) is a SATURATING
// conversion (compares + selects around the convert): packing's 15 of them
// cost ~2.5% GPU.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

fn bswap(x: u32) -> u32 {
  let t = ((x & 0x00ff00ffu) << 8u) | ((x >> 8u) & 0x00ff00ffu);
  return (t << 16u) | (t >> 16u);
}

fn max4(v: vec4<f32>) -> f32 {
  return max(max(v.x, v.y), max(v.z, v.w));
}

// Base colours from subblock SUMS (8 texels each, unit domain: 31·255/2040
// = 3.875, 15·255/2040 = 1.875): codes (as floats) and their 8-bit
// expansions. Differential mode when the 5-bit codes are within
// the 3-bit delta range, else individual 4-bit. Expansions in float:
// (q<<3)|(q>>2) = floor(8.25·q) for 5 bits, (q<<4)|q = 17·q for 4 bits —
// the mode's codes are selected first, then expanded once. (The codes
// themselves must stay a select of q/i: recomputing floor(sum·k + 0.5)
// with a selected k could round differently from the q the diff test saw.)
struct Bases {
  c0: vec3<f32>,
  c1: vec3<f32>,
  b0: vec3<f32>,
  b1: vec3<f32>,
  diff: bool,
};
fn quantise_bases(sum0: vec3<f32>, sum1: vec3<f32>) -> Bases {
  let q0 = floor(sum0 * 3.875 + 0.5);
  let q1 = floor(sum1 * 3.875 + 0.5);
  let d = q1 - q0;
  var o: Bases;
  o.diff = all(d >= vec3<f32>(-4.0)) && all(d <= vec3<f32>(3.0));
  let i0 = floor(sum0 * 1.875 + 0.5);
  let i1 = floor(sum1 * 1.875 + 0.5);
  o.c0 = select(i0, q0, o.diff);
  o.c1 = select(i1, q1, o.diff);
  let k = select(17.0, 8.25, o.diff);
  o.b0 = floor(o.c0 * k);
  o.b1 = floor(o.c1 * k);
  return o;
}

// Subblock error (×3) of table t under the threshold rule, in min form:
// per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) = (a3² − 2·a3·ad) + min(0, x)
// with x = (b3² − a3²) − 2·(b3 − a3)·ad. min(0, x) = (x − |x|)/2, and Σx
// and the a3 part both sum in closed form from sad = Σ ad, so per texel
// only one FMA and one |·| add remain (|·| is a free source modifier):
//   score = 4(a3² + b3²) − (a3 + b3)·sad − ½·Σ|x|
// All terms are integers (or halves) below 2^24 — exact in f32, identical
// to the per-texel min form (−2% GPU; −3% on gray maps, which search twice).
// One vec4 per table (DK = b3² − a3², DM = −2(b3 − a3), C0 = 4(a3² + b3²),
// C1 = −(a3 + b3)): every runtime-indexed lookup also pays a bounds clamp,
// so four scalar arrays cost ~1% more.
const TAB = array<vec4<f32>, 8>(
  vec4<f32>(540.0, -36.0, 2448.0, -30.0),
  vec4<f32>(2376.0, -72.0, 11304.0, -66.0),
  vec4<f32>(6840.0, -120.0, 33192.0, -114.0),
  vec4<f32>(14355.0, -174.0, 69588.0, -165.0),
  vec4<f32>(29484.0, -252.0, 141264.0, -234.0),
  vec4<f32>(52416.0, -336.0, 251136.0, -312.0),
  vec4<f32>(91323.0, -438.0, 443700.0, -417.0),
  vec4<f32>(281520.0, -816.0, 1285128.0, -690.0),
);
fn table_score(au: vec4<f32>, av: vec4<f32>, sad: f32, t: u32) -> f32 {
  let k = TAB[t];
  let xu = au * k.y + k.x;
  let xv = av * k.y + k.x;
  return fma(k.w, sad, k.z) - 0.5 * dot(abs(xu) + abs(xv), ONE4);
}

// Both subblocks of one flip (lumas u, v against base luma lb): cover
// tables and their scores, then the lower neighbours behind ONE branch —
// skipped when both covers are table 0 (the lower neighbour IS the cover
// table; smooth content), branch-free inside so the two scores interleave.
struct PairOut {
  t0: u32,
  t1: u32,
  acc: f32,
};
fn sb_pair(u0: vec4<f32>, v0: vec4<f32>, lbf0: f32, u1: vec4<f32>, v1: vec4<f32>, lbf1: f32) -> PairOut {
  let au0 = abs(u0 - lbf0);
  let av0 = abs(v0 - lbf0);
  let au1 = abs(u1 - lbf1);
  let av1 = abs(v1 - lbf1);
  let mx = vec2<f32>(max(max4(au0), max4(av0)), max(max4(au1), max4(av1)));
  let sad0 = dot(au0 + av0, ONE4);
  let sad1 = dot(au1 + av1, ONE4);
  // cover = #{B3[k] < mx : k < 7}, the first table whose large modifier
  // reaches mx — a binary search over the 7 thresholds.
  let s1 = mx > vec2<f32>(126.0);
  let s2 = mx > select(vec2<f32>(51.0), vec2<f32>(240.0), s1);
  let s3 = mx > select(select(vec2<f32>(24.0), vec2<f32>(87.0), s2), select(vec2<f32>(180.0), vec2<f32>(318.0), s2), s1);
  let cover = select(vec2<u32>(0u), vec2<u32>(4u), s1) + select(vec2<u32>(0u), vec2<u32>(2u), s2) + select(vec2<u32>(0u), vec2<u32>(1u), s3);
  let hi0 = table_score(au0, av0, sad0, cover.x);
  let hi1 = table_score(au1, av1, sad1, cover.y);
  var out: PairOut;
  out.t0 = cover.x;
  out.t1 = cover.y;
  out.acc = hi0 + hi1;
  if (any(cover != vec2<u32>(0u))) {
    let t_lo = max(cover, vec2<u32>(1u)) - vec2<u32>(1u);
    let lo0 = table_score(au0, av0, sad0, t_lo.x);
    let lo1 = table_score(au1, av1, sad1, t_lo.y);
    let w0 = lo0 <= hi0;
    let w1 = lo1 <= hi1;
    out.t0 = select(cover.x, t_lo.x, w0);
    out.t1 = select(cover.y, t_lo.y, w1);
    out.acc = select(hi0, lo0, w0) + select(hi1, lo1, w1);
  }
  return out;
}

// One flip's fit: base quantisation + table search, and its estimate
// (Σ||p||² omitted; sums in the unit domain, hence 2·255 = 510).
struct FlipFit {
  est: f32,
  bases: Bases,
  lb0: f32,
  lb1: f32,
  t0: u32,
  t1: u32,
};
fn fit_flip(
  s0u: vec4<f32>,
  s0v: vec4<f32>,
  s1u: vec4<f32>,
  s1v: vec4<f32>,
  sum0: vec3<f32>,
  sum1: vec3<f32>,
) -> FlipFit {
  var out: FlipFit;
  out.bases = quantise_bases(sum0, sum1);
  let b0 = out.bases.b0;
  let b1 = out.bases.b1;
  out.lb0 = b0.r + b0.g + b0.b;
  out.lb1 = b1.r + b1.g + b1.b;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = dot(b0, 8.0 * b0 - 510.0 * sum0) + dot(b1, 8.0 * b1 - 510.0 * sum1) + pp.acc * (1.0 / 3.0);
  return out;
}

// fit_flip for exactly-gray blocks (r = g = b): the same arithmetic on one
// channel; sum0/sum1 are one channel's subblock sums, as exact integers.
fn fit_gray(
  s0u: vec4<f32>,
  s0v: vec4<f32>,
  s1u: vec4<f32>,
  s1v: vec4<f32>,
  sum0: f32,
  sum1: f32,
) -> FlipFit {
  var out: FlipFit;
  let q0 = floor(sum0 * (31.0 / 2040.0) + 0.5);
  let q1 = floor(sum1 * (31.0 / 2040.0) + 0.5);
  let d = q1 - q0;
  let diff = d >= -4.0 && d <= 3.0;
  let i0 = floor(sum0 * (15.0 / 2040.0) + 0.5);
  let i1 = floor(sum1 * (15.0 / 2040.0) + 0.5);
  let c0 = select(i0, q0, diff);
  let c1 = select(i1, q1, diff);
  out.bases.diff = diff;
  out.bases.c0 = vec3<f32>(c0);
  out.bases.c1 = vec3<f32>(c1);
  let k = select(17.0, 8.25, diff);
  let b0 = floor(c0 * k);
  let b1 = floor(c1 * k);
  out.lb0 = 3.0 * b0;
  out.lb1 = 3.0 * b1;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = 3.0 * (b0 * (8.0 * b0 - 2.0 * sum0) + b1 * (8.0 * b1 - 2.0 * sum1)) + pp.acc * (1.0 / 3.0);
  return out;
}

// One gathered 2×2 quad: per-texel luma (gather order, exact 0..765),
// unit-domain channel sums, and the sums of its right column and bottom row
// (the planar moments' local parts). Gather order: w=(0,0) z=(1,0) x=(0,1)
// y=(1,1). \`gray\` (R = G = B in all four texels) is set by load_quad only.
struct Quad {
  l: vec4<f32>,
  s: vec3<f32>,
  right: vec3<f32>,
  bottom: vec3<f32>,
  gray: bool,
};
fn gather_quad(r: vec4<f32>, g: vec4<f32>, b: vec4<f32>) -> Quad {
  var o: Quad;
  o.l = fma(r, vec4<f32>(255.0), fma(g, vec4<f32>(255.0), b * 255.0));
  o.right = vec3<f32>(r.z + r.y, g.z + g.y, b.z + b.y);
  o.s = o.right + vec3<f32>(r.w + r.x, g.w + g.x, b.w + b.x);
  o.bottom = vec3<f32>(r.x + r.y, g.x + g.y, b.x + b.y);
  return o;
}

// Edge blocks: four clamped texel loads per quad, in gather order (the
// sums then carry the same unit-domain rounding as interior blocks).
fn load_quad(p: vec2<i32>, max_xy: vec2<i32>) -> Quad {
  let a = textureLoad(src_tex, min(p, max_xy), 0);
  let b = textureLoad(src_tex, min(p + vec2<i32>(1, 0), max_xy), 0);
  let c = textureLoad(src_tex, min(p + vec2<i32>(0, 1), max_xy), 0);
  let d = textureLoad(src_tex, min(p + vec2<i32>(1, 1), max_xy), 0);
  let r = vec4<f32>(c.r, d.r, b.r, a.r);
  let g = vec4<f32>(c.g, d.g, b.g, a.g);
  let bl = vec4<f32>(c.b, d.b, b.b, a.b);
  var o = gather_quad(r, g, bl);
  o.gray = all(r == g) && all(g == bl);
  return o;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let block_index = gid.y * params.blocks_x + gid.x;
  let base_xy = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Luma by column: col[x][y]. Quadrant q = (x >= 2) | (y >= 2) << 1.
  var col: array<vec4<f32>, 4>;
  var qsum: array<vec3<f32>, 4>;
  // Planar right-hand sides: Σ x·p and Σ y·p (all sums in the unit domain).
  var sxp = vec3<f32>(0.0);
  var syp = vec3<f32>(0.0);
  // Exactly gray (R = G = B in every texel): no chroma, so the gray path
  // below searches both flips on one channel, and R and B share their
  // planar solve (same 6-bit code) — only R (6-bit) and G (7-bit) remain.
  var gray: bool;
  if (u32(base_xy.x) + 4u <= params.width && u32(base_xy.y) + 4u <= params.height) {
    let inv = vec2<f32>(1.0) / vec2<f32>(textureDimensions(src_tex));
    let c0 = (vec2<f32>(base_xy) + 1.0) * inv;
    let r0 = textureGather(0, src_tex, smp, c0);
    let g0 = textureGather(1, src_tex, smp, c0);
    let b0 = textureGather(2, src_tex, smp, c0);
    let r1 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 0));
    let g1 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 0));
    let b1 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 0));
    let r2 = textureGather(0, src_tex, smp, c0, vec2<i32>(0, 2));
    let g2 = textureGather(1, src_tex, smp, c0, vec2<i32>(0, 2));
    let b2 = textureGather(2, src_tex, smp, c0, vec2<i32>(0, 2));
    let r3 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 2));
    let g3 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 2));
    let b3 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 2));
    gray = all(r0 == g0) && all(g0 == b0) && all(r1 == g1) && all(g1 == b1) &&
           all(r2 == g2) && all(g2 == b2) && all(r3 == g3) && all(g3 == b3);
    if (gray) {
      // Lumas and sums from R alone (the gray path reads only the R lanes
      // of qsum/sxp/syp): a third of the colour path's load-side ALU. The
      // luma is rounded: r·765 alone misses 3k by an f32 ulp for 87 of the
      // 256 values (the f16 module's conversion snaps it), and (r·255)·3 is
      // exact but fast-math may refold it into r·765.
      let l0 = round(r0 * 765.0);
      let l1 = round(r1 * 765.0);
      let l2 = round(r2 * 765.0);
      let l3 = round(r3 * 765.0);
      let rt0 = r0.z + r0.y;
      let rt1 = r1.z + r1.y;
      let rt2 = r2.z + r2.y;
      let rt3 = r3.z + r3.y;
      let s0 = rt0 + (r0.w + r0.x);
      let s1 = rt1 + (r1.w + r1.x);
      let s2 = rt2 + (r2.w + r2.x);
      let s3 = rt3 + (r3.w + r3.x);
      qsum[0] = vec3<f32>(s0);
      qsum[1] = vec3<f32>(s1);
      qsum[2] = vec3<f32>(s2);
      qsum[3] = vec3<f32>(s3);
      sxp = vec3<f32>((rt0 + rt1) + (rt2 + rt3) + 2.0 * (s1 + s3));
      syp = vec3<f32>(((r0.x + r0.y) + (r1.x + r1.y)) + ((r2.x + r2.y) + (r3.x + r3.y)) + 2.0 * (s2 + s3));
      col[0] = vec4<f32>(l0.w, l0.x, l2.w, l2.x);
      col[1] = vec4<f32>(l0.z, l0.y, l2.z, l2.y);
      col[2] = vec4<f32>(l1.w, l1.x, l3.w, l3.x);
      col[3] = vec4<f32>(l1.z, l1.y, l3.z, l3.y);
    } else {
      let q0 = gather_quad(r0, g0, b0);
      let q1 = gather_quad(r1, g1, b1);
      let q2 = gather_quad(r2, g2, b2);
      let q3 = gather_quad(r3, g3, b3);
      qsum[0] = q0.s;
      qsum[1] = q1.s;
      qsum[2] = q2.s;
      qsum[3] = q3.s;
      sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
      syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
      col[0] = vec4<f32>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
      col[1] = vec4<f32>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
      col[2] = vec4<f32>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
      col[3] = vec4<f32>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    }
  } else {
    // Edge of a non-multiple-of-4 image: clamp to the last texel.
    let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let q0 = load_quad(base_xy, max_xy);
    let q1 = load_quad(base_xy + vec2<i32>(2, 0), max_xy);
    let q2 = load_quad(base_xy + vec2<i32>(0, 2), max_xy);
    let q3 = load_quad(base_xy + vec2<i32>(2, 2), max_xy);
    qsum[0] = q0.s;
    qsum[1] = q1.s;
    qsum[2] = q2.s;
    qsum[3] = q3.s;
    sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
    syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
    col[0] = vec4<f32>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
    col[1] = vec4<f32>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
    col[2] = vec4<f32>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
    col[3] = vec4<f32>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    gray = q0.gray && q1.gray && q2.gray && q3.gray;
  }

  let total = (qsum[0] + qsum[1]) + (qsum[2] + qsum[3]);
  // Right and bottom halves (subblock 1 of flip 0 / flip 1).
  let right = qsum[1] + qsum[3];
  let bottom = qsum[2] + qsum[3];

  var planar_est: f32;
  var qo: vec3<f32>;
  var qh: vec3<f32>;
  var qv: vec3<f32>;
  var bflip = 0u;
  var sel: FlipFit;
  if (gray) {
    // The unit-domain sums carry f32 rounding noise; gray blocks resolve
    // exact est ties (the two flips often tie), so their five scalars are
    // snapped back to the exact integers first.
    let tr = round(total.r * 255.0);
    let r1 = round(right.r * 255.0);
    let b1 = round(bottom.r * 255.0);
    // Planar on two channels: R and B share the 6-bit solve.
    let rB = round(sxp.r * 255.0) * 0.25;
    let rC = round(syp.r * 255.0) * 0.25;
    let rA = tr - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec2<f32>(63.0, 127.0);
    let qo2 = clamp(floor(po * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qh2 = clamp(floor(ph * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qv2 = clamp(floor(pv * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let xk = vec2<f32>(4.0625, 2.015625);
    let eo = floor(qo2 * xk);
    let eh = floor(qh2 * xk);
    let ev = floor(qv2 * xk);
    let gram = 3.5 * (eo * eo + eh * eh + ev * ev) + 0.5 * eo * (eh + ev) + 4.5 * eh * ev;
    let pe = gram - 2.0 * (eo * rA + eh * rB + ev * rC);
    planar_est = 2.0 * pe.x + pe.y + PLANAR_FUDGE;
    qo = qo2.xyx;
    qh = qh2.xyx;
    qv = qv2.xyx;

    let sum1a = r1;
    let sum0a = tr - r1;
    let sum1b = b1;
    let sum0b = tr - b1;
    sel = fit_gray(col[0], col[1], col[2], col[3], sum0a, sum1a);
    let alt = fit_gray(
      vec4<f32>(col[0].xy, col[1].xy),
      vec4<f32>(col[2].xy, col[3].xy),
      vec4<f32>(col[0].zw, col[1].zw),
      vec4<f32>(col[2].zw, col[3].zw),
      sum0b,
      sum1b,
    );
    if (alt.est < sel.est) {
      sel = alt;
      bflip = 1u;
    }
  } else {
    // LSQ plane in closed form: rhs rA = Σ(1 − x/4 − y/4)·p, rB = Σ(x/4)·p,
    // rC = Σ(y/4)·p times the constant inverse Gram matrix (the same
    // coefficient form as the CPU mirror, so rounding ties resolve alike);
    // estimate with the quantised, clamped corners: −2·θ·rhs + θᵀGθ. In
    // the unit domain the corner clamp is a free saturate().
    let rB = sxp * 0.25;
    let rC = syp * 0.25;
    let rA = total - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec3<f32>(63.0, 127.0, 63.0);
    qo = floor(saturate(po) * pmax + 0.5);
    qh = floor(saturate(ph) * pmax + 0.5);
    qv = floor(saturate(pv) * pmax + 0.5);
    // 6-bit expand (q<<2)|(q>>4) = floor(4.0625·q); 7-bit (q<<1)|(q>>6) = floor(2.015625·q).
    let xk = vec3<f32>(4.0625, 2.015625, 4.0625);
    let eo = floor(qo * xk);
    let eh = floor(qh * xk);
    let ev = floor(qv * xk);
    // θᵀGθ − 2θ·rhs in Horner form (rhs scaled back to 0..255 units).
    let mA = -510.0 * rA;
    let mB = -510.0 * rB;
    let mC = -510.0 * rC;
    let pe = eo * (3.5 * eo + 0.5 * (eh + ev) + mA) + eh * (3.5 * eh + 4.5 * ev + mB) + ev * (3.5 * ev + mC);
    planar_est = dot(pe, ONE3) + PLANAR_FUDGE;

    // Flip 0 splits columns (subblock 1 = right half), flip 1 splits rows
    // (subblock 1 = bottom half). Per flip, the preselect residual minus
    // flip-independent terms: with the halves' difference Δ = s0 − s1 and
    // δ = Σ_c Δ_c, −Σ||s||²/8 + κ·(Σℓ)²/24 over the two subblocks is
    // (κ·δ² − 3·||Δ||²)/48 plus a flip-independent constant.
    let da = total - 2.0 * right;
    let db = total - 2.0 * bottom;
    let la = dot(da, ONE3);
    let lb = dot(db, ONE3);
    let res_a = KAPPA * la * la - 3.0 * dot(da, da);
    let res_b = KAPPA * lb * lb - 3.0 * dot(db, db);
    let fb = res_b < res_a;
    bflip = select(0u, 1u, fb);
    let sum1 = select(right, bottom, fb);
    // sb_pair is order-blind within a subblock: rows 0-1 of columns 0-1 are
    // in subblock 0 and rows 2-3 of columns 2-3 in subblock 1 for either
    // flip, so only the other two half-columns swap (8 selects, not 16).
    let cz = vec4<f32>(col[0].zw, col[1].zw);
    let cx = vec4<f32>(col[2].xy, col[3].xy);
    sel = fit_flip(
      vec4<f32>(col[0].xy, col[1].xy),
      select(cz, cx, fb),
      vec4<f32>(col[2].zw, col[3].zw),
      select(cx, cz, fb),
      total - sum1,
      sum1,
    );
  }

  // ------------------------------------------------------------ packing --
  var hi: u32;
  var lo: u32;
  if (sel.est <= planar_est) {
    let t0 = sel.t0;
    let t1 = sel.t1;
    // Per channel byte: differential = base5 << 3 | (delta & 7), individual
    // = base4a << 4 | base4b — built in float, converted once (MAGIC).
    let dfl = sel.bases.diff;
    let dd = sel.bases.c1 - sel.bases.c0;
    let low = select(sel.bases.c1, select(dd, dd + 8.0, dd < vec3<f32>(0.0)), dfl);
    let bytes = bitcast<vec3<u32>>(fma(sel.bases.c0, vec3<f32>(select(16.0, 8.0, dfl)), low) + MAGIC);
    hi = (bytes.r << 24u) | (bytes.g << 16u) | (bytes.b << 8u) | (t0 << 5u) | (t1 << 2u) | select(0u, 2u, dfl) | bflip;
    // Wire indices, column by column (bit x·4 + y): flip 0 gives columns
    // 0,1 subblock 0; flip 1 gives rows 0,1 (lanes x, y) subblock 0.
    // LSB = large modifier, MSB = negative.
    let fb = bflip == 1u;
    let lb0 = sel.lb0;
    let lb1 = sel.lb1;
    let th0 = THR[t0];
    let th1 = THR[t1];
    let lb_rows = vec4<f32>(lb0, lb0, lb1, lb1);
    let th_rows = vec4<f32>(th0, th0, th1, th1);
    let lb_l = select(vec4<f32>(lb0), lb_rows, fb);
    let lb_r = select(vec4<f32>(lb1), lb_rows, fb);
    let th_l = select(vec4<f32>(th0), th_rows, fb);
    let th_r = select(vec4<f32>(th1), th_rows, fb);
    // Unrolled by hand (~1% over the equivalent 4-iteration loop).
    var lsb = 0u;
    var msb = 0u;
    {
      let d = col[0] - lb_l;
      let bits = vec4<u32>(1u, 2u, 4u, 8u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[1] - lb_l;
      let bits = vec4<u32>(16u, 32u, 64u, 128u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[2] - lb_r;
      let bits = vec4<u32>(256u, 512u, 1024u, 2048u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[3] - lb_r;
      let bits = vec4<u32>(4096u, 8192u, 16384u, 32768u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f32>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    lo = lsb | (msb << 16u);
  } else {
    let pi = bitcast<vec4<u32>>(vec4<f32>(qo, qh.r) + MAGIC) ^ vec4<u32>(MAGIC_BITS);
    let ro = pi.x; let go = pi.y; let bo = pi.z; let rh = pi.w;
    // ETC1-view overflow fixes. R and G fields read as base + signed 3-bit
    // delta (x >> 3, x & 7) must stay in [0, 31]: signed3(v) = (v ^ 4) − 4.
    let xr = (ro << 1u) | (go >> 6u);
    let xg = ((go & 63u) << 1u) | (bo >> 5u);
    let r_fix = select(0u, 0x80000000u, (xr >> 3u) + ((xr & 7u) ^ 4u) < 4u);
    let g_fix = select(0u, 0x800000u, (xg >> 3u) + ((xg & 7u) ^ 4u) < 4u);
    // B must overflow: bits 47-45 = 111 with bit 42 = 0 when p + q >= 4,
    // else 000 with bit 42 = 1.
    let b_fix = select(0x400u, 0xE000u, ((bo >> 3u) & 3u) + ((bo >> 1u) & 3u) >= 4u);
    // go + (go & 64) moves GO bit 6 up one place (bit 24; bit 23 is g_fix);
    // rh + (rh & 62) spreads RH around the diff bit.
    hi = r_fix | (ro << 25u) | ((go + (go & 64u)) << 17u) | g_fix
       | ((bo & 32u) << 11u) | ((bo & 24u) << 8u) | ((bo & 7u) << 7u) | b_fix
       | (rh + (rh & 62u)) | 2u;
    // GH·2^25 | BH·2^19 | RV·2^13 | GV·2^6 | BV: two exact float field sums.
    lo = (bitcast<u32>(fma(qh.g, 64.0, qh.b) + MAGIC) << 19u) | (bitcast<u32>(fma(fma(qv.r, 128.0, qv.g), 64.0, qv.b) + MAGIC) ^ MAGIC_BITS);
  }

  dst[block_index] = vec2<u32>(bswap(hi), bswap(lo));
}
`,Zl=`// ETC2 RGB8 compute shader encoder.
//
// Each invocation encodes one 4x4 pixel block into an 8-byte ETC2 RGB8 block
// written as 2 x u32 into the destination storage buffer. ETC2 blocks are
// big-endian on the wire (byte 0 = bits 63..56), so both words are byte-
// swapped on the way out. This is the f16 module; etc2.wgsl is the f32
// fallback with the same algorithm.
//
// EXACT-VALUE f16: unlike the other formats' f16 fast paths (which accept
// float rounding in a [0,1] domain), the f16 values here are integers (or
// half-integers) that f16 represents exactly — per-texel lumas and base
// lumas (<= 765), luma deviations |D| (<= 765) and the index thresholds
// (<= 345, halves included) all sit below f16's exactness limits. Sums,
// scores and estimates stay f32 (they reach ~1e6). Where the sampler's
// unorm→float conversion is exact (verified on Apple/metal-3), the f16 and
// f32 modules are BYTE-IDENTICAL; elsewhere they can differ only on exact
// decision ties. f16 buys register space (the 16 lumas are 4 × vec4<f16>)
// and measured 1-3% faster than the f32 module on Apple.
//
// ALGORITHM — scalar-luma selection:
//
//   • The ETC1 modifier is a SCALAR shift along (1,1,1), so per texel
//     err(m) = ||e||² − 2mD + 3m² with D = luma(p) − luma(base), where
//     luma(x) = x.r+x.g+x.b. Selection therefore needs only |D| threshold
//     tests, and Σ||e||² per subblock is O(1) from the quadrant sums. The
//     block-constant Σ||p||² is dropped from EVERY estimate (ETC1 flips and
//     planar alike): only differences between estimates are ever used.
//     The estimate is exact for unclamped decode and an upper bound on the
//     true clamped error.
//   • Loads: 4 textureGather quads × R,G,B for interior blocks (the gather
//     point, normalised by the PHYSICAL texture size, sits exactly between
//     the quad's texel centres, the other three quads by constant texel
//     offsets; interior quads never touch the zeroed padding strip). Blocks
//     straddling the edge of a non-multiple-of-4 image build the same quads
//     from clamped per-texel loads — never a runtime-indexed loop: one that
//     wrote col[x][y]/qsum[q] cost ~2% on EVERY block. Lumas are kept as 4
//     COLUMN vectors — wire pixel order is x·4 + y — so both flips' half-
//     blocks and the index packing use only constant indexing.
//   • Channel sums stay in the sampler's UNIT domain: the ×255 lives in
//     the constants that consume them (quantisers, estimates), not in 48
//     per-texel multiplies (−3..4% GPU). Lumas are exact integers (one FMA
//     chain per texel). The unit sums carry f32 rounding noise, which only
//     moves exact decision ties (quality-neutral: ~0.1-0.5% of colour
//     blocks change bytes, ΔPSNR ±0.001 dB); the gray path, where the two
//     flips often tie exactly, rounds its five scalars back to integers
//     and stays byte-identical to the integer-domain form.
//   • Flip preselect, O(1): per subblock the residual after continuous luma
//     modulation is within-variance − κ·(luma variance)/3, κ = 0.9. κ = 1
//     is the exact chroma residual; keeping a tenth of the luma variance
//     prefers the split with less luma spread for the 4-level tables to
//     cover (+0.07-0.10 dB on photo colour vs κ = 1, free). Only the chosen
//     flip is searched. Evaluated in half-difference form (only the two
//     halves' difference varies between flips; −1..2% GPU).
//   • Exactly-gray blocks (R = G = B in every texel, tested on the raw
//     gathers before any luma or sum is formed; their lumas and sums then
//     come from R alone — a third of the load-side ALU, −4..5% on gray
//     maps) have no chroma to steer the preselect, so both flips
//     are scored — worth ~0.3 dB on roughness/AO content over any O(1)
//     proxy tried (luma variance, luma range, squared range all land at
//     −0.30 dB; deciding the flip on the cover table's score alone loses
//     0.3-0.5 dB). They use a one-channel copy of the fit (fit_gray), the
//     second flip is a separate straight-line call (the older
//     single-call-site loop cost 7-9% even on colour content that never ran
//     its second iteration), and their planar solve runs on two channels:
//     R and B share the 6-bit code, G takes the 7-bit one (−4..5% on gray
//     maps).
//     Widening the second evaluation to chroma near-ties (the previous
//     rule) cost 12-25% on colour textures through warp divergence for
//     ≤ 0.015 dB.
//   • Table search is pruned to two candidates — the table whose LARGE
//     magnitude covers max|D| and its lower neighbour (outlier hedge).
//     One candidate loses ~0.7-2.9 dB; all eight gain ≤ 0.05 dB. Scores use
//     the min form: per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) is the
//     threshold rule exactly, summed as an |x| form (see table_score). A flip's
//     two subblocks are searched together (sb_pair): the lower-neighbour
//     scores sit behind ONE branch, skipped when both covers are table 0 —
//     then the lower neighbour IS the cover table. Smooth content skips it
//     wholesale (−9..16% on displacement maps at 2K/4K); a per-subblock
//     branch cost 2-4% on noisy content by splitting the score pair.
//   • NO base refit (worth ~0.2 dB on photo colour for ≥ 13% GPU).
//   • PLANAR runs unconditionally: the LSQ solve is O(1) from the block sum
//     and the first moments Σx·p, Σy·p (the Gram inverse of the fixed
//     sample positions is a constant; folding it into fewer coefficients
//     saved ~1% but resolved rounding ties unlike the CPU mirror on ~9% of
//     the colour card's blocks), and its residual is the closed form
//     −2·θ·rhs + θᵀGθ evaluated with the QUANTISED, clamped corners —
//     clamp-aware, which a continuous-corner estimate is not. Gating the
//     quantised evaluation on the continuous plane's residual (an exact
//     lower bound) is byte-identical but measured 0-1%: ~half the warps
//     still hold a block that needs it.
//   • T and H modes are decoded by hardware but never emitted — their win
//     is limited to two-chroma-cluster blocks and needs a clustering pass.
//
// Numeric notes: every m3 in A3/B3 is divisible by 3 so m = m3/3 is exact;
// the table-search terms are integer sums held exactly in f32 (< 2^24).

enable f16;

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<vec2<u32>>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

const A3  = array<f32, 8>(6.0, 15.0, 27.0, 39.0, 54.0, 72.0, 99.0, 141.0);
const B3  = array<f32, 8>(24.0, 51.0, 87.0, 126.0, 180.0, 240.0, 318.0, 549.0);
const THR = array<f32, 8>(15.0, 33.0, 57.0, 82.5, 117.0, 156.0, 208.5, 345.0);

// Planar's closed-form estimate models the QUANTISED corners exactly; only
// decode's floor-rounding (±½ per sample) is unmodelled. This small bias
// keeps near-ties on the predictable ETC1 side.
const PLANAR_FUDGE = 8.0;
// Fraction of the luma variance the flip preselect treats as absorbed.
const KAPPA = 0.9;
const ONE3 = vec3<f32>(1.0);
const ONE4 = vec4<f32>(1.0);
// Float -> u32 for exact integers in [0, 2^23): x + 2^23 holds x in its
// mantissa, so bitcast(x + MAGIC) ^ MAGIC_BITS == x, and a left shift by
// >= 8 drops the exponent bits on its own. WGSL's u32(f32) is a SATURATING
// conversion (compares + selects around the convert): packing's 15 of them
// cost ~2.5% GPU.
const MAGIC = 8388608.0;
const MAGIC_BITS = 0x4B000000u;

fn bswap(x: u32) -> u32 {
  let t = ((x & 0x00ff00ffu) << 8u) | ((x >> 8u) & 0x00ff00ffu);
  return (t << 16u) | (t >> 16u);
}

fn max4(v: vec4<f16>) -> f16 {
  return max(max(v.x, v.y), max(v.z, v.w));
}

// Base colours from subblock SUMS (8 texels each, unit domain: 31·255/2040
// = 3.875, 15·255/2040 = 1.875): codes (as floats) and their 8-bit
// expansions. Differential mode when the 5-bit codes are within
// the 3-bit delta range, else individual 4-bit. Expansions in float:
// (q<<3)|(q>>2) = floor(8.25·q) for 5 bits, (q<<4)|q = 17·q for 4 bits —
// the mode's codes are selected first, then expanded once. (The codes
// themselves must stay a select of q/i: recomputing floor(sum·k + 0.5)
// with a selected k could round differently from the q the diff test saw.)
struct Bases {
  c0: vec3<f32>,
  c1: vec3<f32>,
  b0: vec3<f32>,
  b1: vec3<f32>,
  diff: bool,
};
fn quantise_bases(sum0: vec3<f32>, sum1: vec3<f32>) -> Bases {
  let q0 = floor(sum0 * 3.875 + 0.5);
  let q1 = floor(sum1 * 3.875 + 0.5);
  let d = q1 - q0;
  var o: Bases;
  o.diff = all(d >= vec3<f32>(-4.0)) && all(d <= vec3<f32>(3.0));
  let i0 = floor(sum0 * 1.875 + 0.5);
  let i1 = floor(sum1 * 1.875 + 0.5);
  o.c0 = select(i0, q0, o.diff);
  o.c1 = select(i1, q1, o.diff);
  let k = select(17.0, 8.25, o.diff);
  o.b0 = floor(o.c0 * k);
  o.b1 = floor(o.c1 * k);
  return o;
}

// Subblock error (×3) of table t under the threshold rule, in min form:
// per texel min(a3² − 2·a3·ad, b3² − 2·b3·ad) = (a3² − 2·a3·ad) + min(0, x)
// with x = (b3² − a3²) − 2·(b3 − a3)·ad. min(0, x) = (x − |x|)/2, and Σx
// and the a3 part both sum in closed form from sad = Σ ad, so per texel
// only one FMA and one |·| add remain (|·| is a free source modifier):
//   score = 4(a3² + b3²) − (a3 + b3)·sad − ½·Σ|x|
// All terms are integers (or halves) below 2^24 — exact in f32, identical
// to the per-texel min form (−2% GPU; −3% on gray maps, which search twice).
// One vec4 per table (DK = b3² − a3², DM = −2(b3 − a3), C0 = 4(a3² + b3²),
// C1 = −(a3 + b3)): every runtime-indexed lookup also pays a bounds clamp,
// so four scalar arrays cost ~1% more.
const TAB = array<vec4<f32>, 8>(
  vec4<f32>(540.0, -36.0, 2448.0, -30.0),
  vec4<f32>(2376.0, -72.0, 11304.0, -66.0),
  vec4<f32>(6840.0, -120.0, 33192.0, -114.0),
  vec4<f32>(14355.0, -174.0, 69588.0, -165.0),
  vec4<f32>(29484.0, -252.0, 141264.0, -234.0),
  vec4<f32>(52416.0, -336.0, 251136.0, -312.0),
  vec4<f32>(91323.0, -438.0, 443700.0, -417.0),
  vec4<f32>(281520.0, -816.0, 1285128.0, -690.0),
);
fn table_score(au: vec4<f32>, av: vec4<f32>, sad: f32, t: u32) -> f32 {
  let k = TAB[t];
  let xu = au * k.y + k.x;
  let xv = av * k.y + k.x;
  return fma(k.w, sad, k.z) - 0.5 * dot(abs(xu) + abs(xv), ONE4);
}

// Both subblocks of one flip (lumas u, v against base luma lb): cover
// tables and their scores, then the lower neighbours behind ONE branch —
// skipped when both covers are table 0 (the lower neighbour IS the cover
// table; smooth content), branch-free inside so the two scores interleave.
// |D| is exact in f16; the scores need f32.
struct PairOut {
  t0: u32,
  t1: u32,
  acc: f32,
};
fn sb_pair(u0: vec4<f16>, v0: vec4<f16>, lbf0: f32, u1: vec4<f16>, v1: vec4<f16>, lbf1: f32) -> PairOut {
  let lb0 = f16(lbf0);
  let lb1 = f16(lbf1);
  let ah0 = abs(u0 - lb0);
  let bh0 = abs(v0 - lb0);
  let ah1 = abs(u1 - lb1);
  let bh1 = abs(v1 - lb1);
  let mx = vec2<f16>(max(max4(ah0), max4(bh0)), max(max4(ah1), max4(bh1)));
  let au0 = vec4<f32>(ah0);
  let av0 = vec4<f32>(bh0);
  let au1 = vec4<f32>(ah1);
  let av1 = vec4<f32>(bh1);
  let sad0 = dot(au0 + av0, ONE4);
  let sad1 = dot(au1 + av1, ONE4);
  // cover = #{B3[k] < mx : k < 7}, the first table whose large modifier
  // reaches mx — a binary search over the 7 thresholds.
  let s1 = mx > vec2<f16>(126.0h);
  let s2 = mx > select(vec2<f16>(51.0h), vec2<f16>(240.0h), s1);
  let s3 = mx > select(select(vec2<f16>(24.0h), vec2<f16>(87.0h), s2), select(vec2<f16>(180.0h), vec2<f16>(318.0h), s2), s1);
  let cover = select(vec2<u32>(0u), vec2<u32>(4u), s1) + select(vec2<u32>(0u), vec2<u32>(2u), s2) + select(vec2<u32>(0u), vec2<u32>(1u), s3);
  let hi0 = table_score(au0, av0, sad0, cover.x);
  let hi1 = table_score(au1, av1, sad1, cover.y);
  var out: PairOut;
  out.t0 = cover.x;
  out.t1 = cover.y;
  out.acc = hi0 + hi1;
  if (any(cover != vec2<u32>(0u))) {
    let t_lo = max(cover, vec2<u32>(1u)) - vec2<u32>(1u);
    let lo0 = table_score(au0, av0, sad0, t_lo.x);
    let lo1 = table_score(au1, av1, sad1, t_lo.y);
    let w0 = lo0 <= hi0;
    let w1 = lo1 <= hi1;
    out.t0 = select(cover.x, t_lo.x, w0);
    out.t1 = select(cover.y, t_lo.y, w1);
    out.acc = select(hi0, lo0, w0) + select(hi1, lo1, w1);
  }
  return out;
}

// One flip's fit: base quantisation + table search, and its estimate
// (Σ||p||² omitted; sums in the unit domain, hence 2·255 = 510).
struct FlipFit {
  est: f32,
  bases: Bases,
  lb0: f32,
  lb1: f32,
  t0: u32,
  t1: u32,
};
fn fit_flip(
  s0u: vec4<f16>,
  s0v: vec4<f16>,
  s1u: vec4<f16>,
  s1v: vec4<f16>,
  sum0: vec3<f32>,
  sum1: vec3<f32>,
) -> FlipFit {
  var out: FlipFit;
  out.bases = quantise_bases(sum0, sum1);
  let b0 = out.bases.b0;
  let b1 = out.bases.b1;
  out.lb0 = b0.r + b0.g + b0.b;
  out.lb1 = b1.r + b1.g + b1.b;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = dot(b0, 8.0 * b0 - 510.0 * sum0) + dot(b1, 8.0 * b1 - 510.0 * sum1) + pp.acc * (1.0 / 3.0);
  return out;
}

// fit_flip for exactly-gray blocks (r = g = b): the same arithmetic on one
// channel; sum0/sum1 are one channel's subblock sums, as exact integers.
fn fit_gray(
  s0u: vec4<f16>,
  s0v: vec4<f16>,
  s1u: vec4<f16>,
  s1v: vec4<f16>,
  sum0: f32,
  sum1: f32,
) -> FlipFit {
  var out: FlipFit;
  let q0 = floor(sum0 * (31.0 / 2040.0) + 0.5);
  let q1 = floor(sum1 * (31.0 / 2040.0) + 0.5);
  let d = q1 - q0;
  let diff = d >= -4.0 && d <= 3.0;
  let i0 = floor(sum0 * (15.0 / 2040.0) + 0.5);
  let i1 = floor(sum1 * (15.0 / 2040.0) + 0.5);
  let c0 = select(i0, q0, diff);
  let c1 = select(i1, q1, diff);
  out.bases.diff = diff;
  out.bases.c0 = vec3<f32>(c0);
  out.bases.c1 = vec3<f32>(c1);
  let k = select(17.0, 8.25, diff);
  let b0 = floor(c0 * k);
  let b1 = floor(c1 * k);
  out.lb0 = 3.0 * b0;
  out.lb1 = 3.0 * b1;
  let pp = sb_pair(s0u, s0v, out.lb0, s1u, s1v, out.lb1);
  out.t0 = pp.t0;
  out.t1 = pp.t1;
  out.est = 3.0 * (b0 * (8.0 * b0 - 2.0 * sum0) + b1 * (8.0 * b1 - 2.0 * sum1)) + pp.acc * (1.0 / 3.0);
  return out;
}

// One gathered 2×2 quad: per-texel luma (gather order, exact 0..765),
// unit-domain channel sums, and the sums of its right column and bottom row
// (the planar moments' local parts). Gather order: w=(0,0) z=(1,0) x=(0,1)
// y=(1,1). \`gray\` (R = G = B in all four texels) is set by load_quad only.
struct Quad {
  l: vec4<f16>,
  s: vec3<f32>,
  right: vec3<f32>,
  bottom: vec3<f32>,
  gray: bool,
};
fn gather_quad(r: vec4<f32>, g: vec4<f32>, b: vec4<f32>) -> Quad {
  var o: Quad;
  o.l = vec4<f16>(fma(r, vec4<f32>(255.0), fma(g, vec4<f32>(255.0), b * 255.0)));
  o.right = vec3<f32>(r.z + r.y, g.z + g.y, b.z + b.y);
  o.s = o.right + vec3<f32>(r.w + r.x, g.w + g.x, b.w + b.x);
  o.bottom = vec3<f32>(r.x + r.y, g.x + g.y, b.x + b.y);
  return o;
}

// Edge blocks: four clamped texel loads per quad, in gather order (the
// sums then carry the same unit-domain rounding as interior blocks).
fn load_quad(p: vec2<i32>, max_xy: vec2<i32>) -> Quad {
  let a = textureLoad(src_tex, min(p, max_xy), 0);
  let b = textureLoad(src_tex, min(p + vec2<i32>(1, 0), max_xy), 0);
  let c = textureLoad(src_tex, min(p + vec2<i32>(0, 1), max_xy), 0);
  let d = textureLoad(src_tex, min(p + vec2<i32>(1, 1), max_xy), 0);
  let r = vec4<f32>(c.r, d.r, b.r, a.r);
  let g = vec4<f32>(c.g, d.g, b.g, a.g);
  let bl = vec4<f32>(c.b, d.b, b.b, a.b);
  var o = gather_quad(r, g, bl);
  o.gray = all(r == g) && all(g == bl);
  return o;
}

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }

  let block_index = gid.y * params.blocks_x + gid.x;
  let base_xy = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Luma by column: col[x][y]. Quadrant q = (x >= 2) | (y >= 2) << 1.
  var col: array<vec4<f16>, 4>;
  var qsum: array<vec3<f32>, 4>;
  // Planar right-hand sides: Σ x·p and Σ y·p (all sums in the unit domain).
  var sxp = vec3<f32>(0.0);
  var syp = vec3<f32>(0.0);
  // Exactly gray (R = G = B in every texel): no chroma, so the gray path
  // below searches both flips on one channel, and R and B share their
  // planar solve (same 6-bit code) — only R (6-bit) and G (7-bit) remain.
  var gray: bool;
  if (u32(base_xy.x) + 4u <= params.width && u32(base_xy.y) + 4u <= params.height) {
    let inv = vec2<f32>(1.0) / vec2<f32>(textureDimensions(src_tex));
    let c0 = (vec2<f32>(base_xy) + 1.0) * inv;
    let r0 = textureGather(0, src_tex, smp, c0);
    let g0 = textureGather(1, src_tex, smp, c0);
    let b0 = textureGather(2, src_tex, smp, c0);
    let r1 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 0));
    let g1 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 0));
    let b1 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 0));
    let r2 = textureGather(0, src_tex, smp, c0, vec2<i32>(0, 2));
    let g2 = textureGather(1, src_tex, smp, c0, vec2<i32>(0, 2));
    let b2 = textureGather(2, src_tex, smp, c0, vec2<i32>(0, 2));
    let r3 = textureGather(0, src_tex, smp, c0, vec2<i32>(2, 2));
    let g3 = textureGather(1, src_tex, smp, c0, vec2<i32>(2, 2));
    let b3 = textureGather(2, src_tex, smp, c0, vec2<i32>(2, 2));
    gray = all(r0 == g0) && all(g0 == b0) && all(r1 == g1) && all(g1 == b1) &&
           all(r2 == g2) && all(g2 == b2) && all(r3 == g3) && all(g3 == b3);
    if (gray) {
      // Lumas and sums from R alone (the gray path reads only the R lanes
      // of qsum/sxp/syp): a third of the colour path's load-side ALU.
      let l0 = vec4<f16>(r0 * 765.0);
      let l1 = vec4<f16>(r1 * 765.0);
      let l2 = vec4<f16>(r2 * 765.0);
      let l3 = vec4<f16>(r3 * 765.0);
      let rt0 = r0.z + r0.y;
      let rt1 = r1.z + r1.y;
      let rt2 = r2.z + r2.y;
      let rt3 = r3.z + r3.y;
      let s0 = rt0 + (r0.w + r0.x);
      let s1 = rt1 + (r1.w + r1.x);
      let s2 = rt2 + (r2.w + r2.x);
      let s3 = rt3 + (r3.w + r3.x);
      qsum[0] = vec3<f32>(s0);
      qsum[1] = vec3<f32>(s1);
      qsum[2] = vec3<f32>(s2);
      qsum[3] = vec3<f32>(s3);
      sxp = vec3<f32>((rt0 + rt1) + (rt2 + rt3) + 2.0 * (s1 + s3));
      syp = vec3<f32>(((r0.x + r0.y) + (r1.x + r1.y)) + ((r2.x + r2.y) + (r3.x + r3.y)) + 2.0 * (s2 + s3));
      col[0] = vec4<f16>(l0.w, l0.x, l2.w, l2.x);
      col[1] = vec4<f16>(l0.z, l0.y, l2.z, l2.y);
      col[2] = vec4<f16>(l1.w, l1.x, l3.w, l3.x);
      col[3] = vec4<f16>(l1.z, l1.y, l3.z, l3.y);
    } else {
      let q0 = gather_quad(r0, g0, b0);
      let q1 = gather_quad(r1, g1, b1);
      let q2 = gather_quad(r2, g2, b2);
      let q3 = gather_quad(r3, g3, b3);
      qsum[0] = q0.s;
      qsum[1] = q1.s;
      qsum[2] = q2.s;
      qsum[3] = q3.s;
      sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
      syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
      col[0] = vec4<f16>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
      col[1] = vec4<f16>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
      col[2] = vec4<f16>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
      col[3] = vec4<f16>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    }
  } else {
    // Edge of a non-multiple-of-4 image: clamp to the last texel.
    let max_xy = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    let q0 = load_quad(base_xy, max_xy);
    let q1 = load_quad(base_xy + vec2<i32>(2, 0), max_xy);
    let q2 = load_quad(base_xy + vec2<i32>(0, 2), max_xy);
    let q3 = load_quad(base_xy + vec2<i32>(2, 2), max_xy);
    qsum[0] = q0.s;
    qsum[1] = q1.s;
    qsum[2] = q2.s;
    qsum[3] = q3.s;
    sxp = (q0.right + q1.right) + (q2.right + q3.right) + 2.0 * (q1.s + q3.s);
    syp = (q0.bottom + q1.bottom) + (q2.bottom + q3.bottom) + 2.0 * (q2.s + q3.s);
    col[0] = vec4<f16>(q0.l.w, q0.l.x, q2.l.w, q2.l.x);
    col[1] = vec4<f16>(q0.l.z, q0.l.y, q2.l.z, q2.l.y);
    col[2] = vec4<f16>(q1.l.w, q1.l.x, q3.l.w, q3.l.x);
    col[3] = vec4<f16>(q1.l.z, q1.l.y, q3.l.z, q3.l.y);
    gray = q0.gray && q1.gray && q2.gray && q3.gray;
  }

  let total = (qsum[0] + qsum[1]) + (qsum[2] + qsum[3]);
  // Right and bottom halves (subblock 1 of flip 0 / flip 1).
  let right = qsum[1] + qsum[3];
  let bottom = qsum[2] + qsum[3];

  var planar_est: f32;
  var qo: vec3<f32>;
  var qh: vec3<f32>;
  var qv: vec3<f32>;
  var bflip = 0u;
  var sel: FlipFit;
  if (gray) {
    // The unit-domain sums carry f32 rounding noise; gray blocks resolve
    // exact est ties (the two flips often tie), so their five scalars are
    // snapped back to the exact integers first.
    let tr = round(total.r * 255.0);
    let r1 = round(right.r * 255.0);
    let b1 = round(bottom.r * 255.0);
    // Planar on two channels: R and B share the 6-bit solve.
    let rB = round(sxp.r * 255.0) * 0.25;
    let rC = round(syp.r * 255.0) * 0.25;
    let rA = tr - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec2<f32>(63.0, 127.0);
    let qo2 = clamp(floor(po * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qh2 = clamp(floor(ph * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let qv2 = clamp(floor(pv * (pmax / 255.0) + 0.5), vec2<f32>(0.0), pmax);
    let xk = vec2<f32>(4.0625, 2.015625);
    let eo = floor(qo2 * xk);
    let eh = floor(qh2 * xk);
    let ev = floor(qv2 * xk);
    let gram = 3.5 * (eo * eo + eh * eh + ev * ev) + 0.5 * eo * (eh + ev) + 4.5 * eh * ev;
    let pe = gram - 2.0 * (eo * rA + eh * rB + ev * rC);
    planar_est = 2.0 * pe.x + pe.y + PLANAR_FUDGE;
    qo = qo2.xyx;
    qh = qh2.xyx;
    qv = qv2.xyx;

    let sum1a = r1;
    let sum0a = tr - r1;
    let sum1b = b1;
    let sum0b = tr - b1;
    sel = fit_gray(col[0], col[1], col[2], col[3], sum0a, sum1a);
    let alt = fit_gray(
      vec4<f16>(col[0].xy, col[1].xy),
      vec4<f16>(col[2].xy, col[3].xy),
      vec4<f16>(col[0].zw, col[1].zw),
      vec4<f16>(col[2].zw, col[3].zw),
      sum0b,
      sum1b,
    );
    if (alt.est < sel.est) {
      sel = alt;
      bflip = 1u;
    }
  } else {
    // LSQ plane in closed form: rhs rA = Σ(1 − x/4 − y/4)·p, rB = Σ(x/4)·p,
    // rC = Σ(y/4)·p times the constant inverse Gram matrix (the same
    // coefficient form as the CPU mirror, so rounding ties resolve alike);
    // estimate with the quantised, clamped corners: −2·θ·rhs + θᵀGθ. In
    // the unit domain the corner clamp is a free saturate().
    let rB = sxp * 0.25;
    let rC = syp * 0.25;
    let rA = total - rB - rC;
    let po = 0.2875 * rA - 0.0125 * rB - 0.0125 * rC;
    let ph = -0.0125 * rA + 0.4875 * rB - 0.3125 * rC;
    let pv = -0.0125 * rA - 0.3125 * rB + 0.4875 * rC;
    let pmax = vec3<f32>(63.0, 127.0, 63.0);
    qo = floor(saturate(po) * pmax + 0.5);
    qh = floor(saturate(ph) * pmax + 0.5);
    qv = floor(saturate(pv) * pmax + 0.5);
    // 6-bit expand (q<<2)|(q>>4) = floor(4.0625·q); 7-bit (q<<1)|(q>>6) = floor(2.015625·q).
    let xk = vec3<f32>(4.0625, 2.015625, 4.0625);
    let eo = floor(qo * xk);
    let eh = floor(qh * xk);
    let ev = floor(qv * xk);
    // θᵀGθ − 2θ·rhs in Horner form (rhs scaled back to 0..255 units).
    let mA = -510.0 * rA;
    let mB = -510.0 * rB;
    let mC = -510.0 * rC;
    let pe = eo * (3.5 * eo + 0.5 * (eh + ev) + mA) + eh * (3.5 * eh + 4.5 * ev + mB) + ev * (3.5 * ev + mC);
    planar_est = dot(pe, ONE3) + PLANAR_FUDGE;

    // Flip 0 splits columns (subblock 1 = right half), flip 1 splits rows
    // (subblock 1 = bottom half). Per flip, the preselect residual minus
    // flip-independent terms: with the halves' difference Δ = s0 − s1 and
    // δ = Σ_c Δ_c, −Σ||s||²/8 + κ·(Σℓ)²/24 over the two subblocks is
    // (κ·δ² − 3·||Δ||²)/48 plus a flip-independent constant.
    let da = total - 2.0 * right;
    let db = total - 2.0 * bottom;
    let la = dot(da, ONE3);
    let lb = dot(db, ONE3);
    let res_a = KAPPA * la * la - 3.0 * dot(da, da);
    let res_b = KAPPA * lb * lb - 3.0 * dot(db, db);
    let fb = res_b < res_a;
    bflip = select(0u, 1u, fb);
    let sum1 = select(right, bottom, fb);
    // sb_pair is order-blind within a subblock: rows 0-1 of columns 0-1 are
    // in subblock 0 and rows 2-3 of columns 2-3 in subblock 1 for either
    // flip, so only the other two half-columns swap (8 selects, not 16).
    let cz = vec4<f16>(col[0].zw, col[1].zw);
    let cx = vec4<f16>(col[2].xy, col[3].xy);
    sel = fit_flip(
      vec4<f16>(col[0].xy, col[1].xy),
      select(cz, cx, fb),
      vec4<f16>(col[2].zw, col[3].zw),
      select(cx, cz, fb),
      total - sum1,
      sum1,
    );
  }

  // ------------------------------------------------------------ packing --
  var hi: u32;
  var lo: u32;
  if (sel.est <= planar_est) {
    let t0 = sel.t0;
    let t1 = sel.t1;
    // Per channel byte: differential = base5 << 3 | (delta & 7), individual
    // = base4a << 4 | base4b — built in float, converted once (MAGIC).
    let dfl = sel.bases.diff;
    let dd = sel.bases.c1 - sel.bases.c0;
    let low = select(sel.bases.c1, select(dd, dd + 8.0, dd < vec3<f32>(0.0)), dfl);
    let bytes = bitcast<vec3<u32>>(fma(sel.bases.c0, vec3<f32>(select(16.0, 8.0, dfl)), low) + MAGIC);
    hi = (bytes.r << 24u) | (bytes.g << 16u) | (bytes.b << 8u) | (t0 << 5u) | (t1 << 2u) | select(0u, 2u, dfl) | bflip;
    // Wire indices, column by column (bit x·4 + y): flip 0 gives columns
    // 0,1 subblock 0; flip 1 gives rows 0,1 (lanes x, y) subblock 0.
    // LSB = large modifier, MSB = negative.
    let fb = bflip == 1u;
    let lb0 = f16(sel.lb0);
    let lb1 = f16(sel.lb1);
    let th0 = f16(THR[t0]);
    let th1 = f16(THR[t1]);
    let lb_rows = vec4<f16>(lb0, lb0, lb1, lb1);
    let th_rows = vec4<f16>(th0, th0, th1, th1);
    let lb_l = select(vec4<f16>(lb0), lb_rows, fb);
    let lb_r = select(vec4<f16>(lb1), lb_rows, fb);
    let th_l = select(vec4<f16>(th0), th_rows, fb);
    let th_r = select(vec4<f16>(th1), th_rows, fb);
    // Unrolled by hand (~1% over the equivalent 4-iteration loop).
    var lsb = 0u;
    var msb = 0u;
    {
      let d = col[0] - lb_l;
      let bits = vec4<u32>(1u, 2u, 4u, 8u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[1] - lb_l;
      let bits = vec4<u32>(16u, 32u, 64u, 128u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_l);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[2] - lb_r;
      let bits = vec4<u32>(256u, 512u, 1024u, 2048u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    {
      let d = col[3] - lb_r;
      let bits = vec4<u32>(4096u, 8192u, 16384u, 32768u);
      let large = select(vec4<u32>(0u), bits, abs(d) > th_r);
      let neg = select(vec4<u32>(0u), bits, d < vec4<f16>(0.0));
      lsb = lsb | (large.x | large.y | large.z | large.w);
      msb = msb | (neg.x | neg.y | neg.z | neg.w);
    }
    lo = lsb | (msb << 16u);
  } else {
    let pi = bitcast<vec4<u32>>(vec4<f32>(qo, qh.r) + MAGIC) ^ vec4<u32>(MAGIC_BITS);
    let ro = pi.x; let go = pi.y; let bo = pi.z; let rh = pi.w;
    // ETC1-view overflow fixes. R and G fields read as base + signed 3-bit
    // delta (x >> 3, x & 7) must stay in [0, 31]: signed3(v) = (v ^ 4) − 4.
    let xr = (ro << 1u) | (go >> 6u);
    let xg = ((go & 63u) << 1u) | (bo >> 5u);
    let r_fix = select(0u, 0x80000000u, (xr >> 3u) + ((xr & 7u) ^ 4u) < 4u);
    let g_fix = select(0u, 0x800000u, (xg >> 3u) + ((xg & 7u) ^ 4u) < 4u);
    // B must overflow: bits 47-45 = 111 with bit 42 = 0 when p + q >= 4,
    // else 000 with bit 42 = 1.
    let b_fix = select(0x400u, 0xE000u, ((bo >> 3u) & 3u) + ((bo >> 1u) & 3u) >= 4u);
    // go + (go & 64) moves GO bit 6 up one place (bit 24; bit 23 is g_fix);
    // rh + (rh & 62) spreads RH around the diff bit.
    hi = r_fix | (ro << 25u) | ((go + (go & 64u)) << 17u) | g_fix
       | ((bo & 32u) << 11u) | ((bo & 24u) << 8u) | ((bo & 7u) << 7u) | b_fix
       | (rh + (rh & 62u)) | 2u;
    // GH·2^25 | BH·2^19 | RV·2^13 | GV·2^6 | BV: two exact float field sums.
    lo = (bitcast<u32>(fma(qh.g, 64.0, qh.b) + MAGIC) << 19u) | (bitcast<u32>(fma(fma(qv.r, 128.0, qv.g), 64.0, qv.b) + MAGIC) ^ MAGIC_BITS);
  }

  dst[block_index] = vec2<u32>(bswap(hi), bswap(lo));
}
`,Ql=class extends Nl{static requiredFeature=xl.ETC2;static textureFormats=[$.ETC2_RGB8,$.ETC2_RGB8_SRGB];get label(){return`etc2`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return Xl}wgslSourceFastF16(){return Zl}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`etc2-rgb8unorm-srgb`:`etc2-rgb8unorm`}},$l=`// EAC R11 (unsigned) compute shader encoder — f32 module.
//
// Each invocation encodes one 4x4 block of the source's R channel into an
// 8-byte EAC R11 block (2 x u32 in the destination storage buffer). The
// mobile-side analogue of BC4: 4 bpp, one channel, 11-bit reconstruction.
//
// Block layout (big-endian bit order):
//   byte 0     : base codeword
//   byte 1     : multiplier (high nibble) | modifier table (low nibble)
//   bytes 2..7 : 16 × 3-bit modifier indices, pixel 0 in the TOP three
//                bits; pixels are COLUMN-major (pixel = x·4 + y)
// Decode, in 11-bit units: clamp(base·8 + 4 + modifier·M, 0, 2047) with
// M = multiplier·8, or 1 when the multiplier is 0; the sampler returns
// value/2047. Every table is symmetric about −½: its eight modifiers are
// −½ ± (p + ½) for the four positive entries p, so the palette is a centre
// C = base·8 + 4 − M/2 plus/minus four magnitudes (2p + 1)·M/2.
//
// Algorithm — everything in EXACT 11-bit integer (or half-integer)
// arithmetic, so the f16 module, the WebGL port and the CPU reference
// (eac_r11_ref.ts) agree byte for byte:
//   • TARGETS: each texel's 8-bit value v maps to T = round(v·2047/255)
//     (0 → 0 and 255 → 2047 exactly), held relative to the block minimum.
//   • CANDIDATES: the block's 8-bit span and its shape index a 164-entry
//     table of two (modifier table, multiplier rule) picks. The shape is the
//     mean distance of the texels from the mid-range, as a fraction of the
//     half-span, in four buckets: low for blocks that sit near their middle
//     (tables with tight inner steps win), high for two-level blocks (tables
//     with their steps at the ends win). The multiplier rule is
//     round(half-span / largest magnitude) — the table just covers the
//     block — or that plus one, or multiplier 0 (1/8-step precision, for
//     spans of a few levels). The table was fitted offline, per cell, on
//     roughness / AO / displacement / mask / normal-channel textures (best
//     pair on this encoder's own policy, every texture weighted alike).
//   • SCORE: each candidate is scored with the palette centre on the block's
//     mid-range: per texel, the magnitude whose threshold interval holds its
//     distance from the centre (thresholds are the midpoints of neighbouring
//     magnitudes; the outermost magnitude is clamped to the [0, 2047] range
//     on each side). The pass sums the squared residuals E and the SIGNED
//     residuals S.
//   • BASE: S / 16 is the mean residual, so stepping the base by
//     round(S / 128) zeroes it, and with the texels' magnitudes unchanged
//     that leaves an error of E − 16·step·S + 1024·step². The candidate with
//     the lower predicted error wins, at its stepped base — the phase of the
//     palette against the data is fitted without scoring any other base.
//   • INDICES: against the final palette, with every magnitude clamped to
//     [0, 2047] on the texel's side (so texels at 0 or 255 are matched
//     exactly by an over-reaching palette: masks keep true black and white),
//     a texel's index is the number of thresholds below its distance. The
//     3-bit indices are packed as float fields Σ i·8^k (exact below 2^24),
//     one 24-bit word per pair of columns.
// Two scores + one index pass per block, each four vec4 steps. Measured
// over 17 textures (mean PSNR): a third pick is +0.3 dB for +24% GPU time;
// one pick is −0.8 dB; scoring on half the texels −0.3 dB.

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// 2p + 1 for the four positive modifiers p of each table.
const QV = array<vec4<f32>, 16>(
  vec4<f32>(5.0, 11.0, 17.0, 29.0), vec4<f32>(5.0, 13.0, 19.0, 25.0),
  vec4<f32>(3.0, 9.0, 15.0, 25.0),  vec4<f32>(3.0, 7.0, 11.0, 25.0),
  vec4<f32>(5.0, 11.0, 15.0, 23.0), vec4<f32>(5.0, 13.0, 17.0, 21.0),
  vec4<f32>(7.0, 13.0, 15.0, 21.0), vec4<f32>(5.0, 9.0, 15.0, 21.0),
  vec4<f32>(3.0, 11.0, 15.0, 19.0), vec4<f32>(3.0, 9.0, 15.0, 19.0),
  vec4<f32>(3.0, 7.0, 15.0, 19.0),  vec4<f32>(3.0, 9.0, 13.0, 19.0),
  vec4<f32>(5.0, 7.0, 13.0, 19.0),  vec4<f32>(1.0, 3.0, 5.0, 19.0),
  vec4<f32>(7.0, 11.0, 15.0, 17.0), vec4<f32>(5.0, 9.0, 13.0, 17.0));
// Per table, with q0..q3 the row above: the two inner thresholds
// (q0 + q1) / 2 and (q1 + q2) / 2, then 4·q3 + ½ and 1 / (8·q3) for the
// covering-multiplier rule.
const QT = array<vec4<f32>, 16>(
  vec4<f32>(8.0, 14.0, 116.5, 1.0 / 232.0), vec4<f32>(9.0, 16.0, 100.5, 1.0 / 200.0),
  vec4<f32>(6.0, 12.0, 100.5, 1.0 / 200.0), vec4<f32>(5.0, 9.0, 100.5, 1.0 / 200.0),
  vec4<f32>(8.0, 13.0, 92.5, 1.0 / 184.0), vec4<f32>(9.0, 15.0, 84.5, 1.0 / 168.0),
  vec4<f32>(10.0, 14.0, 84.5, 1.0 / 168.0), vec4<f32>(7.0, 12.0, 84.5, 1.0 / 168.0),
  vec4<f32>(7.0, 13.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 12.0, 76.5, 1.0 / 152.0),
  vec4<f32>(5.0, 11.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 11.0, 76.5, 1.0 / 152.0),
  vec4<f32>(6.0, 10.0, 76.5, 1.0 / 152.0), vec4<f32>(2.0, 4.0, 76.5, 1.0 / 152.0),
  vec4<f32>(9.0, 13.0, 68.5, 1.0 / 136.0), vec4<f32>(7.0, 11.0, 68.5, 1.0 / 136.0));

// (Span, shape) → two candidates, 6 bits each (low first): table in bits
// 0..3, rule in bits 4..5 (0 = covering multiplier, 1 = that + 1,
// 2 = multiplier 0). Index = span bucket · 4 + shape bucket; span bucket =
// the 8-bit span below 32, then 8 sub-buckets per octave of span, 40 for
// full-range blocks (span 255: both black and white).
const LUT = array<u32, 164>(
  0xb63u, 0xb63u, 0xb63u, 0xb63u, 0xae8u, 0xae8u, 0xae8u, 0xae8u, 0xae4u, 0xae4u,
  0x92bu, 0x969u, 0x360u, 0x360u, 0x84du, 0x360u, 0x80du, 0x360u, 0x360u, 0x360u,
  0x80du, 0x80du, 0x360u, 0x340u, 0x342u, 0x342u, 0x74du, 0x74du, 0x74du, 0x74du,
  0x0cdu, 0x303u, 0x35du, 0x35du, 0x0ddu, 0x74cu, 0x0ddu, 0x0ddu, 0x2ddu, 0x09du,
  0x743u, 0x743u, 0x743u, 0x743u, 0x0ddu, 0x0ddu, 0x0ddu, 0x743u, 0x743u, 0x743u,
  0x743u, 0x0cfu, 0x2c3u, 0x2c3u, 0x0cbu, 0x2cfu, 0x2cau, 0x2cau, 0x2cfu, 0x3ceu,
  0x24au, 0x24au, 0x3c9u, 0x3c6u, 0x34bu, 0x289u, 0x3c9u, 0x3ceu, 0x348u, 0x2cau,
  0x24fu, 0x38fu, 0x34bu, 0x2cau, 0x24fu, 0x388u, 0x344u, 0x28bu, 0x24bu, 0x308u,
  0x34au, 0x2cdu, 0x2cau, 0x202u, 0x340u, 0x28bu, 0x2c7u, 0x1c5u, 0x2c7u, 0x2c7u,
  0x2c7u, 0x141u, 0x1c2u, 0x1c2u, 0x147u, 0x144u, 0x084u, 0x084u, 0x081u, 0x044u,
  0x0c2u, 0x0c2u, 0x081u, 0x7c1u, 0x0c2u, 0x0c2u, 0x042u, 0x081u, 0x0c2u, 0x0c2u,
  0x042u, 0x05bu, 0x080u, 0x080u, 0x081u, 0x04fu, 0x002u, 0x002u, 0x040u, 0x38fu,
  0x080u, 0x080u, 0x040u, 0x00eu, 0x002u, 0x002u, 0x200u, 0x00eu, 0x080u, 0x080u,
  0x3c9u, 0x385u, 0x2c2u, 0x2c2u, 0x089u, 0x20eu, 0x08bu, 0x08bu, 0x1c9u, 0x14eu,
  0x084u, 0x084u, 0x207u, 0x10eu, 0x042u, 0x042u, 0x081u, 0x28eu, 0x042u, 0x042u,
  0x042u, 0x14eu, 0x08bu, 0x08bu, 0x2c9u, 0x389u, 0x009u, 0x009u, 0x009u, 0x14eu,
  0x655u, 0x655u, 0x655u, 0x655u);

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// Index weights 8^k for the big-endian, column-major index field. Quads 0
// and 1 hold rows 0..1 of their two columns, quads 2 and 3 rows 2..3
// (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const WA = vec4<f32>(262144.0, 64.0, 512.0, 2097152.0);
const WB = vec4<f32>(4096.0, 1.0, 8.0, 32768.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let org = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order, straight to 11-bit
  // targets: round(v·2047/255) = floor(unorm·2047 + ½) (the nearest a
  // product gets to a rounding boundary is 0.002, far above f32 error).
  var u: array<vec4<f32>, 4>;
  if (u32(org.x) + 4u <= params.width && u32(org.y) + 4u <= params.height) {
    let cc = (vec2<f32>(org) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    u[0] = floor(textureGather(0, src_tex, smp, cc) * 2047.0 + 0.5);
    u[1] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 2047.0 + 0.5);
    u[2] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 2047.0 + 0.5);
    u[3] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 2047.0 + 0.5);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    u[0] = floor(load_quad(org + vec2<i32>(0, 0), mx) * 2047.0 + 0.5);
    u[1] = floor(load_quad(org + vec2<i32>(2, 0), mx) * 2047.0 + 0.5);
    u[2] = floor(load_quad(org + vec2<i32>(0, 2), mx) * 2047.0 + 0.5);
    u[3] = floor(load_quad(org + vec2<i32>(2, 2), mx) * 2047.0 + 0.5);
  }
  let mn = min(min(u[0], u[1]), min(u[2], u[3]));
  let mxv = max(max(u[0], u[1]), max(u[2], u[3]));
  let tmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let tmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));
  // Targets relative to the block minimum.
  u[0] = u[0] - tmin;
  u[1] = u[1] - tmin;
  u[2] = u[2] - tmin;
  u[3] = u[3] - tmin;

  let h2f = tmax - tmin;        // twice the half-span
  let mid2f = tmin + tmax;      // twice the mid-range
  // 8-bit span (T is monotone in v, and v = round(T·255/2047)).
  let s8 = u32(floor(tmax * (255.0 / 2047.0) + 0.5) - floor(tmin * (255.0 / 2047.0) + 0.5));
  let sub = (s8 >> (2u + u32(s8 >= 64u) + u32(s8 >= 128u))) & 7u;
  // Shape bucket: floor(4 · Σ|2T − (min + max)| / (16 · span + 1)), as
  // three exact comparisons.
  let f4 = abs(u[0] + u[0] - h2f) + abs(u[1] + u[1] - h2f) + abs(u[2] + u[2] - h2f) + abs(u[3] + u[3] - h2f);
  let fx = 4.0 * (f4.x + f4.y + f4.z + f4.w);
  let fd = 16.0 * h2f + 1.0;
  let fb = u32(fx >= fd) + u32(fx >= 2.0 * fd) + u32(fx >= 3.0 * fd);
  let lut = LUT[select(select(32u + sub, s8, s8 < 32u), 40u, s8 == 255u) * 4u + fb];

  var best = 3.0e38;
  var bt = 0u; var bmf = 0.0; var bbf = 0.0;   // best table / multiplier / base
  for (var k: u32 = 0u; k < 2u; k = k + 1u) {
    let c = (lut >> (6u * k)) & 63u;
    let tab = c & 15u;
    let rule = c >> 4u;
    let qv = QV[tab];
    let qt = QT[tab];
    // Covering multiplier floor((h2 + 4·q3) / (8·q3)); the extra ½ keeps the
    // product off integer boundaries, so the floor is exact.
    var mulf = clamp(floor((h2f + qt.z) * qt.w), 1.0, 15.0);
    mulf = select(mulf, min(mulf + 1.0, 15.0), rule == 1u);
    let fine = rule == 2u;
    let half_m = select(4.0 * mulf, 0.5, fine);
    let basf = min(floor((mid2f + 2.0 * half_m) * 0.0625), 255.0);
    let cr = 8.0 * basf + 4.0 - half_m - tmin;   // centre, relative
    let mf = qv * half_m;
    // Outermost magnitude and its threshold, clamped per side (+, −). With a
    // multiplier the distances are integers, so a half-integer threshold is
    // floored: the same comparison, and exact in f16 at any magnitude.
    let m3f = min(vec2<f32>(mf.w), vec2<f32>(2047.0 - tmin - cr, cr + tmin));
    let t2r = (vec2<f32>(mf.z) + m3f) * 0.5;
    let t2f = select(floor(t2r), t2r, vec2<bool>(fine));
    let t01 = qt.xy * half_m;
    let m0 = vec4<f32>(mf.x);
    let m1 = vec4<f32>(mf.y);
    let m2 = vec4<f32>(mf.z);
    let m3p = vec4<f32>(m3f.x);
    let m3n = vec4<f32>(m3f.y);
    let t0 = vec4<f32>(t01.x);
    let t1 = vec4<f32>(t01.y);
    let t2p = vec4<f32>(t2f.x);
    let t2n = vec4<f32>(t2f.y);
    var ev = vec4<f32>(0.0);
    var sv = vec4<f32>(0.0);
    for (var q: u32 = 0u; q < 4u; q = q + 1u) {
      let d = u[q] - cr;
      let a = abs(d);
      let pos = d >= vec4<f32>(0.0);
      var ms = select(m0, m1, a > t0);
      ms = select(ms, m2, a > t1);
      ms = select(ms, select(m3n, m3p, pos), a > select(t2n, t2p, pos));
      let rh = a - ms;
      let rf = select(-rh, rh, pos);
      ev = ev + rf * rf;
      sv = sv + rf;
    }
    let e = ev.x + ev.y + ev.z + ev.w;
    let s = sv.x + sv.y + sv.z + sv.w;
    // Base step that zeroes the mean residual, and the error it predicts.
    let nb = clamp(basf + floor((s + 64.0) * 0.0078125), 0.0, 255.0);
    let db = nb - basf;
    let ep = e - 16.0 * db * s + 1024.0 * db * db;
    if (ep < best) { best = ep; bt = tab; bmf = select(mulf, 0.0, fine); bbf = nb; }
  }
  let bm = u32(bmf);
  let bb = u32(bbf);

  // Index pass against the final (table, multiplier, base): the number of
  // thresholds below the texel's distance, with all four magnitudes clamped
  // to the [0, 2047] range on its side.
  let fine = bm == 0u;
  let half_m = select(4.0 * bmf, 0.5, fine);
  let cr = 8.0 * bbf + 4.0 - half_m - tmin;
  let mf = QV[bt] * half_m;
  let np = min(mf, vec4<f32>(2047.0 - tmin - cr));
  let nn = min(mf, vec4<f32>(cr + tmin));
  let tpr = (np.xyz + np.yzw) * 0.5;
  let tnr = (nn.xyz + nn.yzw) * 0.5;
  let tp = select(floor(tpr), tpr, vec3<bool>(fine));
  let tn = select(floor(tnr), tnr, vec3<bool>(fine));
  var pk = vec2<f32>(0.0);   // (columns 0..1, columns 2..3) index words
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = u[q] - cr;
    let a = abs(d);
    let pos = d >= vec4<f32>(0.0);
    let i = select(vec4<f32>(0.0), vec4<f32>(4.0), pos)
      + select(vec4<f32>(0.0), vec4<f32>(1.0), a > select(vec4<f32>(tn.x), vec4<f32>(tp.x), pos))
      + select(vec4<f32>(0.0), vec4<f32>(1.0), a > select(vec4<f32>(tn.y), vec4<f32>(tp.y), pos))
      + select(vec4<f32>(0.0), vec4<f32>(1.0), a > select(vec4<f32>(tn.z), vec4<f32>(tp.z), pos));
    let p = dot(i, select(WA, WB, q >= 2u));
    let lo = (q & 1u) == 1u;
    pk = pk + vec2<f32>(select(p, 0.0, lo), select(0.0, p, lo));
  }
  let hi24 = u32(pk.x);
  let lo24 = u32(pk.y);

  // Bytes 0..7 as two little-endian u32s.
  let o = bi * 2u;
  dst[o] = bb | (((bm << 4u) | bt) << 8u) | ((hi24 >> 16u) << 16u) | (((hi24 >> 8u) & 255u) << 24u);
  dst[o + 1u] = (hi24 & 255u) | ((lo24 >> 16u) << 8u) | (((lo24 >> 8u) & 255u) << 16u) | ((lo24 & 255u) << 24u);
}
`,eu=`// EAC R11 (unsigned) compute shader encoder — EXACT-VALUE f16 module
// (requires the shader-f16 feature; eac_r11.wgsl is the f32 fallback).
//
// Same algorithm as eac_r11.wgsl, with the per-texel vectors (targets,
// distances, magnitudes, thresholds, residuals) held in f16. Every one of
// those is an integer or half-integer f16 represents exactly — targets
// relative to the block minimum are ≤ 2047, magnitudes ≤ 1740, thresholds
// are floored to integers whenever a multiplier is in play, and
// half-integers only occur with multiplier 0, whose blocks span a few
// levels — so the output matches the f32 module byte for byte. The residual
// sums (squares up to 2^24) stay f32.
//
// Each invocation encodes one 4x4 block of the source's R channel into an
// 8-byte EAC R11 block (2 x u32 in the destination storage buffer). The
// mobile-side analogue of BC4: 4 bpp, one channel, 11-bit reconstruction.
//
// Block layout (big-endian bit order):
//   byte 0     : base codeword
//   byte 1     : multiplier (high nibble) | modifier table (low nibble)
//   bytes 2..7 : 16 × 3-bit modifier indices, pixel 0 in the TOP three
//                bits; pixels are COLUMN-major (pixel = x·4 + y)
// Decode, in 11-bit units: clamp(base·8 + 4 + modifier·M, 0, 2047) with
// M = multiplier·8, or 1 when the multiplier is 0; the sampler returns
// value/2047. Every table is symmetric about −½: its eight modifiers are
// −½ ± (p + ½) for the four positive entries p, so the palette is a centre
// C = base·8 + 4 − M/2 plus/minus four magnitudes (2p + 1)·M/2.
//
// Algorithm — everything in EXACT 11-bit integer (or half-integer)
// arithmetic, so the f16 module, the WebGL port and the CPU reference
// (eac_r11_ref.ts) agree byte for byte:
//   • TARGETS: each texel's 8-bit value v maps to T = round(v·2047/255)
//     (0 → 0 and 255 → 2047 exactly), held relative to the block minimum.
//   • CANDIDATES: the block's 8-bit span and its shape index a 164-entry
//     table of two (modifier table, multiplier rule) picks. The shape is the
//     mean distance of the texels from the mid-range, as a fraction of the
//     half-span, in four buckets: low for blocks that sit near their middle
//     (tables with tight inner steps win), high for two-level blocks (tables
//     with their steps at the ends win). The multiplier rule is
//     round(half-span / largest magnitude) — the table just covers the
//     block — or that plus one, or multiplier 0 (1/8-step precision, for
//     spans of a few levels). The table was fitted offline, per cell, on
//     roughness / AO / displacement / mask / normal-channel textures (best
//     pair on this encoder's own policy, every texture weighted alike).
//   • SCORE: each candidate is scored with the palette centre on the block's
//     mid-range: per texel, the magnitude whose threshold interval holds its
//     distance from the centre (thresholds are the midpoints of neighbouring
//     magnitudes; the outermost magnitude is clamped to the [0, 2047] range
//     on each side). The pass sums the squared residuals E and the SIGNED
//     residuals S.
//   • BASE: S / 16 is the mean residual, so stepping the base by
//     round(S / 128) zeroes it, and with the texels' magnitudes unchanged
//     that leaves an error of E − 16·step·S + 1024·step². The candidate with
//     the lower predicted error wins, at its stepped base — the phase of the
//     palette against the data is fitted without scoring any other base.
//   • INDICES: against the final palette, with every magnitude clamped to
//     [0, 2047] on the texel's side (so texels at 0 or 255 are matched
//     exactly by an over-reaching palette: masks keep true black and white),
//     a texel's index is the number of thresholds below its distance. The
//     3-bit indices are packed as float fields Σ i·8^k (exact below 2^24),
//     one 24-bit word per pair of columns.
// Two scores + one index pass per block, each four vec4 steps. Measured
// over 17 textures (mean PSNR): a third pick is +0.3 dB for +24% GPU time;
// one pick is −0.8 dB; scoring on half the texels −0.3 dB.

enable f16;
alias h = f16;
alias h4 = vec4<f16>;

struct Params {
  blocks_x: u32,
  blocks_y: u32,
  width:    u32,
  height:   u32,
  y0:       u32, // first block row of this dispatch (row-band encodes)
};

@group(0) @binding(0) var src_tex: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var smp: sampler;

// 2p + 1 for the four positive modifiers p of each table.
const QV = array<vec4<f32>, 16>(
  vec4<f32>(5.0, 11.0, 17.0, 29.0), vec4<f32>(5.0, 13.0, 19.0, 25.0),
  vec4<f32>(3.0, 9.0, 15.0, 25.0),  vec4<f32>(3.0, 7.0, 11.0, 25.0),
  vec4<f32>(5.0, 11.0, 15.0, 23.0), vec4<f32>(5.0, 13.0, 17.0, 21.0),
  vec4<f32>(7.0, 13.0, 15.0, 21.0), vec4<f32>(5.0, 9.0, 15.0, 21.0),
  vec4<f32>(3.0, 11.0, 15.0, 19.0), vec4<f32>(3.0, 9.0, 15.0, 19.0),
  vec4<f32>(3.0, 7.0, 15.0, 19.0),  vec4<f32>(3.0, 9.0, 13.0, 19.0),
  vec4<f32>(5.0, 7.0, 13.0, 19.0),  vec4<f32>(1.0, 3.0, 5.0, 19.0),
  vec4<f32>(7.0, 11.0, 15.0, 17.0), vec4<f32>(5.0, 9.0, 13.0, 17.0));
// Per table, with q0..q3 the row above: the two inner thresholds
// (q0 + q1) / 2 and (q1 + q2) / 2, then 4·q3 + ½ and 1 / (8·q3) for the
// covering-multiplier rule.
const QT = array<vec4<f32>, 16>(
  vec4<f32>(8.0, 14.0, 116.5, 1.0 / 232.0), vec4<f32>(9.0, 16.0, 100.5, 1.0 / 200.0),
  vec4<f32>(6.0, 12.0, 100.5, 1.0 / 200.0), vec4<f32>(5.0, 9.0, 100.5, 1.0 / 200.0),
  vec4<f32>(8.0, 13.0, 92.5, 1.0 / 184.0), vec4<f32>(9.0, 15.0, 84.5, 1.0 / 168.0),
  vec4<f32>(10.0, 14.0, 84.5, 1.0 / 168.0), vec4<f32>(7.0, 12.0, 84.5, 1.0 / 168.0),
  vec4<f32>(7.0, 13.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 12.0, 76.5, 1.0 / 152.0),
  vec4<f32>(5.0, 11.0, 76.5, 1.0 / 152.0), vec4<f32>(6.0, 11.0, 76.5, 1.0 / 152.0),
  vec4<f32>(6.0, 10.0, 76.5, 1.0 / 152.0), vec4<f32>(2.0, 4.0, 76.5, 1.0 / 152.0),
  vec4<f32>(9.0, 13.0, 68.5, 1.0 / 136.0), vec4<f32>(7.0, 11.0, 68.5, 1.0 / 136.0));

// (Span, shape) → two candidates, 6 bits each (low first): table in bits
// 0..3, rule in bits 4..5 (0 = covering multiplier, 1 = that + 1,
// 2 = multiplier 0). Index = span bucket · 4 + shape bucket; span bucket =
// the 8-bit span below 32, then 8 sub-buckets per octave of span, 40 for
// full-range blocks (span 255: both black and white).
const LUT = array<u32, 164>(
  0xb63u, 0xb63u, 0xb63u, 0xb63u, 0xae8u, 0xae8u, 0xae8u, 0xae8u, 0xae4u, 0xae4u,
  0x92bu, 0x969u, 0x360u, 0x360u, 0x84du, 0x360u, 0x80du, 0x360u, 0x360u, 0x360u,
  0x80du, 0x80du, 0x360u, 0x340u, 0x342u, 0x342u, 0x74du, 0x74du, 0x74du, 0x74du,
  0x0cdu, 0x303u, 0x35du, 0x35du, 0x0ddu, 0x74cu, 0x0ddu, 0x0ddu, 0x2ddu, 0x09du,
  0x743u, 0x743u, 0x743u, 0x743u, 0x0ddu, 0x0ddu, 0x0ddu, 0x743u, 0x743u, 0x743u,
  0x743u, 0x0cfu, 0x2c3u, 0x2c3u, 0x0cbu, 0x2cfu, 0x2cau, 0x2cau, 0x2cfu, 0x3ceu,
  0x24au, 0x24au, 0x3c9u, 0x3c6u, 0x34bu, 0x289u, 0x3c9u, 0x3ceu, 0x348u, 0x2cau,
  0x24fu, 0x38fu, 0x34bu, 0x2cau, 0x24fu, 0x388u, 0x344u, 0x28bu, 0x24bu, 0x308u,
  0x34au, 0x2cdu, 0x2cau, 0x202u, 0x340u, 0x28bu, 0x2c7u, 0x1c5u, 0x2c7u, 0x2c7u,
  0x2c7u, 0x141u, 0x1c2u, 0x1c2u, 0x147u, 0x144u, 0x084u, 0x084u, 0x081u, 0x044u,
  0x0c2u, 0x0c2u, 0x081u, 0x7c1u, 0x0c2u, 0x0c2u, 0x042u, 0x081u, 0x0c2u, 0x0c2u,
  0x042u, 0x05bu, 0x080u, 0x080u, 0x081u, 0x04fu, 0x002u, 0x002u, 0x040u, 0x38fu,
  0x080u, 0x080u, 0x040u, 0x00eu, 0x002u, 0x002u, 0x200u, 0x00eu, 0x080u, 0x080u,
  0x3c9u, 0x385u, 0x2c2u, 0x2c2u, 0x089u, 0x20eu, 0x08bu, 0x08bu, 0x1c9u, 0x14eu,
  0x084u, 0x084u, 0x207u, 0x10eu, 0x042u, 0x042u, 0x081u, 0x28eu, 0x042u, 0x042u,
  0x042u, 0x14eu, 0x08bu, 0x08bu, 0x2c9u, 0x389u, 0x009u, 0x009u, 0x009u, 0x14eu,
  0x655u, 0x655u, 0x655u, 0x655u);

// Edge blocks: one quad's R from four clamped texel loads, in gather order
// (x=(0,1) y=(1,1) z=(1,0) w=(0,0)).
fn load_quad(qo: vec2<i32>, mx: vec2<i32>) -> vec4<f32> {
  return vec4<f32>(
    textureLoad(src_tex, min(qo + vec2<i32>(0, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 1), mx), 0).r,
    textureLoad(src_tex, min(qo + vec2<i32>(1, 0), mx), 0).r,
    textureLoad(src_tex, min(qo, mx), 0).r);
}

// Index weights 8^k for the big-endian, column-major index field. Quads 0
// and 1 hold rows 0..1 of their two columns, quads 2 and 3 rows 2..3
// (gather order x,y,z,w = (0,1),(1,1),(1,0),(0,0)).
const WA = vec4<f32>(262144.0, 64.0, 512.0, 2097152.0);
const WB = vec4<f32>(4096.0, 1.0, 8.0, 32768.0);

@compute @workgroup_size(8, 8, 1)
fn encode(@builtin(global_invocation_id) gid_raw: vec3<u32>) {
  // Row-band encodes dispatch a slice of the block grid starting at row y0.
  let gid = vec3<u32>(gid_raw.x, gid_raw.y + params.y0, gid_raw.z);
  if (gid.x >= params.blocks_x || gid.y >= params.blocks_y) {
    return;
  }
  let bi = gid.y * params.blocks_x + gid.x;
  let org = vec2<i32>(i32(gid.x) * 4, i32(gid.y) * 4);

  // Load 4×4 R as quad-major vec4s in gather order, straight to 11-bit
  // targets: round(v·2047/255) = floor(unorm·2047 + ½) (the nearest a
  // product gets to a rounding boundary is 0.002, far above f32 error).
  var u: array<vec4<f32>, 4>;
  if (u32(org.x) + 4u <= params.width && u32(org.y) + 4u <= params.height) {
    let cc = (vec2<f32>(org) + 1.0) / vec2<f32>(textureDimensions(src_tex));
    u[0] = floor(textureGather(0, src_tex, smp, cc) * 2047.0 + 0.5);
    u[1] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 0)) * 2047.0 + 0.5);
    u[2] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(0, 2)) * 2047.0 + 0.5);
    u[3] = floor(textureGather(0, src_tex, smp, cc, vec2<i32>(2, 2)) * 2047.0 + 0.5);
  } else {
    let mx = vec2<i32>(i32(params.width) - 1, i32(params.height) - 1);
    u[0] = floor(load_quad(org + vec2<i32>(0, 0), mx) * 2047.0 + 0.5);
    u[1] = floor(load_quad(org + vec2<i32>(2, 0), mx) * 2047.0 + 0.5);
    u[2] = floor(load_quad(org + vec2<i32>(0, 2), mx) * 2047.0 + 0.5);
    u[3] = floor(load_quad(org + vec2<i32>(2, 2), mx) * 2047.0 + 0.5);
  }
  let mn = min(min(u[0], u[1]), min(u[2], u[3]));
  let mxv = max(max(u[0], u[1]), max(u[2], u[3]));
  let tmin = min(min(mn.x, mn.y), min(mn.z, mn.w));
  let tmax = max(max(mxv.x, mxv.y), max(mxv.z, mxv.w));
  // Targets relative to the block minimum, as exact f16 integers.
  var t: array<h4, 4>;
  t[0] = h4(u[0] - tmin);
  t[1] = h4(u[1] - tmin);
  t[2] = h4(u[2] - tmin);
  t[3] = h4(u[3] - tmin);

  let h2f = tmax - tmin;        // twice the half-span
  let mid2f = tmin + tmax;      // twice the mid-range
  // 8-bit span (T is monotone in v, and v = round(T·255/2047)).
  let s8 = u32(floor(tmax * (255.0 / 2047.0) + 0.5) - floor(tmin * (255.0 / 2047.0) + 0.5));
  let sub = (s8 >> (2u + u32(s8 >= 64u) + u32(s8 >= 128u))) & 7u;
  // Shape bucket: floor(4 · Σ|2T − (min + max)| / (16 · span + 1)), as
  // three exact comparisons.
  let f4 = abs(u[0] + u[0] - mid2f) + abs(u[1] + u[1] - mid2f) + abs(u[2] + u[2] - mid2f) + abs(u[3] + u[3] - mid2f);
  let fx = 4.0 * (f4.x + f4.y + f4.z + f4.w);
  let fd = 16.0 * h2f + 1.0;
  let fb = u32(fx >= fd) + u32(fx >= 2.0 * fd) + u32(fx >= 3.0 * fd);
  let lut = LUT[select(select(32u + sub, s8, s8 < 32u), 40u, s8 == 255u) * 4u + fb];

  var best = 3.0e38;
  var bt = 0u; var bmf = 0.0; var bbf = 0.0;   // best table / multiplier / base
  for (var k: u32 = 0u; k < 2u; k = k + 1u) {
    let c = (lut >> (6u * k)) & 63u;
    let tab = c & 15u;
    let rule = c >> 4u;
    let qv = QV[tab];
    let qt = QT[tab];
    // Covering multiplier floor((h2 + 4·q3) / (8·q3)); the extra ½ keeps the
    // product off integer boundaries, so the floor is exact.
    var mulf = clamp(floor((h2f + qt.z) * qt.w), 1.0, 15.0);
    mulf = select(mulf, min(mulf + 1.0, 15.0), rule == 1u);
    let fine = rule == 2u;
    let half_m = select(4.0 * mulf, 0.5, fine);
    let basf = min(floor((mid2f + 2.0 * half_m) * 0.0625), 255.0);
    let cr = 8.0 * basf + 4.0 - half_m - tmin;   // centre, relative
    let mf = qv * half_m;
    // Outermost magnitude and its threshold, clamped per side (+, −). With a
    // multiplier the distances are integers, so a half-integer threshold is
    // floored: the same comparison, and exact in f16 at any magnitude.
    let m3f = min(vec2<f32>(mf.w), vec2<f32>(2047.0 - tmin - cr, cr + tmin));
    let t2r = (vec2<f32>(mf.z) + m3f) * 0.5;
    let t2f = select(floor(t2r), t2r, vec2<bool>(fine));
    let t01 = qt.xy * half_m;
    let mh = h4(mf);
    let m3h = vec2<f16>(m3f);
    let th = h4(vec4<f32>(t01, t2f));
    let m0 = h4(mh.x);
    let m1 = h4(mh.y);
    let m2 = h4(mh.z);
    let m3p = h4(m3h.x);
    let m3n = h4(m3h.y);
    let t0 = h4(th.x);
    let t1 = h4(th.y);
    let t2p = h4(th.z);
    let t2n = h4(th.w);
    let crh = h(cr);
    var ev = vec4<f32>(0.0);
    var sv = vec4<f32>(0.0);
    for (var q: u32 = 0u; q < 4u; q = q + 1u) {
      let d = t[q] - crh;
      let a = abs(d);
      let pos = d >= h4(0.0);
      var ms = select(m0, m1, a > t0);
      ms = select(ms, m2, a > t1);
      ms = select(ms, select(m3n, m3p, pos), a > select(t2n, t2p, pos));
      let rh = a - ms;
      let rf = vec4<f32>(select(-rh, rh, pos));
      ev = ev + rf * rf;
      sv = sv + rf;
    }
    let e = ev.x + ev.y + ev.z + ev.w;
    let s = sv.x + sv.y + sv.z + sv.w;
    // Base step that zeroes the mean residual, and the error it predicts.
    let nb = clamp(basf + floor((s + 64.0) * 0.0078125), 0.0, 255.0);
    let db = nb - basf;
    let ep = e - 16.0 * db * s + 1024.0 * db * db;
    if (ep < best) { best = ep; bt = tab; bmf = select(mulf, 0.0, fine); bbf = nb; }
  }
  let bm = u32(bmf);
  let bb = u32(bbf);

  // Index pass against the final (table, multiplier, base): the number of
  // thresholds below the texel's distance, with all four magnitudes clamped
  // to the [0, 2047] range on its side.
  let fine = bm == 0u;
  let half_m = select(4.0 * bmf, 0.5, fine);
  let cr = 8.0 * bbf + 4.0 - half_m - tmin;
  let mf = QV[bt] * half_m;
  let np = min(mf, vec4<f32>(2047.0 - tmin - cr));
  let nn = min(mf, vec4<f32>(cr + tmin));
  let tpr = (np.xyz + np.yzw) * 0.5;
  let tnr = (nn.xyz + nn.yzw) * 0.5;
  let tp = vec3<f16>(select(floor(tpr), tpr, vec3<bool>(fine)));
  let tn = vec3<f16>(select(floor(tnr), tnr, vec3<bool>(fine)));
  let crh = h(cr);
  var pk = vec2<f32>(0.0);   // (columns 0..1, columns 2..3) index words
  for (var q: u32 = 0u; q < 4u; q = q + 1u) {
    let d = t[q] - crh;
    let a = abs(d);
    let pos = d >= h4(0.0);
    let i = select(h4(0.0), h4(4.0), pos)
      + select(h4(0.0), h4(1.0), a > select(h4(tn.x), h4(tp.x), pos))
      + select(h4(0.0), h4(1.0), a > select(h4(tn.y), h4(tp.y), pos))
      + select(h4(0.0), h4(1.0), a > select(h4(tn.z), h4(tp.z), pos));
    let p = dot(vec4<f32>(i), select(WA, WB, q >= 2u));
    let lo = (q & 1u) == 1u;
    pk = pk + vec2<f32>(select(p, 0.0, lo), select(0.0, p, lo));
  }
  let hi24 = u32(pk.x);
  let lo24 = u32(pk.y);

  // Bytes 0..7 as two little-endian u32s.
  let o = bi * 2u;
  dst[o] = bb | (((bm << 4u) | bt) << 8u) | ((hi24 >> 16u) << 16u) | (((hi24 >> 8u) & 255u) << 24u);
  dst[o + 1u] = (hi24 & 255u) | ((lo24 >> 16u) << 8u) | (((lo24 >> 8u) & 255u) << 16u) | ((lo24 & 255u) << 24u);
}
`,tu=class extends Nl{static requiredFeature=xl.ETC2;static textureFormats=[$.EAC_R11];get label(){return`eac-r11`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return $l}wgslSourceFastF16(){return eu}gpuTextureFormat(){return`eac-r11unorm`}};function nu(e,t,n={}){let{colorSpace:r=`srgb`,preferredFormat:i,quality:a=`high`}=n,o=r===`srgb`&&t!==`singleChannel`,s=Cl(e),c={format:o?$.BC1_SRGB:$.BC1,encoderClass:Il,astcNormalRemap:!1},l={format:o?$.ETC2_RGB8_SRGB:$.ETC2_RGB8,encoderClass:Ql,astcNormalRemap:!1};if(i===`bc1`){if(t!==`color`)console.warn(`[gputex] preferredFormat 'bc1' ignored for hint '${t}' \u2014 BC1 is for opaque colour: it has no real alpha channel and is unsuitable for normal maps and single-channel data.`);else if(s.bc)return c}if(a===`low`&&t===`color`){if(s.bc)return c;if(s.etc2)return l}if(t===`singleChannel`){if(s.bc)return{format:$.BC4,encoderClass:zl,astcNormalRemap:!1};if(s.etc2)return{format:$.EAC_R11,encoderClass:tu,astcNormalRemap:!1}}return s.bc?t===`normal`?{format:$.BC5,encoderClass:Hl,astcNormalRemap:!1}:{format:o?$.BC7_SRGB:$.BC7,encoderClass:Gl,astcNormalRemap:!1}:s.astc?{format:o?$.ASTC_4x4_SRGB:$.ASTC_4x4,encoderClass:Yl,astcNormalRemap:t===`normal`}:s.etc2&&t===`color`?l:{format:null,encoderClass:null,astcNormalRemap:!1}}function ru(e,t){return 32-Math.clz32(Math.max(e,t))}var iu=`
@group(0) @binding(0) var src : texture_2d<f32>;
@group(0) @binding(1) var dst : texture_storage_2d<rgba8unorm, write>;

// 2x2 box filter, clamp-to-edge fold on odd source dimensions, integer
// round-to-nearest — bit-exact with mipgen.ts downsample2x.
@compute @workgroup_size(8, 8, 1)
fn downsample(@builtin(global_invocation_id) gid : vec3<u32>) {
  let dstSize = textureDimensions(dst);
  if (gid.x >= dstSize.x || gid.y >= dstSize.y) { return; }
  let srcMax = textureDimensions(src) - vec2<u32>(1u, 1u);
  let x0 = min(gid.x * 2u, srcMax.x);
  let x1 = min(gid.x * 2u + 1u, srcMax.x);
  let y0 = min(gid.y * 2u, srcMax.y);
  let y1 = min(gid.y * 2u + 1u, srcMax.y);
  // round() recovers the exact byte values (unorm->f32 conversion is only
  // correctly-rounded, so a*255 is n +/- ~1e-5 — floor() would misround
  // sums divisible by 4 without it).
  let s = round(textureLoad(src, vec2<u32>(x0, y0), 0) * 255.0) +
          round(textureLoad(src, vec2<u32>(x1, y0), 0) * 255.0) +
          round(textureLoad(src, vec2<u32>(x0, y1), 0) * 255.0) +
          round(textureLoad(src, vec2<u32>(x1, y1), 0) * 255.0);
  textureStore(dst, gid.xy, floor((s + 2.0) * 0.25) / 255.0);
}
`,au=new WeakMap;function ou(e){let t=au.get(e);return t||(t=e.createComputePipelineAsync({label:`gputex-mipgen-pipeline`,layout:`auto`,compute:{module:e.createShaderModule({label:`gputex-mipgen`,code:iu}),entryPoint:`downsample`}}),au.set(e,t),t.catch(()=>au.delete(e))),t}async function su(e,t,{flipY:n=!1}={}){let r=t.width,i=t.height;if(!r||!i)throw Error(`generateGpuMipChain: source has no dimensions`);let a=ru(r,i),o=e.createTexture({label:`gputex-mip-chain`,size:[r,i,1],format:`rgba8unorm`,mipLevelCount:a,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING});e.queue.copyExternalImageToTexture({source:t,flipY:n},{texture:o},[r,i,1]);let s=await ou(e),c=e.createCommandEncoder({label:`gputex-mipgen`}),l=c.beginComputePass();l.setPipeline(s);for(let t=0;t+1<a;t++){let n=e.createBindGroup({label:`gputex-mipgen-bg-${t}`,layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:o.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:o.createView({baseMipLevel:t+1,mipLevelCount:1})}]});l.setBindGroup(0,n);let a=Math.max(1,r>>t+1),c=Math.max(1,i>>t+1);l.dispatchWorkgroups(Math.ceil(a/8),Math.ceil(c/8),1)}return l.end(),e.queue.submit([c.finish()]),o}$.BC1,$.BC1_SRGB,$.BC4,$.BC5,$.BC7,$.BC7_SRGB,$.ASTC_4x4,$.ASTC_4x4_SRGB,$.ETC2_RGB8,$.ETC2_RGB8_SRGB,$.EAC_R11,$.BC1_SRGB,$.BC7_SRGB,$.ASTC_4x4_SRGB,$.ETC2_RGB8_SRGB;var cu=[`map`,`emissiveMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`alphaMap`],lu=256,uu=20,du=`
struct RepackParams {
  srcBase: u32,
  dstBase: u32,
  srcStride: u32,
  dstStride: u32,
  rows: u32,
};
@group(0) @binding(0) var<storage, read> src: array<vec2<u32>>;
@group(0) @binding(1) var<storage, read_write> dst: array<vec2<u32>>;
@group(0) @binding(2) var<uniform> p: RepackParams;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= p.srcStride || gid.y >= p.rows) { return; }
  dst[p.dstBase + gid.y * p.dstStride + gid.x] = src[p.srcBase + gid.y * p.srcStride + gid.x];
}
`,fu={COPY_SRC:4,COPY_DST:8,UNIFORM:64,STORAGE:128},pu={COPY_DST:2,TEXTURE_BINDING:4,RENDER_ATTACHMENT:16},mu=null,hu=new Map,gu=null,_u=null,vu=null;function yu(e){return e.backend.device??null}function bu(e,t){let n=hu.get(t);return n||(n=new t({device:e,ownsDevice:!1}),hu.set(t,n)),n}function xu(e){if(!gu){let t=e.createShaderModule({label:`gputex-repack256`,code:du});gu=e.createComputePipelineAsync({label:`gputex-repack256-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`main`}})}return gu}function Su(e){let t=yu(e);if(!t)return Promise.resolve();mu=t;let n=[xu(t)];for(let{hint:e,colorSpace:r}of[{hint:`color`,colorSpace:`srgb`},{hint:`colorWithAlpha`,colorSpace:`srgb`},{hint:`singleChannel`,colorSpace:`linear`}]){let i=nu(t,e,{colorSpace:r,quality:`high`});i.encoderClass&&n.push(bu(t,i.encoderClass).ready())}return Promise.allSettled(n).then(()=>void 0)}async function Cu(){let e=mu;mu=null,gu=null;try{e?.queue&&await e.queue.onSubmittedWorkDone()}catch{}for(let e of hu.values())e.destroy();hu.clear(),_u?.destroy(),_u=null,vu?.destroy(),vu=null}function wu(e,t){t.wrapS=e.wrapS,t.wrapT=e.wrapT,t.anisotropy=e.anisotropy,t.repeat.copy(e.repeat),t.offset.copy(e.offset),t.center.copy(e.center),t.rotation=e.rotation,t.matrixAutoUpdate=e.matrixAutoUpdate,t.name=e.name}function Tu(e,t,n,r){return t&&t.size>=n?t:(t?.destroy(),e.createBuffer({label:r,size:n,usage:fu.STORAGE|fu.COPY_SRC}))}async function Eu(e,t,n,r,i,a,o){let s=n.width,c=n.height,l;a?l=await su(e,n,{flipY:i}):(l=e.createTexture({label:`gputex-src-0`,size:[s,c,1],format:`rgba8unorm`,mipLevelCount:1,usage:pu.COPY_DST|pu.RENDER_ATTACHMENT|pu.TEXTURE_BINDING}),e.queue.copyExternalImageToTexture({source:n,flipY:i},{texture:l},[s,c,1]));let u=null,d=null,f=null;try{let{pipeline:n,usesSampler:i}=await t._pipelineFor(o),a=t._prepPipelineReady?await t._prepPipelineReady:null,p=[];for(let e=0;e<l.mipLevelCount;e++)p.push({width:Math.max(1,s>>e),height:Math.max(1,c>>e)});let{geoms:m,byteSpan:h,bands:g}=t._chainGeometry(p);_u=Tu(e,_u,h,`gputex-gpu-dst`);let _=_u;u=t._createChainParams(m,g),i&&(t._sampler??=e.createSampler({label:`${t.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`})),f=a?m.map(e=>t._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let v=a&&f?m.map((e,n)=>t._createPrepBindGroup(a,l.createView({baseMipLevel:n,mipLevelCount:1}),f[n],u,n*lu)):null,y=(r,a)=>{let o=m[r],s=[{binding:0,resource:f?f[r][0].createView():l.createView({baseMipLevel:r,mipLevelCount:1})},{binding:1,resource:{buffer:_,offset:o.dstOffset,size:o.byteLen}},{binding:2,resource:{buffer:u,offset:a*lu,size:uu}}];return f?s.push({binding:3,resource:f[r][1].createView()}):i&&s.push({binding:3,resource:t._sampler}),e.createBindGroup({label:`${t.label}-gpu-bg-${r}`,layout:n.getBindGroupLayout(0),entries:s})},b=m.map((e,t)=>y(t,t)),x=g.map((e,t)=>y(0,m.length+t)),S=0,C=m.map((e,n)=>{let r=e.blocksX*t.bytesPerBlock,i=!!(r&255),a=i?r+255&-256:r,o=i?S:e.dstOffset;return i&&(S+=a*e.blocksY),{level:n,width:e.paddedWidth,height:e.paddedHeight,blocksY:e.blocksY,rowBytes:r,alignedRowBytes:a,srcOffset:e.dstOffset,alignedOffset:o,needsRepack:i}}),w=C.filter(e=>e.needsRepack),T=null,E=[];if(w.length>0){T=await xu(e),vu=Tu(e,vu,S,`gputex-gpu-aligned`),d=e.createBuffer({label:`gputex-repack-params`,size:w.length*lu,usage:fu.UNIFORM|fu.COPY_DST});let t=new Uint32Array(w.length*lu/4);w.forEach((e,n)=>{t.set([e.srcOffset>>3,e.alignedOffset>>3,e.rowBytes>>3,e.alignedRowBytes>>3,e.blocksY],n*lu/4)}),e.queue.writeBuffer(d,0,t);let n=T.getBindGroupLayout(0);E=w.map((t,r)=>e.createBindGroup({label:`gputex-repack-bg-${r}`,layout:n,entries:[{binding:0,resource:{buffer:_}},{binding:1,resource:{buffer:vu}},{binding:2,resource:{buffer:d,offset:r*lu,size:uu}}]}))}let D=e.createTexture({label:`gputex-${r}-${s}x${c}`,size:[s,c,1],mipLevelCount:m.length,format:r,usage:pu.TEXTURE_BINDING|pu.COPY_DST}),[O,k]=t.workgroupSize,ee=m[0];for(let r=0;r<g.length;r++){let i=r===0,o=r===g.length-1,s=e.createCommandEncoder({label:`gputex-gpu-chain-${r}`});if(i&&a&&v){let e=s.beginComputePass();e.setPipeline(a);for(let n=0;n<m.length;n++){let r=m[n];e.setBindGroup(0,v[n]);let[i,a]=t.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/O),Math.ceil(a/k),1)}e.end()}let c=s.beginComputePass();if(c.setPipeline(n),c.setBindGroup(0,x[r]),c.dispatchWorkgroups(Math.ceil(ee.blocksX/O),Math.ceil(g[r].rows/k),1),o)for(let e=1;e<m.length;e++){let t=m[e];c.setBindGroup(0,b[e]),c.dispatchWorkgroups(Math.ceil(t.blocksX/O),Math.ceil(t.blocksY/k),1)}if(c.end(),o){if(T&&w.length>0){let e=s.beginComputePass();e.setPipeline(T);for(let t=0;t<w.length;t++){let n=w[t];e.setBindGroup(0,E[t]),e.dispatchWorkgroups(Math.ceil((n.rowBytes>>3)/8),Math.ceil(n.blocksY/8),1)}e.end()}for(let e of C)s.copyBufferToTexture({buffer:e.needsRepack?vu:_,offset:e.alignedOffset,bytesPerRow:e.alignedRowBytes,rowsPerImage:e.blocksY},{texture:D,mipLevel:e.level},[e.width,e.height,1])}e.queue.submit([s.finish()])}return{gpuTexture:D,bytes:m.reduce((e,t)=>e+t.byteLen,0)}}finally{if(l.destroy(),u?.destroy(),d?.destroy(),f)for(let e of f)for(let t of e)t.destroy()}}async function Du(e,t=[]){let n=mu;if(!n)return;let r=new Map,i=e=>{let t=r.get(e);return t||(t={texture:e,refs:[],appliers:[],needsAlpha:!1},r.set(e,t)),t};for(let t of e)t.traverse(e=>{if(!(e instanceof j))return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e instanceof l)for(let t of cu){let n=e[t];if(!(n instanceof we))continue;let r=i(n);r.refs.push({material:e,slot:t}),(t===`alphaMap`||t===`map`&&(e.transparent||e.alphaTest>0||e.alphaToCoverage||e.aoMap===n))&&(r.needsAlpha=!0)}});for(let e of t){let t=i(e.texture);t.explicitHint=e.hint,t.explicitColorSpace=e.colorSpace,t.appliers.push(e.apply)}let a=0;for(let e of r.values()){let t=e.texture,r=t.image;if(!r||typeof r.width!=`number`||typeof r.height!=`number`)continue;let{width:i,height:o}=r;if(i<16||o<16||i%4!=0||o%4!=0)continue;let s=e.explicitHint??(e.needsAlpha?`colorWithAlpha`:`color`),c=e.explicitColorSpace??(t.colorSpace===`srgb`?`srgb`:`linear`),l=nu(n,s,{colorSpace:c,quality:`high`});if(!l.format||!l.encoderClass)continue;let u=bu(n,l.encoderClass);if(!u.supportsSampling)continue;let d=c===`srgb`&&u.supportsSrgb,f=u.gpuTextureFormat({colorSpace:d?`srgb`:`linear`}),m=t.generateMipmaps!==!1,h,g;try{({gpuTexture:h,bytes:g}=await Eu(n,u,r,f,t.flipY,m,s===`color`))}catch(e){console.warn(`[compress] GPU-direct compression failed, keeping RGBA8:`,e);continue}let _=new S(h);_.image={width:i,height:o},_.colorSpace=c===`srgb`&&u.supportsSrgb?p:Te,_.minFilter=m?Ae:le,_.magFilter=le,_.generateMipmaps=!1,_.flipY=!1,wu(t,_),_.userData.gputexFormat=l.format,_.userData.compressedBytes=g;let v=_.dispose.bind(_);_.dispose=()=>{h.destroy(),v()};for(let{material:t,slot:n}of e.refs)t[n]=_;for(let t of e.appliers)t(_);t.dispose(),r.width=0,r.height=0,a+=i*o,a>=1048576&&(a=0,await Xr())}}function Ou(e,t,n=[]){let r=e.backend,i=new Set(n),a=new Set;for(let e of t)e.traverse(e=>{if(!(e instanceof j))return;e.geometry&&a.add(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){if(!e)continue;for(let t of Object.values(e))t&&t.isTexture&&i.add(t);let t=e.opts;if(t)for(let e of Object.values(t))e&&e.isTexture&&i.add(e)}});for(let e of a){!e.boundingSphere&&e.attributes.position&&e.computeBoundingSphere();for(let t of[...Object.values(e.attributes),e.index]){if(!t||!(`array`in t)||!t.array||t.array.byteLength===0||t.usage===35048)continue;let e=r.getBufferAttribute(t);r.get(e)?.buffer&&(t.array=new t.array.constructor(0))}}for(let e of i)if(r.get(e)?.texture){if(e instanceof _e&&Array.isArray(e.mipmaps))for(let t of e.mipmaps)t.data&&t.data.byteLength>0&&(t.data=new Uint8Array);else if(e instanceof O||e instanceof ue){let t=e.image?.data;if(t&&t.byteLength>0){let n=t.constructor;e.image.data=new n(0)}}}}var ku=72,Au=172,ju=26,Mu=200;function Nu(e,t){let n=document.getElementById(`stationFps`),r=0,i=0;document.addEventListener(`visibilitychange`,()=>{r=i=0,T=0});let a=document.getElementById(`perf`),o=document.getElementById(`perfFps`),s=document.getElementById(`perfMode`),c=document.getElementById(`perfFrame`),l=document.getElementById(`perfGpu`),u=document.getElementById(`perfCpu`),d=document.getElementById(`perfDraws`),f=document.getElementById(`perfHeapRow`),p=document.getElementById(`perfHeap`),m=document.getElementById(`perfRes`),h=document.getElementById(`perfRef60`),g=document.getElementById(`perfFill`),_=document.getElementById(`perfLine`),v=e.backend,y=!!v.trackTimestamp,b=performance.memory;b||(f.hidden=!0,p.hidden=!0);let x=t,S=!1,C=!0,w=0,T=0,E=0,D=0,O=0,k=0,ee=null,te=!1,ne=0,A=0,re=new Float32Array(ku),ie=0,ae=0;function oe(){document.body.classList.toggle(`perf`,x),a.setAttribute(`aria-hidden`,String(!x)),y&&(v.trackTimestamp=x),x||(D=0,O=0,k=0,T=0)}oe();function se(e){return e>=1e6?(e/1e6).toFixed(2)+`M`:e>=1e3?Math.round(e/1e3)+`K`:String(e)}function ce(e,t){let n=(ju-Math.min(24,16.67/e*23)).toFixed(1);if(h.setAttribute(`y1`,n),h.setAttribute(`y2`,n),ae<2)return;let r=Au/71,i=ku-ae,a=[];for(let t=0;t<ae;t++){let n=(ie-ae+t+ku)%ku,o=re[n],s=((i+t)*r).toFixed(1),c=(ju-Math.max(1,Math.min(24.5,o/e*23))).toFixed(1);a.push(`${s},${c}`)}let o=a.join(` `),s=(i*r).toFixed(1),c=Au.toFixed(1);_.setAttribute(`points`,o),g.setAttribute(`points`,`${s},${ju} ${o} ${c},${ju}`);let l=t>25?`#f57c5e`:t>17.5?`#ffce91`:`#85dba0`,u=t>25?`#f57c5e28`:t>17.5?`#ffce9128`:`#85dba028`;_.setAttribute(`stroke`,l),g.setAttribute(`fill`,u)}function le(t){let n=D>0?O/D:0,r=D>0?k/D:0,i=n>0?1e3/n:0;o.textContent=i>0?`${Math.round(i)} FPS`:`-- FPS`;let a=S&&gs.value?hs.value?` · SSR`:` · Planar`:``;s.textContent=`WebGPU · TRAA${a}`,c.textContent=n>0?`${n.toFixed(1)} ms`:`—`,l.textContent=ee===null?`—`:`${ee.toFixed(2)} ms`,u.textContent=`${r.toFixed(2)} ms`,d.textContent=`${ne} / ${se(A)}`,b&&(p.textContent=`${(b.usedJSHeapSize/1048576).toFixed(0)} MiB`);let f=e.domElement.width,h=e.domElement.height;m.textContent=`${f}×${h}`;let g=33.4;for(let e=0;e<ae;e++){let t=re[(ie-ae+e+ku)%ku];t>g&&(g=t)}ce(Math.min(66.7,g*1.15),n),D=0,O=0,k=0,E=t}return{setVisible(e){x=e,oe()},toggle(){return x=!x,oe(),x},setFuture(e){S=e},begin(t){if(x){if(T>0){let e=t-T;e>0&&(O+=e,D++,re[ie]=e,ie=(ie+1)%ku,ae<ku&&ae++)}T=t,w=performance.now(),C=e.info.autoReset,e.info.autoReset=!1,e.info.reset()}},end(t){if(r?i++:r=t,t-r>=700){let e=i*1e3/(t-r);n.textContent=(e<10?e.toFixed(1):Math.round(e))+` FPS`,r=t,i=0}x&&(k+=performance.now()-w,ne=e.info.render.drawCalls,A=e.info.render.triangles,e.info.autoReset=C,y&&!te&&(te=!0,e.resolveTimestampsAsync(`render`).then(e=>{typeof e==`number`&&Number.isFinite(e)&&e>=0&&(ee=ee===null?e:ee*.8+e*.2)}).catch(()=>{}).finally(()=>{te=!1})),t-E>=Mu&&le(t))}}}function Pu(){let e=Qt(N(.46).sub(xt.z),0,1),t=N(pt),n=ac.mul(N(7.4).add(Je(t.mul(.732)).mul(3.7))).add(t.mul(1.798)),r=N(.014).add(e.mul(e).mul(.158)).mul(Xt(n.sub(e.mul(4.6))));return xt.add(P(r,0,0))}function Fu(){let e=[],t=[],n=[];for(let[r,i]of[[.5,.014],[.44,.071],[.28,.093],[.052,.088],[-.16,.053],[-.314,.022]])for(let a=0;a<10;a++){let o=a*Math.PI*.2,s=.76-.37*Math.sin(o),c=e.length/3,l=a===9?c-9:c+1;e.push(i*Math.cos(o),1.13*i*Math.sin(o),r),n.push(s,s,s),c>=10&&t.push(c,c-10,l,l,c-10,l-10)}function r(r){let i=e.length/3;for(let t of r)e.push(...t),n.push(.51,.54,.58);t.push(i,i+1,i+2,i,i+2,i+3)}for(let e of[-1,1])r([[0,0,-.29],[.09*e,.025*e,-.54],[.035*e,0,-.48],[0,0,-.444]]),r([[.07*e,0,.245],[.169*e,-.024,.059],[.134*e,-.031,.04],[.05*e,0,.106]]);r([[0,.058,.17],[0,.157,.021],[0,.077,-.119],[0,.041,-.161]]);let i=new ke;return i.setIndex(t),i.setAttribute(`position`,new g(e,3)),i.setAttribute(`color`,new g(n,3)),i.computeVertexNormals(),i}function Iu(e){let t=wn(903761),n=[[5.95,4.9,3.15,17],[6.16,-6.65,3.34,13],[-5.9,3.18,3.23,22],[-6.08,15,5,15],[6.19,23,4.33,9],[5.96,-32,5.2,16],[-5.96,34,3.69,16]].flatMap(([e,n,r,i],a)=>Array.from({length:i},(i,o)=>({x:e,z:n,rate:(a%2?-1:1)*(.137+.017*a),phi:a*2+o*.037+t()*.56,rx:.47+t()*.775,rz:r*(.72+t()*.49),depth:.136+.316*t(),size:o===0?.398:.129+.16*t(),tint:o===0?0xee7226:t()<.18?5473402:1322542}))),r=new l({side:2,vertexColors:!0,roughness:.35});r.userData={organic:!0,swim:!0};let a=new re(Fu(),r,n.length);a.userData.underwater=!0,a.instanceMatrix.setUsage(i),a.receiveShadow=!0,a.frustumCulled=!1,n.forEach((e,t)=>a.setColorAt(t,new fe(e.tint))),e.add(a);let o=new Ce;return e=>{n.forEach(({x:t,z:n,rx:r,rz:i,rate:s,phi:c,size:l,depth:u},d)=>{let f=s*e+c+.093*Math.sin(e*.81+c),p=Math.sign(s);o.position.set(t+r*Math.sin(f),ds-u+.047*Math.cos(.92*e+d),n+i*Math.cos(f)),o.rotation.y=Math.atan2(p*r*Math.cos(f),-p*i*Math.sin(f))+.048*Math.sin(7*e+d),o.scale.setScalar(l),o.updateMatrix(),a.setMatrixAt(d,o.matrix)}),a.instanceMatrix.needsUpdate=!0}}function Lu(){let e=an().y.mul(an().y),t=xt.z.mul(2.1).add(ac.mul(1.66)).add(xt.x.mul(.71));return xt.add(P(e.mul(.032).mul(Xt(t)),0,e.mul(.046).mul(jt(t.mul(.75)))))}async function Ru(e){let t=wn(401238),n=(e,n)=>e+t()*(n-e),{sin:r,cos:i,PI:a}=Math,o=[],s=[],c=[],u=[],d=[7442212,0xb7c951,7311905,0x99b630,4557620,0x98bc42].map(e=>new fe(e));function f(e,l,f){let p=d[Math.floor(t()*d.length)],m=7+Math.floor(7*t()),h=r(l*1.72)+.52*i(e*2.1),g=n(.14,.58),_=n(.014,.046);for(let t=0;t<m;t++){let d=t*2.4+l,m=i(d),v=r(d),y=f*n(.65,1.17),b=_*n(.57,1.37),x=n(.006,.053),S=n(.22,.87),C=n(-2.74,2.74),w=n(.7,1.3),T=y>.27?6:4;for(let t=0;t<=T;t++){let n=t/T,f=x+S*y*n*(1-.48*n),_=d+C*n,E=e+m*f+.12*h*y*n*n,D=l+v*f-g*y*n*n,O=-1.391+y*n*(1-.68*S*n*n),k=b*(.4+.64*r(a*n))*(1-n**5),ee=o.length/3;for(let e of[-1,1]){o.push(E-r(_)*k*e,O,D+i(_)*k*e);let t=w*(.18+1.21*n)*(.91+.16*e);s.push(p.r*t,p.g*t,p.b*t),c.push(e,n)}t&&u.push(ee-2,ee,ee-1,ee-1,ee,ee+1)}}}for(let e of[-1,1]){e===1&&await Xr();for(let r=0;r<196;r++){let r=n(-57,57);if(e<0&&r<-2.5)continue;let i=t()<.49?n(6.96,7.89):n(4.44,5.06),a=n(.22,.71);for(let t=0;t<8;t++)f(e*(i+n(-.15,.15)),r+n(-.42,.42),a*n(.56,1))}for(let r=-86;r<87;r++){if(e<0&&r<-4||t()<.49)continue;let i=5.99+n(-.35,.35),a=r*.625,o=n(.13,.38);for(let t=0;t<4;t++)f(e*(i+n(-.105,.105)),a+n(-.087,.087),o*n(.58,1))}}await Xr();let p=new ke;p.setAttribute(`position`,new g(o,3)),p.setAttribute(`uv`,new g(c,2)),p.setAttribute(`color`,new g(s,3)),p.setIndex(u),p.computeVertexNormals();let m=new l({side:2,roughness:.8,vertexColors:!0});m.userData={organic:!0,finish:`riverGrass`};let h=new j(p,m);h.receiveShadow=!0,e.add(h)}function zu(e,t){switch(e){case`groundcover`:{let e=an(),n=Je(e.mul(2)),r=L(.005,.026,V(n.x.sub(.5))).oneMinus(),i=Ct(.5,e.x).mul(Ct(e.y,.5)),a=L(.04,.93,n.y),o=L(.66,.93,t.r),s=F(N(1.28),N(.32),a),c=N(.98).sub(a.mul(.34)).sub(V(n.x.sub(.5)).mul(.35)).add(r.mul(.64)).add(o.mul(.34));return F(c,s,i)}case`crown`:{let e=L(-.005,.04,t.g.sub(t.r)).oneMinus();return N(1.04).sub(L(.04,.45,t.g).mul(.51)).add(e.mul(4))}case`riverGrass`:return F(N(1.48),N(.49),an().y);case`pond`:return an().x;case`windfall`:return N(.86);default:return null}}function Bu(e,t){let n=Qt(e,0,1),r=F(n,Gt(n),.54),i=P(.82,.73,1.95).mul(t);return{opticalDepth:i,transmission:r.mul(zt(i.negate()))}}function Vu(e,t,n,r,i,a){let o=ze(e,n).negate(),s=R(0,o.add(.24).div(1.24)),c=ze(t,n).negate(),l=.52,u=N(1-l*l).mul(nn(R(.01,N(1.2704).sub(c.mul(2*l))),-1.5)),d=N(.42).mul(N(1).sub(V(o))),f=i.mul(zt(a.mul(d).negate()));return r.mul(1/Math.PI).mul(f).mul(s).mul(N(.63).add(u.mul(.33)))}async function Hu(e=!1){let t=await fetch(`./`+(e?`afterlight.bin`:`daylight.bin`)),n=new Uint16Array(await t.arrayBuffer());if(!t.ok||n.length!==_c.x*_c.y*_c.z*24)throw Error(`間接光マップを読み込めません`);let r=new ue(n,_c.x*6,_c.y,_c.z);return r.format=te,r.type=k,r.minFilter=r.magFilter=le,r.needsUpdate=!0,r}var Uu=class extends r{setup(e){let t=e.scene?.environment;if(!t)return null;let n=ot.negate().reflect(kt),r=F(n,kt,Ge(un)).normalize().transformDirection(wt),i=en(t,r,un).mul(We);return e.context.radiance.addAssign(i),null}},Wu=N(0),Gu=(e,t)=>ut(e,t);function Ku(e,t,n,r){let i=L(6.4,8,V(t.x)).add(L(51,56,V(t.z))).add(L(3.9,5,t.y)).add(L(.3,1.8,t.y.negate())).toVar(),a=n.y.mul(.5).add(.5),o=F(P(.125,.098,.082),P(.48,.57,.73),a),s=o.toVar(),c=r?F(P(.125,.098,.082),P(.48,.57,.73),a.oneMinus()):null,l=r?c.toVar():null;return sn(i.lessThan(1),()=>{let a=P(vc.x,vc.y,vc.z),u=P(_c.x,_c.y,_c.z),d=n.mul(n),f=Yt(n.x.greaterThanEqual(0),N(0),N(1)),p=Yt(n.y.greaterThanEqual(0),N(2),N(3)),m=Yt(n.z.greaterThanEqual(0),N(4),N(5)),h=t.add(n.mul(.185)).sub(a).div(yc),g=Qt(h,P(0),u.sub(1)).add(.5).div(u),_=t=>Dt(e,P(t.add(g.x).div(6),g.y,g.z)).level(Wu).rgb,v=_(f).mul(d.x).add(_(p).mul(d.y)).add(_(m).mul(d.z));if(s.assign(F(v,o,i)),r){let r=t.sub(n.mul(.185)).sub(a).div(yc),o=Qt(r,P(0),u.sub(1)).add(.5).div(u),s=t=>Dt(e,P(t.add(o.x).div(6),o.y,o.z)).level(Wu).rgb,h=s(N(1).sub(f)).mul(d.x).add(s(N(5).sub(p)).mul(d.y)).add(s(N(9).sub(m)).mul(d.z));l.assign(F(h,c,i))}}),{front:s.mul(Math.PI),back:r?l.mul(Math.PI):null}}var qu=gt(([e])=>{let t=V(e.x.add(5.99));return L(1.388,1.396,t).oneMinus().mul(Ct(-.005,e.y)).mul(Ct(e.y,2.291)).mul(Ct(e.z,xc.sub(.25)))}),Ju=gt(([e,t])=>{let n=N(1.426).sub(e.x.add(5.99)).div(t.x),r=e.y.add(n.mul(t.y)),i=e.z.add(n.mul(t.z)),a=Kt(xc.sub(i),20).sub(10),o=.012,s=(e,t,n)=>L(N(t).sub(o),N(t).add(o),e).mul(L(N(n).sub(o),N(n).add(o),e).oneMinus()),c=a.sub(nt(a.div(5).add(.5)).mul(5)),l=s(r,.82,1.84),u=R(s(c,-1.14,.35),s(c,.42,1.14)).mul(Ct(V(a),6.4)).mul(l),d=s(V(a),8.575,9.375).mul(l),f=V(V(V(a).sub(5)).sub(2.5)),p=Sc.mul(.64),m=s(f,p.add(.113),p.add(.537)).mul(Ct(f,.65)).mul(s(r,.88,1.8)),h=L(p.sub(o),p.add(o),f).oneMinus().mul(Ct(.02,Sc)).mul(s(r,.02,1.95)),g=R(R(u,d),m).mul(.86).max(h),_=L(-.24,-.2,r).oneMinus();return F(1,Yt(e.y.lessThan(-.005),_,g),R(qu(e),Ct(e.y,-.005).mul(Ct(V(e.x.add(5.99)),1.3))))}),Yu=gt(([e])=>{let t=Q.field.x,n=P(1).toVar();return sn(t.greaterThanEqual(0),()=>{let r=Qt(e.z.sub(Q.field.w).mul(.021),-.53,.61),i=L(.52,.596,t.sub(r)).mul(L(Vc+.28,Vc+.38,t.add(r.mul(.78))).oneMinus()),a=Q.field.z,o=Kt(nt(e.z.mul(.25)),3),s=Ct(1.5,o),c=Ct(3.14,e.y).mul(Ct(e.y,3.25)),l=F(P(1),P(.061,.118,.18),i);n.assign(l.mul(F(P(1),F(P(.045),P(1.1,2.77,3.21),s.mul(a)),i.mul(c))))}),n}),Xu=class extends n{opts;sampledMap;leafOpt=null;constructor(e,t=null){super(),this.opts=e,this.sampledMap=t}start(e){let{finish:t,sourceMap:n,reflection:r}=this.opts;if(r)this.leafOpt=null;else{let e=zu(t,this.sampledMap??(n?I(n,an()):null));this.leafOpt=e?Bu(rn.rgb,e):null}super.start(e)}direct(e,t){super.direct(e,t);let{reflectedLight:n,lightDirection:r,lightColor:i}=e;if(this.leafOpt&&n.directDiffuse.addAssign(Vu(kt,ot,r,i,this.leafOpt.transmission,this.leafOpt.opticalDepth)),this.opts.moving){let e=P(this.opts.sunVec.x,this.opts.sunVec.y,this.opts.sunVec.z),t=Ju(He,e);n.directDiffuse.mulAssign(t),n.directSpecular.mulAssign(t)}else if(!this.opts.weather){let e=P(this.opts.sunVec.x,this.opts.sunVec.y,this.opts.sunVec.z),t=P(-7.42,-.37,xc.sub(240)).sub(He).div(e),r=P(-4.56,2.72,xc).sub(He).div(e),i=Ft(t,r),a=R(t,r),o=R(0,R(i.x,R(i.y,i.z))),s=Ft(a.x,Ft(a.y,a.z)),c=L(0,.138,s.sub(o)).oneMinus();n.directDiffuse.mulAssign(c),n.directSpecular.mulAssign(c)}}indirectSpecular(e){let{field:t,weather:n,moving:r}=this.opts,{front:i,back:a}=Ku(t,He,Ht,!!this.leafOpt);if(r){let t=qu(He),n=L(-.1,1.7,He.y),r=P(1,.945,.85).mul(N(1.3).add(Ht.y.mul(.62))).mul(F(N(.5),N(1.02),n));e.context.iblIrradiance.assign(F(i,i.mul(.34).add(r),t)),e.context.radiance.mulAssign(F(N(1),N(.5),t))}else e.context.iblIrradiance.assign(n?i.mul(1.28):i);super.indirectSpecular(e),this.leafOpt&&a&&e.context.reflectedLight.indirectDiffuse.addAssign(a.mul(this.leafOpt.transmission).mul(.46/Math.PI))}finish(e){if(super.finish(e),this.opts.weather)return;let{reflectedLight:t,outgoingLight:n}=e.context,r=Q.field.x;sn(r.greaterThanEqual(0),()=>{let e=He,i=Qt(e.z.sub(Q.field.w).mul(.021),-.53,.61),a=L(.46,1,r.sub(i)).mul(L(Vc,Vc+.46,r.add(i.mul(.46))).oneMinus()),o=Q.field.z,s=zt(V(r.sub(Bc+.21).sub(i.mul(.75))).mul(-9)).add(zt(V(r.sub(Vc).sub(i.mul(.39))).mul(-7)).mul(.84)),c=t.directDiffuse.add(t.directSpecular),l=t.indirectDiffuse.add(t.indirectSpecular),u=l.mul(P(.036,.119,.211)).mul(N(.53).add(o.mul(.62))).toVar(),d=Xt(r.mul(3.04).add(e.z.mul(.23)));u.addAssign(c.mul(P(.26,.088,.028).mul(o).mul(N(1).add(d.mul(.071))).add(P(.012,.035,.058))));let f=P(Tt(e.x).mul(2.97),3.2,nt(e.z.sub(4).div(12)).mul(12).add(10)).sub(e),p=P(f.x,f.y,Tt(f.z).mul(R(0,V(f.z).sub(1.28)))),m=R(0,ze(At(p.add(1e-4)),Ht));u.addAssign(P(.057,.238,.385).mul(m).mul(rn.rgb).mul(o).div(N(1).add(ze(p,p).mul(.15))));let h=F(l.add(c),u,a);n.assign(h.add(s.mul(c.mul(P(1.4,.96,.72)).add(rn.rgb.mul(P(.63,.45,.26))))))})}},Zu=class e extends t{source;opts;cacheKey;refl=null;reflClipped=null;sampledMap=null;pavingSlope=null;agedRelief=null;constructor(e,t){if(super(),this.source=e,this.opts=t,this.cacheKey=[t.moving,!!t.weather,t.organic,!!e.userData.sway,!!e.userData.swim,t.aged,t.finish,t.packedRoughness,t.packedAO,t.hasEmissive,!!e.userData.atlasEmissive,!!e.userData.paintEmissive,!!t.clipFloor,!!t.reflection].join(`-`),this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.normalMap=e.normalMap,this.normalScale.copy(e.normalScale),this.roughnessMap=t.packedRoughness?null:e.roughnessMap,this.aoMap=t.packedAO?null:e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.userData.atlasEmissive?null:e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.transparent=e.transparent,this.opacity=e.opacity,this.depthWrite=e.depthWrite,this.depthTest=e.depthTest,this.side=e.side,this.vertexColors=e.vertexColors,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.userData={...e.userData},t.packedAO&&e.map&&(this.aoNode=F(N(1),rn.a,Gu(`aoMapIntensity`,`float`))),!t.weather&&t.hasEmissive&&!e.userData.atlasEmissive){let t=e.userData.paintEmissive?rn.rgb.mul(mt(`emissiveGain`,`float`)):ct;this.emissiveNode=t.mul(Yu(He))}if(t.weather){let n=e.userData.swim?Pu():t.finish===`riverGrass`?Lu():e.userData.sway?lc():null;n&&(this.positionNode=n,this.castShadowPositionNode=n)}if([`groundcover`,`crown`,`riverGrass`,`pond`,`windfall`].includes(t.finish)){let e=P(t.sunVec.x,t.sunVec.y,t.sunVec.z);this.receivedShadowPositionNode=He.add(e.mul(.019)).sub(Ht.mul(.008))}}getReflection(t){return t?this.reflClipped??=new e(this.source,{...this.opts,clipFloor:!0,reflection:!0}):this.refl??=new e(this.source,{...this.opts,clipFloor:!1,reflection:!0})}customProgramCacheKey(){return super.customProgramCacheKey()+`|`+this.cacheKey}setupObserver(e){let t=super.setupObserver(e);return t.hasNode=!1,t}setupEnvironment(e){return this.opts.reflection&&(this.opts.finish===`groundcover`||this.opts.finish===`crown`)?null:e.scene?.environment?new Uu:null}setupLightingModel(){return new Xu(this.opts,this.sampledMap)}setupDiffuseColor(e){this.opts.clipFloor&&sn(He.y.lessThan(ms),()=>{Et()}),this.sampledMap=null;let t=this.colorNode;this.opts.sourceMap&&(this.opts.packedAO||this.opts.packedRoughness||this.opts.finish===`groundcover`||this.opts.finish===`crown`||this.userData.atlasEmissive)&&(this.sampledMap=Gu(`map`,`texture`).toVar(),this.colorNode=Ue(Gu(`color`,`color`).mul(this.sampledMap.rgb),this.sampledMap.a),!this.opts.weather&&this.userData.atlasEmissive&&(this.emissiveNode=this.sampledMap.rgb.mul(mt(`emissiveGain`,`float`)).mul(Yu(He)))),super.setupDiffuseColor(e),this.colorNode=t}setupVariants(e){let{finish:t,floor:n,aged:r,moving:i,weather:a,organic:o,abrasions:s,aggregate:c,packedRoughness:l}=this.opts,u=t===`paint`||t===`coach`,d=(u?an().x:l&&this.sampledMap?Gu(`roughness`,`float`).mul(this.sampledMap.a):qe).toVar(),f=(u?an().y:rt).toVar();if(this.pavingSlope=null,this.agedRelief=null,n){let e=He.xz,n=e.div(t===`edge`?z(.32,.45):z(.295,.59)),r=nt(n),i=Je(n).sub(.5),a=N(.5).sub(V(i)),o=Ft(it(n),z(.28)),l=Je(Je(ze(r,z(.06711,.5306))).mul(52.982)),u=L(z(.003,.001).sub(o.mul(.5)),z(.009,.005).add(o.mul(.5)),a).oneMinus(),f=L(z(.002),z(.019,.012).add(o.mul(.45)),a).oneMinus().mul(L(z(.024),z(.097),o).oneMinus()),p=R(u.x,u.y),m=I(s,e.mul(.126)).r,h=I(c,e.mul(.525)).g,g=I(c,e.mul(.089)).g,_=L(0,.43,V(V(e.x).sub(3))).oneMinus(),v=N(.97).add(Qt(h.sub(.108).mul(1.12),-.13,.21)),y=Qt(m.mul(1.05).sub(.05),.28,1);rn.rgb.mulAssign(P(.96,.99,1).mul(N(.875).add(l.mul(.2))).mul(v).mul(y)),rn.rgb.mulAssign(F(.965,1.125,L(.06,.29,g))),rn.rgb.mulAssign(N(1).sub(_.mul(.22))),rn.rgb.mulAssign(N(1).sub(p.mul(.71))),d.assign(Qt(d.sub(.105).add(l.mul(.072)).add(p.mul(.35)).add(V(h.sub(.09)).mul(.34)).add(m.oneMinus().mul(.36)),.32,.94)),this.pavingSlope=P(Tt(i.x).mul(f.x),0,Tt(i.y).mul(f.y)).toVar()}else if(r){let e=V(Nt),t=i?He.z.sub(xc):He.z,n=Yt(e.x.greaterThan(.7),z(t,He.y),z(He.x,He.y)),r=Yt(e.y.greaterThan(.62),z(He.x,t),n).toVar(),a=I(c,r.mul(.78)).g,o=I(c,r.mul(z(.21,.094))).g,l=I(s,r.mul(.4)).r,u=L(.018,.51,V(He.y)).oneMinus(),p=Qt(N(.86).add(Ft(.31,a).mul(.84)).add(o.sub(.11).mul(.66)),.54,1.23),m=L(.21,.52,a.mul(1.2).add(o.mul(.3)));rn.rgb.mulAssign(p.mul(N(.74).add(l.mul(.26)))),rn.rgb.mulAssign(N(1).sub(u.mul(N(.14).add(o.mul(.46))))),rn.rgb.assign(F(rn.rgb,P(.106,.056,.027),m.mul(.4).mul(N(1).sub(f.mul(.6))))),d.assign(Qt(d.add(m.mul(.25)).add(l.oneMinus().mul(.22)),.08,.98))}if(t===`coach`){let e=He.z.sub(xc),t=Nt.y.abs().greaterThan(.7),n=Yt(t,z(e,He.x),z(e,He.y)),r=I(c,n.mul(z(.035,3.1))).g.sub(.12),i=I(c,n.mul(z(.06,.21))).g.sub(.12),a=L(.45,.7,f),o=qu(He).oneMinus(),s=L(.62,-.1,He.y).mul(.2).add(L(2.42,2.7,He.y).mul(.22)).mul(o);rn.rgb.mulAssign(N(1).add(r.mul(a).mul(.34)).add(i.mul(.16))),rn.rgb.assign(F(rn.rgb,P(.17,.145,.115),s.mul(N(.75).add(i)))),d.assign(Qt(d.add(r.mul(a).mul(.5)).add(i.mul(.22)).add(s.mul(.5)),.06,.96))}if(t===`glass`){let e=V(ze(kt,ot));rn.a.assign(F(N(.86),N(.24),L(0,.62,e)))}if(t===`pond`&&a){let e=I(a.erosion,He.xz.mul(4.47)).rb,t=L(.64,.88,e.x.add(e.y.mul(.09)));rn.rgb.mulAssign(P(N(.69).add(e.x.mul(.48)).add(e.y.mul(.12))).add(P(.37,-.45,-.26).mul(t))),d.assign(N(.37).add(e.x.mul(.26)))}a&&!o&&(this.agedRelief=sc(He,rn.rgb,d,f,a,c,n,t===`enamel`).toVar()),this.roughnessNode=d,this.metalnessNode=f,super.setupVariants(e)}setupNormal(){let e=super.setupNormal();if(this.pavingSlope){let t=Mt(qt);e=At(e.add(t.mul(this.pavingSlope).mul(.184)))}return this.agedRelief&&!this.opts.reflection&&(e=cc(e,this.agedRelief)),e}};function Qu(e,t,n=!1,r){let i=Mn(),a=Dn(`asphalt_02`),o=r?hc:pc,s=new Map;e.traverse(e=>{if(!(e instanceof j)||!(e.material instanceof l))return;let c=e.material,u=s.get(c);if(!u){let e=c.userData.finish||``,l=e===`floor`||e===`edge`,d=!!c.userData.organic||!!c.alphaTest&&c.side===2,f=!!(c.emissiveIntensity&&c.emissive.getHex()),p=!r&&!c.map&&!c.transparent&&!f&&e!==`coach`,m=!!c.map&&c.roughnessMap===c.map,h=!!c.map&&c.aoMap===c.map;u=new Zu(c,{field:t,abrasions:i,aggregate:a,sunVec:o,moving:n,weather:r,finish:e,organic:d,aged:p,floor:l,packedRoughness:m,packedAO:h,baseRoughness:c.roughness,baseAOIntensity:c.aoMapIntensity,sourceMap:c.map,hasEmissive:f}),s.set(c,u)}e.material=u})}function $u(e,t,n,r,i,a,o){return gt(()=>{let s=I(n,t(e)),c=I(r,t(e)),l=e.sub(.5).mul(z(1.78,1)),u=R(0,Ft(s.a,c.a)),d=zt(u.mul(-.117)).oneMinus(),f=vt(l),p=I(i,l.mul(.59).add(z(o.mul(.04),o.mul(.012)))).r,m=I(i,l.mul(2.8).sub(z(o.mul(.02),o.mul(.1)))).r,h=F(N(-.28),N(1.31),a),g=d.oneMinus().mul(.72).add(f.mul(.18)).add(p.sub(.5).mul(.22)).add(m.sub(.5).mul(.085)).add(.045),_=h.sub(g),v=L(-.145,.145,_),y=zt(V(_).mul(-16)),b=zt(V(_).mul(-66)),x=z(.5).sub(e).mul(y.mul(.041).add(b.mul(.018))).mul(p.add(.8)),S=I(n,t(e.add(x))).rgb,C=I(r,t(e.sub(x))).rgb,w=F(S,C,v).toVar();w.r.assign(F(w.r,s.r,y.mul(.43).mul(v.oneMinus()))),w.b.assign(F(w.b,c.b,y.mul(.43).mul(v))),w.addAssign(P(1,.68,.27).mul(y.mul(.41).add(b.mul(.51))).mul(N(.22).add(m.mul(.8)))),w.addAssign(P(.055,.081,.093).mul(Xt(a.mul(Math.PI))).mul(p.add(.65)));let T=dt(R(w,P(0)));return Ue(T,1)})()}function ed(e){let t=[],n=[],r=(e,t,n,r,i)=>new be(new M(e,i,t),new M(n,i,r));for(let e=-177;e<177;e+=3){let n=e>=54||e<-54?0:4.25;t.push(r(-8.35,e,-n,e+3,ds),r(n,e,8.35,e+3,ds))}t.push(r(-.96,-19.5,.96,-12,ds));let{width:i,height:a,data:s}=e.image;if(!s)throw Error(`水たまりのマスクを読み込めません`);for(let e=0;e<a;e+=48)for(let t=0;t<i;t+=i/2){let o=i,c=-1;for(let n=e;n<Math.min(a,e+48);n++)for(let e=t;e<t+i/2;e++)s[n*i+e]<123||(e<o&&(o=e),e>c&&(c=e));o<=c&&n.push(r((o-1)/i*8.5-4.25,(e-1)/a*108-54,(c+2)/i*8.5-4.25,(e+49)/a*108-54,fs))}let c=new o,l=new ye,u=new M,d=he.smoothstep;return(e,r,i,a)=>{let o=i===ds;e.updateMatrixWorld(),l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),c.setFromProjectionMatrix(l,me,e.reversedDepth);let s=l.elements,f=e.projectionMatrix.elements[0],p=e.projectionMatrix.elements[5],m=1/Math.hypot(1,1/f,1/p),h=1,g=-1,_=-1,v=1;for(let r of o?t:n){if(!c.intersectsBox(r))continue;let t=r.distanceToPoint(e.position),n=(o?1:.33)*.093*Math.SQRT1_2+.03312;if(!o)for(let e of As)a-e.z>=1.68||(u.set(e.x,i,e.y),n+=.1872*Math.exp(-6*Math.max(0,r.distanceToPoint(u)-1.52)));let l=2*n*(1-.83*d(t,6,25)),y=l/Math.max(m-l,.001),b=y*Math.hypot(f,1),x=y*Math.hypot(p,1);for(let e=0;e<4;e++){let t=e&1?r.min.x:r.max.x,n=e&2?r.min.z:r.max.z,a=s[3]*t+s[7]*i+s[11]*n+s[15];if(a<=0){h=v=-1,g=_=1;break}let o=(s[0]*t+s[4]*i+s[8]*n+s[12])/a,c=(s[1]*t+s[5]*i+s[9]*n+s[13])/a;h=Math.min(h,o-b),g=Math.max(g,o+b),v=Math.min(v,c-x),_=Math.max(_,c+x)}if(h<=-1&&g>=1&&_>=1&&v<=-1)break}if(g<=h||_<=v)return!1;let y=Math.max(0,Math.floor((h+1)*r.width*.5)-2),b=Math.max(0,Math.floor((1-_)*r.height*.5)-2),x=Math.min(r.width,Math.ceil((g+1)*r.width*.5)+2),S=Math.min(r.height,Math.ceil((1-v)*r.height*.5)+2);return r.scissor.set(y,b,x-y,S-b),r.scissorTest=!0,!0}}function td(e,t){let n,r,i=new x,a=new d(1,1,{format:te,type:k}),o=a.clone();return{track:a,puddle:o,trackMirror:I(a.texture),puddleMirror:I(o.texture),draw(t,s,c,l){if(hs.value||!gs.value)return;let u=n??=ed(e);if(!r||r.scene!==s){let e=[],t=[];s.traverse(n=>{if(n.userData.underwater)t.push(n);else if(n instanceof j&&n.material instanceof Zu){let t=n.geometry.boundingBox,r=n.material.userData.organic?.07:0,i=n instanceof re||!t?-1/0:t.min.y-r,a=n.material.getReflection(!1),o=i<.008?n.material.getReflection(!0):null;e.push({mesh:n,base:n.material,refl:a,clipped:o,minY:i})}}),r={scene:s,items:e,underwater:t}}let d=[];for(let e of r.underwater)e.visible&&(e.visible=!1,d.push(e));i.copy(c,!1),i.coordinateSystem=c.coordinateSystem,i._reversedDepth=c._reversedDepth;let f=c.quaternion;i.quaternion.set(-f.x,f.y,-f.z,f.w);function p(e,n){if(i.position.y=2*e-c.position.y,u(i,n,e,l)){ms.value=e;for(let t of r.items)t.mesh.material=t.clipped&&t.minY<e?t.clipped:t.refl;t.setRenderTarget(n),t.render(s,i)}}try{p(ds,a),p(fs,o)}finally{ms.value=-1e3;for(let e of r.items)e.mesh.material=e.base;for(let e of d)e.visible=!0}}}}function nd(e){let{st:t,point:n,readLinearZ:r,contact:i,rtUV:a,cameraWorld:o,projScale:s,sunDir:c,shadowTex:l,worldToSun:u,time:d,erosion:f,bank:p,waves:m,steps:h,trackMirror:g,puddleMirror:_,stationProbe:v,dry:y}=e,b=N(0),{waterSlope:x,caustic:S}=rc(m,h,d),C=P(ps.x,ps.y,ps.z),w=Mt(o),T=$t(w),E=z(.5).div(s),D=e=>e.xy.mul(E).div(R(e.z.negate(),.001)).add(.5),O=e=>e.xy.mul(E).div(e.z.negate()).add(.5),k=e=>{let t=u.mul(Ue(e,1)).xyz;return l.sample(z(t.x,t.y.oneMinus())).compare(t.z)},ee=gt(([e,t])=>{let n=P(0).toVar(),i=N(0).toVar();sn(t.y.greaterThan(0),()=>{let o=P(T.mul(t)),s=N(0).toVar(),c=Ut(!0).toVar();st(40,({i:t})=>{let l=N(t).add(1),u=N(.018).add(l.mul(N(.042).add(l.mul(N(.011).add(l.mul(62e-5)))))),d=e.add(o.mul(u));sn(d.z.greaterThanEqual(-.05),()=>{Wt()});let f=O(d).toVar();sn(f.x.lessThan(0).or(f.y.lessThan(0)).or(f.x.greaterThan(1)).or(f.y.greaterThan(1)),()=>{Wt()});let p=r(f).negate().sub(d.z).toVar();sn(c.and(p.greaterThanEqual(0)),()=>{let t=s.toVar(),c=u.toVar();st(5,()=>{let n=t.add(c).mul(.5),i=e.add(o.mul(n)),a=O(i),s=r(a).negate().sub(i.z);sn(s.greaterThanEqual(0),()=>{c.assign(n),f.assign(a),p.assign(s)}).Else(()=>{t.assign(n)})});let l=N(.04).sub(e.z.add(o.z.mul(c)).mul(.012));sn(p.lessThan(l),()=>{let e=Ft(f,f.oneMinus()),t=L(.003,.054,Ft(e.x,e.y)).mul(L(l.mul(.24),l,p).oneMinus());n.assign(y.sample(a(f)).level(b).rgb),i.assign(t),Wt()})}),c.assign(p.lessThan(0)),s.assign(u)})});let o=n.toVar();return sn(i.lessThan(1),()=>{let e=tn(v,t,N(.95)).rgb;o.assign(F(e,n,i))}),o});return gt(()=>{let e=n(t).toVar(),r=P(w.mul(e)).toVar(),s=o.mul(Ue(0,0,0,1)).xyz,l=s.add(r),u=l.y.lessThan(ds),d=Yt(u,N(ds),N(fs)),m=d.sub(s.y).div(Ft(r.y,-1e-4)),h=s.add(r.mul(m)),v=h.xz,E=V(v),O=ks(p,v),te=E.x.lessThan(.96).and(h.z.lessThan(-12)).and(h.z.greaterThan(-19.5)),ne=E.x.lessThan(8.35).and(E.y.lessThan(177)).and(E.x.greaterThan(4.25).or(E.y.greaterThan(54)).or(te)),A=l.y.lessThan(d).and(l.y.greaterThan(-.014)).and(E.x.lessThan(4.25)).and(E.y.lessThan(54)),re=Yt(u,Yt(ne,N(1),N(0)),Yt(A,L(-.018,.026,O),N(0))).toVar(),ie=t.toVar(),ae=e.toVar(),oe=P(0).toVar(),se=N(0).toVar(),ce=P(0,1,0).toVar(),le=P(0,-1,0).toVar(),ue=l.toVar();sn(re.greaterThan(0),()=>{oe.assign(At(r)),se.assign(vt(s.sub(h)));let e=x(v,u).mul(L(6,25,se).mul(.83).oneMinus());ce.assign(At(P(e.x,1,e.y))),sn(u,()=>{le.assign(Ze(oe,ce,.751));let r=N(.69).div(R(le.y.negate(),.3)),i=F(t,D(P(T.mul(h.add(le.mul(r)).sub(s)))),.24).add(e.mul(.116)),a=n(i),o=s.add(P(w.mul(a))),c=Ft(i.x,i.y).greaterThan(.001).and(R(i.x,i.y).lessThan(.999));sn(c.and(o.y.lessThan(d)).and(V(o.x).lessThanEqual(8.36)),()=>{ie.assign(i),ae.assign(a),ue.assign(o)})})});let de=i(y.sample(a(ie)).level(b).rgb,ie,ae).toVar(),fe=Ue(de,R(1,e.z.negate())).toVar();return sn(re.greaterThan(0),()=>{let t=Rt(oe,ce),n=P(0).toVar();sn(gs.lessThan(.5),()=>{}).ElseIf(hs,()=>{n.assign(ee(e.mul(m),t))}).Else(()=>{let e=D(P(T.mul(t.mul(P(1,-1,1))))),r=a(z(e.x,e.y.oneMinus()));n.assign(Yt(u,g.sample(r).level(b).rgb,_.sample(r).level(b).rgb))});let r=Qt(ze(ce,oe.negate()),0,1),i=N(.024).add(nn(r.oneMinus(),4.7).mul(.957)),o=k(h.add(P(0,.019,0))),s=P(0).toVar();sn(u,()=>{let e=Qt(d.sub(ue.y),0,2),t=S(ue.xz.add(c.xz.mul(e).mul(.72))),r=k(ue.add(P(0,.045,0))),a=Ft(2.6,t.mul(1.43)).mul(r).mul(L(0,.34,e)),l=de.mul(N(.93).add(a)),u=zt(C.negate().mul(e).div(R(le.y.negate(),.3))),p=I(f,v.mul(.123)).level(b).r,m=F(P(.009,.153,.205),P(.016,.47,.54),o).mul(F(P(.86,1.17,.83),P(.81,.82,1.17),p)),h=l.mul(u).add(m.mul(u.oneMinus()).mul(N(.74).add(a.mul(.49)))),g=Ft(.94,N(.047).add(i.mul(.86))).mul(gs);s.assign(F(h,n.mul(P(.88,.99,1.04)),g))}).Else(()=>{let e=F(de.mul(P(.53,.59,.61)),n,Ft(.96,N(.25).add(i.mul(.95))).mul(gs));s.assign(F(de,e,re))});let l=R(ze(t,c),0);s.addAssign(P(1,.99,.91).mul(o).mul(re).mul(nn(l,1860).mul(17).add(nn(l,140).mul(.67)))),s.assign(F(s,P(.255,.529,.83),zt(se.mul(se).mul(-45e-6)).oneMinus())),fe.assign(Ue(s,R(1,e.z.negate().mul(m))))}),fe})()}function rd(e,t=!1,n=!1){let r=!n&&e;return new d(1,1,{depthBuffer:t,samples:0,format:r?pe:te,type:r?je:k})}var id=[[0,.5-1/3],[.25,.5-2/3],[-.25,.5-1/9],[.5-1/8,.5-4/9],[.5-5/8,.5-7/9],[.5-3/8,.5-2/9],[.5-7/8,.5-5/9],[.5-1/16,.5-8/9]];function ad(e,t,n,r,i){let a=e.hasFeature(`rg11b10ufloat-renderable`),o=rd(a,!0,!0);o.depthTexture=new u(1,1,v);let s=[rd(a),rd(a)],c=new d(1,1,{depthBuffer:!1,samples:0,format:Pe,type:v,minFilter:f,magFilter:f}),l=new d(1,1,{depthBuffer:!1,samples:0,format:Fe,type:k,minFilter:f,magFilter:f}),p=new d(1,1,{depthBuffer:!1,samples:0,format:te,type:k,minFilter:f,magFilter:f}),m=Array.from({length:5},()=>rd(a)),h=rd(a,!1,!0),g=rd(a,!1,!0),_=rd(a,!1,!0),y=B(new de),b=B(new de(1,1)),x=B(new de(0,0)),S=B(new de(1,1)),C=B(new de(0,0)),w=B(new de(1,1)),T=B(new de(0,0)),E=B(new de(1,1)),D=B(t.projectionMatrixInverse),O=B(new de(0,0)),ee=B(1),ne=B(t.matrixWorld),A=B(pc.clone()),re=I(n.sun.shadow.map.depthTexture),ie=B(n.sun.shadow.matrix.clone()),ae=B(0),oe=B(1),se=B(new de),ce=I(o.texture),le=B(new M),ue=B(new Ee),fe=B(new M),pe=new Ee,me=new Ee,he=new ye,ge=B(1),j=B(0),_e=I(o.texture),ve=new ye,be=new M,xe=B(0),Se=B(0),Ce=B(1.08),we=B(be),Te=B(ve),De=B(0),Oe=new Ne(-1,0,0,0),ke=B(Oe.clone()),Ae=e=>z(e.x,e.y.oneMinus()),je=()=>z(an().x,an().y.oneMinus()),Me=()=>z(lt.x,Lt.y.sub(lt.y)),Ie=e=>Je(Je(ze(e,z(.06711056,.00583715))).mul(52.9829189)),Le=e=>{let t=Qt(nt(z(e.x,e.y.oneMinus()).mul(b)),z(0),x);return Bt(c.texture,Pt(t)).r},Re=gt(([e])=>{let t=Le(e);return P(e.mul(2).sub(1).mul(E).mul(t),t.negate())}),Ve=gt(([e,t])=>{let n=N(1).toVar(),r=t.z.negate();return sn(r.lessThanEqual(40),()=>{let i=nt(z(e.x,e.y.oneMinus()).mul(b)),a=e.mul(2).sub(1).mul(E),o=y.mul(2).mul(E),s=e=>{let n=Qt(i.add(z(e.x,e.y.negate())),z(0),x),s=Bt(c.texture,Pt(n)).r;return P(a.add(e.mul(o)).mul(s).sub(t.xy),r.sub(s))},l=s(z(1,0)),u=s(z(-1,0)).negate(),d=s(z(0,1)),f=s(z(0,-1)).negate(),p=Yt(V(l.z).lessThan(V(u.z)),l,u),m=Yt(V(d.z).lessThan(V(f.z)),d,f),h=At(_t(p,m)),g=Ie(Me()).mul(6.283).add(j),_=z(jt(g),Xt(g)).toVar(),v=N(0).toVar(),S=Ft(128,N(.38).div(r.mul(y.y))).mul(1/324),C=Vt(-.73737,.67549,-.67549,-.73737);st(18,({i:e})=>{let t=N(e).add(.5),n=Be(_.mul(N(1.5).add(S.mul(t).mul(t)))),r=s(n),i=ze(r,r),a=R(0,ze(h,r).mul(ht(R(i,1e-8))).sub(.075));v.addAssign(a.mul(R(0,N(1).sub(i.mul(3))))),_.assign(C.mul(_))}),n.assign(Qt(N(1).sub(v.mul(.128)),.34,1))}),n}),He=gt(([e,t])=>{let n=z(e.x,e.y.oneMinus()).mul(S).sub(.5),r=nt(n),i=Qt(n.sub(r),z(0),z(1)),a=N(1).div(R(t,.15)),o=N(0).toVar(),s=N(0).toVar(),c=(e,n,i)=>{let c=Pt(Qt(r.add(z(e,n)),z(0),C)),u=Bt(l.texture,c),d=V(u.g.sub(t)).mul(a),f=i.div(N(.002).add(d.mul(d).mul(180)));o.addAssign(u.r.mul(f)),s.addAssign(f)},u=i.x,d=i.y,f=u.oneMinus(),p=d.oneMinus();return c(0,0,f.mul(p)),c(1,0,u.mul(p)),c(0,1,f.mul(d)),c(1,1,u.mul(d)),o.div(s)}),We=gt(([e,t,n])=>{let r=ze(e,P(.33)),i=e.toVar(),a=n.z.negate();return sn(r.lessThan(1).and(a.lessThanEqual(40)),()=>{let n=He(t,a);i.assign(e.mul(F(n,1,L(.35,1,r))))}),i});function Ge(e){let t=new et;return t.depthTest=!1,t.depthWrite=!1,t.fog=!1,t.fragmentNode=e,new $e(t)}let Ke=N(0),qe=Ge(gt(()=>{let e=I(o.depthTexture,an()).r,t=D.mul(Ue(0,0,e,1));return Ue(t.z.negate().div(t.w),0,0,1)})()),Xe=Ge(gt(()=>{let e=je(),t=Re(e),n=Ve(e,t);return Ue(n,t.z.negate(),0,1)})()),Ze=Ge(gt(()=>{let e=je(),t=Re(e);return Ue(We(_e.sample(an()).level(Ke).rgb,e,t),t.z.negate())})()),Qe=Ge(gt(()=>{let e=Re(je()),t=vt(e),n=Ft(39,t),r=e.div(R(t,1e-4)),i=P(ue.mul(r)).mul(n.div(32)),a=le.add(i.mul(Ie(Me()))).toVar(),o=N(0).toVar();st(32,()=>{let e=re.sample(a.xy).compare(a.z);o.addAssign(e),a.addAssign(i)});let s=N(1).div(N(.056).add(R(0,N(1).sub(ze(r,fe))))),c=o.div(32).mul(n).mul(N(52e-5).add(s.mul(4e-4)));return Ue(F(P(1,.557,.187),P(.94,.98,.89),ae).mul(c),e.z.negate())})()),tt=e=>Ge(gt(()=>{let t=an(),n=n=>{let r=ce.sample(t.add(n.mul(se))).level(Ke).rgb;return e?R(Ft(r,P(9)).sub(.69),P(0)):r},r=n(z(0)).mul(4).toVar();for(let[e,t]of[[1,-1],[1,1],[-1,-1],[-1,1]])r.addAssign(n(z(e*.95,t*.95)).mul(2).add(n(z(e*2.16,t*2.16))));return Ue(r.div(16),1)})()),rt=tt(!0),it=tt(!1),at=td(i.bank,a),ot=Ge(nd({st:je(),point:Re,readLinearZ:Le,contact:We,rtUV:Ae,cameraWorld:ne,projScale:E,sunDir:A,shadowTex:re,worldToSun:ie,time:xe,erosion:i.erosion,bank:i.bank,waves:i.waves,steps:As,trackMirror:at.trackMirror,puddleMirror:at.puddleMirror,stationProbe:r.scene.environment,dry:_e})),ct=I(o.texture),ut=I(h.texture),ft=I(o.texture),pt=I(s[0].texture),mt=m.map(e=>I(e.texture)),yt=e=>{let t=e.r.sub(e.b),n=e.b.add(t.mul(.5)),r=e.g.sub(n),i=n.add(r.mul(.5));return P(i,t,r)},bt=e=>{let t=e.x.sub(e.z.mul(.5)),n=e.z.add(t),r=t.sub(e.y.mul(.5)),i=r.add(e.y);return R(P(i,n,r),P(0))},xt=e=>{let t=ze(e,P(.2126,.7152,.0722));return e.div(N(1).add(R(t,0)))},St=e=>{let t=ze(e,P(.2126,.7152,.0722));return e.div(R(N(1).sub(t),.001))},wt=e=>{let t=e.mul(b),n=nt(t.sub(.5)).add(.5),r=t.sub(n),i=r.mul(r),a=i.mul(r),o=i.sub(a.mul(.5)).sub(r.mul(.5)),s=a.mul(1.5).sub(i.mul(2.5)).add(1),c=a.mul(.5).sub(r.mul(.5)),l=N(1).sub(o).sub(s).sub(c),u=s.add(l),d=n.sub(1).mul(y),f=n.add(2).mul(y),p=n.add(l.div(u)).mul(y),m=pt.sample(z(p.x,d.y)).level(Ke).rgb.mul(u.x.mul(o.y)),h=pt.sample(z(d.x,p.y)).level(Ke).rgb.mul(o.x.mul(u.y)),g=pt.sample(z(p.x,p.y)).level(Ke).rgb.mul(u.x.mul(u.y)),_=pt.sample(z(f.x,p.y)).level(Ke).rgb.mul(c.x.mul(u.y)),v=pt.sample(z(p.x,f.y)).level(Ke).rgb.mul(u.x.mul(c.y)),x=u.x.mul(o.y).add(o.x.mul(u.y)).add(u.x.mul(u.y)).add(c.x.mul(u.y)).add(u.x.mul(c.y));return R(m.add(h).add(g).add(_).add(v).div(x),P(0))},Tt=Ge(gt(()=>{let e=je(),t=Qt(nt(z(e.x,e.y.oneMinus()).mul(b)),z(0),x),n=e=>ft.sample(z(e).add(.5).mul(y)).level(Ke).rgb,r=n(t),i=r.toVar();return sn(ee.lessThan(.5),()=>{let a=P(0).toVar(),o=P(0).toVar(),s=N(1e9).toVar(),l=z(0).toVar();for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let i=Qt(t.add(z(r,e)),z(0),x),u=Bt(c.texture,Pt(i)).r;sn(u.lessThan(s),()=>{s.assign(u),l.assign(z(r,-e))});let d=yt(xt(n(i)));a.addAssign(d),o.addAssign(d.mul(d))}let u=a.div(9),d=nn(R(o.div(9).sub(u.mul(u)),P(0)),P(.5)),f=u.sub(d.mul(1.25)),p=u.add(d.mul(1.25)),m=e.add(l.mul(y)),h=m.mul(2).sub(1).sub(O),g=P(h.mul(E).mul(s),s.negate()),_=ne.mul(Ue(g,1)).xyz.toVar(),v=ae.lessThan(.5).and(V(_.x.add(5.99)).lessThan(1.55)).and(_.z.lessThan(xc)).and(_.z.greaterThan(xc.sub(240))).and(_.y.greaterThan(-.9)).and(_.y.lessThan(3.99));sn(v,()=>{_.z.subAssign(Q.velocity.mul(De))});let b=Te.mul(Ue(_,1)),S=b.xy.div(R(b.w,1e-4)).mul(.5).add(.5),C=O.mul(.5),w=m.sub(C).sub(S),T=e.sub(w),D=T.x.greaterThan(0).and(T.y.greaterThan(0)).and(T.x.lessThan(1)).and(T.y.lessThan(1)).and(b.w.greaterThan(.01));sn(D,()=>{let e=wt(Ae(T)),t=Qt(yt(xt(e)),f,p),n=yt(xt(r)),a=vt(w.div(y)),o=F(.08,.22,Qt(a.mul(.25),0,1)),s=F(t,n,o);i.assign(St(bt(s)))})}),Ue(i,1)})()),Et=gt(([e,t])=>{let n=z(e.x,e.y.oneMinus()).mul(w).sub(.5),r=nt(n),i=Qt(n.sub(r),z(0),z(1)),a=N(1).div(R(t,.5)),o=P(0).toVar(),s=N(0).toVar(),c=(e,n,i)=>{let c=Pt(Qt(r.add(z(e,n)),z(0),T)),l=Bt(p.texture,c),u=V(l.a.sub(t)).mul(a),d=i.div(N(.004).add(u.mul(u).mul(120)));o.addAssign(l.rgb.mul(d)),s.addAssign(d)},l=i.x,u=i.y,d=l.oneMinus(),f=u.oneMinus();return c(0,0,d.mul(f)),c(1,0,l.mul(f)),c(0,1,d.mul(u)),c(1,1,l.mul(u)),o.div(s)}),Dt=gt(([e,t,n])=>{let r=ne.mul(Ue(t,1)).xyz.toVar(),i=ae.lessThan(.5).and(V(r.x.add(5.99)).lessThan(1.55)).and(r.z.lessThan(xc)).and(r.z.greaterThan(xc.sub(240))).and(r.y.greaterThan(-.9)).and(r.y.lessThan(3.99));sn(i,()=>{r.z.subAssign(Q.velocity.mul(De))});let a=Te.mul(Ue(r,1)),o=e.sub(a.xy.div(a.w).mul(.5).add(.5)).mul(Ft(.72,N(.006).div(R(.001,De)))).toVar(),s=vt(o.div(y)),c=n.toVar();return sn(s.greaterThanEqual(1).and(a.w.greaterThanEqual(.01)),()=>{o.mulAssign(Ft(1,N(11).div(s)));let r=P(0).toVar(),i=N(0).toVar(),a=N(1).div(t.z.negate());st(7,({i:t})=>{let n=e.add(o.mul(N(t).sub(3).mul(.16667))),s=L(.01,.15,V(Le(n).mul(a).sub(1))).oneMinus();r.addAssign(ct.sample(Ae(n)).level(Ke).rgb.mul(s)),i.addAssign(s)}),c.assign(F(n,r.div(R(i,1)),L(1,3.5,s).mul(.76)))}),c}),Ot=gt(([e])=>{let t=P(0).toVar();return sn(we.z.greaterThanEqual(.01).and(R(V(we.x.sub(.5)),V(we.y.sub(.5))).lessThanEqual(.49)),()=>{let n=N(0).toVar();for(let e=0;e<5;e++){let t=z(Math.cos(e*1.257)*.004,Math.sin(e*1.257)*.004),r=Le(we.xy.add(t));n.addAssign(Ct(392,r).mul(.2))}let r=e.sub(we.xy).mul(z(y.y.div(y.x),1)),i=vt(r),a=Ye(r.y,r.x),o=nn(V(jt(a.mul(5).add(.325))),68).mul(zt(i.mul(-47))),s=e.sub(.5).add(we.xy.sub(.5).mul(.64)),c=vt(s),l=L(.048,.072,c).mul(L(.072,.085,c).oneMinus()),u=P(1,.462,.104).mul(zt(i.mul(-4.9)).mul(.128).add(zt(i.mul(-24)).mul(.52))).add(P(1,.77,.47).mul(o).mul(3.4));t.assign(u.add(P(.002,.003,.001).mul(l)).mul(n))}),t}),kt=gt(([e])=>{let t=R(e.sub(.004),P(0)),n=ze(t,P(.24,.68,.08)),r=F(t,P(n),L(1,4,n).mul(.09)),i=r.mul(r.mul(2.46).add(.04)).div(r.mul(r.mul(2.43).add(.76)).add(.147));return Qt(i,0,1)}),Nt=Ge(gt(()=>{let e=je().mul(2).sub(1),t=ze(e,e),n=e.mul(N(.935).add(t.mul(.032))),r=n.mul(.5).add(.5).toVar(),i=n.mul(t).mul(N(37e-5).add(Se.mul(14e-5))).toVar(),a=ke.y,o=N(0).toVar();sn(ke.x.greaterThan(0),()=>{let t=ke.x.sub(Bc),n=ke.x.sub(Vc),a=Yt(t.greaterThan(6),n,t),s=Yt(we.z.greaterThan(.04),Qt(we.xy,z(-.3),z(1.3)),z(.5)),c=r.sub(s),l=vt(c.mul(z(y.y.div(y.x),1))).sub(a.mul(2.76)).mul(11);o.assign(L(-.16,.012,a).mul(zt(R(0,a).mul(-6.8))));let u=zt(V(l).negate()).mul(L(-.04,.06,a)).mul(L(.27,.82,a).oneMinus());r.addAssign(c.mul(u).mul(.024).add(e.mul(o).mul(.011)).sub(e.mul(ke.z).mul(.008))),i.addAssign(c.mul(u).mul(.008).add(e.mul(o).mul(.003)))});let s=Ae(r),c=ct.sample(s).level(Ke),l=P(ct.sample(Ae(r.add(i))).level(Ke).r,c.g,ct.sample(Ae(r.sub(i))).level(Ke).b).toVar(),u=Re(r).toVar();sn(ge.greaterThan(.5),()=>{l.assign(Dt(r,u,l))});let d=mt[0].sample(s).level(Ke).rgb.mul(.25).add(mt[1].sample(s).level(Ke).rgb.mul(.23)).add(mt[2].sample(s).level(Ke).rgb.mul(.22)).add(mt[3].sample(s).level(Ke).rgb.mul(.3)).add(mt[4].sample(s).level(Ke).rgb.mul(.35)),f=Et(r,u.z.negate()),p=N(0).toVar();sn(a.greaterThan(0),()=>{let e=At(P(Mt(ne).mul(u))),t=At(A.add(P(.041,.061,.03).mul(ke.z)));p.assign(a.mul(L(.099,.143,vt(e.sub(t)).div(R(.001,ke.z))).oneMinus()))});let m=N(.105).add(a.mul(.046)).sub(ae.mul(.042)),h=F(P(N(1).sub(ae.mul(.18))),P(.42,.17,.074).mul(ke.z),a);l.addAssign(N(1).sub(p.mul(.94)).mul(d.mul(m).add(f.mul(h)))),l.addAssign(a.oneMinus().mul(Ot(r)).mul(F(P(1),P(.71,1.26,2.1),ae)).add(P(.19,.154,.102).mul(o))),l.mulAssign(N(1).sub(N(.204).sub(ae.mul(.095)).mul(t)));let g=kt(l.mul(Ce)).toVar(),_=ze(g,P(.23,.69,.08));g.assign(F(P(_),g,F(.868,1.086,ae))),g.mulAssign(F(P(1),F(P(.78,.996,1.17),P(1.014,1.005,.978),L(.03,.55,_)),ae)),g.addAssign(P(.0015,.006,.012).add(P(.006,.012,.013).mul(ae)).mul(L(0,.32,_).oneMinus()));let v=R(g,P(0)),b=Yt(ae.greaterThan(.5),ut.sample(s).level(Ke).a,R(1,u.z.negate())),x=dt(v),S=Yt(oe.greaterThan(.5),x,v),C=Ie(Me().add(Je(xe.mul(13)).mul(243))).sub(.5),w=S.add(C.mul(N(.025).sub(_.mul(.012)).sub(ae.mul(.009))));return Ue(w,b)})()),It=Ge($u(je(),Ae,g.texture,_.texture,i.erosion,Q.age,xe)),Rt=0,Ht=0,Ut=-1;function Wt(n,i){let a=n===r,u=i===null,d=+!!a,f=!u||Ut!==d;A.value.copy(a?hc:pc),re.value=n.sun.shadow.map.depthTexture,ie.value.copy(n.sun.shadow.matrix),ke.value.copy(a?Oe:Q.field.value),ae.value=+!!a,Ce.value=a?1.15:1.08,oe.value=+(i===null);let g=t.projectionMatrix.elements;E.value.set(t.projectionMatrixInverse.elements[0],t.projectionMatrixInverse.elements[5]),be.copy(A.value).transformDirection(t.matrixWorldInverse),fe.value.copy(be);let _=-be.z;be.applyMatrix4(t.projectionMatrix).multiplyScalar(.5).addScalar(.5),be.z=_,le.value.setFromMatrixPosition(t.matrixWorld).applyMatrix4(ie.value),le.value.y=1-le.value.y,pe.setFromMatrix4(ie.value),me.setFromMatrix4(t.matrixWorld),ue.value.multiplyMatrices(pe,me);let v=ue.value.elements;v[1]=-v[1],v[4]=-v[4],v[7]=-v[7],he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let b=!1;for(let e=0;e<16;e++)if(he.elements[e]!==ve.elements[e]){b=!0;break}ge.value=b||!a&&Q.running&&Q.velocity.value!==0?1:0;let x=0,S=0;if(u){let[e,t]=id[Ht&7];x=e*2*y.value.x,S=t*2*y.value.y,g[8]=x,g[9]=S,Ht++}j.value=u?(Ht&7)*2.39996:0,O.value.set(x,S),e.setRenderTarget(o),e.render(n.scene,t),g[8]=0,g[9]=0,e.setRenderTarget(c),qe.render(e),e.setRenderTarget(l),Xe.render(e),a?(at.draw(e,n.scene,t,xe.value),e.setRenderTarget(h),ot.render(e)):(e.setRenderTarget(h),Ze.render(e)),e.setRenderTarget(p),Qe.render(e);let C=h,w=C;if(u){let t=s[Rt],n=s[1-Rt];ft.value=C.texture,pt.value=t.texture,ee.value=+!!f,e.setRenderTarget(n),Tt.render(e),Rt=1-Rt,Ut=d,w=n}else Ut=-1;ct.value=w.texture;let T=w;for(let t of m)se.value.set(1/T.width,1/T.height),ce.value=T.texture,e.setRenderTarget(t),(T===w?rt:it).render(e),T=t;e.setRenderTarget(i),Nt.render(e)}return{resize(t,n){let r=Hs?1.35:1.6,i=Hs?125e4:35e5,a=Math.min(r,window.devicePixelRatio,Math.sqrt(i/(t*n))),u=Math.ceil(t*a),d=Math.ceil(n*a);e.setSize(u,d,!1),y.value.set(1/u,1/d),b.value.set(u,d),x.value.set(u-1,d-1);let f=Math.ceil(u/2),v=Math.ceil(d/2);S.value.set(f,v),C.value.set(f-1,v-1),l.setSize(f,v);for(let e of[o,c,g,_,h,...s])e.setSize(u,d);Ut=-1,at.track.setSize(Math.ceil(u*.75),Math.ceil(d*.75)),at.puddle.setSize(Math.ceil(u*.54),Math.ceil(d*.54));let E=Math.ceil(u/4),D=Math.ceil(d/4);w.value.set(E,D),T.value.set(E-1,D-1),p.setSize(E,D),m.forEach((e,t)=>e.setSize(Math.max(1,u>>t+1),Math.max(1,d>>t+1)))},async prepare(i){e.setRenderTarget(o);let a=Zr(e,n.scene);await e.compileAsync(n.scene,t),await e.compileAsync(r.scene,t),e.setRenderTarget(null),await a,i(1),Wt(n,g),await Qr(e),i(2),Wt(r,_),await Qr(e),i(3),e.setRenderTarget(null),It.render(e),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),await Qr(e)},draw(i,a){De.value=i-xe.value,xe.value=i,Se.value=a;let o=Q.age.value;o===0||o===1?Wt(o===0?n:r,null):(Wt(n,g),Wt(r,_),e.setRenderTarget(null),It.render(e)),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}}}async function od(){let e=32e3,t=new OfflineAudioContext(2,Math.ceil(Hc*e),e),n=wn(117),r=t.createBuffer(1,e*4,e),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=n()*2-1;let a=t.createConvolver(),o=t.createBuffer(2,e*3,e);for(let t=0;t<2;t++){let r=o.getChannelData(t);for(let t=0;t<r.length;t++){let i=t/e;r[t]=(n()*2-1)*Math.exp(-i*2.3)*Math.min(1,i*18)}}a.buffer=o;let s=t.createGain();s.gain.value=.29,a.connect(s).connect(t.destination);function c(e,n,r,i,o,s){let c=t.createGain();c.gain.setValueAtTime(1e-5,n),c.gain.linearRampToValueAtTime(o,r),c.gain.exponentialRampToValueAtTime(1e-5,i);let l=t.createStereoPanner();l.pan.value=s,e.connect(c).connect(l),l.connect(t.destination),l.connect(a)}function l(e,n,r,i,a,o,s=0){let l=t.createOscillator();l.frequency.setValueAtTime(i,e),l.frequency.exponentialRampToValueAtTime(a,e+n+r*.19),c(l,e,e+n,e+n+r,o,s),l.start(e),l.stop(e+n+r)}function u(e,i,a,o,s,l,u,d=.68){let f=t.createBufferSource();f.buffer=r,f.loop=!0;let p=t.createBiquadFilter();p.type=`bandpass`,p.Q.value=d,p.frequency.setValueAtTime(o,e),p.frequency.exponentialRampToValueAtTime(s,e+i+a*.37),f.connect(p),c(p,e,e+i,e+i+a,l,u),f.start(e,n()*3),f.stop(e+i+a)}u(0,.59,.21,248,1380,.48,-.61),l(0,.44,.71,211,49,.17,-.35);for(let e=0;e<6;e++){let t=.32+e*.082;u(t,.002,.15,2300,520,.42,e*.32-.8,2),l(t,.004,.22,540,313,.085,e*.32-.8)}l(1.22,.012,.74,74,41,.25),u(1.65,.36,.089,150,2590,.204,.22);for(let[e,t,r]of[[Bc,1,1],[Vc,.79,.84]]){l(e,.012,3.25,118*t,34,1.14*r),l(e+.026,.021,2.65,188*t,61,.49*r),u(e,.007,2.42,520,44,2.14*r,.12),u(e+.024,.012,1.82,1710,136,.68*r,-.36),u(e,.003,.57,4630,928,.32,.28);for(let t=0;t<12;t++){let r=t*.069+n()*.085,i=n()*1.7-.85;u(e+r,.007,.67,1350+n()*3550,545,.24*Math.exp(-r*4),i,2)}}for(let e of[-1,1]){u(2.3,3.36,11,216,60,1.53,e*.72),u(6.55,4.91,1.54,540,96,.45,e*.8);for(let[t,r]of[36.71,73.416,110,146.83,220,277.18,329.63].entries()){let i=1+e*(.003+n()*.002);l(2.17+t*.23,2.56+t*.38,13,r*i*.982,r*i,.21/(1+t*.71),e*.6),l(6.7+t*.33,4.96-t*.33,.62,r*i,r*i*1.005,.134/(1+t*.56),e*.68)}}for(let[e,t]of[587.33,880,1108.73,659.25].entries()){let n=3.48+e*.92;l(n,.035,4.91,t,t*.998,.074,e*.44-.66),l(n+.16,.06,3.73,t*.5,t*.5,.063,.63-e*.42),l(n,.018,2.1,t*2.038,t*2.026,.019)}return u(10.37,1.54,.201,115,1450,.59,.29),l(10.78,1.07,.18,72,146,.32),t.startRendering()}var sd=class{ctx;master;street;canopy;passage;music;nextCall=0;cue;puddles;recentSplashes=[];playback;startedAt=0;noise;hum;train;direction;previousFront=xc.value;muted=!1;start(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.gain.value=this.muted?0:.24,this.master.connect(e.destination),this.street=e.createGain(),this.street.gain.value=1-Q.age.value,this.street.connect(this.master),this.canopy=e.createGain(),this.canopy.gain.value=Q.age.value,this.canopy.connect(this.master),this.passage=e.createGain(),this.passage.gain.value=0,this.passage.connect(this.master),this.music=e.createGain(),this.music.connect(this.master),od().then(e=>this.cue=e),this.loadSteps(e).catch(e=>console.warn(`水たまりの足音を読み込めません`,e));let t=(this.noise=e.createBuffer(1,e.sampleRate*6,e.sampleRate)).getChannelData(0),n=wn(39);for(let e=0;e<t.length;e++)t[e]=n()*2-1;this.wind(142,1.12,.065,33),this.wind(1442,.049,.127,275),this.wind(7450,.02,.225,417),this.wind(285,.46,.071,109,this.canopy),this.wind(1540,.12,.16,431,this.canopy),this.wind(6840,.036,.238,925,this.canopy),this.wind(74,2.4,.19,32,this.passage),this.wind(690,.37,.32,460,this.passage),this.wind(3500,.11,.28,1980,this.passage),this.train=e.createGain(),this.train.gain.value=0,this.direction=e.createStereoPanner(),this.train.connect(this.direction).connect(this.street),this.wind(85,1.36,.149,5,this.train),this.wind(320,.41,.21,15,this.train),this.wind(1260,.115,.115,38,this.train),this.wind(4450,.042,.081,145,this.train),this.hum=e.createGain(),this.hum.gain.value=0,this.hum.connect(this.street);for(let t of[99.89,201.5,298,417]){let n=e.createOscillator();n.frequency.value=t,n.connect(this.hum),n.start()}}wind(e,t,n,r,i=this.street){let a=this.ctx,o=a.createBufferSource();o.buffer=this.noise,o.loop=!0;let s=a.createGain();s.gain.value=t;let c=a.createBiquadFilter();c.type=`bandpass`,c.frequency.value=e,c.Q.value=i===this.train?.85:1.25;let l=a.createOscillator();l.frequency.value=n;let u=a.createGain();u.gain.value=r,l.connect(u).connect(c.frequency),l.start(),o.connect(c).connect(s).connect(i),o.start(0,n*19)}impact(e,t,n,r,i,a){let o=this.ctx,s=o.currentTime+n,c=o.createBufferSource();c.buffer=this.noise;let l=o.createBiquadFilter();l.type=`lowpass`,l.Q.value=a,l.frequency.value=t*(.96+Math.random()*.09);let u=o.createGain();u.gain.setValueAtTime(.001,s),u.gain.linearRampToValueAtTime(r,s+.005),u.gain.exponentialRampToValueAtTime(.001,s+i),c.connect(l).connect(u).connect(e),c.start(s,Math.random()*4,i+.01)}async loadSteps(e){let t=await fetch(`./puddles.wav`);if(!t.ok)throw Error(String(t.status));this.puddles=await e.decodeAudioData(await t.arrayBuffer())}waterStep(e,t,n,r){let i=this.ctx,a=[0,1,2,3,4,5,6,7,8],o=a.filter(e=>!this.recentSplashes.includes(e)),s=o[Math.floor(Math.random()*o.length)];this.recentSplashes.push(s),this.recentSplashes.length>4&&this.recentSplashes.shift();let c=e.duration/a.length,l=i.createBufferSource();l.buffer=e,l.playbackRate.value=.85+.049*t+.09*Math.random();let u=i.createStereoPanner();u.pan.value=.12*Math.sign(r);let d=i.createGain();d.gain.value=n*(t/1.69)**.61*(1.01+.12*Math.random()),l.connect(d).connect(u).connect(this.canopy),l.start(i.currentTime,s*c,c)}step(e,t,n,r){if(!this.master||this.muted)return;let i=Math.min(e,2.65),a=this.puddles?n:0;this.impact(this.master,168,0,(1.18-.41*a)*i,.21,3),this.puddles&&a>0&&this.waterStep(this.puddles,i,a,r);let o=i*(1-a);if(o&&(this.impact(this.master,980,.016,.195*o,.126,1),this.impact(this.master,t?3640:2450,.082,.086*o,.19,0),Q.age.value>.05))for(let e=0;e<6;e++)this.impact(this.canopy,1860+Math.random()*4160,.018*e+Math.random()*.02,o*(.038+.063*Math.random()),.024+.08*Math.random(),1.5)}birdsong(e){let t=e.currentTime;this.nextCall=t+3.8+Math.random()*8;let n=Math.random()*1.75-.875,r=1750+Math.random()*990,i=.016+Math.random()*.025;(Math.random()<.42?[1,1.17,.91]:[.87,1.14,1.08,1.22,.97]).forEach((a,o)=>{let s=t+o*.164,c=r*a,l=e.createOscillator(),u=e.createGain(),d=e.createStereoPanner();d.pan.value=n,l.frequency.setValueAtTime(c*.83,s),l.frequency.exponentialRampToValueAtTime(c*1.07,s+.052),l.frequency.exponentialRampToValueAtTime(c*(o%2?.76:.97),s+.141),u.gain.setValueAtTime(0,s),u.gain.linearRampToValueAtTime(i*(1-.095*o),s+.032),u.gain.exponentialRampToValueAtTime(1e-4,s+.142),l.connect(u).connect(d).connect(this.canopy),l.start(s),l.stop(s+.15)})}joints(e){let t=this.previousFront,n=xc.value;if(this.previousFront=n,!(this.muted||n<=t||n-t>2))for(let r=-75;r<=75;r+=25){let i=Math.abs(e-r),a=n-r;if(i>31||a<0||a>=240)continue;let o=r+20*Math.floor(a/20);for(let e of[2.34,4.32,15.68,17.66]){if(t>=o+e||n<o+e)continue;let r=(.84+Math.random()*.3)/(1+.021*i*i);this.impact(this.train,234,i/343,1.56*r,.222,6),this.impact(this.train,1940,i/343+.004,.186*r,.098,5),this.impact(this.train,790,i/343+.026,.112*r,.231,14)}}}sequence(e){let t=Q.seconds,n=Math.abs(e.currentTime-this.startedAt-t);this.playback&&(t<0||n>.18)&&(this.playback.stop(),this.playback=void 0),this.cue&&!this.playback&&t>=0&&t<this.cue.duration&&(this.playback=e.createBufferSource(),this.playback.buffer=this.cue,this.playback.connect(this.music),this.startedAt=e.currentTime-t,this.playback.start(0,t));let r=Q.age.value,i=r*r*(3-2*r);this.music.gain.setTargetAtTime(1-i,e.currentTime,.04),this.street.gain.setTargetAtTime((1-i)*(1-.991*Q.field.value.y),e.currentTime,.033),this.canopy.gain.setTargetAtTime(i,e.currentTime,.08),this.passage.gain.setTargetAtTime(Math.sin(r*Math.PI)**2,e.currentTime,.04),i>.82&&e.currentTime>=this.nextCall&&!this.muted&&this.birdsong(e)}position(e,t,n){if(!this.hum||this.ctx?.state!==`running`)return;this.sequence(this.ctx);let r=Math.min((t-4)**2+(e-.48)**2,(t+28.3)**2+(e+.48)**2);this.hum.gain.setTargetAtTime(.0014+.023/(1+r),this.ctx.currentTime,.16);let i=xc.value-t,a=Math.max(-i,i-240,0),o=-5.99-e,s=Math.min(0,i)+Math.max(0,i-240),c=(o*Math.cos(n)-s*Math.sin(n))/Math.hypot(o,s);this.direction.pan.setTargetAtTime(c*.72,this.ctx.currentTime,.052),this.joints(t);let l=12/(7+Math.hypot(o,a))*Math.min(1,Q.velocity.value/6);this.train.gain.setTargetAtTime(l*Math.max(0,1-a/100),this.ctx.currentTime,.082)}toggle(){return this.muted=!this.muted,this.master?.gain.setTargetAtTime(this.muted?0:.24,this.ctx.currentTime,.04),this.muted}pause(){this.ctx?.suspend()}},{damp:cd,clamp:ld}=he,ud={x:2.36,z:10.26,yaw:.046,pitch:-.036};function dd(e){let t=.248;e.x=jc(e.x,e.y,Mc.ready),e.y=ld(e.y,-53.34,53.34);for(let{x:n,z:r,w:i,d:a}of Sn){let o=e.x-ld(e.x,n-i,n+i),s=e.y-ld(e.y,r-a,r+a),c=o*o+s*s;if(c>=t*t||c===0)continue;let l=t/Math.sqrt(c)-1;e.x+=o*l,e.y+=s*l}}function fd(e,t,n){let r=new de(ud.x,ud.z),i=new de,a=new de,o=new de,s=new Set,c=new sd,l=e=>document.body.classList.toggle(`help`,e),u=ud.pitch,d=ud.yaw,f=1.564,p=0,m=d,h=u,g=0,_=0,v=0,y=!1,b=!1,x=!1,S=0,C=0,w=null,T=0,E=0,D=null,O=0,k=0,ee,te=0,ne=!1,A=document.getElementById(`stick`),re=document.getElementById(`stickKnob`),ie=document.getElementById(`btnCrouch`),ae=document.getElementById(`btnMute`),oe=document.getElementById(`btnSit`),se=document.getElementById(`sitWord`);function ce(e){x!==e&&(x=e,oe?.setAttribute(`aria-pressed`,String(e)),se&&(se.textContent=e?`ยืน`:`นั่ง`))}function le(){Mc.transferring||(ce(!1),S===0&&C===0&&(C=3.05))}let ue=document.getElementById(`btnRestart`);function fe(){D=null,O=0,k=0,A?.classList.remove(`active`),re&&(re.style.transform=``)}function pe(e,t){if(!A||!re)return;let n=A.getBoundingClientRect(),r=n.width*.34,i=e-(n.left+n.width*.5),a=t-(n.top+n.height*.5),o=Math.hypot(i,a),s=Math.min(o,r),c=o>0?i/o:0,l=o>0?a/o:0,u=s/r;if(re.style.transform=`translate(${(c*s).toFixed(1)}px,${(l*s).toFixed(1)}px)`,u<.08)O=0,k=0;else{let e=(u-.08)/.92;O=c*e,k=Math.abs(l)<.14?0:-l*e}}function me(e,t){Q.seconds>=0&&(e||t)&&(ne=!0),m-=ld(e,-350,350)*.00192,h=ld(h-ld(t,-350,350)*.00192,-1.42,1.42)}let ge=()=>document.pointerLockElement===e;function j(){Q.running=!0,c.start(),l(!1)}let _e=()=>{s.clear(),y=!1,w=null,fe(),i.set(0,0)};function ve(){Mc.transferring||(r.set(ud.x,ud.z),m=d=ud.yaw,h=u=ud.pitch,f=1.564,t.position.set(ud.x,f,ud.z),p=g=_=v=0,b=!1,ce(!1),S=C=0,ie?.setAttribute(`aria-pressed`,`false`),Q.restart(),n.resetCrossing(),j(),_e())}document.addEventListener(`pointerlockchange`,()=>{_e(),l(!ge())}),window.addEventListener(`blur`,()=>{_e(),c.pause()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&_e()}),window.addEventListener(`focus`,()=>{Q.running&&c.start()}),e.addEventListener(`pointerdown`,t=>{if(document.body.classList.contains(`ready`)){if(t.pointerType===`touch`){if(j(),w===null){w=t.pointerId,T=t.clientX,E=t.clientY;try{e.setPointerCapture(t.pointerId)}catch{}}}else if(t.button===0&&(y=!0,j(),e.focus(),!ge()))try{e.requestPointerLock?.()?.catch(()=>{})}catch{}}}),e.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`&&e.pointerId===w){let t=e.clientX-T,n=e.clientY-E;T=e.clientX,E=e.clientY,me(t*1.45,n*1.45)}});let ye=e=>{e.pointerId===w&&(w=null)};if(e.addEventListener(`pointerup`,ye),e.addEventListener(`pointercancel`,ye),e.addEventListener(`lostpointercapture`,ye),e.addEventListener(`touchend`,()=>{Q.running&&c.start()},{passive:!0}),A){A.addEventListener(`pointerdown`,e=>{if(document.body.classList.contains(`ready`)&&D===null){e.stopPropagation(),j(),D=e.pointerId,A.classList.add(`active`);try{A.setPointerCapture(e.pointerId)}catch{}pe(e.clientX,e.clientY)}}),A.addEventListener(`pointermove`,e=>{e.pointerId===D&&(e.stopPropagation(),pe(e.clientX,e.clientY))});let e=e=>{e.pointerId===D&&fe()};A.addEventListener(`pointerup`,e),A.addEventListener(`pointercancel`,e),A.addEventListener(`lostpointercapture`,e)}window.addEventListener(`pointerup`,()=>{y=!1}),window.addEventListener(`mousemove`,e=>{(ge()||y)&&me(e.movementX,e.movementY)});function be(){Mc.transferring||(n.acknowledgeTravel(),j(),Q.travel(),e.focus())}document.querySelectorAll(`#cross,#mobileCross,#returnHint`).forEach(e=>e.addEventListener(`click`,be)),ie?.addEventListener(`click`,()=>{j(),b=!b,ie.setAttribute(`aria-pressed`,String(b))}),document.getElementById(`btnJump`)?.addEventListener(`click`,()=>{j(),le()}),oe?.addEventListener(`click`,()=>{j(),ce(!x)}),ae?.addEventListener(`click`,()=>{j();let e=c.toggle();ae.setAttribute(`aria-pressed`,String(e))}),ue?.addEventListener(`click`,ve),window.addEventListener(`keydown`,e=>{if(!(e.metaKey||e.ctrlKey||e.altKey||e.repeat||!document.body.classList.contains(`ready`))){if(e.code===`KeyF`)n.toggleReflections();else if(e.code===`KeyH`)n.toggleKeys();else if(e.code===`KeyM`){let e=c.toggle();ae?.setAttribute(`aria-pressed`,String(e))}else e.code===`KeyP`?n.togglePerf():e.code===`KeyT`?(e.preventDefault(),be()):e.code===`Escape`?(_e(),l(!0)):e.code===`KeyR`?ve():e.code===`Insert`?(e.preventDefault(),j(),ce(!x)):e.code===`Space`&&!(e.target instanceof HTMLButtonElement)?(e.preventDefault(),j(),le()):/^(Key[WASDC]|ShiftLeft|ShiftRight|Arrow(Up|Down|Left|Right))$/.test(e.code)&&(e.preventDefault(),s.add(e.code),j())}}),window.addEventListener(`keyup`,e=>s.delete(e.code));let xe=e=>Number(s.has(e));return(e,n)=>{if(Mc.transferring)return c.position(t.position.x,t.position.z,t.rotation.y),0;let s=Q.seconds;s<0&&(ne=!1,ee=void 0),me(857*e*(xe(`ArrowRight`)-xe(`ArrowLeft`)),631*e*(xe(`ArrowDown`)-xe(`ArrowUp`)));let l=ld(xe(`KeyD`)-xe(`KeyA`)+O,-1,1),y=ld(xe(`KeyW`)-xe(`KeyS`)+k,-1,1),w=Math.hypot(O,k);if(!Q.manual&&s>.4&&s<4.5&&!ne){ee===void 0&&(ee=m,te=h);let e=he.smootherstep(s,.67,4.18),t=-.396-ee;m=ee+Math.atan2(Math.sin(t),Math.cos(t))*e,h=he.lerp(te,.117,e)}d=cd(d,m,26,e),u=cd(u,h,25,e),x&&(l||y)&&ce(!1),v=cd(v,x?1.12:Math.max(xe(`KeyC`),+!!b),10,e),(S>0||C>0)&&(C-=9.81*e,S+=C*e,S<=0&&(S=C=0));let T=(xe(`ShiftLeft`)||xe(`ShiftRight`)||w>.85?3.12:1.69)*(1-v*.58),E=Math.min(1,Math.hypot(l,y)),D=Math.sin(d),A=Math.cos(d);a.set(l*A-y*D,-y*A-l*D),a.lengthSq()>0&&a.normalize().multiplyScalar(T*E),i.lerp(a,1-Math.exp(-e*(a.lengthSq()?10:14))),o.copy(r),r.addScaledVector(i,e),r.y=Ac(r.x,r.y,o.y,Mc.ready),dd(r);let re=r.distanceTo(o),ie=re/Math.max(1e-4,e),ae=.632+.086*ie,oe=Math.floor(g/Math.PI);if(g+=re*Math.PI/ae,Math.floor(g/Math.PI)!==oe&&S===0){let e=oe%2?.111:-.111,t=r.x+e*A-.17*D,i=r.y-e*D-.17*A,a=Q.age.value>.5?he.smoothstep(Ds(t,i),0,.21):0;a>0&&Ms(t,i,n),c.step(ie,Math.abs(r.x)>2.95,a,e)}c.position(r.x,r.y,d),_=cd(_,ld(ie/1.67,0,1.39),12,e);let se=Math.sin(g),le=-Math.cos(g*2),ue=_*.04*se+.002*Math.sin(n*1.4),de=.0039*Math.sin(n*1.74),fe=1.563-.603*v+_*(le*.026+Math.sin(g*4)*.004)+de;if(f=cd(f,fe,39,e),p=cd(p,ld((d-m)*.087,-.048,.048)-.013*l-.014*_*se,12,e),t.rotation.set(u+_*(le*.005+.0037*Math.sin(g*4))+de*.41,d+.007*se*_+.0014*Math.sin(n*1.22),p+.0018*Math.cos(n*.84),`YXZ`),t.position.set(r.x+A*ue,f+S,r.y-D*ue),s>=0){let e=.51*Uc(s,.68)+Uc(s,Bc)+1.26*Uc(s,Vc),n=Q.field.value.z;t.rotation.x+=.032*e+.0026*n*Math.sin(1.9*s),t.rotation.y+=.009*e*Math.cos(63*s),t.rotation.z+=.019*e+.014*n*Math.cos(.79*s),t.position.y+=.058*e}return _}}function pd(e,t,n,r,i,a=5){let o=[];for(let[s,c,l]of[[n-i,t+i,-.5],[n-i,r-i,0],[e+i,r-i,.5],[e+i,t+i,1]])for(let e=0;e<=a;e++){let t=(l+.5*e/a)*Math.PI;o.push([s+i*Math.cos(t),c+i*Math.sin(t)])}return o}function md(e,t,n,r){let i=e=>((n[0]-t[0])*(e[1]-t[1])-(n[1]-t[1])*(e[0]-t[0]))*(r?1:-1),a=[];for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length],o=i(n),s=i(r);if(o>=0&&a.push(n),o>0&&s<0||o<0&&s>0){let e=o/(o-s);a.push([n[0]+(r[0]-n[0])*e,n[1]+(r[1]-n[1])*e])}}return a}function hd(e){let t=0;for(let n=0;n<e.length;n++){let r=e[(n+1)%e.length];t+=e[n][0]*r[1]-r[0]*e[n][1]}return t/2}function gd(e,t){let n=[],r=e;for(let e=0;e<t.length&&r.length>2;e++){let i=t[e],a=t[(e+1)%t.length];if(Math.hypot(a[0]-i[0],a[1]-i[1])<1e-7)continue;let o=md(r,i,a,!1);o.length>2&&hd(o)>1e-9&&n.push(o),r=md(r,i,a,!0)}let i=r.length>2&&hd(r)>1e-9?r:null;return{inside:i,outside:i?n:[e]}}var _d=class{surface;lift;positions=[];normals=[];index=[];constructor(e,t=0){this.surface=e,this.lift=t}point(e,t){let n=8e-4,r=this.surface,i=r(e,t),a=r(e-n,t),o=r(e+n,t),s=r(e,t-n),c=r(e,t+n),l=o[0]-a[0],u=o[1]-a[1],d=o[2]-a[2],f=c[0]-s[0],p=c[1]-s[1],m=c[2]-s[2],h=u*m-d*p,g=d*f-l*m,_=l*p-u*f,v=Math.hypot(h,g,_)||1;h/=v,g/=v,_/=v;let y=this.lift;this.positions.push(i[0]+h*y,i[1]+g*y,i[2]+_*y),this.normals.push(h,g,_)}add(e){let t=this.positions.length/3;for(let[t,n]of e)this.point(t,n);for(let n=1;n<e.length-1;n++)this.index.push(t,t+n,t+n+1)}geometry(){let e=new ke;return e.setAttribute(`position`,new g(this.positions,3)),e.setAttribute(`normal`,new g(this.normals,3)),e.setAttribute(`uv`,new g(new Float32Array(this.positions.length/3*2),2)),e.setIndex(this.index),e}};function vd(e,t){let n=[];for(let r=0;r<e.length-1;r++)for(let i=0;i<t.length-1;i++)n.push([[e[r],t[i]],[e[r+1],t[i]],[e[r+1],t[i+1]],[e[r],t[i+1]]]);return n}function yd(e,t,n=[]){for(let r of e){if(hd(r)<1e-9)continue;let e=[r];for(let{shape:t,panel:r}of n){let n=[];for(let i of e){let{inside:e,outside:a}=gd(i,t);e&&r?.add(e),n.push(...a)}e=n}if(t)for(let n of e)t.add(n)}}function bd(e,t,n){return Array.from({length:n+1},(r,i)=>e+(t-e)*i/n)}function xd(e,t,n){let r=[],i=[],a=e.length;for(let o=0;o<a;o++){let[s,c]=[e[o],e[(o+1)%a]];if(Math.hypot(c[0]-s[0],c[1]-s[1])<1e-6)continue;let l=r.length/3;r.push(...t(...s),...t(...c),...n(...c),...n(...s)),i.push(l,l+1,l+2,l,l+2,l+3)}let o=new ke;return o.setAttribute(`position`,new g(r,3)),o.setIndex(i),o.computeVertexNormals(),o.setAttribute(`uv`,new g(new Float32Array(r.length/3*2),2)),o}function Sd(e,t){let n=e.length;return e.map((r,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n];Math.hypot(a[0]-r[0],a[1]-r[1])<1e-6&&(a=e[(i+n-2)%n]),Math.hypot(o[0]-r[0],o[1]-r[1])<1e-6&&(o=e[(i+2)%n]);let s=o[0]-a[0],c=o[1]-a[1],l=Math.hypot(s,c)||1;return s/=l,c/=l,[r[0]+c*t,r[1]-s*t]})}function Cd(e,t,n){let r=new j(n,t);return e.add(r),r}var wd=1.426,Td=9.755,Ed=2.3,Dd=.415,Od=[-7.5,-2.5,2.5,7.5],kd=[-5,0,5],Ad=.64,jd=12,Md=Hs?4:6,Nd=G(0xc6c8c4,.3,.8),Pd=G(0xd6d8d3,.4,.6),Fd=G(0xdadcd8,.2,.9),Id=G(7633530,.5,.6),Ld=G(9278097,.4,.7),Rd=G(1382682,.6,0),zd=G(0xe3e1d4,.3,.1),Bd=G(0xd9d5c9,.5,0),Vd=G(0xcfc8bb,.4,0),Hd=G(0xe6e3da,.6,0),Ud=G(0xdf5412,.4,.1),Wd=G(2829614,.7,.4),Gd=G(3881528,.8,.4),Kd=G(0xa9aca8,.6,.3),qd=G(724238,.1,.2),Jd=G(0xb7ab97,.5,0),Yd=G(0xc8bda9,.4,0),Xd=G(9406330,.6,0),Zd=G(0xf0b90f,.5,0),Qd=[G(0x9c4a35,.9,0),G(9716527,.9,0),G(0xa2503a,.9,0)],$d=[G(3497082,.9,0),G(3101808,.9,0),G(3958148,.9,0)],ef=G(0xb9b4a6,.7,0),tf=G(0xf4f1e6,.4,0),nf=G(0xd9d2c2,.3,0),rf=G(0xfff6df,.5,0,1.9),af=G(0xffefc5,.2,.2,6.3),of=G(0xb9bdb9,.1,.5),sf=G(0xcb2208,.2,.2,3),cf=G(5902088,.2,.2),lf=G(0x9fd6c9,.4,0,.9),uf=new l({color:7438461,roughness:.05,metalness:.6,transparent:!0,opacity:.3,depthWrite:!1});uf.userData.finish=`glass`;var df=e=>e>1.2?.026-.058*((e-1.2)/1.1)**2:e<.3?.026-.034*((.3-e)/.5)**2:.026,ff=e=>(t,n)=>[t,n,df(n)-e],pf=e=>(t,n)=>[-t,n,df(n)-e],mf=(e,t)=>[-e,t,-.078],hf=e=>e.map(([e,t])=>[-e,t]).reverse(),gf=Hs?2:3,_f=e=>pd(e-.65,.02,e+.65,1.95,.045,1),vf=e=>pd(e-.212,.88,e+.212,1.8,.085,gf),yf=e=>[pd(e-1.14,.82,e+.35,1.84,.085,gf),pd(e+.42,.82,e+1.14,1.84,.085,gf)],bf=e=>pd(e*8.975-.4,.82,e*8.975+.4,1.84,.085,gf),xf=(e,t)=>[[-12,e],[12,e],[12,t],[-12,t]];function Sf(){let e=[-9.755,Td];for(let t of Od)e.push(t-.72,t+.72);for(let t of kd)e.push(t-1.2,t+1.2);return e.sort((e,t)=>e-t)}var Cf=vd(Sf(),[-.2,.05,.3,1.2,1.6,1.95,Ed]),wf=vd(Sf(),[.02,2]);function Tf(){let e=[...kd.flatMap(yf),bf(-1),bf(1)],t=Od.map(_f),n=new _d(ff(0)),r=new _d(ff(0)),i=new _d(ff(.03)),a=new _d(ff(0),.004),o=new _d(ff(0),.005);yd(Cf,n,[...e.map(e=>({shape:e,panel:i})),...t.map(e=>({shape:e})),...e.map(e=>({shape:Sd(e,.024),panel:a})),...t.map(e=>({shape:Sd(e,.03),panel:o})),{shape:xf(.35,.57),panel:r},{shape:xf(2.185,2.225),panel:r}]);let s=new _d(mf),c=new _d(mf,.006),l=new _d(mf,.006);yd(wf,s,[...e.map(e=>({shape:hf(e)})),...t.map(e=>({shape:hf(e)})),...e.map(e=>({shape:Sd(hf(e),.034),panel:c})),...t.map(e=>({shape:Sd(hf(e),.028),panel:l}))]);let u=(e,t)=>[e,t,-.078],d=[[Nd,n.geometry()],[Ud,r.geometry()],[uf,i.geometry()],[Rd,a.geometry()],[Fd,o.geometry()],[Bd,s.geometry()],[Pd,c.geometry()],[Pd,l.geometry()]];for(let t of e)d.push([Rd,xd(t,ff(0),ff(.034))],[Pd,xd(t,ff(.034),u)]);for(let e of t)d.push([Rd,xd(e,ff(0),ff(.033))],[Pd,xd(e,ff(.069),u)]);let f=bd(0,1,Hs?6:8),p=new _d((e,t)=>{let n=Math.cos(t*Math.PI/2),r=Math.sin(t*Math.PI/2),i=2/2.6;return[e,Ed+Dd*Math.max(0,r)**i,-1.426+(wd+df(Ed))*Math.max(0,n)**i]});yd(vd([-9.755,Td],f),p);let m=new _d((e,t)=>{let n=Math.cos(t*Math.PI/2),r=Math.sin(t*Math.PI/2);return[-e,1.99+.26*Math.max(0,r)**.72,-1.426+1.3479999999999999*Math.max(0,n)**.72]});return yd(vd([-9.7,9.7],f),m),d.push([Kd,p.geometry()],[Hd,m.geometry()]),d}function Ef(e){let t=.325*e,n=vf(t),r=[[t-.32,.03],[t+.32,.03],[t+.32,1.94],[t-.32,1.94]],i=vd([t-.33,t+.33],[.03,.3,1.2,1.6,1.95]),a=new _d(ff(.034)),o=new _d(ff(.034)),s=new _d(ff(.034),.004),c=new _d(ff(.05));yd(i,null,[{shape:n,panel:c},{shape:Sd(n,.022),panel:s},{shape:Df(r),panel:o},{shape:r,panel:a}]);let l=new _d(pf(.066)),u=new _d(pf(.066),.001),d=new _d(pf(.066),.004),f=e>0?-.034:.006;return yd(vd([-t-.33,-t+.33],[.03,1.2,1.95]),null,[{shape:hf(n)},{shape:Sd(hf(n),.022),panel:d},{shape:[[f,.03],[f+.028,.03],[f+.028,1.94],[f,1.94]],panel:u},{shape:hf(r),panel:l}]),[[Nd,a.geometry()],[Ud,o.geometry()],[Rd,s.geometry()],[uf,c.geometry()],[Pd,l.geometry()],[Zd,u.geometry()],[Rd,d.geometry()],[Rd,xd(n,ff(.034),ff(.066))],[Pd,xd([...r].reverse(),ff(.034),ff(.066))]]}function Df(e){let t=e.map(e=>e[0]),n=Math.min(...t),r=Math.max(...t);return[[n,.35],[r,.35],[r,.57],[n,.57]]}var Of=new Map;function kf(e,t,n,r,i,a,o,s,c,l=0){let u=[a,o,s,c].join(`/`),d=Of.get(u);if(!d){let e=[],t=[],n=[],r=[a/2,o/2,s/2],i=(n,i)=>{for(let a=0;a<3;a++)e.push(i[a]*(r[a]-(a===n?0:c))),t.push(a===n?i[a]:0);return e.length/3-1},l=new Map,f=[-1,1].flatMap(e=>[-1,1].flatMap(t=>[-1,1].map(n=>[e,t,n])));for(let e=0;e<3;e++)for(let t of f)l.set(e+t.join(),i(e,t));let p=t=>{let r=t.map(([e,t])=>l.get(e+t.join())),i=t=>new M().fromArray(e,r[t]*3),a=i(1).sub(i(0)).cross(i(2).sub(i(0))).dot(i(0).add(i(2)))>0;for(let e=1;e<r.length-1;e++)n.push(r[0],a?r[e]:r[e+1],a?r[e+1]:r[e])},m=(e,t,n,r,i,a)=>{let o=[0,0,0];return o[e]=a,o[t]=r,o[n]=i,o};for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3;for(let r of[-1,1])p([[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a])=>[e,m(e,t,n,i,a,r)]));for(let r of[-1,1])for(let i of[-1,1])p([[t,m(e,t,n,r,i,-1)],[t,m(e,t,n,r,i,1)],[n,m(e,t,n,r,i,1)],[n,m(e,t,n,r,i,-1)]])}for(let e of f)p([[0,e],[1,e],[2,e]]);d=new ke,d.setAttribute(`position`,new g(e,3)),d.setAttribute(`normal`,new g(t,3)),d.setAttribute(`uv`,new g(new Float32Array(e.length/3*2),2)),d.setIndex(n),Of.set(u,d)}let f=Cd(e,t,d);f.position.set(n,r,i),f.rotation.x=l}var Af=new Map;function jf(e,t,n){let r=n.join();if(!Af.has(r)){let e=new Me(n.map(([e,t])=>new M(0,e,t)),!1,`catmullrom`,.3);Af.set(r,new oe(e,Hs?5:8,.0165,Hs?5:7))}Cd(e,Fd,Af.get(r)).position.x=t}function Mf(e,t,n,r,i){let a=new _d((e,t)=>[r+i/2,t,-e]),o=new _d((e,t)=>[r-i/2,t,e]);a.add(n),o.add(hf(n)),Cd(e,t,a.geometry()),Cd(e,t,o.geometry()),Cd(e,t,xd([...n].reverse(),(e,t)=>[r+i/2,t,-e],(e,t)=>[r-i/2,t,-e]))}var Nf=(()=>{if(Hs)return new ie(.055,.008,5,3).rotateZ(Math.PI/2);let e=[];for(let t=0;t<3;t++)for(let n of[-.26,0,.26]){let r=Math.PI/2+t*Math.PI*2/3+n,i=n?.0565:.06;e.push(new M(i*Math.cos(r),i*Math.sin(r),0))}return new oe(new Me(e,!0,`catmullrom`,.35),9,.0078,4,!0)})();function Pf(){let e=((e,t,n)=>K(e,t,r=>{J(r,`#0b1010`,0,0,e,t),n(r);for(let n=0;n<e;n+=4)J(r,`#0403028c`,n,0,1,t);for(let n=0;n<t;n+=4)J(r,`#04030277`,0,n,e,1)},1.65))(800,140,e=>{J(e,`#ce4611`,11,10,284,120),Y(e,`ด่วน`,152,62,75,`white`),Y(e,`ขบวนพิเศษ`,151,112,30,`white`),Y(e,`ศูนย์ข้อมูล`,550,54,72,`#fff2c9`,700,void 0,465),Y(e,`ปลายทาง`,544,112,33,`#ffedcc`)}),t=K(256,160,e=>{J(e,`#fffaf2`,0,0,256,160),J(e,`#2c576d`,0,0,256,60),Y(e,`ที่นั่งพิเศษ`,128,33,47,`#fffaf2`),Y(e,`โปรดเอื้อเฟื้อ`,128,83,26);for(let t=0;t<4;t++)J(e,`#245470`,18+t*57,105,49,49,7),Y(e,`♿`,42+t*57,132,31,`white`)}),n=K(256,88,e=>{J(e,`#111517`,0,0,256,88),Y(e,`๑๗๑๘`,128,45,62,`#fc7d32`)},1.65),r=K(128,160,e=>{J(e,`#fdfbf2`,0,0,128,160,10),J(e,`#d5281c`,0,0,128,42,10),J(e,`#d5281c`,0,20,128,22),Y(e,`ระวัง`,64,23,31,`white`),J(e,`#f0b90f`,20,52,88,60,6),J(e,`#3a3f41`,26,58,34,48,4),J(e,`#3a3f41`,68,58,34,48,4),Y(e,`ประตูปิด`,64,134,28,`#1c2224`)}),i=K(512,128,e=>{J(e,`#f7f7f1`,0,0,512,128),J(e,`#d9480f`,0,0,132,128),Y(e,`ถัดไป`,66,40,34,`white`),Y(e,`Next`,66,88,28,`white`,600),Y(e,`ศูนย์ข้อมูล`,318,48,62,`#14202a`,700,void 0,350),Y(e,`Datacenter`,318,102,30,`#3a4a55`,600)},.75),a=K(512,128,e=>{J(e,`#10202b`,0,0,512,128),J(e,`#dfe6e4`,36,58,440,9),J(e,`#ee6a22`,36,58,146,9),[`ห้าแยก`,`หมอชิต`,`สะพานควาย`,`ศูนย์ข้อมูล`].forEach((t,n)=>{let r=36+n*146.6;e.fillStyle=n===1?`#ffcf47`:`#ffffff`,e.beginPath(),e.arc(r,62,n===1?14:10,0,7),e.fill(),Y(e,t,Math.max(48,Math.min(452,r)),n%2?101:26,25,`white`,600)})},.75),o=(e,t,n,r,i)=>K(512,256,a=>{let o=a.createLinearGradient(0,0,512,256);o.addColorStop(0,e),o.addColorStop(1,t),a.fillStyle=o,a.fillRect(0,0,512,256),a.fillStyle=`#ffffff22`;for(let e=0;e<5;e++)a.beginPath(),a.arc(420+e*9,58+e*11,96-e*16,0,7),a.fill();Y(a,n,240,96,72,`white`,700,void 0,440),Y(a,r,240,160,34,`#fff6dc`,600,void 0,440),J(a,`#ffffffe6`,0,204,512,52),Y(a,i,256,231,27,`#1b262c`,600,void 0,480)});return{destination:e,notice:t,number:n,mind:r,next:i,route:a,posters:[o(`#0d5c63`,`#44a1a0`,`เที่ยวสวนรถไฟ`,`ปั่นจักรยานรับลมเช้า`,`เดินจากสถานี 10 นาที`),o(`#8f2d1b`,`#e07a2f`,`กาแฟเย็นหมอชิต`,`หอมเข้มทุกเที่ยวรถ`,`พบกันที่ตู้กดบนชานชาลา`),o(`#233a73`,`#7a6fd0`,`คืนดูดาว ๒๑๒๖`,`นิทรรศการหลุมดำ`,`ปลายชานชาลาทั้งสองด้าน`),o(`#26533a`,`#8fae3c`,`ตลาดต้นไม้จตุจักร`,`ไม้ใบ ไม้น้ำ กล้วยไม้`,`เปิดทุกวันพุธและพฤหัส`)]}}function Ff(e,t,n){let r=X(e,0,0,t);for(let e of[-1,1]){let t=e*1.05;if(W(r,Gd,-.8,-.68,t,.8,-.68,t,.075,8),n)for(let e of[-1,1]){W(r,Id,e*.515,-.68,t,e*.64,-.68,t,.416,24),W(r,Fd,e*.5,-.68,t,e*.515,-.68,t,.445,24),W(r,Gd,e*.638,-.68,t,e*.646,-.68,t,.31,20),W(r,Wd,e*.646,-.68,t,e*.7,-.68,t,.12,12),U(r,Gd,e*.96,-.67,t,.22,.27,.33,.05),W(r,Id,e*1.07,-.67,t,e*1.095,-.67,t,.1,12);for(let n=0;n<4;n++)W(r,Wd,e*.96,-.52+.045*n,t,e*.96,-.498+.045*n,t,.085,8)}else for(let e of[-1,1])W(r,Id,e*.515,-.68,t,e*.64,-.68,t,.416,14)}for(let e of[-1,1])H(r,Gd,e*.96,-.43,0,.17,.15,2.5),n&&(U(r,Gd,e*.96,-.57,0,.17,.2,1,.05),W(r,Rd,e*.9,-.36,0,e*.9,-.2,0,.25,18),W(r,Id,e*1.05,-.47,-.42,e*1.05,-.24,.38,.03,8));H(r,Gd,0,-.42,0,1.9,.16,.46)}function If(e,t,n){H(e,Wd,0,-.1,0,2.6,.2,19.4);for(let t of[-1,1])H(e,Gd,t*1.36,-.25,0,.08,.14,19.4);for(let t of[-6.67,6.67])Ff(e,t,n);let r=[[-3.75,1.5,.5],[-1.95,1.6,.6],[0,1.9,.52],[2.05,1.7,.6],[3.8,1.3,.44]];for(let i of[-1,1])for(let[a,[o,s,c]]of r.entries()){let r=-.26-c/2,l=i*1.02;if(H(e,(a+t)%2?Id:Gd,l,r,o,.6,c,s),n){if(H(e,Wd,l+i*.302,r,o,.008,c*.76,s*.86),(a+t)%2)for(let t=0;t<5;t++)H(e,Id,l+i*.309,r-c*.27+t*c*.135,o,.012,.02,s*.74,0,0,i*.5);else{H(e,Gd,l+i*.306,r,o,.012,c*.62,s*.74);for(let t of[-1,1])H(e,Fd,l+i*.314,r+c*.2,o+t*s*.3,.012,.05,.028)}}}for(let t of[-.25,.28])W(e,Id,t,-.52,-2.7,t,-.52,2.2,.16,14);for(let t of[-1,1])W(e,Rd,t*.62,-.24,-9.6,t*.62,-.24,9.6,.026,6)}function Lf(e,t,n){if(U(e,Pd,0,2.79,0,1.86,.24,4.7,.07),H(e,Id,0,2.912,0,1.62,.02,4.4),n)for(let t of[-1.35,1.35]){W(e,Wd,0,2.915,t,0,2.93,t,.52,24),W(e,Gd,0,2.93,t,0,2.938,t,.13,12);for(let n=0;n<4;n++)H(e,Id,0,2.936,t,1.02,.007,.014,0,n*Math.PI/4)}if(n)for(let t of[-1,1])for(let n=-9;n<=9;n++)H(e,Wd,t*.925,2.785,n*.225,.02,.13,.15);for(let t of[-7.4,7.4])U(e,Kd,0,2.72,t,.7,.09,.95,.03);if(W(e,Wd,.52,2.705,-9.4,.52,2.705,9.4,.022,6),t){for(let t of[-1,1])for(let n of[5.05,6.55])for(let r=0;r<4;r++)W(e,nf,t*.62,2.68+r*.034,n,t*.62,2.7+r*.034,n,r%2?.06:.045,10);for(let t of[-1,1])H(e,Gd,t*.62,2.835,5.8,.06,.05,1.75);for(let t of[5.05,6.55])H(e,Gd,0,2.835,t,1.3,.05,.06);W(e,Gd,-.28,2.87,6.5,.28,2.87,6.5,.05,10),W(e,Gd,0,2.88,6.5,0,3.42,5.32,.045,10);for(let t of[-1,1])W(e,Gd,t*.08,3.42,5.32,t*.42,3.93,6.16,.022,8);W(e,Id,.1,2.86,6.2,.05,3.38,5.24,.014,6),W(e,Gd,-.12,3.42,5.32,.12,3.42,5.32,.04,10);for(let t of[-1,1]){W(e,Wd,-.5,3.97,6.16+t*.14,.5,3.97,6.16+t*.14,.02,8);for(let n of[-1,1])W(e,Wd,n*.5,3.97,6.16+t*.14,n*.79,3.86,6.16+t*.14,.018,8)}for(let t of[-1,1])W(e,Gd,t*.42,3.945,6,t*.42,3.945,6.32,.018,6)}}function Rf(e,t,n,r,i,a=[-1,1]){let o=n*.448;if(H(e,Id,t,.2,-.235,o,.3,.29),H(e,Wd,t,.1,-.383,o-.1,.06,.006),H(e,Pd,t,.365,-.335,o,.03,.47),!i)kf(e,r[0],t,.42,-.345,o,.095,.47,.035,.05),kf(e,r[0],t,.69,-.165,o,.44,.085,.034,.14);else{for(let i=0;i<n;i++){let a=t+(i-(n-1)/2)*.448,o=r[i%r.length];kf(e,o,a,.425,-.348,.444,.1,.472,.036,.05),kf(e,o,a,.69,-.168,.444,.45,.09,.034,.14),kf(e,o,a,.8,-.18,.36,.17,.09,.034,.14)}for(let n of a){let r=t+n*(o/2+.03);Mf(e,Vd,pd(.1,.31,.585,1.27,.15,4),r,.032),Mf(e,uf,pd(.12,1.27,.5,1.6,.05,2),r,.01),jf(e,r,[[.4,-.6],[1.18,-.62],[1.6,-.52],[2.12,-.5]])}n>4&&jf(e,t,[[.4,-.58],[1.08,-.645],[1.7,-.53],[2.15,-.5]]);for(let n of[-.14,-.2,-.26,-.32])W(e,Fd,t-o/2,1.89,n,t+o/2,1.89,n,.006,6);W(e,Fd,t-o/2,1.905,-.385,t+o/2,1.905,-.385,.014,8);for(let n of[-1,0,1])H(e,Pd,t+n*(o/2-.02),1.878,-.235,.022,.014,.31)}}function zf(e,t,n,r,i,a){for(let t of kd)Rf(e,t,7,Qd,n);for(let t of[-1,1])t!==r&&Rf(e,t*8.96,3,$d,n,[-t]);H(e,rf,0,2.236,-.8,19.1,.014,.15);for(let t of[-1,1])H(e,Pd,0,2.236,-.8+t*.085,19.1,.02,.016);if(n){W(e,Fd,-9.35,1.985,-.66,9.35,1.985,-.66,.0145,8);for(let t=-8.75;t<9;t+=2.5)W(e,Fd,t,1.985,-.66,t,2.24,-.66,.011,6);for(let t of kd)for(let n=-4;n<=4;n++){let r=t+n*.36;H(e,ef,r,1.985,-.66,.034,.04,.036),H(e,ef,r,1.875,-.66,.022,.2,.006);let i=new j(Nf,tf);i.position.set(r,1.73,-.66),e.add(i)}for(let n of Od)U(e,Bd,n,2.055,-.155,1.34,.165,.115,.02),H(e,qd,n,2.055,-.2135,1.24,.128,.004),In(e,t.next,n+.31,2.055,-.217,.5,.118,Math.PI),In(e,t.route,n-.31,2.055,-.217,.5,.118,Math.PI);for(let[n,r]of kd.entries())for(let o of[-1,1])In(e,t.posters[(n+i+ +(o>0)+(a>0?2:0))%4],r+o*.72,2.025,-.105,.66,.2,Math.PI,.33)}}function Bf(e,t,n){let r=pd(-.44,.02,.44,1.95,.06,4),i=t>0?(e,t)=>[-e,t,9.7]:(e,t)=>[e,t,-9.7],a=t>0?(e,t)=>[e,t,Td]:(e,t)=>[-e,t,-9.755],o=vd(bd(-1.36,1.36,4),[.02,1,2.02,2.26]),s=new _d(i),c=new _d(i,.006);yd(o,s,[{shape:r},{shape:Sd(r,.05),panel:c}]),Cd(e,Bd,s.geometry()),Cd(e,Pd,c.geometry());let l=new _d(a);yd(vd([-1.426,-.7,0,.7,wd],[-.2,.9,Ed]),l,[{shape:r}]);let u=[[-1.426,Ed],[wd,Ed]];for(let e=1;e<12;e++){let t=e/12*Math.PI,n=2/2.6,r=Math.cos(t);u.push([wd*Math.sign(r)*Math.abs(r)**n,Ed+Dd*Math.sin(t)**n])}if(l.add(u),Cd(e,Id,l.geometry()),Cd(e,Pd,xd(r,a,t>0?(e,t)=>[e,t,9.7]:(e,t)=>[-e,t,-9.7])),n){for(let n=0;n<5;n++){let r=t*(9.77+n*.05),i=n%2?.035:0;for(let t of[-1,1])H(e,Rd,t*(.53-i/2),1.03,r,.13-i,2.12-i,.03);H(e,Rd,0,2.04-i/2,r,1.18-i,.13-i,.03)}for(let n of[-1,1])H(e,Wd,n*.462,1,t*9.88,.012,1.98,.26);H(e,Wd,0,1.985,t*9.88,.94,.012,.26),H(e,Id,0,.004,t*9.88,.92,.02,.27)}}var Vf=null,Hf=new Map;function Uf(e,t,n,r){let i=n<Md,a=n===0?1:n===jd-1?-1:0;If(e,n,i),Lf(e,n%3==2,i),H(e,Jd,0,.006,0,2.7,.028,19.4),H(e,Yd,0,.0215,0,.92,.003,19.4);for(let o of[-1,1]){let s=X(e,o*wd,0,0,o*Math.PI/2),c=-a*o;for(let[e,t]of Vf??=Tf())Cd(s,e,t);for(let n of Od){for(let a of[-1,1]){let c=X(o<0?s:X(t[a===1?0:1],wd,0,e.position.z,Math.PI/2),n,0,0);Hf.has(a)||Hf.set(a,Ef(a));for(let[e,t]of Hf.get(a))Cd(c,e,t);H(c,Rd,.004*a,.985,-.024,.012,1.9,.036),i&&(U(c,Id,.1*a,1.02,-.011,.034,.13,.012,.005),In(c,r.mind,.325*a,1.12,-.0165,.115,.144),In(c,r.mind,.325*a,1.12,-.028,.115,.144,Math.PI))}H(s,Fd,n,.017,-.03,1.29,.012,.1),H(s,Zd,n,.0225,-.115,1.29,.003,.045),H(s,Xd,n,.0218,-.34,1.29,.003,.4),H(s,Id,n,1.994,.028,1.42,.014,.034),U(s,qd,n,2.085,.03,.062,.12,.03,.01),H(s,G(0xe2743a,.3,.1),n,2.104,.047,.04,.05,.006),i&&H(s,Bd,n,1.99,-.13,1.32,.03,.11)}for(let e of[.655,.69])H(s,Ld,0,e,.0263,19.46,.0045,.001);for(let e of[...kd.map(e=>e+.385)])H(s,qd,e,1.33,-.004,.072,1.02,.04);if(U(s,qd,5,2.02,.01,1.16,.235,.03,.012),In(s,r.destination,5,2.02,.0265,1.1,.193),In(s,r.notice,-8.975,.95,.003,.3,.1875),In(s,r.notice,-8.975,.95,-.03,.3,.1875,Math.PI),In(s,K(128,128,e=>{J(e,`#383f42`,0,0,128,128),Y(e,String(n+1),64,66,95,`#fffff8`)}),8.345,1.9,.0135,.18,.18),zf(s,r,i,c,n,o),a)for(let e of[8.24,9.47])W(s,Fd,c*e,.62,.075,c*e,1.78,.06,.013,8)}if(i){for(let t of[-.17,.17])H(e,Wd,t,2.249,0,.05,.004,19);for(let t=0;t<7;t++){let i=-7.5+t*2.5;for(let a of[-1,1])In(e,r.posters[(t+n+ +(a>0))%4],0,2.035,i+a*.006,.76,.38,a>0?0:Math.PI);H(e,Pd,0,2.232,i,.8,.018,.03),H(e,Pd,0,1.842,i,.76,.008,.016)}}for(let t of[-1,1])t===a?Wf(e,t):Bf(e,t,!0);a&&qf(e,n===0,r)}function Wf(e,t){let n=t*8.2,r=t>0?(e,t)=>[-e,t,n]:(e,t)=>[e,t,n],i=t>0?(e,t)=>[e,t,n+.05]:(e,t)=>[-e,t,n-.05],a=[pd(-1.02,1,-.44,1.75,.05,3),pd(-.28,.9,.28,1.8,.05,3),pd(.44,1,1.02,1.75,.05,3)],o=vd(bd(-1.35,1.35,4),[.02,1,2,2.26]);for(let[t,n]of[[r,Bd],[i,Id]]){let s=new _d(t),c=new _d(t,-.02);yd(o,s,a.map(e=>({shape:t===i?hf(e):e,panel:c}))),Cd(e,n,s.geometry()),t===r&&Cd(e,uf,c.geometry())}for(let i of a)Cd(e,Rd,xd(i,r,t>0?(e,t)=>[-e,t,n+.05]:(e,t)=>[e,t,n-.05]))}var Gf=wd+df(Ed);function Kf(e,t){let n=Math.abs(e),r=t<=Ed?n/(wd+df(t)):((n/Gf)**2.6+((t-Ed)/Dd)**2.6)**(1/2.6);return(t>.95?.46-.17*(t-.95):t<.1?.46-.22*(.1-t):.46)*Math.max(0,1-Math.min(1,r)**5)**.2}function qf(e,t,n){let r=X(e,0,0,t?Td:-9.755,t?0:Math.PI),i=(e,t)=>[e,t,Kf(e,t)],a=[0,.22,.42,.58,.71,.81,.88,.93,.965,.988,1],o=[...a.slice(1).reverse().map(e=>-e),...a],s=[],c=[-.2,0,.1,.3,.55,.75,.95,1.15,1.4,1.65,1.9,2.1,Ed];for(let e=0;e<c.length-1;e++)for(let t=0;t<o.length-1;t++){let n=wd+df(c[e]),r=wd+df(c[e+1]);s.push([[o[t]*n,c[e]],[o[t+1]*n,c[e]],[o[t+1]*r,c[e+1]],[o[t]*r,c[e+1]]])}let l=[0,.25,.45,.62,.76,.87,.95,1],u=(e,t)=>[e*Gf,Ed+t*Dd*Math.max(0,1-Math.abs(e)**2.6)**(1/2.6)];for(let e=0;e<l.length-1;e++)for(let t=0;t<o.length-1;t++)s.push([u(o[t],l[e]),u(o[t+1],l[e]),u(o[t+1],l[e+1]),u(o[t],l[e+1])]);let d=new _d(i),f=new _d(i),p=new _d(i),m=new _d(i,-.012),h=new _d(i,.003),g=pd(-1.11,1,1.11,1.98,.12,6);yd(s,d,[{shape:g,panel:m},{shape:Sd(g,.018),panel:h},{shape:pd(-1.265,.9,1.265,2.46,.24,6),panel:p},{shape:xf(.3,.62),panel:f},{shape:xf(.665,.69),panel:f}]),Cd(r,zd,d.geometry()),Cd(r,Ud,f.geometry()),Cd(r,qd,p.geometry()),Cd(r,uf,m.geometry()),Cd(r,Rd,h.geometry()),Cd(r,qd,xd(g,i,(e,t)=>[e,t,Kf(e,t)-.05]));let _=(e,t,n=.012)=>Kf(e,t)+n;In(r,n.destination,.27,2.215,_(.27,2.215,.022),1.1,.193,0,-.19),In(r,n.number,-.62,2.215,_(-.62,2.215,.02),.4,.1375,0,-.19);for(let e of[-1,1]){for(let n of[0,1]){let i=e*(.985+.13*n),a=2.215,o=_(i,a,0);W(r,Fd,i,a,o-.03,i,a,o+.012,.055,16),W(r,t?af:of,i,a,o,i,a,o+.017,.046,16)}let n=.81,i=e*.98,a=_(i,n,0);U(r,qd,i,n,a,.36,.085,.03,.014,0,e*.09),H(r,t?cf:sf,i,n,a+.012,.31,.042,.012,0,e*.09);for(let[t,n]of[[-.18,.28],[.28,.62],[.62,.9]])W(r,Rd,e*.4,t,_(e*.4,t,-.002),e*.4,n,_(e*.4,n,-.002),.0045,4);W(r,Fd,e*1.2,.98,_(e*1.2,.98,.045),e*1.2,1.78,_(e*1.2,1.78,.045),.011,8);let o=e*.2,s=e*.78;W(r,Rd,o,.985,_(o,.985,.026),s,1.5,_(s,1.5,.03),.0085,6),W(r,Rd,s-e*.2,1.2,_(s,1.2,.014),s+e*.13,1.76,_(s,1.76,.014),.0085,6),xn(r,Wd,o,.98,_(o,.98,.02),.026,.026,.018)}let v=(e,t)=>[e,t,.4*Math.max(0,1-Math.min(1,Math.abs(e)/1.36)**4)**.25-.12*(-.2-t)],y=new _d(v);yd(vd(a.slice(1).reverse().map(e=>-e*1.36).concat(a.map(e=>e*1.36)),[-.64,-.42,-.2]),y,[{shape:pd(-.4,-.8,.4,-.3,.08,3)}]),Cd(r,Id,y.geometry()),Cd(r,Id,xd(pd(-.4,-.8,.4,-.3,.08,3),v,(e,t)=>[e,t,v(e,t)[2]-.06])),H(r,Wd,0,-.42,-.2,2.4,.4,.3),U(r,Gd,0,-.5,.26,.3,.3,.52,.04),U(r,Id,0,-.5,.53,.36,.36,.06,.03),W(r,Wd,.07,-.47,.55,.07,-.47,.62,.075,14),H(r,Gd,-.09,-.52,.57,.1,.17,.05);for(let e of[-1,1])W(r,Rd,e*.24,-.3,.3,e*.31,-.6,.42,.022,8),W(r,Rd,e*.31,-.6,.42,e*.26,-.72,.3,.022,8);U(r,Gd,0,.82,-.04,2.45,.2,.55,.05,.12),U(r,Wd,0,1,.16,2.3,.16,.18,.04);for(let e of[-.72,-.36,.4])H(r,lf,e,1,.062,.3,.12,.006,-.12);W(r,Wd,-.1,.9,-.16,-.1,1.05,-.2,.02,8),U(r,Rd,-.45,.5,-.78,.46,.1,.44,.04),U(r,Rd,-.45,.86,-1,.44,.62,.09,.04,-.1),W(r,Gd,-.45,.03,-.8,-.45,.48,-.8,.05,10)}async function Jf(e,t){let n=[new h,new h],r=Pf(),i=new h;for(let e=0;e<jd;e+=e<Md?2:jd){let t=new h;for(let i=e;i<jd&&(e>=Md||i<e+2);i++)Uf(X(t,0,0,-10-i*20),n,i,r);i.add(await Va(t))}let[a,o]=await Promise.all(n.map(Va));i.add(a,o),e.add(i);let s=new Map;return i.traverse(e=>{if(e instanceof j){e.castShadow=!1;let t=e.material;if(!s.has(t)){let e=t.clone();e.userData.finish===`paint`&&!e.userData.paintEmissive&&(e.userData.finish=`coach`),s.set(t,e)}e.material=s.get(t),e.material.transparent&&(e.renderOrder=2)}}),await Du([i]),Qu(i,t,!0),(e,t)=>{i.position.set(-5.99,0,e),a.position.z=-.64*t,o.position.z=Ad*t,xc.value=e,Sc.value=t}}function Yf(e,t){let n=wn(4338),r=2300,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n()*9-4.5,n()*3.4+.13,n()*108-54],e*3);let a=new E(1,1),o=new ae;o.index=a.index,o.attributes={position:a.attributes.position,uv:a.attributes.uv},o.setAttribute(`origin`,new _(i,3)),o.instanceCount=r;let s=B(0),c=B(t.position.clone().normalize()),l=B(t.shadow.matrix),u=t.shadow.map.depthTexture,d=Ve(`vec3`,`vDustShadowUV`),f=Ve(`float`,`vDustLight`),p=new et;p.transparent=!0,p.depthWrite=!1,p.blending=2,p.fog=!1,p.vertexNode=gt(()=>{let e=mt(`origin`,`vec3`),t=N(pt),n=s.mul(.45).add(t.mul(2.684)),r=e.add(P(jt(n).mul(.22),Xt(n.mul(1.5)).mul(.092),Xt(n.mul(.57)).mul(.46))),i=r.sub(It),a=vt(i),o=l.mul(Ue(r,1)).xyz;d.assign(P(o.x,o.y.oneMinus(),o.z));let u=N(.031).add(nn(R(0,ze(At(i),c)),9).mul(.65));f.assign(u.mul(L(3,10,a).oneMinus()).mul(L(.15,1.15,a)).mul(N(.7).add(Xt(n.mul(5)).mul(.3))));let p=Qt(N(3.6).div(R(.15,a)),1.3,6),m=yt.mul(qt.mul(Ue(r,1))),h=cn.xy.mul(p).mul(2).div(Lt).mul(m.w);return Ue(m.xy.add(h),m.z,m.w)})(),p.fragmentNode=gt(()=>{let e=L(0,.5,vt(an().sub(.5))).oneMinus(),t=I(u,d.xy).compare(d.z),n=e.mul(f).mul(t);return Ue(1,.821,.59,n)})();let m=new j(o,p);return m.frustumCulled=!1,e.add(m),e=>{s.value=e}}function Xf(e){let t=new ke;t.setAttribute(`position`,new g([0,0,-.051,-.015,.003,-.023,.015,.004,-.023,-.021,.009,.004,0,0,.004,.021,.008,.004,-.013,.01,.026,.012,.008,.026,0,.018,.042],3)),t.setIndex([0,1,4,0,4,2,1,3,4,2,4,5,3,6,4,4,7,5,6,8,4,4,8,7]),t.computeVertexNormals();let n=new l({side:2,roughness:.79});n.userData={organic:!0,finish:`windfall`};let r=wn(7884),a=os.flatMap(([e,t,n])=>Array.from({length:Math.ceil((n-t)*1.37)},()=>({x:e*(2.58+1.29*r()),z:t+.5+(n-t-1)*r(),phase:r(),speed:.056+r()*.116,span:.82+r()*2.67,size:.38+r()*.57}))),o=new re(t,n,a.length);o.instanceMatrix.setUsage(i),o.frustumCulled=!1,o.receiveShadow=!0;let s=[9598771,9015330,0xaa5b17,6190877,0xb4903a].map(e=>new fe(e));a.forEach((e,t)=>o.setColorAt(t,s[t%s.length])),e.add(o);let c=new Ce;return e=>{a.forEach(({x:t,z:n,phase:r,speed:i,span:a,size:s},l)=>{let u=(r+i*e)%1,d=u*37+r*100,f=Math.sin(1.48*e+n*.21);c.position.set(t-Math.sign(t)*a*u+.35*Math.cos(d*.76)+f*.34,(1-u)*5.2-.16+.11*Math.cos(d*1.29),n+.5*Math.sin(d*.81)-.76*u),c.rotation.set(d*1.22,.58*d,Math.sin(d)*1.37+f),c.scale.setScalar(s),c.updateMatrix(),o.setMatrixAt(l,c.matrix)}),o.instanceMatrix.needsUpdate=!0}}var{sin:Zf,cos:Qf,abs:$f,PI:ep}=Math;function tp(e){let t=wn(91147),n=(e,n)=>e+(n-e)*t(),r=[],i=[],a=[],o=[],s=new fe;function c(e,t,n,a,c=1,l=0,u=.95){return s.setHex(a),i.push(s.r*c,s.g*c,s.b*c),r.push(e,t,n),o.push(u,l),r.length/3-1}let u=new Map;function d(e,r,i){let o=Math.floor(r*2);for(let t=o-1;t<=o+1;t++){let n=u.get(t);if(n)for(let t of n){let n=Math.hypot(t.x-e,t.z-r)-t.r;i=Math.min(i,n*.97)}}if(i<.033)return 0;u.has(o)||u.set(o,[]),u.get(o).push({x:e,z:r,r:i});let s=6.28*t(),l=ds+n(.004,.014),d=[6328360,7973430,3702582,6722098,3439417,0x9fac2c][Math.floor(6*t())],f=c(e,l,r,0xadc454,.86,0,1.65),p=i>.074?42:15,m=n(.015,.07),h=n(.81,.99);for(let o=0;o<=p;o++){let u=s+(m+o/p*(2-2*m))*ep,g=t()<.026,_=i*(g?.85:n(.966,1.022)),v=l+i*(.047+.025*Zf(5*u)+.047*Qf(3*u)),y=Qf(u)*_,b=Zf(u)*_*h,x=c(e+.62*y,l+i*(o%3?.004:-.021),r+.62*b,d,o%3?.64:1.06);c(e+y,v,r+b,g?9988899:d,n(.83,1.4),0,.56),o>0&&a.push(f,x,x-2,x-2,x,x-1,x-1,x,x+1)}return i}function f(e,n,r,i,o,s){let l=t()>.47,u=o?l?0xfffbec:0xff9abf:l?0xfffdf4:0xffbc16,d=o?0:.26;for(let t=0;t<s;t++){let l=t*2.4,f=t/s,p=Qf(l)*i,m=Zf(l)*i,h=o?.21:.41,g=o?1-.49*f:1,_=i*(o?.32+.67*f:.32+.14*Qf(l)),v=c(e,n,r,0xffb910,.82,d);for(let t of[-1,1])c(e+p*g*.53+m*h*t,n+_*.36,r+m*g*.53-p*h*t,u,.85,d);c(e+p*g*.67,n+_*.26,r+m*g*.67,u,.62,d),c(e+p*g,n+_,r+m*g,u,1.48,d,.36),a.push(v,v+1,v+3,v,v+3,v+2,v+1,v+4,v+3,v+3,v+4,v+2)}let f=c(e,n+i*(o?.66:.29),r,0xffdf21,1.46,d);for(let t=0;t<=7;t++){let o=t*2*ep/7,s=c(e+.31*i*Qf(o),n+.13*i,r+.31*i*Zf(o),0xf19709,.95,d);t&&a.push(f,s,s-1)}}function p(e,r,i,a){let o=d(e,r,.101);o>.065&&f(e,ds+.019,r,o*n(.67,1.02),!0,19);let s=t()*6.28;for(let o=1;o<=i;o++){let c=Math.sqrt(o),l=s+o*2.399+n(-.3,.3),u=e+.153*Qf(l)*c*(a?1:.61),p=r+.219*Zf(l)*c,m=n(.052,.159)*(1-o/i*.57);if($f(u)>8.16||$f(u)<4.29+m)continue;let h=d(u,p,m);h>.052&&o>4&&t()>.927&&f(u,ds+.016,p,h*.65,!0,14)}}for(let e of[-1,1])for(let r=-53;r<53;r+=n(1.8,4.5))e<0&&r<-1.5||(p(e*n(7.08,7.74),r,21,!0),t()<.53&&p(e*n(4.49,4.95),r+1.36,13,!1));for(let[e,t]of[[-5.16,.2],[-6.96,1.06],[4.75,6.85],[6.94,3.33],[7.27,9.75]])p(e,t,18,!1);for(let e=0;e<1430;e++){let e=n(-4.17,4.17),t=n(-53,53),r=Ds(e,t);if(r>.014||r<-.41)continue;let i=n(.47,1.32);for(let r=0;r<7;r++){let r=e+n(-.16,.16),o=t+n(-.23,.23),s=n(.084,.267)*i,l=r+n(-.045,.045),u=c(r,0,o,3634977);c(r+.006,0,o+.003,5869840),c(l,s,o,9026337,.8,.26),c(l+.0025,s,o+.002,6657830,.8,.26),a.push(u,u+1,u+2,u+1,u+2,u+3),f(l,s,o,n(.011,.029)*i,!1,6)}}let m=new ke;m.setIndex(a),m.setAttribute(`position`,new g(r,3)),m.setAttribute(`uv`,new g(o,2)),m.setAttribute(`color`,new g(i,3)),m.computeVertexNormals();let h=new l({roughness:.56,vertexColors:!0,side:2});h.userData={organic:!0,sway:!0,finish:`pond`};let _=new j(m,h);_.castShadow=_.receiveShadow=!0,e.add(_)}function np(){let e=document.createElement(`canvas`);e.width=640,e.height=320;let t=e.getContext(`2d`);t.fillStyle=`#e7e7d7`,t.fillRect(0,0,640,320),t.strokeStyle=`#73969c4d`;for(let e=-10;e<=20;e++)for(let n=0;n<25;n++)t.beginPath(),t.ellipse(e*46+Math.sin(n*.23)*45,n*14,26,14,.68,0,Math.PI*2),t.stroke();t.fillStyle=`#bb5839`,t.fillRect(0,0,640,27),t.fillStyle=`#23222b`,t.font=`bold 41px MoChit,"Yu Gothic", sans-serif`,t.fillText(`ตั๋วโดยสาร`,30,80),t.font=`bold 55px MoChit,"Yu Gothic", sans-serif`,t.fillText(`หมอชิต → ศูนย์ข้อมูล`,30,164),t.font=`28px monospace`,t.fillText(`ใช้ได้ภายในวันออกตั๋ว`,30,226),t.fillText(`17:24:46     0427-00   สถานีหมอชิต`,30,286),t.beginPath(),t.arc(544,79,32,0,Math.PI*2),t.lineWidth=5,t.strokeStyle=t.fillStyle=`#b63e27`,t.stroke(),t.fillText(`ใช้`,530,88);let n=new we(e);return n.colorSpace=p,n.anisotropy=4,n}function rp(){let e=new E(1,.5,10,2),t=new ae;t.index=e.index,t.attributes=e.attributes;let n=wn(172446),r=new Float32Array(864);for(let e=0;e<216;e++){let t=(e%2?1:-1)*(1.39+1.83*n()),i=e*.5-52.5+n();r.set([t,i,n(),n()],e*4)}r.set([2.38,9.46,.78,.95],0),t.setAttribute(`seed`,new _(r,4)),t.instanceCount=216;let i=np(),a=Ve(`vec2`,`vTicketUV`),o=Ve(`vec3`,`vTicketLighting`),s=e=>{let t=Xt(e),n=jt(e);return Vt(n,t,t.negate(),n)},c=new et;return c.side=2,c.fog=!1,c.vertexNode=gt(()=>{let e=mt(`seed`,`vec4`),t=Q.field,n=Qt(e.y.sub(t.w).mul(.021),-.5,.64),r=t.x.sub(.86).sub(n.mul(.48)).sub(e.w.mul(2.16)),i=L(0,N(1.83).add(e.z.mul(1.7)),r),c=R(0,t.x.sub(Vc).add(n.mul(.37)).add(e.z.mul(.28))),l=e.z.mul(161).add(r.mul(N(.45).add(e.w.mul(.8)))),u=i.mul(N(.36).add(e.z.mul(2.29)).add(Xt(l).mul(.175))),d=R(0,u.sub(c.mul(c).mul(2.98))).toVar(),f=i.mul(L(0,.96,c).oneMinus()),p=P(e.x.add(f.mul(Xt(l).mul(.22).add(jt(l.mul(1.87)).mul(.13)))),d.add(.013),e.y.add(f.mul(jt(l).mul(.54).sub(r.mul(.275))))).toVar(),m=t.x.sub(5.12);sn(pt.equal(0),()=>{p.x.assign(e.x.add(Xt(m.mul(1.08)).mul(.286))),p.y.assign(N(.014).add(R(0,N(1.49).add(Xt(m.mul(.67)).mul(.45)).mul(L(0,1.46,r)).sub(c.mul(c).mul(2.98))))),p.z.assign(e.y.sub(m.mul(.117)).sub(R(0,m.sub(.97)).mul(.43))),d.assign(p.y.sub(.014))});let h=L(0,.53,r).mul(L(.24,1.16,c).oneMinus()).mul(L(.25,.69,tt(It,p))),g=L(0,.15,d),_=g.mul(Xt(l.mul(3)).mul(.34).add(.21)),v=P(cn.x,cn.y,_.mul(cn.x).mul(cn.x).add(cn.x.mul(cn.y).mul(g).mul(.078))).toVar(),y=P(_.mul(cn.x).mul(-2),cn.x.mul(g).mul(-.078),1).toVar(),b=s(l.mul(3).add(e.w.mul(7))).toVar(),x=s(N(-1.57).add(g.mul(N(1.37).add(Xt(l.mul(1.81)).mul(1.23))))).toVar(),S=s(l.add(e.z.mul(32))).toVar();sn(pt.equal(0),()=>{b.assign(s(N(.26).add(m.mul(.55)))),x.assign(s(N(-1.57).add(g.mul(N(1.42).add(Xt(m.mul(3.7)).mul(.29)))))),S.assign(s(N(.15).add(m.mul(.53)).add(R(0,m.sub(.85)).mul(1.47))))}),v.xy.assign(b.mul(v.xy)),y.xy.assign(b.mul(y.xy)),v.yz.assign(x.mul(v.yz)),y.yz.assign(x.mul(y.yz)),v.xz.assign(S.mul(v.xz)),y.xz.assign(S.mul(y.xz));let C=p.add(v.mul(N(.103).add(e.w.mul(.088))).mul(h)),w=At(P(.55,.29,-.8)),T=nn(V(ze(At(y),w)),2);return o.assign(P(.145,.287,.364).add(P(1.41,.51,.109).mul(T).mul(t.z)).mul(F(.4,1,g))),a.assign(an()),yt.mul(qt.mul(Ue(C,1)))})(),c.fragmentNode=gt(()=>{let e=I(i,a).rgb,t=P(.26,.29,.3).mul(N(.59).add(e.mul(.4))),n=Yt(Xe,e,t);return Ue(n.mul(o),1)})(),new j(t,c)}function ip(){let e=12e3,t=wn(516),n=new Float32Array(e*3);for(let r=0;r<e;r++)n.set([t()*21-10.5,t(),t()*122-59],r*3);let r=new E(1,1),i=new ae;i.index=r.index,i.attributes={position:r.attributes.position,uv:r.attributes.uv},i.setAttribute(`origin`,new _(n,3)),i.instanceCount=e;let a=Ve(`float`,`vEmberBright`),o=Ve(`float`,`vEmberSlant`),s=new et;return s.transparent=!0,s.blending=2,s.depthWrite=!1,s.fog=!1,s.vertexNode=gt(()=>{let e=mt(`origin`,`vec3`),t=Q.field,n=t.x,r=N(pt),i=r.mul(2.413),s=L(3.9,4.6,V(e.x)),c=n.sub(.78).sub(e.y.mul(3.42)),l=Qt(c.mul(.19),0,1),u=L(10.93,12.93,n),d=l.mul(l).mul(N(3).sub(l.mul(2))).add(u),f=e.y.mul(N(3.6).add(s.mul(15))).mul(d),p=P(e.x,f,e.z).add(d.mul(P(Xt(i.add(c)).mul(.43).add(u.mul(2.1)),jt(i.add(c.mul(.81))).mul(.26),Xt(i.add(c.mul(.65))).mul(.53).sub(n.mul(.232)).sub(u.mul(4))))),m=tt(p,It),h=N(.61).add(Xt(r.mul(.98).add(n.mul(1.22))).mul(.39)),g=t.y.mul(L(6,23,m).oneMinus()).mul(L(.21,1,m)).mul(L(.02,.49,f));a.assign(g.mul(h).mul(h).mul(N(1.14).add(e.y.mul(5.2)))),o.assign(N(1).sub(u.mul(.79)));let _=Qt(e.y.mul(37).add(7).div(R(m,.2)),3.1,26),v=yt.mul(qt.mul(Ue(p,1))),y=cn.xy.mul(_).mul(2).div(Lt).mul(v.w);return Ue(v.xy.add(y),v.z,v.w)})(),s.fragmentNode=gt(()=>{let e=an().sub(.5),t=vt(e),n=vt(e.mul(z(1,o))),r=L(.011,.129,n).oneMinus(),i=P(1,.283,.038).mul(zt(t.mul(-8)).mul(.24).add(r.mul(2.3)));return Ue(i,a.mul(L(.33,.5,t).oneMinus()))})(),new j(i,s)}function ap(e){let t=new h;for(let e of[rp(),ip()])e.frustumCulled=!1,t.add(e);return e.add(t),()=>t.visible=Q.seconds>.46&&Q.seconds<13.69}var op=new URLSearchParams(location.search),sp=op.get(`year`)===`2126`,cp=op.get(`perf`)===`1`,lp=fc(sp),up=Gs?Js(Gs):null;function dp(e){lp.progress(e),up?.progress(e)}async function fp(){let t=document.querySelector(`canvas`),n=new y,r=new x(61,innerWidth/innerHeight,.045,420);r.coordinateSystem=me,r._reversedDepth=!0;let i;try{i=new e({canvas:t,powerPreference:`high-performance`,reversedDepthBuffer:!0,trackTimestamp:!0}),await i.init()}catch(e){throw new dc(`webgpu`,``,e)}if(!i.backend.isWebGPUBackend)throw new dc(`webgpu`);i.outputColorSpace=Te;let a=!1,o=()=>{a=!0,up?.fail(`GPU ขาดการเชื่อมต่อ`),lp.fail(new dc(`lost`))};i.onDeviceLost=o,yl(i);let s=i.backend.device?.limits?.maxTextureDimension2D??4096;if(up){let{device:e}=i.backend;up.watch(e,Math.min(Ks,s))}Na(Hs?Math.min(4096,s):s);let c=Su(i);dp(2);let l=0;function u(e){return l++,dp(2+2*l),e}let d=e=>bl(e).then(u),[f,p,m,h,g]=await Promise.all([d(`sunrise`),d(`summer`),Hu().then(u),Hu(!0).then(u),oc(En(d))]);dp(39),await Xr(),await document.fonts.load(`700 36px MoChit`,`หมอชิต`);let _=await zs();dp(45),await Xr();let v=await Va(_);dp(48),await Xr();let S=[];for(let e of ki)S.push(await Va(e));_.add(...ki);let C=await Bs(_);dp(55),await Xr(),tp(C),await Xr(),await Ru(C);let w=Iu(C);w(0);let T=Xf(C);T(0),await c;let E=Mn();await Du([v,C,...S],E instanceof we?[{texture:E,hint:`singleChannel`,colorSpace:`linear`,apply:jn}]:[]),await Xr(),Qu(v,m),Qu(C,h,!1,g),n.add(v,...S);for(let e of S)Qu(e,m);let D=new y;D.add(C),dp(58),await Xr();let O=new Re(i),k=await Yc(n,i,f,await ec(v),O,e=>dp(62+4*e));dp(72),await Xr();let ee=await Yc(D,i,p,await ec(C),O,e=>dp(76+4*e),!0);O.dispose(),dp(86),await Xr();let te=await Jf(n,m);await Cu();let ne=Yf(n,k),A=Yf(D,ee),re=ap(n);dp(88),await Xr();let ie=ad(i,r,{scene:n,sun:k},{scene:D,sun:ee},g),ae=Nu(i,cp);lp.bindPerf(()=>ae.toggle()),lp.syncPerf(cp);let oe=fd(t,r,lp);sp&&(Q.travel(),Q.age.value=1);function se(){let e=window.visualViewport?.width??innerWidth,t=window.visualViewport?.height??innerHeight;r.aspect=e/t,r.fov=r.aspect<1?he.clamp(68+(1-r.aspect)*28,67,84):he.clamp(68-(r.aspect-1)*9,52,67),r.updateProjectionMatrix(),ie.resize(e,t)}let ce=innerWidth,le=innerHeight,ue=devicePixelRatio;if(se(),oe(0,0),dp(90),await ie.prepare(e=>dp(91+2*e)),Ou(i,[n,D],[f,p,m,h,g.erosion,g.bank,g.waves]),i.onDeviceLost=o,a)return;(ce!==innerWidth||le!==innerHeight||ue!==devicePixelRatio)&&se(),window.addEventListener(`resize`,se),window.visualViewport?.addEventListener(`resize`,se);let de=document.getElementById(`boarding`),fe=document.getElementById(`rideFade`),pe=new M,ge=new b,j=new b().setFromEuler(new xe(-.12,-Math.PI/2,0,`YXZ`)),_e=0,ve=performance.now(),ye=0,be=0;function Se(e){if(a)return;let t=Math.max(0,Math.min((e-ve)*.001,.5)),n=Math.min(t,.072);if(ve=e,document.hidden){requestAnimationFrame(Se);return}ye+=n,Q.advance(t,r.position.z),ac.value=ye,lp.display(ye,Q.age.value,Q.future),be+=n*(Q.running?Q.velocity.value/bc:1);let i=Mc.transferring?Lc(_e+=t):null,o=i??kc(Q.railSeconds);Q.age.value<1&&(te(o.front,o.open),S[0].position.z=-1.09*o.open,S[1].position.z=1.09*o.open,Q.velocity.value=Q.running?o.speed:0,re(),ne(be)),Q.age.value>0&&(A(ye),T(ye),w(ye));let s=Q.seconds>=0;Mc.ready=!i&&!s&&!Q.future&&Q.age.value===0&&o.open===1;let c=oe(n,ye);if(i){r.position.set(he.lerp(pe.x,-6.24,i.step),he.lerp(pe.y,1.51,i.step),he.lerp(pe.z,Math.round(pe.z/5)*5,i.step)+i.distance),r.quaternion.copy(ge).slerp(j,i.turn),fe.style.opacity=String(i.fade);let e=_e<1.5?`boarding`:_e<3.15?`closing`:i.fade?`fade`:`departing`;if(document.body.dataset.ride!==e&&(document.body.dataset.ride=e),i.done){document.exitPointerLock?.(),window.parent.postMessage(`mo-chit:boarded`,location.origin);return}}else r.position.x<-4.99&&Mc.ready&&(Mc.transferring=!0,pe.copy(r.position),ge.copy(r.quaternion),window.parent.postMessage(`mo-chit:departing`,location.origin));let l=i?_e<1.5?`ขึ้นรถไฟแล้ว`:_e<3.15?`ประตูกำลังปิด`:`กำลังออกจากสถานีหมอชิต`:s?``:Hs?Q.future?`แตะ “กลับปี 2026” เพื่อขึ้นรถไฟ`:Mc.ready?`ประตูเปิดแล้ว · ดันจอยไปทางซ้ายเพื่อขึ้นรถไฟ`:Q.running?`รอรถไฟ · เดินไปสุดชานชาลาเพื่อข้ามเวลา`:`ดันจอยเพื่อเดิน · ลากบนฉากเพื่อมองรอบตัว`:Q.future?`กด T เพื่อกลับมาขึ้นรถไฟ`:Mc.ready?`ประตูเปิดแล้ว · ขึ้นรถไฟไปศูนย์ข้อมูล หรือเดินไปสุดชานชาลาเพื่อข้ามเวลา`:Q.running?`รอรถไฟหลังเส้นสีเหลือง · เดินไปสุดชานชาลาเพื่อข้ามเวลา`:`คลิกเพื่อเริ่มเดินทางไปศูนย์ข้อมูล`;de.textContent!==l&&(de.textContent=l),ae.setFuture(Q.age.value>=.5),ae.begin(e),ie.draw(ye,c),ae.end(e),requestAnimationFrame(Se)}Se(ve),dp(100),lp.ready()}fp().catch(e=>{Cu(),up?.fail(e instanceof dc&&e.reason===`webgpu`?`เปิด WebGPU ไม่ได้`:`โหลดไม่สำเร็จ`),console.error(e),lp.fail(e)});