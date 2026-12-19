import * as T from 'three'
import {passengerFace} from './portrait.js'
import {halo} from './materials.js'

const {sin,cos,PI}=Math
const {smoothstep:smooth}=T.MathUtils
const pulse=(t,a,b,c,d)=>smooth(t,a,b)-smooth(t,c,d)
const up=new T.Vector3(0,1,0)
const forward=new T.Vector3(0,0,1)
const wool=new T.MeshLambertMaterial({emissive:0x0c0808})
const oval=new T.SphereGeometry(1,10,7)
const tube=new T.CylinderGeometry(1,1,1,10)
const cube=new T.BoxGeometry()
const coat=new T.LatheGeometry([[.201,-.192],[.204,-.18],[.168,.04],[.18,.28],[.204,.363],[.16,.417],[.065,.461]]
  .map(p=>new T.Vector2(...p)),14)

function joint(g,x=0,y=0,z=0){
  const node=new T.Object3D()
  node.position.set(x,y,z)
  g.add(node)
  return node
}

// Walking time, in seconds, with a half-second ease into and out of a pause.
function stroll(t,stop,resume=Infinity){
  const ramp=a=>a<0?0:a<.5?a*a:a-.25
  return t-ramp(t-stop)+ramp(t-resume)
}

// Both platforms share the same articulated walkers. Clothes, faces and
// footprints are instanced, including the larger crowds in Zürich.
export function walkingCast(parent,platform=false){
  const display=new T.Group()
  parent.add(display)
  const batches=new Map()
  const cloth=platform?new T.SphereGeometry(1,6,4):oval
  const sleeve=platform?new T.CylinderGeometry(1,1,1,7,1,true):tube
  function register(root,node,shape,tint,material=wool){
    if(!batches.has(shape))batches.set(shape,{items:[],material})
    batches.get(shape).items.push({root,node,color:new T.Color(tint)})
  }
  const shade=new T.MeshBasicMaterial({map:halo,color:0x070e24,transparent:true,opacity:.94,depthWrite:false})
  const patch=new T.PlaneGeometry(.98,.84)
  function actor(cell,size,colour,hat,scarf,hair,role){
    const root=new T.Group()
    root.scale.setScalar(size)
    const body=joint(root),head=joint(body,0,.533,.005)
    const face=passengerFace(cell)
    const shadow=new T.Object3D()
    shadow.rotation.x=-PI/2
    shadow.scale.setScalar(size)
    register(root,head,face.geometry,0xffffff,face.material)
    register(root,shadow,patch,0xffffff,shade)
    const young=role==='child'||role==='boy'
    head.scale.setScalar(young?1.29:1.089)
    function part(g,shape,tint,x,y,z,w,h,d){
      const node=joint(g,x,y,z)
      node.scale.set(w,h,d)
      register(root,node,shape,tint)
      return node
    }
    const box=(g,...a)=>part(g,cube,...a)
    const ball=(g,...a)=>part(g,role==='father'?oval:cloth,...a)
    const pants=0x272336,leather=0x391f1c,gold=0xe6ad57
    part(body,coat,colour,0,0,0,1,young?.9:1,.78)
    ball(head,hair,0,.1,-.04,.104,.137,.105)
    for(const k of [-1,1]){
      ball(head,hair,k*.084,.111,-.012,.023,.074,.075)
      if(role==='mother'||role==='gift'||role==='mum')ball(head,hair,k*.086,.022,-.075,.051,.148,.074)
    }
    ball(head,hat,0,.206,-.017,.122,.099,.128)
    part(head,tube,hat,0,.181,-.011,.121,.052,.128)
    if(role==='mother'||young)ball(head,scarf,0,.31,-.042,.046,.046,.046)
    else box(head,hat,0,.159,.095,.184,.015,.132)
    for(let i=0;i<3;i++){
      ball(body,scarf,0,.432+.026*i,0,.145-i*.008,.043,.14)
      ball(body,gold,.022,.18-.105*i,.138,.012,.011,.009)
    }
    const fringe=box(body,scarf,-.067,.313,.146,.084,.272,.036)
    const feet=[],hands=[],grip=new T.Vector3()
    // Resolve each knee or elbow from the endpoints. Hands sharing a target
    // stay together even though the child's steps are shorter and faster.
    function limb(g,r,tint,pole){
      const a=part(g,sleeve,tint,0,0,0,r,1,r)
      const b=part(g,sleeve,tint,0,0,0,r*.87,1,r*.87)
      const bend=ball(g,tint,0,0,0,r,r,r)
      const delta=new T.Vector3(),axis=new T.Vector3()
      function link(mesh,start,end){
        mesh.position.lerpVectors(start,end,.5)
        mesh.scale.y=axis.subVectors(end,start).length()
        mesh.quaternion.setFromUnitVectors(up,axis.normalize())
      }
      return (start,end,length)=>{
        const half=delta.subVectors(end,start).length()*.5
        delta.normalize()
        axis.copy(pole).addScaledVector(delta,-delta.dot(pole))
        axis.setLength(Math.sqrt(Math.max(0,length*length-half*half)))
        const mid=bend.position.lerpVectors(start,end,.5).add(axis)
        link(a,start,mid);link(b,mid,end)
      }
    }
    for(const k of [-1,1]){
      const hip=new T.Vector3(),ankle=joint(root)
      const leg=limb(root,.077,pants,new T.Vector3(0,0,1))
      part(ankle,tube,leather,0,.029,0,.069,.16,.069)
      ball(ankle,leather,0,-.025,.047,.07,.062,.133)
      box(ankle,0x19151d,0,-.072,.041,.127,.03,.215)
      const shoulder=new T.Vector3(k*.184,.359,0)
      ball(body,colour,...shoulder.toArray(),.077,.08,.078)
      const arm=limb(body,.071,colour,new T.Vector3(k*.28,-.45,-1))
      const hand=joint(body)
      if(role==='father'){
        // His mitten breaks the silhouette of the raised sleeve against the glass.
        part(hand,tube,0xb47338,0,.005,0,.063,.064,.063)
        ball(hand,0x8f3430,0,.104,0,.063,.108,.046)
        ball(hand,0x8f3430,-k*.054,.087,.01,.031,.063,.036).rotation.z=k*.57
      }else ball(hand,hat,0,0,0,.05,.073,.052)
      hands.push((x,y,z,wrist=0)=>{
        hand.rotation.z=wrist
        hand.position.set(x,y,z)
        arm(shoulder,hand.position,.286)
      })
      feet.push((phase,amount,pose)=>{
        const u=(phase+(k===1?.5:0))%1
        const swing=Math.max(0,sin(PI*(2*u-1)))
        const stride=u<.5?.5-2*u:smooth(u,.5,1)-.5
        ankle.position.set(k*.089,.087+amount*.103*swing,amount*.55*stride)
        ankle.rotation.x=.21*swing*sin(u*4*PI)
        if(pose?.foot)pose.foot(ankle,k,swing)
        hip.set(k*.089,body.position.y-.029,0)
        leg(hip,ankle.position,.397)
      })
    }
    let bag
    if(role==='case'){
      bag=joint(root)
      box(bag,0x823d22,0,-.226,0,.177,.316,.444)
      box(bag,leather,0,0,0,.024,.027,.153)
      for(const k of [-1,1]){
        box(bag,leather,0,-.046,k*.064,.026,.096,.023)
        box(bag,leather,0,-.226,k*.139,.188,.324,.036)
        box(bag,gold,0,-.159,k*.139,.194,.046,.039)
      }
    }
    let parcel
    if(role==='gift'){
      parcel=joint(body)
      box(parcel,0xa41f2f,0,.202,.266,.31,.18,.203)
      box(parcel,gold,0,.205,.266,.037,.19,.215)
      box(parcel,gold,0,.205,.266,.317,.19,.032)
      for(const k of [-1,1])ball(parcel,gold,k*.034,.306,.266,.047,.015,.029).rotation.z=k*.39
    }
    const rig={root,body,head,hands,feet,fringe}
    return (x,z,yaw,distance,motion,time,look,tilt,gesture=0,pose=null)=>{
      const y=platform?.012:z<-2?.027:-.012
      root.visible=x!=null
      if(!root.visible)return
      root.position.set(x,y,z)
      root.rotation.y=yaw
      shadow.position.set(x,y+.009,z)
      shadow.updateMatrixWorld()
      const phase=(distance/(size*1.1))%1
      const stride=cos(phase*2*PI)*motion
      const breath=(1-motion)*sin(2.1*time+cell)
      body.position.set(0,.901-.021*stride**2+.004*breath,0)
      if(parcel)parcel.position.y=.075*gesture+.007*breath
      body.rotation.set(0,0,.024*stride)
      head.rotation.set(tilt+.018*sin(2.2*time+cell),look,.022*sin(time))
      fringe.rotation.z=-.22+.052*stride
      pose?.body?.(rig,stride)
      for(const i of [0,1]){
        const k=i?1:-1
        feet[i](phase,motion,pose)
        const swing=.183*stride*k
        if(pose?.arm){
          pose.arm(hands[i],k,swing)
        }else if(role==='mother'&&k===1||role==='child'&&k===-1){
          // Both figures face down the platform (-X). A common grip in
          // world space allows for their different scale and vertical sway.
          grip.set(k*.326,.786,.066+.042*sin(time*3.6)).divideScalar(size)
          grip.y-=body.position.y
          grip.applyAxisAngle(forward,-body.rotation.z)
          hands[i](grip.x,grip.y,grip.z)
        }else if(young){
          hands[i](.25+.37*gesture,-.158+.735*gesture,.1+swing*(1-gesture)+.24*gesture)
        }else if(bag&&k===1){
          bag.position.set(.32,.71,.026+swing*.42)
          bag.rotation.x=.19*stride
          hands[i](bag.position.x,bag.position.y-body.position.y,bag.position.z)
        }else if(parcel){
          hands[i](k*.149,.149+parcel.position.y,.285)
        }else{
          const wave=k===1?gesture:0
          hands[i](k*(.246+(.155+.068*sin(time*7))*wave),-.157+.777*wave,.088+swing+.144*wave)
        }
      }
      root.updateMatrixWorld()
    }
  }

  function finish(){
    const draws=[]
    for(const [geometry,{items,material}] of batches){
      const mesh=new T.InstancedMesh(geometry,material,items.length)
      mesh.frustumCulled=false
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      display.add(mesh)
      draws.push(()=>{
        mesh.count=0
        for(const {root,node,color} of items)if(root.visible){
          mesh.setMatrixAt(mesh.count,node.matrixWorld)
          mesh.setColorAt(mesh.count++,color)
        }
        mesh.visible=mesh.count>0
        if(mesh.visible)mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true
      })
    }
    return ()=>{for(const draw of draws)draw()}
  }
  return {actor,finish,display}
}

