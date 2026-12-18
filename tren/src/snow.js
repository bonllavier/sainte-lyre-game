// Screen-space snowfall stays in front of the coaches even as they pass the
// camera. It also runs on the painted cover while WebGL is loading or unavailable.
export function snowfall(cover){
  const canvas=document.createElement('canvas')
  canvas.className='coverSnow'
  canvas.setAttribute('aria-hidden','true')
  cover.prepend(canvas)
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  const flakes=[]
  let w,h,frame,last
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  // A diffuse halo keeps the nearest flakes soft against the dark forest.
  const flake=document.createElement('canvas')
  flake.width=flake.height=32
  const paint=flake.getContext('2d')
  const light=paint.createRadialGradient(16,16,0,16,16,16)
  light.addColorStop(0,'#fff')
  light.addColorStop(.37,'#f2faffef')
  light.addColorStop(.66,'#d9edff81')
  light.addColorStop(1,'#c3e0ff00')
  paint.fillStyle=light
  paint.fillRect(0,0,32,32)

  function resize(){
    w=cover.clientWidth;h=cover.clientHeight
    const dpr=Math.min(devicePixelRatio,1.6,2100/w)
    canvas.width=Math.round(w*dpr)
    canvas.height=Math.round(h*dpr)
    ctx.setTransform(dpr,0,0,dpr,0,0)
    flakes.length=0
    for(let i=0;i<Math.min(1450,w*h/1230);i++){
      const depth=Math.random()**2
      flakes.push({x:Math.random()*(w+48)-24,y:Math.random()*(h+24)-12,
        size:1.75+depth*5.6,alpha:.42+.43*depth,phase:Math.random()*6.28,
        fall:(31+depth*95)*(.83+Math.random()*.34)})
    }
  }
  function draw(now){
    frame=requestAnimationFrame(draw)
    if(last!=null&&now-last<32)return
    const dt=last==null?0:Math.min(.1,(now-last)/1000)*(reduced.matches?.28:1)
    last=now
    ctx.clearRect(0,0,w,h)
    for(const f of flakes){
      f.phase+=dt*(.56+f.size*.066)
      f.x+=dt*f.fall*(.19+.26*Math.sin(f.phase))
      f.y+=dt*f.fall
      if(f.y>h+12){f.y=-12;f.x=Math.random()*(w+48)-24}
      if(f.x>w+24)f.x-=w+48
      if(f.x< -24)f.x+=w+48
      ctx.globalAlpha=f.alpha*(.85+.15*Math.cos(f.phase*2))
      ctx.drawImage(flake,f.x,f.y,f.size,f.size*1.1)
    }
  }
  function sync(){
    cancelAnimationFrame(frame)
    last=null
    if(cover.hidden||document.hidden)return
    if(w!==cover.clientWidth||h!==cover.clientHeight)resize()
    frame=requestAnimationFrame(draw)
  }
  new ResizeObserver(sync).observe(cover)
  new MutationObserver(sync).observe(cover,{attributes:true,attributeFilter:['hidden']})
  document.addEventListener('visibilitychange',sync)
  sync()
}
