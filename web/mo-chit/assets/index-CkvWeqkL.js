import{a as e,i as t,n,r,t as i}from"./three-renderer-Dy5rsDx4.js";import{A as a,At as o,Br as s,Ci as c,Cr as l,Ei as u,En as d,Er as f,Fr as p,Gn as m,It as h,J as g,Lt as _,Mr as v,Mt as y,N as b,Nt as x,O as S,Ot as C,Pt as w,Rn as T,Rt as E,Si as D,Sr as O,T as k,Ti as A,Tn as ee,Ur as te,Vn as ne,Vr as re,Xr as ie,Xt as ae,Z as oe,Zt as se,_ as j,_t as ce,an as le,ar as M,at as ue,bi as de,br as fe,bt as pe,ci as me,ct as he,di as N,ei as ge,f as _e,fi as ve,fn as ye,fr as be,gr as xe,gt as Se,hn as Ce,hr as we,in as Te,ir as Ee,it as De,ji as Oe,jr as ke,jt as Ae,mi as je,mn as Me,mr as Ne,ni as P,nt as Pe,o as Fe,oi as Ie,or as Le,ot as Re,q as ze,qr as Be,ti as Ve,tr as F,u as He,ut as Ue,vi as We,vr as Ge,vt as Ke,wi as I,wr as qe,wt as Je,xi as Ye,xr as Xe,y as Ze,yi as L,yr as Qe,yt as $e,z as R,zr as et}from"./three-tsl-DfpJDwmQ.js";import{A as tt,At as nt,B as rt,Bn as it,Bt as at,Ct as ot,D as st,Dn as ct,Et as lt,Fn as ut,G as dt,H as ft,I as pt,J as mt,L as ht,Ln as gt,Lt as _t,Mt as vt,N as yt,O as bt,On as xt,P as St,Pt as Ct,Qn as wt,R as Tt,S as Et,U as Dt,Un as Ot,Ut as kt,Vn as At,Wn as jt,X as Mt,Y as Nt,Yn as Pt,Zn as Ft,a as It,an as Lt,at as Rt,b as zt,dr as Bt,f as Vt,fn as Ht,ft as Ut,g as Wt,gt as z,h as Gt,hn as Kt,ht as qt,i as Jt,j as Yt,k as Xt,kt as Zt,l as Qt,lr as $t,lt as en,mt as tn,nr as nn,o as rn,ot as an,pr as on,s as sn,st as cn,u as ln,ur as B,wn as un,xn as dn,y as fn,zn as pn}from"./three-core-CciizdlU.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var mn=new B(.55,.245,-.8).normalize(),hn=new Vt(15.8,9.18,4.77),gn=new B(.729,1,.534).normalize(),_n=new Vt(9.6,9.26,8.12),vn=new B(32,12,224),yn=new B(-7.75,-.75,-55.75),bn=.5,xn=14.85,Sn=L(-180).setGroup(p);function Cn(e,t,n,r){let i=ze(Ue(n.y,-1,1)),a=g(n.z,n.x).sub(Math.atan2(t.z,t.x)),o=x(0);if(r){let t=I(a.mul(.15915494).add(.595),i.mul(.31830989).add(.5));return N(e,t).level(o).rgb}let s=Math.asin(t.y),c=x(s-.0399).mul(P(s,1.55,i).oneMinus()),l=I(a.mul(.15915494).add(.60034),i.sub(c).mul(.31830989).add(.5));return N(e,l).level(o).rgb}function wn(e,t,n,r,i,a,o,s){return j(()=>{let c=N(n,t(e)),l=N(r,t(e)),d=e.sub(.5).mul(I(1.78,1)),[f,p]=s?s(t(e)):[c.a,l.a],m=F(0,Ee(f,p)),h=Ae(m.mul(-.117)).oneMinus(),g=le(d),_=N(i,d.mul(.59).add(I(o.mul(.04),o.mul(.012)))).r,v=N(i,d.mul(2.8).sub(I(o.mul(.02),o.mul(.1)))).r,y=M(x(-.28),x(1.31),a),b=h.oneMinus().mul(.72).add(g.mul(.18)).add(_.sub(.5).mul(.22)).add(v.sub(.5).mul(.085)).add(.045),S=y.sub(b),C=P(-.145,.145,S),w=Ae(R(S).mul(-16)),T=Ae(R(S).mul(-66)),E=I(.5).sub(e).mul(w.mul(.041).add(T.mul(.018))).mul(_.add(.8)),D=N(n,t(e.add(E))).rgb,O=N(r,t(e.sub(E))).rgb,k=M(D,O,C).toVar();if(k.r.assign(M(k.r,c.r,w.mul(.43).mul(C.oneMinus()))),k.b.assign(M(k.b,l.b,w.mul(.43).mul(C))),k.addAssign(A(1,.68,.27).mul(w.mul(.41).add(T.mul(.51))).mul(x(.22).add(v.mul(.8)))),k.addAssign(A(.055,.081,.093).mul(Ve(a.mul(Math.PI))).mul(_.add(.65))),s)return u(F(k,A(0)),1);let ee=re(F(k,A(0)));return u(ee,1)})()}var Tn=62.5,En=5,Dn=14.85,On=138.5/Dn-En/2,kn=11.826599326599327;function An(e){let t=Math.max(0,kn-e),n=Math.max(0,Math.min(1,(e-kn-.55)/1.35));return{front:e<On?e*Dn-76:Tn-Dn*t**2/10,speed:Dn*Math.min(1,t/En),open:n*n*(3-2*n)}}function jn(e,t,n,r){if(!r||e>=-3.433)return t;let i=5*Math.round(n/5);if(Math.abs(i)>50||Math.abs(n-i)>.64)return t;let a=Math.max(.43,.64-(Math.abs(e)-3.433)*.25);return i+Math.max(-a,Math.min(a,t-i))}function Mn(e,t,n){let r=Math.abs(t-5*Math.round(t/5))<=.641&&Math.abs(t)<50.65;return Math.max(n&&r?-5.3:-3.433,Math.min(e,3.433))}var Nn={ready:!1,transferring:!1},Pn=1.5,Fn=3.15,In=7.8;function Ln(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function Rn(e){let t=Math.max(0,e-Fn),n=1.05*t*t;return{open:1-Ln((e-Pn)/1.3),speed:2.1*t,distance:n,front:Tn+n,step:Ln(e/1.05),turn:Ln(e/1.45),fade:Ln((e-6)/1.7999999999999998),done:e>=In}}function zn(e){return Math.abs(e)>=51.5}var{smoothstep:Bn}=Ut,Vn=2.05,Hn=12.25,Un=14.65,V={running:!1,triggered:!1,railSeconds:0,seconds:-1,impactZ:0,future:!1,manual:!1,age:L(0),travel(){this.future=!this.future,this.triggered=!0,this.manual=!0},field:L(new Bt(-1,0,0,0)).setGroup(p),velocity:L(xn),restart(){this.future=!1,this.manual=!1,this.age.value=0,this.railSeconds=0,this.triggered=!1,this.seconds=-1,this.running=!0},advance(e,t){!this.future&&!this.age.value&&this.seconds<0&&Math.abs(t)<46&&(this.triggered=!1),!this.triggered&&this.running&&!Nn.transferring&&zn(t)?(this.manual=!1,this.seconds=0,this.impactZ=t,this.triggered=!0):this.seconds>=0&&(!this.manual&&this.seconds<12.15&&this.seconds+e>=12.15&&(this.future=!0),this.seconds+=e,this.seconds>14.65&&(this.seconds=-1)),this.age.value=Ut.clamp(this.age.value+(this.future?1:-1)*e/3.35,0,1),this.age.value===1&&(this.seconds=-1);let n=this.seconds,r=1-Bn(n,.05,1.12)+Bn(n,Hn,12.91);this.running&&(this.railSeconds+=e*r),this.velocity.value=this.running?xn*r:0;let i=Bn(n,.47,1.3)*(1-Bn(n,12.17,12.99)),a=Bn(n,Vn,2.9499999999999997)*(1-Bn(n,10.94,Hn)),o=Math.max(0,n-Vn-.89);this.field.value.set(n,i,a*(1+.12*Math.sin(o*4.6)*Math.exp(-o*1.57)),this.impactZ)}};function Wn(e,t){let n=e-t;return n>=0?Math.exp(-4.1*n)*Math.sin(22*n):0}var Gn=new WeakSet;function Kn(){return new Promise(e=>setTimeout(e,0))}async function qn(e,t){let n=new Set;t.traverse(e=>{if(!(e instanceof z))return;let t=e.material.map;(t instanceof Qt||t instanceof Gt)&&n.add(t)});let r=0;for(let t of n){if(Gn.has(t))continue;Gn.add(t),e.initTexture(t);let n=t.image,i=n?.width??t.mipmaps?.[0]?.width??0,a=n?.height??t.mipmaps?.[0]?.height??0;r+=i*a,r>=4194304&&(r=0,await Kn())}await Jn(e)}async function Jn(e){let t=e.backend;t.device?.queue&&await t.device.queue.onSubmittedWorkDone()}var Yn=-.5,Xn=.008,Zn=new B(.66,.28,.19),Qn=L(-1e3).setGroup(p),$n=L(!0),er=384,tr=4096,{sin:nr,cos:rr,abs:ir,max:ar,min:or}=Math,sr=new Map;function cr(e,t,n,r,i){let a=n/r;for(let o=Math.floor(t-r-.7/a);o<=t+r+.7/a;o++)sr.has(o)||sr.set(o,[]),sr.get(o).push([e,t,n,a,i])}for(let e of[-1,1])for(let t=-8;t<=8;t++){let n=t*4.41+e*2.5,r=t*6.32+nr(n)*.87+(e<0?1.14:0),i=e*(2.13+.54*nr(n*1.62));t!==1&&t!==0&&(cr(i,r,.75+.26*rr(n*1.41),1.63+.48*nr(n),.2*rr(n)),cr(i-.67*e,r+.82,.34,.83,-.31),cr(i+.44*e,r-2.41,.34,.44,.17))}cr(2.08,5.24,1.06,2.14,-.14),cr(1.29,6.31,.47,.55,.11),cr(2.53,9.17,.61,.68,0),cr(1.78,.1,.72,1.17,.23),cr(2.64,-.43,.33,.58,.09),cr(-2.17,6.44,1.02,1.72,.32),cr(-2.76,8.34,.57,.47,.02),cr(-1.45,3.55,.38,.51,0),cr(-2.53,.15,.91,1.92,-.25);var lr=[];function ur(e,t){let n=-.66;for(let[r,i,a,o,s]of sr.get(Math.floor(t))??lr){let c=e-r-(t-i)*s,l=(t-i)*o;n=ar(n,a-Math.sqrt(c*c+l*l))}return ir(n)<.56&&(n+=.123*nr(t*4.34+e*3.2)+.081*rr(e*11.53-t*6.48)+.046*nr(t*13.7+nr(e*17.9)*2.6)+.033*rr(e*29.4+t*24.6)),or(n,3.98-ir(e),53.57-ir(t),ar(ir(e)-1.19,t+11.81,-19.93-t))}async function dr(){let e=new Uint8Array(er*tr);for(let t=0;t<tr;t++){t%512==0&&await Kn();let n=((t+.5)/tr-.5)*108;for(let r=0;r<er;r++){let i=((r+.5)/er-.5)*8.5;e[r+er*t]=Ut.clamp(127.5+ur(i,n)*205,0,255)}}let t=new Et(e,er,tr,un);return t.magFilter=t.minFilter=Rt,t.needsUpdate=!0,t}function fr(e,t){let n=R(t.x).greaterThan(4.25).or(R(t.y).greaterThan(54)),r=t.div(I(8.5,108)).add(.5);return Be(n,x(-.62),N(e,r).r.sub(.5).mul(1.244))}var pr=Array.from({length:6},()=>new B(0,0,-10)),mr=0;function hr(e,t,n){pr[mr].set(e,t,n),mr=(mr+1)%pr.length}var gr=new Pt;async function _r(e){let t=await gr.loadAsync(`./compat/`+e+`.webp`);return t.name=e,t.wrapS=xt,e!==`summer`&&e!==`sunrise`&&(t.wrapT=xt),e.endsWith(`-normal`)||(t.colorSpace=ut),t.anisotropy=4,t}function vr(e,t,r){let i=l.xz,a=N(r.waves,i.mul(.42).add(r.breeze.mul(I(.017,-.023)))).rg.sub(.5),o=xe(A(a.x.mul(.15),1,a.y.mul(.15))),s=xe(l.sub(De)),c=Cn(t,gn,ke(s,o),!0),u=Ue(R(s.dot(o)),0,1).oneMinus().pow(4);for(let t of[!0,!1]){let a=new n({transparent:!0,depthWrite:!1});a.colorNode=M(A(.03,.17,.15),c,u.mul(.44).add(.46));let o=t?x(1):P(0,.05,fr(r.bank,i));a.opacityNode=u.mul(.52).add(t?.28:.14).mul(o);let s=new z(new Ct(t?17:8.5,108),a);s.rotation.x=-Math.PI/2,s.position.y=t?Yn:Xn,e.add(s)}}function yr(e,t,n,r,i,a){e.toneMapping=4,e.toneMappingExposure=1.08,vr(r,i,a);let o=L(0),s=()=>new ct(1,1,{depthTexture:new st(1,1)}),c=s(),l=s(),u=(n,r)=>{let i=N(n.depthTexture,r).r,a=e.reversedDepthBuffer?i.oneMinus():i;return x(t.near*t.far).div(x(t.far).sub(a.mul(t.far-t.near)))},d=e=>I(e.x,e.y.oneMinus()),f=new S;f.depthTest=f.depthWrite=f.fog=!1,f.fragmentNode=wn(d(Ye()),d,c.texture,l.texture,a.erosion,V.age,o,e=>[u(c,e),u(l,e)]);let p=new b(f);return{resize(t,n){let r=Math.min(1,devicePixelRatio,Math.sqrt(144e4/(t*n))),i=Math.ceil(t*r),a=Math.ceil(n*r);e.setSize(i,a,!1);for(let e of[c,l])e.setSize(i,a)},async prepare(e){e(1),await Kn()},draw(i){let a=V.age.value;if(a===0||a===1)e.render(a===0?n:r,t);else{o.value=i;try{e.setRenderTarget(c),e.render(n,t),e.setRenderTarget(l),e.render(r,t)}finally{e.setRenderTarget(null)}p.render(e)}}}}var br=new B;function xr(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;br.copy(t),br[r]=0,br.normalize();let l=.5*o/(o+s),u=1-br.angleTo(e)/c;return Math.sign(br[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Sr=class e extends It{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=xr(m,c,`z`,`y`,i,n),f[a+1]=1-xr(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-xr(m,c,`z`,`y`,i,n),f[a+1]=1-xr(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-xr(m,c,`x`,`z`,i,e),f[a+1]=xr(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-xr(m,c,`x`,`z`,i,e),f[a+1]=1-xr(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-xr(m,c,`x`,`y`,i,e),f[a+1]=1-xr(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=xr(m,c,`x`,`y`,i,e),f[a+1]=1-xr(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Cr=new It,wr=new jt(1,12,8),Tr=new Map,Er=new Map,Dr=new B(0,1,0),Or=new B,kr={polygonOffset:!0,polygonOffsetUnits:-4};function H(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=new z(Cr,t);return d.position.set(n,r,i),d.scale.set(a,o,s),d.rotation.set(c,l,u),e.add(d),d}function U(e,t,n,r,i,a,o,s,c,l=0,u=0,d=0){let f=[a,o,s,c].join(`/`);Tr.has(f)||Tr.set(f,new Sr(a,o,s,1,c));let p=new z(Tr.get(f),t);return p.position.set(n,r,i),p.rotation.set(l,u,d),e.add(p),p}function W(e,t,n,r,i,a,o,s,c,l=8){let u=`r`+l;Tr.has(u)||Tr.set(u,new fn(1,1,1,l));let d=new z(Tr.get(u),t);return Or.set(a-n,o-r,s-i),d.position.set((n+a)/2,(r+o)/2,(i+s)/2),d.scale.set(c,Or.length(),c),d.quaternion.setFromUnitVectors(Dr,Or.normalize()),e.add(d),d}function Ar(e,t,n,r,i,a,o,s){let c=new z(wr,t);return c.position.set(n,r,i),c.scale.set(a,o,s),e.add(c),c}function G(e,t=.65,n=.1,r=0){let i=[new Vt(e).getHex(),t,n,r].join(`/`);return Er.has(i)||Er.set(i,new ot({color:e,roughness:t,metalness:n,emissive:e,emissiveIntensity:r})),Er.get(i)}function K(e,t,n,r=0){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`));let a=new Qt(i);return a.colorSpace=ut,a.anisotropy=8,new ot({map:a,emissiveMap:r?a:null,emissive:0xffffff,emissiveIntensity:r,roughness:.53})}var jr=[];function Mr(e,t,n,r){jr.push({x:e,z:t,w:n/2,d:r/2})}function q(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}var Nr=new Map;async function Pr(e){let t=[`asphalt_02`,`concrete_floor`,`concrete_floor_worn_001`,`corrugated_iron`,`ballast`],n=[...t,...t.map(e=>e+`-normal`),`concrete_moss`,`forest_floor`,`rusty_metal_04`];await Promise.all(n.map(async t=>Nr.set(t,await e(t))))}function Fr(e){let t=Nr.get(e);if(!t)throw Error(`未読込のテクスチャ `+e);return t}function Ir(e,t,n,r,i=``){let a=new ot({color:t,roughness:n,map:Fr(e),roughnessMap:Fr(e),normalMap:Fr(e+`-normal`),normalScale:new $t(r,r)});return a.userData.finish=i,a}function Lr(e,t,n,r,i,a,o,s=0){let c=new Ct(i,a),l=c.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,(n+(l.getX(e)-.5)*i)/o,(-r+(l.getY(e)-.5)*a)/o);let u=new z(c,t);return u.rotation.x=-Math.PI/2,u.position.set(n,s,r),e.add(u),u}var Rr;function zr(e){Rr=e}function Br(){if(Rr)return Rr;let e=document.createElement(`canvas`),t=e.width=e.height=2048,n=e.getContext(`2d`),r=q(912);n.fillStyle=`white`,n.fillRect(0,0,t,t);for(let e=0;e<760;e++){let e=r()*t,i=r()*t,a=r()*6.28,o=r()*350+18;n.beginPath(),n.arc(e,i,o,a,a+r()*.47),n.strokeStyle=`rgba(20,15,5,`+(.04+r()*.17)+`)`,n.lineWidth=.4+r()*3,n.stroke()}for(let e=0;e<100;e++){n.save(),n.translate(r()*t,r()*t),n.rotate(r()*.8-.4),n.fillStyle=`rgba(40,25,10,`+(.015+r()*.05)+`)`;for(let e=0;e<11;e++)n.fillRect(-7,e*4,(e>6?13:17)*(.8+r()*.2),r()*3);n.restore()}for(let e=0;e<3700;e++)n.fillStyle=`rgba(20,15,0,`+r()*.6+`)`,n.fillRect(t*r(),t*r(),.5+r()**4*4,.8+r()**3*4);let i=new Qt(e);return i.wrapS=i.wrapT=xt,i.anisotropy=8,Rr=i,Rr}var Vr=`#121820`,Hr=`#f06415`,J=`#fafbf3`,Ur=`"Yu Mincho", "Hiragino Mincho ProN", "MS Mincho", serif`;function Y(e,t,n,r,i,a,o=0){e.fillStyle=t,o===0?e.fillRect(n,r,i,a):(e.beginPath(),e.roundRect(n,r,i,a,o),e.fill())}function X(e,t,n,r,i,a=Vr,o=700,s=`Arial, "BIZ UDGothic", Meiryo, sans-serif`,c){e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`,e.font=o+` `+i+`px MoChit, `+s,c===void 0?e.fillText(t,n,r):e.fillText(t,n,r,c)}function Z(e,t,n,r,i=0){let a=new ft;return a.position.set(t,n,r),a.rotation.y=i,e.add(a),a}function Wr(e,t,n,r,i,a,o,s=0,c=0,l=0){let u=new z(new Ct(a,o),t);return u.position.set(n,r,i),u.rotation.set(c,s,l,`YXZ`),e.add(u),u}var Gr=G(0xa9aeab,.41,.65),Kr=G(4803918,.49,.46),qr=G(1646110,.47),Jr=G(0xe0ddd2,.44,.28);function Yr(e,t,n,r,i){let a=i/2;Y(e,Hr,n-a,r-a,i,i,.15*i),Y(e,J,n-.78*a,r-.78*a,i*.78,i*.78,.06*i),X(e,`น`,n,r-.175*i,i*.26),X(e,t,n,r+.155*i,i*.405)}function Xr(e){let t=K(1840,572,t=>{Y(t,`#f0f4ef`,0,0,1840,572),Yr(t,`08`,466,149,173),X(t,`หมอชิต`,880,122,147,Vr,700,void 0,570),X(t,`สายสุขุมวิท`,915,252,61),X(t,`จตุจักร`,1326,119,44,Vr,400),X(t,`กรุงเทพฯ`,1325,179,40,Vr,400,`"Malgun Gothic",sans-serif`),t.save(),e||(t.translate(1840,0),t.scale(-1,1)),t.fillStyle=`#208238`,t.beginPath(),t.moveTo(0,310),t.lineTo(1717,310),t.lineTo(1835,354),t.lineTo(1717,398),t.lineTo(0,398),t.fill(),t.restore(),Y(t,Hr,874,310,92,88),X(t,`หมอชิต`,920,481,92);for(let n of[!1,!0]){let r=e===n,i=n?1450:390;Yr(t,r?`09`:`07`,n?1712:128,477,113),X(t,r?`ห้าแยกลาดพร้าว`:`สะพานควาย`,i,447,49,Vr,700,void 0,380),X(t,r?`ไปคูคต`:`ไปเคหะฯ`,i,521,52)}let n=t.createLinearGradient(0,0,0,572);n.addColorStop(0,`#4c534f58`),n.addColorStop(.08,`#ffffff00`),n.addColorStop(.85,`#ffffff00`),n.addColorStop(1,`#63604d42`),t.fillStyle=n,t.fillRect(0,0,1840,572)},.9);return t.userData.finish=`enamel`,t}function Zr(e){return K(1536,430,t=>{Y(t,J,0,0,1536,430),Y(t,Vr,0,0,354,430),Y(t,Hr,354,0,57,430),X(t,e?`2`:`1`,176,238,396,J),X(t,`สายสุขุมวิท`,795,97,85),X(t,`สถานีหมอชิต`,796,177,46),Yr(t,`08`,1376,110,152),Y(t,`#acb0b2`,452,216,1036,3),X(t,e?`ห้าแยกลาดพร้าว • คูคต`:`ขบวนพิเศษไปศูนย์ข้อมูล`,964,293,82),X(t,e?`มุ่งหน้าทางเหนือ`:`เดินเข้ารถเมื่อประตูเปิด`,968,383,49)},.65)}function Qr(e){return K(1536,428,t=>{Y(t,`#12171a`,0,0,1536,428),Y(t,Hr,4,4,1528,10),X(t,e?`๒   สายสุขุมวิท   ไปคูคต`:`๑   ขบวนพิเศษ   ไปศูนย์ข้อมูล`,412,61,47,J),X(t,`รถไฟขบวนถัดไป`,1211,63,38,J);for(let n of[0,1]){let r=178+152*n,i=`#ff8c24`;Y(t,`#050807`,12,r-64,1512,141),Y(t,`#ff661e`,36,r-50,254,111),X(t,`ด่วน`,163,r+7,88,Vr),X(t,e?[`17:26`,`17:32`][n]:[`17:25`,`17:30`][n],485,r+12,115,i),X(t,e?[`คูคต`,`คูคต`][n]:`ศูนย์ข้อมูล`,925,r+8,84,i),X(t,`12 ตู้`,1343,r+9,89,`#87ff80`)}for(let e=0;e<1536;e+=6)Y(t,`#00000077`,e,103,1.8,325);for(let e=104;e<428;e+=6)Y(t,`#00000088`,0,e,1536,2)},2.1)}function $r(){return K(1280,357,e=>{Y(e,`#ffda13`,0,0,1280,357),Y(e,Vr,37,37,275,275,24),X(e,`↓`,174,152,249,`#ffda13`),X(e,`ทางออก`,550,116,112,Vr,700,void 0,405),X(e,`หมอชิต`,550,253,73),Y(e,Vr,786,38,5,277),X(e,`สวนจตุจักร`,1034,102,58),X(e,`ตลาดนัด`,1034,199,50),X(e,`เปลี่ยนสายรถไฟ`,1034,277,38)},.81)}function ei(e,t,n,r,i,a,o=a,{casing:s=Kr,y:c=2.42,yaw:l=0,roof:u=4.03}={}){let d=Z(e,t,c+i/2,n,l),f=e=>u+.051*Math.abs(t+e*Math.cos(l))-d.position.y;U(d,s,0,0,0,r,i,.17,.015);for(let e of[-1,1]){let t=e*r*.35,n=f(t);W(d,Gr,t,i/2,0,t,n,0,.017),W(d,Kr,t,i/2,0,t,i/2+.074,0,.03),H(d,s,t,n-.046,0,.17,.096,.21),H(d,qr,0,0,e*.087,r-.043,i-.044,.008);let c=e===1?a:o;c.setValues(kr),Wr(d,c,0,0,e*.092,r-.063,i-.062,e===1?0:Math.PI);for(let t of[-1,1])for(let n of[-1,1]){let a=t*(r/2-.016),o=n*(i/2-.016);W(d,Gr,a,o,e*.082,a,o,e*.089,.005)}for(let t=0;t<5;t++)H(d,qr,e*(r/2+.001),t*.021-i*.33,0,.003,.008,.103)}let p=f(r*.35);W(d,qr,r*.35-.032,i/2,0,r*.35-.032,p,0,.008)}function ti(e,t,n,r,i=r){ei(e,0,t,2.32,.767,r,i,{casing:Jr,y:2.38,yaw:Math.PI/2,roof:n})}function ni(e,t,n){let r=Z(e,0,2.78,t);W(r,Gr,0,.24,0,0,1.21,0,.023),W(r,Kr,0,0,-.104,0,0,.104,.284,48);for(let e of[-1,1]){W(r,Jr,0,0,e*.092,0,0,e*.123,.27,48);let t=Z(r,0,0,e*.124,e>0?0:Math.PI);Wr(t,n,0,0,0,.52,.52);for(let[e,n,r]of[[.45,.152,.011],[.4,.218,.008],[46/60,.23,.003]])W(t,r<.005?G(0xee512a):qr,0,0,.008,n*Math.sin(e*2*Math.PI),n*Math.cos(e*2*Math.PI),.008,r);W(t,qr,0,0,.003,0,0,.024,.018)}}function ri(e){let t=K(192,1024,e=>{Y(e,J,0,0,192,1024),Y(e,Hr,0,0,192,84),Yr(e,`08`,96,189,153),e.save(),e.translate(96,590),e.rotate(-Math.PI/2),X(e,`หมอชิต`,0,0,127),e.restore(),Y(e,`#43972c`,0,901,192,123),X(e,`หมอชิต`,96,941,47,J),X(e,`หมอชิต`,96,992,35,J)},.08),n=K(400,257,e=>{Y(e,J,0,0,400,257),Y(e,`#d4060b`,8,8,384,156),X(e,`หยุด`,200,86,85,J),X(e,`ปุ่มหยุดฉุกเฉิน`,200,197,45),X(e,`ใช้เมื่อเกิดเหตุเท่านั้น`,200,237,23)});for(let r=-6;r<=6;r++)if(r!==-2)for(let i of[-1,1]){let a=Z(e,.201*i,0,r*8,Math.PI*.5*i);r%3!=0||i<0?(H(a,Kr,0,1.745,0,.218,1.141,.032),Wr(a,t,0,1.745,.017,.211,1.127)):(H(a,Gr,0,2.12,.025,.027,1.94,.039),U(a,G(0xd35013),0,1.29,.09,.247,.377,.21,.015),H(a,qr,0,1.29,.192,.202,.285,.014),W(a,G(0xf1ba22),0,1.31,.195,0,1.31,.219,.084,24),W(a,G(0xdb1917,.25,.13,.27),0,1.31,.219,0,1.31,.253,.054,20),H(a,Gr,0,1.66,.042,.368,.248,.023),Wr(a,n,0,1.66,.055,.36,.231))}}function ii(e){let t=Xr(!1),n=Xr(!0),r=$r(),i=K(512,512,e=>{e.beginPath(),e.arc(256,256,255,0,Math.PI*2),e.fillStyle=`#ade8b3`,e.fill(),e.translate(256,256);for(let t=0;t<60;t++)Y(e,Vr,-3,-250,t%5==0?11:5,t%5==0?35:10),e.rotate(Math.PI/30);for(let t=1;t<=12;t++)X(e,String(t),175*Math.sin(t*Math.PI/6),-175*Math.cos(t*Math.PI/6),54);X(e,`กรุงเทพฯ`,0,-100,20)},.47);i.alphaTest=.5;for(let r of[-37.7,-21.7,-5.7,5.7,21.7,37.7])ti(e,r,3.96,n,t);for(let t of[-1,1]){let n=Zr(t>0),r=Qr(t>0);for(let r of[-26.4,13.7,45.7])ei(e,t*1.83,r,2.19,.655,n);for(let n of[-9.3,25.9])ei(e,t*1.66,n,2.34,.7,r)}ei(e,0,-19.82,1.78,.54,r);for(let t of[-9.3,25.9])ni(e,t,i);ri(e)}var ai=G(7829099,.63,.42),oi=G(9212304,.37,.69),si=G(7379092,.53,.21),ci=G(0xc9c9b9,.6,.24),li=G(0xa9aaa0,.68,.29),ui=G(6836287,.89,.24),di=G(2631463,.66,.09),fi=G(0xe0e3dd,.53,.02),pi=G(0xe6fcff,.29,.07,6.7),mi=G(9523242,.81,.18),hi=2.97;function gi(e,t,n,r){Mr(0,t,.71,.72),U(e,li,0,.047,t,.668,.117,.66,.022),H(e,ui,0,.132,t,.536,.054,.54),U(e,ci,0,1.92,t,.38,3.61,.38,.017),H(e,si,0,1.679,t,.383,1.54,.383),H(e,G(0xb3cac5),0,1.684,t,.386,1.346,.386),H(e,ai,0,.29,t,.399,.27,.397);for(let n of[-1,1]){H(e,ai,n*.208,.27,t,.026,.234,.384),H(e,ai,n*.222,.187,t,.074,.058,.29);for(let r of[-1,1]){let i=.226*n,a=.227*r;W(e,ai,i,.149,t+a,i,.197,t+a,.026,6),W(e,oi,i,.188,t+a,i,.209,t+a,.014,8)}}H(e,n,0,2.565,t,.389,.177,.39),H(e,r,0,2.229,t,.14,.184,.392),H(e,li,0,3.385,t,.44,.163,.464),H(e,ai,0,3.383,t,.56,.044,.56);for(let n=0;n<2;n++){let r=-.123+.06*n;W(e,n?ai:ci,r,.05,t-.222,r,3.37,t-.222,n?.017:.024,10);for(let n of[.46,1.32,2.78])H(e,oi,r,n,t-.219,.066,.025,.07),W(e,ai,r,n,t-.254,r,n,t-.263,.009,6)}t%16==0&&(U(e,li,0,.83,t-.274,.309,.422,.148,.021),H(e,di,0,.83,t-.349,.298,.411,.006),U(e,ci,0,.83,t-.359,.297,.408,.022,.01),H(e,ai,-.111,.82,t-.383,.023,.125,.026),H(e,oi,0,.926,t-.373,.075,.029,.007))}function _i(e,t,n,r){for(let r of[-1,1])W(e,ai,t,3.325,n+r*1.045,t,4.04,n+r*1.045,.013),H(e,li,t,3.292,n+r*1.045,.19,.1,.033);H(e,ai,t,3.291,n,.131,.098,2.717),H(e,fi,t,3.237,n,.206,.032,2.73);for(let i of[-1,1]){H(e,ci,t+i*.102,3.213,n,.014,.064,2.734,0,0,.32*i);for(let a of[-1,1]){let o=t+a*.045;W(e,r&&a<0?fi:pi,o,3.198,n+i*.043,o,3.198,n+i*1.313,.021,10);for(let t of[.029,1.327])H(e,ci,o,3.201,n+i*t,.058,.071,.038)}}}function vi(e,t,n){for(let r of[-1,1]){let i=.051*r,a=r*2.064;H(e,li,a,3.735,t,4.15,.38,.039,0,0,i);for(let n of[3.56,3.91])H(e,ci,a,n,t,4.162,.037,.177,0,0,i);for(let n=0;n<6;n++){let a=.25+.668*n;H(e,li,a*r,3.632+a*.051,t,.027,.328,.158,0,0,i)}if(n){for(let n of[-1,1]){let i=t+n*.112;H(e,ai,r*.248,3.633,t+.044*n,.438,.298,.021);for(let i=0;i<3;i++)for(let a of[3.533,3.722])W(e,oi,r*(.109+i*.124),a,t+.05*n,r*(.109+i*.124),a,t+.083*n,.021,6);t!==-16&&(H(e,li,r*.689,3.23,i,1.35,.084,.027,0,0,r*.44),H(e,ci,r*.697,3.206,i,1.36,.016,.084,0,0,r*.44))}H(e,si,4.058*r,3.842,t,.18,.275,.2),H(e,ai,4.148*r,3.844,t,.035,.319,.27);for(let n of[3.768,3.887])W(e,ui,4.149*r,n,t,4.189*r,n,t,.023,6)}}}function yi(e){let t=q(46863);for(let n of[-1,1]){let r=n*1.307;for(let t of[-1,1])H(e,ai,r+.181*t,3.321,0,.022,.112,99.98);for(let t=0;t<5;t++)W(e,t===3?ui:di,r+.064*(t-2),3.315,-50,r+.064*(t-2),3.315,50,.029);for(let t=-138;t<=138;t++)H(e,li,r,3.277,t*.36,.385,.022,.036);W(e,ci,n*.741,3.331,-50,n*.741,3.331,50,.051,12),W(e,ai,n*.603,3.337,-50,n*.603,3.337,50,.032),W(e,di,n*3.133,3.416,-50,n*3.133,3.416,50,.015,7),W(e,ai,n*hi,3.391,-50,n*hi,3.391,50,.027);for(let t=-48;t<=48;t+=2){H(e,oi,n*.998,3.249,t,1.225,.033,.045);for(let r of[.47,1.565])W(e,ai,n*r,3.235,t,n*r,3.966,t,.011);W(e,ai,n*.741,3.331,t-.044,n*.741,3.331,t+.046,.065)}for(let i=-12;i<12;i++){let a=i*4;if(_i(e,n*hi,a+2,i===5||i===-5),i%2!=0)continue;let o=.32+t()*.13;for(let t=0;t<2;t++){let i=new ln([new B(r,3.341,a+.45),new B(r+n*.366,3.45,a+.52),new B(n*2.41,3.69-o,a+.71+t*.09),new B(n*3.139,3.446,a+.7)]);e.add(new z(new wt(i,11,.01+t*.004,5,!1),t?di:ui))}}}}function bi(e){let t=K(512,256,e=>{e.fillStyle=`#e0e3dc`,e.fillRect(0,0,512,256),e.fillStyle=`#b9382a`,e.transform(1,0,-.84,1,0,0);for(let t=0;t<740;t+=155)e.fillRect(t,0,73,256)}),n=Ir(`corrugated_iron`,9606537,1,.72);n.metalness=.24;let r=K(128,168,e=>{e.fillStyle=`#36444a`,e.fillRect(0,0,128,168),e.fillStyle=`#fff`,e.font=`bold 31px MoChit,sans-serif`,e.fillText(`จตุจักร`,20,43),e.font=`bold 72px MoChit,sans-serif`,e.fillText(`08`,23,130)});for(let n=-48;n<=48;n+=8)if(vi(e,n,!0),n!==-16)gi(e,n,t,r);else for(let t of[-1,1])H(e,ci,t*1.002,2.167,n,.226,2.829,.25);H(e,ai,0,4.019,0,.46,.151,100);for(let t of[-1,1]){for(let n of[.28,1.21,2.24,3.27,4.078]){let r=3.907+n*.054;H(e,ai,n*t,r,0,.064,.144,100),H(e,li,n*t,r-.08,0,.138,.024,100)}for(let r=-25;r<25;r++){let i=(r+24)%8==0,a=r*2+1,o=H(e,n,t*2.084,4.131,a,4.199,.053,i?.913:1.995,0,0,.051*t);i&&(o.position.z+=.54),H(e,li,t*2.08,4.054,a+1,4.212,.131,.053,0,0,.051*t),i&&H(e,ai,t*2.08,4.054,a+.08,4.212,.131,.054,0,0,.051*t),H(e,ui,t*4.124,4.087,a,.156,.055,.054)}H(e,si,t*4.153,4.061,0,.096,.39,100),H(e,ci,t*4.163,3.878,0,.14,.05,100),H(e,mi,t*4.111,3.906,0,.018,.012,100);for(let n=-48;n<48;n+=8)for(let r of[-1,1])W(e,ai,t*(r===1?.38:3.95),3.876,n,t*(r===1?3.95:.38),3.892,n+8,.017)}yi(e)}function xi(e,t=Ir(`concrete_floor_worn_001`,0xe4e2d4,.98,.74,`edge`)){let n=new ft;n.position.set(-12.075,0,0),e.add(n),Lr(n,t,0,0,7.45,112,2.94),H(n,ai,0,-.902,0,7.45,1.791,112);for(let e=-28;e<28;e++){let t=e*2+.99;H(n,e%4==0?li:ai,3.708,-.119,t,.066,.229,1.99),H(n,ui,3.718,-.416,t,.091,.042,1.99),H(n,G(0xbf6228),3.648,.003,t,.075,.007,1.995);for(let e=0;e<6;e++)H(n,di,3.271,.003,t-.84+e*.329,.009,.005,.286),H(n,ci,3.548,.006,t-.842+e*.329,.137,.008,.048);e%2==0&&H(n,li,3.667,-.804,t,.185,1.33,.326)}for(let e of[-.33,-.405,-.504])W(n,di,3.812,e,-56,3.812,e,56,.033);H(n,ai,0,3.895,0,7.38,.169,99);let r=K(768,260,e=>{e.fillStyle=`#eff4ed`,e.fillRect(0,0,768,260),e.fillStyle=`#242729`,e.font=`bold 92px MoChit,sans-serif`,e.fillText(`หมอชิต`,208,94),e.fillStyle=`#3c9339`,e.fillRect(0,115,768,46),e.fillStyle=`#ffcc24`,e.fillRect(349,115,72,46),e.fillStyle=`#292b28`,e.font=`bold 60px MoChit,Arial`,e.fillText(`สายสุขุมวิท`,286,226)},.52);for(let e of[-1,1]){H(n,Si,e*3.04,0,0,.354,.018,112);for(let t of[.634,1.9,3.2])H(n,li,e*t,3.755,0,.126,.193,99);H(n,si,e*3.65,3.734,0,.134,.418,99)}let i=K(1088,350,e=>{e.fillStyle=`#eee8dc`,e.fillRect(0,0,1088,350),e.fillStyle=`#323939`,e.fillRect(0,0,268,350),e.fillStyle=`#f9ca13`,e.fillRect(268,0,55,350),e.fillStyle=`white`,e.font=`bold 324px MoChit,Arial`,e.fillText(`2`,46,291),e.fillStyle=`#262823`,e.font=`bold 98px MoChit,"Yu Gothic",sans-serif`,e.fillText(`สายสุขุมวิท`,374,139),e.font=`bold 65px MoChit,"Yu Gothic",sans-serif`,e.fillText(`ห้าแยกลาดพร้าว • คูคต`,371,268)},.29);for(let e of[-44,-28,-12,4,12,28,44])ti(n,e,3.83,r);for(let e=-48;e<=48;e+=8){H(n,ci,0,1.814,e,.411,3.625,.411),H(n,si,0,1.563,e,.426,1.182,.426),H(n,li,0,3.46,e,7.156,.317,.2),H(n,ai,0,.193,e,.521,.386,.524);for(let t of[-1,1])H(n,li,t*.664,3.155,e,1.339,.114,.163,0,0,t*.449);for(let t of[-1,1])H(n,ai,2.61,3.42,e+t*2,.162,.215,3.4),H(n,pi,2.61,3.309,e+t*2,.106,.042,3.4);if(e%16!=0){H(n,ai,1.7,2.74,e,.23,.739,2.24),H(n,i,1.823,2.74,e,2.17,.678,.014,0,Math.PI/2);for(let t of[-1,1])W(n,ai,1.7,2.98,e+t*.908,1.7,3.906,e+t*.908,.024)}}return n}var Si=G(0xce9e2f),Ci=G(0x999997,.3,.78),wi=G(0xdddacb),Ti=G(2369320),Ei=G(5129788,.84,.21),Di=G(0xe9b229,.61,.08),Oi=Math.PI*2;function ki(e){let t=q(121),n=[0xe0ab26,0xd19a1b,0xdaa418,0xe6af25,0xeab334].map(e=>G(e,.5,.08)),r=new fn(.0105,.013,.0055,10),i=G(0xf7be36,.41,.12),a=()=>new Mt(r,i,1e3),o=a(),s=0,c=()=>{o.count=s,o.userData.studs=!0,e.add(o),o=a(),s=0},l=new qt,u=(r,i)=>{s===o.instanceMatrix.count&&c(),H(e,n[Math.floor(t()*5)],r,.002,i,.298,.01,.298);for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)o.setMatrixAt(s++,l.makeTranslation(r+e*.054,.0097,i+t*.054))};for(let t of[-1,1]){for(let r=0;r<360;r++){let i=-53.85+r*.3;u(3.18*t,i),H(e,n[r%4],2.997*t,.002,i,.062,.01,.298),H(e,n[r%4],2.992*t,.009,i,.028,.005,.278)}for(let r=0;r<7;r++){let i=t*(1.047+.295*r);H(e,n[0],i,.002,-11.25,.293,.01,.298);for(let t=-2;t<2;t++)H(e,n[4],i,.009,-11.217+t*.069,.271,.005,.034)}for(let e of[-11.25,-11.55])for(let n of[.15,.45,.75])u(t*n,e);c()}}function Ai(e){let t=q(3978);function n(e){return K(768,224,n=>{n.fillStyle=`#ddd8be`,n.fillRect(0,0,768,224),n.fillStyle=`#c05018`,n.fillRect(7,7,754,210),n.fillStyle=`#f1e7d5`,n.textAlign=`center`,n.font=`900 87px MoChit,"Yu Gothic", sans-serif`,n.fillText(e,384,111),n.font=`bold 54px MoChit,Arial`,n.fillText(`จุดขึ้นรถไฟ`,384,183),n.globalCompositeOperation=`destination-out`;for(let e=0;e<12500;e++)n.fillRect(t()*768,t()*224,t()**4*5,t()*3);for(let e=0;e<140;e++)n.fillRect(t()*768,t()*224,t()*47,t()*2)})}let r=K(128,128,e=>{e.fillStyle=`#fff5da`,e.beginPath(),e.moveTo(64,6),e.lineTo(125,67),e.lineTo(91,67),e.lineTo(91,120),e.lineTo(37,120),e.lineTo(37,67),e.lineTo(3,67),e.closePath(),e.fill(),e.globalCompositeOperation=`destination-out`;for(let n=0;n<2400;n++)e.fillRect(t()*128,t()*128,t()*3,t()*2)}),i=n(`ขึ้นรถ`);for(let e of[i,r])e.transparent=!0,e.depthWrite=!1,e.opacity=.8,e.roughness=.82;for(let t of[-1,1])for(let n=-50;n<=50;n+=5){for(let[a,o,s,c]of[[i,0,.62,.18],[r,-.54,.17,.17],[r,.54,.17,.17]]){let r=new z(new Ct(s,c),a);r.position.set(t*2.766,.002,n+o),r.rotation.set(-Math.PI/2,0,-t*Math.PI/2),e.add(r)}for(let r of[-.74,.74])H(e,wi,t*2.49,.001,n+r,.72,.001,.035),H(e,wi,t*2.05,.001,n+r,.078,.001,.035)}}function ji(e){let t=G(0x9fa4a3,.45,.38);for(let t=0;t<24;t++){let n=-.157*(t+1),r=-12-.304*(t+.5);H(e,G(7960172),0,n-.097,r,2,.194,.304),H(e,Ci,0,n,r-.125,1.994,.009,.048),H(e,Di,0,n+.004,r-.08,1.994,.008,.033),H(e,Ti,0,n+.003,r-.044,1.994,.006,.031)}H(e,K(512,1024,e=>{e.fillStyle=`#827c71`,e.fillRect(0,0,512,1024);for(let t=0;t<16;t++)for(let n=0;n<4;n++)e.fillStyle=[6,7].includes(t)?`#ae5421`:`#d3cfc1`,e.fillRect(n*128+1,t*64+1,126,62)},.25),0,-1.94,-19.5,2,3.8,.25),H(e,Ei,0,-.676,-19.274,1.99,.148,.245),H(e,G(0xf3edc6,.5,0,3),0,-.761,-19.224,1.8,.075,.125);for(let t=0;t<5;t++)H(e,Ci,0,-3.448+t*.068,-19.299,1.91,.027,.16);for(let n of[-1,1]){H(e,t,+n,-1.31,-15.82,.1,4.38,7.72);for(let t=0;t<13;t++){let r=-12.25-.596*t;H(e,wi,n*1.052,.501,r,.026,.815,.586),H(e,Ci,n*1.05,.075,r,.05,.15,.596)}for(let t of[.87,1.04])W(e,Ci,n*1.02,t,-11.97,n*1.02,t,-19.69,.044,12);W(e,Ci,n*.852,.91,-11.8,n*.852,-2.95,-19.3,.035,14),W(e,Ci,n*.852,.91,-11.8,n*1.022,.91,-11.996,.035,14);for(let t=0;t<6;t++){let r=-12.03-t*1.52;W(e,Ci,n*1.02,.04,r,n*1.02,1.04,r,.031);let i=.91+(r+11.8)*.5147;W(e,Ci,n*.852,i,r,n*.852,i-.104,r,.018),W(e,Ci,n*.852,i-.104,r,n*.977,i-.104,r,.018)}}H(e,t,0,.49,-19.72,2.12,1,.12),H(e,Ci,0,1,-19.72,2.19,.068,.157),Mr(0,-15.85,2.12,7.95);let n=K(1024,256,e=>{e.fillStyle=`#fbbd00`,e.fillRect(0,0,1024,256),e.fillStyle=`#181815`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold 144px Arial`,e.fillText(`↓`,86,122,120),e.font=`bold 104px MoChit`,e.fillText(`ทางออก`,337,128,350),e.fillRect(543,34,5,188),e.font=`bold 60px MoChit`,e.fillText(`สวนจตุจักร`,785,86,420),e.font=`600 44px MoChit`,e.fillText(`ตลาดนัดจตุจักร`,785,172,420)},.38);H(e,Ti,0,2.68,-11.79,2.1,.55,.16),H(e,n,0,2.68,-11.701,2.05,.515,.012),H(e,n,0,-1.456,-19.315,1.821,.466,.067);for(let t of[-1,1])W(e,Ci,.72*t,2.9,-11.79,.72*t,4,-11.79,.021)}function Mi(e){let t=K(512,256,e=>{e.fillStyle=`#e8e6d9`,e.fillRect(0,0,512,256),e.fillStyle=`#b42e17`,e.fillRect(6,6,500,156),e.fillStyle=`white`,e.font=`bold 100px MoChit,"Yu Gothic",sans-serif`,e.fillText(`ห้ามเข้า`,52,124),e.fillStyle=`#252525`,e.font=`bold 49px MoChit,Arial`,e.fillText(`เขตหวงห้าม`,123,225)});for(let n of[-1,1]){let r=n*53.72;for(let t=-4;t<=4;t++)W(e,Ci,t,0,r,t,1.25,r,.043,12),H(e,Ei,t,.04,r,.21,.08,.19);for(let t=0;t<=3;t++)W(e,Ci,-4,.163+t*.36,r,4,.163+t*.36,r,.036,12);for(let t=-31;t<=31;t++)W(e,Ci,t*.125,.14,r,t*.125,1.22,r,.012,6);for(let n of[-2.5,.5,2.5])H(e,t,n,.858,r,.68,.34,.12)}}function Ni(e){let t=q(7530),n=[9724726,0xad7e35,7166002,9929800].map(e=>G(e,.78,0)),r=new pn;r.moveTo(-.03,0),r.lineTo(-.011,.012),r.lineTo(.014,.01),r.lineTo(.045,-.001),r.lineTo(0,-.013),r.closePath();let i=new it(r);for(let r=0;r<285;r++){let a=(t()<.5?-1:1)*(t()<.75?3.47+t()*.16:.32+t()*2.5),o=new z(i,n[r%4]);o.rotation.set(-1.54,0,t()*Oi),o.position.set(a,.003,t()*105-52),o.scale.setScalar(.32+t()*.95),e.add(o)}let a=K(320,170,e=>{e.fillStyle=`#e2c3a7`,e.fillRect(0,0,320,170),e.fillStyle=`#484039`,e.font=`bold 34px MoChit,sans-serif`,e.fillText(`หมอชิต → ๓๐ บาท`,26,71),e.font=`20px MoChit,sans-serif`,e.fillText(`ใช้ได้เฉพาะวันนี้เท่านั้น`,17,119)});for(let[t,n]of[[.51,6.78],[-1.196,-14.6],[2.81,25.6]])H(e,a,t,.002,n,.086,.046,.001,-Math.PI/2,0,-.57),Ar(e,Ti,t+.019,.003,n+.002,.0016,7e-4,.0016)}function Pi(e){let t=Ir(`concrete_floor`,7633796,.92,.8),n=Ir(`concrete_floor`,0xbcd8ff,.68,.6,`floor`),r=Ir(`concrete_floor_worn_001`,0xffffff,1.18,.74,`edge`);r.color.multiplyScalar(2.35);for(let[r,i,a,o]of[[0,8.5,21,66],[0,8.5,-36.84,34.32],[2.625,3.25,-15.84,7.68],[-2.625,3.25,-15.84,7.68]])H(e,t,r,-.892,a,i,1.754,o),Lr(e,n,r?Math.sign(r)*1.985:0,a,r?1.97:5.94,o,3.54);for(let t of[-1,1]){Lr(e,r,t*3.61,0,1.28,108,2.32);for(let n of[-41.25,-28,-11.97,3.8,18.01,38.4,49])H(e,Ei,t*2.01,8e-4,n,1.91,.001,.013);H(e,Ti,t*3.58,.001,0,.052,.002,108),H(e,G(0xc47134),t*4.127,.003,0,.077,.005,108),H(e,Ci,t*4.22,.002,0,.047,.005,108);for(let n=-53;n<54;n++){for(let r of[-.017,.017])H(e,Ci,t*3.58+r,.003,n+.5,.009,.007,.998);for(let r=0;r<16;r++)H(e,Ei,t*3.58,.004,n+r/16,.046,.006,.01)}}ki(e),Ai(e),ji(e),Mi(e),Ni(e)}function Fi(){return K(680,816,e=>{let t=e.createRadialGradient(390,242,43,523,291,810);t.addColorStop(0,`#d95123`),t.addColorStop(.69,`#801a11`),t.addColorStop(1,`#310f10`),e.fillStyle=t,e.fillRect(0,0,680,816);let n=q(321);for(let t=0;t<270;t++){let t=n()*680,r=n()*790,i=1+n()**5*25;Y(e,`#ffd3771a`,t,r,i,i,i/2)}e.save(),e.translate(431,396),e.rotate(.205);function r(t,n,r,i){let a=e.createLinearGradient(-n*.5,0,n*.5,0);i.forEach((e,t)=>a.addColorStop(t/(i.length-1),e)),e.fillStyle=a,e.beginPath(),e.roundRect(-n/2,t,n,r,13),e.fill()}let i=[`#55382c`,`#f0d5a7`,`#fff4d7`,`#ddb571`,`#c99853`,`#ffdfa9`,`#755433`];r(-234,247,479,i),r(-207,274,439,[`#100e14`,`#3c3936`,`#211e1f`,`#11101a`,`#0b0b0d`,`#2b2825`,`#111015`]),r(-221,262,27,i),r(202,264,24,i),X(e,`กาแฟ`,0,-89,82,`#eae4d3`,900,Ur),X(e,`คั่วเข้ม`,0,-13,31,`#f3ba65`),X(e,`ดำ`,0,60,66,J,900,`Georgia`),X(e,`ไม่หวาน`,0,132,44,`#ead39c`);for(let t=0;t<430;t++){let t=n()*250-125,r=n()*402-200,i=n()**3*6+.6;Y(e,`#00000073`,t,r,i,i,i*.5),Y(e,`#ffffff92`,t+1,r-.5,i*.6,i*.4,i*.2)}e.restore(),e.save(),e.translate(108,336),e.rotate(Math.PI/2),X(e,`พักสักครู่`,0,0,80,J),e.restore(),Y(e,`#110e11`,0,698,680,118),X(e,`กาแฟหมอชิต`,340,763,62,`#e9d8ba`,700,`Georgia`)},.063)}function Ii(){return K(400,410,e=>{Y(e,`#f3f5e9`,0,0,400,410),Y(e,`#226854`,10,10,380,390),X(e,`รีไซเคิล`,200,72,58,J);for(let t=0;t<3;t++){e.save(),e.translate(200,205),e.rotate(2.094395*t),e.translate(0,-57),e.fillStyle=J,e.beginPath();for(let[t,n]of[[-62,-14],[25,-14],[25,-34],[64,0],[25,34],[25,14],[-80,14]])e.lineTo(t,n);e.fill(),e.restore()}X(e,`เฉพาะขวดน้ำ`,200,349,48,J)},.058)}var Li=G(0xe2e1d8,.37,.25),Ri=G(0xb2b8b7,.28,.7),zi=G(5593432,.45,.56),Bi=G(2040868,.4,.18),Vi=G(1214373,.32,.28),Hi=G(0xff9816,.28,.12,.34),Ui=G(0xe2f9fe,.5,.08,1.42),Wi=new ot({color:0x9dc3c7,transparent:!0,depthWrite:!1,opacity:.079,roughness:.081,metalness:.26}),Gi=[[`น้ำแร่`,`ธรรมชาติ`,`#daebfb`,`#077597`,0xb3dbed],[`ชาเขียว`,`ใบชา`,`#6cb122`,`#f8ffdc`,0xb1a12e],[`ชาเข้ม`,`หอม`,`#165e32`,`#f3de79`,0x9e8b1d],[`โซดา`,`ซ่า`,`#0849c4`,`#f2f7ff`,0x9de1ff],[`กาแฟ`,`ดำ`,`#14171c`,`#dca865`,1775121],[`ลาเต้`,`นม`,`#ded9bb`,`#3b2117`,0xbf7d38],[`แอปเปิล`,`สด`,`#da2b16`,`#ffffff`,0xff9915],[`มะนาว`,`เปรี้ยว`,`#f4d929`,`#186346`,0xffd839],[`กาแฟ`,`หวานน้อย`,`#a8511d`,`#ffdb7c`,3219731],[`โคล่า`,`ดั้งเดิม`,`#be071e`,`#ffeee7`,2757905],[`เกลือแร่`,`กีฬา`,`#79d5de`,`#0949a7`,0xb2dcdf],[`ชาแดง`,`ยามบ่าย`,`#f5cda9`,`#932718`,0xd87b23]];function Ki(){let e=K(2048,1536,e=>{Gi.forEach(([t,n,r,i],a)=>{e.save(),e.translate(a%4*512,Math.floor(a/4)*512),Y(e,r,0,0,512,512),Y(e,i,0,14,512,8),Y(e,i,0,473,512,21),X(e,n,256,81,42,i),e.save(),e.translate(256,239),e.rotate(-.14),e.scale(1,1.87),X(e,t,0,0,284/t.length,i,900),e.restore(),Y(e,i,175,401,162,47,6),X(e,a===4||a===8?`185 ก.`:`500 มล.`,256,426,35,r);for(let t=0;t<21;t++)Y(e,i,12+t*4,97,1+t%4,233);let o=e.createLinearGradient(86,0,421,0);for(let[e,t]of[[0,.6],[.22,0],[.27,.25],[.55,0],[.61,.43],[.74,0],[1,.62]])o.addColorStop(e,`rgba(255,255,255,`+t+`)`);e.fillStyle=o,e.fillRect(0,0,512,512),e.restore()})},.42);return e.roughness=.28,Gi.map(([,,,,t],n)=>{let r=new fn(.032,.032,.11,12,1,!0,-Math.PI),i=r.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setXY(e,(n%4+.004+i.getX(e)*.992)/4,(2-Math.floor(n/4)+.004+i.getY(e)*.992)/3);return{bottle:r,print:e,liquid:G(t,.145,.21,.45),can:n===4||n===8}})}function qi(){return{prices:[!1,!0].map(e=>K(1550,51,t=>{Y(t,e?`#bd1e16`:`#1177ce`,0,0,1550,51);for(let n=0;n<12;n++){let r=(n+.5)*1550/12;Y(t,J,r-53,15,106,34,5),X(t,e?`เครื่องดื่มร้อน`:`เครื่องดื่มเย็น`,r,8,13,J),X(t,[`๑๔ บาท`,`๑๖ บาท`,`๑๕ บาท`,`๑๓ บาท`][n%4],r,33,30,Vr,900)}},.48)),ic:K(288,381,e=>{Y(e,Vr,0,0,288,381),Y(e,`#93dfcd`,18,21,252,89,6),X(e,`รับชำระเงิน`,144,52,29),X(e,`๐ บาท`,222,86,28),Y(e,`#27a4d2`,26,133,236,159,30),X(e,`แตะ`,144,196,92,J),X(e,`แตะบัตรที่นี่`,144,264,21,J),X(e,`บัตรโดยสาร`,144,335,23,J)},.64),logo:K(731,105,e=>{Y(e,`#f3faf7`,0,0,731,105),X(e,`น้ำใส`,158,45,91,`#00a3bc`,900),X(e,`พักที่สถานี`,492,51,35,`#045672`),Y(e,`#0885b0`,652,0,79,105),X(e,`๒๔ ชม.`,690,59,31,J)},.78),advert:K(850,300,e=>{let t=e.createLinearGradient(0,0,830,300);t.addColorStop(0,`#01558d`),t.addColorStop(1,`#73c9db`),e.fillStyle=t,e.fillRect(0,0,850,300);let n=q(51);for(let t=0;t<70;t++){let t=n()*850,r=n()*300,i=n()**3*28+3;Y(e,`#ffffff20`,t-i,r-i,i*2,i*2,i),Y(e,`#ffffff50`,t-i*.58,r-i*.46,i*.37,i*.32,i)}X(e,`น้ำจากต้นธาร`,318,112,70,J,600,Ur),X(e,`สดชื่นจากธรรมชาติ`,315,225,36,J),e.translate(734,141),e.rotate(.25),Y(e,`#a1deff`,-51,-92,102,219,24),Y(e,J,-26,-117,52,29,6),Y(e,`#f4fcff`,-52,-42,104,122,3),X(e,`น้ำแร่`,0,15,30,`#116887`)}),info:K(412,400,e=>{Y(e,J,0,0,412,400),Y(e,`#156287`,0,0,412,61),X(e,`หมายเลขตู้เครื่องดื่ม`,207,32,35,J),X(e,`ก ท – ๐ ๘ ๓ ๔`,206,113,53),X(e,`กรณีไม่ได้รับสินค้าหรือเงินทอน`,206,181,23),X(e,`แจ้งยอดเงินและชื่อสินค้า`,206,221,23),Y(e,`#fbe53a`,16,260,380,66),X(e,`กรุณาติดต่อเจ้าหน้าที่สถานี`,206,296,28),X(e,`ศูนย์บริการเครื่องดื่ม`,206,362,31)}),stock:Ki()}}function Ji(e,t,n){H(e,Ui,0,1.36,.241,1.113,.88,.03),H(e,Ui,0,1.737,.345,1.105,.015,.155);for(let r=0;r<3;r++){let i=.953+r*.268,a=r===0&&n,o=a?G(0xff400e,.27,.12,1.75):G(3717375,.25,.1,1.8);H(e,Li,0,i-.026,.349,1.109,.065,.193),Wr(e,t.prices[+a],0,i-.012,.447,1.1,.036),H(e,zi,0,i-.047,.445,1.102,.025,.012);for(let s=0;s<12;s++){let c=(s-5.5)*1.1/12,l=a?[4,8,5][s%3]:(s+r*3+ +!!n)%12,{bottle:u,print:d,liquid:f,can:p}=t.stock[l],m=new z(u,d);m.position.set(c,i+.079,.367),m.rotation.y=.085*Math.sin(31*s+r),e.add(m),W(e,p?Ri:f,c,i+.006,.367,c,i+.025,.367,.031,12),W(e,p?Ri:f,c,i+.133,.367,c,i+(p?.14:.168),.367,.031,12),p||(W(e,f,c,i+.167,.367,c,i+.18,.367,.023),W(e,l===1?Vi:Li,c,i+.18,.367,c,i+.201,.367,.015)),W(e,Ri,c,i-.047,.449,c,i-.047,.463,.011,10).scale.x*=2.42,W(e,o,c,i-.047,.463,c,i-.047,.466,.008,10).scale.x*=2.41}}H(e,Wi,0,1.319,.433,1.105,.847,.002);for(let t of[-1,1])H(e,Li,.585*t,1.374,.359,.061,.973,.187),H(e,Ri,.553*t,1.374,.445,.009,.964,.01)}function Yi(e,t,n,r,i){Mr(.28*r,n,.928,1.237);let a=Z(e,.28*r,0,n,r*Math.PI*.5),o=i?Vi:Li;U(a,o,0,.973,-.05,1.224,1.804,.643,.031),U(a,o,0,.481,.336,1.225,.819,.219,.019),H(a,zi,0,.892,.35,1.198,.009,.194),U(a,Li,0,1.793,.356,1.224,.139,.207,.013),Wr(a,t.logo,0,1.794,.46,.895,.124);for(let e of[-1,1]){H(a,zi,0,.057,e*.284,1.225,.077,.136),H(a,Bi,e*.606,.975,.255,.009,1.762,.024),W(a,Ri,.505*e,.027,.36,.505*e,.127,.36,.021),H(a,Bi,.49*e,.014,.1,.105,.027,.72),Wr(a,t.logo,.613*e,1.498,-.049,.58,.092,e*Math.PI*.5),Wr(a,t.info,.614*e,.609,.088,.18,.173,e*Math.PI*.5);for(let t=0;t<9;t++)H(a,zi,e*.6125,.153+t*.019,-.068,.002,.008,.357);for(let t=0;t<2;t++)H(a,Ri,.614*e,.353+t*.994,.255,.017,.115,.037)}Ji(a,t,i),U(a,Ri,.352,.68,.455,.415,.356,.031,.013),U(a,Bi,.266,.69,.495,.182,.261,.076,.019),Wr(a,t.ic,.266,.692,.534,.155,.211),W(a,Ri,.464,.762,.461,.464,.762,.502,.06,16),H(a,Bi,.464,.761,.505,.009,.067,.007),W(a,Hi,.465,.619,.479,.465,.619,.509,.029,12),U(a,Hi,.487,.617,.516,.084,.021,.025,.007,0,0,-.34),H(a,Bi,.339,.45,.459,.222,.061,.039),H(a,Hi,.339,.451,.482,.175,.006,.008),U(a,Ri,.353,.303,.455,.197,.129,.028,.009),H(a,Bi,.353,.302,.474,.175,.106,.009),H(a,Ri,.353,.325,.481,.163,.052,.009,-.18),W(a,zi,.553,.424,.438,.553,.424,.462,.016),H(a,Bi,.553,.424,.463,.004,.019,.006),U(a,Ri,-.223,.392,.461,.689,.223,.043,.016),U(a,Bi,-.223,.392,.482,.641,.192,.026,.009),H(a,zi,-.223,.421,.497,.612,.121,.014,-.11),H(a,Ri,-.223,.337,.495,.619,.014,.036),H(a,Ui,-.223,.472,.507,.556,.006,.006),Wr(a,t.advert,-.219,.687,.447,.653,.227);for(let e=0;e<6;e++)H(a,zi,-.079,.128+e*.019,.447,.918,.006,.004);for(let e=0;e<12;e++)H(a,o,-.546+e*.083,.167,.45,.008,.122,.005);H(a,zi,0,.94,-.376,1.135,1.652,.014),H(a,o,0,.94,-.384,1.106,1.634,.016);for(let e=0;e<10;e++)H(a,zi,0,.233+e*.02,-.394,.68,.009,.005);W(a,Bi,-.5,.049,-.411,-.5,.45,-.39,.019),W(a,Bi,-.5,.049,-.411,.59,.033,-.415,.019)}function Xi(e,t,n){Mr(.258*n,t,.577,.655);let r=Z(e,.258*n,0,t,n*Math.PI/2);U(r,zi,0,.552,0,.65,1.043,.554,.028),U(r,Bi,0,.58,.275,.605,.968,.023,.011),H(r,zi,0,.376,.298,.567,.512,.018),H(r,Bi,0,.041,0,.629,.082,.486),H(r,Ri,0,.651,.313,.58,.015,.012),Wr(r,K(620,107,e=>{Y(e,J,0,0,620,107),Y(e,`#0684b2`,0,0,310,34),Y(e,`#19824c`,310,0,310,34),X(e,`กระป๋องและขวด`,156,18,25,J),X(e,`ขวดพลาสติก`,465,18,25,J),X(e,`ขวดแก้ว`,156,75,34),X(e,`ขวดน้ำ`,465,75,34)}),0,.744,.288,.57,.098),Wr(r,Ii(),-.326,.711,.03,.241,.248,-Math.PI*.5);for(let e of[-.326,.326]){H(r,Bi,e,.153,0,.004,.006,.496),H(r,Bi,e,.99,0,.004,.007,.496);for(let t=-1;t<=1;t++)H(r,Bi,e,.231+t*.022,0,.004,.007,.28)}for(let e of[-1,1])W(r,Ri,.141*e,.909,.285,.141*e,.909,.306,.099,24),W(r,G(461066),.141*e,.909,.305,.141*e,.909,.312,.081,24),W(r,Ri,.256*e,.598,.307,.256*e,.598,.316,.011)}function Zi(e){let t=qi();Yi(e,t,4.55,1,!1),Wr(e,Fi(),.24,1.43,5.166,.568,.681),Yi(e,t,3.21,1,!0),Yi(e,t,-28.36,-1,!1),Xi(e,5.57,1),Xi(e,-29.38,-1);let n=new z(t.stock[9].bottle,t.stock[9].print);n.rotation.set(.17,.4,1.58),n.position.set(.501,.029,5.17),n.scale.set(.89,.72,.92),e.add(n),W(e,Ri,.464,.029,5.187,.539,.029,5.154,.026,12)}function Qi(e){let t=q(207),n=e.createLinearGradient(0,40,792,0);for(let e=0;e<=31;e++)n.addColorStop(e/31,e%7==0?`#ffffff1b`:`#2818050c`);e.fillStyle=n,e.fillRect(0,0,800,1100);for(let n=0;n<7e3;n++)Y(e,n%3==0?`#ffffff35`:`#301a1018`,t()*790,t()*1100,t()*2+1,1)}function $i(e,t,n,r,i,a){e.save(),e.translate(n,r),e.rotate(Math.PI/2),X(e,t,i*1.5,0,i*.77,a),e.restore()}function ea(){return K(800,1100,e=>{let t=`#172f54`;Y(e,J,0,0,800,1100),Y(e,t,0,0,800,94),X(e,`แผนที่รถไฟฟ้ากรุงเทพฯ`,251,49,41,J,700,void 0,462),X(e,`เส้นทางจำลอง`,637,48,26,J,700,void 0,264);let n=[[Hr,0,380,420,380,492,452,642,452,687,407,687,256],[`#f8bf04`,0,394,412,394,484,466,760,466,800,426],[`#569ecb`,555,100,555,194,662,301,662,716,780,834,780,931],[`#57a347`,368,370,368,602,461,695,648,695,648,306,539,197,442,197,368,271,368,370],[`#e34842`,800,250,734,250,585,399,505,399,473,367,301,367,280,388,280,597],[`#19549d`,0,725,155,725,326,554,504,554,615,443,615,223,727,111],[`#be5199`,0,809,138,809,301,646,457,646,740,363,800,363],[`#8856b3`,260,922,260,867,557,570,675,570,769,664,800,664],[`#066961`,162,94,162,155,700,693,700,926],[`#ec8121`,0,288,260,288,443,105],[`#66ac96`,0,553,211,553,531,233,800,233],[`#9e493b`,112,96,112,505,0,617],[`#ddba83`,56,925,220,761,493,761,619,887,800,887],[`#2486a5`,0,199,268,199,382,313,610,313,800,123]];for(let[t,...r]of n){e.beginPath(),e.moveTo(r[0],r[1]);for(let t=2;t<r.length;t+=2)e.lineTo(r[t],r[t+1]);e.strokeStyle=t,e.lineWidth=8,e.stroke();for(let t=2;t<r.length;t+=2){let n=r[t-2],i=r[t-1],a=r[t]-n,o=r[t+1]-i,s=Math.ceil(Math.hypot(a,o)/50);for(let t=0;t<s;t++){let r=n+a*t/s,c=i+o*t/s;Y(e,Vr,r-6,c-6,12,12,5),Y(e,J,r-4,c-4,8,8,4)}}}for(let[t,n,r]of[[`อารีย์`,368,393],[`สยาม`,395,642],[`สนามเป้า`,268,379],[`พญาไท`,84,378],[`อโศก`,665,451],[`ชิดลม`,662,576],[`คูคต`,404,236],[`ลาดพร้าว`,650,288],[`พร้อมพงษ์`,611,697],[`เพลินจิต`,367,569],[`เคหะฯ`,292,826],[`ศาลาแดง`,497,696],[`นานา`,541,397],[`ห้าแยก`,474,195],[`สะพานควาย`,144,381]])Y(e,J,n-37,r-16,74,30,3),X(e,t,n,r,18);Y(e,`#d1212c`,158,302,118,49,9),X(e,`หมอชิต`,217,326,31,J),Y(e,`#d1212c`,211,339,12,45),Y(e,t,0,935,800,165),X(e,`สายสุขุมวิท`,173,991,36,J),X(e,`จุดเปลี่ยนเส้นทาง`,536,989,28,J),X(e,`ไปศูนย์ข้อมูล กรุณาใช้ชานชาลา ๑`,387,1052,24,J),Qi(e)},.16)}function ta(){return K(800,1100,e=>{let t=`#113462`,n=`#eb4417`;Y(e,`#f9e9ce`,0,0,800,1100);for(let r of[87,226,350,462,591,735]){let i=230+70*Math.sin(r*2);Y(e,t,r-6,0,12,i),Y(e,Vr,r-48,i-137,96,279),Y(e,n,r-61,i-116,122,234,53);for(let t=-8;t<=8;t++)Y(e,`#712a224c`,r-51,i+t*13,102,3);$i(e,`หมอชิต`,r,i-52,45,`#ffebc5`)}X(e,`เทศกาลจตุจักร`,400,442,38,t),X(e,`กรุงเทพฯ หมอชิต`,400,565,121,t,700,Ur),X(e,`งานดนตรี`,400,731,141,n,700,Ur),Y(e,t,0,843,800,257),X(e,`๒๙–๓๐ ส.ค.`,400,931,85,J),X(e,`ห้าโมงเย็นถึงสองทุ่ม สวนจตุจักร`,400,1028,34,J),Qi(e)},.11)}async function na(){let e=new dt().setPath(`./station/`),[t,n]=await Promise.all([e.loadAsync(`kanchanaburi.webp`),e.loadAsync(`ramen.webp`)]);return[K(800,1100,e=>{Y(e,`#f9f4e9`,0,0,800,1100),e.drawImage(t,0,0,800,534),e.save(),e.shadowColor=`#092041`,e.shadowBlur=14,X(e,`นั่งรถไฟเที่ยวไทย`,312,87,64,J),e.restore(),X(e,`เส้นทางสายกาญจน์`,400,634,64,`#142444`),X(e,`เลียบลำน้ำแควน้อย ผ่านสะพานถ้ำกระแซ`,400,730,36,`#112243`,500,void 0,716),Y(e,Hr,67,795,665,4),X(e,`นิทรรศการภาพถ่ายรถไฟไทย`,400,870,43),X(e,`10:00–18:00   ปิดวันจันทร์   เข้าชมฟรี`,400,953,34),X(e,`หอนิทรรศการ สถานีหมอชิต`,400,1030,28,`#1c5889`),Qi(e)},.14),K(800,1100,e=>{Y(e,`#241c1b`,0,0,800,1100),e.drawImage(n,-237,229,1333,751);let t=e.createLinearGradient(0,90,0,1e3);t.addColorStop(.14,`#241c1b`),t.addColorStop(.36,`#241c1b00`),t.addColorStop(.77,`#241c1b00`),t.addColorStop(.98,`#241c1b`),e.fillStyle=t,e.fillRect(0,90,800,910),X(e,`อร่อยทุกหยด`,402,153,88,J,700,Ur),Y(e,`#c32815`,639,323,98,435),$i(e,`รสจัดจ้าน`,687,425,64,J),X(e,`ร้านราเมง`,329,924,78,J,700,Ur),X(e,`เดินจากสถานีหมอชิต ๑ นาที`,302,1028,34,J,700,void 0,522),X(e,`เปิดทุกวัน`,670,1028,30,`#ffc756`),Qi(e)},.13),ta(),ea()]}var ra=G(0x989c9a,.34,.72),ia=G(5725017,.55,.53),aa=G(0xb8b6a9,.52,.31),oa=G(2631976,.6,.12),sa=G(0xc47732,.34,.055),ca=G(0xd38f43,.35,.05),la=G(0xcead79,.4,.055);function ua(e,t,n,r){e.position.x===0&&Mr(0,t,.55,1.997);let i=Z(e,0,0,t,Math.PI/2);H(i,ia,0,1.434,0,1.978,1.462,.125),U(i,ra,0,2.167,0,2.023,.063,.192,.011),H(i,ia,0,.688,0,1.976,.039,.156);for(let e of[-1,1]){let t=.941*e;H(i,ra,t,1.076,0,.069,2.152,.16),H(i,ia,t,.023,0,.139,.045,.505),H(i,ra,t,.108,0,.084,.143,.197);for(let e of[-1,1])W(i,ra,t,.045,.19*e,t,.063,.19*e,.019,6);let a=Z(i,0,1.436,.067*e,e===1?0:Math.PI);H(a,oa,0,0,0,1.814,1.395,.024),H(a,aa,0,0,.012,1.793,1.366,.018),H(a,ra,0,0,.032,.024,1.371,.023),H(a,ra,0,-.661,.027,1.82,.033,.031),H(a,ra,0,.661,.027,1.82,.033,.031);for(let t of[-1,1]){let i=(r+(e>0?0:2)+(t<0?0:1))%n.length,o=t*.449;Wr(a,n[i],o,.006,.024,.856,1.205,0,0,.003*e*t);for(let e of[-1,1])W(a,ra,o+e*.375,.578,.024,o+e*.375,.578,.03,.009,6);H(a,ia,o,.636,.043,.121,.018,.011)}}}function da(){let e=[[.337,.537],[.37,.552],[.427,.547],[.447,.514],[.451,.447],[.422,.244],[.43,.171],[.469,.13],[.525,.128],[.613,.105],[.729,.068],[.783,.052],[.799,.031],[.793,.008],[.77,.002],[.686,.024],[.568,.065],[.46,.082],[.411,.106],[.384,.179],[.39,.373],[.407,.478],[.387,.504],[.328,.508]],t=[-1,-.962,-.82,-.5,0,.5,.82,.962,1],n=[],r=[],i=[];for(let a=0;a<e.length;a++){let[o,s]=e[a],c=Math.min(1,Math.max(0,(o-.43)/.13));for(let l=0;l<t.length;l++){let u=t[l],d=u**2,f=(c*.057+(1-c)*.029)*d,p=Math.abs(u)===1?-.012:0,m=.239-.022*c-.015*(Math.max(.75,o)-.75)/.05;if(n.push(m*u,o+(f+p)*(1-c)-.028*d**4*c,s+(f+p)*c-.019*d**3*(1-c)),r.push(u*.5+.5,a/e.length),l===0)continue;let h=a*t.length+l-1,g=(a+1)%e.length*t.length+l-1;i.push(h,h+1,g,g,h+1,g+1)}}for(let a of[0,t.length-1]){let o=n.length/3,s=[];for(let i=0;i<e.length;i++){let e=(i*t.length+a)*3;n.push(n[e],n[e+1],n[e+2]),r.push(n[e+2],n[e+1]),s.push(new $t(n[e+1],n[e+2]))}for(let[e,t,n]of At.triangulateShape(s,[]))a===0?i.push(o+e,o+n,o+t):i.push(o+e,o+t,o+n)}let a=new sn;return a.setAttribute(`position`,new pt(n,3)),a.setAttribute(`uv`,new pt(r,2)),a.setIndex(i),a.computeVertexNormals(),a}function fa(e,t,n,r,i){let a=n*.53;e.position.x===0&&Mr(0,t,1.28,a+.11);let o=Z(e,0,0,t,Math.PI/2);for(let e of[a*.382,-a*.382]){U(o,ia,e,.052,0,.104,.098,.955,.024);for(let t of[-1,1])H(o,oa,e,.016,t*.425,.126,.031,.169),W(o,ra,e,.086,t*.421,e,.112,t*.421,.015,6),H(o,ia,e,.211,t*.232,.069,.322,.126,-.225*t);H(o,ia,e,.302,0,.067,.072,.988)}for(let e of[-1,1]){let t=Z(o,0,0,e*.041,e<0?Math.PI:0);H(t,ia,0,.34,.266,a+.047,.079,.193),H(t,ra,0,.342,.373,a+.038,.019,.025);for(let a=0;a<n;a++){let o=(a-(n-1)*.5)*.53,s=new z(r,a===0||a===n-1?i:(a+e)%2?sa:ca);s.position.set(o,0,0),t.add(s),H(t,ia,o,.386,.245,.285,.044,.199);for(let e of[-1,1])W(t,ra,o+.135*e,.68,.056,o+.135*e,.68,.108,.009)}for(let e=0;e<=n;e++){if(e!==0&&e!==n&&e%2==1)continue;let r=(e-n*.5)*.53;H(t,ia,r,.403,.271,.039,.124,.138),W(t,ra,r,.401,.24,r,.608,.129,.019),W(t,ra,r,.421,.309,r,.614,.405,.019),U(t,oa,r,.618,.266,.05,.045,.355,.02)}}}function pa(e){let t=K(480,680,e=>{Y(e,`#cec7b3`,0,0,480,680),X(e,`ข่าววันนี้`,242,64,73,Vr,700,Ur),Y(e,Vr,18,119,444,3),X(e,`ฉบับเย็น ศิลปวัฒนธรรม กรุงเทพฯ`,239,148,23),Y(e,Vr,18,172,444,6),Y(e,`#75838a`,32,195,197,133),Y(e,`#333837`,32,275,197,53);let t=q(275);for(let n=0;n<32;n++){let r=t()*80;Y(e,n%2?`#323736`:`#656560`,33+n*6,289-r,8,r)}e.save(),e.translate(398,416),e.rotate(Math.PI/2),X(e,`ร้อนนี้ที่จตุจักร`,0,0,47),e.restore();for(let n=24;n<338;n+=20)for(let r=n<230?356:204;r<645;r+=15)t()>.1&&Y(e,`#504a40`,n,r,12,t()*6+4)});H(e,G(0xaf9d7e),.374,.449,-3.97,.22,.012,.165,0,.17,.142),Wr(e,t,.374,.458,-3.97,.165,.22,Math.PI/2+.17,-Math.PI/2-.142)}function ma(e,t,n,r){let i=Z(e,t,.016,n,r);i.rotation.z=.216;let a=G(2437713,.71,0),o=G(6838342,.48,.12);W(i,ra,0,0,0,0,.761,0,.006),W(i,oa,0,-.012,0,0,.038,0,.008);for(let e=0;e<9;e++){let t=e*2*Math.PI/9,n=.034*Math.cos(t),r=.034*Math.sin(t);W(i,a,n*.17,.077,r*.17,n*.84,.626,r*.84,.014,6),W(i,a,n*.84,.626,r*.84,n,.718+Math.cos(t*7)*.013,r,.017,6)}W(i,o,0,.59,0,0,.617,0,.047);let s=new ln([new B(0,.744,0),new B(0,.84,0),new B(.012,.871,0),new B(.057,.88,0),new B(.081,.863,0),new B(.081,.834,0)]);i.add(new z(new wt(s,16,.012,8,!1),o))}async function ha(e,t){let n=await na();await Kn();let r=Z(e,0,0,0);r.name=`อุปกรณ์สถานีหมอชิต`,ii(r),await Kn(),Zi(r),await Kn();let i=da();for(let e of[-44,-20,-4,28,44])fa(t,e,6,i,la);for(let[e,r]of[-35,-28,-11,5,12,20,35].entries())ua(t,r,n,e%4);for(let e of[-43.84,-34.8,-4,20.33,35.7,45.6])fa(r,e,5,i,e<0?la:ca);pa(r),ma(r,.394,7.917,-.3),ma(r,-.171,-2.483,-Math.PI/2),[-38.12,-21.67,-6.56,1.52,12.68,27.4,42.41].forEach((e,t)=>ua(r,e,n,(t*3+2)%4))}function ga(e,t,n,r,i,a=`#202528`){e.font=`bold `+n+`px MoChit,Arial, "Yu Gothic", Meiryo, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=a,e.fillText(t,r,i)}function _a(e,t,n,r){let i=q(r),a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,`rgba(48,34,16,0.38)`),a.addColorStop(.04,`rgba(70,57,19,.04)`),a.addColorStop(.64,`rgba(70,57,19,0)`),a.addColorStop(.94,`rgba(50,36,19,.12)`),a.addColorStop(1,`rgba(36,27,21,.45)`),e.fillStyle=a,e.fillRect(0,0,t,n);for(let r=0;r<280;r++){let r=i()*t,a=.5+i()**3*12,o=e.createLinearGradient(0,0,0,n*(.06+i()**2));o.addColorStop(0,`rgba(76,46,21,`+(.02+i()**2*.17)+`)`),o.addColorStop(1,`rgba(120,65,28,0)`),e.fillStyle=o,e.fillRect(r,0,a,n)}for(let r=0;r<8e3;r++)e.fillStyle=r%4?`#26170e22`:`#dad5bd24`,e.fillRect(i()*t,n*(1-i()**2),i()*1.8,i()*2);for(let r=0;r<80;r++){let a=i()*t,o=n*(1-i()**3);e.strokeStyle=r%3?`#150e0c29`:`#faf4da65`,e.lineWidth=i()*2,e.beginPath(),e.moveTo(a,o),e.lineTo(a+(i()-.5)*150,o+(i()-.5)*30),e.stroke()}}function va(){let e=K(768,576,e=>{e.fillStyle=`rgba(97,159,152,.105)`,e.fillRect(0,0,768,576),e.fillStyle=`#b7c7c6ce`;for(let t of[102,115,128])for(let n=0;n<768;n+=16)e.beginPath(),e.arc(n+8,t,t===115?3:1.5,0,2*Math.PI),e.fill();ga(e,`กระจกนิรภัย   ●   12`,8,104,556,`#9daba9cf`),_a(e,768,576,56)});e.transparent=!0,e.depthWrite=!1,e.side=2,e.forceSinglePass=!0,e.roughness=.17,e.metalness=.24;let t=K(1536,1344,e=>{for(let t=0;t<21;t++){let n=t%3*512,r=Math.floor(t/3)*192;e.save(),e.translate(n,r),e.fillStyle=`#332e29`,e.fillRect(0,0,512,192),e.fillStyle=`#f6f5ed`,e.fillRect(4,4,504,184),e.fillStyle=`#e6580a`,e.fillRect(4,4,504,12),ga(e,String(3+Math.floor(t/4)),132,78,92),ga(e,`ตู้ที่`,46,191,103),ga(e,String(t%4+1),124,329,96),ga(e,`ประตู`,39,432,106),ga(e,`ขบวน`,24,184,153),ga(e,`ลำดับ`,24,420,153),e.fillStyle=`#585955`,e.fillRect(255,29,2,142),e.restore()}}),n=K(768,200,e=>{e.fillStyle=`#eee9db`,e.fillRect(0,0,768,200),e.fillStyle=`#fac500`,e.fillRect(3,3,762,72),e.fillStyle=`#1f2426`,e.beginPath(),e.moveTo(94,14),e.lineTo(177,159),e.lineTo(11,159),e.fill(),ga(e,`!`,100,94,112,`#ffce24`),ga(e,`ระวังประตูกั้นชานชาลา`,41,470,41),ga(e,`กรุณายืนห่างจากประตู`,34,469,113),ga(e,`โปรดรอหลังเส้นสีเหลือง`,24,466,166),_a(e,768,200,82)}),r=K(384,432,e=>{e.fillStyle=`#c22518`,e.fillRect(0,0,384,432),e.fillStyle=`#fffefa`,e.fillRect(7,7,370,321),e.fillStyle=`#1c1c1a`,e.fillRect(82,104,33,149),e.fillRect(116,143,42,77),e.fillRect(153,147,116,24);for(let t=0;t<4;t++)e.fillRect(118+t*20,170,15,49-t*3);e.strokeStyle=`#d12317`,e.lineWidth=24,e.beginPath(),e.arc(192,168,132,0,Math.PI*2),e.moveTo(92,75),e.lineTo(280,264),e.stroke(),ga(e,`ห้ามจับ`,49,192,367,`#fffcf5`),ga(e,`ระวังหนีบมือ`,24,192,409,`#fffcf5`)}),i=[24,573,4612].map(e=>{let t=K(320,640,t=>{t.fillStyle=`#dbdcd5`,t.fillRect(0,0,320,640),t.fillStyle=`#ec600d`,t.fillRect(0,62,320,52),t.fillStyle=`#d34009`,t.fillRect(0,119,320,9),t.fillStyle=`#232426`,t.fillRect(19,510,65,31),ga(t,`รหัสผลิต`,8,52,518,`#bdbdb1`),ga(t,`๒๑-`+(7e3+e),8,52,530,`#bdbdb1`);for(let e=0;e<10;e++)t.fillStyle=`#a3a29a`,t.fillRect(168,481+e*9,120,5),t.fillStyle=`#35342e`,t.fillRect(170,482+e*9,116,2);_a(t,320,640,e)});return t.roughness=.5,t.metalness=.18,t}),a=K(320,304,e=>{e.fillStyle=`#b61a12`,e.fillRect(0,0,320,304),ga(e,`เปิดฉุกเฉิน`,40,160,43,`#fffaec`),ga(e,`ฉุกเฉิน`,24,160,272,`#fffaec`)}),o=K(768,384,e=>{let t=q(48792);e.fillStyle=`#c5c8c4`,e.fillRect(0,0,768,384);for(let n=0;n<5400;n++)e.fillStyle=n%3?`#eae5d831`:`#3830292a`,e.fillRect(t()*900-132,t()*384,15+t()*117,.65);_a(e,768,384,17);for(let t of[33,735])for(let n of[35,349])e.fillStyle=`#3d3c37`,e.beginPath(),e.arc(t,n,10,0,Math.PI*2),e.fill(),e.fillStyle=`#bab9b2`,e.beginPath(),e.arc(t,n,8.4,0,Math.PI*2),e.fill(),e.fillStyle=`#342e27`,e.fillRect(t-6,n-1.5,12,3),e.fillRect(t-1.5,n-6,3,12)});return o.metalness=.73,o.roughness=.35,o.bumpMap=o.map,o.bumpScale=35e-5,{glass:e,boards:t,notice:n,red:r,panels:i,stop:a,brushed:o}}function ya(e,t,n,r,i,a,o,s,c=3,l=7){let u=new Ct(a,o);if(s!==void 0){let e=u.attributes.uv;for(let t=0;t<e.count;t++){let n=(s%c+.003+e.getX(t)*.994)/c,r=(l-1-Math.floor(s/c)+.006+e.getY(t)*.988)/l;e.setXY(t,n,r)}}let d=new z(u,t);return d.position.set(n,r,i),e.add(d),d}var ba=G(0xc6cbc6,.32,.69),xa=G(0xd9dcd6,.21,.77),Sa=G(9013633,.56,.56),Ca=G(2106146,.75),wa=G(3422262,.81),Ta=G(0xe75e10,.48),Ea=G(0xfab620,.47),Da=G(0xd6d8d1,.47,.18),Oa=G(0xa1fdb6,.18,.15,1.4);function ka(e,t,n){let r=t*.55;ya(e,n.glass,r,.614,0,1.048,.815);for(let[t,n]of[[.171,.104],[1.05,.126]])U(e,ba,r,t,0,1.089,n,.069,.008),H(e,Ca,r,t>.5?.984:.226,.003,1.08,.014,.043),H(e,xa,r,t+n/2-.006,.035,1.076,.008,.004);H(e,wa,t*.009,.618,0,.017,.966,.054),H(e,Ca,t*.065,.604,0,.017,.762,.037),H(e,ba,t*.041,.611,0,.049,.819,.061),H(e,Ea,t*.04,.611,.031,.036,.81,.003),H(e,Ca,t*1.079,.601,0,.025,.8,.069),H(e,Ta,r,1.038,.0356,1.054,.049,.003),H(e,Ta,r,.154,.035,1.048,.011,.003);for(let n of[0,1])for(let r of[-1,1])H(e,Da,t*(.124+n*.033),1.038+r*.01,.038,.01,.03,.002,0,0,t*r*.78);t===1&&ya(e,n.red,.906,.775,.004,.106,.12)}function Aa(e,t,n,r){let i=t*1.39;H(e,wa,i,.026,0,.61,.05,.348),H(e,Sa,i,.089,0,.555,.095,.29),U(e,Da,i,.646,0,.58,1.111,.307,.02),H(e,Ca,i,.654,.151,.534,1.064,.012),ya(e,r.panels[(n+t+3)%3],i,.654,.159,.527,1.056),U(e,Sa,i,1.209,0,.574,.038,.307,.009),U(e,ba,i,1.229,0,.582,.033,.315,.013),ya(e,r.brushed,i,1.246,0,.555,.287).rotation.x=-Math.PI/2,t>0&&n%4!=0?ya(e,r.notice,i,1.247,.008,.312,.081).rotation.x=-Math.PI/2:(H(e,Ca,i,1.248,.044,.202,.004,.049),H(e,wa,i,1.251,.044,.177,.003,.029),H(e,Oa,i,1.253,.044,.118,.002,.013)),H(e,wa,t*1.096,.657,0,.017,1.067,.217),H(e,Ca,t*1.112,1.061,.073,.034,.244,.085),H(e,Ea,t*1.12,.615,.146,.012,1.013,.016);for(let t of[-1,1]){for(let n of[.166,1.142]){let r=i+.229*t;W(e,Sa,r,n,.159,r,n,.164,.009,6),H(e,Ca,r,n,.1645,.009,.0026,.001,0,0,t*.69)}W(e,ba,i+t*.172,.046,.156,i+t*.172,.062,.156,.018,6)}W(e,Sa,i,.866,.159,i,.866,.174,.021,10),H(e,Ca,i,.866,.175,.006,.022,.002),H(e,Ca,i,1.196,.155,.243,.026,.012),H(e,Oa,i,1.196,.162,.149,.012,.005),t===1?(ya(e,r.boards,i,1.047,.162,.313,.118,n),n%4==0?(ya(e,r.stop,i,.656,.162,.192,.184),W(e,Ca,i,.656,.163,i,.656,.187,.054,12),W(e,ja,i,.656,.187,i,.656,.219,.042,12),H(e,ba,i,.745,.213,.206,.008,.104)):ya(e,r.notice,i,.693,.161,.359,.094)):ya(e,r.red,i,1.046,.161,.091,.102)}var ja=G(0xbf2314,.45);function Ma(e,t,n){if(H(e,Ca,2.5,1.186,0,1.646,.045,.242),U(e,ba,2.5,1.213,0,1.636,.05,.258,.012),U(e,Da,2.5,1.061,0,1.637,.242,.217,.014),H(e,Ta,2.5,1.037,.109,1.63,.086,.004),H(e,Ta,2.5,.972,.109,1.63,.015,.004),H(e,Sa,2.5,.925,0,1.64,.037,.151),H(e,Sa,2.5,.105,0,1.64,.133,.182),H(e,Da,2.5,.195,0,1.64,.083,.2),t%4==3){H(e,wa,2.5,.566,0,1.641,.69,.158);for(let t of[-1,1]){let n=2.5+t*.407;U(e,Da,n,.57,.054,.808,.667,.093,.01);for(let r of[.34,.81])W(e,ba,n+t*.39,r-.045,.113,n+t*.39,r+.045,.113,.014,8);H(e,Ca,n-t*.317,.622,.104,.069,.108,.01),H(e,ba,n-t*.317,.617,.115,.024,.077,.012)}ya(e,n.notice,2.5,1.058,.117,.434,.113)}else for(let t=-5;t<=5;t++)H(e,ba,2.5+t*.14,.57,-.003,t?.025:.049,.69,.052)}var Na=[new ft,new ft];function Pa(e){let t=va();for(let n of[1,-1])for(let r=0;r<=20;r++){let i=new ft;i.rotation.y=-n*Math.PI/2,i.position.set(n*3.9,0,(r-10)*5*n),e.add(i);for(let e of[-1,1]){if(n===-1){let n=new ft;n.position.copy(i.position),n.rotation.copy(i.rotation),Na[e===1?0:1].add(n),ka(n,e,t)}else ka(i,e,t);Aa(i,e,r,t)}r<20?Ma(i,r,t):Fa(i,1),r===0&&Fa(i,-1)}}function Fa(e,t){for(let n=0;n<12;n++){let r=t*(1.77+n*.164);W(e,Sa,r,.159,0,r,1.121,0,.013)}for(let n of[2.68,3.65])H(e,Sa,t*n,.566,0,.077,1.132,.077),H(e,Ca,t*n,.022,0,.161,.044,.193);for(let n of[.159,1.121])W(e,ba,t*1.68,n,0,t*3.72,n,0,.034)}var Ia=G(6314834,.92,.015),La=G(7226155,.83,.31),Ra=G(3155233,.75,.25),za=G(0xc8c5b8,.22,.86),Ba=G(6510409,.49,.53),Va=G(2170653,.83,.05),Ha=G(8486769,.73,.32),Ua=G(0xc89235,.61,.17);function Wa(){let e=Fr(`ballast`);return new ot({map:e,normalMap:Fr(`ballast-normal`),normalScale:new $t(1.23,1.23),roughness:.92,aoMap:e,aoMapIntensity:.82})}function Ga(e,t,n,r,i,a,o,s){let c=q(s),l=new Ct(i,a,9,Math.ceil(a*1.6)),{position:u,uv:d}=l.attributes;for(let e=0;e<d.count;e++){let t=u.getX(e),a=u.getY(e),o=Math.min(0,i/2-.68-Math.abs(t));u.setZ(e,o*.3+(c()-.5)*.04),d.setXY(e,(n+t)/3,(a-r)/3)}l.computeVertexNormals();let f=new z(l,t);f.rotation.x=-Math.PI/2,f.position.set(n,o,r),e.add(f)}function Ka(e,t){for(let n of[-1,1]){let r=t+n*.5675;H(e,Ba,r,-1.109,0,.069,.018,360),H(e,za,r,-1.099,0,.063,.004,360),H(e,La,r,-1.131,0,.064,.026,360),H(e,La,r,-1.194,0,.018,.104,360),H(e,Ra,r,-1.247,0,.095,.019,360),H(e,La,r,-1.258,0,.144,.016,360);for(let t=-5;t<=5;t++){let n=12.5*t+4.5;H(e,Ba,r,-1.194,n,.047,.079,.67);for(let t=-2;t<=2;t++)W(e,Ra,r-.036,-1.19,n+t*.128,r+.036,-1.19,n+t*.128,.019,6)}}}function qa(e,t){let n=[Ia,G(7169623,.91,.04),G(5525575,.95,.02)],r=q(43299);for(let i=-288;i<288;i++){let a=(i+.5)*.625;if(H(e,n[Math.floor(r()*3)],t,-1.365,a,2.08,.16,.246,0,(r()-.5)*.019),!(Math.abs(a)>61))for(let n of[-1,1]){let r=t+n*.5675;H(e,Ra,r,-1.274,a,.325,.024,.187);for(let t of[-1,1]){let n=r+t*.112;H(e,Ba,n-.025*t,-1.236,a,.093,.023,.097,0,0,-.29*t),W(e,La,n,-1.244,a,n,-1.207,a,.024,6)}}}}function Ja(e,t){let n=q(52642),r=[7103062,4801090,8946042],i=new nt,a=i.attributes.position;for(let o of r){let r=i.clone(),s=[],c=[];for(let e=0;e<1050;e++){let e=t+(n()-.5)*2.86,r=(n()-.5)*112;if(Math.abs(r-Math.round(r/.625)*.625)>.21&&Math.abs(e-t)<1.06)continue;let i=n()*6.283,o=.017+n()*.037,l=.02+n()*.042,u=.014+n()*.035,d=(n()-.5)*.025,f=-1.372+n()*.022;for(let t=0;t<a.count;t++){let n=o*a.getX(t)+d*a.getY(t),p=l*a.getZ(t);s.push(e+n*Math.cos(i)-p*Math.sin(i),f+u*a.getY(t),r+p*Math.cos(i)+n*Math.sin(i)),c.push(n,p)}}r.setAttribute(`position`,new pt(s,3)),r.setAttribute(`uv`,new pt(c,2)),r.deleteAttribute(`normal`),r.computeVertexNormals(),e.add(new z(r,G(o,.91,.025)))}}function Ya(e,t){let n=7.58*t;H(e,Ia,n,-1.382,0,.391,.32,360),H(e,Ha,n,-1.202,0,.397,.042,360);for(let t of[-.13,-.04,.037])W(e,Va,n+t,-1.142,-180,n+t,-1.142,180,.04,7);for(let r=-25;r<=25;r++){let i=r*2.5;if(H(e,Ba,n,-1.092,i,.354,.016,.038),H(e,Ra,n,-1.179,i+.05,.391,.009,.018),r%3==0){let r=7.166*t;H(e,Ia,r,-1.267,i,.314,.216,.516),H(e,Ha,r,-1.11,i,.274,.164,.429),H(e,Ba,r,-1.028,i,.309,.031,.459),H(e,Ua,r,-1.009,i,.144,.009,.257);for(let t of[-1,1])W(e,Va,r,-1.113,i+t*.191,n,-1.133,i+t*.854,.022)}}for(let n=-3;n<=3;n++){let r=5.99*t,i=n*15+2;H(e,Ra,r,-1.242,i,.51,.082,.451),H(e,Ua,r,-1.189,i,.483,.049,.414),H(e,Ha,r,-1.161,i,.202,.012,.158);for(let t of[-1,1])W(e,Va,r+.123*t,-1.24,i,r+.267*t,-1.296,i+.416,.018)}}function Xa(e){let t=Wa();for(let n of[-1,1]){let r=5.99*n;H(e,Ia,6.285*n,-1.965,0,4.13,.57,360),Ga(e,t,6.285*n,0,4.13,360,-1.351,n+142),H(e,Ia,0,-1.965,n*117,8.44,.57,126),Ga(e,t,0,n*117,8.44,126,-1.36,839+n),H(e,Ia,0,-1.297,n*117.36,1.45,.34,125.23);for(let t of[-1,1]){H(e,Ha,t*1.08,-1.267,n*117.36,.44,.29,125.23);for(let r=0;r<3;r++)W(e,Va,t*(1.01+.106*r),-1.095,n*54.72,t*(1.01+.106*r),-1.095,n*179.98,.05)}for(let t=0;t<79;t++){let r=n*(55.58+t*1.58);if(H(e,Ha,0,-1.096,r,1.385,.077,1.549),t%8==1&&(H(e,Ba,1.125,-1.03,r,.511,.046,.078),H(e,Ba,-1.125,-1.03,r,.511,.046,.078)),t%19==2){H(e,Ba,-2.81,-1.177,r,1.341,.499,.91),H(e,Ha,-2.81,-.38,r,1.168,1.143,.735),H(e,Ba,-2.81,.229,r,1.26,.086,.847),H(e,Ra,-2.81,-.38,r+n*.37,.018,1.048,.021);for(let t of[-.047,.047])H(e,za,-2.81+t,-.417,r+n*.385,.021,.137,.051)}}Ka(e,r),qa(e,r),Ja(e,r),Ya(e,n)}}var Za=G(9013889,.65,.36),Qa=G(5854541,.72,.44),$a=G(8750718,.42,.64),eo=G(8749431,.84,.05),to=G(3156003,.46,.53),no=G(2237473,.82,.14),ro=G(0xcac8ae,.29,.04),io=G(8078640,.88,.25),ao=G(2039839,.72,.29);function oo(e,t,n){for(let r of[5.62,6.21])if(H(e,Qa,0,r,t,16.12,.106,.292),n)for(let n of[-1,1])H(e,Za,0,r,t+n*.132,16.12,.135,.034);for(let n=0;n<26;n++){let r=(n-12.5)*.61;H(e,$a,r,5.916,t,.058,.847,.22,0,0,n%2?.802:-.802),n%2==0&&H(e,Za,r-.305,5.916,t,.069,.602,.252)}for(let r of[-1,1]){let i=8.03*r;W(e,eo,i,-1.55,t,i,6.82,t,.147,12),H(e,eo,i,-1.17,t,.438,.613,.484),H(e,Qa,i,5.924,t,.408,.723,.459),W(e,Qa,i,4.32,t,6.87*r,5.62,t,.054);for(let n of[5.15,6.52])W(e,$a,i,n,t,i,n+.062,t,.17,12);H(e,Za,7.341*r,6.562,t,1.624,.108,.098),W(e,$a,i,5.914,t,6.651*r,6.562,t,.021);for(let i of[6.723,7.58]){let a=i*r;if(W(e,ro,a,6.6,t,a,6.843,t,.046),n)for(let n of[6.664,6.75,6.8])W(e,ro,a,n,t,a,n+.033,t,.089,9)}if(n){H(e,io,i,-.845,t,.342,.07,.344);for(let n of[-.62,1.82,3.45,4.31])W(e,Qa,i,n,t,i,n+.052,t,.166,12);W(e,ao,i-r*.164,-.86,t,i-r*.164,4.312,t,.026);for(let n=0;n<15;n++){let r=.853+n*.303,a=i+(n%2?.284:-.284);W(e,Qa,i,r,t,a,r,t,.014),W(e,Qa,a,r-.026,t,a,r+.031,t,.022)}H(e,ao,i-r*.151,.198,t,.067,.831,.319),H(e,Za,i-r*.206,.205,t,.094,.807,.284),H(e,$a,i-r*.228,.607,t,.183,.034,.376)}}}function so(e,t,n,r,i){let a=8.03*n;if(W(e,$a,t,5.028,r,t,5.631,r,.028),W(e,ro,t,5.152,r,t,5.484,r,.054),i)for(let n=0;n<5;n++){let i=5.172+n*.065;W(e,ro,t,i,r,t,i+.026,r,.105,10)}if(W(e,$a,a,4.42,r,t+n*.385,4.13,r,.038),W(e,$a,a,3.3,r,t+n*.785,4.2,r,.027),W(e,Qa,t+n*.422,4.139,r,t,4,r,.023),H(e,Qa,t,4.021,r,.074,.049,.116),i)for(let t=0;t<4;t++){let i=.244+t*.073;W(e,ro,a-n*i,4.42-i*.171,r,a-n*(i+.04),4.42-(i+.04)*.171,r,.089)}}function co(e,t,n,r,i){W(e,to,t,4,i,n,4,i+30,.012,6);let a=e=>4*e*(1-e);for(let o=0;o<6;o++){let s=o/6,c=(o+1)/6,l=t+(n-t)*s,u=t+(n-t)*c,d=5.04-.53*a(s),f=5.04-.53*a(c),p=i+o*5,m=p+5;W(e,to,l,d,p,u,f,m,.018,6),o&&W(e,to,l,4,p,l,d,p,.008,4);for(let t of[6.723,7.58])W(e,no,r*t,6.85-.417*a(s),p,r*t,6.85-.417*a(c),m,.023,6);let h=8.178*r;W(e,no,h,3.473-.369*a(s),p,h,3.473-.369*a(c),m,.019,6)}}var lo=[[4.086,-57,1,2,4],[-4.086,57,-1,0,3],[7.901,75,-1,0,12],[-7.901,-75,1,0,10],[4.086,-142,1,0,9],[-4.086,142,-1,0,7]];function uo(e,t,n){let[r,i,a,o]=lo[n],s=new ft;e.add(s),s.position.set(r,0,i),s.rotation.y=a>0?0:Math.PI;let c=[G(0xff2411,.2,.08,10),G(0xffac17,.2,.08,8),G(3142307,.2,.08,6)],l=G(1383453,.17,.36);H(s,eo,0,-1.147,0,.528,.672,.537),W(s,Za,0,-.992,0,0,2.702,0,.084,12),W(s,ao,-.09,-1.24,0,-.09,2.417,0,.025);for(let e of[-.62,.521,1.42,2.491])W(s,Qa,0,e,0,0,e+.065,0,.143);for(let e of[-1,1]){H(s,$a,.204*e,.751,-.297,.052,3.339,.053);for(let t of[.362,1.937])W(s,Qa,0,t,0,.204*e,t,-.297,.026)}for(let e=0;e<12;e++){let t=-.756+e*.279;W(s,Qa,-.204,t,-.297,.204,t,-.297,.017)}U(s,ao,0,2.235,.239,.566,1.256,.361,.18);for(let e=0;e<3;e++){let t=1.878+e*.356;W(s,Za,0,t,.405,0,t,.452,.161,20),W(s,ao,0,t,.446,0,t,.478,.146,20),W(s,e===o?c[e]:l,0,t,.469,0,t,.487,.109,20);for(let e=-3;e<=3;e++){let n=e*.368;H(s,ao,Math.sin(n)*.161,t+Math.cos(n)*.156,.569,.064,.013,.28,0,0,-n)}}H(s,ao,0,1.416,.101,.309,.251,.053),ya(s,t,0,1.416,.129,.303,.247,n,lo.length,1)}function fo(e){Pa(e),Xa(e);for(let t=-6;t<=6;t++){let n=30*t,r=Math.abs(n)<80;oo(e,n,r);for(let i of[-1,1]){let a=t%2?.152:-.152,o=5.99*i+a;so(e,o,i,n,r),t<6&&co(e,o,o-2*a,i,n)}}let t=K(192*lo.length,156,e=>{e.fillStyle=`#21231f`,e.fillRect(0,0,192*lo.length,156),e.fillStyle=`#e5e3d3`,e.font=`bold 112px MoChit,Arial`,e.textAlign=`center`,lo.forEach((t,n)=>e.fillText(String(t[4]),96+192*n,120))});lo.forEach((n,r)=>uo(e,t,r))}var po=[`#c6b9a8`,`#b0afa7`,`#927965`,`#d6d1c7`,`#814f42`,`#bdbdb2`,`#8c9592`,`#d2bf9f`];function mo(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function ho(e,t=!0){let n=new Qt(e.canvas);return t&&(n.colorSpace=ut),n.anisotropy=4,n}function Q(e,t,n,r,i,a){e.fillStyle=t,e.fillRect(n,r,i,a)}function go(e,t,n){let r=[13,32,9,64,9,16,32,8][n],i=[6,24,6,64,6,16,32,7][n];Q(e,po[n],0,0,256,256);for(let a=0;a<256;a+=i){Q(e,`#2422224b`,0,a,256,1),Q(e,`#ffffff35`,0,a+1,256,1);for(let o=n===4&&a%12?-r/2:0;o<256;o+=r)Q(e,`#21191b3f`,o,a,1,i),e.globalAlpha=t()*.052,Q(e,t()<.52?`black`:`white`,o+1,a,r-1,i),e.globalAlpha=1}let a=e.createLinearGradient(0,0,0,256);a.addColorStop(0,`#140f0c8f`),a.addColorStop(.19,`#120f0c09`),a.addColorStop(.76,`#180d0b00`),a.addColorStop(1,`#25130031`),Q(e,a,0,0,256,256);for(let n=0;n<45;n++){let n=t()*256,r=t()**3*102,i=e.createLinearGradient(n,0,n,r);i.addColorStop(0,`#27201542`),i.addColorStop(1,`#261b1300`),Q(e,i,n,0,t()*12+1,r)}}function _o(e,t,n,r,i,a){if(a===7)return;let o=a===6,s=i===1||i===3||i===6,c=o?84:s?1:39,l=o?60:s?37:42,u=256-2*c,d=o?62:s?145:i===4?132:184,f=i===2||i===4?`#705646`:`#969996`,p=o||!s?2:3,m=(u-6)/p,h=!o&&r()<.14,g=Math.floor(r()*7),_=e.createLinearGradient(0,l,0,l+d);_.addColorStop(0,`#39474e`),_.addColorStop(.42,h?`#af8966`:`#6a7b7e`),_.addColorStop(.46,h?`#907651`:`#5a6769`),_.addColorStop(1,h?`#66513b`:`#232b2f`),Q(e,`#33251c36`,c-1,l+d+2,u+2,10),Q(e,`#322820`,c-1,l-1,u+2,d+4),Q(e,f,c+1,l+1,u-2,d),Q(e,`#161919`,c+2,l+2,u-4,d-4);for(let i=0;i<p;i++){let a=c+5+m*i,u=m-4;if(Q(e,_,a,l+4,u,d-9),Q(t,`#ff3474`,a,l+4,u,d-9),h&&Q(n,`#b37239`,a,l+4,u,d-9),g<4&&!o){let t=(g===0?r()*.75:.9)*(d-9);if(Q(e,h?`#ebd9b67d`:`#b7b3ac78`,a,l+4,u,t),s)for(let n=0;n<t;n+=3)Q(e,`#181b184d`,a,l+4+n,u,.85);else for(let n=0;n<u;n+=5)Q(e,r()<.42?`#151c1942`:`#eee8e22e`,a+n,l+4,r()*4,t)}for(let t=0;t<u;t+=14){let n=(.14+r()*.28)*(d-9);Q(e,`#16212444`,a+t,l+d-5-n,Math.min(14,u-t),n)}h&&s&&Q(n,`#fff5de`,a+4,l+17,u-8,3),Q(e,f,a-4,l+3,3,d-6),Q(e,`#d4d2c6`,a-3,l+3,1,d-6),Q(e,`#1118176c`,a,l+3,2,d-7)}if(!o&&i!==3){let t=l+d*(s?.22:.63);Q(e,`#1b1c1d`,c,t,u,4),Q(e,f,c,t,u,2.7)}if(a===5&&!s){Q(e,`#665f58`,c+3,l+3,u-6,d-6);for(let t=4;t<d-3;t+=5)Q(e,`#c3b9a8`,c+3,l+t,u-6,3);Q(t,`#ffae32`,c+3,l+3,u-6,d-6),Q(n,`#000000`,c+3,l+3,u-6,d-6)}Q(e,`#1016166e`,c+3,l+2,u-6,6),Q(e,`#cecfc7`,c-2,l+d-1,u+4,2);for(let t of[c,c+u-4]){let n=e.createLinearGradient(0,l+d+3,0,256);n.addColorStop(0,`#291f1588`),n.addColorStop(1,`#291f1500`),Q(e,n,t,l+d+3,4,256-l-d)}}function vo(e,t){return Array.from({length:e*t},(n,r)=>{let i=new Ct,a=i.attributes.uv;for(let n=0;n<4;n++)a.setXY(n,(r%e+.006+.988*a.getX(n))/e,1-(Math.floor(r/e)+.006+.988*(1-a.getY(n)))/t);return i})}function yo(e,t,n){let r=vo(t,n);return(t,n,i,a,o,s,c,l=0)=>{let u=new z(r[n],e);u.scale.set(s,c,1),u.position.set(i,a,o),u.rotation.y=l,t.add(u)}}function bo(e){let t=mo(2048,2048),n=mo(1024,1024),r=mo(1024,1024);Q(n,`#ffdf08`,0,0,1024,1024),Q(r,`#000000`,0,0,1024,1024),n.scale(.5,.5),r.scale(.5,.5);for(let i=0;i<po.length;i++)for(let a=0;a<8;a++){for(let e of[t,n,r])e.save(),e.translate(a*256,i*256),e.beginPath(),e.rect(0,0,256,256),e.clip();go(t,e,i),_o(t,n,r,e,i,a);for(let e of[t,n,r])e.restore()}let i=ho(n,!1);return yo(new ot({map:ho(t),roughnessMap:i,metalnessMap:i,metalness:1,emissive:0xffffff,emissiveMap:ho(r),emissiveIntensity:.86}),8,8)}var xo=[[`ติวเข้ม`,`สอนเสริม`,`หมอชิต`,`#00589d`,`#ffffff`],[`หาห้องพัก`,`บ้านและที่ดิน`,`เช่า`,`#087768`,`#fbf6d9`],[`ร้านยา`,`เวชสำอาง`,`ใบสั่งยา`,`#fcf6e6`,`#ae181c`],[`คลินิกทันตกรรม`,`เปิดเสาร์อาทิตย์`,`ใกล้สถานี`,`#f4f6f3`,`#18538f`],[`คาราโอเกะ`,`ห้องดนตรี`,`๒๔ชั่วโมง`,`#a00e19`,`#f9f3e5`],[`ร้านกาแฟ`,`ชากาแฟ`,`ชา`,`#443024`,`#f8e6ca`],[`ธนาคาร`,`บริการการเงิน`,`หมอชิต`,`#f7f5ea`,`#175182`],[`ตลาดนัด`,`อุดหนุนชุมชน`,`จตุจักร`,`#c03821`,`#ffefce`],[`ตลาดปลา`,`สดจากทะเล`,`ทุกวัน`,`#f1e8cd`,`#24252b`],[`กวดวิชา`,`ประถมและมัธยม`,`เรียนฟรี`,`#214d80`,`#ffffed`],[`เสื้อผ้า`,`แฟชั่นมือสอง`,`หมอชิต`,`#d7aa39`,`#20252a`],[`บ้านกรุงเทพ`,`รับปรึกษาที่พัก`,`ซื้อขาย`,`#ffefe1`,`#077278`]];function So(){let e=mo(2048,1536);xo.forEach(([t,n,r,i,a],o)=>{if(e.save(),e.translate(o%2*1024,Math.floor(o/2)*256),Q(e,i,0,0,1024,256),e.textAlign=`center`,[2,3,6].includes(o)){if(o===6){e.strokeStyle=a,e.lineWidth=20;for(let t of[112,180])e.beginPath(),e.arc(t,125,61,0,2*Math.PI),e.stroke()}else Q(e,a,102,32,71,189),Q(e,a,42,91,191,71);e.fillStyle=a,e.font=`900 144px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(t,635,154,676),e.font=`bold 44px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(n+`    `+r,635,219,670)}else[5,7,8,10].includes(o)?(e.strokeStyle=a,e.lineWidth=3,e.strokeRect(17,15,990,226),e.fillStyle=a,e.font=`bold 137px MoChit,"Yu Mincho", serif`,e.fillText(t,512,156,880),e.font=`38px MoChit,"Yu Mincho", serif`,e.fillText(n+`    /    `+r,512,217,840)):(Q(e,a,741,36,251,165),e.fillStyle=a,e.font=`900 157px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(t,378,158,675),e.font=`bold 43px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(n,378,225,640),e.fillStyle=i,e.font=`bold 62px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(r,866,139,233));for(let t=0;t<1024;t+=256)Q(e,`#18121630`,t,0,2,256),Q(e,`#ffffff42`,t+2,0,2,256);let s=e.createLinearGradient(0,0,0,256);s.addColorStop(0,`#25100045`),s.addColorStop(.09,`#25100000`),s.addColorStop(.84,`#25100000`),s.addColorStop(1,`#2510001a`),Q(e,s,0,0,1024,256),e.restore()});let t=ho(e);return yo(new ot({...kr,map:t,roughness:.62,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.19}),2,6)}function Co(){let e=mo(1536,512);xo.forEach(([t,,n,r,i],a)=>{e.save(),e.translate(a*128,0),Q(e,r,0,0,128,512),Q(e,i,5,5,118,70),e.textAlign=`center`,e.fillStyle=r,e.font=`bold 30px MoChit,"Yu Gothic", Meiryo, sans-serif`,e.fillText(n,64,51,109),e.fillStyle=i,e.save(),e.translate(64,281),e.rotate(Math.PI/2),e.font=`bold 71px MoChit,sans-serif`,e.fillText(t,0,20,395),e.restore(),e.restore()});let t=ho(e);return yo(new ot({...kr,map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.42}),12,1)}function wo(e){return{facade:bo(e),sign:So(),projectingSign:Co()}}function To(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=[`#72833a`,`#51672d`,`#44572a`,`#687e38`,`#8e9241`,`#39472b`];function i(t,a,o,s,c){let l=t+Math.sin(s)*o,u=a-Math.cos(s)*o;if(n.beginPath(),n.strokeStyle=`#423927`,n.lineWidth=c*1.3,n.moveTo(t,a),n.lineTo(l,u),n.stroke(),c>1)for(let t of[-1,0,1])i(l,u,o*.64,s+(t+e()-.5)*.7,c-1);else for(let t=0;t<83;t++){let t=Math.sqrt(e())*62,i=e()*Math.PI*2;n.fillStyle=r[Math.floor(e()*r.length)],n.beginPath(),n.ellipse(l+t*Math.sin(i),u+t*Math.cos(i),1+e()*4,4+e()*8,e()*Math.PI,0,Math.PI*2),n.fill()}}for(let e of[-1,0,1])i(256,443,118,e*.55,4);let a=ho(n),o=new ot({map:a,alphaTest:.48,roughness:.82,side:2});return o.userData={organic:!0,finish:`crown`},o}function Eo(e,t){let n=G(4536106,.82),r=To(t),i=new Ct;return(a,o,s,c)=>{W(e,n,a,o,s,a,o+.81*c,s,.18,7);for(let l=0;l<12;l++){let u=2.4*l,d=(1-l/15)*c*(.175+.107*t()),f=a+d*Math.cos(u),p=s+d*Math.sin(u),m=o+c*(.5+.032*l);W(e,n,a,m-.17*c,s,f,m,p,.069,5);for(let n=0;n<5;n++){let a=new z(i,r),o=(.19+t()*.23)*c;a.position.set(f,m+.074*c,p),a.rotation.set(t()*1.6-.8,n*.79+u,t()*2-1),a.scale.set(o,o,1),e.add(a)}}}}function Do(e,t,n){let r=G(9801601,.89),i=G(0xc1c2af,.4),a=G(7763829,.45,.45),o=G(2237477,.55),s=G(8685704,.56,.5),c=[.1,-.1],l=[[-1.24,.19,.014],[.12,.19,.013],[1.24,.19,.014],[-.82,-2.49,.035],[-.54,-2.5,.019],[.92,-2.53,.025],[.52,-3.58,.029],[.32,-4.18,.031],[.48,-4.46,.017]],u;for(let d=-108;d<130;d+=22+n()*6){let f=5.4+n()*1.7,p=Math.abs(d)<82;W(e,r,t,-7.5,d,t,f+.4,d,.148,9),H(e,a,t,f,d+.16,2.84,.12,.09),H(e,a,t,f-2.69,d+.17,2.17,.1,.1),H(e,a,t+.29,f-4.18,d+.19,1.15,.1,.09);for(let r of[-1,1]){if(W(e,a,t,f-1,d+.16,t+r*1.16,f,d+.16,.035,5),!p||n()<.27)continue;let c=t+r*.63;W(e,s,c,f-2.61,d,c,f-1.54,d,.36,10),W(e,a,c,f-1.55,d,c,f-1.45,d,.39,10);for(let t of[-1,1]){let n=t*.16;W(e,i,c+n,f-1.5,d,c+n,f-1.27,d,.061,6),W(e,o,c+n,f-1.27,d,c+n*2,f,d+.16,.017,5)}}if(p){H(e,s,t,f-3.48,d+.27,.57,.53,.29);for(let n=0;n<13;n++)H(e,a,t+c[n%2]*2,f-5.2+.36*n,d,.29,.033,.034);for(let n=0;n<8;n++)W(e,a,t,f-n*.76,d,t,f-n*.76+.07,d,.17)}for(let[r,a,s]of l){let c=t+r;if(a>-3&&W(e,i,c,f+a-.23,d+.16,c,f+a,d+.16,.062),!u)continue;let l=.28+s*11+n()*.18,m=p?7:4,h=e=>u.h+(f-u.h)*e+a-l*4*e*(1-e),g=d-u.z;for(let t=0;t<m;t++){let n=t/m,r=(t+1)/m;W(e,o,c,h(n),u.z+n*g+.16,c,h(r),u.z+r*g+.16,s,4)}}u={z:d,h:f}}}function Oo(e,t){let n=Ir(`concrete_floor_worn_001`,0xa6a3a0,.84,.4),r=G(6513502,.55,.32),i=G(4670269,.88),a=G(0xaca9a1,.82),o=K(256,128,e=>{e.fillStyle=`#d7d4c0`,e.fillRect(0,0,256,128),e.fillStyle=`#292624`,e.font=`800 101px MoChit,sans-serif`,e.fillText(`1 5`,81,96),e.fillRect(14,22,17,81),e.fillRect(41,22,11,81)}),s=Math.sign(t),c=t-s*.18;H(e,i,t,-1.14,0,.24,2.2,360),H(e,n,t-s*.28,-1.965,0,.39,.57,360);for(let l=-178.5;l<180;l+=3)if(H(e,n,t,-1.13,l,.3,2.24,2.983),H(e,a,t,0,l,.346,.099,2.985),!(Math.abs(l)>84)){for(let t of[-.8,-.98])W(e,i,c,t,l-1.5,c,t,l+1.5,.04);H(e,r,t-s*.22,-.88,l,.09,.42,.088),(l-1.5)%24==0&&(H(e,r,t-s*.2,-.49,l,.09,.38,.55),H(e,o,t-s*.252,-.49,l,.51,.31,.01,0,-s*Math.PI/2))}}function ko(e){let t=new ft;e.add(t),t.position.set(29,.12,-3.18),t.rotation.y=-Math.PI/2;let n=G(0xb54b28,.63,.23),r=G(5650994,.61,.45),i=G(0xe7daba,.73),a=G(0xffebc1,.46,.06,.88),o=new pn;o.moveTo(-3.46,.01),o.quadraticCurveTo(-2.84,1.93,0,3.05),o.quadraticCurveTo(2.84,1.93,3.46,.01),o.lineTo(3,.01),o.quadraticCurveTo(2.26,1.73,0,2.67),o.quadraticCurveTo(-2.26,1.73,-3,.01),o.closePath();let s=new z(new St(o,{bevelSize:.033,bevelThickness:.03,bevelSegments:1,depth:.75}),n);t.add(s);let c=new pn;c.moveTo(-3.1,.29),c.lineTo(-2.91,.6),c.quadraticCurveTo(-1.17,2.24,0,2.58),c.quadraticCurveTo(1.17,2.24,2.91,.6),c.lineTo(3.1,.29),c.closePath();let l=new z(new St(c,{depth:.42,bevelEnabled:!1}),i);l.position.z=.15,t.add(l);for(let e of[-1,1]){W(t,r,e*3.92,-7.62,.29,e*3.92,.72,.29,.158,12),H(t,n,e*3.92,.71,.33,.72,2.15,.82),H(t,n,e*3.44,.82,.29,.64,.88,.57);for(let n of[e*.57,e*1.77])H(t,r,n,.252,.34,.42,.09,.39),H(t,a,n,.146,.34,.31,.22,.31)}W(t,r,-3.92,-.74,.28,3.92,-.74,.28,.041);function u(e,n,r,i,a){let o=K(1024,224,t=>{t.font=`900 200px MoChit,"Yu Mincho", "Meiryo", serif`,t.textAlign=`center`,t.textBaseline=`middle`,1024/e.length;for(let r=0;r<1;r++)t.fillStyle=`#564739`,t.fillText(e,518,135,960),t.fillStyle=n,t.fillText(e,512,119,960)},.13);o.alphaTest=.42;let s=new z(new Ct(r,i),o);s.position.set(0,a,.62),t.add(s)}u(`หมอชิต`,`#cb501f`,2.14,.76,1.67),u(`ตลาดจตุจักร`,`#0085a8`,4.57,.82,.82)}function Ao(e,t){let n=Ir(`asphalt_02`,9144452,.86,.4),r=G(0xb7b4ae,.81),i=G(0xd8d5c3,.8),a=G(0x9c9e9d,.45,.52),o=G(0xffecd5,.47,0,1.21),s=Eo(e,t);Lr(e,n,0,0,516,530,5,-7.5);for(let n of[1,-1]){let c=n===1?8.5:-16,l=c+n*5.45;Oo(e,c),Do(e,c+n*2,t);for(let t of[-1,1])H(e,r,l+t*4.1,-7.443,0,1.44,.14,278),H(e,i,l+t*3.05,-7.485,0,.132,.02,278);for(let t=-117;t<120;t+=9)H(e,i,l,-7.48,t,.14,.025,4.43);for(let t of[-50,-11,39])for(let n=-4;n<=4;n++)H(e,i,l+n*.7,-7.463,t,.37,.019,2.94);for(let r=-85;r<96;r+=16.5){let i=l+n*3.76;W(e,a,i,-7.5,r,i,-.41,r,.081),W(e,a,i,-.53,r,i-n*1.46,-.04,r,.055),H(e,a,i-n*1.49,-.08,r,.74,.16,.37),H(e,o,i-n*1.49,-.17,r,.625,.068,.33),s(i,-7.36,r+5.4,6.61+t()*3.14)}}ko(e);for(let[e,n]of[[21,4.35],[22,-9.83],[25,-10.4],[26,3.95]])s(e,-7.5,n,8.9+t()*2.34)}var jo=-7.5,Mo=Math.PI*.5;function No(e,t){let n=document.createElement(`canvas`);n.width=768,n.height=1024;let r=n.getContext(`2d`);r.fillStyle=po[t],r.fillRect(0,0,n.width,n.height);let i=t===6?12:6,a=n.width/i,o=t===4?22:t===6?2:12;for(let n=0;n<12;n++){let s=Math.floor(n*1024/12);for(let t=0;t<i;t++){let n=t*a,i=44+e()*78;r.fillStyle=e()<.06?`#ce9e62`:`rgb(${i},${i+12},${i+17})`,r.fillRect(n+o,s+8,a-2*o,59),r.fillStyle=`#121f239b`,r.fillRect(n+o,s+8,a-2*o,6),r.fillStyle=`#ccccbe`,r.fillRect(n+a/2-2,s+8,3,59)}r.fillStyle=`#0b0d1055`,r.fillRect(0,s,768,t===4?20:5),r.fillStyle=`#f0efdb`,r.fillRect(0,s-5,768,4)}return new ot({map:ho(r),roughness:.48,metalness:.24})}function Po(){return K(240,164,e=>{e.fillStyle=`#bcbaaf`,e.fillRect(0,0,240,164),e.fillStyle=`#464742`,e.beginPath(),e.arc(86,82,76,0,Math.PI*2),e.fill(),e.strokeStyle=`#adaea3`,e.lineWidth=2;for(let t=8;t<80;t+=6)e.beginPath(),e.arc(86,82,t,0,2*Math.PI),e.stroke();e.fillStyle=`#727573`,e.fillRect(174,0,2,164),e.fillStyle=`#467793`,e.fillRect(190,20,40,8),e.fillStyle=`#efe6cf`,e.fillRect(190,34,40,22)})}async function Fo(e){let t=q(8715),n=(e,n)=>e+(n-e)*t(),r=e=>Math.floor(t()*e),{facade:i,sign:a,projectingSign:o}=wo(q(322)),s=G(6908262,.48,.6),c=G(0xd2cfc0,.7,.21),l=G(4670013,.82),u=G(0xb8b8b0,.35,.67),d=G(9212304,.73,.15),f=G(4280411,.3,.42),p=G(5592920,.47,.47),m=po.map(e=>G(e,.85,.04)),h=Po(),g=new It,_=[1,4,5,6].map(e=>No(t,e));function v(e,t,n,r){let i=Math.min(9,t*.92),o=i*.25;for(let t of[-.43,0,.43]){let r=t*i;H(e,s,r,n+o*.5+.42,-.6,.095,o+.92,.11),W(e,s,r,n+o+.68,-.6,r,n,-2.4,.048,4),W(e,p,r,n+o+.79,-.56,r,n+o+1.14,.12,.032,5),H(e,l,r,n+o+1.07,.16,.44,.1,.18,-.35)}H(e,s,0,n+o*.5+.78,-.46,i+.09,o+.09,.2),a(e,r,0,n+o*.5+.78,-.349,i,o)}function y(e,r,i,a,o){let f=(t()<.5?1:-1)*r*.24;if(t()<.72){let l=n(1.85,2.65);if(H(e,m[o],f,a+l/2,-.62*i,r*.32,l,3.25),H(e,d,f,a+l,-.62*i,r*.32+.22,.12,3.46),H(e,s,f,a+.93,-.62*i+1.67,.88,1.86,.09),t()<.44){let t=a+l,n=-.62*i,r=.2;for(let i of[.25,1.05,1.85])W(e,c,f,t+r,n,f,t+i,n,.93,12),r=i+.08,W(e,u,f,t+i,n,f,t+r,n,.97,12);W(e,c,f,t+r,n,f,t+2,n,.93,12)}}if(t()<.65){W(e,s,-f,a,-i*.53,-f,a+2.8,-i*.53,.04);for(let t of[a+1.9,a+2.5]){let n=-.53*i;W(e,s,-f-.81,t,n,-f+.59,t,n,.026,4);for(let r=0;r<6;r++)W(e,s,-f-.75+r*.24,t,n-.43,-f-.75+r*.24,t,n+.43,.014,4)}}for(let t=0;t<3;t++)H(e,d,-f,a+.44,-1.6-1.15*t,1.5,.9,.88),H(e,l,-f,a+.9,-1.6-1.15*t,1.32,.06,.71)}function b(e,i,a,o,s,l){let d=1.155;H(e,m[l],0,o+.05,d/2,i,.21,d),H(e,l===0||l===2?f:m[l],0,o+.68,1.105,i,.84,.115),H(e,u,0,o+1.24,1.1,i+.06,.06,.07);for(let d=0;d<=a;d++){let h=(d/a-.5)*i;if(H(e,p,h,o+.72,1.165,.06,1.09,.059),d===0||d===a?H(e,m[l],h,o+s/2,.54,.15,s,1.14):H(e,c,h,o+s*.4,.56,.04,s*.77,.95),!(d===a||t()>.26)){H(e,u,h+1.2,o+1.79,.74,1.82,.05,.05);for(let t=0;t<3;t++)H(e,[c,f,m[7]][r(3)],h+.67+.53*t,o+1.44,.77,.45,.74,.055,n(-.15,.15))}}}let x=0;function S(l,f,p,g,_,S){let C=new ft;e.add(C),C.position.set(l*f,jo,p),C.rotation.y=-l*Mo;let w=r(po.length),T=[1,3,6].includes(w),E=T?n(3.2,3.48):n(2.84,3.14),D=_*E,O=n(8,13),k=Math.max(2,Math.round(g/n(2.45,3.46))),A=Math.round(O/3.43),ee=!T&&t()<.72,te=!ee&&t()<.8;if(i(C,w*8+7,0,D/2,-O,g,D,Math.PI),H(C,d,0,D+.045,-.5*O,g+.45,.21,O+.38),S){if(H(C,m[w],0,D+.33,.02,g+.1,.54,.17),H(C,s,0,D+.59,.02,g+.17,.079,.22),t()<.91&&y(C,g,O,D,w),W(C,s,-.48*g,.14,.11,-.48*g,D+.37,.11,.078),W(C,u,.478*g,.14,.1,.478*g,D+.4,.1,.05),T)for(let e=0;e<=k;e++){let t=g*(e/k-.5);H(C,w===6?u:m[w],t,D/2,.094,.153,D+.12,.32)}}else H(C,d,.21*g,D+.98,-.61*O,.37*g,1.96,4);for(let e=0;e<_;e++){let n=E*e,a=n+E/2;for(let o=0;o<k;o++){let s=g*((o+.5)/k-.5),l=!T&&t()<.12?5:r(5);if(i(C,w*8+l,s,a,0,g/k,E),S&&!ee&&e>0&&!T&&t()<.27){let e=s+g/k*.2;H(C,c,e,n+.39,.21,.83,.58,.41),H(C,h,e,n+.39,.421,.78,.54,.02),W(C,c,e+.4,n+.36,.22,e+.62,n+1.55,.08,.047)}}for(let e of[-1,1])for(let t=0;t<A;t++){let n=T||t===0?r(5):t%2==0?6:7;i(C,w*8+n,e*g/2,a,-O*(t+.5)/A,O/A,E,e*Mo)}S&&(ee&&e>0?b(C,g,k,n,E,w):(H(C,w===4?m[4]:d,0,n+.17,.12,g+.2,.25,.31),H(C,u,0,n+E-.38,.11,g+.12,.08,.28)))}if(S&&te){let e=x++%12;if(D<14&&t()<.62&&!(l>0&&p<-8&&p>-45)||l>0&&p>-20&&p<-12)v(C,g,D,e);else{let t=Math.min(g-.32,6),n=Math.min((3+e%2)*E,D-1.04);H(C,s,0,n,.46,t+.1,t*.25+.1,.28),a(C,e,0,n,.612,t,t*.25)}let n=(t()<.5?1:-1)*(g*.5-.23),r=Math.min(D-1.05,8.5+e%4*.41);for(let e of[-1.7,1.7])H(C,s,n,r+e,.23,.11,.1,.56);H(C,s,n,r,.82,.28,4.67,1.14);for(let t of[1,-1])o(C,e,n+t*.149,r,.82,1.08,4.52,t*Mo)}}for(let i of[1,-1]){await Kn();for(let e=0;e<2;e++){let a=-139;for(;a<129;){let o=e?n(10,18):n(6.84,13.92);if(!(i>0&&!e&&a<3&&a+o>-11)){let t=(i>0?19:26.3)+n(.2,3.6)+e*23,s=i>0&&a<6&&a>-122?e?4+r(3):3+r(2):e?4+r(6):3+r(i>0?4:5);S(i,t,a+o/2,o,s,!e&&Math.abs(a)<85)}a+=o+(t()<.31?n(5.35,9.62):n(.36,1.65))}}for(let t=0;t<3;t++)for(let a=-196;a<196;a+=n(18,27)){let o=(i>0?76:85)+t*38+n(0,9),s=i>0?n(12,.397*o):n(17,46+13*t),c=new z(g,_[r(_.length)]);c.position.set(i*o,jo+s/2,a),c.scale.set(n(14,24),s,n(11,17)),e.add(c),H(e,d,i*(o+3),s+jo+2,a+1,7.3,4,9)}}for(let t of[-1,1])for(let i=-3;i<=3;i++){let a=n(18,46),o=new z(g,_[r(_.length)]);o.position.set(i*18,jo+a/2,t*n(201,246)),o.scale.set(n(12,16),a,n(11,19)),e.add(o)}for(let t of[-1,1]){let n=new ft;e.add(n),n.position.set(t===-1?30.1:31.7,jo,-2.88+t*6.03),n.rotation.y=-Mo;let c=t===-1?3:4,l=t===-1?5:4,u=l*3.1;i(n,c*8+7,0,u/2,-9,5.24,u,Math.PI),i(n,c*8+7,t*2.62,u/2,-4.5,9,u,t*Mo),H(n,d,0,u,-4.51,5.52,.25,9.34),H(n,m[c],1,u+1.14,-5.2,2.41,2.28,3.1),H(n,s,-2.45,u/2,.06,.12,u+.1,.24);for(let e=0;e<l;e++){let a=e*3.1+1.55;for(let e of[-1,1])i(n,c*8+r(5),1.31*e,a,0,2.62,3.1);for(let e=0;e<3;e++)i(n,c*8+r(5),-t*2.62,a,-1.5-3*e,3,3.1,-t*Mo);H(n,m[c],0,a-1.37,.16,5.28,.28,.54)}H(n,s,0,6.8,.42,5.13,1.31,.14),a(n,t===-1?3:10,0,6.8,.5,5.01,1.23),H(n,s,-t*2.36,9,.64,1.02,4.12,.37),o(n,t===-1?3:10,-t*2.36,9,.848,.94,4.02)}let C=G(4673621,.54,.43),w=new it(new pn().moveTo(-3.25,0).lineTo(3.25,0).lineTo(0,1.14)),T=new pn().moveTo(-3.88,6.38).lineTo(0,7.74).lineTo(3.88,6.38).lineTo(3.88,6.58).lineTo(0,7.94).lineTo(-3.88,6.58),E=new St(T,{depth:6.03,bevelEnabled:!1});for(let t of[-65.58,16.37]){let n=new ft;e.add(n),n.position.set(23.7,jo,t),n.rotation.y=-Mo;let a=t<0?2:7;i(n,a*8+7,0,3.32,-6.5,5.56,6.64,Math.PI);let o=new z(E,C);o.position.set(3.015,0,-3.25),o.rotation.y=-Mo,n.add(o);for(let e of[-1,1]){for(let t=-5;t<=5;t++)H(n,s,.54*t,7.26,-3.25+e*1.94,.047,.11,4.02,e*.337);let t=new z(w,m[a]);t.position.set(e*2.78,6.64,-3.25),t.rotation.y=e*Mo,n.add(t);for(let t=0;t<2;t++){let o=1.66+t*3.32;i(n,a*8+r(5),1.39*e,o,0,2.78,3.32),i(n,a*8+7,e*2.78,o,-1.27,2.54,3.32,e*Mo),i(n,a*8+6,e*2.78,o,-3.9,2.72,3.32,e*Mo),i(n,a*8+7,e*2.78,o,-5.88,1.24,3.32,e*Mo)}}W(n,s,-3,7.87,-3.25,3,7.87,-3.25,.11),W(n,s,-2.9,6.43,.68,2.9,6.43,.68,.082),W(n,s,-1.5,7.7,-3.25,-1.5,10.07,-3.25,.037),W(n,s,-2.45,9.91,-3.25,-.65,9.91,-3.25,.019);for(let e=0;e<8;e++)W(n,s,-2.43+e*.24,9.91,-3.74,-2.43+e*.24,9.91,-2.76,.017,5)}await Kn(),Ao(e,q(2966))}var Io=4,Lo=4160,Ro=1;function zo(e,t=1){Ro=t,Lo=Math.max(1024,Math.min(4160,e))}var Bo=new WeakMap,Vo=1;function Ho(e){let t=[...e].sort((e,t)=>t.w*t.h-e.w*e.h||Math.max(t.w,t.h)-Math.max(e.w,e.h)),n=[],r=(e,t)=>{let n=[];for(let r of e)t.x>=r.x+r.w||t.x+t.w<=r.x||t.y>=r.y+r.h||t.y+t.h<=r.y?n.push(r):(t.x>r.x&&n.push({x:r.x,y:r.y,w:t.x-r.x,h:r.h}),t.x+t.w<r.x+r.w&&n.push({x:t.x+t.w,y:r.y,w:r.x+r.w-(t.x+t.w),h:r.h}),t.y>r.y&&n.push({x:r.x,y:r.y,w:r.w,h:t.y-r.y}),t.y+t.h<r.y+r.h&&n.push({x:r.x,y:t.y+t.h,w:r.w,h:r.y+r.h-(t.y+t.h)}));let r=[];for(let e=0;e<n.length;e++){let t=n[e],i=!1;for(let r=0;r<n.length;r++){if(e===r)continue;let a=n[r];if(t.x>=a.x&&t.y>=a.y&&t.x+t.w<=a.x+a.w&&t.y+t.h<=a.y+a.h){i=!0;break}}i||r.push(t)}return r};for(let e of t){let t=e.w+8,i=e.h+8,a=null,o=null,s=1/0,c=1/0;for(let e of n)for(let n of e.free)if(t<=n.w&&i<=n.h){let t=n.y+i;(t<s||t===s&&n.x<c)&&(s=t,c=n.x,a=e,o=n)}a||(a={free:[{x:0,y:0,w:Lo,h:Lo}],placements:[],maxX:0,maxY:0},n.push(a),o=a.free[0]);let l={x:o.x,y:o.y,w:t,h:i};a.placements.push({tex:e.tex,x:l.x+Io,y:l.y+Io,w:e.w,h:e.h}),l.x+t>a.maxX&&(a.maxX=l.x+t),l.y+i>a.maxY&&(a.maxY=l.y+i),a.free=r(a.free,l)}return n.map(e=>({placements:e.placements,width:Math.min(Lo,Math.max(16,Math.ceil(e.maxX/16)*16)),height:Math.min(Lo,Math.max(16,Math.ceil(e.maxY/16)*16))}))}function Uo(e){let t=e.filter(e=>!Bo.has(e));if(!t.length)return;let n=Ho(t.map(e=>{let t=e.image;return{tex:e,w:t.width,h:t.height}}));for(let e of n){let t=document.createElement(`canvas`);t.width=e.width*Ro,t.height=e.height*Ro;let n=t.getContext(`2d`);n.scale(Ro,Ro);let r=new Qt(t);r.colorSpace=ut,r.anisotropy=8;let i=Vo++;for(let{tex:t,x:a,y:o,w:s,h:c}of e.placements){let l=t.image,u=Io;n.drawImage(l,0,0,s,c,a,o,s,c),n.drawImage(l,0,0,s,1,a,o-u,s,u),n.drawImage(l,0,c-1,s,1,a,o+c,s,u),n.drawImage(l,0,0,1,c,a-u,o,u,c),n.drawImage(l,s-1,0,1,c,a+s,o,u,c),n.drawImage(l,0,0,1,1,a-u,o-u,u,u),n.drawImage(l,s-1,0,1,1,a+s,o-u,u,u),n.drawImage(l,0,c-1,1,1,a-u,o+c,u,u),n.drawImage(l,s-1,c-1,1,1,a+s,o+c,u,u),Bo.set(t,{atlas:r,id:i,x:a,y:o,w:s,h:c,aw:e.width,ah:e.height})}}}function Wo(e){if(!(e instanceof ot))return!1;let t=e.map;if(!(t instanceof Qt)||t.colorSpace!==`srgb`||!t.flipY)return!1;let n=t.image;return!(!n||n.width+8>Lo||n.height+8>Lo||e.normalMap||e.roughnessMap||e.aoMap||e.alphaMap||e.metalnessMap||e.transparent||e.alphaTest||e.vertexColors||e.userData.organic||e.emissiveMap&&(e.emissiveMap!==t||e.emissive.getHex()!==0xffffff)||!e.emissiveMap&&e.emissiveIntensity>0&&e.emissive.getHex()!==0)}function Go(e){let t=e.attributes.uv;if(!t)return!1;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e);if(n<-.001||n>1.001||r<-.001||r>1.001)return!1}return!0}async function Ko(e){let{meshes:t,material:n,tint:r,atlasSlots:i,emissiveAttr:a}=e,o=0,s=0;for(let{geometry:e}of t)o+=e.attributes.position.count,s+=e.index?.count??e.attributes.position.count;let c=new Float32Array(o*3),l=new Int16Array(o*3),u=r?new Uint8Array(o*2):new Float32Array(o*2),d=r?new Uint16Array(o*3):n.vertexColors?new Float32Array(o*3):null,f=a?new Float32Array(o):null,p=o>65535?new Uint32Array(s):new Uint16Array(s),m=new B,h=new tn,g=0,_=0,v=1e5;for(let{geometry:e,matrixWorld:n,material:o}of t){g>=v&&(await Kn(),v=g+1e5),e.attributes.normal||e.computeVertexNormals();let{position:t,normal:s,uv:y,color:b}=e.attributes,x=o,{color:S,roughness:C,metalness:w}=x,T=i?.get(x.map),E=Math.round(C*10),D=Math.round(w*10);h.getNormalMatrix(n);for(let e=0;e<t.count;e++){let i=(g+e)*3;if(m.fromBufferAttribute(t,e).applyMatrix4(n).toArray(c,i),m.fromBufferAttribute(s,e).applyNormalMatrix(h),l[i]=Math.round(m.x*32767),l[i+1]=Math.round(m.y*32767),l[i+2]=Math.round(m.z*32767),r)a?(u[(g+e)*2]=Math.round(C*255),u[(g+e)*2+1]=Math.round(w*255)):(u[(g+e)*2]=Math.round(E*25.5),u[(g+e)*2+1]=Math.round(D*25.5));else if(y&&T){let t=Math.max(0,Math.min(1,y.getX(e))),n=Math.max(0,Math.min(1,y.getY(e)));u[(g+e)*2]=(T.x+t*T.w)/T.aw,u[(g+e)*2+1]=(T.ah-T.y-T.h+n*T.h)/T.ah}else y&&(u[(g+e)*2]=y.getX(e),u[(g+e)*2+1]=y.getY(e));f&&(f[g+e]=x.emissiveIntensity),d&&(r?(d[i]=Math.round(S.r*65535),d[i+1]=Math.round(S.g*65535),d[i+2]=Math.round(S.b*65535)):b?m.fromBufferAttribute(b,e).toArray(d,i):d.fill(1,i,i+3))}let O=e.index?.count??t.count,k=n.determinant()<0;for(let t=0;t<O;t+=3){p[_++]=g+(e.index?.getX(t)??t);let n=g+(e.index?.getX(t+1)??t+1),r=g+(e.index?.getX(t+2)??t+2);p[_++]=k?r:n,p[_++]=k?n:r}g+=t.count}let y=new sn;return y.setIndex(new rn(p,1)),y.setAttribute(`position`,new rn(c,3)),y.setAttribute(`normal`,new rn(l,3,!0)),y.setAttribute(`uv`,new rn(u,2,r)),d&&y.setAttribute(`color`,new rn(d,3,r)),f&&y.setAttribute(`emissiveGain`,new rn(f,1)),new z(y,n)}async function qo(e){let t=new Map,n=new ft,r=[],i=new Set,a=new Set;e.updateMatrixWorld(!0),e.traverseVisible(e=>{if(!(e instanceof z))return;let t=e.material;if(e instanceof Mt||Array.isArray(t)){let t=e.clone(!1);t.matrix.copy(e.matrixWorld),t.matrixAutoUpdate=!1,n.add(t)}else if(r.push(e),Wo(t)){let n=t.map;Go(e.geometry)?i.add(n):a.add(n)}});for(let e of a)i.delete(e);Uo([...i]);for(let e of r){let n=e.material,r=n instanceof ot&&!n.map&&!n.emissiveIntensity&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic,a=Wo(n)&&i.has(n.map)?Bo.get(n.map):void 0;if(a){let r=n,i=!!(r.emissiveMap&&r.emissiveIntensity>0),o=[`atlas`,a.id,r.userData.finish||``,r.side,r.polygonOffset,r.polygonOffsetUnits,r.roughness,r.metalness,r.color.getHex(),+!!i].join(`/`);if(!t.has(o)){let e=new ot({map:a.atlas,color:r.color.clone(),roughness:r.roughness,metalness:r.metalness,side:r.side,polygonOffset:r.polygonOffset,polygonOffsetFactor:r.polygonOffsetFactor,polygonOffsetUnits:r.polygonOffsetUnits,emissiveMap:i?a.atlas:null,emissive:i?0xffffff:0,emissiveIntensity:+!!i});e.userData={...r.userData,atlasEmissive:i},t.set(o,{meshes:[],material:e,tint:!1,atlasSlots:new Map,emissiveAttr:i})}let s=t.get(o);s.atlasSlots.set(r.map,a),s.meshes.push(e);continue}if(n instanceof ot&&!n.map&&n.emissiveIntensity>0&&n.emissive.getHex()===n.color.getHex()&&!n.emissiveMap&&!n.transparent&&!n.vertexColors&&!n.normalMap&&!n.alphaMap&&!n.userData.finish&&!n.userData.organic){let r=`paintEm/`+n.side;if(!t.has(r)){let e=new ot({side:n.side,vertexColors:!0,emissive:0xffffff,emissiveIntensity:1});e.userData={finish:`paint`,paintEmissive:!0},t.set(r,{meshes:[],material:e,tint:!0,emissiveAttr:!0})}t.get(r).meshes.push(e);continue}let o=r?`paint/`+n.side:n.uuid;if(!t.has(o)){let e=r?new ot({side:n.side,vertexColors:!0}):n;r&&(e.userData.finish=`paint`),t.set(o,{meshes:[],material:e,tint:r})}t.get(o).meshes.push(e)}await Kn();let o=performance.now();for(let e of t.values())n.add(await Ko(e)),performance.now()-o>16&&(await Kn(),o=performance.now());return n.traverse(e=>{e instanceof z&&(e.castShadow=!e.material.transparent,e.receiveShadow=!0,e.matrixAutoUpdate=!1)}),n}var Jo=Math.PI*2;function Yo(e){let t=document.createElement(`canvas`);return t.width=t.height=e,t.getContext(`2d`)}function Xo(){let e=Yo(512),t=q(4432);e.fillStyle=`#534538`,e.fillRect(0,0,512,512);for(let n=0;n<440;n++){let n=t()*512,r=t()*Jo,i=1+22*t()**3,a=12+t()*145,o=t()*512,s=t()<.48?`#231d13`:`#9e9071`;e.globalAlpha=.14+t()*.39;for(let c=0;c<a;c+=2){let l=(o+c)%512,u=n+Math.sin(l*Jo/128+r)*4+7*Math.sin(l*Jo/512),d=i*Math.sin(c*Math.PI/a)*.5+t()*2;e.fillStyle=s,e.fillRect(u-d,l,2*d,3),e.fillStyle=`#271e13`,e.fillRect(u-d,l,1.1,2.2)}}for(let n=0;n<570;n++){let n=t()*512,r=t()*512;e.globalAlpha=t()*.43+.1,e.fillStyle=t()<.66?`#838554`:`#bbbd9b`;for(let i=0;i<16;i++)e.fillRect(n+t()*10,r+t()*13,1+t()*3,2)}let n=new Qt(e.canvas);n.colorSpace=ut,n.wrapS=n.wrapT=xt,n.anisotropy=4;let r=new ot({map:n,roughness:.91});return r.userData.organic=!0,r}function Zo(e,t,n){let r=[85,77,97,81][n];function i(n,i,a,o){let s=o*(.135+.24*t()),c=t()*.67-.33,l=22+21*t()+7*(1-i/768),u=r+t()*19-8;e.save(),e.translate(n,i),e.rotate(a),e.strokeStyle=`#524a21`,e.lineWidth=1.5,e.beginPath(),e.moveTo(0,0),e.lineTo(s*c,-.24*o),e.stroke(),e.translate(s*c,-.21*o);for(let n of[-1,1])e.fillStyle=`hsl(${u+n*3},${42+t()*23}%,${l+n*4}%)`,e.beginPath(),e.moveTo(-n*.65,0),e.bezierCurveTo(n*s,-.13*o,n*s+c*s,-.55*o,c*s,-o),e.quadraticCurveTo(s*c*.18-n,-.6*o,-n*.65,0),e.fill();e.restore()}function a(n,r,o,s,c){e.strokeStyle=c>1?`#443620`:`#66552b`,e.lineWidth=1.2+c*c*.64;let l=Math.sin(o)*s,u=-Math.cos(o)*s,d=(t()-.5)*.17;if(e.beginPath(),e.moveTo(n,r),e.quadraticCurveTo(n+.5*l+d*u,r+.5*u-d*l,n+l,r+u),e.stroke(),c===0){for(let e=0;e<7;e++){let a=.14+.134*e,s=2*(1-a)*a*d;i(n+l*a+s*u,r+u*a-s*l,o+(e%2?-1:1)*(.48+t()*.98),19+t()*23)}i(n+l,r+u,o,25+t()*23);return}let f=c===1?5:3;for(let e=0;e<f;e++){let i=(e+1.7)/(f+.7),p=e===f-1?t()*.47-.235:(e%2?-1:1)*(.46+t()*.68),m=2*(1-i)*i*d;a(n+l*i+m*u,r+u*i-m*l,o*.87+p,s*(.55+t()*.21),c-1)}}e.lineCap=`round`;for(let e of[-1,1,0])a(384,760,e*(.61+t()*.26)+(n-1.5)*.084,e===0?239:192,3)}function Qo(){let e=Yo(1536),t=q(21621);for(let n=0;n<4;n++)e.save(),e.translate(n%2*768,(n>>1)*768),e.beginPath(),e.rect(5,5,758,758),e.clip(),Zo(e,t,n),e.restore();let n=new Qt(e.canvas);n.colorSpace=ut,n.anisotropy=4;let r=new ot({map:n,vertexColors:!0,side:2,alphaTest:.31,roughness:.83});return r.userData={organic:!0,sway:!0,finish:`crown`},r}function $o(e,t,n,r=3){e.setAttribute(t,new pt(n,r))}function es(e,t){let n=new sn,r=[],i=[],a=[],o=[],s=t?2:1;for(let n=0;n<=s;n++)for(let c=0;c<=s;c++){let l=c/s,u=n/s,d=l-.5;r.push(d,u,t?d*d*.44-u*u*.21:0),i.push((l+e%2)/2,(u+1-(e>>1))/2);let f=.37+.63*u;a.push(f,f,f);let p=n*(s+1)+c;c&&n&&o.push(p-s-2,p-s-1,p,p-s-2,p,p-1)}return $o(n,`position`,r),$o(n,`uv`,i,2),$o(n,`color`,a),n.setIndex(o),n.computeVertexNormals(),n}function ts(e,t,n,r){let i=new sn,a=[],o=[],s=[],c=0,l=new B,u=new B,d=new B,f=new B(1,0,0);Math.abs(e[1].clone().sub(e[0]).normalize().x)>.85&&f.set(0,0,1);for(let i=0;i<e.length;i++){let p=i/(e.length-1),m=n+(t-n)*(1-p)**1.3;i>0&&(c+=e[i].distanceTo(e[i-1])),l.subVectors(e[Math.min(i+1,e.length-1)],e[Math.max(i-1,0)]).normalize(),d.crossVectors(l,f).normalize(),f.crossVectors(d,l).normalize();for(let n=0;n<=r;n++){let l=Jo*n/r,h=m*(1+.105*Math.cos(5*l+p*1.86)+.087*Math.sin(3*l+p));if(u.copy(e[i]).addScaledVector(f,h*Math.cos(l)).addScaledVector(d,h*Math.sin(l)),a.push(u.x,u.y,u.z),o.push(n/r,c/(t*4+.75)),n&&i){let e=i*(r+1)+n;s.push(e-r-2,e-r-1,e,e-r-2,e,e-1)}}}return $o(i,`position`,a),$o(i,`uv`,o,2),i.setIndex(s),i.computeVertexNormals(),i}function ns(e){let t=q(62631),n=Xo(),r=Qo(),i=Array.from({length:8},(e,t)=>es(t%4,t>=4)),a=new B(0,1,0),o=new B,s=new B,c=(e,n)=>e+t()*(n-e);function l(t,r,i,a){e.add(new z(ts(t,r,i,a),n))}function u(e){if(Math.abs(e.position.x)>4.3+1.6*e.scale.y)return!1;e.updateMatrix();let t=e.geometry.attributes.position;for(let n=0;n<t.count;n++)if(s.fromBufferAttribute(t,n).applyMatrix4(e.matrix),Math.abs(s.x)<4.3&&s.y<4.34)return!0;return!1}function d(n,s,l,d,f=0){let p=t()*Jo;for(let m=0;m<d;m++){let d=p+m*2.4,h=c(.14,1.65)+f,g=c(.69,1.2)*s,_=i[(l?4:0)+Math.floor(t()*4)],v=new z(_,r);o.set(Math.sin(h)*Math.cos(d),Math.cos(h),Math.sin(h)*Math.sin(d)),v.quaternion.setFromUnitVectors(a,o),v.rotateY(c(-1.6,1.6)),v.position.copy(n),v.scale.set(g*c(.73,1.31),g,g),u(v)||e.add(v)}}function f(e,n){for(let r=0;r<9;r++){let i=r*Jo/9+t()*.24,o=[e.clone().addScaledVector(a,.82*n)];for(let r=1;r<=4;r++){let a=r*.51*n,s=i+t()*.29;o.push(new B(e.x+a*Math.cos(s),e.y+(.76/r-r*.069)*n,e.z+a*Math.sin(s)))}l(o,.185*n,.01,7)}}function p(e,n,r){let i=e.map(e=>new B(...e));l(i,n,.025,8),d(i[i.length-1],r,!0,7);for(let e=0;e<8;e++){let a=e*2.4+t()*.48,o=i[1+e%(i.length-1)],s=c(.35,.96)*r,u=o.clone().add(new B(.51*s*Math.sin(a),s*c(-.19,.25),.51*s*Math.cos(a))),f=o.clone().add(new B(s*Math.sin(a),s*c(.19,.78),s*Math.cos(a)));l([o,u,f],n*.285,.008,5),t()<.94&&d(f,r*c(.53,.9),!0,4)}}function m(e,t,n,r){let i=(i,a,o)=>[e+i*n,-1.52+a*n,t+o*n*r],o=[i(0,-.12,0),i(.05,.19,.05),i(.16,.78,.06),i(-.03,1.49,-.16),i(-.49,2.6,-.81),i(-.61,3.44,-1.24),i(-.43,4.22,-1.53),i(-.27,4.94,-1.57),i(-.34,5.52,-1.14),i(-.78,6.44,-.81),i(-.66,7.44,-.67),i(-.16,8.21,-.93),i(-.47,9.03,-.55)],s=o.map(e=>new B(...e));l(s,.485*n,.07,15),f(s[0],n),p([o[5],i(-1.32,4.15,-1.1),i(-2.02,4.55,-.71),i(-2.28,4.73,-.15),i(-2.39,5.21,.32)],.206*n,1.15*n),p([o[6],i(.19,4.52,-2.27),i(.64,4.75,-3.37),i(.75,5.53,-4.24)],.17*n,1.7*n),p([o[7],i(.46,5.2,-1.93),i(1.29,5.09,-2.66),i(2.29,5.81,-3.27)],.149*n,1.42*n),p([o[7],i(-1.14,5.45,-2.36),i(-1.88,5.61,-3.47),i(-2.42,6.45,-3.82)],.163*n,1.68*n),p([o[8],i(-1.05,5.73,-.04),i(-1.84,5.32,.72),i(-2.06,5.52,1.63)],.143*n,1.35*n);for(let e=0;e<6;e++){let t=2.4*e,r=s[8+e%4],i=new B(Math.cos(t)*n,c(.18,.54)*n,Math.sin(t)*n),o=r.clone().addScaledVector(i,1.39),l=r.clone().addScaledVector(i,2.69).addScaledVector(a,n);p([r.toArray(),o.toArray(),l.toArray()],.14*n,1.85*n)}d(s[12],1.91*n,!0,11);for(let e=1;e<5;e++)d(s[e],.56*n,!0,5)}function h(e,n,r,i,a=!1){let o=[],s=c(-.133,.133),u=t()*Jo,f=i*c(.017,.041);for(let t=0;t<=6;t++){let a=t/6;o.push(new B(e+i*a*(s+.053*Math.sin(u+t*1.45)),n+i*a*.86,r+a*i*.079*Math.cos(u+t)))}l(o,f,f*.115,a?5:8);let p=a?7:13,m=c(.18,.33)*i;for(let e=0;e<p;e++){let t=e/p,n=o[2+Math.floor(t*4)],r=u+e*2.4,s=m*c(.71,1.21)*(1-t*.56),h=n.clone().add(new B(s*Math.cos(r),i*c(.115,.235),s*Math.sin(r))),g=n.clone().lerp(h,.55);g.y-=.065*i,l([n,g,h],f*(.51-t*.23),f*.053,a?4:5),d(h,i*c(.19,.29),!1,a?5:7),!a&&e%2==0&&d(g,i*.19,!1,4)}d(o[6],i*.257,!1,7)}function g(e){l(e,.051,.018,5)}return{tree:h,trackTree:m,cluster:d,vine:g}}var rs=G(7433054,.91,.06),is=G(4928550,.76,.52),as=G(2697249,.93,.03);function os(e,t,n){let r=e.scale.x,i=e.scale.y,a=new ft;a.position.copy(e.position),a.quaternion.copy(e.quaternion),e.parent.add(a),e.visible=!1,H(a,as,0,0,-1.61,r,i,.17),H(a,rs,0,-i/2+.11,-.78,r,.22,1.72);for(let e of[-1,1])H(a,as,e*(r*.5-.09),0,-.88,.16,i,1.48),(!n||t()<.58)&&H(a,rs,e*(r*.5-.09),0,-.09,.18,i,.26);let o=n?.12:.38,s=[],c=[];for(let e=0;e<=10;e++){let n=(e/10-.5)*r,a=i*(-.42+t()*o+.064*Math.abs(e-5));s.push(n,-.49*i,0,n,a,-.08*t()),e&&c.push(e*2-2,e*2,e*2+1,e*2-2,e*2+1,e*2-1)}let l=new sn;l.setAttribute(`position`,new pt(s,3)),l.setIndex(c),l.computeVertexNormals(),a.add(new z(l,rs)),n||(H(a,is,0,i*.31,-.05,r,.094,.11),H(a,is,t()-.5,.12,-.06,.08,i*.68,.08,-.19,0,t()*.27));for(let e=0;e<3;e++){let e=(t()-.5)*r;W(a,is,e,-.38*i,-.072,e+t()*.37,-.51+t()*1.16,.33*t(),.019,4)}}function ss(e,t,n,r,i,a,o,s){let c=t*.5,l=(c-a)*i,u=new pn().moveTo(-c*i,0).lineTo(l,0);for(let t=1;t<=12;t++){let n=t/12,c=l+i*(a*n+(s()-.5)*.51),d=o*(.53*Math.sqrt(n)+.47*n)+s()*.37;u.lineTo(c,d),t%2==1&&W(e,is,c,r,-d-.42,c+.04,r+s()*.5-.3,-d+.54,.022,4)}u.lineTo(c*i,o+.41).lineTo(c*i,n).lineTo(-c*i,n).closePath();let d=new z(new St(u,{depth:.24,bevelEnabled:!1}),rs);d.rotation.x=-Math.PI/2,d.position.y=r-.13,e.add(d),H(e,rs,l,r-1.38,-.066,.22,2.79,.28),H(e,rs,c*i,r-1.35,-o,.29,2.84,.33);for(let t=0;t<4;t++){let t=l+s()*.15;W(e,is,t,r-.05,-.04,t+s()*.28,r+.32+s()*.75,-.16,.02,4)}}function cs(e,t,n){let r=e.children[0];if(!(r instanceof z)||!r.material.metalnessMap||Math.abs(r.rotation.y-Math.PI)>.01)return;let i=r.scale.x,a=r.scale.y,o=-r.position.z,s=Math.abs(e.position.x)<38,c=[...e.children].filter(e=>e instanceof z),l=c.find(e=>e.material===r.material&&Math.abs(e.position.z)<.001&&e!==r);if(!l||o<7)return;let u=l.scale.y,d=n()<.5?-1:1,f=l.scale.x*(i>9&&n()<.4?2:1),p=o/Math.round(o/3.43),m=n()<.46,h=e.position.z,g=e.position.x>0&&h>-55&&h<-9,_=n()<.76;for(let e of c){let{x:t,y:o,z:c}=e.position;if(e===r)continue;let l=d*t>i/2-f-.04&&c>-p-.02;if(e.material===r.material)m&&l&&o>a-u?os(e,n,!0):s&&o>4&&Math.abs(t)<=i/2&&n()<.13&&os(e,n,!1);else if(m&&(o>=a||o>a-u&&l))e.visible=!1;else if(_&&e.material instanceof ot&&e.material.polygonOffset&&e.material.map&&e.geometry.type===`PlaneGeometry`&&(e.visible=!1),m&&o+e.scale.y/2>=a&&l&&e.scale.y>u+.2){let t=Math.min(u,e.scale.y-.13);e.scale.y-=t,e.position.y-=t*.5}}m&&ss(e,i,o,a,d,f,p,n);let v=a+e.position.y,y=(t,n,r)=>new B(t,n,r).applyQuaternion(e.quaternion).add(e.position);if(n()<(s?.73:.42)){let e=y(-d*i*.27,a+.07,-o*.39),r=g?1.1+n()*1.2:2.2+n()*4.35;t.tree(e.x,e.y,e.z,r,!0)}if(s)for(let r=0;r<8;r++){let o=(n()-.5)*(i-.36),s=m&&d*o>i/2-f?a-u+.15:a+.34,c=.72+n()*1.29,l=y(o,s,-.17);if(t.cluster(l,c,!1,6),r%2==0)continue;let p=Math.floor(3+6*n()),h=y(o,s,.35),g=[l,h.clone()];for(let r=0;r<p;r++)h.x-=Math.sign(e.position.x)*.071,h.y=Math.min(v+.33,h.y)-.52,h.z+=n()*.37-.185,g.push(h.clone()),t.cluster(h,c*(1-.69*r/p),!1,4,1.72);t.vine(g)}}function ls(e,t){for(let n of[1,-1]){let r=n>0?8.51:-16;for(let i=0;i<2;i++)for(let a=-86;a<92;a+=4.3+t()*6.7){let o=1.57+i*3.95+t()*1.93,s=n>0&&a<3.5&&a>-13?9.82+t()*2.93:11.75+t()*7.53;e.tree(r+n*o,-7.5,a,s,i>0||Math.abs(a)>56)}for(let i=-66;i<66;i+=1.43+t()*3.89){let a=t()<.21&&!(n>0&&i>-7&&i<9),o=new B(r,.04,i);a&&e.tree(o.x,o.y,o.z,1.86+t()*2.89,!0);for(let n=0;n<3;n++)e.cluster(o,.56+t()*1.1,!0,6),o.z+=.33+t()*.49;(a||t()<.37)&&(o.x-=.21*n,e.cluster(o,1.27,!0,5,1.65))}}}function us(e){let t=new ft,n=ns(t),r=q(991877);n.trackTree(7.84,-.85,1,1),n.trackTree(7.91,-12.84,1.15,-1);for(let t of e.children)t instanceof ft&&t.position.y===-7.5&&Math.abs(t.position.x)>17&&cs(t,n,r);ls(n,r);for(let[e,t,r]of[[7.5,-47.25,8.56],[7.72,-28.08,5.6],[7.89,24.63,8.92],[7.14,41.45,6.45],[-7.47,11.52,7.82],[-7.11,34.05,8.04],[2.6,-60.3,12.04],[-3.27,-62.6,9.34],[.35,-73,15.5],[3.87,58,9.58],[-4.63,63.2,11.32],[.08,70.1,14.5]])n.tree(e,-1.47,t,r);e.add(t)}var ds=G(2039838,.89,.09),fs=G(8601893,.87,.24),ps=G(6705989,.69,.49),ms=G(0xaeab96,.73,.24),hs=G(9531471,.66,.43),gs=G(2697512,.68,.38),_s=G(7374980,.27,.46),vs=[ds,fs,hs,gs,G(2638144,.81,.14)];function ys(e,t,n,...r){let i=new ln(r.map(e=>new B(...e)));e.add(new z(new wt(i,r.length*3,n,5),t))}function bs(e,t,n,r,i=.016){if(!(e.geometry instanceof Ct))return;let{width:a,height:o}=e.geometry.parameters,s=Math.max(8,Math.round(33*a)),c=[],l=[],u=[],d=r()*6;for(let e=0;e<=s;e++){let f=e/s,p=(f-.5)*a,m=Ut.lerp(t,n,f),h=(.43*Math.sin(d+f*11)+r()-.52)*Math.min(.14,m*.65),g=Math.min(1,Math.max(.006,m+h));for(let t=0;t<3;t++){let n=g*t*.5,a=i*(.22+.35*Math.cos(f*17+d)+r()*.44);if(c.push(p,(.5-n)*o,Math.max(0,a)*(t*.5)**3),l.push(f,1-n),!e||!t)continue;let s=e*3+t;u.push(s-4,s-3,s-1,s-3,s,s-1)}}let f=new sn;f.setAttribute(`position`,new pt(c,3)),f.setAttribute(`uv`,new pt(l,2)),f.setIndex(u),f.computeVertexNormals(),e.geometry=f}function xs(e,t,n,r,i){let a=new pn(n.map(([e,t])=>new $t(e,t))),o=new St(a,{depth:i,bevelEnabled:!1}),s=new z(o,t);return s.position.z=r,e.add(s),s}function Ss(e,t){for(let n of[-1,1]){let r=.554*n;for(let i=0;i<7;i++){if(t()<.32)continue;let a=.887+i*.118;xs(e,_s,[[r,a],[r,a+.117],[r-n*.017,a+.104],[r-n*(.026+t()*.083),a+.026+t()*.081],[r-n*.017,a+.023]],.429,.004)}}for(let n=0;n<28;n++){let r=.009+t()**2*.061,i=xs(e,n%3==0?ps:_s,[[0,0],[r,r*.21],[r*.76,r*.47],[-r*.4,r*.83]],0,.003);i.position.set((t()-.5)*1.28,.004+t()*.004,.491+t()**3*.43),i.rotation.set(-Math.PI/2,.03*t(),t()*6)}}function Cs(e,t,n,r){let i=t.filter(e=>e.position.y>.895&&e.position.y<1.75&&e.position.z>.305);for(let e of i)e instanceof z&&e.material.transparent&&(e.visible=!1);for(let t=0;t<3;t++){let a=.953+.268*t,o=Z(e,-.548,a,.349),s=n&&t===1?-.19:-.028*r(),c=Array.from({length:12},()=>r()<(n?.82:.52));for(let e of i){let i=e.position;i.y<a-.066||i.y>a+.202||Math.abs(i.x)>.548||!e.visible||(Math.abs(i.z-.367)<.001?(c[Math.round(i.x/1.1*12+5.5)]||s<-.1)&&(e.visible=!1):i.z>.45&&r()<.62?e.visible=!1:e instanceof z&&e.geometry instanceof Ct&&(n&&t!==2?e.visible=!1:t===1&&bs(e,1,.1,r,.005)),i.sub(o.position),o.add(e))}o.rotation.set(s*1.46,0,s);for(let e=0;e<5;e++){let e=.017+r()*.032;H(o,ps,r()*1.03+.026,.011,.037,e,.008,.06,0,r()*.41)}}H(e,gs,0,1.322,.276,1.112,.856,.009);for(let t=-5;t<=5;t++){let n=t*.102;H(e,ps,n,1.307,.288,.009,.788,.018);for(let t of[1.07,1.36,1.612])H(e,ds,n+.021,t,.282,.014,.057,.004)}for(let t=0;t<(n?6:2);t++){let n=r()*.931-.47,i=1.63-r()*.59;ys(e,vs[t%5],.004+r()*.004,[n,1.738,.386],[n+.013,1.662,.379],[n+.042,i+.01,.449],[n+.008,i-.065,.469],[n-.029,i-.043,.489]),W(e,hs,n-.029,i-.043,.489,n-.041,i-.04,.493,.003)}Ss(e,r)}function ws(e,t){H(e,ds,0,.496,.278,1.192,.807,.011);for(let t of[-1,1]){H(e,ps,.596*t,.478,.349,.028,.805,.185),H(e,fs,.579*t,.478,.437,.048,.819,.021);for(let n=0;n<6;n++)H(e,ds,.58*t,.146+n*.126,.448,.018,.048,.006)}H(e,ps,0,.105,.351,1.18,.037,.152),H(e,ps,0,.858,.408,1.164,.042,.038);for(let t=0;t<17;t++)H(e,gs,-.504+t*.026,.536,.307,.017,.477,.04);for(let t=0;t<10;t++){let n=.339+t*.044;W(e,ps,-.521,n,.342,-.075,n,.342,.012);let r=t%2?.448:0;t!==9&&ys(e,hs,.009,[r-.521,n,.342],[r-.541+t%2*.04,n+.023,.342],[r-.521,n+.044,.342])}let n=Z(e,.257,.554,.309);W(n,gs,0,0,-.015,0,0,.007,.214,32);for(let e=0;e<7;e++){if(e===5)continue;let t=Z(n,0,0,.022);t.rotation.z=e*Math.PI*2/7,H(t,ps,.098,.014,0,.167,.055,.012,.41,0,.17)}W(n,fs,0,0,0,0,0,.061,.051,14);for(let e=1;e<=6;e++){let t=new z(new Ft(e*.035,.0036,5,28,e===6?Math.PI*1.63:Math.PI*2),ps);t.position.z=.064+e*.001,n.add(t)}for(let e=0;e<5;e++){let t=e*2*Math.PI/5;W(n,ps,0,0,.071,.21*Math.cos(t),.21*Math.sin(t),.071,.005)}H(e,gs,.048,.216,.31,.846,.128,.048);for(let n=0;n<5;n++){let r=.453-n*.037;H(e,hs,r,.217,.347,.013,.041,.026),ys(e,vs[n],.007,[r,.22,.348],[r,.186,.39],[r-.044,.125,.414],[r-.108,.137,.391],[r-.112,.211+t()*.12,.369])}for(let n=0;n<7;n++){let r=.539-n*.013;ys(e,vs[n%5],.005,[r,.84,.329],[r-.033,.795,.389],[r-.19,.789-t()*.07,.445],[r-.41,.45+t()*.24,.499],[r-.467,.434+t()*.19,.475])}}function Ts(e,t,n){let r=Z(e,-.602,.087,.45,-.103);r.rotation.z=-.064,xs(r,t,[[0,0],[1.181,0],[1.175,.064],[.9,.079],[.885,.055],[.821,.116],[.786,.082],[.69,.093],[.603,.1],[.52,.119],[.434,.226],[.423,.163],[.336,.275],[.343,.231],[.243,.352],[.24,.498],[.201,.524],[.214,.598],[.174,.611],[.15,.78],[0,.78]],0,.021);for(let e of[.14,.684])W(r,fs,0,e-.052,.015,0,e+.05,.015,.016),H(r,fs,.038,e,.027,.071,.041,.01),W(r,gs,.055,e,.029,.055,e,.04,.008);for(let e=0;e<9;e++)H(r,ds,.132+e*.083,.046,.023,.062,.009,.003);for(let e=0;e<10;e++){let e=.2+n()*.37,t=.005+n()*.017;H(r,fs,.053+n()*.112,e,.022,t,.011,.006,0,0,n()*1.6)}let i=Z(e,.231,.099,.543);i.rotation.set(-.51,-.13,-.105);for(let e=-3;e<=3;e++)H(i,ps,0,e*.018,0,.578,.006,.012,0,n()*.04);for(let e=-2;e<=2;e++)H(i,fs,e*.131,0,.004,.013,.134,.018)}function Es(e,t){let n=e.position.z===4.55,r=e.children.slice(),i=ms;for(let e of r){if(!(e instanceof z))continue;let{x:r,y:a,z:o}=e.position;e.geometry instanceof Ct&&Math.abs(r)>.6&&(a<1||n?e.visible=!1:bs(e,.32,.85,t,.004)),a===.481&&(i=e.material),a>.112&&a<.89&&o>.3&&((n||e.geometry instanceof Ct&&a>.665)&&(e.visible=!1),!n&&a===.421&&(e.rotation.x=.89),!n&&Math.abs(a-.619)<.008&&(e.visible=!1)),a===1.794&&(n?e.visible=!1:bs(e,.92,.39,t,.005))}if(Cs(e,r,n,t),n){ws(e,t),Ts(e,i,t),H(e,ps,0,1.793,.462,1.165,.101,.012),H(e,ds,0,1.793,.471,.924,.059,.008);for(let n=0;n<22;n++)H(e,fs,n*.039-.417,1.793,.478,.006,.062,.007,0,0,t()-.5)}else{H(e,gs,.266,.692,.534,.155,.209,.005);for(let n=0;n<3;n++)ys(e,vs[n],.005,[.437,.626,.501],[.438,.564,.551],[.45-n*.024,.425,.559],[.442-n*.029,.36+t()*.12,.512]);H(e,ps,-.214,.709,.447,.645,.208,.011);for(let t=0;t<7;t++)H(e,gs,-.212,.631+t*.024,.454,.505,.009,.007)}}function Ds(e,t){let n=e.position.z>0,r=Z(e,-.309,.127,.302,n?-.145:-.074);for(let i of e.children.slice()){if(!(i instanceof z))continue;let{x:e,y:a,z:o}=i.position;i.geometry instanceof Ct?bs(i,n?.78:.24,.12,t,.009):a===.376||a===.598?(i.position.sub(r.position),r.add(i)):a===.909&&e>0||a===.552?i.visible=!1:a===.58&&(i.scale.y=.43,i.position.y=.852),a===.651&&(i.rotation.z=.098),Math.abs(e)>.324&&a<.69&&n&&e<0&&(i.visible=!1)}if(H(e,gs,0,1.042,0,.64,.058,.553),H(e,gs,0,.533,-.266,.64,1.005,.028),H(e,gs,.307,.527,0,.031,.994,.542),H(e,ps,-.307,.83,0,.034,.39,.552),H(e,fs,-.311,.526,.25,.022,.986,.039),H(e,ps,-.31,.52,-.239,.026,.958,.068),H(e,gs,0,.542,.014,.53,.197,.477),W(e,ds,.141,.908,.284,.141,.908,.289,.084,24),ys(e,fs,.012,[.219,.956,.299],[.125,.999,.319],[.052,.904,.336],[.102,.836,.345],[.181,.842,.358]),!n)H(e,ps,-.307,.361,0,.032,.557,.547);else{let t=Z(e,-.318,.077,-.217,-.15);xs(t,ps,[[0,0],[.436,0],[.436,.067],[.32,.144],[.296,.112],[.166,.23],[.128,.216],[.04,.329],[0,.293]],0,.008).rotation.y=-Math.PI/2}for(let n=0;n<10;n++){let r=t()*.335-.216,i=t()*.265-.149,a=Z(e,r,.132+Math.floor(n/4)*.071,i,t()*2);W(a,n%2?fs:ps,-.052,0,0,.047,0,0,.034,10),W(a,ms,-.057,0,0,-.052,0,0,.032,10),W(a,ds,-.059,.014,0,-.057,.014,0,.009,8)}r.rotation.z=-.1,r.rotation.x=.06}var Os=G(2435625,.57,.22),ks=G(1448215,.78,.04),As=G(0xc6b9a1,.58,.19);function js(e,t,n){t.visible=!1;let r=Z(e,0,0,t.position.z,t.rotation.y);for(let e=0;e<8;e++){let t=(e-3.5)*.279;for(let e of[-.143,.086])if(n()<.17){for(let n of[-1,1]){H(r,ps,t+n*.116,e,.006,.012,.182,.009);for(let i=0;i<3;i++)H(r,fs,t+n*.071,e-.062+i*.053,.004,.017,.028,.008)}ys(r,ds,.006,[t-.087,e+.086,.01],[t-.08,e-.12,.062],[t+.068,e-.154,.105],[t+.09,e+.05,.009])}else{H(r,n()<.31?ks:Os,t,e,.006,.269,.216,.012);for(let n=-3;n<=3;n++)H(r,ds,t,e+n*.029,.013,.261,.003,.003)}H(r,ps,t,.265,.005,.273,.028,.011)}}function Ms(e,t,n,r){let{width:i,height:a}=t.geometry.parameters,o=i*.5,s=a*.5,c=Z(e,0,0,t.position.z,t.rotation.y),l=t.position.z>0?1:-1,u=l*(o-.135),d=-s+.092;for(let[e,t]of[[l*o,d-.046],[u-l*.2,-s],[u-.26*l,d+.27]]){let r=u,i=d;for(let a=1;a<=7;a++){let o=u+(e-u)*a/7+(n()-.5)*.017,s=d+(t-d)*a/7+(n()-.5)*.017;W(c,ds,r,i,.003,o,s,.003,.003,4),a%3==0&&W(c,ps,o,s,.003,o-.053*l,s+.011,.003,.002,4),r=o,i=s}}for(let e=0;e<12;e++){let t=.008+.03*n();H(c,e%4?ps:As,u+(n()-.5)*.085,d+(n()-.5)*.048,.003,t,.009,.008,0,0,n()*2)}!r&&n()<.4&&bs(t,1,.34+n()*.34,n,.004)}function Ns(e,t,n){let r=e.children.slice(),i=r.find(e=>e instanceof z&&e.geometry instanceof Ct);if(!(i instanceof z))return;let a=i.geometry.parameters.width+.063,o=i.geometry.parameters.height+.062,s=!n&&e.position.z===5.7,c=Math.abs(e.position.x)===1.66,l=a*.35,u=s?.18:.016+t()*(n?.101:.13),d=Z(e,0,0,0),f=0;for(let e of r)e instanceof z&&(e.position.y>o/2+.095?e.geometry.type===`BoxGeometry`?e.position.x>0&&(f=e.position.y):e.position.x>0&&(e.visible=!1):(d.add(e),e.geometry instanceof Ct&&(c?js(d,e,t):Ms(d,e,t,s))));d.rotation.set(s?.042:t()*.053,s?-.48:(t()-.5)*.183,-u,`YXZ`);let p=new B(-l,o/2+.036,0);d.position.copy(p).sub(p.clone().applyQuaternion(d.quaternion)),d.updateMatrix();let m=new B(l,o/2+.051,0).applyMatrix4(d.matrix),h=f-.195;W(e,fs,l,f,0,l+.041,h,.024,.02),W(e,ps,l+.041,h,.024,l+.051,h-.073,.036,.012),ys(e,ds,.014,[l-.032,f,0],[l-.025,h-.026,.076],[m.x+.019,m.y+.289,m.z*.91],m.toArray());let g=m.clone().add(new B(-.036,-.076,.057));if(ys(e,fs,.007,[l,h,.032],[l-.12,h-.24,.099],[m.x-.158,m.y+.191,m.z+.014],g.toArray()),H(d,fs,l,o/2+.019,0,.202,.033,.128,0,0,.062),s){ys(e,ds,.005,[l+.048,h,.029],[l+.108,h-.192,.022],[l+.118,h-.304,.006],[l+.067,h-.354,.02]);for(let t of[-.012,.01])W(e,ps,l+.067,h-.354,.02,l+.056+t,h-.398,.04+.5*t,.002);H(d,fs,l-.023,-o/2-.033,.104,.645,.014,.02,0,0,-.107);for(let e=0;e<3;e++){let t=.531+.138*e;W(d,ps,t,-o/2-.012,.08,t,-o/2-.033,.109,.009)}}}function Ps(e,t){let n=e.children.find(e=>e.position.y>.36);if(!(n instanceof z))return;let r=Z(e,0,0,0);for(let i of e.children.slice())if(i!==r&&i!==n&&(r.add(i),i instanceof ft)){for(let e of i.children)if(e.position.z===.008){if(e.scale.x<.005)e.visible=!1;else{let n=t()<.5?.11:-.19,r=e.scale.y;e.position.set(Math.sin(n)*r/2,-Math.cos(n)*r/2,.009),e.rotation.set(0,0,n)}}ys(Z(i,0,0,.012),ds,.003,[.007,.256,0],[.046,.199,.001],[.051,.132,0],[.092,.103,0],[.083,.079,0])}r.rotation.z=.135+t()*.22,r.position.x=.25*Math.sin(r.rotation.z),r.position.y=.25*(1-Math.cos(r.rotation.z))}function Fs(e,t){for(let n of e.children){if(!(n instanceof ft))continue;let e=n.children.filter(e=>e instanceof z),r=e.filter(e=>e.geometry.type===`BufferGeometry`&&e.position.y===0);for(let i of r){let r=i.position.x,a=e.filter(e=>e.position.y===.68&&Math.abs(e.position.x-r)<.16),o=t();if(o<.34){i.visible=!1;for(let e of a)e.visible=!1;for(let e of[-1,1])H(n,ps,r+e*.133,.412,.243,.031,.017,.196,t()*.33,0,0),W(n,fs,r+e*.079,.404,.22,r+e*.079,.441,.22,.012,6);if(t()<.52){let e=i.clone();e.visible=!0,e.rotation.set(.031,t()*.5,0),e.scale.set(.79,.11,.56),e.position.set(r,-.018,.086),n.add(e)}}else if(o<.81){let e=i.geometry.clone(),n=e.attributes.position,r=t()*7;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e),o=.508+.037*Math.sin(51*t+r)+t*.181;i>o&&n.setXYZ(e,t,o+.067*(i-o),.084+.024*Math.cos(15*t+r)+.08*a)}e.computeVertexNormals(),i.geometry=e;for(let e of a)e.visible=!1;i.rotation.y=(t()-.5)*.193}}for(let n of e)if(n.position.y===.618&&t()<.55){n.visible=!1;let r=n.position.x;for(let n of e)n.position.x!==r||n.position.y<.49||n.position.y>.56||(n.material=fs,t()<.4&&(n.visible=!1))}}}function Is(e,t,n){let r=Z(e,0,.684,0),i=t()<(n?.43:.18);for(let n of e.children.slice())if(n!==r&&!(n instanceof z&&(Math.abs(n.position.x)>.915||n.position.y<.64))){if(n.position.y-=.684,r.add(n),i)n.visible=!1;else if(n instanceof ft){for(let e of n.children.slice())if(e instanceof z){if(e.geometry instanceof Ct){let r=t()<.21?.32:.035;bs(e,.018+t()*r,.037+t()*r,t,.033);let i=e.position.x;for(let e=0;e<6;e++){let r=.01+t()*.047;H(n,e%2?fs:ps,i+(t()-.5)*.73,.43-t()*.923,.023,r,.1*t()+.017,.003,0,0,t()*.21)}}else e.position.z===.012&&(e.material=t()<.5?ps:G(9011819,.82,.21))}}}if(i){H(e,ps,0,.717,0,1.893,.053,.094);let n=t()<.5?-.923:.923;H(e,fs,n*.51,1.927,0,.995,.054,.101,0,0,.458*Math.sign(n)),ys(e,ps,.009,[n,1.91,.036],[n*.88,1.55,.063],[n*.77,.991,.013],[n*.87,.741,.02])}else r.rotation.set((t()-.5)*.172,0,-.014-t()*.079),r.position.y-=.014}function Ls(e,t){e.clear(),e.position.set(e.position.z>0?.405:-.184,.017,e.position.z>0?7.5:-2.337),e.rotation.set(0,e.position.z>0?.094:Math.PI*.5,0),W(e,ps,0,0,0,0,0,.771,.007);for(let n=0;n<6;n++){let r=(t()-.5)*.224;ys(e,n%2?fs:ps,.003,[0,0,.081],[r*.34,t()*.039,.316],[r*.84,t()*.011,.52],[r,0,.624+t()*.076])}ys(e,fs,.012,[0,0,.745],[0,.002,.819],[.036,0,.849],[.067,0,.83],[.071,0,.795])}function Rs(e,t){let n=q(t?5793:5109);for(let r of e.children.slice()){let{x:e,y:i,z:a}=r.position;r instanceof ft?i>2.3?i===2.78?Ps(r,n):Ns(r,n,t):Math.abs(e)===.28?Es(r,n):Math.abs(e)===.258?Ds(r,n):i===.016?Ls(r,n):e===0&&i===0&&r.rotation.y===Math.PI/2&&(r.children.some(e=>e instanceof ft&&e.position.y===1.436)?Is(r,n,t):Fs(r,n)):!t&&r instanceof z&&((a===-3.97||i===.029)&&(r.visible=!1),a===5.166&&bs(r,.083,.51,n,.012))}}function zs(e){let t=e.getObjectByName(`高円寺・駅設備`);t instanceof ft&&Rs(t,!1);for(let t of e.children)t instanceof ft&&t.position.x===-12.075&&Rs(t,!0),t instanceof z&&(t.position.y===.002&&t.scale.x===.086&&t.scale.z===.001&&(t.visible=!1),t.position.y===.003&&t.scale.x===.0016&&(t.visible=!1))}var Bs=G(6108198,.83,.2),Vs=G(3417121,.83,.2),Hs=G(9128747,.83,.2),Us=G(2301725,.83,.2),Ws=G(0xb4a286,.83,.2),Gs=G(8878180,.65,.38),Ks=G(6178107,.91,0),qs=new ot({color:4743514,roughness:.23,metalness:.32,side:2,transparent:!0,opacity:.67,depthWrite:!1,forceSinglePass:!0}),Js=new ot({roughness:.83,metalness:.27,side:2,vertexColors:!0});function Ys(e,t,n,r,i,a,o,s,c=!1){let l=Math.max(3,Math.ceil(a*10)),u=Math.max(3,Math.ceil(o*12)),d=new Ct(a,o,l,u),f=d.attributes.position,p=new Float32Array(f.count),m=new Float32Array(f.count*3),h=Array.from({length:Math.ceil(a*o*2.5+s)},()=>({x:a*(t()-.5),y:o*(t()-.5),width:.06+t()**2*.48,height:.11+t()*.39})),g=new Vt;for(let e=0;e<f.count;e++){let n=f.getX(e),i=f.getY(e),a=e%(l+1),o=Math.floor(e/(l+1)),d=.065+.18*s+t()*.19;for(let e of h){let t=(n-e.x)/e.width,r=(i-e.y)/e.height;d+=Math.max(0,1-t*t-r*r)*(.5+s*.59)}let _=a===0||o===0||a===l||o===u;_&&(d+=t()*.24),p[e]=d;let v=c?.206*(1-(n/1.42)**6):0,y=Math.min(.13,.013+d**4*.05),b=_?.009:.051;f.setXYZ(e,n+(t()-.5)*b,i+(t()-.5)*b,v+(t()-.52)*y);let x=!c&&(Math.abs(r+i-.445)<.13||Math.abs(r+i-2.323)<.039);g.set(x?0xe78728:c?0xb5b8ab:0xede6c9),g.lerp(Hs.color,Math.min(1,d**2.2*1.29)),g.lerp(Vs.color,Math.min(1,Math.max(0,d-.71)*2.25)),g.multiplyScalar(.74+t()*.36).toArray(m,e*3)}let _=d.index,v=[];for(let e=0;e<_.count;e+=3){let t=_.getX(e),n=_.getX(e+1),r=_.getX(e+2);p[t]+p[n]+p[r]<3.28-.77*s&&v.push(t,n,r)}d.setIndex(v),d.setAttribute(`color`,new pt(m,3)),d.computeVertexNormals();let y=new z(d,Js);return y.position.set(n,r,i),c&&(y.rotation.x=-Math.PI/2),e.add(y),y}function Xs(e,t,n,r,i,a,o,s){for(let c of[-1,1]){if(t()>.41+s)continue;let l=new pn;l.moveTo(-a/2,0),l.lineTo(a/2,0);let u=Math.ceil(a*14);for(let e=u;e>=0;e--){let n=e/u,r=s*(.13+(n-.5)**2*2.2)+.22*t()**3;l.lineTo((n-.5)*a,-c*o*Math.min(.463,r))}l.closePath();let d=new z(new it(l),qs);d.position.set(n,r+c*o/2,i),e.add(d)}}function Zs(e,t,n){for(let t of[-1,1])H(e,Vs,t*1.31,-.115,0,.148,.229,19.45),H(e,Bs,t*1.407,-.049,0,.056,.074,19.5),W(e,Us,t*.937,-.202,-9.6,t*.937,-.202,9.6,.053);for(let r=-9;r<=9;r++)H(e,Bs,0,-.143,r,2.623,.126,.117),(n<2||t()>.38)&&H(e,G(4340784,.91,0),0,-.052,r,2.62,.092,.992);for(let t of[-6.65,6.65]){for(let n of[-1,1]){let r=t+n*.978;W(e,Vs,-.883,-.695,r,.883,-.695,r,.096,10);for(let t of[-1,1])W(e,Bs,t*.498,-.695,r,t*.631,-.695,r,.41,18),W(e,Vs,t*.632,-.695,r,t*.677,-.695,r,.303,16),W(e,Hs,t*.79,-.695,r,t*.926,-.695,r,.137,10),H(e,Vs,t*.849,-.584,r,.197,.269,.351)}for(let n of[-1,1])H(e,Bs,n*.878,-.531,t,.22,.238,2.72),W(e,Vs,n*.78,-.54,t,n*.78,-.192,t,.233)}for(let n=-3;n<=3;n++){let r=t()*.138;H(e,n%2?Vs:Bs,0,-.413-r,n,2.21,.405,.974,0,0,r-.05);for(let t=0;t<6;t++)H(e,Us,1.102,-.456+t*.043-r,n,.023,.024,.766)}}function Qs(e,t,n){for(let r=-9;r<=9;r++){let i=n===2&&r<-1;if(i&&t()<.47)continue;let a=Z(e,0,i?.22+t()*.74:2.38,r);i&&(a.rotation.z=t()*.48-.24);for(let e of[-1,1])W(a,Bs,e*1.411,0,0,e*1.135,.145,0,.044,6),W(a,Vs,e*1.135,.145,0,e*.758,.201,0,.042,6);H(a,Bs,0,.202,0,1.558,.073,.078)}for(let t of[-1,1])n<2&&H(e,Vs,t*.792,2.526,0,.085,.108,19.5),W(e,Hs,t*1.383,2.381,n<2?-9.7:-.94,t*1.383,2.381,9.732,.045);for(let r=-6;r<=6;r++)n===2&&r<0||(n>0||r<0)&&t()<.23+.146*n||Ys(e,t,0,2.412,r*1.5,2.844,1.498,.45+.2*n,!0);if(n===2)return;let r=Z(e,0,2.582,0);H(r,Vs,0,.044,0,1.794,.123,4.364);for(let e=-13;e<=13;e++)t()>.79||H(r,Bs,0,.158,e*.155,1.822,.128,.046,t()*.46);if(n===1){H(e,Us,0,2.648,5.34,1.657,.092,1.917);for(let t of[-1,1])W(e,Vs,t*.246,2.699,5,t*.246,3.06,6.242,.041),W(e,Hs,t*.246,3.06,6.242,.426+t*.246,2.89,5.088,.034);W(e,Us,-.271,2.967,5.04,1.215,2.785,5.091,.034)}}function $s(e,t,n,r,i){let a=r?.94:2.34;for(let r=-3;r<=3;r++){let a=n+r*.439;if(t()>.78)continue;let o=t()<.13+i*.4,s=Z(e,a,o?.119:.386,o?-.8:-.367);o&&s.rotation.set(-.31,.14,t()-.52),H(s,Bs,0,0,0,.425,.062,.526),t()>.34&&U(s,Ks,0,.071,0,.409,.103,.479,.039),H(s,Ks,0,.298,.213,.414,.536,.091,.11),r%2==0&&!o&&H(e,Vs,a,.174,-.49,.054,.351,.044)}H(e,Vs,n,.321,-.387,3.201,.116,.203),H(e,Bs,n,.692,0,3.11,.068,.077);for(let r of[-1,1]){let i=n+r*1.487;W(e,Gs,i,.323,-.571,i+(t()-.5)*.182,a,-.556,.023),H(e,Vs,i,a/2,0,.058,a,.071)}if(!r){if(H(e,Us,n,1.886,0,3.039,.061,.067),t()>.19){H(e,Vs,n,1.288,0,.043,1.149,.044,0,0,(t()-.5)*.076);for(let r of[-1,1])Xs(e,t,n+r*.746,1.289,.003,1.46,1.149,t()*.79)}if(t()>.4){let r=t()**3*.43;W(e,Gs,n-1.51,1.016,.026,n+1.51,1.016-r,.026,.013)}W(e,Bs,n-1.63,2.233,-.69,n+1.63,2.233,-.69,.027);for(let t of[-1,1])W(e,Vs,n+t*1.51,2.225,-.69,n+t*1.51,2.392,-.048,.023);for(let r=-3;r<=3;r++){if(t()>.61)continue;let i=n+r*.416,a=1.845+.095*t();if(H(e,Ws,i,(a+2.24)*.5,-.69,.024,2.24-a,.012),!(t()>.71)){for(let t of[-1,1])W(e,Gs,i,a,-.69,i+.065*t,a-.109,-.69,.012,5);H(e,Gs,i,a-.109,-.69,.132,.022,.019)}}}}function ec(e,t,n,r,i){for(let a of[-1,1]){if(H(e,Bs,n+a*.686,1.024,0,.054,2.043,.079),r||t()<i*.66)continue;let o=t(),s=o<.31?.463:o<.48?.166:0,c=Z(e,n+a*(.33+s),.016,s?-.078:.012);o>.66&&i>.37&&(c.rotation.x=-.14-.39*t(),c.rotation.z=a*.027),Ys(c,t,0,.424,0,.638,.808,i),Ys(c,t,0,1.899,0,.638,.189,i);for(let e of[-1,1]){let t=e*.268;H(c,e===a?Bs:Vs,t,1.01,0,.099,2.008,.048),H(c,Us,e*.315,1.01,.018,.017,2.008,.039)}for(let e of[.822,1.81])H(c,Us,0,e,.006,.447,.057,.065);Xs(c,t,0,1.31,.007,.446,.983,.27+t()*.48),H(c,Gs,a*.28,.898,.039,.023,.138,.012),H(c,Vs,0,.036,0,.628,.061,.042)}H(e,Vs,n,2.045,0,1.442,.065,.09),H(e,Gs,n,.011,.019,1.418,.037,.116),r||Ys(e,t,n,2.214,.043,1.334,.321,i)}function tc(e,t,n){let r=[.35,.59,.85][n];for(let i of[-1,1]){let a=Z(e,i*1.421,0,0,i*Math.PI/2);for(let e of[-5,0,5]){let o=n===2&&e*i>0;if($s(a,t,e,o,r),Ys(a,t,e,.338,.042,3.596,.663,r),!o){Ys(a,t,e,2.136,.042,3.592,.467,r);for(let n of[-1,1])Ys(a,t,e+n*1.642,1.294,.041,.287,1.211,r)}t()<.72&&Ys(a,t,e-.44,.297,.064,1.422,.098,r).rotation.set(.144,.066,-.225)}for(let e of[-7.5,-2.5,2.5,7.5])ec(a,t,e,n===2&&e*i>0,r);for(let e of[-1,1]){let o=e===-i&&n===0,s=e*8.977;if(Ys(a,t,s,.361,.042,1.538,.711,r),n!==2||e!==i){for(let e of[-1,1]){let n=s+e*.592;H(a,Vs,n,1.194,0,.088,2.358,.068),Ys(a,t,n,1.347,.045,.325,1.277,r)}Ys(a,t,s,2.168,.041,1.536,.442,r),Xs(a,t,s,1.335,.003,.857,1.251,o?.67:.23);for(let e of[.718,1.956])H(a,Us,s,e,0,.937,.061,.094);o&&H(a,Gs,s+e*.542,1.044,.073,.043,.23,.041)}}for(let e=-9;e<=9;e++){let r=-e*i,o=n===2&&r<-1,s=o?.474+.893*t():2.284;if(Math.abs(e)%5==2&&!o||e%5==0&&!o)continue;let c=o?.36*(t()-.5):0;H(a,Bs,e,.327,-.047,.049,.651,.091),o?H(a,Bs,e,s*.5,-.047,.061,s,.084,c):H(a,Bs,e,2.11,-.047,.049,.443,.091)}}}function nc(e,t){let n=Z(e,0,0,9.748);U(n,Vs,0,2.329,.017,2.855,.493,.343,.131),U(n,Us,0,2.303,.127,2.662,.372,.185,.089),U(n,Bs,0,.132,.037,2.745,.25,.37,.108),U(n,Vs,0,.755,.048,2.677,.189,.341,.076),Ys(n,t,0,.424,.223,2.726,.653,.273),H(n,Us,0,.817,.227,2.609,.104,.057),H(n,Hs,0,1.482,.159,.064,1.272,.086,0,0,-.027),H(n,Gs,0,1.482,.213,.032,1.278,.018,0,0,-.027),Wr(n,K(640,118,e=>{e.fillStyle=`#242320`,e.fillRect(0,0,640,118),X(e,`クハ E233 - 27`,320,58,78,`#c3b692`);for(let n=0;n<1772;n++)e.fillStyle=n%2?`#271d1b98`:`#73402279`,e.fillRect(t()*640,t()*118,t()**4*18,t()*9)}),-.718,.723,.263,.683,.126,0,0,-.046),U(n,Us,0,2.348,.231,1.455,.263,.049,.018);for(let e=0;e<5;e++)H(n,Vs,0,2.25+e*.046,.258,1.384,.017,.006);for(let e of[-1,1]){U(n,Bs,e*1.35,1.28,.017,.187,2.391,.328,.083),H(n,Us,e*1.255,1.484,.164,.061,1.398,.083),H(n,Gs,e*1.389,1.401,.146,.056,1.744,.042,0,0,e*.035);let r=e*1.007;U(n,Gs,r,2.319,.221,.431,.201,.079,.038),H(n,Us,r,2.319,.262,.38,.167,.024);for(let t of[-1,1])W(n,Hs,r+t*.091,2.319,.268,r+t*.091,2.319,.306,.073,14),W(n,Us,r+t*.091,2.319,.304,r+t*.091,2.319,.309,.058,14),e>0&&W(n,Gs,r+t*.091,2.319,.308,r+t*.091,2.319,.315,.027,10);Xs(n,t,e*.633,1.491,.164,1.209,1.277,e>0?.86:.45),W(n,Vs,e*.746,.832,.249,e*.41,e>0?1.226:.891,.278,.018),H(n,Us,e*.489,e>0?1.172:.938,.287,.702,.034,.027,0,0,e>0?.151:-.073),H(n,Bs,e*.863,-.314,.056,.876,.447,.225,.193,0,-.147*e),W(n,Vs,e*.682,-.139,.11,e*.476,-.546,-.03,.042),W(n,Us,e*.51,-.55,0,e*.281,-.326,.088,.024)}let r=[1.252,1.926,.203];for(let e=1;e<=12;e++){let t=e/12,i=[1.252-.176*Math.sin(t*4.14),1.926-t*1.123,.203+.23*t*t];W(n,Us,r[0],r[1],r[2],i[0],i[1],i[2],.015,6),r=i}for(let[e,t]of[[-.983,2.31],[-1.056,2.274]])W(n,Bs,e,t,.285,e+.052,t-.11,.383,.009,5),W(n,Us,e+.052,t-.11,.383,e+.061,t-.412,.341,.009,5);H(n,Vs,0,-.175,.203,.563,.354,.632),H(n,Bs,0,-.194,.536,.686,.329,.197,.034,0,-.102),H(n,Us,0,-.171,.635,.39,.082,.024),H(n,Vs,0,.777,-.281,2.422,.116,.646),H(n,Us,.43,.897,-.351,1.283,.207,.289,-.263);for(let e=0;e<4;e++)W(n,Gs,.086+.202*e,.961,-.415,.086+.202*e,1.048,-.426,.055,10);W(n,Bs,.648,0,-1.07,.648,.66,-1.07,.062),U(n,Ks,.648,.638,-1.07,.571,.157,.527,.057),U(n,Ks,.648,1.022,-1.32,.507,.773,.153,.059,-.256);for(let e of[-1,1])Ys(n,t,e*.881,.569,-1.578,.982,1.123,.53),H(n,Vs,e*.415,1.145,-1.574,.084,2.284,.084)}function rc(e,t,n){let r=Z(e,0,0,9.682*n);for(let e of[-1,1]){Ys(r,t,e*.951,1.171,0,.913,2.321,.72),H(r,Vs,e*.508,1.102,0,.123,2.21,.119);for(let t=0;t<3;t++)H(r,Us,e*.628,1.09,(.072+t*.094)*n,.098,2.239,.051)}H(r,Vs,0,2.217,0,1.281,.171,.166),H(r,Bs,0,-.143,0,.565,.312,.688)}function ic(e){let t=q(217033),n=Z(e,-5.99,0,-12.25);for(let e=0;e<3;e++){let r=Z(n,0,-.06*e,-20*e);r.rotation.z=[0,-.017,.042][e],Zs(r,t,e),Qs(r,t,e),tc(r,t,e),e===0?nc(r,t):rc(r,t,1),e!==2&&rc(r,t,-1);for(let e=0;e<166;e++){let n=(t()-.5)*2.586,i=(t()-.5)*18.4;H(r,e%4==0?Ws:e%3?Hs:Vs,n,t()*.04,i,.027+t()**3*.21,.024,.082+t()**4*.41,.016,t()*Math.PI,t()*.123)}}}var ac=G(3483680,.84,.21),oc=G(8931622,.84,.21),sc=G(2502705,.63,.36);function cc(e,t){let n=e.position.x<0&&e.position.z<=0,r=Math.abs(e.position.z)>=50,i=t(),a=!r&&i<.22,o=a?n?.24:1.14+t()*.38:t()**2*.14,s=e.children.slice();for(let r of[-1,1]){let i=t(),c=a?i<.61:i<.27,l=Z(e,r*1.087,.124,0),u=Z(e,r*1.385,.041,0),d=!a&&i<.64,f=c&&t()<.36,p=c||d||t()<.74;for(let t of s){let n=r*t.position.x;if(t.parent!==e||n<=0||n>1.69||!(t instanceof z))continue;let i=n<1.091;t.material.emissiveIntensity>0&&(t.material=sc),i&&p&&(t.material.transparent||t.geometry.type===`PlaneGeometry`)&&(t.visible=!1),!i&&f&&t.position.y>.092&&(t.visible=!1);let a=i?l:u;t.position.sub(a.position),a.add(t)}u.rotation.x=-o;let m=.142*Math.sin(o);if(u.position.y+=m,l.visible=!c,c){H(e,oc,r*1.062,.159,0,.155,.087,.063);for(let n=0;n<3;n++){let n=r*(1.09-.63*t());W(e,oc,r*1.1,.171,0,n,.046+.173*t(),-.157*t(),.013,5)}}else{let e=d?t()*(n?.22:1.32):0;l.position.y+=m-.083*(1-Math.cos(o)),l.position.z-=Math.sin(o)*.083,l.rotation.set(-o-e,-r*(d?.12*t():0),r*(.007+(d?.093:.008)*t()),`YXZ`)}if(f)for(let n=0;n<5;n++){let n=r*(1.158+t()*.45);W(e,oc,n,.066,.054,n+.081*t(),.14+.25*t(),-.095,.017,6)}else if(c||d){let n=new B(r*1.12,.041+m+.478*Math.cos(o),-.478*Math.sin(o)),i=new B(r*(1.1-.23*t()),.16,-.113),a=new B(r*(1-.74*t()),.035,-.23);W(e,ac,n.x,n.y,n.z,i.x,i.y,i.z,.012),W(e,ac,i.x,i.y,i.z,a.x,a.y,a.z,.012)}}if(r)return;let c=Z(e,2.5,.085,0);for(let n of s)n.position.x<=1.69||n.parent!==e||(n.position.sub(c.position),c.add(n),n.scale.y===.69&&n.scale.x<.05&&t()<.32&&(n.visible=t()>.52,n.rotation.z=(t()-.5)*.58));c.rotation.x=-Math.min(1.5,o+t()**3*(n?.094:.56)),a&&(c.position.y+=.06),i>.91&&(c.visible=!1)}function lc(e,t,n){let r=t<0&&n<0,i=n%60?.152:-.152,a=5.99*t;function o(e,o){let s=4*e*(1-e),c=Math.sin(n*.41+t)*.51,l=o?5.04-(r?1.42:2.24)*s:4-(r?1.21:2.06)*s;return new B(a+i*(1-2*e)+c*s,l,n+e*30)}function s(t,n,r){W(e,ac,t.x,t.y,t.z,n.x,n.y,n.z,r,6)}for(let t=0;t<24;t++){let n=t/24,i=n+1/24;if(s(o(n,!0),o(i,!0),.022),t%4==0&&t>0){let i=o(n,!1);t===12&&!r&&(i.y+=.46),s(o(n,!0),i,.011),H(e,oc,i.x,i.y,i.z,.055,.066,.095)}(r||t<8||t>=16)&&s(o(n,!1),o(i,!1),.017)}if(!r)for(let e of[-1,1]){let t=o(.5-e/6,!1);for(let n=0;n<2;n++){let r=t,i=e===1?3.26:2.29;for(let a=1;a<=14;a++){let o=a/14,c=new B(t.x+Math.sin(o*(n?8:4))*o*.214,t.y-i*o**1.49+n*o*.39,t.z+e*(1-Math.exp(-4*o))*(1.42-n*.31));s(r,c,n?.009:.017),r=c}}}}function uc(e){let t=q(49166),n=new Set;for(let r of e.children){let{x:i,y:a,z:o}=r.position;if(r instanceof ft&&Math.abs(i)===3.9&&a===0&&o%5==0&&Math.abs(r.rotation.y)===Math.PI/2&&(cc(r,t),(i>0?[-40,-35,-20,0,5,10,25,30,35]:[-35,-15,0,5,10,25,30,45]).includes(o))){r.visible=!1;for(let t of[-1,1])H(e,oc,i,.027,o+t*1.39,.224,.053,.281),W(e,sc,i,.05,o+t*1.39,i,.102,o+t*1.39,.021)}if(!(r instanceof z)||!(r.geometry instanceof fn)||Math.abs(Math.abs(i)-5.99)>.16||a<4||a>5.04||![.008,.012,.018].includes(r.scale.x))continue;let s=Math.sign(i),c=30*Math.floor(o/30);c<-60||c>30||s<0&&c===30||(r.visible=!1,n.add(s+`/`+c))}for(let t of n){let[n,r]=t.split(`/`).map(Number);lc(e,n,r)}ic(e)}var dc=[[1,-44,-32],[1,-25,-15],[1,-12,10.8],[1,14,24],[1,29,45],[-1,-39,-33],[-1,-30,-21],[-1,-8,6],[-1,9,16],[-1,23,36],[-1,42,50]];function fc(e,t){return dc.some(([n,r,i])=>n*e>0&&t>r&&t<i)}function pc(e){let t=q(823),n=G(5850163,.81,.41),r=G(2565152,.82,.07),i=G(9520678,.8,.32);for(let n of[...e.children]){if(!(n instanceof z))continue;let{x:r,y:i,z:a}=n.position;if(i<3.12||i>4.36||Math.abs(r)>4.24)continue;let o=n.scale;i>4.1&&n.geometry.type===`BoxGeometry`&&o.x>4.19&&o.y<.06&&(fc(r,a)||t()<.19?n.visible=!1:t()<.31&&(n.rotation.x=(t()-.5)*.36,n.position.y+=.045));let s=Math.sign(r);if((Math.abs(r)>4.1||Math.abs(Math.abs(r)-2.24)<.001)&&o.z>90&&n.geometry.type===`BoxGeometry`){n.visible=!1;for(let t=-49;t<50;t+=2)fc(r,t)||H(e,n.material,r,i,t,o.x,o.y,1.998)}if(Math.abs(r)>2.77&&Math.abs(r)<3.15&&i<3.76&&o.z<5&&o.y<3){let e=Math.floor(a/4)*4+2;(fc(r,e)||Math.sin(e*19+s*63)>.35)&&(n.visible=!1)}i>3.94&&o.x>4&&o.z<.06&&fc(r,a)&&t()<.89&&(n.visible=!1)}for(let[a,o,s]of dc){let c=a*3.27,l=s-o;for(let r=0;r<5;r++){let s=o+.15+t()*.8,c=a*(.7+r*.72),l=.24+t()*.89,u=.36+t()*.89,d=l/Math.sin(u),f=s+d*Math.cos(u);H(e,r===3?i:n,c,4.01-l/2,(s+f)/2,.45+t()*.23,.031,d,u,0,a*.053);for(let t=-2;t<=2;t++)W(e,n,c+t*.102,4.032,s,c+t*.102,4.032-l,f,.016,5)}let u=o+l*.56,d=a*(.16+t()*.3),f=new ft;f.position.set(a*2.96,3.03,u),f.rotation.x=d,f.rotation.y=a*.22,e.add(f),H(f,n,0,0,0,.19,.085,2.51),W(f,G(0xaeab95,.72),-.055,-.065,-1.206,-.055,-.065,1.206,.022);for(let t of[-1,1]){let n=new B(0,.025,t*1.12).applyEuler(f.rotation).add(f.position);W(e,r,n.x,n.y,n.z,c,4.067,n.z+.18,.014),H(f,i,0,-.051,1.218*t,.19,.089,.046)}for(let n=0;n<4;n++){let i=1.53+t()*(l*.63),s=o+.35+t()*(l-i-.4),c=(n<2?4.078:1.3)*a,u=.46+t()*(n<2?2.09:.72),d=Array.from({length:8},(e,t)=>{let r=t/7;return new B(c+.35*Math.sin(r*3.1+n)*4*r*(1-r),(n<2?4.06:3.31)-u*r*(1-r)*4,s+i*r)});e.add(new z(new wt(new ln(d),14,.009+.009*t(),5),r))}}}function mc(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=e.getContext(`2d`),n=q(2618),r=(e,n,r,i,a,o)=>{t.lineWidth=a,t.strokeStyle=o,t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(.62*e+.38*r,.38*n+.62*i,r,i),t.stroke()};function i(e){t.fillStyle=`#ebedc8`,t.beginPath(),t.moveTo(256,457);for(let n of[-1,1])t.moveTo(256,457),e?(t.bezierCurveTo(256+n*57,493,256+n*137,439,256+n*232,430),t.quadraticCurveTo(256+n*205,356,256+n*155,289),t.quadraticCurveTo(256+n*150,254,256+n*221,241),t.quadraticCurveTo(256+n*150,193,256+n*95,191),t.quadraticCurveTo(256+n*53,180,256,9)):t.bezierCurveTo(256+n*295,392,256+n*241,176,256,9),t.closePath();t.fill(),t.save(),t.clip();for(let n of[1,-1]){let i=t.createLinearGradient(256,0,256+n*226,0);i.addColorStop(0,`#232d2188`),i.addColorStop(.31,n===1?`#66755561`:`#52603c27`),i.addColorStop(1,`#78835112`),t.fillStyle=i,t.fillRect(256,0,n*247,512);for(let e=0;e<19;e++){let t=454-e*22,i=256+n*(50+Math.sin(e*.19)*192);r(256,t,i,t-114,1.77,`#f6edbb6e`);for(let e=1;e<7;e++){let a=256+(i-256)*e/7;r(a,t-114*e/7,a+n*41,t-114*e/7-14,.88,`#f4e9a957`)}}if(e)for(let[e,t]of[[219,429],[218,239],[145,282]])r(256,453,256+n*e,t,5,`#fafadfbb`)}for(let e=0;e<22e3;e++)t.fillStyle=n()<.56?`#1d311025`:`#fdfcb930`,t.fillRect(n()*512,n()*512,1+n()**5*8,2+n()**5*6);t.restore(),r(256,510,256,20,5,`#fffecc`),r(259,450,259,21,2,`#4a582964`)}i(!0),t.save(),t.translate(512,0),i(!1),t.restore(),t.save(),t.translate(0,512);for(let e=0;e<27;e++){let i=443-e*15.6,a=(.46+.54*Math.sin((e+1)/28*Math.PI))*(1-e/33)*234;for(let o of[-1,1]){t.save(),t.translate(256,i+n()*6),t.scale(o,1),t.rotate(-.32-e*.02);let s=a*(.84+n()*.22);for(let e=0;e<19;e++){let t=s*e/20,i=(1-e/23)*(.7+n()*.5);r(t,0,t+s*.09,-13*i,7*i,`#c9d5a3`),r(t,0,t+s*.09,12*i,6*i,`#acb483`)}r(0,0,s,0,2,`#e6e8ae`),t.restore()}}r(256,510,256,8,5,`#b4ab6d`),t.restore(),t.translate(512,512);for(let e=0;e<66;e++){let e=130+n()*252,r=17+n()**1.23*300,i=(e-256)*.64+n()*154-77,a=2+n()*6,o=t.createLinearGradient(0,r,0,510);o.addColorStop(0,n()<.22?`#fffac0`:`#e8f2cf`),o.addColorStop(.51,`#bec691`),o.addColorStop(1,`#393924`),t.fillStyle=o,t.beginPath(),t.moveTo(e,510),t.quadraticCurveTo(e+i*.18,r+44,e+i,r),t.quadraticCurveTo(e+i*.18+a,r+48,e+a,510),t.fill()}let a=new Qt(e);a.colorSpace=ut,a.anisotropy=4;let o=new ot({map:a,roughness:.8,vertexColors:!0,alphaTest:.34,side:2});return o.userData={organic:!0,sway:!0,finish:`groundcover`},o}function hc(e){let t=q(2416),n=(e,n)=>e+t()*(n-e),r=[5657418,8747885,5789513,9602677].map(e=>G(e,.96,.01)),i=G(6110502,.94,.43),a=Array.from({length:9},()=>{let e=new Xt(1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.84+.27*Math.sin((n+r*29+i*53)*12);t.setXYZ(e,n*a,r*a,i*a)}return e.computeVertexNormals(),e});for(let o=0;o<315;o++){let o=n(-4.02,4.02),s=n(-53,53);if(Math.abs(o)<1.6&&s>-21&&s<-11)continue;let c=Math.abs(o)>3||Math.abs(o)<.62,l=c?n(.12,.34):n(.034,.12);for(let i=0;i<13;i++){let c=l*n(.12,1)*(1-i/16),u=t()*6.283,d=i*.055,f=new z(a[Math.floor(t()*a.length)],r[Math.floor(t()*4)]);f.rotation.set(n(-.41,.41),u,n(-.6,.6)),f.position.set(o+Math.cos(u)*d,.003+c*.17,s+Math.sin(u)*d),f.scale.set(c,c*n(.28,.73),c*n(.46,1.54)),e.add(f)}if(c&&t()<.46){let t=n(.48,1.57),r=n(-.7,.7);for(let a=0;a<4;a++)H(e,i,o+a*.058,.053+a*.005,s,.061,.017,t,n(-.056,.086),r,a%2?.43:-.43)}}for(let t of[-45,-26,-6.82,2.08,18,37]){let n=t%2?1:-1;H(e,i,n*3.06,.12,t,.11,.14,2.45,.036,.28),W(e,i,n*3.29,.03,t-1.05,n*2.53,.24,t+.83,.018);for(let i=0;i<4;i++)H(e,r[1],n*3.03,.106,t+.216*i,.773,.024,.213,0,.45,.22)}}var gc=B,_c=2*Math.PI,{sin:vc,cos:yc}=Math;function bc(e,t){let n=[],r=[],i=[],a=[],o=[9022763,3895325,8826406,0xa6c639,5541396,6528298,2650419,0xc4c946,5017379].map(e=>new Vt(e)),s=new gc,c=new gc,l=new Vt;function u(e,u,d,f,p,m,h,g,_=0,v=!1){let y=n.length/3;c.set(yc(d)*yc(m),vc(m),vc(d)*yc(m)),s.set(-vc(d),0,yc(d)).applyAxisAngle(c,_),v?l.setHex(0xe8c784):l.copy(o[Math.floor(g*o.length)%o.length]),l.multiplyScalar(.59+t()*.72);let b=u===3?1:2;for(let t=0;t<=b;t++){let o=t/b,d=f*h*o*o;for(let t of[-1,1]){let a=t*p*.5;n.push(e.x+c.x*f*o+s.x*a,e.y+c.y*f*o+s.y*a-d,e.z+c.z*f*o+s.z*a);let m=.69+o*.45;r.push(l.r*m,l.g*m,l.b*m),i.push((u%2+.5+.49*t)*.5,1-(Math.floor(u/2)+.994-o*.988)*.5)}if(t){let e=y+(t-1)*2;a.push(e,e+1,e+2,e+1,e+3,e+2)}}}return{blade:u,finish(){let t=new sn;t.setIndex(a),t.setAttribute(`position`,new pt(n,3)),t.setAttribute(`color`,new pt(r,3)),t.setAttribute(`uv`,new pt(i,2)),t.computeVertexNormals(),e.add(new z(t,mc()))}}}async function xc(e){let t=q(832177),n=(e,n)=>e+(n-e)*t(),{blade:r,finish:i}=bc(e,t),a=new ot({color:4800805,roughness:.95});a.userData.organic=!0;let o=(e,t,i,a)=>{let o=t*n(.72,1.38);r(e,0,i,o,o*n(.79,1.04),n(-1.1,.12),.27,a,n(-.86,.86))};function s(r,i,s,c,l=.124,u=.07){let d=Math.ceil(c/.066),f=new gc(r,i,s),p=t()*_c,m=n(-.19,.19),h=t();for(let n=1;n<=d;n++){let g=n/d,_=new gc(r+m*c*g+u*vc(g*8+p),i-c*g,s+u*yc(g*9+p));if((n%3==0||n===d)&&(W(e,a,f.x,f.y,f.z,_.x,_.y,_.z,.0045*(1.18-g*.81),4),f=_),t()<.08)continue;let v=p+n*2.32,y=l*(1.25-g*.63);o(_,y,v,h+.28*t()),t()<.43&&o(_,y*.86,v+2.7,h+.33*t())}}function c(e,t,r,i,a,o){for(let c=0;c<o;c++)s(e+n(-.12,.12),t+n(-.04,.06),r+n(-i,i),a*n(.22,1.14),n(.088,.18))}function l(e,i,a,o,s=!1){let c=t(),l=s?10:13,u=new gc(e,i,a);for(let e=0;e<l;e++){let i=e*2.399+a,d=o*n(.77,1.45);r(u,s?2:1,i,d,d*(s?.47:.34),.59+.94*e/l,n(.18,.38),c+t()*.19,n(-.65,.65))}}function u(e,i,a,o){let s=t()*_c,c=t(),l=t()<.042;for(let t=0;t<3;t++){let u=new gc(e+n(-.06,.06),i-.034,a+n(-.06,.06));r(u,3,s+t*2.08,o*n(.7,1.31),Math.min(.56,o)*n(.74,1.24),n(.94,1.54),.02,c+t*.04,0,l)}}for(let r of[-1,1]){for(let e=0;e<41;e++){let e=n(-48,48);c(r*n(4.045,4.1),4.066,e,.79,n(.6,2.96),Math.floor(n(3,9)))}for(let e=0;e<22;e++)c(r*1.32,3.35,n(-48,48),.54,n(.48,1.18),4);for(let i of e.children.filter(e=>e instanceof ft&&e.position.x===3.9*r))i.traverseVisible(e=>{if(!(e instanceof z)||e.position.y!==1.246||t()<.2)return;let i=e.getWorldPosition(new gc);if(!(i.y<.6)){c(i.x-.09*r,i.y,i.z,.24,n(.45,1.18),5);for(let e=0;e<5;e++)l(i.x,i.y-.03,i.z+n(-.22,.22),n(.12,.38))}});await Kn();for(let e=0;e<1620;e++){let t=n(-54,54),i=r*n(3.51,4.21),a=ur(i,t);if(a>.23)continue;let o=t>-2&&t<13,s=Math.max(.084,.3+.21*vc(t*1.37)+.17*vc(t*3.6)+.1*vc(t*5.8))*(o?.39:a>-.1?.52:.84);u(i,0,t,s*n(.55,1.4)),e%4==0&&l(i,0,t,s*n(.6,1.45),e%12==0)}for(let e=0;e<1300;e++){let t=n(-77,77),i=r*n(7.57,8.31),a=n(.13,.85)+Math.max(0,vc(t*.91))*.48;u(i,Yn-.1,t,a+.12),e%6==0&&l(i,Yn-.082,t,Math.min(.91,a*.94))}await Kn();for(let e=0;e<390;e++){let e=n(-15.4,-8.55),t=n(-53,53),r=.45+.29*vc(t*1.14+yc(e*1.89))+.21*yc(e*2.62-t*.42);u(e,0,t,n(.12,1.2)*r)}for(let e=0;e<170;e++){let i=n(-52,52),a=r*(t()<.5?n(.22,.94):n(2.64,3.63));if(ur(a,i)>.06||Math.abs(a)<1.1&&i>-20&&i<-11.7)continue;let o=n(.08,.65);for(let e=0;e<7;e++)u(a+n(-.2,.2),0,i+n(-.56,.56),o*n(.31,1.13));e%2==0&&l(a,0,i,o*n(.51,1.22),e%4==0)}for(let e=0;e<66;e++){let e=r*n(1.01,2.8),t=n(-52.7,52.7);if(!(ur(e,t)>0))for(let r=0;r<6;r++)u(e+.07*r,0,t+n(-.031,.031),n(.06,.21))}}await Kn();for(let e of[-7.25,-12.25,-17.25,-27.25,-32.25,-38,-43]){c(-4.53,2.4,e,1.43,2.26,16);for(let t=0;t<17;t++)l(n(-5.9,-4.63),2.41,e+n(-1.52,1.52),n(.23,.73))}for(let e of[-4.98,-6.96])for(let t=0;t<12;t++)s(e+n(-.37,.37),2.36,-2.22,n(.46,2.35));for(let e=0;e<40;e++)l(n(-7.28,-4.71),2.42,n(-3.66,-2.49),n(.23,.62),e%3==0);for(let e=0;e<5400;e++){let t=n(-4.2,4.2),r=n(-53.9,53.9),i=ur(t,r);if(i>.028||i<-.39||Math.abs(t)<1&&r<-11.8&&r>-19.7)continue;let a=n(.088,.226)*(.84+.33*vc(r*4.52));u(t,0,r,a),e%5==0&&l(t,0,r,a*1.12,e%4==0)}await Kn();for(let r=-48;r<=48;r+=8)if(r!==-16)for(let i=0;i<6;i++){let s=t()*_c,c=new gc(0,0,r);for(let l=0;l<50;l++){let u=l/50,d=s+u*5.2+.3*vc(10*u+i),f=.242+.074*vc(u*17+i)**2,p=new gc(f*yc(d),u*3.55,r+f*vc(d));W(e,a,c.x,c.y,c.z,p.x,p.y,p.z,.012*(1.7-u),5),t()<.87&&o(p,n(.07,.186),d+n(-1.25,1.25),i*.2+.35*t()),c=p}let d=s,f=n(.48,1.92);c.set(.21*yc(d),.082,r+.21*vc(d));for(let i=1;i<=15;i++){let o=i/15,s=d+.12*vc(i*.85),l=new gc((.21+f*o)*yc(s),.012+.06*(1-o)**4,r+(.21+f*o)*vc(s));W(e,a,c.x,c.y,c.z,l.x,l.y,l.z,.036*(1-o)+.005,6),t()<.58&&u(l.x,0,l.z,n(.12,.32)),c=l}l(n(-.36,.36),0,r+n(-.52,.52),n(.32,.91),i%2==0)}c(.48,1.86,4.33,1.44,1.86,12),c(-.49,1.85,-28.45,.69,1.7,8),c(.05,3.09,6.53,.26,1.1,6);for(let e of[-19.8,-12.18,-11.96])for(let t=0;t<19;t++)s(n(-1.05,1.05),1.06,e,n(.9,2.64));for(let e=0;e<70;e++)u(n(-.9,.9),Yn-.08,n(-19.4,-13),n(.21,.77));for(let e=0;e<92;e++){let r=n(-14.97,-8.83),i=n(-51,51),a=n(.29,1.14);for(let e=0;e<21;e++){let o=e/21,s=t()*_c;u(r+yc(s)*o*.58,0,i+vc(s)*o*1.85,(1-o*.73)*a*n(.42,1.12))}l(r,0,i,a,e%2==0)}await Kn(),i(),await Kn(),hc(e)}async function Sc(){let e=new ft,t=xi(e);return await Kn(),Pi(e),bi(e),await Kn(),fo(e),await Kn(),await Fo(e),await ha(e,t),e}async function Cc(e){pc(e),zs(e),await Kn(),uc(e),await Kn(),us(e),await Kn(),await xc(e),await Kn();let t=new Map;return e.traverse(e=>{if(!(e instanceof z)||!(e.material instanceof ot))return;let n=e.material;if(!t.has(n)){let e=n.clone();e.userData.organic||(n.emissiveIntensity>1.8&&n.emissiveMap&&e.color.multiplyScalar(.038),n.emissiveIntensity>1&&!n.map&&e.color.setHex(9341817),e.emissiveIntensity=0,e.emissiveMap=null),t.set(n,e)}e.material=t.get(n)}),qo(e)}var wc=new URLSearchParams(location.search),Tc=wc.get(`mobile`)===`1`||typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent),Ec=wc.get(`nobc`)===`1`,Dc=new rt,Oc=new qt,kc=new qt;function Ac(e){let t=e.geometry,n=e.material,r=t.index,i=t.attributes.position.array,a=r.count/3,o=r.array,s=new Uint32Array(1280),c=new Uint16Array(a);for(let e=0;e<a;e++){let t=o[e*3]*3,r=o[e*3+1]*3,l=o[e*3+2]*3,u=(i[t]+i[r]+i[l])/3,d=Math.min(i[t+2],i[r+2],i[l+2]),f=Math.max(i[t+2],i[r+2],i[l+2]),p=Math.max(0,Math.min(127,64-Math.floor((d+f)/8))),m=Math.max(i[t+1],i[r+1],i[l+1])<Yn-.02,h=0;a>=5e4&&(h=u<-8.4?1:u<-4.25?2:u<0?3:u<4.25?4:u<8.4?5:6,m&&n.userData.finish===`paint`&&(h=u<0?7:8),f-d>9&&(h=9)),c[e]=h*128+p,s[c[e]]+=3}let l=o instanceof Uint16Array?new Uint16Array(o.length):new Uint32Array(o.length),u=new Uint32Array(s.length+1);for(let e=0;e<s.length;e++)u[e+1]=u[e]+s[e];let d=u.slice();for(let e=0;e<a;e++){let t=c[e],n=d[t];l[n]=o[3*e],l[n+1]=o[3*e+1],l[n+2]=o[3*e+2],d[t]+=3}let f=new rn(l,1),p=[],m=new B;for(let r=0;r<10;r++){let a=r*128;if(u[a]===u[a+128])continue;let o=new sn;o.attributes=t.attributes,o.setIndex(f);let c=[],d=new Jt;for(let e=a;e<a+128;e++){if(!s[e])continue;let t=new Jt,r=u[e],a=u[e+1];for(let e=r;e<a;e++)t.expandByPoint(m.fromArray(i,3*l[e]));n.userData.organic&&t.expandByScalar(.07),d.union(t),c.push({box:t,start:r,end:a})}o.boundingBox=d,o.boundingSphere=d.getBoundingSphere(new Ot),o.setDrawRange(u[a],u[a+128]-u[a]);let h=new z(o,n);h.castShadow=e.castShadow,h.receiveShadow=e.receiveShadow,h.matrixAutoUpdate=!1,p.push({mesh:h,box:d,spans:c})}return p}function jc(e){return e.max.y>=Qn.value&&Dc.intersectsBox(e)}async function Mc(e){let t=[],n=[],r=[10,6,4].map(e=>{let t=new fn(.0105,.013,.0055,e);return t.setDrawRange(0,t.groups[2].start),t});for(let r of[...e.children]){if(!(r instanceof z))continue;if(r instanceof Mt){r.userData.studs&&(r.computeBoundingBox(),n.push(r));continue}let i=r.geometry;if(i.index&&i.index.count>24e3&&!r.material.transparent){e.remove(r);for(let n of Ac(r))e.add(n.mesh),t.push(n);i.index.count>18e4&&await Kn()}else{i.computeBoundingBox();let e=i.boundingBox.clone();r.material.userData.organic&&e.expandByScalar(.07),t.push({mesh:r,box:e,spans:[]})}}e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1,e.traverse(e=>{e instanceof z&&(e.matrixWorldAutoUpdate=!1)});for(let{mesh:e,box:n}of t){let t=e.material;e.frustumCulled=!1,e.static=!0,t.transparent||(n.min.x>8.3||n.max.x<-8.3?e.renderOrder=3:t.userData.finish===`floor`||t.userData.finish===`edge`?e.renderOrder=-3:t.userData.finish===`paint`?e.renderOrder=n.max.y<-.5?1:-2:t.userData.organic&&(e.renderOrder=2))}return(e,i)=>{if(Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i?.scissorTest){let{x:e,y:t,z:n,w:r}=i.scissor,{width:a,height:o}=i;kc.set(a/n,0,0,(a-2*e-n)/n,0,o/r,0,(2*t+r-o)/r,0,0,1,0,0,0,0,1),Oc.premultiply(kc)}Dc.setFromProjectionMatrix(Oc,e.coordinateSystem,e.reversedDepth);let a=e.projectionMatrix.elements[5]*Math.max(1,(i?.height??1080)/1080),o=Qn.value<-500;for(let t of n){let n=t.boundingBox;if(t.visible=o&&jc(n),!t.visible)continue;let i=a/n.distanceToPoint(e.position);t.geometry=r[i>.23?0:i>.077?1:2]}for(let{mesh:e,box:n,spans:r}of t){if(e.visible=jc(n),!e.visible||!r.length)continue;let t=0,i=r.length-1;for(;t<=i&&!jc(r[t].box);)t++;if(t>i)e.visible=!1;else{for(;i>t&&!jc(r[i].box);)i--;e.geometry.setDrawRange(r[t].start,r[i].end-r[t].start)}}}}async function Nc(){let e=q(51512),t=new Float32Array(147456),n=new Float32Array(147456),r=new Float32Array(147456),i=new Uint8Array(589824),a=(e,t)=>(e+384)%384+(t+384)%384*384;for(let r=0;r<26;r++){r%4==0&&await Kn();let i=e()*6.283,a=2+e()**1.55*21,o=Math.round(Math.cos(i)*a),s=Math.round(Math.sin(i)*a),c=e()*6.283,l=.33/(1+a*.025);for(let e=0;e<384;e++)for(let r=0;r<384;r++){let i=l*Math.sin((o*r+s*e)*2*Math.PI/384+c);t[e*384+r]+=i*o/a,n[e*384+r]+=i*s/a}}for(let e=0;e<384;e++)for(let o=0;o<384;o++){let s=e*384+o,c=o-t[s]*6.4,l=e-n[s]*6.4,u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d;r[a(u,d)]+=(1-f)*(1-p),r[a(u+1,d)]+=f*(1-p),r[a(u,d+1)]+=(1-f)*p,r[a(u+1,d+1)]+=f*p,i[s*4]=Ut.clamp(128+t[s]*66,0,255),i[s*4+1]=Ut.clamp(128+n[s]*66,0,255),i[s*4+3]=255}for(let e=0;e<384;e++)for(let t=0;t<384;t++){let n=e*384+t,o=r[n]*4+r[a(t-1,e)]+r[a(t+1,e)]+r[a(t,e+1)]+r[a(t,e-1)];i[n*4+2]=Math.min(255,o*5.6)}let o=new Et(i,384,384);return o.wrapS=o.wrapT=xt,o.minFilter=cn,o.magFilter=Rt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Pc(e){return h(h(o(e,I(.06711056,.00583715))).mul(52.9829189))}function Fc(e,t,n){let r=de(t,`vec3`),i=x(0);function a(e,t,n){let r=le(e),i=r.sub(t.mul(n)),a=Ae(R(i).mul(-11)).add(Ae(R(i.add(.19)).mul(-6)).mul(.44)),o=Se(i.mul(59)).mul(a).mul(P(0,.09,t)).mul(P(.17,1.68,t).oneMinus());return e.mul(o).div(F(r,.014))}function o(t,o){let s=Be(o,x(1),x(.33)),c=I(.028,-.052).mul(n),l=N(e,t.mul(I(.33,.51)).add(c)).level(i).rg.sub(.5),u=N(e,t.yx.mul(I(.61,.38)).sub(c.mul(.77))).level(i).gr.sub(.5),d=N(e,t.mul(I(1.64,2.1)).add(c.mul(1.62))).level(i).rg.sub(.5),f=l.mul(.047).add(u.mul(.031)).add(d.mul(.015)).mul(s).toVar(),p=w(t.mul(.48)),m=Pc(p),h=Le(n.add(m.mul(24)),4.8),g=p.add(.3).add(I(m,Pc(p.add(16))).mul(.4)).div(.48);return f.addAssign(a(t.sub(g),h,.47).mul(.023)),Ze(o.not(),()=>{k(6,({i:e})=>{let i=r.element(e),o=n.sub(i.z);Ze(o.lessThan(1.68),()=>{f.addAssign(a(t.sub(i.xy),o,.9).mul(.13))})})}),f}function s(t){let r=I(.019,-.031).mul(n),a=t.mul(.446),o=N(e,a.add(r)).level(i).b,s=N(e,a.yx.mul(1.38).sub(r.mul(.81))).level(i).b;return o.mul(s).mul(1.8).add(o.add(s).mul(.54))}return{waterSlope:o,caustic:s}}async function Ic(){let e=1024,t=q(101027),n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);function i(e,n,a,o,s){for(let c=0;c<o;c++){a+=(t()-.5)*1.18;let l=e+Math.cos(a)*(3+15*t()),u=n+Math.sin(a)*(3+15*t());r.lineWidth=s*(1-c/o)+.36,r.beginPath(),r.moveTo(e,n),r.lineTo(l,u),r.stroke(),s>1.12&&t()<.17&&i(l,u,a+(t()<.5?-1:1),12+t()*8,s*.52),e=l,n=u}}for(let n=0;n<22;n++)i(e*t(),e*t(),t()*6.28,17+33*t(),.97+3*t());let a=r.getImageData(0,0,e,e).data,o=new Uint8Array(a.length),s=Ut.lerp,c=new Float32Array(e*e);for(let n=0;n<8;n++){n%2==0&&await Kn();let r=4<<n,i=e/r,a=Float32Array.from({length:r*r},()=>t()-.5),o=158*.694**n;for(let t=0;t<e;t++){let n=Math.floor(t/i),l=(n+1)%r,u=Ut.smoothstep(t/i-n,0,1);for(let d=0;d<e;d++){let f=Math.floor(d/i),p=(f+1)%r,m=Ut.smoothstep(d/i-f,0,1);c[t*e+d]+=o*s(s(a[n*r+f],a[n*r+p],m),s(a[l*r+f],a[l*r+p],m),u)}}}for(let e=0;e<c.length;e++)o[4*e]=Ut.clamp(128+c[e],0,255),o[4*e+1]=a[4*e+3],o[4*e+2]=t()*255,o[4*e+3]=255;let l=new Et(o,e,e);return l.minFilter=cn,l.magFilter=Rt,l.wrapS=l.wrapT=xt,l.generateMipmaps=!0,l.needsUpdate=!0,l}var Lc=L(0).setGroup(p);async function Rc(e){let[t,n,r]=await Promise.all([Ic(),dr(),Nc(),e]);return{erosion:t,bank:n,waves:r,breeze:Lc,oxide:Fr(`rusty_metal_04`),moss:Fr(`concrete_moss`),litter:Fr(`forest_floor`)}}function zc(e,t,n,r,i,a,s,c){let l=R(we).toVar(),u=Be(l.x.greaterThan(.7),I(e.z,e.y.negate()),I(e.x,e.y.negate())),d=Be(l.y.greaterThan(.68),e.xz,u).toVar(),f=N(i.erosion,d.mul(.143)).r.toVar(),p=N(i.erosion,d.mul(.851)).rgb.toVar(),m=N(i.erosion,d.mul(I(2.64,.149))).r.toVar(),g=N(a,d.mul(.7)).r.toVar(),_=N(i.moss,d.mul(.39)).rgb.mul(A(1.08,1.77,.94)),v=A(.098,.233,.019).mul(x(.26).add(p.r.mul(.85)).add(g.mul(2.24))),y=M(_,v,.43).toVar(),b=f.mul(.58).add(p.r.mul(.35)).add(m.mul(.26)).add(p.b.mul(.076)).add(.052).add(g.mul(.63)).toVar(),S=N(i.erosion,d.mul(.151)).g.toVar(),C=t.toVar(),w=P(.08,.52,r).toVar(),T=P(.77,1.08,b.add(w.mul(.078))).toVar();if(s){let a=R(e.x),s=P(.21,1.23,Ee(a,R(a.sub(3.86)))).oneMinus(),c=fr(i.bank,d).toVar(),l=P(.015,.35,R(c)).oneMinus(),u=f.mul(.57).add(p.r.mul(.46)).add(g.mul(.69)).add(s.mul(.29)).add(l.mul(.31)),m=P(.623,.851,u),h=N(i.litter,d.mul(.364)).rgb,_=M(y,h,P(.7,.95,f).mul(.47)),v=P(-.022,.091,c),b=M(C.mul(1.27).mul(x(.57).add(p.r)),_,m.mul(x(1).sub(v.mul(.81)))).mul(x(1).sub(S.mul(.81))).toVar(),w=g.mul(.002).add(p.r.mul(.0014)).add(T.mul(85e-5)).sub(S.mul(.002)).add(m.mul(.006)).add(o(b,A(.3,.62,.08)).mul(.006)).sub(S.mul(.009)).mul(x(1).sub(v.mul(.7)));return r.mulAssign(x(.24).mul(T.oneMinus())),n.assign(.9),t.assign(b),w}let E=R(e.y),D=me(.68,l.y),O=P(.05,.89,E).oneMinus(),k=N(i.oxide,d.mul(I(.445,.42))).rgb.toVar(),ee=P(.47,.99,b),te=M(C,A(o(C,A(.26,.6,.14))),.43),ne=qe(F(te,A(.001)),A(.84)).mul(A(.89,.93,.887)).toVar(),re=Ue(x(.07).add(w.mul(.84)).add(me(2.8,e.y).mul(.26)),0,.89).toVar();c&&(T.mulAssign(.47),re.assign(.3),ne.mulAssign(1.14));let ie=M(A(.115,.124,.103).mul(g.mul(4).add(.5)),k,re),ae=M(ne,ie,T.mul(.94)).mul(Ue(x(.89).add(g.mul(.22)).add(p.r.mul(.26)).sub(ee.mul(.35)).sub(S.mul(.25)),.14,1.05)),oe=P(.92,1.21,b.add(O.mul(.348)).add(D.mul(.141))),se=M(ae,y,oe.mul(.94)).toVar(),j=R(e.x),ce=Ee(j.sub(4.25),x(8.35).sub(j)),le=P(.002,.03,ce);Ze(le.greaterThan(0).and(e.y.lessThan(-1.07)),()=>{let t=R(j.sub(5.99)),n=R(t.sub(.5675)).lessThan(.083).and(e.y.greaterThan(-1.27)),r=A(0).toVar();Ze(n,()=>{let e=M(A(.17,.062,.019),A(.51,.24,.078),p.r.mul(.66).add(p.b.mul(.24)));r.assign(M(e,k,.48).mul(x(.74).add(g).add(f.mul(.24))))}).Else(()=>{let n=P(.54,.87,p.r.mul(.66).add(f.mul(.41)).add(g.mul(.22))),i=me(R(h(e.z.div(.625)).sub(.5)),.199).mul(me(t,1.045)),a=C.mul(A(1.47,1.34,1.14)),o=M(C.mul(A(1.37,1.01,.76)),k,.18).mul(x(.58).add(m.mul(.66)).add(p.b.mul(.16)));r.assign(M(M(a,o,i),y.mul(A(.84,1.17,.71)),n.mul(.72)))}),se.assign(M(se,r,le))});let ue=g.mul(.002).add(p.r.mul(.0014)).add(T.mul(85e-5)).sub(S.mul(.002));return r.mulAssign(x(.24).mul(T.oneMinus())),n.assign(Ue(x(.66).add(p.r.mul(.27)).sub(w.mul(.14)),.47,1)),t.assign(se),ue}function Bc(e,t){let n=$e(Xe),r=pe(Xe),i=ce(r,e),a=ce(e,n),s=o(n,i),c=ge(s).mul(i.mul($e(t)).add(a.mul(pe(t))));return xe(e.sub(c.div(F(R(s),1e-6))))}function Vc(){let e=h(Ye().y.mul(2)),t=Ve(fe.x.mul(2.48).add(fe.z.mul(1.76)).add(Lc.mul(2.3))),n=Ve(fe.z.mul(4.61).sub(Lc.mul(4.1)));return fe.add(A(e.mul(t.mul(.014).add(n.mul(.008))),e.mul(t.mul(.006)),e.mul(.012).mul(Se(fe.x.add(fe.z).add(Lc.mul(2))))))}var Hc={controls:{reflectionTitle:`เงาสะท้อนบนผิวน้ำ`,planar:`ระนาบ`},touch:{crouch:`ย่อตัว`,mute:`ปิดเสียง`,restart:`เริ่มใหม่`,perf:`สถิติ`},canvas:`สถานีหมอชิต คลิกเพื่อเริ่ม ใช้เมาส์มองรอบตัว กด WASD เพื่อเดิน เมื่อประตูเปิดให้เดินเข้ารถไฟทางซ้ายเพื่อไปศูนย์ข้อมูล`,nowTitle:`สถานีหมอชิต เวลา 17:24 น. · กรุงเทพมหานคร`,futureTitle:`สถานีหมอชิต ฤดูร้อน ปี 2126 · กรุงเทพมหานคร`,now:`ปัจจุบัน`,future:`อีก 100 ปีข้างหน้า`,station:`หมอชิต`,forward:`ข้ามไปปี 2126`,back:`กลับปี 2026`,graphics:`เปิด WebGPU และ WebGL 2 ไม่ได้ กรุณาเปิดการเร่งกราฟิกในเบราว์เซอร์แล้วลองอีกครั้ง`,hdr:`ฉากนี้ต้องใช้การ์ดจอที่รองรับภาพแบบ HDR`,lost:`การเชื่อมต่อกับการ์ดจอขาดหาย กรุณาโหลดหน้าใหม่`,compression:`การ์ดจอต้องรองรับการบีบอัดพื้นผิว`,load:`โหลดสถานีไม่สำเร็จ กรุณาโหลดหน้าใหม่ หรือเลือกไปศูนย์ข้อมูลทันที`},Uc=class extends Error{reason;detail;constructor(e,t=``,n){super(e+` `+t,{cause:n}),this.reason=e,this.detail=t}};function Wc(e){Tc&&document.body.classList.add(`mobile`);let t=document.getElementById(`reflections`),n=document.getElementById(`ssr`),r=document.getElementById(`planar`),i=document.getElementById(`year`),a=document.getElementById(`era`),o=document.getElementById(`destination`),s=document.getElementById(`mobileCross`),c=document.getElementById(`touchUI`),l=document.getElementById(`btnCrouch`),u=document.getElementById(`btnMute`),d=document.getElementById(`btnRestart`),f=document.getElementById(`btnPerf`),p=document.querySelector(`#cross`),m=document.getElementById(`returnHint`),h=document.getElementById(`loading`),g=h.querySelector(`.line`),_=document.querySelector(`#retryStation`),v=document.querySelector(`#tryWebGL`);_.onclick=()=>location.reload(),v.onclick=()=>{let e=new URL(location.href);e.searchParams.set(`renderer`,`webgl2`),location.replace(e)},document.getElementById(`goHall`).onclick=()=>{parent===window?location.assign(`../?view=aisle`):parent.postMessage(`mo-chit:boarded`,location.origin)};let y=Hc,b=!1,x=+!!e,S=e,C=0,w=e,T,E=0,D,O=`koenji.travelUsed`,k=!1;try{k=localStorage.getItem(O)===`1`}catch{}function A(e){$n.value=e,n.setAttribute(`aria-pressed`,String(e)),r.setAttribute(`aria-pressed`,String(!e))}n.onclick=()=>A(!0),r.onclick=()=>A(!1),A($n.value);function ee(){t.hidden=b||x===0,x===1&&(w=!0),s.hidden=!w,i.textContent=String(2026+Math.round(x*100)),a.textContent=x===1?y.future:x===0?y.now:y.station;let e=S?y.back:y.forward;o.textContent=e,s.textContent=e;let n=x>=.5?y.futureTitle:y.nowTitle;document.title!==n&&(document.title=n)}function te(){for(let[e,t]of Object.entries(y.controls))document.getElementById(e).textContent=t;l.setAttribute(`aria-label`,y.touch.crouch),u.setAttribute(`aria-label`,y.touch.mute),d.setAttribute(`aria-label`,y.touch.restart),f.setAttribute(`aria-label`,y.touch.perf),document.querySelector(`canvas`).setAttribute(`aria-label`,y.canvas),ee(),T&&(document.getElementById(`status`).textContent=T===`load`?y.load:[y[T.reason],T.detail].filter(Boolean).join(` `))}return te(),window.addEventListener(`languagechange`,te),{compatibility(){b=!0,t.hidden=!0,document.getElementById(`status`).textContent=`กำลังโหลดสถานีด้วย WebGL 2…`,document.getElementById(`perfMode`).textContent=`WebGL 2`},ready(){p.disabled=!1,c.setAttribute(`aria-hidden`,String(!Tc)),document.body.classList.add(`ready`)},resetCrossing(){w=!1,s.hidden=!0},acknowledgeTravel(){if(!k){k=!0,m.classList.remove(`show`);try{localStorage.setItem(O,`1`)}catch{}}},bindPerf(e){D=e,f.onclick=()=>{let t=e();f.setAttribute(`aria-pressed`,String(t))}},syncPerf(e){f.setAttribute(`aria-pressed`,String(e))},togglePerf(){let e=D?.();typeof e==`boolean`&&f.setAttribute(`aria-pressed`,String(e))},toggleReflections(){t.hidden||(A(!$n.value),document.body.classList.contains(`help`)||(t.classList.add(`peek`),clearTimeout(E),E=window.setTimeout(()=>t.classList.remove(`peek`),1600)))},progress(e){g.style.setProperty(`--progress`,String(e/100)),g.setAttribute(`aria-valuenow`,String(Math.round(e)))},display(e,t,n){(x!==t||S!==n)&&(m.classList.toggle(`show`,t===1&&n&&!k),C=e+2.15,x=t,S=n,ee()),document.body.classList.toggle(`travel`,e<C)},fail(e){T instanceof Uc&&T.reason===`lost`||(T=e instanceof Uc?e:`load`,document.body.classList.remove(`ready`),document.pointerLockElement&&document.exitPointerLock(),v.hidden=document.querySelector(`canvas`)?.dataset.renderer!==`webgpu`,h.classList.add(`failed`),_.focus({preventScroll:!0}),te())}}}function Gc(){let e=q(4413),t=new Uint8Array(262144);for(let n=0;n<t.length;n++)t[n]=Math.floor(e()*256);let n=new Et(t,256,256);return n.wrapS=n.wrapT=xt,n.magFilter=Rt,n.minFilter=an,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Kc(e,t,n){let r=x(0),i=j(([t])=>{let n=t.toVar(),r=x(0).toVar(),i=Me(1.73,1.27,-1.27,1.73);return k(6,({i:t})=>{r.addAssign(N(e,n.div(256)).r.mul(y(x(t).mul(-.8)))),n.assign(I(i.mul(n)).add(I(4.7,3.2)))}),r.mul(.457)}),a=j(([t])=>{let n=w(t),i=N(e,Le(n,256).add(.5).div(256)).level(r),a=h(t).sub(.14).sub(i.xy.mul(.72)),s=qe(i.z,26).mul(Ae(o(a,a).mul(-116)));return M(A(.33,.66,1),A(1,.74,.57),i.w).mul(s).mul(2.6)}),s=j(([t,n,i,a])=>{let o=P(1.42,1.84,t),s=Ae(F(0,t.sub(2.18)).mul(-.43)).mul(P(7,11,t).oneMinus()),c=n.sub(i.mul(3.8).mul(qe(F(t,1.35),-1.29))),l=I(Se(c),Ve(c)),u=N(e,l.mul(t).mul(1.42).add(9).div(256)).level(r).r.sub(.5),d=ye(F(1,t)).add(u.mul(.042)),f=I(d.mul(69),l.x.mul(4).add(l.y.mul(3))),p=N(e,f.div(256)).level(r).rgb,m=N(e,f.mul(3.3).add(I(0,i.mul(.38))).div(256)).level(r).rgb,h=p.r.mul(.5).add(m.g.mul(.3)).add(N(e,f.mul(8.7).div(256)).level(r).b.mul(.2)),g=x(.67).add(Ae(R(t.sub(1.86)).mul(-2.6)).mul(2.4)),_=o.mul(s).mul(g).mul(a).mul(x(.27).add(h.mul(h).mul(3.7)));return M(A(1,.158,.024),A(1,.74,.4),P(.25,3.9,_)).mul(_)});return j(([c,l])=>{let u=l.toVar(),d=n.y;return Ze(d.greaterThan(0),()=>{let f=n.x,p=n.z,m=xe(t.add(A(.041,.061,.03).mul(p))),h=xe(ce(m,A(0,1,0))),_=ce(h,m),v=o(c,m),y=I(o(h,c),o(_,c)),b=le(y),S=p.mul(.136),C=P(0,.8,v).mul(S).mul(S).div(F(1e-4,b.mul(b))),w=xe(c.sub(h.mul(y.x).add(_.mul(y.y)).mul(C))),T=I(g(w.z,w.x),ze(Ue(w.y,-1,1))),E=i(T.mul(I(4,7)).add(I(f.mul(.024),0))).toVar(),D=i(T.mul(I(11,24)).add(E.mul(2))).toVar(),O=M(A(.044,.129,.176),A(.001,.004,.019),P(-.14,.56,c.y)).toVar();O.mulAssign(x(.62).add(E.mul(.92))),O.addAssign(A(.017,.116,.173).mul(P(.43,.76,E.mul(.56).add(D.mul(.44))))),O.addAssign(a(T.mul(114)).add(a(T.mul(232)).mul(.44)).mul(P(.07,.37,c.y))),O.mulAssign(x(.34).add(p.mul(.66)));let k=O.toVar();Ze(v.greaterThan(0).and(p.greaterThan(.003)),()=>{let t=Me(.985,.173,-.173,.985),n=I(t.mul(y)).div(F(S,1e-4)).toVar(),i=F(.001,le(n)),a=R(i.sub(1)),o=x(.93).sub(Ue(n.x.mul(.51),-1,1).mul(.48)),c=x(.35).add(D.mul(.95)).add(E.mul(.45)),l=A(1,.292,.058);k.addAssign(l.mul(c).mul(Ae(a.mul(-1.91)).mul(.35).add(Ae(i.mul(-.6)).mul(.095)))),k.addAssign(A(1,.45,.138).mul(.128).mul(Ae(R(n.y).mul(-4.6))).mul(Ae(R(n.x).mul(-.21))));let u=n.mul(x(1).sub(x(1).div(i.mul(i)))).toVar();u.y.mulAssign(Be(n.y.greaterThan(0),x(5.3),x(13)));let d=le(u),p=g(R(u.y),u.x),m=o.mul(Be(n.y.greaterThan(0),x(1.21),x(.42)));k.addAssign(s(d,p,f,m).mul(P(1,1.04,i))),k.mulAssign(P(.986,1.009,i));let h=N(e,n.mul(.054).add(I(f.mul(.024),f.mul(.006)))).level(r).r;k.addAssign(A(1,.56,.227).mul(x(.52).add(h)).mul(o).mul(Ae(a.mul(-166)).mul(8.4).add(Ae(a.mul(-24)).mul(.87))));let _=I(n.x,n.y.add(.015).mul(8.7)),C=le(_),w=g(_.y,_.x),T=s(C,w,f,o.mul(1.97)).toVar(),ee=P(-.036,.022,n.y).oneMinus();k.assign(M(k,k.mul(Ae(T.r.mul(-.82))).add(T),ee)),k.addAssign(l.mul(c).mul(.077).mul(Ae(R(n.y.add(.18)).mul(-2))).mul(P(.8,1.5,i)));let te=f.sub(Vn);k.addAssign(l.mul(Ae(R(b.sub(te.mul(.85))).mul(-54))).mul(Ae(F(0,te).mul(-2))).mul(2.3)),k.assign(M(O,k,P(0,.59,v)))}),u.assign(M(l,k,d))}),u})}function qc(e,t){let n=ie(e,t);return n.setupRenderTarget=(e,t)=>{let n=new st(e.mapSize.width,e.mapSize.height);n.name=`ShadowDepthTexture`,n.compareFunction=t.renderer.reversedDepthBuffer?518:515;let r=t.createRenderTarget(e.mapSize.width,e.mapSize.height,{count:0});return r.depthTexture=n,{shadowMap:r,depthTexture:n}},n}function Jc(e,t,n){let r=t?gn:mn,i=L(r),a=L(t?new Bt(-1,0,0,0):V.field.value),o=D(Qe,`vSkyDir`),s=new S;s.side=1,s.depthWrite=!1,s.fog=!1,s.vertexNode=j(()=>{let e=Ce(Re).mul(Qe),t=ue.mul(u(e,1));return u(t.xy,n?x(0):t.w,t.w)})();let c=t?null:Kc(Gc(),i,a);s.fragmentNode=j(()=>{let n=xe(o),a=C(n,i),s=F(Cn(e,r,n,t),A(0));if(t){let e=P(.46,.93,s.r.div(F(.001,s.b))),t=M(A(.097,.41,1.04),A(.012,.146,.69),P(.02,.75,n.y)).mul(x(.67).add(Ee(2,s.b).mul(1.34))),r=M(t,s.mul(A(1.83,2.02,2.26)),e).add(A(1,.94,.82).mul(x(.006).div(a.mul(a).add(.002)).add(P(.005,.008,a).oneMinus().mul(35))));return u(Ee(r,A(42)),1)}let l=A(.19,.4,.78),d=M(l,s.mul(A(.38,.46,.65)),.71),f=M(A(.89,.485,.232),A(.27,.51,.85),P(.015,.52,n.y)),p=M(f,d,P(.23,.57,n.y)),m=A(1,.465,.091).mul(x(.047).div(a.mul(a).add(.014)).add(P(.007,.009,a).oneMinus().mul(38))),h=A(1,.53,.19).mul(Ee(A(.53),s.mul(.049))).mul(Ae(a.mul(-2.9))),g=p.add(m).add(h);return u(c(n,g),1)})();let l=new z(new jt(1,48,24),s);return l.frustumCulled=!1,l.renderOrder=1e3,l}function Yc(){let e=new He(256,{type:Dt,minFilter:cn,colorSpace:en,depthBuffer:!1,generateMipmaps:!1});e.texture.isPMREMTexture=!0,e.texture.mipmapsAutoUpdate=!1;let t=[];for(let n=e.width;n>=8;n>>=1)t.push({width:n,height:n});return e.texture.mipmaps=t,e}async function Xc(e,t,n,r,i,a,o=!1){let s=new Vt(.65,.556,.46),c=new Vt(.037,.082,.106);o&&s.setRGB(.255,.529,.83);let l=e.fog=new Tt(s,.0076),u=!1;e.onBeforeRender=(e,n,i)=>{u&&r(i,t.getRenderTarget());let a=o?0:V.field.value.y;l.color.lerpColors(s,c,a),l.density=o?.0079:.0076+.003*a};let d=new bt(o?_n:hn,1);d.position.copy(o?gn:mn).multiplyScalar(128),d.castShadow=!0;let{shadow:f}=d,p=t.backend.device?.limits.maxTextureDimension2D??8192,m=i?Math.min(Tc?4096:8192,p):2048;if(f.mapSize.set(m,m/2),Object.assign(f.camera,{left:-46,right:46,bottom:-22,top:24,near:2,far:223}),o&&Object.assign(f.camera,{left:-54,right:54,bottom:-38,top:38}),f.camera.updateProjectionMatrix(),f.normalBias=.008,f.bias=i?-13e-6:-12e-5,f.radius=1.58,f.autoUpdate=!1,f.needsUpdate=!0,i&&(f.shadowNode=qc(d,f)),t.shadowMap.enabled=!0,t.shadowMap.type=1,e.add(d,d.target,Jc(n,o,t.reversedDepthBuffer)),!i)return e.onAfterRender=()=>{u=!0},a(2),d;let h=new He(384,{type:Dt}),g=new Wt(.05,385,h);g.position.set(2,1.57,8.4);let _=Yc();t.initRenderTarget(_),e.environment=_.texture,e.environmentIntensity=0,t.setRenderTarget(h),a(0),await i.compileCubemapShader();let v=t.compileAsync(e,g.children[0]);return t.setRenderTarget(null),await Promise.all([v,qn(t,e)]),a(1),g.update(t,e),u=!0,await Jn(t),a(2),i.fromCubemap(h.texture,_),e.environmentIntensity=.88,await Jn(t),h.dispose(),d}var Zc,Qc,$c,el={env:{emscripten_notify_memory_growth:function(e){$c=new Uint8Array(Qc.exports.memory.buffer)}}},tl=class{init(){return Zc||(Zc=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+nl).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,el)).then(this._init):WebAssembly.instantiate(Buffer.from(nl,`base64`),el).then(this._init),Zc)}_init(e){Qc=e.instance,el.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Qc)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=Qc.exports.malloc(n);$c.set(e,r),t||=Number(Qc.exports.ZSTD_findDecompressedSize(r,n));let i=Qc.exports.malloc(t),a=Qc.exports.ZSTD_decompress(i,t,r,n),o=$c.slice(i,i+a);return Qc.exports.free(r),Qc.exports.free(i),o}},nl=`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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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`;function rl(){return{vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null}}var il=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var al=[171,75,84,88,32,50,48,187,13,10,26,10];function ol(e){return new TextDecoder().decode(e)}function sl(e){let t=new Uint8Array(e.buffer,e.byteOffset,al.length);if(t[0]!==al[0]||t[1]!==al[1]||t[2]!==al[2]||t[3]!==al[3]||t[4]!==al[4]||t[5]!==al[5]||t[6]!==al[6]||t[7]!==al[7]||t[8]!==al[8]||t[9]!==al[9]||t[10]!==al[10]||t[11]!==al[11])throw Error(`Missing KTX 2.0 identifier.`);let n=rl(),r=17*Uint32Array.BYTES_PER_ELEMENT,i=new il(e,al.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=Math.max(n.levelCount,1)*3*8,f=new il(e,al.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new il(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};t.channelType&64?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new il(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=ol(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=ol(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}let i=e%4?4-e%4:0;b._skip(i)}if(u<=0)return n;let x=new il(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,A=k+w,ee=A+T,te=ee+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+A,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+ee,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+te,D)},n}var cl={COPY_DST:8,UNIFORM:64,STORAGE:128},ll={COPY_SRC:1,COPY_DST:2,TEXTURE_BINDING:4,STORAGE_BINDING:8},ul=`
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
`,dl=`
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
`,fl=`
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
`,pl=new WeakMap;function ml(e,t){let n=pl.get(e);if(n||(n={},pl.set(e,n)),!n[t]){let r=t===`bc5`?ul:t===`bc7`?dl:fl,i=e.createShaderModule({label:`bc-decode-${t}`,code:r});n[t]=e.createComputePipelineAsync({label:`bc-decode-${t}-pipe`,layout:`auto`,compute:{module:i,entryPoint:`main`}})}return n[t]}async function hl(e,t,n,r){let i=await ml(e,t),a=i.getBindGroupLayout(0);if(t===`bc6h`){let t=n[0],r=Math.max(1,t.width>>1),o=Math.max(1,t.height>>1),s=Math.ceil(t.width/4),c=e.createTexture({label:`bc6h-decoded-${r}x${o}`,size:[r,o,1],mipLevelCount:1,format:`rgba16float`,usage:ll.TEXTURE_BINDING|ll.STORAGE_BINDING}),l=e.createBuffer({size:t.data.byteLength,usage:cl.STORAGE|cl.COPY_DST});e.queue.writeBuffer(l,0,t.data);let u=e.createBuffer({size:16,usage:cl.UNIFORM|cl.COPY_DST});e.queue.writeBuffer(u,0,new Uint32Array([r,o,s,0]));let d=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:l}},{binding:1,resource:c.createView()},{binding:2,resource:{buffer:u}}]}),f=e.createCommandEncoder({label:`bc6h-decode`}),p=f.beginComputePass();return p.setPipeline(i),p.setBindGroup(0,d),p.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(o/8),1),p.end(),e.queue.submit([f.finish()]),l.destroy(),u.destroy(),{gpuTexture:c,width:r,height:o,format:`rgba16float`,mipLevelCount:1}}let o=r&&n.length>1?1:0,s=n.slice(o),c=s[0].width,l=s[0].height,u=t===`bc7`,d=e.createTexture({label:`${t}-decoded-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm`,usage:ll.TEXTURE_BINDING|ll.STORAGE_BINDING|(u?ll.COPY_SRC:0)}),f=[],p=e.createCommandEncoder({label:`${t}-decode-chain`}),m=p.beginComputePass();m.setPipeline(i);for(let t=0;t<s.length;t++){let n=s[t],r=Math.ceil(n.width/4),i=e.createBuffer({size:n.data.byteLength,usage:cl.STORAGE|cl.COPY_DST});e.queue.writeBuffer(i,0,n.data);let o=e.createBuffer({size:16,usage:cl.UNIFORM|cl.COPY_DST});e.queue.writeBuffer(o,0,new Uint32Array([n.width,n.height,r,0])),f.push(i,o);let c=e.createBindGroup({layout:a,entries:[{binding:0,resource:{buffer:i}},{binding:1,resource:d.createView({baseMipLevel:t,mipLevelCount:1})},{binding:2,resource:{buffer:o}}]});m.setBindGroup(0,c),m.dispatchWorkgroups(Math.ceil(n.width/8),Math.ceil(n.height/8),1)}m.end();let h=d,g=`rgba8unorm`;if(u){let t=e.createTexture({label:`bc7-srgb-${c}x${l}`,size:[c,l,1],mipLevelCount:s.length,format:`rgba8unorm-srgb`,usage:ll.TEXTURE_BINDING|ll.COPY_DST});for(let e=0;e<s.length;e++){let n=s[e];p.copyTextureToTexture({texture:d,mipLevel:e},{texture:t,mipLevel:e},[n.width,n.height,1])}h=t,g=`rgba8unorm-srgb`}e.queue.submit([p.finish()]),h!==d&&d.destroy();for(let e of f)e.destroy();return{gpuTexture:h,width:c,height:l,format:g,mipLevelCount:s.length}}var gl=new tl,_l=new Map([[141,at],[143,Kt],[146,Lt]]),vl=!0,yl=null;function bl(e){vl=!Ec&&e.hasFeature(`texture-compression-bc`),yl=e.backend.device??null}async function xl(e){let t=`./textures/`+e+`.ktx2`,[n]=await Promise.all([fetch(t).then(e=>{if(!e.ok)throw Error(`読込エラー `+t);return e.arrayBuffer()}),gl.init()]),r=sl(new Uint8Array(n)),{pixelWidth:i,pixelHeight:a,vkFormat:o}=r,s=_l.get(o);if(!s||r.supercompressionScheme!==2)throw Error(`未対応のKTX2形式 `+e);let c=o===143,l=r.levels.map(({levelData:t,uncompressedByteLength:n},r)=>{let o=Math.max(1,i>>r),s=Math.max(1,a>>r),c=16*Math.ceil(o/4)*Math.ceil(s/4);if(n!==c)throw Error(`KTX2ブロック数エラー `+e);let l=gl.decode(t,c);if(l.length!==c)throw Error(`KTX2展開エラー `+e);return{data:l,width:o,height:s}});if(!vl&&yl){let t=await hl(yl,o===141?`bc5`:c?`bc6h`:`bc7`,l,Tc||!vl),n=new yt(t.gpuTexture);n.image={width:t.width,height:t.height},n.name=e,n.colorSpace=c?en:o===146?ut:``,n.wrapS=xt,n.generateMipmaps=!1,n.flipY=!1,c?(n.minFilter=Rt,n.magFilter=Rt):(n.wrapT=xt,n.minFilter=t.mipLevelCount>1?cn:Rt,n.magFilter=Rt,n.anisotropy=Tc?4:8);let r=n.dispose.bind(n);return n.dispose=()=>{t.gpuTexture.destroy(),r()},n}let u=new Gt(l,i,a,s);return u.name=e,u.colorSpace=c?en:o===146?ut:``,u.wrapS=xt,c?u.minFilter=Rt:(u.wrapT=xt,u.anisotropy=8),u.needsUpdate=!0,u}var $={BC1:`BC1`,BC1_SRGB:`BC1_SRGB`,BC4:`BC4`,BC5:`BC5`,BC7:`BC7`,BC7_SRGB:`BC7_SRGB`,ASTC_4x4:`ASTC_4x4`,ASTC_4x4_SRGB:`ASTC_4x4_SRGB`,ETC2_RGB8:`ETC2_RGB8`,ETC2_RGB8_SRGB:`ETC2_RGB8_SRGB`,EAC_R11:`EAC_R11`},Sl={BC:`texture-compression-bc`,ASTC:`texture-compression-astc`,ETC2:`texture-compression-etc2`},Cl={[Sl.BC]:[$.BC1,$.BC1_SRGB,$.BC4,$.BC5,$.BC7,$.BC7_SRGB],[Sl.ASTC]:[$.ASTC_4x4,$.ASTC_4x4_SRGB],[Sl.ETC2]:[$.ETC2_RGB8,$.ETC2_RGB8_SRGB,$.EAC_R11]};function wl(e){if(!e||!e.features||typeof e.features.has!=`function`)throw TypeError(`detectCapabilities: adapter.features (Set-like) is required`);let t=t=>e.features.has(t),n=t(Sl.BC),r=t(Sl.ASTC),i=t(Sl.ETC2),a=[];return n&&a.push(...Cl[Sl.BC]),r&&a.push(...Cl[Sl.ASTC]),i&&a.push(...Cl[Sl.ETC2]),{bc:n,astc:r,etc2:i,supportedFormats:a}}function Tl(e,t,n,r,i,a){if(n instanceof ImageData&&!a){if(t.format===`rg8unorm`){let a=n.data,o=new Uint8Array(r*i*2);for(let e=0;e<r*i;e++)o[e*2]=a[e*4],o[e*2+1]=a[e*4+1];e.queue.writeTexture({texture:t},o,{bytesPerRow:r*2},[r,i,1]);return}if(t.format===`r8unorm`){let a=n.data,o=new Uint8Array(r*i);for(let e=0;e<r*i;e++)o[e]=a[e*4];e.queue.writeTexture({texture:t},o,{bytesPerRow:r},[r,i,1]);return}e.queue.writeTexture({texture:t},n.data,{bytesPerRow:r*4},[r,i,1])}else e.queue.copyExternalImageToTexture({source:n,flipY:a},{texture:t},[r,i,1])}var El=256,Dl=32,Ol=/@binding\(3\)\s+var\s+\w+\s*:\s*sampler\s*;/,kl=256,Al=8,jl=2<<20;function Ml(e,t,n){let r=Math.min(Al,Math.max(1,Math.round(t/jl))),i=Math.ceil(e/r/n)*n,a=[];for(let t=0;t<e;t+=i)a.push({y0:t,rows:Math.min(i,e-t)});return a}function Nl(e){let t=new Uint8Array(e);for(let n=0;n<e;n+=4096)t[n]=0;return t}var Pl=class{static requiredFeature=null;static async create(){if(typeof navigator>`u`||!navigator.gpu)throw Error(`WebGPU not available in this browser`);let e=await navigator.gpu.requestAdapter();if(!e)throw Error(`No WebGPU adapter`);let t=[];this.requiredFeature&&e.features.has(this.requiredFeature)&&t.push(this.requiredFeature),e.features.has(`shader-f16`)&&t.push(`shader-f16`),e.features.has(`timestamp-query`)&&t.push(`timestamp-query`);let n=await e.requestDevice({requiredFeatures:t});return new this({device:n,adapter:e,ownsDevice:!0})}device;adapter;ownsDevice;disableF16;_pipelineReady;_prepPipelineReady=null;_opaquePipelineReady=null;_opaqueUsesSampler=!1;_cachedSrcTex=null;_cachedSrcW=0;_cachedSrcH=0;_cachedSrcSource=null;_cachedSrcFlipY=!1;_cachedDst=null;_cachedStagings=[];_cachedParams=null;_lastParamsKey=null;_cachedBindGroups=[];_cachedBindGroupsPipeline=null;_cachedPrepPlanes=null;_cachedPrepBindGroup=null;_resourcesBusy=!1;_usesSampler=!1;_sampler=null;_chainSig=null;_chainTextures=[];_chainPrepPlanes=[];_chainPrepBindGroups=[];_chainParams=null;_chainBindGroups=[];_chainBandBindGroups=[];_chainDst=null;_chainStagings=[];_chainBusy=!1;constructor({device:e,adapter:t,ownsDevice:n=!1,disableF16:r=!1}){this.device=e,this.adapter=t,this.ownsDevice=n,this.disableF16=r,this._buildPipeline()}_buildPipeline(){let e=this.device,t=this._useF16,n=t?this.wgslSourceFastF16():this.wgslSource();this._usesSampler=Ol.test(n);let r=e.createShaderModule({label:`${this.label}-encoder${t?`-f16`:``}`,code:n});this._pipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-pipeline${t?`-f16`:``}`,layout:`auto`,compute:{module:r,entryPoint:`encode`}});let i=this.wgslPrepSource();if(i){let t=e.createShaderModule({label:`${this.label}-prep`,code:i});this._prepPipelineReady=e.createComputePipelineAsync({label:`${this.label}-prep-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._prepPipelineReady.catch(()=>{})}let a=t?this.wgslSourceOpaqueF16():null;if(a){this._opaqueUsesSampler=Ol.test(a);let t=e.createShaderModule({label:`${this.label}-encoder-opaque-f16`,code:a});this._opaquePipelineReady=e.createComputePipelineAsync({label:`${this.label}-encoder-opaque-pipeline-f16`,layout:`auto`,compute:{module:t,entryPoint:`encode`}}),this._opaquePipelineReady.catch(()=>{})}this._pipelineReady.catch(()=>{})}async _pipelineFor(e){return e&&this._opaquePipelineReady?{pipeline:await this._opaquePipelineReady,usesSampler:this._opaqueUsesSampler,isOpaque:!0}:{pipeline:await this._pipelineReady,usesSampler:this._usesSampler,isOpaque:!1}}async ready(){await this._pipelineReady,this._prepPipelineReady&&await this._prepPipelineReady,this._opaquePipelineReady&&await this._opaquePipelineReady}destroy(){if(this._cachedSrcTex?.destroy(),this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=null,this._cachedPrepBindGroup=null,this._cachedDst?.destroy();for(let e of this._cachedStagings)e.destroy();this._cachedParams?.destroy(),this._cachedSrcTex=null,this._cachedSrcSource=null,this._cachedDst=null,this._cachedStagings=[],this._cachedParams=null,this._cachedBindGroups=[];for(let e of this._chainTextures)e.destroy();this._chainTextures=[];for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainPrepPlanes=[],this._chainPrepBindGroups=[],this._chainParams?.destroy(),this._chainDst?.destroy();for(let e of this._chainStagings)e.destroy();this._chainParams=null,this._chainDst=null,this._chainStagings=[],this._chainBindGroups=[],this._chainBandBindGroups=[],this._chainSig=null,this.ownsDevice&&this.device.destroy()}get workgroupSize(){return[8,8,1]}get supportsSrgb(){return!0}get srcTextureFormat(){return`rgba8unorm`}wgslSourceFastF16(){return null}wgslSourceOpaqueF16(){return null}get _useF16(){return!this.disableF16&&this.wgslSourceFastF16()!==null&&this.device.features.has(`shader-f16`)}wgslPrepSource(){return null}prepPlanes(e,t){return[]}prepDispatch(e,t){return[e,t]}_createPrepPlanes(e,t){return this.prepPlanes(e,t).map((e,t)=>this.device.createTexture({label:`${this.label}-prep-${t}`,size:[e.width,e.height,1],format:e.format,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}))}_createPrepBindGroup(e,t,n,r,i=0){return this.device.createBindGroup({label:`${this.label}-prep-bg`,layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:t},{binding:1,resource:n[0].createView()},{binding:2,resource:{buffer:r,offset:i,size:Dl}},{binding:3,resource:n[1].createView()}]})}get supportsSampling(){let e=this.constructor.requiredFeature;return!e||this.device.features.has(e)}async encodeToBytes(e,{flipY:t=!1,withGpuTime:n=!1,opaque:r=!1}={}){let i=this.device,a=e.width,o=e.height;if(!a||!o)throw Error(`${this.label}Encoder: source has no dimensions`);let s=a+3&-4,c=o+3&-4,l=s>>2,u=c>>2,d=l*u*this.bytesPerBlock,{pipeline:f,usesSampler:p}=await this._pipelineFor(r),m=this._prepPipelineReady?await this._prepPipelineReady:null,h=!this._resourcesBusy;h&&(this._resourcesBusy=!0);let g,_,v,y=[],b=[],x=null;try{let r=!0;h&&this._cachedSrcTex&&this._cachedSrcW===s&&this._cachedSrcH===c?(g=this._cachedSrcTex,r=!1):(g=i.createTexture({label:`${this.label}-src`,size:[s,c,1],format:this.srcTextureFormat,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),h&&(this._cachedSrcTex?.destroy(),this._cachedSrcTex=g,this._cachedSrcW=s,this._cachedSrcH=c));let S=null,C=!1;if(m){if(h&&!r&&this._cachedPrepPlanes)S=this._cachedPrepPlanes;else if(S=this._createPrepPlanes(s,c),C=!0,h){if(this._cachedPrepPlanes)for(let e of this._cachedPrepPlanes)e.destroy();this._cachedPrepPlanes=S,this._cachedPrepBindGroup=null}else x=S}!r&&e instanceof ImageBitmap&&this._cachedSrcSource===e&&this._cachedSrcFlipY===t||Tl(i,g,e,a,o,t),h&&(this._cachedSrcSource=e instanceof ImageBitmap?e:null,this._cachedSrcFlipY=t);let w=!0;h&&this._cachedDst&&this._cachedDst.size>=d?(_=this._cachedDst,w=!1):(_=i.createBuffer({label:`${this.label}-dst`,size:d,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),h&&(this._cachedDst?.destroy(),this._cachedDst=_));let[T,E]=this.workgroupSize,D=Ml(u,d,E),O=l*this.bytesPerBlock;for(let e=0;e<D.length;e++){let t=D[e].rows*O,n=h?this._cachedStagings[e]:void 0;(!n||n.size<t)&&(n=i.createBuffer({label:`${this.label}-staging-${e}`,size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),h?(this._cachedStagings[e]?.destroy(),this._cachedStagings[e]=n):b.push(n)),y.push(n)}let k=new Uint32Array(Al*kl/4);D.forEach((e,t)=>{k.set([l,u,a,o,e.y0],t*kl/4)});let A=`${l},${u},${a},${o},${D.length}`;h?(this._cachedParams||(this._cachedParams=i.createBuffer({label:`${this.label}-params`,size:Al*kl,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._lastParamsKey=null),v=this._cachedParams,this._lastParamsKey!==A&&(i.queue.writeBuffer(v,0,k),this._lastParamsKey=A)):(v=i.createBuffer({label:`${this.label}-params`,size:Al*kl,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i.queue.writeBuffer(v,0,k)),h&&(r||w||C||this._cachedBindGroupsPipeline!==f)&&(this._cachedBindGroups=[],this._cachedBindGroupsPipeline=f);let ee=[];for(let e=0;e<D.length;e++){let t=h?this._cachedBindGroups[e]:void 0;if(!t){let n=[{binding:0,resource:S?S[0].createView():g.createView()},{binding:1,resource:{buffer:_}},{binding:2,resource:{buffer:v,offset:e*kl,size:Dl}}];S?n.push({binding:3,resource:S[1].createView()}):p&&(this._sampler??=i.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),n.push({binding:3,resource:this._sampler})),t=i.createBindGroup({label:`${this.label}-bg-${e}`,layout:f.getBindGroupLayout(0),entries:n}),h&&(this._cachedBindGroups[e]=t)}ee.push(t)}let te=h&&!C&&!r?this._cachedPrepBindGroup:null;m&&S&&!te&&(te=this._createPrepBindGroup(m,g.createView(),S,v),h&&(this._cachedPrepBindGroup=te));let ne=n?this._createTiming():null,re=performance.now(),ie=[];for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e],r=e===0,a=e===D.length-1,o=i.createCommandEncoder({label:`${this.label}-encode-${e}`});if(r&&m&&te){let e=o.beginComputePass(ne?{timestampWrites:{querySet:ne.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(m),e.setBindGroup(0,te);let[t,n]=this.prepDispatch(l,u);e.dispatchWorkgroups(Math.ceil(t/T),Math.ceil(n/E),1),e.end()}let s=ne&&(r||a)?{querySet:ne.querySet,...r&&!m?{beginningOfPassWriteIndex:0}:{},...a?{endOfPassWriteIndex:1}:{}}:void 0,c=o.beginComputePass(s?{timestampWrites:s}:void 0);c.setPipeline(f),c.setBindGroup(0,ee[e]),c.dispatchWorkgroups(Math.ceil(l/T),Math.ceil(n/E),1),c.end(),o.copyBufferToBuffer(_,t*O,y[e],0,n*O),ne&&a&&(o.resolveQuerySet(ne.querySet,0,2,ne.resolve,0),o.copyBufferToBuffer(ne.resolve,0,ne.staging,0,16)),i.queue.submit([o.finish()]),ie.push(y[e].mapAsync(GPUMapMode.READ,0,n*O))}let ae=Nl(d);for(let e=0;e<D.length;e++){let{y0:t,rows:n}=D[e];await ie[e],ae.set(new Uint8Array(y[e].getMappedRange(0,n*O)),t*O),y[e].unmap()}return{width:a,height:o,paddedWidth:s,paddedHeight:c,data:ae,encodeMs:performance.now()-re,gpuMs:ne?await this._readTimingMs(ne):void 0}}finally{if(h)this._resourcesBusy=!1;else{g?.destroy(),_?.destroy();for(let e of b)e.destroy();if(v?.destroy(),x)for(let e of x)e.destroy()}}}async encodeMipChainToBytes(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device;if(e.length===0)throw Error(`${this.label}Encoder: encodeMipChainToBytes needs at least one level`);let{pipeline:i,usesSampler:a,isOpaque:o}=await this._pipelineFor(n),s=this._prepPipelineReady?await this._prepPipelineReady:null,c=performance.now();e.forEach((e,t)=>{if(!e.width||!e.height)throw Error(`${this.label}Encoder: mip level ${t} has no dimensions`);if(e.data.length<e.width*e.height*4)throw Error(`${this.label}Encoder: mip level ${t} has ${e.data.length} bytes, expected ${e.width*e.height*4}`)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(e),f=l.map(e=>`${e.width}x${e.height}`).join()+(o?`|opaque`:``),p=!this._chainBusy;p&&(this._chainBusy=!0);let m,h,g,_,v,y,b,x=[],S=!1;try{let n=!0;if(p&&this._chainDst&&this._chainDst.size>=u?(b=this._chainDst,n=!1):(b=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),p&&(this._chainDst?.destroy(),this._chainDst=b)),p&&!n&&this._chainSig===f&&this._chainParams)m=this._chainTextures,_=this._chainParams,v=this._chainBindGroups,y=this._chainBandBindGroups,h=this._chainPrepPlanes,g=this._chainPrepBindGroups;else{let e=l.map((e,t)=>r.createTexture({label:`${this.label}-chain-src-${t}`,size:[e.paddedWidth,e.paddedHeight,1],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING}));m=e,_=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let t=b,n=_,o=s?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):[];h=o,g=s?l.map((t,r)=>this._createPrepBindGroup(s,e[r].createView(),o[r],n,r*El)):[];let c=(c,u)=>{let d=l[c],f=[{binding:0,resource:s?o[c][0].createView():e[c].createView()},{binding:1,resource:{buffer:t,offset:d.dstOffset,size:d.byteLen}},{binding:2,resource:{buffer:n,offset:u*El,size:Dl}}];return s?f.push({binding:3,resource:o[c][1].createView()}):a&&f.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${c}`,layout:i.getBindGroupLayout(0),entries:f})};if(v=l.map((e,t)=>c(t,t)),y=d.map((e,t)=>c(0,l.length+t)),p){for(let e of this._chainTextures)e.destroy();for(let e of this._chainPrepPlanes)for(let t of e)t.destroy();this._chainParams?.destroy(),this._chainTextures=m,this._chainPrepPlanes=o,this._chainPrepBindGroups=g,this._chainParams=_,this._chainBindGroups=v,this._chainBandBindGroups=y,this._chainSig=f}else S=!0}for(let t=0;t<e.length;t++){let n=e[t];r.queue.writeTexture({texture:m[t]},n.data,{bytesPerRow:n.width*4},[n.width,n.height,1])}return await this._submitChainAndRead(i,l,u,d,v,y,b,p,x,t,c,s&&g?{pipeline:s,bindGroups:g}:null)}finally{p?this._chainBusy=!1:b?.destroy();for(let e of x)e.destroy();if(S){if(m)for(let e of m)e.destroy();if(h)for(let e of h)for(let t of e)t.destroy();_?.destroy()}}}async encodeMipChainFromTexture(e,{withGpuTime:t=!1,opaque:n=!1}={}){let r=this.device,{pipeline:i,usesSampler:a}=await this._pipelineFor(n),o=this._prepPipelineReady?await this._prepPipelineReady:null,s=performance.now(),c=[];for(let t=0;t<e.mipLevelCount;t++)c.push({width:Math.max(1,e.width>>t),height:Math.max(1,e.height>>t)});let{geoms:l,byteSpan:u,bands:d}=this._chainGeometry(c),f=!this._chainBusy;f&&(this._chainBusy=!0);let p,m=[],h,g=null;try{f&&this._chainDst&&this._chainDst.size>=u?p=this._chainDst:(p=r.createBuffer({label:`${this.label}-chain-dst`,size:u,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),f&&(this._chainDst?.destroy(),this._chainDst=p,this._chainSig=null)),h=this._createChainParams(l,d),a&&(this._sampler??=r.createSampler({label:`${this.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}));let n=p,c=h;g=o?l.map(e=>this._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let _=g,v=o&&_?l.map((t,n)=>this._createPrepBindGroup(o,e.createView({baseMipLevel:n,mipLevelCount:1}),_[n],c,n*El)):null,y=(t,o)=>{let s=l[t],u=[{binding:0,resource:_?_[t][0].createView():e.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:{buffer:n,offset:s.dstOffset,size:s.byteLen}},{binding:2,resource:{buffer:c,offset:o*El,size:Dl}}];return _?u.push({binding:3,resource:_[t][1].createView()}):a&&u.push({binding:3,resource:this._sampler}),r.createBindGroup({label:`${this.label}-chain-bg-${t}`,layout:i.getBindGroupLayout(0),entries:u})},b=l.map((e,t)=>y(t,t)),x=d.map((e,t)=>y(0,l.length+t));return await this._submitChainAndRead(i,l,u,d,b,x,p,f,m,t,s,o&&v?{pipeline:o,bindGroups:v}:null)}finally{f?this._chainBusy=!1:p?.destroy();for(let e of m)e.destroy();if(h?.destroy(),g)for(let e of g)for(let t of e)t.destroy()}}_chainGeometry(e){let t=0,n=e.map(({width:e,height:n})=>{let r=e+3&-4,i=n+3&-4,a=r>>2,o=i>>2,s=a*o*this.bytesPerBlock,c=t;return t=Math.ceil((t+s)/El)*El,{width:e,height:n,paddedWidth:r,paddedHeight:i,blocksX:a,blocksY:o,byteLen:s,dstOffset:c}}),r=n[n.length-1],i=n[0];return{geoms:n,byteSpan:r.dstOffset+r.byteLen,bands:Ml(i.blocksY,i.byteLen,this.workgroupSize[1])}}_createChainParams(e,t){let n=e.length+t.length,r=this.device.createBuffer({label:`${this.label}-chain-params`,size:n*El,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i=new Uint32Array(n*El/4);e.forEach((e,t)=>i.set([e.blocksX,e.blocksY,e.width,e.height,0],t*El/4));let a=e[0];return t.forEach((t,n)=>i.set([a.blocksX,a.blocksY,a.width,a.height,t.y0],(e.length+n)*El/4)),this.device.queue.writeBuffer(r,0,i),r}async _submitChainAndRead(e,t,n,r,i,a,o,s,c,l,u,d=null){let f=this.device,p=l?this._createTiming():null,[m,h]=this.workgroupSize,g=t[0],_=g.blocksX*this.bytesPerBlock,v=r.map((e,t)=>{let i=g.dstOffset+e.y0*_;return{start:i,len:(t===r.length-1?n:i+e.rows*_)-i}}),y=v.map(({len:e},t)=>{let n=s?this._chainStagings[t]:void 0;return(!n||n.size<e)&&(n=f.createBuffer({label:`${this.label}-chain-staging-${t}`,size:e,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),s?(this._chainStagings[t]?.destroy(),this._chainStagings[t]=n):c.push(n)),n}),b=[];for(let n=0;n<r.length;n++){let s=n===0,c=n===r.length-1,l=f.createCommandEncoder({label:`${this.label}-encode-chain-${n}`});if(s&&d){let e=l.beginComputePass(p?{timestampWrites:{querySet:p.querySet,beginningOfPassWriteIndex:0}}:void 0);e.setPipeline(d.pipeline);for(let n=0;n<t.length;n++){let r=t[n];e.setBindGroup(0,d.bindGroups[n]);let[i,a]=this.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/m),Math.ceil(a/h),1)}e.end()}let u=p&&(s||c)?{querySet:p.querySet,...s&&!d?{beginningOfPassWriteIndex:0}:{},...c?{endOfPassWriteIndex:1}:{}}:void 0,_=l.beginComputePass(u?{timestampWrites:u}:void 0);if(_.setPipeline(e),_.setBindGroup(0,a[n]),_.dispatchWorkgroups(Math.ceil(g.blocksX/m),Math.ceil(r[n].rows/h),1),c)for(let e=1;e<t.length;e++){let n=t[e];_.setBindGroup(0,i[e]),_.dispatchWorkgroups(Math.ceil(n.blocksX/m),Math.ceil(n.blocksY/h),1)}_.end(),l.copyBufferToBuffer(o,v[n].start,y[n],0,v[n].len),p&&c&&(l.resolveQuerySet(p.querySet,0,2,p.resolve,0),l.copyBufferToBuffer(p.resolve,0,p.staging,0,16)),f.queue.submit([l.finish()]),b.push(y[n].mapAsync(GPUMapMode.READ,0,v[n].len))}let x=t.map(e=>({width:e.width,height:e.height,paddedWidth:e.paddedWidth,paddedHeight:e.paddedHeight,data:Nl(e.byteLen)}));for(let e=0;e<r.length;e++){let{start:n,len:i}=v[e];await b[e];let a=y[e].getMappedRange(0,i);if(e<r.length-1)x[0].data.set(new Uint8Array(a),n-g.dstOffset);else{let e=g.dstOffset+g.byteLen-n;x[0].data.set(new Uint8Array(a,0,e),n-g.dstOffset);for(let e=1;e<t.length;e++){let r=t[e];x[e].data.set(new Uint8Array(a,r.dstOffset-n,r.byteLen))}}y[e].unmap()}return{levels:x,encodeMs:performance.now()-u,gpuMs:p?await this._readTimingMs(p):void 0}}_createTiming(){let e=this.device;return e.features.has(`timestamp-query`)?{querySet:e.createQuerySet({type:`timestamp`,count:2}),resolve:e.createBuffer({label:`${this.label}-ts-resolve`,size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),staging:e.createBuffer({label:`${this.label}-ts-staging`,size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}:null}async _readTimingMs(e){await e.staging.mapAsync(GPUMapMode.READ);let[t,n]=new BigUint64Array(e.staging.getMappedRange().slice(0));if(e.staging.unmap(),e.staging.destroy(),e.resolve.destroy(),e.querySet.destroy(),n!==void 0&&t!==void 0&&n>t)return Number(n-t)/1e6}},Fl=`// BC1 (DXT1) compute shader encoder.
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
`,Il=`// bc1 encoder — f16 variant (requires the shader-f16 feature).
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
`,Ll=class extends Pl{static requiredFeature=Sl.BC;static textureFormats=[$.BC1,$.BC1_SRGB];get label(){return`bc1`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return Fl}wgslSourceFastF16(){return Il}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc1-rgba-unorm-srgb`:`bc1-rgba-unorm`}},Rl=`// BC4 (RGTC1) compute shader encoder.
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
`,zl=`// bc4 "fast" encoder — f16 variant (requires the shader-f16 feature).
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
`,Bl=class extends Pl{static requiredFeature=Sl.BC;static textureFormats=[$.BC4];get label(){return`bc4`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return Rl}wgslSourceFastF16(){return zl}gpuTextureFormat(){return`bc4-r-unorm`}},Vl=`// BC5 (RGTC2) compute shader encoder.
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
`,Hl=`// bc5 "fast" encoder — f16 variant (requires the shader-f16 feature).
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
`,Ul=class extends Pl{static requiredFeature=Sl.BC;static textureFormats=[$.BC5];get label(){return`bc5`}get bytesPerBlock(){return 16}get supportsSrgb(){return!1}get srcTextureFormat(){return`rg8unorm`}wgslSource(){return Vl}wgslSourceFastF16(){return Hl}gpuTextureFormat(){return`bc5-rg-unorm`}},Wl=`// BC7 (BPTC) compute shader encoder — modes 6 and 4.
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
`,Gl=`// bc7 encoder — f16 variant (requires the shader-f16 feature). The host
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
`,Kl=class extends Pl{static requiredFeature=Sl.BC;static textureFormats=[$.BC7,$.BC7_SRGB];get label(){return`bc7`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return Wl}wgslSourceFastF16(){return Gl}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`bc7-rgba-unorm-srgb`:`bc7-rgba-unorm`}},ql=`// ASTC 4×4 LDR compute shader encoder.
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
`,Jl=`// astc4x4 encoder — f16 variant (requires the shader-f16 feature). Same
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
`,Yl=`// astc4x4 encoder for OPAQUE sources — f16 (requires the shader-f16 feature).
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
`,Xl=class extends Pl{static requiredFeature=Sl.ASTC;static textureFormats=[$.ASTC_4x4,$.ASTC_4x4_SRGB];get label(){return`astc4x4`}get bytesPerBlock(){return 16}get supportsSrgb(){return!0}wgslSource(){return ql}wgslSourceFastF16(){return Jl}wgslSourceOpaqueF16(){return Yl}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`astc-4x4-unorm-srgb`:`astc-4x4-unorm`}},Zl=`// ETC2 RGB8 compute shader encoder.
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
`,Ql=`// ETC2 RGB8 compute shader encoder.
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
`,$l=class extends Pl{static requiredFeature=Sl.ETC2;static textureFormats=[$.ETC2_RGB8,$.ETC2_RGB8_SRGB];get label(){return`etc2`}get bytesPerBlock(){return 8}get supportsSrgb(){return!0}wgslSource(){return Zl}wgslSourceFastF16(){return Ql}gpuTextureFormat({colorSpace:e}){return e===`srgb`?`etc2-rgb8unorm-srgb`:`etc2-rgb8unorm`}},eu=`// EAC R11 (unsigned) compute shader encoder — f32 module.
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
`,tu=`// EAC R11 (unsigned) compute shader encoder — EXACT-VALUE f16 module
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
`,nu=class extends Pl{static requiredFeature=Sl.ETC2;static textureFormats=[$.EAC_R11];get label(){return`eac-r11`}get bytesPerBlock(){return 8}get supportsSrgb(){return!1}get srcTextureFormat(){return`r8unorm`}wgslSource(){return eu}wgslSourceFastF16(){return tu}gpuTextureFormat(){return`eac-r11unorm`}};function ru(e,t,n={}){let{colorSpace:r=`srgb`,preferredFormat:i,quality:a=`high`}=n,o=r===`srgb`&&t!==`singleChannel`,s=wl(e),c={format:o?$.BC1_SRGB:$.BC1,encoderClass:Ll,astcNormalRemap:!1},l={format:o?$.ETC2_RGB8_SRGB:$.ETC2_RGB8,encoderClass:$l,astcNormalRemap:!1};if(i===`bc1`){if(t!==`color`)console.warn(`[gputex] preferredFormat 'bc1' ignored for hint '${t}' \u2014 BC1 is for opaque colour: it has no real alpha channel and is unsuitable for normal maps and single-channel data.`);else if(s.bc)return c}if(a===`low`&&t===`color`){if(s.bc)return c;if(s.etc2)return l}if(t===`singleChannel`){if(s.bc)return{format:$.BC4,encoderClass:Bl,astcNormalRemap:!1};if(s.etc2)return{format:$.EAC_R11,encoderClass:nu,astcNormalRemap:!1}}return s.bc?t===`normal`?{format:$.BC5,encoderClass:Ul,astcNormalRemap:!1}:{format:o?$.BC7_SRGB:$.BC7,encoderClass:Kl,astcNormalRemap:!1}:s.astc?{format:o?$.ASTC_4x4_SRGB:$.ASTC_4x4,encoderClass:Xl,astcNormalRemap:t===`normal`}:s.etc2&&t===`color`?l:{format:null,encoderClass:null,astcNormalRemap:!1}}function iu(e,t){return 32-Math.clz32(Math.max(e,t))}var au=`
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
`,ou=new WeakMap;function su(e){let t=ou.get(e);return t||(t=e.createComputePipelineAsync({label:`gputex-mipgen-pipeline`,layout:`auto`,compute:{module:e.createShaderModule({label:`gputex-mipgen`,code:au}),entryPoint:`downsample`}}),ou.set(e,t),t.catch(()=>ou.delete(e))),t}async function cu(e,t,{flipY:n=!1}={}){let r=t.width,i=t.height;if(!r||!i)throw Error(`generateGpuMipChain: source has no dimensions`);let a=iu(r,i),o=e.createTexture({label:`gputex-mip-chain`,size:[r,i,1],format:`rgba8unorm`,mipLevelCount:a,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING});e.queue.copyExternalImageToTexture({source:t,flipY:n},{texture:o},[r,i,1]);let s=await su(e),c=e.createCommandEncoder({label:`gputex-mipgen`}),l=c.beginComputePass();l.setPipeline(s);for(let t=0;t+1<a;t++){let n=e.createBindGroup({label:`gputex-mipgen-bg-${t}`,layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:o.createView({baseMipLevel:t,mipLevelCount:1})},{binding:1,resource:o.createView({baseMipLevel:t+1,mipLevelCount:1})}]});l.setBindGroup(0,n);let a=Math.max(1,r>>t+1),c=Math.max(1,i>>t+1);l.dispatchWorkgroups(Math.ceil(a/8),Math.ceil(c/8),1)}return l.end(),e.queue.submit([c.finish()]),o}$.BC1,$.BC1_SRGB,$.BC4,$.BC5,$.BC7,$.BC7_SRGB,$.ASTC_4x4,$.ASTC_4x4_SRGB,$.ETC2_RGB8,$.ETC2_RGB8_SRGB,$.EAC_R11,$.BC1_SRGB,$.BC7_SRGB,$.ASTC_4x4_SRGB,$.ETC2_RGB8_SRGB;var lu=[`map`,`emissiveMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`alphaMap`],uu=256,du=20,fu=`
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
`,pu={COPY_SRC:4,COPY_DST:8,UNIFORM:64,STORAGE:128},mu={COPY_DST:2,TEXTURE_BINDING:4,RENDER_ATTACHMENT:16},hu=null,gu=new Map,_u=null,vu=null,yu=null;function bu(e){return e.backend.device??null}function xu(e,t){let n=gu.get(t);return n||(n=new t({device:e,ownsDevice:!1}),gu.set(t,n)),n}function Su(e){if(!_u){let t=e.createShaderModule({label:`gputex-repack256`,code:fu});_u=e.createComputePipelineAsync({label:`gputex-repack256-pipeline`,layout:`auto`,compute:{module:t,entryPoint:`main`}})}return _u}function Cu(e){let t=bu(e);if(!t)return Promise.resolve();hu=t;let n=[Su(t)];for(let{hint:e,colorSpace:r}of[{hint:`color`,colorSpace:`srgb`},{hint:`colorWithAlpha`,colorSpace:`srgb`},{hint:`singleChannel`,colorSpace:`linear`}]){let i=ru(t,e,{colorSpace:r,quality:`high`});i.encoderClass&&n.push(xu(t,i.encoderClass).ready())}return Promise.allSettled(n).then(()=>void 0)}async function wu(){let e=hu;hu=null,_u=null;try{e?.queue&&await e.queue.onSubmittedWorkDone()}catch{}for(let e of gu.values())e.destroy();gu.clear(),vu?.destroy(),vu=null,yu?.destroy(),yu=null}function Tu(e,t){t.wrapS=e.wrapS,t.wrapT=e.wrapT,t.anisotropy=e.anisotropy,t.repeat.copy(e.repeat),t.offset.copy(e.offset),t.center.copy(e.center),t.rotation=e.rotation,t.matrixAutoUpdate=e.matrixAutoUpdate,t.name=e.name}function Eu(e,t,n,r){return t&&t.size>=n?t:(t?.destroy(),e.createBuffer({label:r,size:n,usage:pu.STORAGE|pu.COPY_SRC}))}async function Du(e,t,n,r,i,a,o){let s=n.width,c=n.height,l;a?l=await cu(e,n,{flipY:i}):(l=e.createTexture({label:`gputex-src-0`,size:[s,c,1],format:`rgba8unorm`,mipLevelCount:1,usage:mu.COPY_DST|mu.RENDER_ATTACHMENT|mu.TEXTURE_BINDING}),e.queue.copyExternalImageToTexture({source:n,flipY:i},{texture:l},[s,c,1]));let u=null,d=null,f=null;try{let{pipeline:n,usesSampler:i}=await t._pipelineFor(o),a=t._prepPipelineReady?await t._prepPipelineReady:null,p=[];for(let e=0;e<l.mipLevelCount;e++)p.push({width:Math.max(1,s>>e),height:Math.max(1,c>>e)});let{geoms:m,byteSpan:h,bands:g}=t._chainGeometry(p);vu=Eu(e,vu,h,`gputex-gpu-dst`);let _=vu;u=t._createChainParams(m,g),i&&(t._sampler??=e.createSampler({label:`${t.label}-clamp-sampler`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`})),f=a?m.map(e=>t._createPrepPlanes(e.paddedWidth,e.paddedHeight)):null;let v=a&&f?m.map((e,n)=>t._createPrepBindGroup(a,l.createView({baseMipLevel:n,mipLevelCount:1}),f[n],u,n*uu)):null,y=(r,a)=>{let o=m[r],s=[{binding:0,resource:f?f[r][0].createView():l.createView({baseMipLevel:r,mipLevelCount:1})},{binding:1,resource:{buffer:_,offset:o.dstOffset,size:o.byteLen}},{binding:2,resource:{buffer:u,offset:a*uu,size:du}}];return f?s.push({binding:3,resource:f[r][1].createView()}):i&&s.push({binding:3,resource:t._sampler}),e.createBindGroup({label:`${t.label}-gpu-bg-${r}`,layout:n.getBindGroupLayout(0),entries:s})},b=m.map((e,t)=>y(t,t)),x=g.map((e,t)=>y(0,m.length+t)),S=0,C=m.map((e,n)=>{let r=e.blocksX*t.bytesPerBlock,i=!!(r&255),a=i?r+255&-256:r,o=i?S:e.dstOffset;return i&&(S+=a*e.blocksY),{level:n,width:e.paddedWidth,height:e.paddedHeight,blocksY:e.blocksY,rowBytes:r,alignedRowBytes:a,srcOffset:e.dstOffset,alignedOffset:o,needsRepack:i}}),w=C.filter(e=>e.needsRepack),T=null,E=[];if(w.length>0){T=await Su(e),yu=Eu(e,yu,S,`gputex-gpu-aligned`),d=e.createBuffer({label:`gputex-repack-params`,size:w.length*uu,usage:pu.UNIFORM|pu.COPY_DST});let t=new Uint32Array(w.length*uu/4);w.forEach((e,n)=>{t.set([e.srcOffset>>3,e.alignedOffset>>3,e.rowBytes>>3,e.alignedRowBytes>>3,e.blocksY],n*uu/4)}),e.queue.writeBuffer(d,0,t);let n=T.getBindGroupLayout(0);E=w.map((t,r)=>e.createBindGroup({label:`gputex-repack-bg-${r}`,layout:n,entries:[{binding:0,resource:{buffer:_}},{binding:1,resource:{buffer:yu}},{binding:2,resource:{buffer:d,offset:r*uu,size:du}}]}))}let D=e.createTexture({label:`gputex-${r}-${s}x${c}`,size:[s,c,1],mipLevelCount:m.length,format:r,usage:mu.TEXTURE_BINDING|mu.COPY_DST}),[O,k]=t.workgroupSize,A=m[0];for(let r=0;r<g.length;r++){let i=r===0,o=r===g.length-1,s=e.createCommandEncoder({label:`gputex-gpu-chain-${r}`});if(i&&a&&v){let e=s.beginComputePass();e.setPipeline(a);for(let n=0;n<m.length;n++){let r=m[n];e.setBindGroup(0,v[n]);let[i,a]=t.prepDispatch(r.blocksX,r.blocksY);e.dispatchWorkgroups(Math.ceil(i/O),Math.ceil(a/k),1)}e.end()}let c=s.beginComputePass();if(c.setPipeline(n),c.setBindGroup(0,x[r]),c.dispatchWorkgroups(Math.ceil(A.blocksX/O),Math.ceil(g[r].rows/k),1),o)for(let e=1;e<m.length;e++){let t=m[e];c.setBindGroup(0,b[e]),c.dispatchWorkgroups(Math.ceil(t.blocksX/O),Math.ceil(t.blocksY/k),1)}if(c.end(),o){if(T&&w.length>0){let e=s.beginComputePass();e.setPipeline(T);for(let t=0;t<w.length;t++){let n=w[t];e.setBindGroup(0,E[t]),e.dispatchWorkgroups(Math.ceil((n.rowBytes>>3)/8),Math.ceil(n.blocksY/8),1)}e.end()}for(let e of C)s.copyBufferToTexture({buffer:e.needsRepack?yu:_,offset:e.alignedOffset,bytesPerRow:e.alignedRowBytes,rowsPerImage:e.blocksY},{texture:D,mipLevel:e.level},[e.width,e.height,1])}e.queue.submit([s.finish()])}return{gpuTexture:D,bytes:m.reduce((e,t)=>e+t.byteLen,0)}}finally{if(l.destroy(),u?.destroy(),d?.destroy(),f)for(let e of f)for(let t of e)t.destroy()}}async function Ou(e,t=[]){let n=hu;if(!n)return;let r=new Map,i=e=>{let t=r.get(e);return t||(t={texture:e,refs:[],appliers:[],needsAlpha:!1},r.set(e,t)),t};for(let t of e)t.traverse(e=>{if(!(e instanceof z))return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e instanceof ot)for(let t of lu){let n=e[t];if(!(n instanceof Qt))continue;let r=i(n);r.refs.push({material:e,slot:t}),(t===`alphaMap`||t===`map`&&(e.transparent||e.alphaTest>0||e.alphaToCoverage||e.aoMap===n))&&(r.needsAlpha=!0)}});for(let e of t){let t=i(e.texture);t.explicitHint=e.hint,t.explicitColorSpace=e.colorSpace,t.appliers.push(e.apply)}let a=0;for(let e of r.values()){let t=e.texture,r=t.image;if(!r||typeof r.width!=`number`||typeof r.height!=`number`)continue;let{width:i,height:o}=r;if(i<16||o<16||i%4!=0||o%4!=0)continue;let s=e.explicitHint??(e.needsAlpha?`colorWithAlpha`:`color`),c=e.explicitColorSpace??(t.colorSpace===`srgb`?`srgb`:`linear`),l=ru(n,s,{colorSpace:c,quality:`high`});if(!l.format||!l.encoderClass)continue;let u=xu(n,l.encoderClass);if(!u.supportsSampling)continue;let d=c===`srgb`&&u.supportsSrgb,f=u.gpuTextureFormat({colorSpace:d?`srgb`:`linear`}),p=t.generateMipmaps!==!1,m,h;try{({gpuTexture:m,bytes:h}=await Du(n,u,r,f,t.flipY,p,s===`color`))}catch(e){console.warn(`[compress] GPU-direct compression failed, keeping RGBA8:`,e);continue}let g=new yt(m);g.image={width:i,height:o},g.colorSpace=c===`srgb`&&u.supportsSrgb?ut:en,g.minFilter=p?cn:Rt,g.magFilter=Rt,g.generateMipmaps=!1,g.flipY=!1,Tu(t,g),g.userData.gputexFormat=l.format,g.userData.compressedBytes=h;let _=g.dispose.bind(g);g.dispose=()=>{m.destroy(),_()};for(let{material:t,slot:n}of e.refs)t[n]=g;for(let t of e.appliers)t(g);t.dispose(),r.width=0,r.height=0,a+=i*o,a>=1048576&&(a=0,await Kn())}}function ku(e,t,n=[]){let r=e.backend,i=new Set(n),a=new Set;for(let e of t)e.traverse(e=>{if(!(e instanceof z))return;e.geometry&&a.add(e.geometry);let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){if(!e)continue;for(let t of Object.values(e))t&&t.isTexture&&i.add(t);let t=e.opts;if(t)for(let e of Object.values(t))e&&e.isTexture&&i.add(e)}});for(let e of a){!e.boundingSphere&&e.attributes.position&&e.computeBoundingSphere();for(let t of[...Object.values(e.attributes),e.index]){if(!t||!(`array`in t)||!t.array||t.array.byteLength===0||t.usage===35048)continue;let e=r.getBufferAttribute(t);r.get(e)?.buffer&&(t.array=new t.array.constructor(0))}}for(let e of i)if(r.get(e)?.texture){if(e instanceof Gt&&Array.isArray(e.mipmaps))for(let t of e.mipmaps)t.data&&t.data.byteLength>0&&(t.data=new Uint8Array);else if(e instanceof Et||e instanceof zt){let t=e.image?.data;if(t&&t.byteLength>0){let n=t.constructor;e.image.data=new n(0)}}}}var Au=72,ju=172,Mu=26,Nu=200;function Pu(e,t){let n=document.getElementById(`stationFps`),r=0,i=0;document.addEventListener(`visibilitychange`,()=>{r=i=0,T=0});let a=document.getElementById(`perf`),o=document.getElementById(`perfFps`),s=document.getElementById(`perfMode`),c=document.getElementById(`perfFrame`),l=document.getElementById(`perfGpu`),u=document.getElementById(`perfCpu`),d=document.getElementById(`perfDraws`),f=document.getElementById(`perfHeapRow`),p=document.getElementById(`perfHeap`),m=document.getElementById(`perfRes`),h=document.getElementById(`perfRef60`),g=document.getElementById(`perfFill`),_=document.getElementById(`perfLine`),v=e.backend,y=!!v.trackTimestamp,b=performance.memory;b||(f.hidden=!0,p.hidden=!0);let x=t,S=!1,C=!0,w=0,T=0,E=0,D=0,O=0,k=0,A=null,ee=!1,te=0,ne=0,re=new Float32Array(Au),ie=0,ae=0;function oe(){document.body.classList.toggle(`perf`,x),a.setAttribute(`aria-hidden`,String(!x)),y&&(v.trackTimestamp=x),x||(D=0,O=0,k=0,T=0)}oe();function se(e){return e>=1e6?(e/1e6).toFixed(2)+`M`:e>=1e3?Math.round(e/1e3)+`K`:String(e)}function j(e,t){let n=(Mu-Math.min(24,16.67/e*23)).toFixed(1);if(h.setAttribute(`y1`,n),h.setAttribute(`y2`,n),ae<2)return;let r=ju/71,i=Au-ae,a=[];for(let t=0;t<ae;t++){let n=(ie-ae+t+Au)%Au,o=re[n],s=((i+t)*r).toFixed(1),c=(Mu-Math.max(1,Math.min(24.5,o/e*23))).toFixed(1);a.push(`${s},${c}`)}let o=a.join(` `),s=(i*r).toFixed(1),c=ju.toFixed(1);_.setAttribute(`points`,o),g.setAttribute(`points`,`${s},${Mu} ${o} ${c},${Mu}`);let l=t>25?`#f57c5e`:t>17.5?`#ffce91`:`#85dba0`,u=t>25?`#f57c5e28`:t>17.5?`#ffce9128`:`#85dba028`;_.setAttribute(`stroke`,l),g.setAttribute(`fill`,u)}function ce(t){let n=D>0?O/D:0,r=D>0?k/D:0,i=n>0?1e3/n:0;o.textContent=i>0?`${Math.round(i)} FPS`:`-- FPS`;let a=S?$n.value?` · SSR`:` · Planar`:``;s.textContent=e.domElement.dataset.renderer===`webgl2`?`WebGL 2`:`WebGPU · TRAA${a}`,c.textContent=n>0?`${n.toFixed(1)} ms`:`—`,l.textContent=A===null?`—`:`${A.toFixed(2)} ms`,u.textContent=`${r.toFixed(2)} ms`,d.textContent=`${te} / ${se(ne)}`,b&&(p.textContent=`${(b.usedJSHeapSize/1048576).toFixed(0)} MiB`);let f=e.domElement.width,h=e.domElement.height;m.textContent=`${f}×${h}`;let g=33.4;for(let e=0;e<ae;e++){let t=re[(ie-ae+e+Au)%Au];t>g&&(g=t)}j(Math.min(66.7,g*1.15),n),D=0,O=0,k=0,E=t}return{setVisible(e){x=e,oe()},toggle(){return x=!x,oe(),x},setFuture(e){S=e},begin(t){if(x){if(T>0){let e=t-T;e>0&&(O+=e,D++,re[ie]=e,ie=(ie+1)%Au,ae<Au&&ae++)}T=t,w=performance.now(),C=e.info.autoReset,e.info.autoReset=!1,e.info.reset()}},end(t){if(r?i++:r=t,t-r>=700){let e=i*1e3/(t-r);n.textContent=(e<10?e.toFixed(1):Math.round(e))+` FPS`,r=t,i=0}x&&(k+=performance.now()-w,te=e.info.render.drawCalls,ne=e.info.render.triangles,e.info.autoReset=C,y&&!ee&&(ee=!0,e.resolveTimestampsAsync(`render`).then(e=>{typeof e==`number`&&Number.isFinite(e)&&e>=0&&(A=A===null?e:A*.8+e*.2)}).catch(()=>{}).finally(()=>{ee=!1})),t-E>=Nu&&ce(t))}}}function Fu(){let e=Ue(x(.46).sub(fe.z),0,1),t=x(ae),n=Lc.mul(x(7.4).add(h(t.mul(.732)).mul(3.7))).add(t.mul(1.798)),r=x(.014).add(e.mul(e).mul(.158)).mul(Ve(n.sub(e.mul(4.6))));return fe.add(A(r,0,0))}function Iu(){let e=[],t=[],n=[];for(let[r,i]of[[.5,.014],[.44,.071],[.28,.093],[.052,.088],[-.16,.053],[-.314,.022]])for(let a=0;a<10;a++){let o=a*Math.PI*.2,s=.76-.37*Math.sin(o),c=e.length/3,l=a===9?c-9:c+1;e.push(i*Math.cos(o),1.13*i*Math.sin(o),r),n.push(s,s,s),c>=10&&t.push(c,c-10,l,l,c-10,l-10)}function r(r){let i=e.length/3;for(let t of r)e.push(...t),n.push(.51,.54,.58);t.push(i,i+1,i+2,i,i+2,i+3)}for(let e of[-1,1])r([[0,0,-.29],[.09*e,.025*e,-.54],[.035*e,0,-.48],[0,0,-.444]]),r([[.07*e,0,.245],[.169*e,-.024,.059],[.134*e,-.031,.04],[.05*e,0,.106]]);r([[0,.058,.17],[0,.157,.021],[0,.077,-.119],[0,.041,-.161]]);let i=new sn;return i.setIndex(t),i.setAttribute(`position`,new pt(e,3)),i.setAttribute(`color`,new pt(n,3)),i.computeVertexNormals(),i}function Lu(e){let t=q(903761),n=[[5.95,4.9,3.15,17],[6.16,-6.65,3.34,13],[-5.9,3.18,3.23,22],[-6.08,15,5,15],[6.19,23,4.33,9],[5.96,-32,5.2,16],[-5.96,34,3.69,16]].flatMap(([e,n,r,i],a)=>Array.from({length:i},(i,o)=>({x:e,z:n,rate:(a%2?-1:1)*(.137+.017*a),phi:a*2+o*.037+t()*.56,rx:.47+t()*.775,rz:r*(.72+t()*.49),depth:.136+.316*t(),size:o===0?.398:.129+.16*t(),tint:o===0?0xee7226:t()<.18?5473402:1322542}))),r=new ot({side:2,vertexColors:!0,roughness:.35});r.userData={organic:!0,swim:!0};let i=new Mt(Iu(),r,n.length);i.userData.underwater=!0,i.instanceMatrix.setUsage(tt),i.receiveShadow=!0,i.frustumCulled=!1,n.forEach((e,t)=>i.setColorAt(t,new Vt(e.tint))),e.add(i);let a=new Zt;return e=>{n.forEach(({x:t,z:n,rx:r,rz:o,rate:s,phi:c,size:l,depth:u},d)=>{let f=s*e+c+.093*Math.sin(e*.81+c),p=Math.sign(s);a.position.set(t+r*Math.sin(f),Yn-u+.047*Math.cos(.92*e+d),n+o*Math.cos(f)),a.rotation.y=Math.atan2(p*r*Math.cos(f),-p*o*Math.sin(f))+.048*Math.sin(7*e+d),a.scale.setScalar(l),a.updateMatrix(),i.setMatrixAt(d,a.matrix)}),i.instanceMatrix.needsUpdate=!0}}function Ru(){let e=Ye().y.mul(Ye().y),t=fe.z.mul(2.1).add(Lc.mul(1.66)).add(fe.x.mul(.71));return fe.add(A(e.mul(.032).mul(Ve(t)),0,e.mul(.046).mul(Se(t.mul(.75)))))}async function zu(e){let t=q(401238),n=(e,n)=>e+t()*(n-e),{sin:r,cos:i,PI:a}=Math,o=[],s=[],c=[],l=[],u=[7442212,0xb7c951,7311905,0x99b630,4557620,0x98bc42].map(e=>new Vt(e));function d(e,d,f){let p=u[Math.floor(t()*u.length)],m=7+Math.floor(7*t()),h=r(d*1.72)+.52*i(e*2.1),g=n(.14,.58),_=n(.014,.046);for(let t=0;t<m;t++){let u=t*2.4+d,m=i(u),v=r(u),y=f*n(.65,1.17),b=_*n(.57,1.37),x=n(.006,.053),S=n(.22,.87),C=n(-2.74,2.74),w=n(.7,1.3),T=y>.27?6:4;for(let t=0;t<=T;t++){let n=t/T,f=x+S*y*n*(1-.48*n),_=u+C*n,E=e+m*f+.12*h*y*n*n,D=d+v*f-g*y*n*n,O=-1.391+y*n*(1-.68*S*n*n),k=b*(.4+.64*r(a*n))*(1-n**5),A=o.length/3;for(let e of[-1,1]){o.push(E-r(_)*k*e,O,D+i(_)*k*e);let t=w*(.18+1.21*n)*(.91+.16*e);s.push(p.r*t,p.g*t,p.b*t),c.push(e,n)}t&&l.push(A-2,A,A-1,A-1,A,A+1)}}}for(let e of[-1,1]){e===1&&await Kn();for(let r=0;r<196;r++){let r=n(-57,57);if(e<0&&r<-2.5)continue;let i=t()<.49?n(6.96,7.89):n(4.44,5.06),a=n(.22,.71);for(let t=0;t<8;t++)d(e*(i+n(-.15,.15)),r+n(-.42,.42),a*n(.56,1))}for(let r=-86;r<87;r++){if(e<0&&r<-4||t()<.49)continue;let i=5.99+n(-.35,.35),a=r*.625,o=n(.13,.38);for(let t=0;t<4;t++)d(e*(i+n(-.105,.105)),a+n(-.087,.087),o*n(.58,1))}}await Kn();let f=new sn;f.setAttribute(`position`,new pt(o,3)),f.setAttribute(`uv`,new pt(c,2)),f.setAttribute(`color`,new pt(s,3)),f.setIndex(l),f.computeVertexNormals();let p=new ot({side:2,roughness:.8,vertexColors:!0});p.userData={organic:!0,finish:`riverGrass`};let m=new z(f,p);m.receiveShadow=!0,e.add(m)}function Bu(e,t){switch(e){case`groundcover`:{let e=Ye(),n=h(e.mul(2)),r=P(.005,.026,R(n.x.sub(.5))).oneMinus(),i=me(.5,e.x).mul(me(e.y,.5)),a=P(.04,.93,n.y),o=P(.66,.93,t.r),s=M(x(1.28),x(.32),a),c=x(.98).sub(a.mul(.34)).sub(R(n.x.sub(.5)).mul(.35)).add(r.mul(.64)).add(o.mul(.34));return M(c,s,i)}case`crown`:{let e=P(-.005,.04,t.g.sub(t.r)).oneMinus();return x(1.04).sub(P(.04,.45,t.g).mul(.51)).add(e.mul(4))}case`riverGrass`:return M(x(1.48),x(.49),Ye().y);case`pond`:return Ye().x;case`windfall`:return x(.86);default:return null}}function Vu(e,t){let n=Ue(e,0,1),r=M(n,Ie(n),.54),i=A(.82,.73,1.95).mul(t);return{opticalDepth:i,transmission:r.mul(Ae(i.negate()))}}function Hu(e,t,n,r,i,a){let s=o(e,n).negate(),c=F(0,s.add(.24).div(1.24)),l=o(t,n).negate(),u=.52,d=x(1-u*u).mul(qe(F(.01,x(1.2704).sub(l.mul(2*u))),-1.5)),f=x(.42).mul(x(1).sub(R(s))),p=i.mul(Ae(a.mul(f).negate()));return r.mul(1/Math.PI).mul(p).mul(c).mul(x(.63).add(d.mul(.33)))}async function Uu(e=!1){let t=await fetch(`./`+(e?`afterlight.bin`:`daylight.bin`)),n=new Uint16Array(await t.arrayBuffer());if(!t.ok||n.length!==vn.x*vn.y*vn.z*24)throw Error(`間接光マップを読み込めません`);let r=new zt(n,vn.x*6,vn.y,vn.z);return r.format=kt,r.type=Dt,r.minFilter=r.magFilter=Rt,r.needsUpdate=!0,r}var Wu=class extends i{setup(e){let t=e.scene?.environment;if(!t)return null;let n=O.negate().reflect(be),r=M(n,be,f(et)).normalize().transformDirection(he),i=Ge(t,r,et).mul(d);return e.context.radiance.addAssign(i),null}},Gu=x(0),Ku=(e,t)=>ne(e,t);function qu(e,t,n,r){let i=P(6.4,8,R(t.x)).add(P(51,56,R(t.z))).add(P(3.9,5,t.y)).add(P(.3,1.8,t.y.negate())).toVar(),a=n.y.mul(.5).add(.5),o=M(A(.125,.098,.082),A(.48,.57,.73),a),s=o.toVar(),c=r?M(A(.125,.098,.082),A(.48,.57,.73),a.oneMinus()):null,l=r?c.toVar():null;return Ze(i.lessThan(1),()=>{let a=A(yn.x,yn.y,yn.z),u=A(vn.x,vn.y,vn.z),d=n.mul(n),f=Be(n.x.greaterThanEqual(0),x(0),x(1)),p=Be(n.y.greaterThanEqual(0),x(2),x(3)),m=Be(n.z.greaterThanEqual(0),x(4),x(5)),h=t.add(n.mul(.185)).sub(a).div(bn),g=Ue(h,A(0),u.sub(1)).add(.5).div(u),_=t=>ve(e,A(t.add(g.x).div(6),g.y,g.z)).level(Gu).rgb,v=_(f).mul(d.x).add(_(p).mul(d.y)).add(_(m).mul(d.z));if(s.assign(M(v,o,i)),r){let r=t.sub(n.mul(.185)).sub(a).div(bn),o=Ue(r,A(0),u.sub(1)).add(.5).div(u),s=t=>ve(e,A(t.add(o.x).div(6),o.y,o.z)).level(Gu).rgb,h=s(x(1).sub(f)).mul(d.x).add(s(x(5).sub(p)).mul(d.y)).add(s(x(9).sub(m)).mul(d.z));l.assign(M(h,c,i))}}),{front:s.mul(Math.PI),back:r?l.mul(Math.PI):null}}var Ju=j(([e])=>{let t=V.field.x,n=A(1).toVar();return Ze(t.greaterThanEqual(0),()=>{let r=Ue(e.z.sub(V.field.w).mul(.021),-.53,.61),i=P(.52,.596,t.sub(r)).mul(P(Hn+.28,Hn+.38,t.add(r.mul(.78))).oneMinus()),a=V.field.z,o=Le(w(e.z.mul(.25)),3),s=me(1.5,o),c=me(3.14,e.y).mul(me(e.y,3.25)),l=M(A(1),A(.061,.118,.18),i);n.assign(l.mul(M(A(1),M(A(.045),A(1.1,2.77,3.21),s.mul(a)),i.mul(c))))}),n}),Yu=class extends t{opts;sampledMap;leafOpt=null;constructor(e,t=null){super(),this.opts=e,this.sampledMap=t}start(e){let{finish:t,sourceMap:n,reflection:r}=this.opts;if(r)this.leafOpt=null;else{let e=Bu(t,this.sampledMap??(n?N(n,Ye()):null));this.leafOpt=e?Vu(Je.rgb,e):null}super.start(e)}direct(e,t){super.direct(e,t);let{reflectedLight:n,lightDirection:r,lightColor:i}=e;if(this.leafOpt&&n.directDiffuse.addAssign(Hu(be,O,r,i,this.leafOpt.transmission,this.leafOpt.opticalDepth)),!this.opts.moving&&!this.opts.weather){let e=A(this.opts.sunVec.x,this.opts.sunVec.y,this.opts.sunVec.z),t=A(-7.42,-.37,Sn.sub(240)).sub(l).div(e),r=A(-4.56,2.72,Sn).sub(l).div(e),i=Ee(t,r),a=F(t,r),o=F(0,F(i.x,F(i.y,i.z))),s=Ee(a.x,Ee(a.y,a.z)),c=P(0,.138,s.sub(o)).oneMinus();n.directDiffuse.mulAssign(c),n.directSpecular.mulAssign(c)}}indirectSpecular(e){let{field:t,weather:n}=this.opts,{front:r,back:i}=qu(t,l,Ne,!!this.leafOpt);e.context.iblIrradiance.assign(n?r.mul(1.28):r),super.indirectSpecular(e),this.leafOpt&&i&&e.context.reflectedLight.indirectDiffuse.addAssign(i.mul(this.leafOpt.transmission).mul(.46/Math.PI))}finish(e){if(super.finish(e),this.opts.weather)return;let{reflectedLight:t,outgoingLight:n}=e.context,r=V.field.x;Ze(r.greaterThanEqual(0),()=>{let e=l,i=Ue(e.z.sub(V.field.w).mul(.021),-.53,.61),a=P(.46,1,r.sub(i)).mul(P(Hn,Hn+.46,r.add(i.mul(.46))).oneMinus()),s=V.field.z,c=Ae(R(r.sub(Vn+.21).sub(i.mul(.75))).mul(-9)).add(Ae(R(r.sub(Hn).sub(i.mul(.39))).mul(-7)).mul(.84)),u=t.directDiffuse.add(t.directSpecular),d=t.indirectDiffuse.add(t.indirectSpecular),f=d.mul(A(.036,.119,.211)).mul(x(.53).add(s.mul(.62))).toVar(),p=Ve(r.mul(3.04).add(e.z.mul(.23)));f.addAssign(u.mul(A(.26,.088,.028).mul(s).mul(x(1).add(p.mul(.071))).add(A(.012,.035,.058))));let m=A(ge(e.x).mul(2.97),3.2,w(e.z.sub(4).div(12)).mul(12).add(10)).sub(e),h=A(m.x,m.y,ge(m.z).mul(F(0,R(m.z).sub(1.28)))),g=F(0,o(xe(h.add(1e-4)),Ne));f.addAssign(A(.057,.238,.385).mul(g).mul(Je.rgb).mul(s).div(x(1).add(o(h,h).mul(.15))));let _=M(d.add(u),f,a);n.assign(_.add(c.mul(u.mul(A(1.4,.96,.72)).add(Je.rgb.mul(A(.63,.45,.26))))))})}},Xu=class e extends r{source;opts;cacheKey;refl=null;reflClipped=null;sampledMap=null;pavingSlope=null;agedRelief=null;constructor(e,t){if(super(),this.source=e,this.opts=t,this.cacheKey=[t.moving,!!t.weather,t.organic,!!e.userData.sway,!!e.userData.swim,t.aged,t.finish,t.packedRoughness,t.packedAO,t.hasEmissive,!!e.userData.atlasEmissive,!!e.userData.paintEmissive,!!t.clipFloor,!!t.reflection].join(`-`),this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.normalMap=e.normalMap,this.normalScale.copy(e.normalScale),this.roughnessMap=t.packedRoughness?null:e.roughnessMap,this.aoMap=t.packedAO?null:e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.userData.atlasEmissive?null:e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.transparent=e.transparent,this.opacity=e.opacity,this.depthWrite=e.depthWrite,this.depthTest=e.depthTest,this.side=e.side,this.vertexColors=e.vertexColors,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.userData={...e.userData},t.packedAO&&e.map&&(this.aoNode=M(x(1),Je.a,Ku(`aoMapIntensity`,`float`))),!t.weather&&t.hasEmissive&&!e.userData.atlasEmissive){let t=e.userData.paintEmissive?Je.rgb.mul(oe(`emissiveGain`,`float`)):ee;this.emissiveNode=t.mul(Ju(l))}if(t.weather){let n=e.userData.swim?Fu():t.finish===`riverGrass`?Ru():e.userData.sway?Vc():null;n&&(this.positionNode=n,this.castShadowPositionNode=n)}if([`groundcover`,`crown`,`riverGrass`,`pond`,`windfall`].includes(t.finish)){let e=A(t.sunVec.x,t.sunVec.y,t.sunVec.z);this.receivedShadowPositionNode=l.add(e.mul(.019)).sub(Ne.mul(.008))}}getReflection(t){return t?this.reflClipped??=new e(this.source,{...this.opts,clipFloor:!0,reflection:!0}):this.refl??=new e(this.source,{...this.opts,clipFloor:!1,reflection:!0})}customProgramCacheKey(){return super.customProgramCacheKey()+`|`+this.cacheKey}setupObserver(e){let t=super.setupObserver(e);return t.hasNode=!1,t}setupEnvironment(e){return this.opts.reflection&&(this.opts.finish===`groundcover`||this.opts.finish===`crown`)?null:e.scene?.environment?new Wu:null}setupLightingModel(){return new Yu(this.opts,this.sampledMap)}setupDiffuseColor(e){this.opts.clipFloor&&Ze(l.y.lessThan(Qn),()=>{_e()}),this.sampledMap=null;let t=this.colorNode;this.opts.sourceMap&&(this.opts.packedAO||this.opts.packedRoughness||this.opts.finish===`groundcover`||this.opts.finish===`crown`||this.userData.atlasEmissive)&&(this.sampledMap=Ku(`map`,`texture`).toVar(),this.colorNode=u(Ku(`color`,`color`).mul(this.sampledMap.rgb),this.sampledMap.a),!this.opts.weather&&this.userData.atlasEmissive&&(this.emissiveNode=this.sampledMap.rgb.mul(oe(`emissiveGain`,`float`)).mul(Ju(l)))),super.setupDiffuseColor(e),this.colorNode=t}setupVariants(e){let{finish:t,floor:n,aged:r,moving:i,weather:a,organic:s,abrasions:c,aggregate:u,packedRoughness:d}=this.opts,f=(t===`paint`?Ye().x:d&&this.sampledMap?Ku(`roughness`,`float`).mul(this.sampledMap.a):m).toVar(),p=(t===`paint`?Ye().y:T).toVar();if(this.pavingSlope=null,this.agedRelief=null,n){let e=l.xz,n=e.div(t===`edge`?I(.32,.45):I(.295,.59)),r=w(n),i=h(n).sub(.5),a=x(.5).sub(R(i)),s=Ee(E(n),I(.28)),d=h(h(o(r,I(.06711,.5306))).mul(52.982)),p=P(I(.003,.001).sub(s.mul(.5)),I(.009,.005).add(s.mul(.5)),a).oneMinus(),m=P(I(.002),I(.019,.012).add(s.mul(.45)),a).oneMinus().mul(P(I(.024),I(.097),s).oneMinus()),g=F(p.x,p.y),_=N(c,e.mul(.126)).r,v=N(u,e.mul(.525)).g,y=N(u,e.mul(.089)).g,b=P(0,.43,R(R(e.x).sub(3))).oneMinus(),S=x(.97).add(Ue(v.sub(.108).mul(1.12),-.13,.21)),C=Ue(_.mul(1.05).sub(.05),.28,1);Je.rgb.mulAssign(A(.96,.99,1).mul(x(.875).add(d.mul(.2))).mul(S).mul(C)),Je.rgb.mulAssign(M(.965,1.125,P(.06,.29,y))),Je.rgb.mulAssign(x(1).sub(b.mul(.22))),Je.rgb.mulAssign(x(1).sub(g.mul(.71))),f.assign(Ue(f.sub(.105).add(d.mul(.072)).add(g.mul(.35)).add(R(v.sub(.09)).mul(.34)).add(_.oneMinus().mul(.36)),.32,.94)),this.pavingSlope=A(ge(i.x).mul(m.x),0,ge(i.y).mul(m.y)).toVar()}else if(r){let e=R(we),t=i?l.z.sub(Sn):l.z,n=Be(e.x.greaterThan(.7),I(t,l.y),I(l.x,l.y)),r=Be(e.y.greaterThan(.62),I(l.x,t),n).toVar(),a=N(u,r.mul(.78)).g,o=N(u,r.mul(I(.21,.094))).g,s=N(c,r.mul(.4)).r,d=P(.018,.51,R(l.y)).oneMinus(),m=Ue(x(.86).add(Ee(.31,a).mul(.84)).add(o.sub(.11).mul(.66)),.54,1.23),h=P(.21,.52,a.mul(1.2).add(o.mul(.3)));Je.rgb.mulAssign(m.mul(x(.74).add(s.mul(.26)))),Je.rgb.mulAssign(x(1).sub(d.mul(x(.14).add(o.mul(.46))))),Je.rgb.assign(M(Je.rgb,A(.106,.056,.027),h.mul(.4).mul(x(1).sub(p.mul(.6))))),f.assign(Ue(f.add(h.mul(.25)).add(s.oneMinus().mul(.22)),.08,.98))}if(t===`pond`&&a){let e=N(a.erosion,l.xz.mul(4.47)).rb,t=P(.64,.88,e.x.add(e.y.mul(.09)));Je.rgb.mulAssign(A(x(.69).add(e.x.mul(.48)).add(e.y.mul(.12))).add(A(.37,-.45,-.26).mul(t))),f.assign(x(.37).add(e.x.mul(.26)))}a&&!s&&(this.agedRelief=zc(l,Je.rgb,f,p,a,u,n,t===`enamel`).toVar()),this.roughnessNode=f,this.metalnessNode=p,super.setupVariants(e)}setupNormal(){let e=super.setupNormal();if(this.pavingSlope){let t=Ce(Re);e=xe(e.add(t.mul(this.pavingSlope).mul(.184)))}return this.agedRelief&&!this.opts.reflection&&(e=Bc(e,this.agedRelief)),e}};function Zu(e,t,n=!1,r){let i=Br(),a=Fr(`asphalt_02`),o=r?gn:mn,s=new Map;e.traverse(e=>{if(!(e instanceof z)||!(e.material instanceof ot))return;let c=e.material,l=s.get(c);if(!l){let e=c.userData.finish||``,u=e===`floor`||e===`edge`,d=!!c.userData.organic||!!c.alphaTest&&c.side===2,f=!!(c.emissiveIntensity&&c.emissive.getHex()),p=!r&&!c.map&&!c.transparent&&!f,m=!!c.map&&c.roughnessMap===c.map,h=!!c.map&&c.aoMap===c.map;l=new Xu(c,{field:t,abrasions:i,aggregate:a,sunVec:o,moving:n,weather:r,finish:e,organic:d,aged:p,floor:u,packedRoughness:m,packedAO:h,baseRoughness:c.roughness,baseAOIntensity:c.aoMapIntensity,sourceMap:c.map,hasEmissive:f}),s.set(c,l)}e.material=l})}function Qu(e){let t=[],n=[],r=(e,t,n,r,i)=>new Jt(new B(e,i,t),new B(n,i,r));for(let e=-177;e<177;e+=3){let n=e>=54||e<-54?0:4.25;t.push(r(-8.35,e,-n,e+3,Yn),r(n,e,8.35,e+3,Yn))}t.push(r(-.96,-19.5,.96,-12,Yn));let{width:i,height:a,data:o}=e.image;if(!o)throw Error(`水たまりのマスクを読み込めません`);for(let e=0;e<a;e+=48)for(let t=0;t<i;t+=i/2){let s=i,c=-1;for(let n=e;n<Math.min(a,e+48);n++)for(let e=t;e<t+i/2;e++)o[n*i+e]<123||(e<s&&(s=e),e>c&&(c=e));s<=c&&n.push(r((s-1)/i*8.5-4.25,(e-1)/a*108-54,(c+2)/i*8.5-4.25,(e+49)/a*108-54,Xn))}let s=new rt,c=new qt,l=new B,u=Ut.smoothstep;return(e,r,i,a)=>{let o=i===Yn;e.updateMatrixWorld(),c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(c,on,e.reversedDepth);let d=c.elements,f=e.projectionMatrix.elements[0],p=e.projectionMatrix.elements[5],m=1/Math.hypot(1,1/f,1/p),h=1,g=-1,_=-1,v=1;for(let r of o?t:n){if(!s.intersectsBox(r))continue;let t=r.distanceToPoint(e.position),n=(o?1:.33)*.093*Math.SQRT1_2+.03312;if(!o)for(let e of pr)a-e.z>=1.68||(l.set(e.x,i,e.y),n+=.1872*Math.exp(-6*Math.max(0,r.distanceToPoint(l)-1.52)));let c=2*n*(1-.83*u(t,6,25)),y=c/Math.max(m-c,.001),b=y*Math.hypot(f,1),x=y*Math.hypot(p,1);for(let e=0;e<4;e++){let t=e&1?r.min.x:r.max.x,n=e&2?r.min.z:r.max.z,a=d[3]*t+d[7]*i+d[11]*n+d[15];if(a<=0){h=v=-1,g=_=1;break}let o=(d[0]*t+d[4]*i+d[8]*n+d[12])/a,s=(d[1]*t+d[5]*i+d[9]*n+d[13])/a;h=Math.min(h,o-b),g=Math.max(g,o+b),v=Math.min(v,s-x),_=Math.max(_,s+x)}if(h<=-1&&g>=1&&_>=1&&v<=-1)break}if(g<=h||_<=v)return!1;let y=Math.max(0,Math.floor((h+1)*r.width*.5)-2),b=Math.max(0,Math.floor((1-_)*r.height*.5)-2),x=Math.min(r.width,Math.ceil((g+1)*r.width*.5)+2),S=Math.min(r.height,Math.ceil((1-v)*r.height*.5)+2);return r.scissor.set(y,b,x-y,S-b),r.scissorTest=!0,!0}}function $u(e,t){let n,r,i=new vt,a=new ct(1,1,{format:kt,type:Dt}),o=a.clone();return{track:a,puddle:o,trackMirror:N(a.texture),puddleMirror:N(o.texture),draw(t,s,c,l){if($n.value)return;let u=n??=Qu(e);if(!r||r.scene!==s){let e=[],t=[];s.traverse(n=>{if(n.userData.underwater)t.push(n);else if(n instanceof z&&n.material instanceof Xu){let t=n.geometry.boundingBox,r=n.material.userData.organic?.07:0,i=n instanceof Mt||!t?-1/0:t.min.y-r,a=n.material.getReflection(!1),o=i<.008?n.material.getReflection(!0):null;e.push({mesh:n,base:n.material,refl:a,clipped:o,minY:i})}}),r={scene:s,items:e,underwater:t}}let d=[];for(let e of r.underwater)e.visible&&(e.visible=!1,d.push(e));i.copy(c,!1),i.coordinateSystem=c.coordinateSystem,i._reversedDepth=c._reversedDepth;let f=c.quaternion;i.quaternion.set(-f.x,f.y,-f.z,f.w);function p(e,n){if(i.position.y=2*e-c.position.y,u(i,n,e,l)){Qn.value=e;for(let t of r.items)t.mesh.material=t.clipped&&t.minY<e?t.clipped:t.refl;t.setRenderTarget(n),t.render(s,i)}}try{p(Yn,a),p(Xn,o)}finally{Qn.value=-1e3;for(let e of r.items)e.mesh.material=e.base;for(let e of d)e.visible=!0}}}}function ed(e){let{st:t,point:n,readLinearZ:r,contact:i,rtUV:a,cameraWorld:s,projScale:c,sunDir:l,shadowTex:d,worldToSun:f,time:p,erosion:m,bank:h,waves:g,steps:_,trackMirror:y,puddleMirror:b,stationProbe:S,dry:C}=e,w=x(0),{waterSlope:T,caustic:E}=Fc(g,_,p),D=A(Zn.x,Zn.y,Zn.z),O=Ce(s),ee=We(O),te=I(.5).div(c),ne=e=>e.xy.mul(te).div(F(e.z.negate(),.001)).add(.5),re=e=>e.xy.mul(te).div(e.z.negate()).add(.5),ie=e=>{let t=f.mul(u(e,1)).xyz;return d.sample(I(t.x,t.y.oneMinus())).compare(t.z)},ae=j(([e,t])=>{let n=A(0).toVar(),i=x(0).toVar();Ze(t.y.greaterThan(0),()=>{let o=A(ee.mul(t)),s=x(0).toVar(),c=Pe(!0).toVar();k(40,({i:t})=>{let l=x(t).add(1),u=x(.018).add(l.mul(x(.042).add(l.mul(x(.011).add(l.mul(62e-5)))))),d=e.add(o.mul(u));Ze(d.z.greaterThanEqual(-.05),()=>{Fe()});let f=re(d).toVar();Ze(f.x.lessThan(0).or(f.y.lessThan(0)).or(f.x.greaterThan(1)).or(f.y.greaterThan(1)),()=>{Fe()});let p=r(f).negate().sub(d.z).toVar();Ze(c.and(p.greaterThanEqual(0)),()=>{let t=s.toVar(),c=u.toVar();k(5,()=>{let n=t.add(c).mul(.5),i=e.add(o.mul(n)),a=re(i),s=r(a).negate().sub(i.z);Ze(s.greaterThanEqual(0),()=>{c.assign(n),f.assign(a),p.assign(s)}).Else(()=>{t.assign(n)})});let l=x(.04).sub(e.z.add(o.z.mul(c)).mul(.012));Ze(p.lessThan(l),()=>{let e=Ee(f,f.oneMinus()),t=P(.003,.054,Ee(e.x,e.y)).mul(P(l.mul(.24),l,p).oneMinus());n.assign(C.sample(a(f)).level(w).rgb),i.assign(t),Fe()})}),c.assign(p.lessThan(0)),s.assign(u)})});let o=n.toVar();return Ze(i.lessThan(1),()=>{let e=Ke(S,t,x(.95)).rgb;o.assign(M(e,n,i))}),o});return j(()=>{let e=n(t).toVar(),r=A(O.mul(e)).toVar(),c=s.mul(u(0,0,0,1)).xyz,d=c.add(r),f=d.y.lessThan(Yn),p=Be(f,x(Yn),x(Xn)),g=p.sub(c.y).div(Ee(r.y,-1e-4)),_=c.add(r.mul(g)),S=_.xz,k=R(S),te=fr(h,S),re=k.x.lessThan(.96).and(_.z.lessThan(-12)).and(_.z.greaterThan(-19.5)),oe=k.x.lessThan(8.35).and(k.y.lessThan(177)).and(k.x.greaterThan(4.25).or(k.y.greaterThan(54)).or(re)),se=d.y.lessThan(p).and(d.y.greaterThan(-.014)).and(k.x.lessThan(4.25)).and(k.y.lessThan(54)),j=Be(f,Be(oe,x(1),x(0)),Be(se,P(-.018,.026,te),x(0))).toVar(),ce=t.toVar(),ue=e.toVar(),de=A(0).toVar(),fe=x(0).toVar(),pe=A(0,1,0).toVar(),me=A(0,-1,0).toVar(),he=d.toVar();Ze(j.greaterThan(0),()=>{de.assign(xe(r)),fe.assign(le(c.sub(_)));let e=T(S,f).mul(P(6,25,fe).mul(.83).oneMinus());pe.assign(xe(A(e.x,1,e.y))),Ze(f,()=>{me.assign(v(de,pe,.751));let r=x(.69).div(F(me.y.negate(),.3)),i=M(t,ne(A(ee.mul(_.add(me.mul(r)).sub(c)))),.24).add(e.mul(.116)),a=n(i),o=c.add(A(O.mul(a))),s=Ee(i.x,i.y).greaterThan(.001).and(F(i.x,i.y).lessThan(.999));Ze(s.and(o.y.lessThan(p)).and(R(o.x).lessThanEqual(8.36)),()=>{ce.assign(i),ue.assign(a),he.assign(o)})})});let ge=i(C.sample(a(ce)).level(w).rgb,ce,ue).toVar(),_e=u(ge,F(1,e.z.negate())).toVar();return Ze(j.greaterThan(0),()=>{let t=ke(de,pe),n=A(0).toVar();Ze($n,()=>{n.assign(ae(e.mul(g),t))}).Else(()=>{let e=ne(A(ee.mul(t.mul(A(1,-1,1))))),r=a(I(e.x,e.y.oneMinus()));n.assign(Be(f,y.sample(r).level(w).rgb,b.sample(r).level(w).rgb))});let r=Ue(o(pe,de.negate()),0,1),i=x(.024).add(qe(r.oneMinus(),4.7).mul(.957)),s=ie(_.add(A(0,.019,0))),c=A(0).toVar();Ze(f,()=>{let e=Ue(p.sub(he.y),0,2),t=E(he.xz.add(l.xz.mul(e).mul(.72))),r=ie(he.add(A(0,.045,0))),a=Ee(2.6,t.mul(1.43)).mul(r).mul(P(0,.34,e)),o=ge.mul(x(.93).add(a)),u=Ae(D.negate().mul(e).div(F(me.y.negate(),.3))),d=N(m,S.mul(.123)).level(w).r,f=M(A(.009,.153,.205),A(.016,.47,.54),s).mul(M(A(.86,1.17,.83),A(.81,.82,1.17),d)),h=o.mul(u).add(f.mul(u.oneMinus()).mul(x(.74).add(a.mul(.49)))),g=Ee(.94,x(.047).add(i.mul(.86)));c.assign(M(h,n.mul(A(.88,.99,1.04)),g))}).Else(()=>{let e=M(ge.mul(A(.53,.59,.61)),n,Ee(.96,x(.25).add(i.mul(.95))));c.assign(M(ge,e,j))});let d=F(o(t,l),0);c.addAssign(A(1,.99,.91).mul(s).mul(j).mul(qe(d,1860).mul(17).add(qe(d,140).mul(.67)))),c.assign(M(c,A(.255,.529,.83),Ae(fe.mul(fe).mul(-45e-6)).oneMinus())),_e.assign(u(c,F(1,e.z.negate().mul(g))))}),_e})()}function td(e,t=!1,n=!1){let r=!n&&e;return new ct(1,1,{depthBuffer:t,samples:0,format:r?Ht:kt,type:r?nn:Dt})}var nd=[[0,.5-1/3],[.25,.5-2/3],[-.25,.5-1/9],[.5-1/8,.5-4/9],[.5-5/8,.5-7/9],[.5-3/8,.5-2/9],[.5-7/8,.5-5/9],[.5-1/16,.5-8/9]];function rd(e,t,n,r,i){let a=e.hasFeature(`rg11b10ufloat-renderable`),c=td(a,!0,!0);c.depthTexture=new st(1,1,ht);let l=[td(a),td(a)],d=new ct(1,1,{depthBuffer:!1,samples:0,format:un,type:ht,minFilter:lt,magFilter:lt}),f=new ct(1,1,{depthBuffer:!1,samples:0,format:dn,type:Dt,minFilter:lt,magFilter:lt}),p=new ct(1,1,{depthBuffer:!1,samples:0,format:kt,type:Dt,minFilter:lt,magFilter:lt}),m=Array.from({length:5},()=>td(a)),_=td(a,!1,!0),v=td(a,!1,!0),y=td(a,!1,!0),C=L(new $t),T=L(new $t(1,1)),E=L(new $t(0,0)),D=L(new $t(1,1)),O=L(new $t(0,0)),ee=L(new $t(1,1)),ne=L(new $t(0,0)),ie=L(new $t(1,1)),ae=L(t.projectionMatrixInverse),oe=L(new $t(0,0)),ue=L(1),de=L(t.matrixWorld),fe=L(mn.clone()),pe=N(n.sun.shadow.map.depthTexture),he=L(n.sun.shadow.matrix.clone()),ge=L(0),_e=L(1),ve=L(new $t),ye=N(c.texture),be=L(new B),we=L(new tn),De=L(new B),ke=new tn,Ne=new tn,Pe=new qt,Fe=L(1),Ie=new qt,Le=new B,Re=L(0),ze=L(0),He=L(1.08),We=L(Le),Ge=L(Ie),Ke=L(0),Je=new Bt(-1,0,0,0),Xe=L(Je.clone()),Qe=e=>I(e.x,e.y.oneMinus()),$e=()=>I(Ye().x,Ye().y.oneMinus()),et=()=>I(te.x,Oe.y.sub(te.y)),tt=e=>h(h(o(e,I(.06711056,.00583715))).mul(52.9829189)),nt=e=>{let t=Ue(w(I(e.x,e.y.oneMinus()).mul(T)),I(0),E);return je(d.texture,Te(t)).r},rt=j(([e])=>{let t=nt(e);return A(e.mul(2).sub(1).mul(ie).mul(t),t.negate())}),it=j(([e,t])=>{let n=x(1).toVar(),r=t.z.negate();return Ze(r.lessThanEqual(40),()=>{let i=w(I(e.x,e.y.oneMinus()).mul(T)),a=e.mul(2).sub(1).mul(ie),c=C.mul(2).mul(ie),l=e=>{let n=Ue(i.add(I(e.x,e.y.negate())),I(0),E),o=je(d.texture,Te(n)).r;return A(a.add(e.mul(c)).mul(o).sub(t.xy),r.sub(o))},u=l(I(1,0)),f=l(I(-1,0)).negate(),p=l(I(0,1)),m=l(I(0,-1)).negate(),h=Be(R(u.z).lessThan(R(f.z)),u,f),g=Be(R(p.z).lessThan(R(m.z)),p,m),_=xe(ce(h,g)),v=tt(et()).mul(6.283),y=I(Se(v),Ve(v)).toVar(),b=x(0).toVar(),S=Ee(128,x(.38).div(r.mul(C.y))).mul(1/324),D=Me(-.73737,.67549,-.67549,-.73737);k(18,({i:e})=>{let t=x(e).add(.5),n=s(y.mul(x(1.5).add(S.mul(t).mul(t)))),r=l(n),i=o(r,r),a=F(0,o(_,r).mul(se(F(i,1e-8))).sub(.075));b.addAssign(a.mul(F(0,x(1).sub(i.mul(3))))),y.assign(D.mul(y))}),n.assign(Ue(x(1).sub(b.mul(.128)),.34,1))}),n}),at=j(([e,t])=>{let n=I(e.x,e.y.oneMinus()).mul(D).sub(.5),r=w(n),i=Ue(n.sub(r),I(0),I(1)),a=x(1).div(F(t,.15)),o=x(0).toVar(),s=x(0).toVar(),c=(e,n,i)=>{let c=Te(Ue(r.add(I(e,n)),I(0),O)),l=je(f.texture,c),u=R(l.g.sub(t)).mul(a),d=i.div(x(.002).add(u.mul(u).mul(180)));o.addAssign(l.r.mul(d)),s.addAssign(d)},l=i.x,u=i.y,d=l.oneMinus(),p=u.oneMinus();return c(0,0,d.mul(p)),c(1,0,l.mul(p)),c(0,1,d.mul(u)),c(1,1,l.mul(u)),o.div(s)}),ot=j(([e,t,n])=>{let r=o(e,A(.33)),i=e.toVar(),a=n.z.negate();return Ze(r.lessThan(1).and(a.lessThanEqual(40)),()=>{let n=at(t,a);i.assign(e.mul(M(n,1,P(.35,1,r))))}),i});function ut(e){let t=new S;return t.depthTest=!1,t.depthWrite=!1,t.fog=!1,t.fragmentNode=e,new b(t)}let dt=x(0),ft=ut(j(()=>{let e=N(c.depthTexture,Ye()).r,t=ae.mul(u(0,0,e,1));return u(t.z.negate().div(t.w),0,0,1)})()),pt=ut(j(()=>{let e=$e(),t=rt(e),n=it(e,t);return u(n,t.z.negate(),0,1)})()),mt=ut(j(()=>{let e=rt($e()),t=le(e),n=Ee(39,t),r=e.div(F(t,1e-4)),i=A(we.mul(r)).mul(n.div(32)),a=be.add(i.mul(tt(et()))).toVar(),s=x(0).toVar();k(32,()=>{let e=pe.sample(a.xy).compare(a.z);s.addAssign(e),a.addAssign(i)});let c=x(1).div(x(.056).add(F(0,x(1).sub(o(r,De))))),l=s.div(32).mul(n).mul(x(52e-5).add(c.mul(4e-4)));return u(M(A(1,.557,.187),A(.94,.98,.89),ge).mul(l),e.z.negate())})()),gt=e=>ut(j(()=>{let t=Ye(),n=n=>{let r=ye.sample(t.add(n.mul(ve))).level(dt).rgb;return e?F(Ee(r,A(9)).sub(.69),A(0)):r},r=n(I(0)).mul(4).toVar();for(let[e,t]of[[1,-1],[1,1],[-1,-1],[-1,1]])r.addAssign(n(I(e*.95,t*.95)).mul(2).add(n(I(e*2.16,t*2.16))));return u(r.div(16),1)})()),_t=gt(!0),vt=gt(!1),yt=$u(i.bank,a),bt=N(c.texture),xt=ut(ed({st:$e(),point:rt,readLinearZ:nt,contact:ot,rtUV:Qe,cameraWorld:de,projScale:ie,sunDir:fe,shadowTex:pe,worldToSun:he,time:Re,erosion:i.erosion,bank:i.bank,waves:i.waves,steps:pr,trackMirror:yt.trackMirror,puddleMirror:yt.puddleMirror,stationProbe:r.scene.environment,dry:bt})),St=N(c.texture),Ct=N(_.texture),wt=N(c.texture),Tt=N(l[0].texture),Et=m.map(e=>N(e.texture)),Ot=e=>{let t=e.r.sub(e.b),n=e.b.add(t.mul(.5)),r=e.g.sub(n),i=n.add(r.mul(.5));return A(i,t,r)},At=e=>{let t=e.x.sub(e.z.mul(.5)),n=e.z.add(t),r=t.sub(e.y.mul(.5)),i=r.add(e.y);return F(A(i,n,r),A(0))},jt=e=>{let t=o(e,A(.2126,.7152,.0722));return e.div(x(1).add(F(t,0)))},Mt=e=>{let t=o(e,A(.2126,.7152,.0722));return e.div(F(x(1).sub(t),.001))},Nt=e=>{let t=e.mul(T),n=w(t.sub(.5)).add(.5),r=t.sub(n),i=r.mul(r),a=i.mul(r),o=i.sub(a.mul(.5)).sub(r.mul(.5)),s=a.mul(1.5).sub(i.mul(2.5)).add(1),c=a.mul(.5).sub(r.mul(.5)),l=x(1).sub(o).sub(s).sub(c),u=s.add(l),d=n.sub(1).mul(C),f=n.add(2).mul(C),p=n.add(l.div(u)).mul(C),m=Tt.sample(I(p.x,d.y)).level(dt).rgb.mul(u.x.mul(o.y)),h=Tt.sample(I(d.x,p.y)).level(dt).rgb.mul(o.x.mul(u.y)),g=Tt.sample(I(p.x,p.y)).level(dt).rgb.mul(u.x.mul(u.y)),_=Tt.sample(I(f.x,p.y)).level(dt).rgb.mul(c.x.mul(u.y)),v=Tt.sample(I(p.x,f.y)).level(dt).rgb.mul(u.x.mul(c.y)),y=u.x.mul(o.y).add(o.x.mul(u.y)).add(u.x.mul(u.y)).add(c.x.mul(u.y)).add(u.x.mul(c.y));return F(m.add(h).add(g).add(_).add(v).div(y),A(0))},Pt=ut(j(()=>{let e=$e(),t=Ue(w(I(e.x,e.y.oneMinus()).mul(T)),I(0),E),n=e=>wt.sample(I(e).add(.5).mul(C)).level(dt).rgb,r=n(t),i=r.toVar();return Ze(ue.lessThan(.5),()=>{let a=A(0).toVar(),o=A(0).toVar(),s=x(1e9).toVar(),c=I(0).toVar();for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++){let i=Ue(t.add(I(r,e)),I(0),E),l=je(d.texture,Te(i)).r;Ze(l.lessThan(s),()=>{s.assign(l),c.assign(I(r,-e))});let u=Ot(jt(n(i)));a.addAssign(u),o.addAssign(u.mul(u))}let l=a.div(9),f=qe(F(o.div(9).sub(l.mul(l)),A(0)),A(.5)),p=l.sub(f.mul(1.25)),m=l.add(f.mul(1.25)),h=e.add(c.mul(C)),g=h.mul(2).sub(1).sub(oe),_=A(g.mul(ie).mul(s),s.negate()),v=de.mul(u(_,1)).xyz.toVar(),y=ge.lessThan(.5).and(R(v.x.add(5.99)).lessThan(1.55)).and(v.z.lessThan(Sn)).and(v.z.greaterThan(Sn.sub(240))).and(v.y.greaterThan(-.9)).and(v.y.lessThan(3.99));Ze(y,()=>{v.z.subAssign(V.velocity.mul(Ke))});let b=Ge.mul(u(v,1)),S=b.xy.div(F(b.w,1e-4)).mul(.5).add(.5),w=oe.mul(.5),T=h.sub(w).sub(S),D=e.sub(T),O=D.x.greaterThan(0).and(D.y.greaterThan(0)).and(D.x.lessThan(1)).and(D.y.lessThan(1)).and(b.w.greaterThan(.01));Ze(O,()=>{let e=Nt(Qe(D)),t=Ue(Ot(jt(e)),p,m),n=Ot(jt(r)),a=le(T.div(C)),o=M(.08,.22,Ue(a.mul(.25),0,1)),s=M(t,n,o);i.assign(Mt(At(s)))})}),u(i,1)})()),Ft=j(([e,t])=>{let n=I(e.x,e.y.oneMinus()).mul(ee).sub(.5),r=w(n),i=Ue(n.sub(r),I(0),I(1)),a=x(1).div(F(t,.5)),o=A(0).toVar(),s=x(0).toVar(),c=(e,n,i)=>{let c=Te(Ue(r.add(I(e,n)),I(0),ne)),l=je(p.texture,c),u=R(l.a.sub(t)).mul(a),d=i.div(x(.004).add(u.mul(u).mul(120)));o.addAssign(l.rgb.mul(d)),s.addAssign(d)},l=i.x,u=i.y,d=l.oneMinus(),f=u.oneMinus();return c(0,0,d.mul(f)),c(1,0,l.mul(f)),c(0,1,d.mul(u)),c(1,1,l.mul(u)),o.div(s)}),It=j(([e,t,n])=>{let r=de.mul(u(t,1)).xyz.toVar(),i=ge.lessThan(.5).and(R(r.x.add(5.99)).lessThan(1.55)).and(r.z.lessThan(Sn)).and(r.z.greaterThan(Sn.sub(240))).and(r.y.greaterThan(-.9)).and(r.y.lessThan(3.99));Ze(i,()=>{r.z.subAssign(V.velocity.mul(Ke))});let a=Ge.mul(u(r,1)),o=e.sub(a.xy.div(a.w).mul(.5).add(.5)).mul(Ee(.72,x(.006).div(F(.001,Ke)))).toVar(),s=le(o.div(C)),c=n.toVar();return Ze(s.greaterThanEqual(1).and(a.w.greaterThanEqual(.01)),()=>{o.mulAssign(Ee(1,x(11).div(s)));let r=A(0).toVar(),i=x(0).toVar(),a=x(1).div(t.z.negate());k(7,({i:t})=>{let n=e.add(o.mul(x(t).sub(3).mul(.16667))),s=P(.01,.15,R(nt(n).mul(a).sub(1))).oneMinus();r.addAssign(St.sample(Qe(n)).level(dt).rgb.mul(s)),i.addAssign(s)}),c.assign(M(n,r.div(F(i,1)),P(1,3.5,s).mul(.76)))}),c}),Lt=j(([e])=>{let t=A(0).toVar();return Ze(We.z.greaterThanEqual(.01).and(F(R(We.x.sub(.5)),R(We.y.sub(.5))).lessThanEqual(.49)),()=>{let n=x(0).toVar();for(let e=0;e<5;e++){let t=I(Math.cos(e*1.257)*.004,Math.sin(e*1.257)*.004),r=nt(We.xy.add(t));n.addAssign(me(392,r).mul(.2))}let r=e.sub(We.xy).mul(I(C.y.div(C.x),1)),i=le(r),a=g(r.y,r.x),o=qe(R(Se(a.mul(5).add(.325))),68).mul(Ae(i.mul(-47))),s=e.sub(.5).add(We.xy.sub(.5).mul(.64)),c=le(s),l=P(.048,.072,c).mul(P(.072,.085,c).oneMinus()),u=A(1,.462,.104).mul(Ae(i.mul(-4.9)).mul(.128).add(Ae(i.mul(-24)).mul(.52))).add(A(1,.77,.47).mul(o).mul(3.4));t.assign(u.add(A(.002,.003,.001).mul(l)).mul(n))}),t}),Rt=j(([e])=>{let t=F(e.sub(.004),A(0)),n=o(t,A(.24,.68,.08)),r=M(t,A(n),P(1,4,n).mul(.09)),i=r.mul(r.mul(2.46).add(.04)).div(r.mul(r.mul(2.43).add(.76)).add(.147));return Ue(i,0,1)}),zt=ut(j(()=>{let e=$e().mul(2).sub(1),t=o(e,e),n=e.mul(x(.935).add(t.mul(.032))),r=n.mul(.5).add(.5).toVar(),i=n.mul(t).mul(x(37e-5).add(ze.mul(14e-5))).toVar(),a=Xe.y,s=x(0).toVar();Ze(Xe.x.greaterThan(0),()=>{let t=Xe.x.sub(Vn),n=Xe.x.sub(Hn),a=Be(t.greaterThan(6),n,t),o=Be(We.z.greaterThan(.04),Ue(We.xy,I(-.3),I(1.3)),I(.5)),c=r.sub(o),l=le(c.mul(I(C.y.div(C.x),1))).sub(a.mul(2.76)).mul(11);s.assign(P(-.16,.012,a).mul(Ae(F(0,a).mul(-6.8))));let u=Ae(R(l).negate()).mul(P(-.04,.06,a)).mul(P(.27,.82,a).oneMinus());r.addAssign(c.mul(u).mul(.024).add(e.mul(s).mul(.011)).sub(e.mul(Xe.z).mul(.008))),i.addAssign(c.mul(u).mul(.008).add(e.mul(s).mul(.003)))});let c=Qe(r),l=St.sample(c).level(dt),d=A(St.sample(Qe(r.add(i))).level(dt).r,l.g,St.sample(Qe(r.sub(i))).level(dt).b).toVar(),f=rt(r).toVar();Ze(Fe.greaterThan(.5),()=>{d.assign(It(r,f,d))}),Ze(ge.lessThan(.5),()=>{d.assign(ot(d,r,f))});let p=Et[0].sample(c).level(dt).rgb.mul(.25).add(Et[1].sample(c).level(dt).rgb.mul(.23)).add(Et[2].sample(c).level(dt).rgb.mul(.22)).add(Et[3].sample(c).level(dt).rgb.mul(.3)).add(Et[4].sample(c).level(dt).rgb.mul(.35)),m=Ft(r,f.z.negate()),g=x(0).toVar();Ze(a.greaterThan(0),()=>{let e=xe(A(Ce(de).mul(f))),t=xe(fe.add(A(.041,.061,.03).mul(Xe.z)));g.assign(a.mul(P(.099,.143,le(e.sub(t)).div(F(.001,Xe.z))).oneMinus()))});let _=x(.105).add(a.mul(.046)).sub(ge.mul(.042)),v=M(A(x(1).sub(ge.mul(.18))),A(.42,.17,.074).mul(Xe.z),a);d.addAssign(x(1).sub(g.mul(.94)).mul(p.mul(_).add(m.mul(v)))),d.addAssign(a.oneMinus().mul(Lt(r)).mul(M(A(1),A(.71,1.26,2.1),ge)).add(A(.19,.154,.102).mul(s))),d.mulAssign(x(1).sub(x(.204).sub(ge.mul(.095)).mul(t)));let y=Rt(d.mul(He)).toVar(),b=o(y,A(.23,.69,.08));y.assign(M(A(b),y,M(.868,1.086,ge))),y.mulAssign(M(A(1),M(A(.78,.996,1.17),A(1.014,1.005,.978),P(.03,.55,b)),ge)),y.addAssign(A(.0015,.006,.012).add(A(.006,.012,.013).mul(ge)).mul(P(0,.32,b).oneMinus()));let S=F(y,A(0)),w=Be(ge.greaterThan(.5),Ct.sample(c).level(dt).a,F(1,f.z.negate())),T=re(S),E=Be(_e.greaterThan(.5),T,S),D=tt(et().add(h(Re.mul(13)).mul(243))).sub(.5),O=E.add(D.mul(x(.025).sub(b.mul(.012)).sub(ge.mul(.009))));return u(O,w)})()),Vt=ut(wn($e(),Qe,v.texture,y.texture,i.erosion,V.age,Re)),Ht=0,Ut=0,Wt=-1;function z(n,i){let a=n===r,o=i===null,s=+!!a,u=!o||Wt!==s;fe.value.copy(a?gn:mn),pe.value=n.sun.shadow.map.depthTexture,he.value.copy(n.sun.shadow.matrix),Xe.value.copy(a?Je:V.field.value),ge.value=+!!a,He.value=a?1.15:1.08,_e.value=+(i===null);let h=t.projectionMatrix.elements;ie.value.set(t.projectionMatrixInverse.elements[0],t.projectionMatrixInverse.elements[5]),Le.copy(fe.value).transformDirection(t.matrixWorldInverse),De.value.copy(Le);let g=-Le.z;Le.applyMatrix4(t.projectionMatrix).multiplyScalar(.5).addScalar(.5),Le.z=g,be.value.setFromMatrixPosition(t.matrixWorld).applyMatrix4(he.value),be.value.y=1-be.value.y,ke.setFromMatrix4(he.value),Ne.setFromMatrix4(t.matrixWorld),we.value.multiplyMatrices(ke,Ne);let v=we.value.elements;v[1]=-v[1],v[4]=-v[4],v[7]=-v[7],Pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let y=!1;for(let e=0;e<16;e++)if(Pe.elements[e]!==Ie.elements[e]){y=!0;break}Fe.value=y||!a&&V.running&&V.velocity.value!==0?1:0;let b=0,x=0;if(o){let[e,t]=nd[Ut&7];b=e*2*C.value.x,x=t*2*C.value.y,h[8]=b,h[9]=x,Ut++}oe.value.set(b,x),e.setRenderTarget(c),e.render(n.scene,t),h[8]=0,h[9]=0,e.setRenderTarget(d),ft.render(e),e.setRenderTarget(f),pt.render(e),a&&(yt.draw(e,n.scene,t,Re.value),e.setRenderTarget(_),xt.render(e)),e.setRenderTarget(p),mt.render(e);let S=a?_:c,w=S;if(o){let t=l[Ht],n=l[1-Ht];wt.value=S.texture,Tt.value=t.texture,ue.value=+!!u,e.setRenderTarget(n),Pt.render(e),Ht=1-Ht,Wt=s,w=n}else Wt=-1;St.value=w.texture;let T=w;for(let t of m)ve.value.set(1/T.width,1/T.height),ye.value=T.texture,e.setRenderTarget(t),(T===w?_t:vt).render(e),T=t;e.setRenderTarget(i),zt.render(e)}return{resize(t,n){let r=Tc?1.35:1.6,i=Tc?125e4:35e5,a=Math.min(r,window.devicePixelRatio,Math.sqrt(i/(t*n))),o=Math.ceil(t*a),s=Math.ceil(n*a);e.setSize(o,s,!1),C.value.set(1/o,1/s),T.value.set(o,s),E.value.set(o-1,s-1);let u=Math.ceil(o/2),h=Math.ceil(s/2);D.value.set(u,h),O.value.set(u-1,h-1),f.setSize(u,h);for(let e of[c,d,v,y,_,...l])e.setSize(o,s);Wt=-1,yt.track.setSize(Math.ceil(o*.75),Math.ceil(s*.75)),yt.puddle.setSize(Math.ceil(o*.54),Math.ceil(s*.54));let g=Math.ceil(o/4),b=Math.ceil(s/4);ee.value.set(g,b),ne.value.set(g-1,b-1),p.setSize(g,b),m.forEach((e,t)=>e.setSize(Math.max(1,o>>t+1),Math.max(1,s>>t+1)))},async prepare(i){e.setRenderTarget(c);let a=qn(e,n.scene);await e.compileAsync(n.scene,t),await e.compileAsync(r.scene,t),e.setRenderTarget(null),await a,i(1),z(n,v),await Jn(e),i(2),z(r,y),await Jn(e),i(3),e.setRenderTarget(null),Vt.render(e),Ie.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),await Jn(e)},draw(i,a){Ke.value=i-Re.value,Re.value=i,ze.value=a;let o=V.age.value;o===0||o===1?z(o===0?n:r,null):(z(n,v),z(r,y),e.setRenderTarget(null),Vt.render(e)),Ie.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)}}}async function id(){let e=32e3,t=new OfflineAudioContext(2,Math.ceil(Un*e),e),n=q(117),r=t.createBuffer(1,e*4,e),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=n()*2-1;let a=t.createConvolver(),o=t.createBuffer(2,e*3,e);for(let t=0;t<2;t++){let r=o.getChannelData(t);for(let t=0;t<r.length;t++){let i=t/e;r[t]=(n()*2-1)*Math.exp(-i*2.3)*Math.min(1,i*18)}}a.buffer=o;let s=t.createGain();s.gain.value=.29,a.connect(s).connect(t.destination);function c(e,n,r,i,o,s){let c=t.createGain();c.gain.setValueAtTime(1e-5,n),c.gain.linearRampToValueAtTime(o,r),c.gain.exponentialRampToValueAtTime(1e-5,i);let l=t.createStereoPanner();l.pan.value=s,e.connect(c).connect(l),l.connect(t.destination),l.connect(a)}function l(e,n,r,i,a,o,s=0){let l=t.createOscillator();l.frequency.setValueAtTime(i,e),l.frequency.exponentialRampToValueAtTime(a,e+n+r*.19),c(l,e,e+n,e+n+r,o,s),l.start(e),l.stop(e+n+r)}function u(e,i,a,o,s,l,u,d=.68){let f=t.createBufferSource();f.buffer=r,f.loop=!0;let p=t.createBiquadFilter();p.type=`bandpass`,p.Q.value=d,p.frequency.setValueAtTime(o,e),p.frequency.exponentialRampToValueAtTime(s,e+i+a*.37),f.connect(p),c(p,e,e+i,e+i+a,l,u),f.start(e,n()*3),f.stop(e+i+a)}u(0,.59,.21,248,1380,.48,-.61),l(0,.44,.71,211,49,.17,-.35);for(let e=0;e<6;e++){let t=.32+e*.082;u(t,.002,.15,2300,520,.42,e*.32-.8,2),l(t,.004,.22,540,313,.085,e*.32-.8)}l(1.22,.012,.74,74,41,.25),u(1.65,.36,.089,150,2590,.204,.22);for(let[e,t,r]of[[Vn,1,1],[Hn,.79,.84]]){l(e,.012,3.25,118*t,34,1.14*r),l(e+.026,.021,2.65,188*t,61,.49*r),u(e,.007,2.42,520,44,2.14*r,.12),u(e+.024,.012,1.82,1710,136,.68*r,-.36),u(e,.003,.57,4630,928,.32,.28);for(let t=0;t<12;t++){let r=t*.069+n()*.085,i=n()*1.7-.85;u(e+r,.007,.67,1350+n()*3550,545,.24*Math.exp(-r*4),i,2)}}for(let e of[-1,1]){u(2.3,3.36,11,216,60,1.53,e*.72),u(6.55,4.91,1.54,540,96,.45,e*.8);for(let[t,r]of[36.71,73.416,110,146.83,220,277.18,329.63].entries()){let i=1+e*(.003+n()*.002);l(2.17+t*.23,2.56+t*.38,13,r*i*.982,r*i,.21/(1+t*.71),e*.6),l(6.7+t*.33,4.96-t*.33,.62,r*i,r*i*1.005,.134/(1+t*.56),e*.68)}}for(let[e,t]of[587.33,880,1108.73,659.25].entries()){let n=3.48+e*.92;l(n,.035,4.91,t,t*.998,.074,e*.44-.66),l(n+.16,.06,3.73,t*.5,t*.5,.063,.63-e*.42),l(n,.018,2.1,t*2.038,t*2.026,.019)}return u(10.37,1.54,.201,115,1450,.59,.29),l(10.78,1.07,.18,72,146,.32),t.startRendering()}var ad=class{ctx;master;street;canopy;passage;music;nextCall=0;cue;puddles;recentSplashes=[];playback;startedAt=0;noise;hum;train;direction;previousFront=Sn.value;muted=!1;start(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=this.ctx=new AudioContext;this.master=e.createGain(),this.master.gain.value=this.muted?0:.24,this.master.connect(e.destination),this.street=e.createGain(),this.street.gain.value=1-V.age.value,this.street.connect(this.master),this.canopy=e.createGain(),this.canopy.gain.value=V.age.value,this.canopy.connect(this.master),this.passage=e.createGain(),this.passage.gain.value=0,this.passage.connect(this.master),this.music=e.createGain(),this.music.connect(this.master),id().then(e=>this.cue=e),this.loadSteps(e).catch(e=>console.warn(`水たまりの足音を読み込めません`,e));let t=(this.noise=e.createBuffer(1,e.sampleRate*6,e.sampleRate)).getChannelData(0),n=q(39);for(let e=0;e<t.length;e++)t[e]=n()*2-1;this.wind(142,1.12,.065,33),this.wind(1442,.049,.127,275),this.wind(7450,.02,.225,417),this.wind(285,.46,.071,109,this.canopy),this.wind(1540,.12,.16,431,this.canopy),this.wind(6840,.036,.238,925,this.canopy),this.wind(74,2.4,.19,32,this.passage),this.wind(690,.37,.32,460,this.passage),this.wind(3500,.11,.28,1980,this.passage),this.train=e.createGain(),this.train.gain.value=0,this.direction=e.createStereoPanner(),this.train.connect(this.direction).connect(this.street),this.wind(85,1.36,.149,5,this.train),this.wind(320,.41,.21,15,this.train),this.wind(1260,.115,.115,38,this.train),this.wind(4450,.042,.081,145,this.train),this.hum=e.createGain(),this.hum.gain.value=0,this.hum.connect(this.street);for(let t of[99.89,201.5,298,417]){let n=e.createOscillator();n.frequency.value=t,n.connect(this.hum),n.start()}}wind(e,t,n,r,i=this.street){let a=this.ctx,o=a.createBufferSource();o.buffer=this.noise,o.loop=!0;let s=a.createGain();s.gain.value=t;let c=a.createBiquadFilter();c.type=`bandpass`,c.frequency.value=e,c.Q.value=i===this.train?.85:1.25;let l=a.createOscillator();l.frequency.value=n;let u=a.createGain();u.gain.value=r,l.connect(u).connect(c.frequency),l.start(),o.connect(c).connect(s).connect(i),o.start(0,n*19)}impact(e,t,n,r,i,a){let o=this.ctx,s=o.currentTime+n,c=o.createBufferSource();c.buffer=this.noise;let l=o.createBiquadFilter();l.type=`lowpass`,l.Q.value=a,l.frequency.value=t*(.96+Math.random()*.09);let u=o.createGain();u.gain.setValueAtTime(.001,s),u.gain.linearRampToValueAtTime(r,s+.005),u.gain.exponentialRampToValueAtTime(.001,s+i),c.connect(l).connect(u).connect(e),c.start(s,Math.random()*4,i+.01)}async loadSteps(e){let t=await fetch(`./puddles.wav`);if(!t.ok)throw Error(String(t.status));this.puddles=await e.decodeAudioData(await t.arrayBuffer())}waterStep(e,t,n,r){let i=this.ctx,a=[0,1,2,3,4,5,6,7,8],o=a.filter(e=>!this.recentSplashes.includes(e)),s=o[Math.floor(Math.random()*o.length)];this.recentSplashes.push(s),this.recentSplashes.length>4&&this.recentSplashes.shift();let c=e.duration/a.length,l=i.createBufferSource();l.buffer=e,l.playbackRate.value=.85+.049*t+.09*Math.random();let u=i.createStereoPanner();u.pan.value=.12*Math.sign(r);let d=i.createGain();d.gain.value=n*(t/1.69)**.61*(1.01+.12*Math.random()),l.connect(d).connect(u).connect(this.canopy),l.start(i.currentTime,s*c,c)}step(e,t,n,r){if(!this.master||this.muted)return;let i=Math.min(e,2.65),a=this.puddles?n:0;this.impact(this.master,168,0,(1.18-.41*a)*i,.21,3),this.puddles&&a>0&&this.waterStep(this.puddles,i,a,r);let o=i*(1-a);if(o&&(this.impact(this.master,980,.016,.195*o,.126,1),this.impact(this.master,t?3640:2450,.082,.086*o,.19,0),V.age.value>.05))for(let e=0;e<6;e++)this.impact(this.canopy,1860+Math.random()*4160,.018*e+Math.random()*.02,o*(.038+.063*Math.random()),.024+.08*Math.random(),1.5)}birdsong(e){let t=e.currentTime;this.nextCall=t+3.8+Math.random()*8;let n=Math.random()*1.75-.875,r=1750+Math.random()*990,i=.016+Math.random()*.025;(Math.random()<.42?[1,1.17,.91]:[.87,1.14,1.08,1.22,.97]).forEach((a,o)=>{let s=t+o*.164,c=r*a,l=e.createOscillator(),u=e.createGain(),d=e.createStereoPanner();d.pan.value=n,l.frequency.setValueAtTime(c*.83,s),l.frequency.exponentialRampToValueAtTime(c*1.07,s+.052),l.frequency.exponentialRampToValueAtTime(c*(o%2?.76:.97),s+.141),u.gain.setValueAtTime(0,s),u.gain.linearRampToValueAtTime(i*(1-.095*o),s+.032),u.gain.exponentialRampToValueAtTime(1e-4,s+.142),l.connect(u).connect(d).connect(this.canopy),l.start(s),l.stop(s+.15)})}joints(e){let t=this.previousFront,n=Sn.value;if(this.previousFront=n,!(this.muted||n<=t||n-t>2))for(let r=-75;r<=75;r+=25){let i=Math.abs(e-r),a=n-r;if(i>31||a<0||a>=240)continue;let o=r+20*Math.floor(a/20);for(let e of[2.34,4.32,15.68,17.66]){if(t>=o+e||n<o+e)continue;let r=(.84+Math.random()*.3)/(1+.021*i*i);this.impact(this.train,234,i/343,1.56*r,.222,6),this.impact(this.train,1940,i/343+.004,.186*r,.098,5),this.impact(this.train,790,i/343+.026,.112*r,.231,14)}}}sequence(e){let t=V.seconds,n=Math.abs(e.currentTime-this.startedAt-t);this.playback&&(t<0||n>.18)&&(this.playback.stop(),this.playback=void 0),this.cue&&!this.playback&&t>=0&&t<this.cue.duration&&(this.playback=e.createBufferSource(),this.playback.buffer=this.cue,this.playback.connect(this.music),this.startedAt=e.currentTime-t,this.playback.start(0,t));let r=V.age.value,i=r*r*(3-2*r);this.music.gain.setTargetAtTime(1-i,e.currentTime,.04),this.street.gain.setTargetAtTime((1-i)*(1-.991*V.field.value.y),e.currentTime,.033),this.canopy.gain.setTargetAtTime(i,e.currentTime,.08),this.passage.gain.setTargetAtTime(Math.sin(r*Math.PI)**2,e.currentTime,.04),i>.82&&e.currentTime>=this.nextCall&&!this.muted&&this.birdsong(e)}position(e,t,n){if(!this.hum||this.ctx?.state!==`running`)return;this.sequence(this.ctx);let r=Math.min((t-4)**2+(e-.48)**2,(t+28.3)**2+(e+.48)**2);this.hum.gain.setTargetAtTime(.0014+.023/(1+r),this.ctx.currentTime,.16);let i=Sn.value-t,a=Math.max(-i,i-240,0),o=-5.99-e,s=Math.min(0,i)+Math.max(0,i-240),c=(o*Math.cos(n)-s*Math.sin(n))/Math.hypot(o,s);this.direction.pan.setTargetAtTime(c*.72,this.ctx.currentTime,.052),this.joints(t);let l=12/(7+Math.hypot(o,a))*Math.min(1,V.velocity.value/6);this.train.gain.setTargetAtTime(l*Math.max(0,1-a/100),this.ctx.currentTime,.082)}toggle(){return this.muted=!this.muted,this.master?.gain.setTargetAtTime(this.muted?0:.24,this.ctx.currentTime,.04),this.muted}pause(){this.ctx?.suspend()}},{damp:od,clamp:sd}=Ut,cd={x:2.36,z:10.26,yaw:.046,pitch:-.036};function ld(e){let t=.248;e.x=Mn(e.x,e.y,Nn.ready),e.y=sd(e.y,-53.34,53.34);for(let{x:n,z:r,w:i,d:a}of jr){let o=e.x-sd(e.x,n-i,n+i),s=e.y-sd(e.y,r-a,r+a),c=o*o+s*s;if(c>=t*t||c===0)continue;let l=t/Math.sqrt(c)-1;e.x+=o*l,e.y+=s*l}}function ud(e,t,n){let r=new $t(cd.x,cd.z),i=new $t,a=new $t,o=new $t,s=new Set,c=new ad,l=e=>document.body.classList.toggle(`help`,e),u=cd.pitch,d=cd.yaw,f=1.564,p=0,m=d,h=u,g=0,_=0,v=0,y=!1,b=!1,x=null,S=0,C=0,w=null,T=0,E=0,D,O=0,k=!1,A=document.getElementById(`stick`),ee=document.getElementById(`stickKnob`),te=document.getElementById(`btnCrouch`),ne=document.getElementById(`btnMute`),re=document.getElementById(`btnRestart`);function ie(){w=null,T=0,E=0,A?.classList.remove(`active`),ee&&(ee.style.transform=``)}function ae(e,t){if(!A||!ee)return;let n=A.getBoundingClientRect(),r=n.width*.34,i=e-(n.left+n.width*.5),a=t-(n.top+n.height*.5),o=Math.hypot(i,a),s=Math.min(o,r),c=o>0?i/o:0,l=o>0?a/o:0,u=s/r;if(ee.style.transform=`translate(${(c*s).toFixed(1)}px,${(l*s).toFixed(1)}px)`,u<.08)T=0,E=0;else{let e=(u-.08)/.92;T=c*e,E=-l*e}}function oe(e,t){V.seconds>=0&&(e||t)&&(k=!0),m-=sd(e,-350,350)*.00192,h=sd(h-sd(t,-350,350)*.00192,-1.42,1.42)}let se=()=>document.pointerLockElement===e;function j(){V.running=!0,c.start(),l(!1)}let ce=()=>{s.clear(),y=!1,x=null,ie(),i.set(0,0)};function le(){Nn.transferring||(r.set(cd.x,cd.z),m=d=cd.yaw,h=u=cd.pitch,f=1.564,t.position.set(cd.x,f,cd.z),p=g=_=v=0,b=!1,te?.setAttribute(`aria-pressed`,`false`),V.restart(),n.resetCrossing(),j(),ce())}document.addEventListener(`pointerlockchange`,()=>{ce(),l(!se())}),window.addEventListener(`blur`,()=>{ce(),c.pause()}),window.addEventListener(`focus`,()=>{V.running&&c.start()}),e.addEventListener(`pointerdown`,t=>{if(document.body.classList.contains(`ready`)){if(t.pointerType===`touch`){if(j(),x===null){x=t.pointerId,S=t.clientX,C=t.clientY;try{e.setPointerCapture(t.pointerId)}catch{}}}else if(t.button===0&&(y=!0,j(),e.focus(),!se()))try{e.requestPointerLock?.()?.catch(()=>{})}catch{}}}),e.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`&&e.pointerId===x){let t=e.clientX-S,n=e.clientY-C;S=e.clientX,C=e.clientY,oe(t*1.45,n*1.45)}});let M=e=>{e.pointerId===x&&(x=null)};if(e.addEventListener(`pointerup`,M),e.addEventListener(`pointercancel`,M),e.addEventListener(`touchend`,()=>{V.running&&c.start()},{passive:!0}),A){A.addEventListener(`pointerdown`,e=>{if(document.body.classList.contains(`ready`)&&w===null){e.stopPropagation(),j(),w=e.pointerId,A.classList.add(`active`);try{A.setPointerCapture(e.pointerId)}catch{}ae(e.clientX,e.clientY)}}),A.addEventListener(`pointermove`,e=>{e.pointerId===w&&(e.stopPropagation(),ae(e.clientX,e.clientY))});let e=e=>{e.pointerId===w&&ie()};A.addEventListener(`pointerup`,e),A.addEventListener(`pointercancel`,e)}window.addEventListener(`pointerup`,()=>{y=!1}),window.addEventListener(`mousemove`,e=>{(se()||y)&&oe(e.movementX,e.movementY)});function ue(){Nn.transferring||(n.acknowledgeTravel(),j(),V.travel(),e.focus())}document.querySelectorAll(`#cross,#mobileCross,#returnHint`).forEach(e=>e.addEventListener(`click`,ue)),te?.addEventListener(`click`,()=>{j(),b=!b,te.setAttribute(`aria-pressed`,String(b))}),ne?.addEventListener(`click`,()=>{j();let e=c.toggle();ne.setAttribute(`aria-pressed`,String(e))}),re?.addEventListener(`click`,le),window.addEventListener(`keydown`,e=>{if(!(e.metaKey||e.ctrlKey||e.altKey||e.repeat||!document.body.classList.contains(`ready`))){if(e.code===`KeyF`)n.toggleReflections();else if(e.code===`KeyH`)document.body.classList.toggle(`help`);else if(e.code===`KeyM`){let e=c.toggle();ne?.setAttribute(`aria-pressed`,String(e))}else e.code===`KeyP`?n.togglePerf():e.code===`KeyT`?(e.preventDefault(),ue()):e.code===`Escape`?(ce(),l(!0)):e.code===`KeyR`?le():/^(Key[WASDC]|ShiftLeft|ShiftRight|Arrow(Up|Down|Left|Right))$/.test(e.code)&&(e.preventDefault(),s.add(e.code),j())}}),window.addEventListener(`keyup`,e=>s.delete(e.code));let de=e=>Number(s.has(e));return(e,n)=>{if(Nn.transferring)return c.position(t.position.x,t.position.z,t.rotation.y),0;let s=V.seconds;s<0&&(k=!1,D=void 0),oe(857*e*(de(`ArrowRight`)-de(`ArrowLeft`)),631*e*(de(`ArrowDown`)-de(`ArrowUp`)));let l=sd(de(`KeyD`)-de(`KeyA`)+T,-1,1),y=sd(de(`KeyW`)-de(`KeyS`)+E,-1,1),x=Math.hypot(T,E);if(!V.manual&&s>.4&&s<4.5&&!k){D===void 0&&(D=m,O=h);let e=Ut.smootherstep(s,.67,4.18),t=-.396-D;m=D+Math.atan2(Math.sin(t),Math.cos(t))*e,h=Ut.lerp(O,.117,e)}d=od(d,m,26,e),u=od(u,h,25,e),v=od(v,Math.max(de(`KeyC`),+!!b),10,e);let S=(de(`ShiftLeft`)||de(`ShiftRight`)||x>.85?3.12:1.69)*(1-v*.58),C=Math.min(1,Math.hypot(l,y)),w=Math.sin(d),A=Math.cos(d);a.set(l*A-y*w,-y*A-l*w),a.lengthSq()>0&&a.normalize().multiplyScalar(S*C),i.lerp(a,1-Math.exp(-e*(a.lengthSq()?10:14))),o.copy(r),r.addScaledVector(i,e),r.y=jn(r.x,r.y,o.y,Nn.ready),ld(r);let ee=r.distanceTo(o),te=ee/Math.max(1e-4,e),ne=.632+.086*te,re=Math.floor(g/Math.PI);if(g+=ee*Math.PI/ne,Math.floor(g/Math.PI)!==re){let e=re%2?.111:-.111,t=r.x+e*A-.17*w,i=r.y-e*w-.17*A,a=V.age.value>.5?Ut.smoothstep(ur(t,i),0,.21):0;a>0&&hr(t,i,n),c.step(te,Math.abs(r.x)>2.95,a,e)}c.position(r.x,r.y,d),_=od(_,sd(te/1.67,0,1.39),12,e);let ie=Math.sin(g),ae=-Math.cos(g*2),se=_*.04*ie+.002*Math.sin(n*1.4),j=.0039*Math.sin(n*1.74),ce=1.563-.603*v+_*(ae*.026+Math.sin(g*4)*.004)+j;if(f=od(f,ce,39,e),p=od(p,sd((d-m)*.087,-.048,.048)-.013*l-.014*_*ie,12,e),t.rotation.set(u+_*(ae*.005+.0037*Math.sin(g*4))+j*.41,d+.007*ie*_+.0014*Math.sin(n*1.22),p+.0018*Math.cos(n*.84),`YXZ`),t.position.set(r.x+A*se,f,r.y-w*se),s>=0){let e=.51*Wn(s,.68)+Wn(s,Vn)+1.26*Wn(s,Hn),n=V.field.value.z;t.rotation.x+=.032*e+.0026*n*Math.sin(1.9*s),t.rotation.y+=.009*e*Math.cos(63*s),t.rotation.z+=.019*e+.014*n*Math.cos(.79*s),t.position.y+=.058*e}return _}}var dd=G(0xc1c4c1,.39,.57),fd=G(8291716,.42,.7),pd=G(0xced3cf,.29,.76),md=G(1777954,.49,.2),hd=G(0xe3e1d4,.38,.24),gd=G(8475720,.76,0),_d=G(0xdf5412,.44,.24),vd=G(3421494,.59,.54),yd=G(0xfff6df,.46,.07,1.67),bd=G(2306616,.16,.55),xd=new ot({color:1718075,roughness:.12,metalness:.33,transparent:!0,opacity:.56,depthWrite:!1}),Sd=12;function Cd(){return{destination:K(800,140,e=>{Y(e,`#0b1010`,0,0,800,140),Y(e,`#ce4611`,11,10,284,120),X(e,`ด่วน`,152,62,75,`white`),X(e,`ขบวนพิเศษ`,151,112,30,`white`),X(e,`ศูนย์ข้อมูล`,550,54,72,`#fff2c9`,700,void 0,465),X(e,`ปลายทาง`,544,112,33,`#ffedcc`);for(let t=0;t<800;t+=4)Y(e,`#0403028c`,t,0,1,140);for(let t=0;t<140;t+=4)Y(e,`#04030277`,0,t,800,1)},1.65),notice:K(256,160,e=>{Y(e,`#fffaf2`,0,0,256,160),Y(e,`#2c576d`,0,0,256,60),X(e,`ที่นั่งพิเศษ`,128,33,47,`#fffaf2`),X(e,`โปรดเอื้อเฟื้อ`,128,83,26);for(let t=0;t<4;t++)Y(e,`#245470`,18+t*57,105,49,49,7),X(e,`♿`,42+t*57,132,31,`white`)}),number:K(256,88,e=>{Y(e,`#111517`,0,0,256,88),X(e,`๑๗๑๘`,128,45,62,`#fc7d32`)},1.65)}}function wd(e,t){H(e,vd,0,-.126,0,2.69,.284,19.57),H(e,fd,0,-.352,.42,2.34,.448,7.13);for(let t of[-6.67,6.67]){H(e,vd,0,-.559,t,1.76,.489,3.24);for(let n of[-1,1]){let r=t+n*.99;W(e,vd,-.689,-.68,r,.689,-.68,r,.416,16),W(e,fd,-.821,-.68,r,.821,-.68,r,.18,12)}}U(e,dd,0,2.496,0,2.849,.46,19.55,.213),H(e,fd,0,2.785,0,1.84,.204,4.9),H(e,dd,0,2.897,0,1.789,.042,4.64);for(let t=-12;t<=12;t++)H(e,vd,0,2.801,t*.176,1.848,.107,.081);if(t){H(e,vd,0,2.744,5.72,1.629,.144,1.994);for(let t of[-1,1]){let n=t*.24;W(e,vd,n,2.785,5.34,n,3.43,6.71,.046),W(e,vd,n,3.43,6.71,n,3.935,5.47,.032),W(e,fd,n,3.43,6.71,n,3.924,5.71,.021)}for(let t of[-1,1])W(e,vd,-.786,3.97,5.6+t*.129,.786,3.97,5.6+t*.129,.025)}}function Td(e,t,n,r){wd(e,n%3==2);let i=n===0||n===Sd-1;for(let a of[-1,1]){let o=Z(e,a*1.426,0,0,a*Math.PI/2);for(let[e,t]of a<0?[[0,19.51]]:[[-8.975,1.55],[-5,3.6],[0,3.6],[5,3.6],[8.975,1.55]])H(o,dd,e,.332,0,t,.802,.044),H(o,_d,e,.462,.025,t,.216,.011);H(o,dd,0,2.29,0,19.501,.233,.054),H(o,_d,0,2.348,.031,19.52,.044,.008),H(o,pd,0,.032,.047,19.53,.049,.054),W(o,yd,-9.653,2.196,-.754,9.653,2.196,-.754,.037);for(let e of[-1,1])H(o,dd,9.132*e,1.288,0,1.244,1.31,.057);for(let n of[-7.5,-2.5,2.5,7.5]){if(a<0)H(o,dd,n,1.323,0,2.061,1.22,.058),H(o,md,n,1.065,.036,1.397,2.075,.038);else{for(let e of[-1,1])H(o,dd,n+.863*e,1.446,0,.335,1.45,.058);H(o,dd,n,2.146,0,1.4,.086,.058)}for(let r of[-1,1]){let i=a<0?o:Z(t[r===1?0:1],1.426,0,e.position.z,Math.PI/2),s=n+.34*r;if(a>0){for(let e of[-1,1])H(i,pd,s+e*.272,1.067,.08,.112,2.034,.045),H(i,md,s+e*.209,1.36,.08,.025,1.026,.047);H(i,md,s-.334*r,1.067,.08,.014,2.034,.049),H(i,pd,s,.45,.08,.432,.8,.045),H(i,pd,s,1.978,.08,.432,.212,.045);for(let e of[.861,1.859])H(i,md,s,e,.08,.42,.029,.047);H(i,xd,s,1.36,.08,.4,.976,.014),H(i,_d,s,.721,.08,.656,.045,.05)}else H(i,fd,s,1.067,.063,.656,2.034,.029),H(i,pd,s,1.062,.08,.638,1.997,.01),U(i,md,s,1.362,.095,.463,1.058,.039,.019),H(i,bd,s,1.36,.119,.402,.976,.015),H(i,hd,s,1.255,.129,.391,.093,.004),H(i,_d,s,1.257,.132,.381,.026,.003),H(i,fd,s+r*.307,1.057,.087,.024,2,.025),H(i,md,s+r*.374,.89,.079,.026,.26,.012)}H(o,vd,n,2.18,.041,.056,.122,.042),H(o,G(0xd47345,.26,.32),n,2.188,.066,.04,.064,.021)}for(let e of[-5,0,5]){H(o,gd,e,.445,-2.383,3.289,.173,.516),H(o,gd,e,.729,-2.574,3.292,.526,.126);for(let t of[.749,1.858])H(o,md,e,t,.019,3.005,.066,.053);for(let t of[-1,1])H(o,xd,e+t*.741,1.306,.032,1.47,1.08,.012),H(o,fd,e+t*1.464,1.306,.035,.039,1.124,.051),W(o,pd,e+t*1.487,.343,-.457,e+t*1.487,2.201,-.457,.021);H(o,md,e,1.298,.048,.051,1.092,.041),H(o,pd,e+.004,1.29,.069,.023,1.094,.015),H(o,fd,e,1.004,.039,2.93,.024,.022);for(let t=-3;t<=3;t++){let n=e+.386*t;H(o,hd,n,2.033,-.726,.028,.297,.025),W(o,hd,n,1.909,-.726,n-.062,1.808,-.726,.014,5),W(o,hd,n,1.909,-.726,n+.062,1.808,-.726,.014,5),H(o,hd,n,1.808,-.726,.125,.022,.023)}}if(Wr(o,r.destination,4.383,2.122,.06,1.39,.244),Wr(o,r.notice,-5.963,1.236,.058,.46,.287),Wr(o,K(128,128,e=>{Y(e,`#383f42`,0,0,128,128),X(e,String(n+1),64,66,95,`#fffff8`)}),8.435,1.809,.056,.228,.228),i){let e=(n===0?-1:1)*a;H(o,md,e*9.082,1.406,.04,.692,1.268,.042),H(o,bd,e*9.082,1.418,.067,.642,1.184,.025)}}for(let t of[-1,1])if(H(e,fd,0,1.203,t*9.702,2.815,2.435,.079),!(n===0&&t===1||n===Sd-1&&t===-1)){H(e,md,0,1.028,t*9.862,1.876,2.269,.274);for(let n=0;n<3;n++)H(e,vd,0,1.056,t*(9.775+n*.092),1.972,2.367,.045)}i&&Ed(e,n===0,r)}function Ed(e,t,n){let r=Z(e,0,0,t?9.75:-9.75,t?0:Math.PI);U(r,hd,0,1.273,0,2.88,2.758,.449,.204),U(r,md,0,1.564,.175,2.694,2.035,.195,.095),U(r,bd,0,1.532,.25,2.543,1.325,.085,.038),H(r,fd,0,1.532,.302,.042,1.336,.025),H(r,_d,0,.425,.231,2.727,.38,.033),H(r,fd,0,-.187,.01,2.564,.388,.272),H(r,vd,0,-.184,.198,.698,.457,.262),Wr(r,n.destination,.089,2.371,.287,1.428,.246),Wr(r,n.number,-.898,.739,.289,.571,.173);for(let e of[-1,1])H(r,t?G(0xffefc5,.2,.2,6.3):G(0xcb2208,.2,.2,3),e*1.012,2.363,.279,.29,.142,.021),W(r,md,e*.713,.939,.316,e*.366,1.296,.316,.019),H(r,vd,e*.488,1.171,.339,.734,.032,.026,0,0,e*.211),H(r,pd,e*.835,-.485,.026,.689,.352,.257,.34)}async function Dd(e,t){let n=new ft,r=[new ft,new ft],i=Cd();for(let e=0;e<Sd;e++)Td(Z(n,0,0,-10-e*20),r,e,i);let a=await qo(n),[o,s]=await Promise.all(r.map(qo));return a.add(o,s),e.add(a),a.traverse(e=>{e instanceof z&&(e.castShadow=!1,e.material=e.material.clone())}),await Ou([a]),Zu(a,t,!0),(e,t)=>{a.position.set(-5.99,0,e),o.position.z=-.73*t,s.position.z=.73*t,Sn.value=e}}function Od(e,t){let n=q(4338),r=2300,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n()*9-4.5,n()*3.4+.13,n()*108-54],e*3);let a=new Ct(1,1),s=new Nt;s.index=a.index,s.attributes={position:a.attributes.position,uv:a.attributes.uv},s.setAttribute(`origin`,new mt(i,3)),s.instanceCount=r;let l=L(0),d=L(t.position.clone().normalize()),f=L(t.shadow.matrix),p=t.shadow.map.depthTexture,m=c(`vec3`,`vDustShadowUV`),h=c(`float`,`vDustLight`),g=new S;g.transparent=!0,g.depthWrite=!1,g.blending=2,g.fog=!1,g.vertexNode=j(()=>{let e=oe(`origin`,`vec3`),t=x(ae),n=l.mul(.45).add(t.mul(2.684)),r=e.add(A(Se(n).mul(.22),Ve(n.mul(1.5)).mul(.092),Ve(n.mul(.57)).mul(.46))),i=r.sub(De),a=le(i),s=f.mul(u(r,1)).xyz;m.assign(A(s.x,s.y.oneMinus(),s.z));let c=x(.031).add(qe(F(0,o(xe(i),d)),9).mul(.65));h.assign(c.mul(P(3,10,a).oneMinus()).mul(P(.15,1.15,a)).mul(x(.7).add(Ve(n.mul(5)).mul(.3))));let p=Ue(x(3.6).div(F(.15,a)),1.3,6),g=ue.mul(Re.mul(u(r,1))),_=Qe.xy.mul(p).mul(2).div(Oe).mul(g.w);return u(g.xy.add(_),g.z,g.w)})(),g.fragmentNode=j(()=>{let e=P(0,.5,le(Ye().sub(.5))).oneMinus(),t=N(p,m.xy).compare(m.z),n=e.mul(h).mul(t);return u(1,.821,.59,n)})();let _=new z(s,g);return _.frustumCulled=!1,e.add(_),e=>{l.value=e}}function kd(e){let t=new sn;t.setAttribute(`position`,new pt([0,0,-.051,-.015,.003,-.023,.015,.004,-.023,-.021,.009,.004,0,0,.004,.021,.008,.004,-.013,.01,.026,.012,.008,.026,0,.018,.042],3)),t.setIndex([0,1,4,0,4,2,1,3,4,2,4,5,3,6,4,4,7,5,6,8,4,4,8,7]),t.computeVertexNormals();let n=new ot({side:2,roughness:.79});n.userData={organic:!0,finish:`windfall`};let r=q(7884),i=dc.flatMap(([e,t,n])=>Array.from({length:Math.ceil((n-t)*1.37)},()=>({x:e*(2.58+1.29*r()),z:t+.5+(n-t-1)*r(),phase:r(),speed:.056+r()*.116,span:.82+r()*2.67,size:.38+r()*.57}))),a=new Mt(t,n,i.length);a.instanceMatrix.setUsage(tt),a.frustumCulled=!1,a.receiveShadow=!0;let o=[9598771,9015330,0xaa5b17,6190877,0xb4903a].map(e=>new Vt(e));i.forEach((e,t)=>a.setColorAt(t,o[t%o.length])),e.add(a);let s=new Zt;return e=>{i.forEach(({x:t,z:n,phase:r,speed:i,span:o,size:c},l)=>{let u=(r+i*e)%1,d=u*37+r*100,f=Math.sin(1.48*e+n*.21);s.position.set(t-Math.sign(t)*o*u+.35*Math.cos(d*.76)+f*.34,(1-u)*5.2-.16+.11*Math.cos(d*1.29),n+.5*Math.sin(d*.81)-.76*u),s.rotation.set(d*1.22,.58*d,Math.sin(d)*1.37+f),s.scale.setScalar(c),s.updateMatrix(),a.setMatrixAt(l,s.matrix)}),a.instanceMatrix.needsUpdate=!0}}var{sin:Ad,cos:jd,abs:Md,PI:Nd}=Math;function Pd(e){let t=q(91147),n=(e,n)=>e+(n-e)*t(),r=[],i=[],a=[],o=[],s=new Vt;function c(e,t,n,a,c=1,l=0,u=.95){return s.setHex(a),i.push(s.r*c,s.g*c,s.b*c),r.push(e,t,n),o.push(u,l),r.length/3-1}let l=new Map;function u(e,r,i){let o=Math.floor(r*2);for(let t=o-1;t<=o+1;t++){let n=l.get(t);if(n)for(let t of n){let n=Math.hypot(t.x-e,t.z-r)-t.r;i=Math.min(i,n*.97)}}if(i<.033)return 0;l.has(o)||l.set(o,[]),l.get(o).push({x:e,z:r,r:i});let s=6.28*t(),u=Yn+n(.004,.014),d=[6328360,7973430,3702582,6722098,3439417,0x9fac2c][Math.floor(6*t())],f=c(e,u,r,0xadc454,.86,0,1.65),p=i>.074?42:15,m=n(.015,.07),h=n(.81,.99);for(let o=0;o<=p;o++){let l=s+(m+o/p*(2-2*m))*Nd,g=t()<.026,_=i*(g?.85:n(.966,1.022)),v=u+i*(.047+.025*Ad(5*l)+.047*jd(3*l)),y=jd(l)*_,b=Ad(l)*_*h,x=c(e+.62*y,u+i*(o%3?.004:-.021),r+.62*b,d,o%3?.64:1.06);c(e+y,v,r+b,g?9988899:d,n(.83,1.4),0,.56),o>0&&a.push(f,x,x-2,x-2,x,x-1,x-1,x,x+1)}return i}function d(e,n,r,i,o,s){let l=t()>.47,u=o?l?0xfffbec:0xff9abf:l?0xfffdf4:0xffbc16,d=o?0:.26;for(let t=0;t<s;t++){let l=t*2.4,f=t/s,p=jd(l)*i,m=Ad(l)*i,h=o?.21:.41,g=o?1-.49*f:1,_=i*(o?.32+.67*f:.32+.14*jd(l)),v=c(e,n,r,0xffb910,.82,d);for(let t of[-1,1])c(e+p*g*.53+m*h*t,n+_*.36,r+m*g*.53-p*h*t,u,.85,d);c(e+p*g*.67,n+_*.26,r+m*g*.67,u,.62,d),c(e+p*g,n+_,r+m*g,u,1.48,d,.36),a.push(v,v+1,v+3,v,v+3,v+2,v+1,v+4,v+3,v+3,v+4,v+2)}let f=c(e,n+i*(o?.66:.29),r,0xffdf21,1.46,d);for(let t=0;t<=7;t++){let o=t*2*Nd/7,s=c(e+.31*i*jd(o),n+.13*i,r+.31*i*Ad(o),0xf19709,.95,d);t&&a.push(f,s,s-1)}}function f(e,r,i,a){let o=u(e,r,.101);o>.065&&d(e,Yn+.019,r,o*n(.67,1.02),!0,19);let s=t()*6.28;for(let o=1;o<=i;o++){let c=Math.sqrt(o),l=s+o*2.399+n(-.3,.3),f=e+.153*jd(l)*c*(a?1:.61),p=r+.219*Ad(l)*c,m=n(.052,.159)*(1-o/i*.57);if(Md(f)>8.16||Md(f)<4.29+m)continue;let h=u(f,p,m);h>.052&&o>4&&t()>.927&&d(f,Yn+.016,p,h*.65,!0,14)}}for(let e of[-1,1])for(let r=-53;r<53;r+=n(1.8,4.5))e<0&&r<-1.5||(f(e*n(7.08,7.74),r,21,!0),t()<.53&&f(e*n(4.49,4.95),r+1.36,13,!1));for(let[e,t]of[[-5.16,.2],[-6.96,1.06],[4.75,6.85],[6.94,3.33],[7.27,9.75]])f(e,t,18,!1);for(let e=0;e<1430;e++){let e=n(-4.17,4.17),t=n(-53,53),r=ur(e,t);if(r>.014||r<-.41)continue;let i=n(.47,1.32);for(let r=0;r<7;r++){let r=e+n(-.16,.16),o=t+n(-.23,.23),s=n(.084,.267)*i,l=r+n(-.045,.045),u=c(r,0,o,3634977);c(r+.006,0,o+.003,5869840),c(l,s,o,9026337,.8,.26),c(l+.0025,s,o+.002,6657830,.8,.26),a.push(u,u+1,u+2,u+1,u+2,u+3),d(l,s,o,n(.011,.029)*i,!1,6)}}let p=new sn;p.setIndex(a),p.setAttribute(`position`,new pt(r,3)),p.setAttribute(`uv`,new pt(o,2)),p.setAttribute(`color`,new pt(i,3)),p.computeVertexNormals();let m=new ot({roughness:.56,vertexColors:!0,side:2});m.userData={organic:!0,sway:!0,finish:`pond`};let h=new z(p,m);h.castShadow=h.receiveShadow=!0,e.add(h)}function Fd(){let e=document.createElement(`canvas`);e.width=640,e.height=320;let t=e.getContext(`2d`);t.fillStyle=`#e7e7d7`,t.fillRect(0,0,640,320),t.strokeStyle=`#73969c4d`;for(let e=-10;e<=20;e++)for(let n=0;n<25;n++)t.beginPath(),t.ellipse(e*46+Math.sin(n*.23)*45,n*14,26,14,.68,0,Math.PI*2),t.stroke();t.fillStyle=`#bb5839`,t.fillRect(0,0,640,27),t.fillStyle=`#23222b`,t.font=`bold 41px MoChit,"Yu Gothic", sans-serif`,t.fillText(`ตั๋วโดยสาร`,30,80),t.font=`bold 55px MoChit,"Yu Gothic", sans-serif`,t.fillText(`หมอชิต → ศูนย์ข้อมูล`,30,164),t.font=`28px monospace`,t.fillText(`ใช้ได้ภายในวันออกตั๋ว`,30,226),t.fillText(`17:24:46     0427-00   สถานีหมอชิต`,30,286),t.beginPath(),t.arc(544,79,32,0,Math.PI*2),t.lineWidth=5,t.strokeStyle=t.fillStyle=`#b63e27`,t.stroke(),t.fillText(`ใช้`,530,88);let n=new Qt(e);return n.colorSpace=ut,n.anisotropy=4,n}function Id(){let e=new Ct(1,.5,10,2),t=new Nt;t.index=e.index,t.attributes=e.attributes;let n=q(172446),r=new Float32Array(864);for(let e=0;e<216;e++){let t=(e%2?1:-1)*(1.39+1.83*n()),i=e*.5-52.5+n();r.set([t,i,n(),n()],e*4)}r.set([2.38,9.46,.78,.95],0),t.setAttribute(`seed`,new mt(r,4)),t.instanceCount=216;let i=Fd(),a=c(`vec2`,`vTicketUV`),s=c(`vec3`,`vTicketLighting`),l=e=>{let t=Ve(e),n=Se(e);return Me(n,t,t.negate(),n)},d=new S;return d.side=2,d.fog=!1,d.vertexNode=j(()=>{let e=oe(`seed`,`vec4`),t=V.field,n=Ue(e.y.sub(t.w).mul(.021),-.5,.64),r=t.x.sub(.86).sub(n.mul(.48)).sub(e.w.mul(2.16)),i=P(0,x(1.83).add(e.z.mul(1.7)),r),c=F(0,t.x.sub(Hn).add(n.mul(.37)).add(e.z.mul(.28))),d=e.z.mul(161).add(r.mul(x(.45).add(e.w.mul(.8)))),f=i.mul(x(.36).add(e.z.mul(2.29)).add(Ve(d).mul(.175))),p=F(0,f.sub(c.mul(c).mul(2.98))).toVar(),m=i.mul(P(0,.96,c).oneMinus()),h=A(e.x.add(m.mul(Ve(d).mul(.22).add(Se(d.mul(1.87)).mul(.13)))),p.add(.013),e.y.add(m.mul(Se(d).mul(.54).sub(r.mul(.275))))).toVar(),g=t.x.sub(5.12);Ze(ae.equal(0),()=>{h.x.assign(e.x.add(Ve(g.mul(1.08)).mul(.286))),h.y.assign(x(.014).add(F(0,x(1.49).add(Ve(g.mul(.67)).mul(.45)).mul(P(0,1.46,r)).sub(c.mul(c).mul(2.98))))),h.z.assign(e.y.sub(g.mul(.117)).sub(F(0,g.sub(.97)).mul(.43))),p.assign(h.y.sub(.014))});let _=P(0,.53,r).mul(P(.24,1.16,c).oneMinus()).mul(P(.25,.69,C(De,h))),v=P(0,.15,p),y=v.mul(Ve(d.mul(3)).mul(.34).add(.21)),b=A(Qe.x,Qe.y,y.mul(Qe.x).mul(Qe.x).add(Qe.x.mul(Qe.y).mul(v).mul(.078))).toVar(),S=A(y.mul(Qe.x).mul(-2),Qe.x.mul(v).mul(-.078),1).toVar(),w=l(d.mul(3).add(e.w.mul(7))).toVar(),T=l(x(-1.57).add(v.mul(x(1.37).add(Ve(d.mul(1.81)).mul(1.23))))).toVar(),E=l(d.add(e.z.mul(32))).toVar();Ze(ae.equal(0),()=>{w.assign(l(x(.26).add(g.mul(.55)))),T.assign(l(x(-1.57).add(v.mul(x(1.42).add(Ve(g.mul(3.7)).mul(.29)))))),E.assign(l(x(.15).add(g.mul(.53)).add(F(0,g.sub(.85)).mul(1.47))))}),b.xy.assign(w.mul(b.xy)),S.xy.assign(w.mul(S.xy)),b.yz.assign(T.mul(b.yz)),S.yz.assign(T.mul(S.yz)),b.xz.assign(E.mul(b.xz)),S.xz.assign(E.mul(S.xz));let D=h.add(b.mul(x(.103).add(e.w.mul(.088))).mul(_)),O=xe(A(.55,.29,-.8)),k=qe(R(o(xe(S),O)),2);return s.assign(A(.145,.287,.364).add(A(1.41,.51,.109).mul(k).mul(t.z)).mul(M(.4,1,v))),a.assign(Ye()),ue.mul(Re.mul(u(D,1)))})(),d.fragmentNode=j(()=>{let e=N(i,a).rgb,t=A(.26,.29,.3).mul(x(.59).add(e.mul(.4))),n=Be(_,e,t);return u(n.mul(s),1)})(),new z(t,d)}function Ld(){let e=12e3,t=q(516),n=new Float32Array(e*3);for(let r=0;r<e;r++)n.set([t()*21-10.5,t(),t()*122-59],r*3);let r=new Ct(1,1),i=new Nt;i.index=r.index,i.attributes={position:r.attributes.position,uv:r.attributes.uv},i.setAttribute(`origin`,new mt(n,3)),i.instanceCount=e;let a=c(`float`,`vEmberBright`),o=c(`float`,`vEmberSlant`),s=new S;return s.transparent=!0,s.blending=2,s.depthWrite=!1,s.fog=!1,s.vertexNode=j(()=>{let e=oe(`origin`,`vec3`),t=V.field,n=t.x,r=x(ae),i=r.mul(2.413),s=P(3.9,4.6,R(e.x)),c=n.sub(.78).sub(e.y.mul(3.42)),l=Ue(c.mul(.19),0,1),d=P(10.93,12.93,n),f=l.mul(l).mul(x(3).sub(l.mul(2))).add(d),p=e.y.mul(x(3.6).add(s.mul(15))).mul(f),m=A(e.x,p,e.z).add(f.mul(A(Ve(i.add(c)).mul(.43).add(d.mul(2.1)),Se(i.add(c.mul(.81))).mul(.26),Ve(i.add(c.mul(.65))).mul(.53).sub(n.mul(.232)).sub(d.mul(4))))),h=C(m,De),g=x(.61).add(Ve(r.mul(.98).add(n.mul(1.22))).mul(.39)),_=t.y.mul(P(6,23,h).oneMinus()).mul(P(.21,1,h)).mul(P(.02,.49,p));a.assign(_.mul(g).mul(g).mul(x(1.14).add(e.y.mul(5.2)))),o.assign(x(1).sub(d.mul(.79)));let v=Ue(e.y.mul(37).add(7).div(F(h,.2)),3.1,26),y=ue.mul(Re.mul(u(m,1))),b=Qe.xy.mul(v).mul(2).div(Oe).mul(y.w);return u(y.xy.add(b),y.z,y.w)})(),s.fragmentNode=j(()=>{let e=Ye().sub(.5),t=le(e),n=le(e.mul(I(1,o))),r=P(.011,.129,n).oneMinus(),i=A(1,.283,.038).mul(Ae(t.mul(-8)).mul(.24).add(r.mul(2.3)));return u(i,a.mul(P(.33,.5,t).oneMinus()))})(),new z(i,s)}function Rd(e){let t=new ft;for(let e of[Id(),Ld()])e.frustumCulled=!1,t.add(e);return e.add(t),()=>t.visible=V.seconds>.46&&V.seconds<13.69}var zd=new URLSearchParams(location.search),Bd=zd.get(`year`)===`2126`,Vd=zd.get(`perf`)===`1`,Hd=Wc(Bd);async function Ud(){let t=document.querySelector(`canvas`),n=new gt,r=new vt(61,innerWidth/innerHeight,.045,420),i,o=zd.get(`renderer`)===`webgl2`||!(`gpu`in navigator);try{i=new e({canvas:t,powerPreference:`high-performance`,forceWebGL:o,reversedDepthBuffer:!o,trackTimestamp:!o}),await i.init()}catch(e){if(!o){let e=new URL(location.href);e.searchParams.set(`renderer`,`webgl2`),location.replace(e);return}throw new Uc(`graphics`,``,e)}let s=!!i.backend.isWebGPUBackend;t.dataset.renderer=s?`webgpu`:`webgl2`,s?(r.coordinateSystem=on,r._reversedDepth=!0,i.outputColorSpace=en):Hd.compatibility();let c=!1;i.onDeviceLost=()=>{c=!0,Hd.fail(new Uc(`lost`))},s&&bl(i);let l=i.backend.device?.limits?.maxTextureDimension2D??4096;zo(Tc?Math.min(4096,l):l,s?1:.5);let u=s?Cu(i):Promise.resolve();Hd.progress(2);let d=0;function f(e){return d++,Hd.progress(2+2*d),e}let p=e=>(s?xl(e):_r(e)).then(f),[m,h,g,_,v]=await Promise.all([p(`sunrise`),p(`summer`),Uu().then(f),Uu(!0).then(f),Rc(Pr(p))]);Hd.progress(39),await Kn(),await document.fonts.load(`700 36px MoChit`,`หมอชิต`);let y=await Sc();Hd.progress(45),await Kn();let b=await qo(y);Hd.progress(48),await Kn();let x=[];for(let e of Na)x.push(await qo(e));y.add(...Na);let S=await Cc(y);Hd.progress(55),await Kn(),Pd(S),await Kn(),await zu(S);let C=Lu(S);C(0);let w=kd(S);w(0),await u;let T=Br();await Ou([b,S,...x],T instanceof Qt?[{texture:T,hint:`singleChannel`,colorSpace:`linear`,apply:zr}]:[]),await Kn(),Zu(b,g),Zu(S,_,!1,v),n.add(b,...x);for(let e of x)Zu(e,g);let E=new gt;E.add(S),Hd.progress(58),await Kn();let D=s?new a(i):null,O=await Xc(n,i,m,await Mc(b),D,e=>Hd.progress(62+4*e));Hd.progress(72),await Kn();let k=await Xc(E,i,h,await Mc(S),D,e=>Hd.progress(76+4*e),!0);D?.dispose(),Hd.progress(86),await Kn();let A=await Dd(n,g);await wu();let ee=s?Od(n,O):()=>{},te=s?Od(E,k):()=>{},ne=Rd(n);Hd.progress(88),await Kn();let re=s?rd(i,r,{scene:n,sun:O},{scene:E,sun:k},v):yr(i,r,n,E,h,v),ie=Pu(i,Vd);Hd.bindPerf(()=>ie.toggle()),Hd.syncPerf(Vd);let ae=ud(t,r,Hd);Bd&&(V.travel(),V.age.value=1);function oe(){let e=window.visualViewport?.width??innerWidth,t=window.visualViewport?.height??innerHeight;r.aspect=e/t,r.fov=r.aspect<1?Ut.clamp(68+(1-r.aspect)*28,67,84):Ut.clamp(68-(r.aspect-1)*9,52,67),r.updateProjectionMatrix(),re.resize(e,t)}let se=innerWidth,j=innerHeight,ce=devicePixelRatio;if(oe(),ae(0,0),Hd.progress(90),await re.prepare(e=>Hd.progress(91+2*e)),s&&ku(i,[n,E],[m,h,g,_,v.erosion,v.bank,v.waves]),c)return;(se!==innerWidth||j!==innerHeight||ce!==devicePixelRatio)&&oe(),window.addEventListener(`resize`,oe),window.visualViewport?.addEventListener(`resize`,oe);let le=document.getElementById(`boarding`),M=document.getElementById(`rideFade`),ue=new B,de=new _t,fe=new _t().setFromEuler(new Yt(-.12,-Math.PI/2,0,`YXZ`)),pe=0,me=performance.now(),he=0,N=0;function ge(e){let t=Math.max(0,Math.min((e-me)*.001,.5)),n=Math.min(t,.072);if(me=e,c)return;if(document.hidden){requestAnimationFrame(ge);return}he+=n,V.advance(t,r.position.z),Lc.value=he,Hd.display(he,V.age.value,V.future),N+=n*(V.running?V.velocity.value/xn:1);let i=Nn.transferring?Rn(pe+=t):null,a=i??An(V.railSeconds);V.age.value<1&&(A(a.front,a.open),x[0].position.z=-1.09*a.open,x[1].position.z=1.09*a.open,V.velocity.value=V.running?a.speed:0,ne(),ee(N)),V.age.value>0&&(te(he),w(he),C(he));let o=V.seconds>=0;Nn.ready=!i&&!o&&!V.future&&V.age.value===0&&a.open===1;let s=ae(n,he);if(i){r.position.set(Ut.lerp(ue.x,-6.24,i.step),Ut.lerp(ue.y,1.51,i.step),Ut.lerp(ue.z,Math.round(ue.z/5)*5,i.step)+i.distance),r.quaternion.copy(de).slerp(fe,i.turn),M.style.opacity=String(i.fade);let e=pe<1.5?`boarding`:pe<3.15?`closing`:i.fade?`fade`:`departing`;if(document.body.dataset.ride!==e&&(document.body.dataset.ride=e),i.done){document.exitPointerLock?.(),window.parent.postMessage(`mo-chit:boarded`,location.origin);return}}else r.position.x<-4.99&&Nn.ready&&(Nn.transferring=!0,ue.copy(r.position),de.copy(r.quaternion),window.parent.postMessage(`mo-chit:departing`,location.origin));let l=i?pe<1.5?`ขึ้นรถไฟแล้ว`:pe<3.15?`ประตูกำลังปิด`:`กำลังออกจากสถานีหมอชิต`:o?``:V.future?`กด T เพื่อกลับมาขึ้นรถไฟ`:Nn.ready?`ประตูเปิดแล้ว · ขึ้นรถไฟไปศูนย์ข้อมูล หรือเดินไปสุดชานชาลาเพื่อข้ามเวลา`:V.running?`รอรถไฟหลังเส้นสีเหลือง · เดินไปสุดชานชาลาเพื่อข้ามเวลา`:`คลิกเพื่อเริ่มเดินทางไปศูนย์ข้อมูล`;le.textContent!==l&&(le.textContent=l),ie.setFuture(V.age.value>=.5),ie.begin(e),re.draw(he,s),ie.end(e),requestAnimationFrame(ge)}ge(me),Hd.progress(100),Hd.ready()}Ud().catch(e=>{wu(),console.error(e),Hd.fail(e)});