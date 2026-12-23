import * as T from 'three';

// The last step of every desktop frame. The scene is drawn as the canvas would
// show it, tone curve included, so label colours are exactly the authored ones.
// Then: soft contact shade from the depth buffer at half size, and, while the
// eye rests, many slightly shifted frames averaged into one smooth picture.
const STILL_FRAMES=16;
const quadVertex='varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}';
const shadeFragment=/* glsl */`
 uniform sampler2D depth;uniform vec4 lens;uniform vec2 texel,range;uniform float turn,reach;varying vec2 uv0;
 float away(vec2 q){float z=texture2D(depth,q).r;return range.x*range.y/(range.y-z*(range.y-range.x));}
 vec3 place(vec2 q,float d){return vec3((q*2.-1.+lens.zw)*lens.xy*d,-d);}
 vec3 place(vec2 q){return place(q,away(q));}
 void main(){
  float d=away(uv0);
  if(d>34.){gl_FragColor=vec4(1.,d,0.,1.);return;}
  vec3 p=place(uv0,d),l=p-place(uv0-vec2(texel.x,0.)),r=place(uv0+vec2(texel.x,0.))-p,b=p-place(uv0-vec2(0.,texel.y)),t=place(uv0+vec2(0.,texel.y))-p;
  vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
  // A radius in metres, held between three and ninety pixels.
  float size=clamp(reach/(d*lens.y),texel.y*3.,texel.y*90.);
  float spin=6.2832*fract(52.9829189*fract(dot(mod(gl_FragCoord.xy,4.),vec2(.06711056,.00583715)*37.))+turn),sum=0.;
  for(int i=0;i<SAMPLES;i++){
   float k=(float(i)+.5)/float(SAMPLES),a=spin+float(i)*2.39996;
   vec2 q=uv0+vec2(cos(a)*lens.y/lens.x,sin(a))*size*k;
   vec3 v=place(q)-p;float far=dot(v,v);
   float fade=max(0.,1.-far/(reach*reach));
   sum+=fade*max(0.,dot(v,n)-.004-.0016*d)/(sqrt(far)+.012);
  }
  float open=clamp(1.-1.55*sum/float(SAMPLES),0.,1.);
  gl_FragColor=vec4(mix(open,1.,smoothstep(20.,34.,d)),d,0.,1.);
 }`;
const finishFragment=/* glsl */`
 uniform sampler2D view,depth,shade;uniform vec2 texel,range;uniform float strength;varying vec2 uv0;
 void main(){
  vec4 c=texture2D(view,uv0);float z=texture2D(depth,uv0).r;
  if(strength>0.){
   float d=range.x*range.y/(range.y-z*(range.y-range.x)),sum=0.,weight=0.;
   for(int i=0;i<16;i++){
    vec2 s=texture2D(shade,uv0+(vec2(float(i%4),float(i/4))-1.5)*texel).rg;
    float w=max(1e-4,1.-abs(s.g-d)/(.035*d+.01));sum+=s.r*w;weight+=w;
   }
   // Lamps and lit signs make their own light. Shade only what receives it.
   float glow=smoothstep(.86,.97,min(c.r,min(c.g,c.b)));
   c.rgb*=mix(pow(mix(1.,sum/weight,strength),.4545),1.,glow);
  }
  gl_FragColor=vec4(c.rgb,1.);
  #ifdef KEEP_DEPTH
   gl_FragDepth=z;
  #endif
 }`;
// Average with what was there, but never keep a colour that is no longer near.
const settleFragment=/* glsl */`
 uniform sampler2D fresh,past;uniform vec2 texel;uniform float part;varying vec2 uv0;
 void main(){
  vec3 c=texture2D(fresh,uv0).rgb,low=c,high=c;
  for(int i=0;i<9;i++){vec3 s=texture2D(fresh,uv0+(vec2(float(i%3),float(i/3))-1.)*texel).rgb;low=min(low,s);high=max(high,s);}
  gl_FragColor=vec4(mix(clamp(texture2D(past,uv0).rgb,low-.02,high+.02),c,part),1.);
 }`;
const halton=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b);}return r;};

