// Use the actual Three renderer as the probe. Creating a throw-away context
// first can itself exhaust a browser's context limit.
export function createRenderer(make,options){
 try{return {renderer:make(options),reduced:false}}
 catch(first){
  if(!/webgl.*context|context.*webgl|context.*creat/i.test(first.message)&&first.name!=='SecurityError')throw first;
  try{
   const renderer=make({...options,antialias:false,powerPreference:'default',stencil:false,preserveDrawingBuffer:false});
   return {renderer,reduced:true};
  }catch(second){
   if(!/webgl.*context|context.*webgl|context.*creat/i.test(second.message)&&second.name!=='SecurityError')throw second;
   const error=new Error('WebGL 2 unavailable',{cause:second});
   error.code='GL_UNAVAILABLE';throw error;
  }
 }
}
