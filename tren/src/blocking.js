import * as T from 'three'
import {person,translucent} from './people.js'
import {hiding} from './events.js'

// Even against the door glass, the cap, glasses and hair must not give her away.
// Swap mesh references only. The original materials are shared with other actors.
function rescueShadow(guide){
  const black=new T.MeshBasicMaterial({color:0x000000,fog:false})
  const materials=new Map()
  guide.group.traverse(mesh=>{
    if(mesh.isMesh&&mesh.parent!==guide.handle)materials.set(mesh,mesh.material)
  })
  const features=guide.head.children.filter(child=>child.visible)
  const outline=new T.Mesh(new T.SphereGeometry(1,16,12),black)
  outline.scale.set(.107,.139,.125)
  outline.position.set(0,.084,0)
  outline.visible=false
  guide.head.add(outline)
  return active=>{
    if(outline.visible===active)return
    for(const [mesh,original] of materials)mesh.material=active?black:original
    for(const child of features)child.visible=!active
    outline.visible=active
  }
}

function rescueShot(k,cam,vale,guide,light,rim){
  const smooth=(a,b)=>T.MathUtils.smoothstep(k,a,b)
  const near=smooth(0,.5),rise=smooth(.5,.73),walk=smooth(.69,.98)
  const leave=1-smooth(.78,.97)
  const stride=Math.sin(walk*Math.PI*4)*Math.sin(walk*Math.PI)
  const close=smooth(.76,1)
  cam.position.set(.065*near,1.24-.38*near-.14*close,2.2-7.02*near-.55*close)
  cam.lookAt(-.08-.29*close,.57+.23*rise*leave+.04*close,-6.88)
  vale.head.rotation.set(.1-.32*near-.03*(1-leave),.76*leave,.06)
  // Hold her silhouette by the door until the cut back to the lit car.
  if(!rim)return
  guide.group.visible=true
  guide.group.position.set(.2+.11*rise-.21*walk,-.305*(1-rise),-6.87-.68*walk)
  guide.group.rotation.y=-1.28-.21*rise-1.53*walk
  guide.body.rotation.x=.24*(1-rise)
  guide.head.rotation.set(.36-.27*walk,.46*smooth(.32,.52)-.46*walk,.04)
  guide.arms[0].rotation.x=-.98*(1-rise)+.23*stride
  guide.arms[1].rotation.x=-.39+.34*rise-.07*stride
  for(let i=0;i<2;i++){
    const bend=.87*(1-rise)
    guide.legs[i].rotation.x=-bend+(i?1:-1)*.32*stride
    guide.knees[i].rotation.x=2*bend+.25*Math.max(0,(i?-1:1)*stride)
  }
  // Track the actual glass through the crouch and turn, even when paused.
  const glow=leave*(.78+.22*smooth(0,.16))
  guide.lantern.material.color.set(0xff4021).multiplyScalar(glow)
  guide.lantern.getWorldPosition(light.position)
  light.parent.worldToLocal(light.position)
  light.intensity=.82*glow
  // Keep the last reflection low on Vale as the lantern recedes.
  rim.position.set(-.38,1.02,-6.32)
  rim.color.set(0x9cbfff)
  rim.intensity=.85-.78*leave
}

export function staging(parent,room){
  if(room==='bridge'){
    const cast=['child','clerk','author','player','guide'].map((kind,i)=>{
      const actor=person(parent,[-.72,-.32,.19,1.13,-1.23][i],i===4?-4.46:-1.42,kind)
      if(i===4)translucent(actor.group,.44)
      return actor
    })
    return (st,cam,t)=>{
      const snap=st.groupPhoto
      cast.forEach((p,i)=>{
        p.group.visible=!!snap
        if(!snap)return
        const running=i===3&&snap.pose===undefined
        p.group.rotation.y=i===4?-1.85:0
        p.animate(t,running,i===0?'horns':snap.pose===0&&i===3?'hug':'')
        if(i===3){
          p.group.position.x=1.94-1.19*snap.progress
          p.group.position.y=0
          if(snap.pose!=null){
            p.group.position.x=[1.02,1.06,.75][snap.pose]
            p.group.position.y=snap.pose===0?-.66:0
            p.group.rotation.z=[.14,.31,0][snap.pose]
          }
        }
      })
      if(snap){
        cam.position.set(0,1.18,cam.aspect<1?2.48:1.16)
        cam.lookAt(0,1.21,-1.36)
      }
    }
  }
  if(room!=='night')return
  const vale=person(parent,0,-4,'child')
  const point=new T.PointLight(0xff5830,0,1.9)
  parent.add(point)
  let shadow
  return (st,cam,t,dt,guests,rim)=>{
    const chase=st.chase
    const guiding=st.black&&chase?.rescue!=null
    if(guiding)shadow??=rescueShadow(guests.find(actor=>actor.kind==='guide'))
    shadow?.(!!guiding)
    point.intensity=0
    vale.head.rotation.z=0
    vale.group.visible=st.arrival
    const mary=guests[0].group
    if(!chase){
      vale.group.position.set(0,0,-4)
      vale.group.rotation.y=0
      vale.animate(t,false)
      return
    }
    const {round:r,yaw,peek,found,rescue}=chase
    if(chase.first)chase.run=Math.min(1,chase.run+dt*.6)
    const u=chase.run
    const [x,z]=hiding[r-1]
    // Start the next dash where Vale emerged after the previous flash.
    const [a,b]=r===1?[-.43,-4.7]:r===3?[-.59,1.3]:hiding[r-2]
    const body=vale.group
    const run=u<1
    const k=peek&&u>.32&&u<.7?.32:peek&&u>=.7?.32+.68*(u-.7)/.3:u
    body.position.set(run?a+(x-a)*k+Math.sin(Math.PI*k)*(peek?.53:-.21):x,run?0:r===4?-.552:-.43,b+(z-b)*k)
    if(found){
      const peekOut=T.MathUtils.smoothstep(chase.reveal??1,0,1)
      if(r===2)body.position.x=T.MathUtils.lerp(x,-.59,peekOut)
      if(r===3)body.position.x=T.MathUtils.lerp(x,-.19,peekOut)
    }
    body.rotation.y=run?Math.atan2(x-a,z-b):Math.atan2(-body.position.x,2.2-z)
    vale.animate(t,run,run?'':r===4?'hug':'duck')
    const dark=r===4&&rescue==null
    body.visible=!dark&&!st.focus
    if(r===3){
      guests[0].animate(t,false)
      mary.position.set(.29,0,4.08)
      mary.rotation.y=Math.PI
    }
    cam.position.set(0,1.24,2.2)
    cam.rotation.set(-.24,yaw,0,'YXZ')
    if(run){
      cam.position.z=Math.max(2.2,body.position.z+1.66)
      cam.lookAt(body.position.x*.74,.88,body.position.z)
    }else if(found){
      if(r===3){
        cam.position.set(0,1.08,2.12)
        cam.lookAt(.05,.75,4.4)
      }else{
        cam.position.set(0,.67,z+(r===2?.75:1.15))
        cam.lookAt(body.position.x,.55,z)
      }
    }else if(rescue!=null){
      rescueShot(rescue,cam,vale,guests.find(actor=>actor.kind==='guide'),point,st.black?rim:null)
    }else if(r===2)cam.position.y=.77
    if(st.burst>0){
      st.flash.position.copy(cam.position)
      st.flash.intensity=13
      st.burst-=dt
    }
  }
}
