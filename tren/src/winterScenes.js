import {lesSapins} from './sapins.js'
import {firs} from './railwayArt.js'
import * as T from 'three'
import {person,translucent} from './people.js'
import {benchScene} from './bench.js'
import {halo} from './materials.js'

// Short inserts share the station, with separate actors for reflections and the stove.
const smooth=T.MathUtils.smoothstep
export function winterScenes(){
  const world=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.025,100)
  const night=new T.Color(0x162942)
  const fog=new T.FogExp2(0x253d5a,.043)
  const group=()=>{const g=new T.Group();world.add(g);return g}
  const bench=group(),village=group(),stop=group(),glass=group()
  const cube=new T.BoxGeometry(),materials=new Map()
  function box(g,color,x,y,z,w,h,d){
    if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color}))
    const m=new T.Mesh(cube,materials.get(color))
    m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m)
    return m
  }
  const brass=0xe1ae65,wood=0x612d21
  function sign(g,lines,x,y,z,w,h){
    const c=document.createElement('canvas');c.width=1024;c.height=256
    const ctx=c.getContext('2d')
    ctx.fillStyle=lines.length===1?'#142239':'#e2b479';ctx.fillRect(0,0,1024,256)
    ctx.fillStyle=ctx.strokeStyle=lines.length===1?'#f7eaca':'#412312'
    ctx.lineWidth=5;ctx.strokeRect(12,12,1000,232)
    ctx.textAlign='center'
    lines.forEach((line,i)=>{
      ctx.font=lines.length===1?'bold 116px Georgia':i?'italic 51px Georgia':'bold 58px Georgia'
      ctx.fillText(line,512,lines.length===1?166:106+i*78,938)
    })
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    const label=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
    label.position.set(x,y,z);g.add(label)
    return label
  }
  const lantern=new T.MeshBasicMaterial({color:0xffedbb})
  function bulb(g,x,y,z){
    box(g,brass,x,y,z,.2,.32,.21).material=lantern
    const light=new T.Sprite(new T.SpriteMaterial({map:halo,color:0xffb35a,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
    light.position.set(x,y,z+.14);light.scale.setScalar(2.4);g.add(light)
  }
  const fill=new T.HemisphereLight(0xcfe5ff,0x957883,1.1)
  world.add(fill)
  const sun=new T.DirectionalLight(0xffddac,1.42)
  sun.position.set(-2,5,4);world.add(sun)
  const key=new T.PointLight(0xffaa56,4,6)
  world.add(key)
  const grove=group()
  const trees=Array.from({length:44},(_,i)=>[i%22*2-21,-.27,-7-4*Math.floor(i/22)-Math.cos(i)*2,5.3+Math.sin(i*3.4)*1.32])
  const pines=firs(grove,trees)
  const trunk=new T.Matrix4()
  let lastShift=0
  const flakes=new T.BufferGeometry()
  flakes.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:7500},()=>Math.random()*14-7),3))
  const snow=new T.Points(flakes,new T.PointsMaterial({map:halo,size:.066,transparent:true,depthWrite:false}))
  world.add(snow)
  let quay,sapins
  const opa=person(village,0,0,'king'),girl=person(village,0,0,'grandchild')
  const seat=box(village,wood,-.33,.45,0,1.38,.085,.53)
  const me=person(glass,-.32,.3,'player'),other=person(glass,.33,-.36,'guide')
  me.scarf.visible=false
  translucent(me.group,.68);translucent(other.group,.37)
  for(const x of [-1.14,1.14])box(glass,wood,x,1.33,.52,.13,2.3,.1)
  for(const y of [.52,2.1])box(glass,wood,0,y,.52,2.36,.125,.1)
  // The seats are part of the reflection as well: faint like the people, so their
  // hard edges never cut through a translucent face. Seat 12's number sits above it, on the rack.
  const ghostSeat=new T.MeshStandardMaterial({color:0x142b2a,transparent:true,opacity:.4,depthWrite:false})
  for(const x of [-.31,.31])box(glass,0x142b2a,x,1.09,-.85,.58,1,.19).material=ghostSeat
  const plate=sign(glass,['12'],.31,1.92,-.75,.15,.07)
  plate.material.transparent=true;plate.material.opacity=.55;plate.material.depthWrite=false
  const street=new T.TextureLoader().load(import.meta.env.BASE_URL+'calle.webp')
  const waitingRoom=new T.TextureLoader().load(import.meta.env.BASE_URL+'recuerdos/4.webp')
  street.colorSpace=waitingRoom.colorSpace=T.SRGBColorSpace
  return (renderer,aspect,f,now,dt)=>{
    f.age=(f.age||0)+dt
    const {type,i}=f,t=f.t??f.age
    const outside=type!=='glass'
    bench.visible=type==='bench'
    stop.visible=type==='sapins'
    village.visible=type==='town'||type==='waiting'
    glass.visible=type==='glass'
    grove.visible=glass.visible
    // The street keeps the same light snowfall as the preceding illustration.
    snow.visible=!stop.visible&&!bench.visible&&!village.visible
    grove.position.x=0
    const shift=glass.visible?now*3:0
    if(shift!==lastShift){
      trees.forEach(([x,y,z,h],i)=>{
        pines.getMatrixAt(i,trunk)
        pines.setMatrixAt(i,trunk.setPosition((x+21+shift)%44-21,y+h*.5,z))
      })
      pines.instanceMatrix.needsUpdate=true
      lastShift=shift
    }
    world.background=night
    if(village.visible){
      const background=type==='waiting'?waitingRoom:street
      if(background.image)world.background=background
    }
    world.fog=outside?fog:null
    sun.intensity=1.42;fill.intensity=1.1
    key.position.set(-.81,2.15,1.12);key.intensity=outside?5:1.35
    cam.aspect=aspect;cam.fov=aspect<1?66:48;cam.updateProjectionMatrix()
    const aim=(x,y,z,a,b,c)=>{cam.position.set(x,y,z);cam.lookAt(a,b,c)}
    if(bench.visible){
      quay??=benchScene(bench,sign)
      world.fog=quay(cam,key,sun,fill,f,t,now)
    }
    if(stop.visible){
      sapins??=lesSapins(stop,{box,sign,bulb})
      const rolling=sapins(cam,key,f.shot,t,now,f.reduced)
      if(rolling&&f.onDeparture){
        f.onDeparture()
        f.onDeparture=null
      }
    }
    if(village.visible){
      const waiting=type==='waiting',go=smooth(t,27,35),run=smooth(t,17,21)
      seat.visible=waiting;girl.group.visible=!waiting
      opa.group.position.set(-.34,waiting?-.34:0,-go*5)
      girl.group.position.set(.25+3*(1-run),0,-go*5)
      opa.group.rotation.y=waiting?0:1.2+go*1.94
      girl.group.rotation.y=-1.36-go*1.78
      const walking=go>0&&go<1
      opa.animate(now,walking,waiting?'sleep':'')
      girl.animate(now,run<1||walking)
      girl.head.rotation.x=-.35
      opa.head.getObjectByName('crown').rotation.z=waiting?.19:0
      if(!waiting){opa.head.rotation.x=.2;opa.arms[0].rotation.z=-go*.21;girl.arms[1].rotation.z=.25*go}
      const x=aspect<1?0:waiting?2.06:-2.16
      aim(x,1.38,aspect<1?4.5:5.6,x,waiting?.86:1,0)
    }
    if(glass.visible){
      const walk=i>=14
      me.animate(now,false);other.animate(now,walk)
      me.head.rotation.y=.32;other.head.rotation.y=i>=4?-.42:.24
      other.head.getObjectByName('cap').visible=i>=10
      other.group.position.z=walk?-1-Math.min(4,t*1.2):-.36
      other.group.rotation.y=walk?Math.PI:0
      other.group.position.y=i<10?-.14:0
      other.arms[0].rotation.x=i===0||i===10?-2.62:-.1
      other.lantern.visible=i>=10
      aim(0,1.52,aspect<1?2.14:1.77,0,1.29,0)
    }
    snow.position.copy(cam.position);snow.position.y-=now*.46%3;snow.position.z-=glass.visible?8:4
    renderer.render(world,cam)
  }
}
