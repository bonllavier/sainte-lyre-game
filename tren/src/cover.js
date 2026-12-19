import * as T from 'three'
import {vehicle,cabLength,carLength} from './railVehicle.js'

// Survey points on the painted track, in an 880 × 495 frame. Back-project
// onto the track bed so the wheelbase stays constant through the bend.
const width=880,height=495,focal=650,horizon=279,eye=2
const path=new T.CatmullRomCurve3([
  [457,289],[434,293],[432,296],[452,300],[493,305],[539,310],
  [584,318],[630,329],[680,343],[735,363],[795,389],[860,420],
  [945,463],[1190,590],[1850,960]
].map(([u,v])=>new T.Vector3((u-width/2)*eye/(v-horizon),0,-focal*eye/(v-horizon))))
const span=path.getLength()
const exit=path.getPointAt(1), exitDirection=path.getTangentAt(1)
// Keep the leading coupling moving beyond the painted track while the rear
// is still in frame. Only the position and yaw change on a rigid carriage.
function rail(s){
  if(s>span)return exit.clone().addScaledVector(exitDirection,s-span)
  return path.getPointAt(Math.max(0,s/span))
}
const period=60
const count=7
const speed=3.16

function flareMap(){
  const c=document.createElement('canvas')
  c.width=c.height=128
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [r,c] of [[0,'#fffce5'],[.07,'#ffde97'],[.19,'#ff962081'],[.48,'#ff79132a'],[1,'#ff771000']])g.addColorStop(r,c)
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
  return new T.CanvasTexture(c)
}

export async function mountCover(cover){
  const loader=new T.TextureLoader()
  const images={}
  await Promise.all(['front','engine','coach'].map(async name=>{
    const tex=await loader.loadAsync(import.meta.env.BASE_URL+'cover/'+name+'.webp')
    tex.colorSpace=T.SRGBColorSpace
    tex.anisotropy=4
    images[name]=tex
  }))
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
  const canvas=renderer.domElement
  canvas.className='trainScene'
  canvas.setAttribute('aria-hidden','true')
  const scene=new T.Scene()
  const cam=new T.PerspectiveCamera(T.MathUtils.radToDeg(2*Math.atan(height/(2*focal))),width/height,.15,180)
  cam.position.y=eye
  const moon=new T.DirectionalLight(0xabcfff,1.32)
  moon.position.set(-2,4,-3)
  scene.add(moon,new T.HemisphereLight(0xa5c6f9,0x483e52,1.02))
  const flare=flareMap()
  const engine=vehicle(true,images,flare),coach=vehicle(false,images,flare)
  const cars=[engine,...Array.from({length:count},()=>coach.clone())]
  cars.forEach((car,i)=>{
    if(i)for(const mesh of car.children)mesh.material=mesh.material.clone()
    for(const mesh of car.children)mesh.userData.opacity=mesh.material.opacity
    scene.add(car)
  })
  let last=-Infinity,seconds=0,frameId,ready=false,lost=false
  function resize(){
    const w=cover.clientWidth,h=cover.clientHeight
    if(!w||!h)return
    const scale=Math.max(w/width,h/height)
    const cropW=w/scale,cropH=h/scale
    // Match the CSS background crop so the rails stay under the wheels.
    const align=w/h<.8?.83:w/h<1.5?.76:.5
    const left=(width-cropW)*align,top=(height-cropH)*.5
    cam.setViewOffset(width,height,left,top+height/2-horizon,cropW,cropH)
    cover.style.backgroundPosition=align*100+'% center'
    cover.style.backgroundSize=width*scale+'px '+height*scale+'px'
    renderer.setPixelRatio(Math.min(1.6,devicePixelRatio,2000/w))
    renderer.setSize(w,h,false)
  }
  function render(ms){
    if(cover.hidden||document.hidden||lost)return
    frameId=requestAnimationFrame(render)
    if(ms-last<1000/30-1)return
    // Fade the composited train, including its lights, only after the
    // envelope opens. A suspended tab must not skip the approach.
    if(Number.isFinite(last)&&!cover.classList.contains('unfold')){
      seconds=(seconds+(ms-last)/1000)%period
    }
    last=ms
    canvas.style.opacity=T.MathUtils.smoothstep(seconds,0,6)
    let head=span-77+seconds*speed
    for(const [index,car] of cars.entries()){
      const length=index?carLength:cabLength
      const tail=head-length
      const alpha=index?T.MathUtils.smoothstep(head,span-76,span-61):1
      car.visible=alpha>0&&tail<span
      if(car.visible){
        const a=rail(tail),b=rail(head)
        car.position.lerpVectors(a,b,.5)
        car.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)
        for(const mesh of car.children){
          const m=mesh.material
          if(!m.isSpriteMaterial&&m.blending!==T.AdditiveBlending)m.transparent=alpha<1||mesh.userData.opacity<1
          m.opacity=alpha*mesh.userData.opacity
        }
      }
      head=tail
    }
    renderer.render(scene,cam)
    if(!ready){
      cover.prepend(canvas)
      cover.classList.add('inMotion')
      ready=true
    }
  }
  function sync(){
    cancelAnimationFrame(frameId)
    last=-Infinity
    if(!cover.inert&&!cover.hidden&&!document.hidden&&!lost){
      resize()
      frameId=requestAnimationFrame(render)
    }
  }
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();lost=true;ready=false;canvas.hidden=true
    cover.classList.remove('inMotion');sync()
  })
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;canvas.hidden=false;sync()})
  new ResizeObserver(resize).observe(cover)
  new MutationObserver(sync).observe(cover,{attributes:true,attributeFilter:['hidden','inert']})
  document.addEventListener('visibilitychange',sync)
  sync()
}
