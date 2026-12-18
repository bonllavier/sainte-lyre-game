import * as T from 'three'
import {person,translucent} from './people.js'
import {ribbon} from './scarf.js'
import {halo} from './materials.js'

// Short inserts share the station, with separate actors for reflections and the stove.
const smooth=T.MathUtils.smoothstep
export function winterScenes(){
  const world=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.025,100)
  const night=new T.Color(0x162942)
  const fog=new T.FogExp2(0x253d5a,.043)
  const group=()=>{const g=new T.Group();world.add(g);return g}
  const platform=group(),bench=group(),village=group(),stop=group(),glass=group()
  const cube=new T.BoxGeometry(),materials=new Map()
  function box(g,color,x,y,z,w,h,d){
    if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color}))
    const m=new T.Mesh(cube,materials.get(color))
    m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m)
    return m
  }
  const brass=0xe1ae65,wood=0x612d21,steel=0x172537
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
  }
  function bulb(g,x,y,z){
    box(g,brass,x,y,z,.2,.32,.21).material=new T.MeshBasicMaterial({color:0xffedbb})
    const light=new T.Sprite(new T.SpriteMaterial({map:halo,color:0xffb35a,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
    light.position.set(x,y,z+.14);light.scale.setScalar(2.4);g.add(light)
  }
  world.add(new T.HemisphereLight(0xcfe5ff,0x957883,1.1))
  const sun=new T.DirectionalLight(0xffddac,1.42)
  sun.position.set(-2,5,4);world.add(sun)
  const key=new T.PointLight(0xffaa56,4,6)
  world.add(key)
  box(platform,0xacbdd1,0,-.15,5,60,.29,85)
  for(let j=-3;j<7;j++){
    const z=j*6
    box(platform,steel,-2,1.55,z,.075,3.1,.075)
    box(platform,steel,-2,3.13,z,.42,.07,.42)
    bulb(platform,-2,2.94,z)
    box(platform,steel,2.4,.04,z,.08,.09,6)
    box(platform,steel,3.9,.04,z,.08,.09,6)
    for(let k=0;k<8;k++)box(platform,0x65473a,3.15,.008,z+k*.75-3,2.3,.025,.21)
  }
  for(let j=0;j<24;j++){
    const z=(j%12)*5-21,x=j<12?-9:10
    box(platform,0x4b3532,x,1.7,z,4,3.6,4)
    for(const h of [1,2.6])for(const dz of [-1,1]){
      const w=box(platform,brass,x*.77,h,z+dz,.22,.81,.75)
      w.material=new T.MeshBasicMaterial({color:0xffbd76})
    }
    const roof=new T.Mesh(new T.ConeGeometry(3.6,2,4),materials.get(0xacbdd1))
    roof.rotation.y=Math.PI/4;roof.position.set(x,4.45,z);platform.add(roof)
  }
  const grove=group()
  const cone=new T.LatheGeometry([new T.Vector2(0,-.48),new T.Vector2(.97,-.46),new T.Vector2(.55,-.23),new T.Vector2(.78,-.28),new T.Vector2(.32,.05),new T.Vector2(.55,-.015),new T.Vector2(0,.54)],11)
  for(let i=0;i<44;i++){
    const h=4+Math.sin(i*3.4)*1.32
    for(let j=0;j<2;j++){
      const pine=new T.Mesh(cone,j===1?materials.get(0xacbdd1):materials.get(steel))
      pine.scale.set(h*.3-j*.11,h*.97,h*.3-j*.11)
      pine.position.set(i%22*2-21,h*(.46+.045*j),-7-4*Math.floor(i/22)-Math.cos(i)*2)
      grove.add(pine)
    }
  }
  const flakes=new T.BufferGeometry()
  flakes.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:7500},()=>Math.random()*14-7),3))
  const snow=new T.Points(flakes,new T.PointsMaterial({map:halo,size:.066,transparent:true,depthWrite:false}))
  world.add(snow)
  for(const x of [-.8,.8]){
    box(bench,steel,x,.245,0,.088,.49,.46)
    box(bench,steel,x,.72,.28,.074,.8,.08)
  }
  for(let j=0;j<4;j++){
    box(bench,wood,0,.49,j*.14-.21,2.1,.06,.134)
    box(bench,wood,0,.673+j*.132,.28,2.1,.126,.06)
  }
  sign(bench,['Que personne ne reste sur le quai.','Que nadie se quede en el andén.'],0,.886,.316,1.18,.265)
  const cloth=ribbon(bench)
  const companion=person(bench,.42,0,'player')
  companion.group.rotation.y=Math.PI;companion.group.position.y=-.34
  const seated=person(bench,-.39,0,'guide')
  seated.group.rotation.y=Math.PI;seated.group.position.y=-.34
  seated.head.getObjectByName('cap').visible=false
  seated.lantern.material.color.set(0x282224)
  sign(stop,['LES SAPINS'],0,2.3,-1.5,2.6,.63)
  for(const x of [-1,1])box(stop,steel,x,1,-1.54,.076,2,.076)
  const mary=person(stop,-.57,0,'author'),mum=person(stop,.49,0,'clerk'),vale=person(stop,0,.5,'child')
  box(mary.arms[0],0xffefbc,0,-.65,.135,.215,.32,.053)
  box(mum.arms[1],wood,0,-.81,.12,.38,.36,.26)
  const opa=person(village,0,0,'king'),girl=person(village,0,0,'grandchild')
  const seat=box(village,wood,-.33,.45,0,1.38,.085,.53)
  const me=person(glass,-.32,.3,'player'),other=person(glass,.33,-.36,'guide')
  me.scarf.visible=false
  translucent(me.group,.68);translucent(other.group,.37)
  for(const x of [-1.14,1.14])box(glass,wood,x,1.33,.52,.13,2.3,.1)
  for(const y of [.52,2.1])box(glass,wood,0,y,.52,2.36,.125,.1)
  for(const x of [-.31,.31])box(glass,0x142b2a,x,1.09,-.85,.58,1,.19)
  sign(glass,['12'],.36,1.49,-.75,.2,.093)
  const street=new T.TextureLoader().load(import.meta.env.BASE_URL+'calle.webp')
  const waitingRoom=new T.TextureLoader().load(import.meta.env.BASE_URL+'recuerdos/4.webp')
  street.colorSpace=waitingRoom.colorSpace=T.SRGBColorSpace
  return (renderer,aspect,f,now,dt)=>{
    f.age=(f.age||0)+dt
    const {type,i}=f,t=f.t??f.age
    const outside=type!=='glass'
    platform.visible=outside
    bench.visible=type==='bench'
    stop.visible=type==='sapins'
    village.visible=type==='town'||type==='waiting'
    glass.visible=type==='glass'
    grove.visible=snow.visible=true
    grove.position.x=0
    if(glass.visible||type==='sapins'&&i>5){
      const shift=glass.visible?now*3:smooth(t,0,6)*9
      grove.children.forEach((tree,k)=>{tree.position.x=(Math.floor(k/2)%22*2+shift)%44-21})
    }else grove.children.forEach((tree,k)=>{tree.position.x=Math.floor(k/2)%22*2-21})
    world.background=night
    if(village.visible){
      const background=type==='waiting'?waitingRoom:street
      if(background.image)world.background=background
      platform.visible=grove.visible=false
      snow.visible=type!=='waiting'
    }
    world.fog=outside?fog:null
    key.position.set(-.81,2.15,1.12);key.intensity=outside?5:1.35
    cam.aspect=aspect;cam.fov=aspect<1?66:48;cam.updateProjectionMatrix()
    const aim=(x,y,z,a,b,c)=>{cam.position.set(x,y,z);cam.lookAt(a,b,c)}
    if(bench.visible){
      seated.group.visible=type==='bench'
      const seconds=f.still||matchMedia('(prefers-reduced-motion: reduce)').matches&&f.wrap?3:t
      const lift=f.wrap?smooth(seconds,.22,1.94):0
      companion.group.visible=!!f.sat
      companion.scarf.visible=lift>.94
      // The tip falls over the backrest. Keep it to one side of the inscription.
      cloth(lift<.98&&((u,w)=>{
        const x=(f.sat?.055:.8)+w
        const y=1.16-Math.abs(u-.55)*(u<.55?1.12:.84)
        const z=.29+.095*Math.tanh((u-.55)*30)
        const arch=Math.sin(Math.PI*u)
        return [T.MathUtils.lerp(x,.41+.16*Math.cos(u*Math.PI),lift),
          T.MathUtils.lerp(y,.72+.46*arch,lift)+Math.sin(lift*Math.PI)*.1,
          T.MathUtils.lerp(z,.045-.18*u,lift)]
      }))
      companion.animate(now,false,'sleep');companion.head.rotation.x=.04
      seated.animate(now,false,'sleep');seated.head.rotation.x=.08
      seated.arms[1].rotation.x=-.16
      seated.group.rotation.y=Math.PI-(f.wrap?.68:0)
      companion.group.rotation.y=Math.PI+(f.wrap?.35:0)
      if(f.wrap){
        const reach=smooth(seconds,0,.5)-smooth(seconds,1.86,2.64)
        seated.head.rotation.y=-.37
        companion.head.rotation.y=.41
        companion.head.rotation.x=.3*reach
        seated.arms[0].rotation.z=-reach*(.67+1.12*lift)
        seated.arms[0].rotation.x=-.61+.46*lift
      }
      const z=(aspect<1?2.14:1.65)+30*(1-smooth(t,0,40))
      if(f.wrap)aim(.09,1.26,aspect<1?-1.94:-1.64,.06,.89,0)
      else if(f.sat)aim(-.52,1.61,aspect<1?2.47:1.84,.06,.87,0)
      else aim(.15,1.54+.018*Math.sin(8*t),z,0,.93,0)
    }
    stop.position.x=stop.visible&&i>5?smooth(t,.8,6)*9:0
    if(stop.visible){
      mary.animate(now,false);mum.animate(now,false);vale.animate(now,false)
      mary.arms[0].rotation.z=i>=5?-2.54:-.1
      vale.group.visible=mum.group.visible=i>5
      vale.arms[0].rotation.z=-2.67
      aim(0,1.42,i>5?1.67:3.24,0,i>5?.97:1.24,0)
    }
    if(village.visible){
      companion.group.visible=false
      const waiting=type==='waiting',go=smooth(t,27,35),run=smooth(t,17,21)
      seat.visible=waiting;girl.group.visible=!waiting
      opa.group.position.set(-.34,waiting?-.34:0,-go*5)
      girl.group.position.set(.25+3*(1-run),0,-go*5)
      opa.group.rotation.y=waiting?0:1.2+go*1.94
      girl.group.rotation.y=-1.36-go*1.78
      opa.animate(now,go>0,waiting?'sleep':'')
      girl.animate(now,run<1||go>0)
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
