import * as T from 'three'
import {person,translucent} from './people.js'
import {hiding} from './events.js'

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
  const red=new T.Mesh(new T.SphereGeometry(.052),new T.MeshBasicMaterial({color:0xff3212}))
  const point=new T.PointLight(0xff260c,1.6,1.9)
  red.add(point);parent.add(red)
  return (st,cam,t,dt,guests)=>{
    const chase=st.chase
    red.visible=false
    vale.group.visible=st.arrival
    const mary=guests[0].group
    mary.rotation.y=0
    mary.position.set(.25,0,4)
    if(!chase){vale.animate(t,false);return}
    const {round:r,yaw,peek,found,rescue}=chase
    if(chase.first)chase.run=Math.min(1,chase.run+dt*.6)
    const u=chase.run
    const [x,z]=hiding[r-1]
    const [a,b]=r===1?[-.43,-4.7]:hiding[r-2]
    const body=vale.group
    const run=u<1
    const k=peek&&u>.32&&u<.7?.32:peek&&u>=.7?.32+.68*(u-.7)/.3:u
    body.position.set(run?a+(x-a)*k+Math.sin(Math.PI*k)*(peek?.53:-.21):x,run?0:r===4?-.552:-.43,b+(z-b)*k)
    body.rotation.y=run?Math.atan2(x-a,z-b):Math.atan2(-x,2.2-z)
    vale.animate(t,run,run?'':r===4?'hug':'duck')
    const dark=r===4&&rescue==null
    body.visible=!dark&&!st.focus
    if(r===3){
      mary.position.set(.29,0,4.4)
      mary.rotation.y=Math.PI
    }
    cam.position.set(0,1.24,2.2)
    cam.rotation.set(-.24,yaw,0,'YXZ')
    if(run){
      cam.position.z=Math.max(2.2,body.position.z+1.66)
      cam.lookAt(body.position.x*.74,.88,body.position.z)
    }else if(found){
      cam.position.set(0,.67,r===3?2.7:z+1.15)
      cam.lookAt(x,.55,z)
    }else if(rescue!=null){
      cam.position.z=2.2-6.8*Math.min(1,rescue*1.36)
      cam.lookAt(-.33,.48,-6.9)
      red.visible=rescue<.97
      red.position.set(-.25+.58*rescue,.35,-6.39-1.34*rescue)
      if(st.black)point.intensity=2.8
    }else if(r===2)cam.position.y=.77
    if(st.burst>0){
      st.flash.position.copy(cam.position)
      st.flash.intensity=13
      st.burst-=dt
    }
  }
}
