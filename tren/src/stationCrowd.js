import * as T from 'three'
import {walkingCast} from './quayWalkers.js'
import {departureTime} from './story.js'

const {PI,sin,cos}=Math
const {smoothstep:smooth,lerp}=T.MathUtils
const pulse=(t,a,b,c,d)=>smooth(t,a,b)-smooth(t,c,d)
const palette=[
  [2,1.06,0x344568,0x272535,0xb85c38,0x2b1c17],
  [1,.95,0x7c3654,0x592840,0xebc897,0xa59891],
  [0,1.02,0x335650,0x8b3f2a,0xe7a847,0x211914],
  [3,1,0x9f512e,0x261f34,0x427174,0x1d1717],
  [4,1.04,0x584841,0x24384a,0x889bac,0xbcb2a5],
  [5,.98,0x464472,0xa23342,0xefc7b2,0x241c19]
]

// A small set of independent scenes between the clock, the benches and
// the entrance arches. Keep Cecilia's lane (x=1.87) and the yellow line free.
export function stationCrowd(scene){
  const {actor,finish}=walkingCast(scene,true)
  const scenes=[]
  // Where everyone stands, so the playable Cecilia walks round them. Walkers move theirs.
  const spots=[]
  // Who is looking at Cecilia, keyed by talker id: {near 0..1, talk, speaking}.
  const attend={},her={x:0,z:0}
  const frustum=new T.Frustum(),vp=new T.Matrix4()
  const bounds=new T.Sphere(new T.Vector3(),1.45)
  let reach,eye
  function visible(x,z){
    bounds.center.set(x,.88,z)
    return Math.abs(z-eye)<reach&&frustum.intersectsSphere(bounds)
  }
  function extra(index,x,z,yaw,role,offset){
    const play=actor(...palette[index],role)
    const spot={x,z,r:role==='hug'?.3:.34}
    spots.push(spot)
    scenes.push(time=>{
      const t=time+offset
      // The two lanes of foot traffic are separate from fixed groups.
      const walking=role==='case'||role==='gift'
      const speed=role==='case'?1.07:.81
      const distance=walking?time*speed:0
      const place=walking?26-T.MathUtils.euclideanModulo(26-z-cos(yaw)*distance,244):z
      spot.z=place
      if(role==='case')spot.x=x+.58*pulse(-place,185,189,198,202)
      if(!visible(x,place))return play(null)
      const nod=sin(4.2*t)*pulse(t%7,.3,1,2.1,2.75)
      let turn=.22*sin(t*.78),tilt=.08*nod,wave=0,pose
      if(role==='cold'){
        const shiver=.25+.75*pulse(t%6,.8,1.2,2.8,3.5)
        const tremor=shiver*sin(t*33)
        pose={
          body({body}){body.rotation.x=.11+.04*shiver;body.rotation.z=.023*tremor},
          arm(hand,k){hand(-k*.177,.23+.048*k+.018*tremor,.204)}
        }
        tilt=.15+.13*shiver
      }else if(role==='sit'){
        pose={
          body({body}){body.position.y=.60/palette[index][1];body.rotation.x=.17+.03*sin(t)},
          foot(ankle){ankle.position.z=.398},
          arm(hand,k){hand(k*.118,-.055,.35)}
        }
        tilt=.08+.16*sin(.8*t)
      }else if(role==='talk'){
        const tell=pulse(t%6,.4,.92,2.65,3.2)
        pose={arm(hand,k){
          const a=k===1?tell:0
          hand(k*(.24+.1*a),-.15+a*(.46+.089*sin(5*t)),.08+.31*a)
        }}
      }else if(role==='hug'){
        const close=.5+.5*cos(1.23*t)
        pose={
          body({body}){body.rotation.x=.095+.057*close;body.rotation.z=.04*sin(1.23*t)},
          arm(hand,k){hand(k*.153,.215+k*.11,.47+.02*close)}
        }
        turn=.53;tilt=.16
      }else if(role==='wave'){
        wave=pulse(t%8,.15,.8,3.5,4.3)+.77*pulse(t%8,5,5.5,6,6.8)
      }
      const lane=role==='case'?x+.58*pulse(-place,185,189,198,202):x
      play(lane,place,yaw,distance,walking?1:0,t,turn,tilt,wave,pose)
    })
  }
  // A mother and child share a hand in world space. The child points at
  // the lit train and the mother follows the gesture a little later.
  function pair(x,z,seed){
    const adult=actor(...palette[seed%2?3:1],'mother')
    const child=actor(5,.695,seed%2?0xb63834:0x378690,0x253957,0xffce79,0x3c211b,'child')
    spots.push({x,z:z-.326,r:.34},{x,z:z+.326,r:.28})
    scenes.push(time=>{
      if(!visible(x,z)){adult(null);child(null);return}
      const t=time+seed,point=pulse(t%8,1,1.7,3.7,4.5)
      const look=pulse(t%8,1.75,2.42,4.1,5.05)
      adult(x,z-.326,-PI/2,0,0,t,.46-.4*look,.35-.42*look)
      child(x,z+.326,-PI/2,0,0,t,-.53+.61*point,-.28+.24*point,point)
    })
  }
  for(let i=0;i<12;i++){
    const z=10-20*i
    extra((i+4)%6,6.69,z-9,-PI/2,'sit',i*3)
    extra((i+2)%6,8.17,z-.38,-.48,'talk',i)
    extra((i+3)%6,7.98,z+.61,2.93,'talk',i+3)
    extra((i+1)%6,-14.23,z-8.13,1.24,'cold',i*.7)
    extra(i%6,-14.62,z-12,1.95,'wave',i*1.7)
    if(i===10)continue // open sight line for the little boy and his mother
    extra((i+3)%6,3.15,z-2,-1.93,i%2?'cold':'wave',i*3+.45)
    extra((i+1)%6,5.17,z-11,-1.33,'cold',i*4)
    if(i%2===0){
      pair(3.09,z-7,i/2)
      extra((i+2)%6,5.12,z-15,.1,'hug',i)
      extra((i+5)%6,5.12,z-14.51,PI+.1,'hug',i)
    }else pair(5.06,z-14,i)
  }
  for(let i=0;i<10;i++){
    extra([0,2,4][i%3],3.89,5-24*i,PI,'case',i)
    extra([3,5,1][i%3],7.42,-5-24*i,0,'gift',i*1.7)
  }
  // People Cecilia can talk to. Faces in rail/viajeros: 0 young man, 1 older woman,
  // 2 man with a moustache, 3 and 5 young women, 4 older man. Ages match their lines.
  // They turn their head to her when she comes close,
  // and their shoulders too while they talk.
  const talkers=[]
  function talker(id,look,x,z,yaw,pose,head=1.5){
    const play=actor(...look)
    const spot={x,z,r:.36}
    spots.push(spot)
    talkers.push({id,x,z,head})
    let turn=0,eyes=0
    scenes.push(time=>{
      const a=attend[id]
      const toHer=Math.atan2(her.x-x,her.z-z)
      const off=T.MathUtils.euclideanModulo(toHer-yaw+PI,2*PI)-PI
      const near=a?.near??0
      eyes=lerp(eyes,Math.max(-1.1,Math.min(1.1,off))*near,.08)
      turn=lerp(turn,a?.talk?off*.6:0,.05)
      if(!visible(x,z))return play(null)
      const speaking=a?.speaking?1:0
      const nod=.05*sin(4.4*time)*speaking
      play(x,z,yaw+turn,0,0,time,eyes-turn,.04+nod,0,pose(time,speaking))
    })
  }
  const gesture=(time,speaking,rest)=>({arm(hand,k){
    const tell=k===1?speaking*(.55+.45*sin(time*1.7)):0
    if(tell>.02)hand(k*(.24+.1*tell),-.15+tell*(.42+.08*sin(5*time)),.08+.3*tell)
    else rest(hand,k)
  }})
  talker('paquete',[2,1.04,0x3d4a5c,0x2a2630,0x9b3a2e,0x4a3b33,'talk'],2.75,-16.5,-PI/2+.35,
    (time,speaking)=>({arm(hand,k){hand(k*.149,.149+(speaking?.03*sin(time*3):0),.285)}}),1.55)
  talker('chica',[3,.9,0x2f6d73,0xe0b54a,0xd8d2c6,0x1c1210,'mum'],2.6,-57,-PI/2-.25,
    (time,speaking)=>gesture(time,speaking,(hand,k)=>hand(k*.2,k===1?.05:-.16,k===1?.27:.09)),1.37)
  talker('termo',[1,.97,0x6b3f5a,0x3b2f3a,0xe8c58a,0xd4cfc8,'mum'],6.69,-89,-PI/2,
    (time,speaking)=>({
      body({body}){body.position.y=.6/.97;body.rotation.x=.12+.02*sin(time)},
      foot(ankle){ankle.position.z=.398},
      arm(hand,k){
        const tell=k===1?speaking*(.5+.5*sin(time*1.4)):0
        hand(k*(.118+.1*tell),-.055+.3*tell,.35+.05*tell)
      }
    }),1.05)
  talker('jefe',[4,1.03,0x1f3346,0xb1222c,0xd9772a,0xcfc8bf,'talk'],2.45,-127,PI/2-.2,
    (time,speaking)=>gesture(time,speaking,(hand,k)=>hand(k*.21,-.12,-.02)),1.6)
  talkers.push({id:'nino',x:2.64,z:-190.72,head:1.05},{id:'pareja',x:5.12,z:-44.75,head:1.55,watch:true})
  spots.push({x:2.64,z:-190.72,r:.3},{x:3.44,z:-189.84,r:.34})
  const family=farewell(actor,attend,her)
  const draw=finish()
  const update=(cam,time,shot,u,low,cecilia)=>{
    if(cecilia){her.x=cecilia.x;her.z=cecilia.z}
    cam.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
    eye=cam.position.z
    reach=low?29:45
    for(const play of scenes)play(time)
    family(shot,u,visible,time)
    draw()
  }
  return Object.assign(update,{spots,talkers,attend})
}

