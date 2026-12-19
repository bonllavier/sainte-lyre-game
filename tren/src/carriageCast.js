import * as T from 'three'
import {person} from './people.js'

const {sin,cos,PI}=Math
const smooth=T.MathUtils.smoothstep
const turn=(t,start,end)=>smooth(t,start,start+.9)-smooth(t,end-.9,end)
const cast={
  coach:['guide','singer','king'],
  dining:['clerk','singer','child','guide'],
  night:['author','singer','guide'],
  music:['guide','man']
}

// All seats are local to their car, including during a door crossing. The
// actor's parent moves with the car and dialogue portraits stay independent.
export function carriageCast(parent,room){
  const guests=(cast[room]||[]).map(role=>person(parent,0,0,role))
  if(!guests.length)return {guests}
  const guide=guests.find(p=>p.kind==='guide')
  const stand=(actor,x,z,yaw)=>{
    actor.group.position.set(x,0,z)
    actor.group.rotation.y=yaw
  }
  function sit(actor,x,z,yaw,t){
    stand(actor,x,z,yaw)
    actor.animate(t,false,'sleep')
    actor.group.position.y=-.286
    actor.head.rotation.x=.09
    actor.arms[0].rotation.x=actor.arms[1].rotation.x=-.94
  }
  // The ferrule and light move together when the conductor sets it down.
  if(room==='music'||room==='dining'){
    parent.add(guide.handle)
    guide.handle.position.set(...(room==='music'?[.56,.854,-4.91]:[.58,.854,-4.82]))
  }
  let ticket
  if(room==='coach'){
    ticket=new T.Mesh(new T.BoxGeometry(.12,.064,.005),new T.MeshLambertMaterial({color:0xffdfae}))
    ticket.rotation.x=.44
    ticket.position.set(-.018,-.643,.127)
    guide.arms[0].add(ticket)
  }
  let pencil
  if(room==='night'){
    pencil=new T.Mesh(new T.CylinderGeometry(.006,.006,.193,6),new T.MeshLambertMaterial({color:0xc88c48}))
    // Attached to Mary's hand, even when the scene is viewed from the side.
    pencil.position.set(-.03,-.575,.12)
    pencil.rotation.x=1.23
    guests[0].arms[0].add(pencil)
  }
  function play(t,st,visible){
    const phase=t%12,look=turn(phase,1,5),reply=turn(phase,5,9.8)
    for(const [i,p] of guests.entries()){
      p.group.visible=visible(p.kind,st.arrival)
      p.animate(t+i*1.6,false)
      p.body.rotation.z=.019*sin(t*1.57+i)
      p.body.rotation.x=0
      p.head.rotation.z=.026*sin(t*1.1+i)
    }
    guide.lantern.material.color.set(room==='night'?0xff250d:st.green?0x47fc81:0xffc253)
    if(room==='coach'){
      const [,ines,king]=guests
      ticket.visible=look>.32&&!st.sleeping
      sit(king,-1.04,-4.79,.11,t)
      king.head.rotation.set(.38+.04*sin(t*1.5),-.24,.17)
      king.head.getObjectByName('crown').rotation.z=.18
      if(st.sleeping){
        sit(guide,1.08,-4.76,-.4,t)
        guide.head.rotation.x=.72
        guide.arms[1].rotation.x=-.28
        ines.group.visible=false
        return
      }
      // Checking the ticket of the traveller with the cup. She looks back
      // towards Cecilia between checks, rather than blocking the aisle.
      stand(guide,.294,3.71,.17+look*1.99)
      guide.head.rotation.y=.35*look-.43+.17*reply
      guide.head.rotation.x=look*(.36+.071*sin(5*t))
      guide.arms[0].rotation.x=-.18-look*(.68+.09*sin(t*3))
      guide.arms[1].rotation.x=.045*sin(t*2)
      stand(ines,-.27,.45,.35-1.39*reply)
      ines.head.rotation.y=.12*sin(t)-.48*reply
      ines.head.rotation.x=.18*reply+.058*sin(t*3)
      ines.arms[0].rotation.x=-.35-reply*.86
    }
    if(room==='dining'){
      const [mum,ines,vale]=guests
      stand(mum,-.28,3.82,-1.77*look+.25)
      mum.head.rotation.y=-.62*look+.16*sin(t)
      mum.head.rotation.x=.27*look
      mum.arms[0].rotation.x=-.11-.66*look
      sit(ines,-1.04,3.16,.29,t)
      ines.head.rotation.y=.56+.43*look
      ines.head.rotation.x=.08*sin(t*4)-.16*look
      ines.arms[1].rotation.x=-1.12-.35*reply
      stand(vale,.22,.53,.49-.88*reply)
      vale.head.rotation.x=.25*look-.31*reply
      vale.arms[1].rotation.x=-.43-1.6*reply
      vale.arms[1].rotation.z=.3+.17*reply*sin(8*t)
      sit(guide,1.03,-4.79,-.26,t)
      guide.head.rotation.x=.35*(1-look)
      guide.head.rotation.y=-.46*look
      guide.arms[0].rotation.x=-1.02-.28*turn(phase,3.5,7)
    }
    if(room==='night'){
      const [mary,ines]=guests
      sit(mary,-1.038,.563,0,t)
      mary.head.rotation.x=.56-.45*reply
      mary.head.rotation.y=.46*reply
      mary.body.rotation.x=.19-.147*reply
      if(st.detail==='pagina')mary.group.visible=false
      mary.arms[1].rotation.x=-1.16
      mary.arms[1].rotation.z=-.07
      mary.arms[0].rotation.x=-1.175-.16*reply+.019*sin(t*5)
      mary.arms[0].rotation.z=.12+.065*sin(t*3)
      pencil.visible=!st.focus&&!st.chase&&!st.moment
      sit(ines,1.05,-2.11,-.24,t)
      ines.head.rotation.set(.46+.058*sin(t*1.46),-.26,.205)
      stand(guide,-.28,-3.9,-.16+look*.78)
      guide.head.rotation.x=.16+.14*look
      guide.arms[0].rotation.x=-.2-.45*reply
    }
    if(room==='music'){
      // The student opposite the phone user looks up towards the piano.
      const student=guests[1]
      sit(student,-.96,4.76,PI-.19,t)
      student.head.rotation.y=.12-.47*reply
      student.head.rotation.x=.24-.18*reply+.047*sin(t*3.2)
      student.arms[0].rotation.x=-.89-.52*look
      sit(guide,0,-4.73,PI,t)
      guide.head.rotation.x=.34+.075*sin(2.2*t)
      guide.head.rotation.y=.22*sin(.97*t)
      guide.body.rotation.z=.043*sin(1.8*t)
      guide.body.rotation.x=.14
      guide.arms.forEach((arm,i)=>{
        arm.rotation.x=-1.43+.043*sin(t*7+i*1.4)
        arm.rotation.y=(i?1:-1)*(.10+.127*cos(t*1.5+i))
      })
    }
  }
  return {guests,play}
}
