// Cecilia's own gait on the articulated figure of people.js, for the playable platform.
// The hips swing as far as the stride needs, so the planted foot does not slide. The knee
// gives a little when the heel lands and folds in the swing. The pelvis drops until the
// standing foot touches the ground. Idle: breath, weight shifts, a look around, cold hands.
// Running has a flight phase, a high heel kick and bent elbows: the arms become two-link
// sleeves here, and the rigid arms of the cinematic shots come back when the walk ends.
// At the door of coach 01 a short climb puts her on the steps before the film takes over.
import * as T from 'three'
import {sleeve} from './sleeve.js'

const TAU=Math.PI*2
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const smooth=(x,a,b)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
const mix=(a,b,k)=>a+(b-a)*k
// A soft hump from a to b with its top at m.
const hump=(p,a,m,b)=>p<=a||p>=b?0:p<m?Math.sin(Math.PI/2*(p-a)/(m-a))**2:Math.cos(Math.PI/2*(p-m)/(b-m))**2
const THIGH=.39,SHIN=.47,LEG=THIGH+SHIN,HIP=.862,UPPER=.29,FORE=.29
// Ease an angle towards a target at a given rate.
const approach=(v,target,rate,dt)=>v+(target-v)*(1-Math.exp(-rate*dt))
// Two-link leg: hip and knee angles that put the foot dz ahead and dy below the hip.
function legTo(dz,dy){
  const d=clamp(Math.hypot(dz,dy),.25,LEG-.002)
  const toward=Math.atan2(dz,-dy)
  const open=Math.acos(clamp((THIGH*THIGH+d*d-SHIN*SHIN)/(2*THIGH*d),-1,1))
  const knee=Math.PI-Math.acos(clamp((THIGH*THIGH+SHIN*SHIN-d*d)/(2*THIGH*SHIN),-1,1))
  return [-(toward+open),knee]
}
// Where the shoulder angles put the hand, in the body's frame. Negative pitch is forward.
function handAt(out,shoulder,pitch,roll,flex){
  const sr=Math.sin(roll),cr=Math.cos(roll),q=pitch-flex
  out[0]=shoulder.x+UPPER*Math.cos(pitch)*sr+FORE*Math.cos(q)*sr
  out[1]=shoulder.y-UPPER*Math.cos(pitch)*cr-FORE*Math.cos(q)*cr
  out[2]=shoulder.z-UPPER*Math.sin(pitch)-FORE*Math.sin(q)
  return out
}