export function createFinish(renderer,{samples=18}={}){
 const flat=new T.Scene(),plain=new T.Camera(),quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;flat.add(quad);
 const pass=(fragmentShader,uniforms,extra={})=>new T.ShaderMaterial({vertexShader:quadVertex,fragmentShader,uniforms,depthTest:false,depthWrite:false,toneMapped:false,blending:T.NoBlending,...extra});
 const value=v=>({value:v}),range=value(new T.Vector2());
 const shade=pass(shadeFragment,{depth:value(null),lens:value(new T.Vector4()),texel:value(new T.Vector2()),range,turn:value(0),reach:value(.42)},{defines:{SAMPLES:samples}});
 const looks={view:value(null),depth:value(null),shade:value(null),texel:value(new T.Vector2()),range,strength:value(1)};
 const show=pass(finishFragment,looks),keep=pass(finishFragment,looks,{defines:{KEEP_DEPTH:1},depthTest:true,depthWrite:true,depthFunc:T.AlwaysDepth});
 const settle=pass(settleFragment,{fresh:value(null),past:value(null),texel:value(new T.Vector2()),part:value(1)});
 const copy=pass('uniform sampler2D view;varying vec2 uv0;void main(){gl_FragColor=vec4(texture2D(view,uv0).rgb,1.);}',{view:value(null)});
 const size=new T.Vector2(),seen=new T.Matrix4(),lensSeen=new T.Matrix4(),half=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float');
 let main=null,gloom=null,fresh=null,past=null,next=null,count=0,shading=true;
 function prepare(){
  renderer.getDrawingBufferSize(size);const w=Math.max(1,size.x),h=Math.max(1,size.y);
  if(main?.width===w&&main.height===h)return;
  dropTargets();
  main=new T.WebGLRenderTarget(w,h,{samples:4,depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType)});
  main.texture.colorSpace=renderer.outputColorSpace;main.texture.internalFormat='RGBA8';main.isXRRenderTarget=true;main.isMainView=true;
  if(half)gloom=new T.WebGLRenderTarget(Math.ceil(w/2),Math.ceil(h/2),{type:T.HalfFloatType,format:T.RGFormat,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 }
 function dropTargets(){main?.depthTexture.dispose();for(const t of [main,gloom,fresh,past,next])t?.dispose();main=gloom=fresh=past=next=null;count=0;}
 function draw(material,target){quad.material=material;renderer.setRenderTarget(target);renderer.render(flat,plain);}
 const drawn={calls:0,triangles:0};
 function shoot(scene,camera){
  renderer.setRenderTarget(main);renderer.render(scene,camera);
  drawn.calls=renderer.info.render.calls;drawn.triangles=renderer.info.render.triangles;
 }
 function compose(camera,target,material){
  const e=camera.projectionMatrix.elements,on=shading&&!!gloom;
  range.value.set(camera.near,camera.far);
  if(on){
   const u=shade.uniforms;u.depth.value=main.depthTexture;u.lens.value.set(1/e[0],1/e[5],e[8],e[9]);u.texel.value.set(1/gloom.width,1/gloom.height);
   u.turn.value=count*.61803;draw(shade,gloom);
   looks.shade.value=gloom.texture;looks.texel.value.set(1/gloom.width,1/gloom.height);
  }
  looks.strength.value=on?1:0;looks.view.value=main.texture;looks.depth.value=main.depthTexture;
  draw(material,target);
 }
 return {
  // One view straight into a target, for the time crossing. Depth comes along.
  into(target,scene,camera){prepare();count=0;main.isMainView=false;shoot(scene,camera);main.isMainView=true;compose(camera,target,keep);},
  render(scene,camera){
   prepare();
   const still=half&&main.width*main.height<6e6&&seen.equals(camera.matrixWorld)&&lensSeen.equals(camera.projectionMatrix);
   seen.copy(camera.matrixWorld);lensSeen.copy(camera.projectionMatrix);
   if(!still){count=0;shoot(scene,camera);compose(camera,null,show);return;}
   if(!fresh){
    const w=main.width,h=main.height;
    fresh=new T.WebGLRenderTarget(w,h,{depthBuffer:false});
    [past,next]=[0,1].map(()=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthBuffer:false}));
   }
   const e=camera.projectionMatrix.elements,k=count%STILL_FRAMES+1,x=(halton(k,2)-.5)*2/main.width,y=(halton(k,3)-.5)*2/main.height;
   e[8]+=x;e[9]+=y;
   try{shoot(scene,camera);compose(camera,fresh,show);}
   finally{camera.projectionMatrix.copy(lensSeen);}
   const u=settle.uniforms;u.fresh.value=fresh.texture;u.past.value=past.texture;u.texel.value.set(1/main.width,1/main.height);u.part.value=1/Math.min(count+1,STILL_FRAMES);
   draw(settle,next);[past,next]=[next,past];count++;
   copy.uniforms.view.value=past.texture;draw(copy,null);
  },
  // True until the resting picture is complete.
  settling:()=>half&&!!main&&main.width*main.height<6e6&&count<STILL_FRAMES,
  drawn:()=>drawn,
  shade(on){shading=on;},
  stats:()=>({count,width:main?.width||0,height:main?.height||0,shading:shading&&!!gloom}),
  dispose(){dropTargets();quad.geometry.dispose();for(const m of [shade,show,keep,settle,copy])m.dispose();}
 };
}
