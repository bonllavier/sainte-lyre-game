import {quayWalkers} from './quayWalkers.js'
import * as T from 'three'
import {stationQuay} from './quai.js'
import {person} from './people.js'
import {sleeve} from './sleeve.js'
import {ribbon} from './scarf.js'
import {halo} from './materials.js'

const {smoothstep:smooth,lerp:mix}=T.MathUtils
const {sin,cos,PI}=Math

function snowfall(root){
  const seeds=Float32Array.from({length:5100},()=>Math.random())
  const position=new T.BufferAttribute(new Float32Array(seeds.length),3)
  const geo=new T.BufferGeometry().setAttribute('position',position)
  const points=new T.Points(geo,new T.PointsMaterial({color:0xe1eaff,transparent:true,opacity:.68,size:.021,depthWrite:false}))
  points.frustumCulled=false
  root.add(points)
  return t=>{
    for(let i=0;i<seeds.length;i+=3){
      const x=seeds[i]*52-32,z=seeds[i+2]*18-8
      position.setXYZ(i/3,x+.4*sin(t*.64+z),T.MathUtils.euclideanModulo(seeds[i+1]*8-t*(.34+.21*seeds[i]),8),z+.33*sin(t*.51+x))
    }
    position.needsUpdate=true
  }
}

// Only Cecilia's breath condenses. Attach the origin to her mouth so the
// puffs stay in place as she leans forward or turns towards her companion.
export function breathe(actor){
  const c=document.createElement('canvas')
  c.width=c.height=64
  const ctx=c.getContext('2d'),gradient=ctx.createRadialGradient(32,32,0,32,32,32)
  gradient.addColorStop(0,'#f1f9ff');gradient.addColorStop(1,'#f1f9ff00')
  ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64)
  const map=new T.CanvasTexture(c)
  const mist=Array.from({length:6},()=>{
    const puff=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}))
    actor.head.add(puff)
    return puff
  })
  return (t,amount)=>mist.forEach((p,i)=>{
    const a=Math.max(0,((t+1)%4.15-i*.108)/2.24)
    p.position.set(.028+.059*sin(6*a+i)*a,.045+.21*a*a+.033*sin(4*i)*a,.135+.39*a)
    p.material.opacity=amount*.132*sin(PI*Math.min(a,1))**2
    p.scale.setScalar(.044+.241*a)
  })
}

