// A diffuse halo keeps the nearest flakes soft against the dark forest.
function snowCrystal(){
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
  return flake
}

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
  const flake=snowCrystal()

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

// Only a few nearby crystals catch the lantern. Prepaint the soft spectral
// fringe and the fine cross of light once, rather than blurring the whole shot.
function prism(){
  const sprite=document.createElement('canvas')
  sprite.width=sprite.height=128
  const g=sprite.getContext('2d')
  g.translate(64,64)
  const halo=g.createRadialGradient(0,0,0,0,0,64)
  for(const [at,color] of [[0,'#fffef6'],[.09,'#fff6dfe6'],[.22,'#ffc69761'],[.38,'#ffe4b218'],
    [.48,'#be9aff24'],[.54,'#82cbff50'],[.59,'#97ffdc51'],[.64,'#ffdf8455'],[.7,'#ff8f9a3e'],[1,'#ef95de00']]){
    halo.addColorStop(at,color)
  }
  g.fillStyle=halo
  g.fillRect(-64,-64,128,128)
  g.rotate(-.24)
  for(const length of [60,37]){
    const ray=g.createLinearGradient(-length,0,length,0)
    ray.addColorStop(0,'#87e7ff00')
    ray.addColorStop(.32,'#b9e8ff80')
    ray.addColorStop(.5,'white')
    ray.addColorStop(.68,'#ffe4a580')
    ray.addColorStop(1,'#ff99af00')
    g.fillStyle=ray
    g.beginPath()
    g.ellipse(0,0,length,2.2,0,0,2*Math.PI)
    g.fill()
    g.rotate(Math.PI/2)
  }
  return sprite
}

// Both bench paintings share the same snow, even when dialogue replaces #view's children.
const snowScenes={mano:'medium',llegada:'medium','sainte-lyre':'medium',
  'banco-encuentro':'bench',banco:'bench',calle:'light'}

export function illustrationSnow(view){
  const canvas=document.createElement('canvas')
  canvas.className='illustrationSnow'
  canvas.setAttribute('aria-hidden','true')
  canvas.hidden=true
  view.after(canvas)
  const ctx=canvas.getContext('2d')
  if(!ctx)return ()=>{}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const flake=snowCrystal()
  const flakes=[]
  let glint,mode,lightweight,w,h,scale,elapsed=0,age=0
  let dirty=true
  new ResizeObserver(()=>{dirty=true}).observe(canvas)

  function resize(low){
    dirty=false
    lightweight=low
    w=canvas.clientWidth
    h=canvas.clientHeight
    const ratio=Math.min(devicePixelRatio,low?1:1.6,(low?1280:2240)/Math.max(w,h))
    canvas.width=Math.round(w*ratio)
    canvas.height=Math.round(h*ratio)
    ctx.setTransform(ratio,0,0,ratio,0,0)
    scale=Math.max(.66,Math.min(1.5,Math.sqrt(w*h/1100000)))
    const density=mode==='medium'?300:150
    const count=Math.round(density*scale*(low ? .72 : 1))
    flakes.length=Math.min(count,flakes.length)
    while(flakes.length<count){
      const near=mode==='bench'&&flakes.length<7
      // The first close flake drifts down through the pool of lamplight.
      const underLamp=near&&!flakes.length
      const depth=near?1:Math.random()**2
      flakes.push({
        x:underLamp ? .51 : Math.random(),y:underLamp ? .05 : Math.random(),
        phase:underLamp ? 3.4 : Math.random()*Math.PI*2,depth,
        size:1.9+4.8*depth,fall:(.045+.09*depth)*(.78+Math.random()*.42)
      })
    }
  }

  return (name,dt,low)=>{
    const next=snowScenes[name]
    if(next!==mode){
      mode=next
      canvas.hidden=!mode
      flakes.length=0
      elapsed=age=0
      dirty=true
    }
    if(!mode)return
    elapsed+=Math.min(dt,.1)
    if(!dirty&&low===lightweight&&elapsed<1/(low?24:32))return
    if(dirty||low!==lightweight)resize(low)
    if(!w||!h)return
    const bench=mode==='bench'
    const step=elapsed*(reduced.matches ? .25 : bench ? .64 : 1)
    elapsed=0
    age+=step
    ctx.clearRect(0,0,w,h)
    // Coordinates in the original paintings, including the crop on wide screens.
    const imageW=Math.max(w,h*1672/941),imageH=imageW*941/1672
    for(let i=0;i<flakes.length;i++){
      const f=flakes[i]
      f.phase+=step*(.68+.5*f.depth)
      f.x+=step*f.fall*(.18+.35*Math.sin(f.phase))*h/w
      f.y+=step*f.fall
      if(f.y>1){f.y-=1;f.x=Math.random()}
      if(f.x>1)f.x-=1
      if(f.x<0)f.x+=1
      const x=f.x*(w+40)-20,y=f.y*(h+40)-20
      let alpha=(.47+.37*f.depth)*(.87+.13*Math.sin(f.phase))
      if(bench){
        // Feather the snowfall over both faces without leaving a hard cutout.
        const u=(x-w/2)/imageW+.5,v=(y-h/2)/imageH+.5
        const dx=Math.min(Math.abs(u-.345),Math.abs(u-.665))/.135
        const dy=(v-.30)/.245
        const clear=Math.min(1,Math.max(0,(dx*dx+dy*dy-.45)*1.2))
        alpha*=.12+.88*clear
        if(i<7&&!reduced.matches){
          const pulse=Math.max(0,Math.cos(age*(1.8-.09*i)+i*2.4-2.7))**5
          const lamp=Math.exp(-((u-.5)**2*70+(v-.18)**2*10))
          const light=pulse*clear*Math.min(1,age*2,(1-f.y)*9,f.y*9)
          if(light>.01){
            glint??=prism()
            const size=(36+18*light+14*lamp)*scale
            ctx.globalAlpha=light*(.64+.24*lamp)
            ctx.drawImage(glint,x-size/2,y-size/2,size,size)
            // Faint reflection along the optical axis, just inside the lens.
            ctx.globalAlpha*=.18
            ctx.drawImage(glint,x+(w/2-x)*.15-size*.28,y+(h/2-y)*.15-size*.28,size*.56,size*.56)
          }
        }
      }
      const size=f.size*scale
      ctx.globalAlpha=alpha
      ctx.drawImage(flake,x-size/2,y-size/2,size,size*1.1)
    }
  }
}