export function quayWalkers(parent){
  const {actor,finish,display}=walkingCast(parent)
  const mother=actor(3,1,0x24605c,0x52293c,0xefac54,0x20151a,'mother')
  const child=actor(5,.684,0xe18a2b,0x9c2934,0xffdf9b,0x372323,'child')
  const traveller=actor(2,1.06,0x34486b,0x352d32,0xba5141,0x301c18,'case')
  const neighbour=actor(1,.96,0x734165,0x543244,0xb4adb0,0xa6a29d,'gift')
  const local=actor(4,1.022,0x64513b,0x233c48,0x447987,0xb7ac9f,'wave')
  const drawCast=finish()
  return (f,t,eye)=>{
    display.visible=!f.sat
    if(!display.visible)return
    const visible=x=>x>eye.x-1?x:null
    const time=Math.max(f.age,t)
    // The family waits by the lights until Cecilia starts up the platform.
    // After that, a stop by the player never freezes a step or a gesture.
    if(t<4)f.familyWait=Math.max(0,time-4)
    const familyTime=time-(f.familyWait||0)
    const point=pulse(familyTime,4.42,5.16,6.39,7)
    const follow=pulse(familyTime,4.99,5.74,6.81,7.56)
    const distance=.964*stroll(familyTime,4,7)
    const walk=1-pulse(familyTime,4,4.5,7,7.5)
    const x=-14.6-distance
    mother(visible(x),-1.107,-PI/2,distance,walk,time,.29+.64*follow,.13-.41*follow)
    child(visible(x),-.455,-PI/2,distance,walk,time,-.295+1.27*point,-.19-.24*point,point)
    const bags=1.074*time
    traveller(visible(7.9-bags),1.16,-PI/2,bags,1,time,-.41*pulse(time,12,14,16,17),.06)
    // Two neighbours meet on the shop side of the lamps, clear of the
    // reserved bench, where their quiet conversation can continue.
    const gift=.79*stroll(time,24.5)
    const greet=.81*stroll(time,9.6)
    const nod=pulse(time,23,23.8,25.4,26)
    neighbour(visible(-23+gift),-2.266,PI/2,gift,1-smooth(time,24.5,25),time,.1*sin(time),.11*sin(4*time)*nod,.81*pulse(time,25,26,27.5,28.5))
    local(visible(5.65-greet),-2.271,-PI/2,greet,1-smooth(time,9.6,10.1),time,.13*sin(.9*time),.09*cos(3*time),nod)
    drawCast()
  }
}