const start=-191.8
const carriageZ=t=>start-trip(t,.52,Infinity,3.8,1.25)
// The camera, window and father share a carriage. The family, platform
// and lamps remain in station coordinates, even after the child stops.
export function trainWindow(scene){
  const frame=new T.Group()
  scene.add(frame)
  function trim(color,x,y,z,w,h,d){
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}))
    frame.add(m);m.position.set(x,y,z)
  }
  const wood=0x5a291d,bronze=0xd6984e
  for(const k of [-1,1]){
    trim(wood,-.43,1.42,k*2.65,.19,7,3)
    trim(0x351d1b,-2,1.42,k*4.1,3.2,7,.2)
    trim(bronze,-.532,1.42,k*1.29,.026,5,.016)
    trim(0x361a18,-.535,1.42,k*1.42,.038,5,.09)
    trim(bronze,-.55,1.42,k*1.15,.04,1.42,.037)
  }
  trim(0x431f22,-1.96,-.035,0,3.1,.07,8.24)
  trim(0x12342e,-1.07,.21,-.59,.56,.42,.55)
  trim(0x163e35,-1.34,.64,-.59,.14,1.18,.58)
  trim(wood,-.43,-.76,0,.21,3,2.34)
  trim(wood,-.43,3.57,0,.21,3,2.34)
  for(const y of [.75,2.06])trim(bronze,-.54,y,0,.059,.032,2.31)
  trim(0x32191a,-.58,.706,0,.22,.065,2.31)
  return (cam,shot,u,cecilia)=>{
    frame.visible=shot===9
    if(!frame.visible)return
    const t=u*departureTime
    const z=carriageZ(t)
    const follow=smooth(t,5.05,9.25)
    const dip=pulse(t,4.83,5.58,6.09,7.32)
    const concern=pulse(t,4.81,5.31,6.32,7.52)
    const lookToFather=1-smooth(t,.21,1.45)
    // Cecilia is still in the aisle. Her eyes go from the father's hand
    // to his son, then follow the boy as the train leaves him behind.
    cecilia.group.visible=true
    cecilia.group.position.set(-1.17+.09*concern,0,z+.74)
    cecilia.group.rotation.y=2.02-.59*follow
    cecilia.body.rotation.x=.038+.12*concern
    cecilia.head.rotation.set(.2-.15*lookToFather+.19*dip+.028*pulse(t,6.8,7,7.1,7.5),
      -.46+.98*lookToFather-.22*follow,-.045-.045*concern)
    cecilia.arms[1].rotation.x=-.17-.56*concern
    frame.position.z=z
    // Keep both witnesses at the edges, leaving the centre for the child.
    cam.fov=Math.min(108,Math.max(48,T.MathUtils.radToDeg(2*Math.atan(.82/cam.aspect))))
    cam.updateProjectionMatrix()
    const narrow=1-smooth(cam.aspect,.5,1.4)
    cam.position.set(-2.17-.43*narrow+(.84+.28*narrow)*follow,1.54-.08*dip,z-.72*follow)
    cam.lookAt(2.61,.92-.43*dip,z+.31+4.16*follow)
  }
}