export function gait(girl){
  let phase=0,drive=0,headYaw=0,headPitch=0,idle=0,glance=0,glanceYaw=0,glancePitch=0,shift=0,rub=0,lastStep=0,landed=0
  const rng=()=>Math.random()
  const {body,head,arms,legs,knees}=girl
  // Arms with elbows, in her coat and gloves. Each one lives in its own group so the
  // phone can take the right hand.
  const holders=[0,1].map(()=>{const g=new T.Group();body.add(g);return g})
  const reach=[-1,1].map((side,i)=>sleeve(girl,side,0x802732,false,holders[i],0x382522))
  arms[1].visible=true
  const hand=[0,0,0]
  function show(on,right=true){
    holders[0].visible=on&&right
    holders[1].visible=on
    arms[1].visible=!on
    if(on)arms[0].visible=false
  }
  show(false)
  function update(dt,{speed=0,turn=0,time=0,look=null,busy=false,climb=null}={}){
    if(climb!=null)return climbing(dt,climb,time)
    // Turning on the spot also takes small steps.
    const effective=Math.max(speed,.32*Math.abs(turn))
    drive=approach(drive,smooth(effective,.02,.5),9,dt)
    const run=smooth(speed,1.9,3.3)*drive
    // Metres per cycle of two steps: longer strides first, then a quicker cadence.
    const cycle=.82+.42*Math.min(Math.max(speed,.5),1.7)+.5*Math.max(0,speed-1.7)
    phase=(phase+dt*effective/cycle)%1
    // Footfalls: heel strike of each leg at phase 0 and .5.
    const half=Math.floor(phase*2)
    let footfall=0
    if(half!==lastStep&&drive>.3){footfall=half?1:-1}
    lastStep=half
    const walkCycle=.82+.42*Math.max(Math.min(speed,1.9),.5)
    const reachWalk=Math.asin(clamp(walkCycle/2/1.72*.92,0,.75))*drive
    idle=drive>.2||busy?0:idle+dt
    // Weight moves from one leg to the other every few seconds when she stands.
    shift=approach(shift,Math.sin(time*TAU/8.3+1.3)*(1-drive),1.6,dt)
    let lowest=0
    // Cold hands: after a while standing still she rubs them, then lets them fall.
    const cold=idle>7?hump((idle-7)%13,0,1.2,4.6):0
    rub=approach(rub,cold,4,dt)
    for(let i=0;i<2;i++){
      const side=i?1:-1
      const p=(phase+i*.5)%1
      // Walking: a pendulum. Running: the thigh comes far forward in the swing and
      // pulls back before landing; the knee loads at contact and kicks high behind.
      const hipWalk=-reachWalk*Math.cos(TAU*p)
      const kneeWalk=drive*(.13*hump(p,0,.12,.32)+hump(p,.5,.72,.96))
      const hipRun=-.18-.5*Math.cos(TAU*(p-.88))
      const kneeRun=.38+.4*hump(p,0,.15,.36)-.12*hump(p,.3,.38,.46)+1.65*hump(p,.4,.63,.98)
      let hip=mix(hipWalk,hipRun,run),knee=mix(kneeWalk,kneeRun,run)
      // The free leg bends a little at rest: contrapposto.
      const free=Math.max(0,shift*side)
      knee+=.17*free*(1-drive)
      hip-=.06*free*(1-drive)
      legs[i].rotation.set(hip,0,.012*side)
      knees[i].rotation.set(knee,0,0)
      lowest=Math.max(lowest,THIGH*Math.cos(hip)+SHIN*Math.cos(hip+knee))
      // Arms swing against the leg on the same side. Running, the elbows fold to about
      // ninety degrees and the hands cross a little towards the chest.
      const swingWalk=-hipWalk*.75+.03
      const swingRun=(hipRun+.18)*1.05-.12
      let pitch=mix(swingWalk*(drive>.05?1:0)+.03,swingRun,run)
      let flex=mix(.2+.12*drive,1.5-.35*swingRun,run)
      let roll=side*mix(.104,.17-.13*Math.max(0,-swingRun),run)
      if(rub>.01){
        pitch=mix(pitch,-.5+.05*Math.sin(time*13+i*Math.PI),rub)
        flex=mix(flex,1.4,rub)
        roll=mix(roll,-side*.42,rub)
      }
      arms[i].rotation.set(pitch,0,roll)
      handAt(hand,arms[i].position,pitch,roll,flex)
      reach[i](hand[0],hand[1],hand[2],side*.1)
    }
    // A short flight between the steps when running.
    const q=(phase*2)%1
    const drop=LEG-lowest-run*.065*hump(q,.6,.84,.995)
    const breath=Math.sin(time*1.55)
    body.position.y=.9+.004*breath*(1-drive)
    // The torso leans into the run, twists against the hips and over the standing leg.
    body.rotation.set(.035*drive+.15*run+.01*breath*(1-drive),.07*drive*(1+.6*run)*Math.sin(TAU*phase),
      .022*drive*Math.sin(TAU*phase)+.028*shift*(1-drive))
    aim(dt,look,drive,null)
    return {footfall,drop,advance:0}
  }
  // Where she looks: a target, else a glance around now and then.
  function aim(dt,look,moving,lift){
    if(look){
      glance=0
    }else{
      glance-=dt
      if(glance<=0){
        glance=3+rng()*4.5
        const wander=moving>.3?.25:.6
        glanceYaw=(rng()*2-1)*wander
        glancePitch=(moving>.3?.05:-.08)+rng()*.14
      }
    }
    const wantYaw=lift!=null?0:look?clamp(look.yaw,-1.15,1.15):glanceYaw
    const wantPitch=lift!=null?lift:look?clamp(look.pitch,-.35,.4):glancePitch+.22*rub
    headYaw=approach(headYaw,wantYaw,look||lift!=null?5:2.2,dt)
    headPitch=approach(headPitch,wantPitch,look||lift!=null?5:2.2,dt)
    head.rotation.set(headPitch-.7*body.rotation.x,headYaw-body.rotation.y,-.5*body.rotation.z)
  }
  // Boarding: the right foot onto the first step, a push, the left foot onto the second.
  // She looks up at the door and lifts her right hand, as if someone offered one.
  // Steps: 0.43 m ahead and 0.13 m up, then 0.68 m and 0.28 m.
  function climbing(dt,c,time){
    drive=approach(drive,0,9,dt)
    const advance=.4*smooth(c,.75,1.55)+.12*smooth(c,1.55,2.4)
    const rise=.13*smooth(c,.8,1.55)+.07*smooth(c,1.6,2.4)
    const right=smooth(c,.3,.85),left=smooth(c,1.15,1.8)
    const feet=[[.43*right,.13*right+.14*Math.sin(Math.PI*right)],[.68*left,.28*left+.16*Math.sin(Math.PI*left)]]
    let footfall=0
    if(landed===0&&c>=.85){landed=1;footfall=-1}
    if(landed===1&&c>=1.8){landed=2;footfall=1}
    if(c<.1)landed=0
    for(let i=0;i<2;i++){
      const [hip,knee]=legTo(feet[i][0]-advance,feet[i][1]-rise-HIP)
      legs[i].rotation.set(hip,0,i?.012:-.012)
      knees[i].rotation.set(knee,0,0)
    }
    const lean=.06+.13*hump(c,.55,1.1,1.9)
    body.position.y=.9
    body.rotation.set(lean,.05*Math.sin(Math.PI*smooth(c,.3,1.8)),0)
    const offer=smooth(c,1.3,2)
    for(let i=0;i<2;i++){
      const side=i?1:-1
      // The left hand stays by her side; the right one rises towards the door.
      const pitch=i?.06-.12*hump(c,.7,1.2,1.9):mix(.04,-1.2,offer)
      const flex=i?.22:mix(.2,.35,offer)
      const roll=side*(i?.12:mix(.104,.02,offer))
      arms[i].rotation.set(pitch,0,roll)
      handAt(hand,arms[i].position,pitch,roll,flex)
      reach[i](hand[0],hand[1],hand[2],side*.1)
    }
    // Down at the step, then up at the door.
    aim(dt,null,0,mix(.36,-.3,smooth(c,1.2,1.75)))
    return {footfall,drop:-rise,advance}
  }
  return Object.assign(update,{show})
}
