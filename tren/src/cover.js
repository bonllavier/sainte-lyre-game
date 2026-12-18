import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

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
const cabLength=11.4,carLength=12.5,count=7
const speed=3.16

function flareMap(){
  const c=document.createElement('canvas')
  c.width=c.height=128
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [r,c] of [[0,'#fffce5'],[.07,'#ffde97'],[.19,'#ff962081'],[.48,'#ff79132a'],[1,'#ff771000']])g.addColorStop(r,c)
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
  return new T.CanvasTexture(c)
}

function vehicle(engine,images,flare){
  const root=new T.Group(),groups=new Map()
  const length=(engine?cabLength:carLength)-.32,front=length/2
  const paint=color=>new T.MeshStandardMaterial({color,metalness:.18,roughness:.64})
  const iron=paint(0x252733),brass=paint(0x966437),snow=paint(0x9db4d3),wine=paint(0x491924)
  const side=new T.MeshBasicMaterial({map:engine?images.engine:images.coach,side:T.DoubleSide})
  const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,10),wheel=new T.CylinderGeometry(.38,.38,.17,24)
  const axis=new T.Vector3(0,1,0)
  function batch(geometry,mat,x,y,z,w=1,h=1,d=1,q){
    const geo=geometry.clone()
    geo.scale(w,h,d)
    if(q)geo.applyQuaternion(q)
    geo.translate(x,y,z)
    if(!groups.has(mat))groups.set(mat,[])
    groups.get(mat).push(geo)
  }
  const box=(m,...args)=>batch(cube,m,...args)
  function line(m,a,b,r){
    const start=new T.Vector3(...a),v=new T.Vector3(...b).sub(start)
    const mid=start.addScaledVector(v,.5)
    batch(rod,m,...mid.toArray(),r,v.length(),r,new T.Quaternion().setFromUnitVectors(axis,v.normalize()))
  }
  const shadow=new T.Mesh(new T.PlaneGeometry(3.06,length+.17),new T.MeshBasicMaterial({
    color:0x030713,transparent:true,opacity:.74,depthWrite:false
  }))
  shadow.rotation.x=-Math.PI/2
  shadow.position.y=.012
  root.add(shadow)
  // Recessed bogies with separate axles, hubs and suspension.
  box(iron,0,.83,0,2.74,.31,length)
  box(iron,0,.57,0,1.97,.45,length*.44)
  for(const dir of [-1,1]){
    const pivot=dir*(front-1.98)
    box(iron,0,.61,pivot,2.23,.31,3.54)
    for(const sign of [-1,1]){
      const z=pivot+sign*1.01
      for(const x of [-.89,.89]){
        batch(wheel,iron,x,.38,z,1,1,1,new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),Math.PI/2))
        line(brass,[x,.38,z],[1.18*x,.38,z],.116)
      }
    }
    box(iron,0,2,dir*(front+.07),1.78,2.65,.22)
    box(iron,0,.6,dir*(front+.15),.22,.16,.34)
  }
  box(wine,0,2.25,0,2.93,2.8,length)
  for(const sign of [-1,1]){
    const wall=new T.PlaneGeometry(length,2.85)
    wall.rotateY(sign*Math.PI/2)
    batch(wall,side,sign*1.47,2.25,0)
    box(brass,sign*1.478,.833,0,.032,.046,length)
    box(iron,sign*1.48,3.68,0,.048,.105,length)
    box(snow,sign*1.48,3.733,0,.044,.024,length)
    for(const z of [front-.17,.17-front]){
      line(brass,[sign*1.505,.96,z],[sign*1.505,2.32,z],.023)
      for(let j=0;j<3;j++)box(iron,sign*1.42,.45+j*.17,z,.26,.044,.41)
    }
  }
  // Snow-capped barrel roof.
  const roof=new T.CylinderGeometry(1,1,length,32,1,true,-Math.PI/2,Math.PI)
  roof.scale(1.49,1,.44);roof.rotateX(-Math.PI/2)
  batch(roof,snow,0,3.68,0)
  for(const z of [-front,front]){
    const cap=new T.CircleGeometry(1,24,0,Math.PI)
    cap.scale(1.49,.44,1)
    if(z<0)cap.rotateY(Math.PI)
    batch(cap,iron,0,3.68,z)
  }
  for(let z=1-front;z<front;z+=1.65){
    box(iron,0,4.13,z,.66,.087,.63)
    box(snow,0,4.18,z,.68,.028,.63)
  }
  if(engine){
    const face=new T.PlaneGeometry(3.03,3.96,32,20)
    const pos=face.attributes.position
    for(let j=0;j<pos.count;j++){
      const x=pos.getX(j)/1.515,y=pos.getY(j)/1.98
      pos.setZ(j,.205*(1-x*x)-.16*Math.max(y,0)**3)
      pos.setY(j,pos.getY(j)-.32*Math.pow(x,4)*Math.max(0,y)**5)
    }
    batch(face,new T.MeshBasicMaterial({map:images.front}),0,2.19,front+.25)
    box(iron,0,.35,front+.18,2.9,.23,.21)
    for(const x of [-.85,.85]){
      line(iron,[x,4,1.85],[x,4.27,1.85],.09)
      line(brass,[x,4.27,1.85],[x,4.8,.35],.029)
      line(brass,[x,4.8,.35],[x,5.4,2.12],.026)
      line(iron,[x,4.22,.22],[x,4.8,1.9],.024)
      line(iron,[x,4.8,1.9],[x,5.4,2.12],.024)
    }
    line(iron,[-1.19,5.4,2.12],[1.19,5.4,2.12],.044)
    for(const [x,y] of [[0,3.7],[-.88,1.66],[.88,1.66]]){
      const glow=new T.Sprite(new T.SpriteMaterial({map:flare,blending:T.AdditiveBlending,depthWrite:false}))
      glow.position.set(x,y,front+.51)
      glow.scale.setScalar(x?1.56:2.12);root.add(glow)
    }
    const beam=new T.Mesh(new T.PlaneGeometry(6,12),new T.MeshBasicMaterial({map:flare,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.62}))
    beam.rotation.x=-Math.PI/2;beam.position.set(0,.05,front+2.78);root.add(beam)
    const spill=beam.clone()
    spill.material=beam.material.clone()
    spill.material.opacity=.33
    spill.material.color.setHex(0xff883f)
    spill.scale.set(1.22,.52,1)
    spill.position.set(-1.27,.06,front+1.8)
    root.add(spill)
  }
  for(const [material,parts] of groups){
    root.add(new T.Mesh(mergeGeometries(parts),material))
    parts.forEach(p=>p.dispose())
  }
  return root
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