// Distance under constant acceleration, a cruising speed, and braking.
function trip(t,begin,end,ramp,speed){
  const integrate=a=>a<=0?0:a<ramp?.5*a*a/ramp:a-ramp*.5
  return speed*(integrate(t-begin)-integrate(t-end))
}

function farewell(actor,attend,her){
  const father=actor(2,1.02,0x263b52,0x602339,0xee9a38,0x251815,'father')
  const boy=actor(5,.725,0xe88c22,0xb92033,0xffdd9b,0x371f17,'boy')
  const mum=actor(3,.98,0x186262,0x542139,0xd78842,0x291718,'mum')
  return (shot,u,visible,time)=>{
    const leaving=shot===9
    const t=leaving?u*departureTime:0
    const advance=trip(t,1.85,4.76,.52,1.39)
    const run=pulse(t,1.85,2.37,4.76,5.28)
    const z=start+1.08-advance
    if(!leaving&&!visible(2.65,z)){father(null);boy(null);mum(null);return}
    const clock=leaving?t:time
    const fall=pulse(t,4.66,5.18,5.74,6.65)
    const catchSelf=pulse(t,4.58,4.92,5.72,6.42)
    const rise=pulse(t,5.45,5.83,6.13,6.74)
    const wave=leaving?1-smooth(t,4.5,4.79)+smooth(t,6.45,6.92):.15+.85*pulse(clock%5,.22,1.07,3.35,4.12)
    const stride=advance/(.725*1.1)
    const lean=1.07*fall+.16*run*(1-fall)
    // Before the train leaves he can look up at Cecilia, and wave at her instead.
    const a=leaving?null:attend.nino
    const toHer=Math.atan2(her.x-2.64,her.z-z)+PI/2
    const eyes=a?Math.max(-1.1,Math.min(1.1,T.MathUtils.euclideanModulo(toHer+PI,2*PI)-PI))*a.near:0
    boy(2.64,z,-PI/2-1.42*(run+(1-run)*fall),advance,run,clock,.87*run*(1-fall)+eyes,-.21+.48*fall-.12*(a?.near??0),wave,{
      body({body,head}){
        body.position.y+=.074*run*sin(stride*2*PI)**2-.52*fall
        body.rotation.x=lean
        body.rotation.y=.32*run*(1-fall)
        head.rotation.x-=.74*rise
        head.rotation.y+=.76*rise
      },
      foot(ankle,k,swing){
        ankle.position.z=lerp(ankle.position.z,-.52+k*.09,fall)
        const kick=swing*run*(1-fall)
        ankle.position.y+=.08*kick
        ankle.position.z-=.16*kick
        ankle.rotation.x+=.64*kick
      },
      arm(hand,k,swing){
        const signal=k===1?wave:0
        hand(k*(.23+signal*(.15+.11*sin(clock*10))),lerp(.08*run-.14+(.8+.13*run)*signal,-.034,catchSelf),
          lerp(.115+swing*(1-signal)+.06*signal,.35,catchSelf))
      }
    })
    const steps=trip(t,1.96,5.84,.52,1.20)
    const help=pulse(t,5,5.85,6.25,7.09)
    const walk=pulse(t,1.96,2.48,5.84,6.36)
    mum(3.44-.26*help,start+1.96-steps,-1.78-1.13*walk,steps,walk,clock,leaving?.42*walk:-.3+.29*sin(clock),.12+.25*help,0,{
      body({body}){body.rotation.x=.79*help+.06*walk;body.position.y-=.24*help},
      arm(hand,k,swing){hand(.213*k,-.14,.095+swing+.38*help)}
    })
    if(!leaving){father(null);return}
    const worry=pulse(t,4.88,5.34,6.41,7.04)
    father(-.99,carriageZ(t)-.59,1.25,0,0,t,.05,.12+.22*worry,0,{
      body({body}){body.position.y=.706;body.rotation.x=.07+.24*worry},
      foot(ankle){ankle.position.z=.34},
      arm(hand,k){
        if(k>0)hand(.22,.05,.33)
        else hand(-.315-.051*sin(t*6)*(1-worry),.71-.33*worry,.31+.088*worry,-.26*sin(t*6))
      }
    })
  }
}