export function benchScene(root,sign){
  const sky=stationQuay(root,sign)
  const walkers=quayWalkers(root)
  const fog=new T.FogExp2(0x21365b,.032)
  const flakes=snowfall(root)
  const seat=person(root,.388,.009,'guide')
  const ceci=person(root,-.422,.064,'player')
  const mist=breathe(ceci)
  const shadow=new T.MeshBasicMaterial({map:halo,color:0x0a1023,transparent:true,opacity:.95,depthWrite:false})
  const soles=[seat,ceci].map(()=>{
    const plane=new T.Mesh(new T.PlaneGeometry(.86,.82),shadow)
    root.add(plane)
    plane.rotation.x=-PI/2
    return plane
  })
  soles[0].position.set(seat.group.position.x,-.008,.49)
  const scarf=ribbon(root)
  const hands=[-1,1].map(side=>sleeve(seat,side,0x14344a,false))
  const palms=[-1,1].map(side=>sleeve(ceci,side,0x802732,false))
  ceci.head.getObjectByName('beret').visible=false
  const cap=seat.head.getObjectByName('cap')
  seat.group.add(cap)
  cap.position.set(0,.756,.248)
  seat.handle.visible=false
  const ticket=new T.Mesh(new T.BoxGeometry(.175,.086,.006),new T.MeshLambertMaterial({color:0xfac986}))
  seat.body.add(ticket)
  ticket.position.set(0,.168,.352);ticket.rotation.x=-.74
  const stationLight=new T.PointLight(0xffad55,6,5.5)
  stationLight.position.set(.36,2.08,-1.84);root.add(stationLight)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const path=new T.CatmullRomCurve3([
    [-30,1.56,.36],[-26,1.55,.56],[-21.8,1.56,.51],[-17.7,1.56,.31],[-13.4,1.55,.25],
    [-9.25,1.56,.11],[-5.45,1.54,-.38],[-2.16,1.49,-1.54],[-.29,1.24,-1.88]
  ].map(v=>new T.Vector3(...v)))

  // Lower the hips round the knees, keeping the soles against the paving.
  function settle(actor,a){
    const fold=a*1.36
    actor.group.position.y=.39*(cos(fold)-1)
    actor.group.position.z=.444-.39*sin(fold)
    for(let j=0;j<2;j++){
      actor.legs[j].rotation.x=-fold
      actor.knees[j].rotation.x=fold
    }
  }
  return (cam,key,sun,fill,f,t,now)=>{
    const still=reduced.matches
    const sat=!!f.sat,wrap=!!f.wrap
    const entry=f.enter&&!still?t:4
    const seconds=wrap?(f.still||still?4:t):0
    const recognition=f.reveal?(still?1:smooth(t,.1,1.55)):0
    const turn=smooth(seconds,0,1.27)
    const lift=smooth(seconds,.45,2.12)
    const reach=smooth(seconds,0,.65)-smooth(seconds,2.11,3.12)
    const step=smooth(entry,0,1.6)
    const sit=smooth(entry,1.54,2.84)
    const pose=smooth(entry,.2,3.35)
    seat.animate(now,false)
    settle(seat,1)
    seat.body.rotation.y=-.56*turn-.342*recognition
    seat.head.rotation.y=.63*(1-turn)+.024*sin(now*.64)-.53*turn-1.38*recognition
    seat.head.rotation.x=.092+.02*sin(now*1.17)+.135*reach
    seat.body.rotation.x=.045+.085*reach
    seat.body.rotation.z=.273*reach
    ticket.visible=!wrap
    hands[1](.103+.013*turn,.15-.16*turn,.338)
    // Her hand follows the near end of the scarf from the backrest to
    // Cecilia's shoulder. Express the grip in the turning torso's coordinates.
    const grip=seat.body.worldToLocal(new T.Vector3(mix(-.016,-.269,lift),.961+.143*sin(PI*lift)+.06*lift,mix(-.223,.16,lift)))
    hands[0](mix(-.102,grip.x,reach),mix(.15-.105*turn,grip.y,reach),mix(.338,grip.z,reach),.71*reach)

    ceci.group.visible=sat
    ceci.scarf.visible=lift>.93
    ceci.animate(now,step<1)
    ceci.group.position.x=-1.88+1.458*step
    ceci.group.position.z=.444+.15*sin(PI*step)
    ceci.group.rotation.y=1.43*(1-smooth(entry,.51,1.7))
    if(sit>0)settle(ceci,sit)
    const lean=sin(PI*smooth(entry,1.28,3.06))
    ceci.body.rotation.x=.38*lean+.078*sit+.087*reach
    ceci.body.rotation.z=-.122*reach
    ceci.body.rotation.y+=.21*pose+.29*turn
    ceci.head.rotation.y=.39*pose+.188*recognition+.18*turn+.056*sin(now*.75)
    ceci.head.rotation.x=.19*lean+.025+.16*reach+.018*cos(now*2)
    for(let j=0;j<2;j++){
      const side=j?1:-1
      palms[j](side*mix(.23,.082,sit),mix(-.16,.026,sit),.13+.15*sit+side*.08*sin(entry*10)*(1-step))
    }
    soles[1].visible=sat
    soles[1].position.set(ceci.group.position.x,-.008,.49+.15*sin(PI*step))
    mist(now,sat?sit:0)
    // From the slats to the collar. The two free ends hang below the loop.
    scarf(lift<.96&&((u,w)=>{
      const x=-.022+w+.009*sin(8*u)
      const y=Math.max(.486,.989-Math.abs(u-.75)*(u<.75?.91:.425))
      const z=-.31-.094*Math.tanh((u-.75)*35)+.43*(1-smooth(u,0,.22))
      const a=1.66*PI*(smooth(u,.24,.76)-.5)
      return [mix(x,-.38+.154*sin(a)+w*cos(a),lift),
        mix(y,1.02-.34*(1-smooth(u,0,.27)+smooth(u,.73,1)),lift)+.161*sin(lift*PI),
        mix(z,.105-.16*cos(a)-w*sin(a),lift)]
    }))

    const portrait=cam.aspect<1
    const widen=portrait?Math.min(1.18,1/cam.aspect-1):0
    const walk=sat?1:Math.min(t/f.duration,1)
    const close=smooth(walk,.72,1)
    cam.fov=(sat?46:51-5*close)+widen*19
    cam.updateProjectionMatrix()
    const eye=path.getPoint(walk)
    const motion=still?0:sin(PI*smooth(walk,0,1))
    eye.y+=motion*.015*sin(t*PI*3.1)
    eye.z+=motion*.03*sin(t*PI*1.55)-widen*.85*close
    if(wrap){
      cam.position.set(-.27+.27*smooth(seconds,0,3.3),1.293,1.99+widen*1.25)
      cam.lookAt(0,.956,0)
    }else if(f.reveal){
      cam.position.set(mix(-1.098-widen*.76,-.075,recognition),mix(1.33,1.222,recognition),mix(1.83+widen*1.28,1.64+widen*1.29,recognition))
      cam.lookAt(-.014,.927+.049*recognition,.055)
    }else if(sat){
      cam.position.set(mix(eye.x,-1.098-widen*.76,pose)-1.23*sin(PI*pose),mix(eye.y,1.33,pose)+.18*sin(PI*pose),mix(eye.z,1.83+widen*1.28,pose))
      cam.lookAt(-.014,.84+.087*pose+.233*sin(PI*pose),.055*pose)
    }else{
      cam.position.copy(eye)
      cam.lookAt(0,1.16-.32*close,0)
    }
    key.position.set(.63,2.03,1.27);key.intensity=4.45+recognition*1.75
    sun.intensity=.62;fill.intensity=1.36
    sky.position.copy(cam.position)
    walkers(f,t,eye)
    flakes(now)
    return fog
  }
}
