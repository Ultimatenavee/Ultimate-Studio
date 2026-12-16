const params = new URLSearchParams(location.search)

export const isMobile =
  params.get('mobile') === '1' ||
  (typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches) ||
  /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

export const forceNoBC = params.get('nobc') === '1'

// Both diagnostic presets use the same instrumentation. Only shadow size varies.
const profile=params.get('gpuTest')
export const gpuTest=profile==='low'||profile==='normal'?profile:null
export const shadowLimit=isMobile||gpuTest==='low'?4096:8192
