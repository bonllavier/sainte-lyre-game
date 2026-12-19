import * as T from 'three'
import {passengerFace} from './portrait.js'
import {spacing} from './coach.js'

const {sin,cos,PI}=Math
const smooth=T.MathUtils.smoothstep
const pulse=(t,a,b,c,d)=>smooth(t,a,b)-smooth(t,c,d)
const winter=[
  // skin, hair, wool, collar
  [0xc38b64,0x271d1d,0x284258,0xb36e38],
  [0xd8a589,0xbcb4aa,0x623b59,0xd1aa84],
  [0xb67a56,0x251516,0x4c5540,0x965132],
  [0x945133,0x181316,0x92623c,0x29394a],
  [0xd0a188,0xb4a795,0x283948,0x88563b],
  [0xe3ac89,0x211721,0x514548,0x527574]
]
// Bay zero is nearest the forward door. A positive facing looks to the rear.
// The reserved pair, the notebook, the spinning top and the four hiding places
// have their own blocking. Never assign an extra to any of those seats.
const seats={
  coach:[
    [4,-1,1,1,'talk'],[4,-1,-1,0,'listen'],[4,1,1,3,'tea'],
    [3,1,1,2,'phone'],[2,-1,1,5,'bag'],[2,1,1,4,'read'],
    [0,1,1,1,'window']
  ],
  dining:[
    [4,1,1,2,'talk'],[4,1,-1,5,'listen'],[4,-1,-1,1,'tea'],
    [3,-1,1,3,'phone'],[2,1,1,0,'tea'],[2,-1,1,4,'listen'],
    [2,-1,-1,1,'talk'],[1,-1,1,5,'tea'],[0,1,1,2,'window']
  ],
  night:[[1,-1,1,4,'sleep'],[4,1,1,5,'read']],
  music:[[4,1,1,1,'listen'],[4,1,-1,2,'talk'],[4,-1,1,3,'phone'],
    [3,1,1,4,'window'],[2,-1,1,5,'read'],[1,1,1,0,'bag']]
}
const sphere=new T.SphereGeometry(1,8,6)
const block=new T.BoxGeometry()
const tube=new T.CylinderGeometry(1,1,1,12)
const rim=new T.TorusGeometry(1,.12,5,16)
const coat=new T.LatheGeometry([[.135,-.078],[.162,.008],[.158,.106],[.185,.33],[.2,.38],[.165,.427],[.062,.468]].map(v=>new T.Vector2(...v)),14)
const fabric=new T.MeshLambertMaterial({emissive:0x0a0709})
const up=new T.Vector3(0,1,0)
function pivot(parent,x,y,z){
  const g=new T.Object3D()
  parent.add(g);g.position.set(x,y,z)
  return g
}

// One dynamic instance buffer per primitive for all the clothes, limbs and
// little objects in the car. The lightweight pose hierarchy stays off-scene.
export function passengers(parent,room){
  if(!seats[room])return
  const display=new T.Group(),batches=new Map()
  parent.add(display)
  let owner
  function part(g,shape,c,x,y,z,w,h,d){
    const node=pivot(g,x,y,z)
    node.scale.set(w,h,d)
    if(!batches.has(shape))batches.set(shape,[])
    batches.get(shape).push({node,c,owner})
    return node
  }
  const oval=(g,...args)=>part(g,sphere,...args)
  const box=(g,...args)=>part(g,block,...args)
  const roll=(g,...args)=>part(g,tube,...args)
  function passenger([bay,side,facing,cell,action],index){
    const dining=room==='dining'
    const [skin,hair,jacket,scarf]=winter[cell]
    const root=new T.Object3D()
    owner=root
    const aisle=-side*facing
    const z=(bay-2.5)*spacing-facing*(dining?.836:.804)
    root.position.set(side*(dining?1.07:.935),dining?.655:.64,z)
    root.rotation.y=facing===1?0:PI
    const body=pivot(root,0,0,0),head=pivot(body,0,.54,0)
    const face=passengerFace(cell)
    display.add(face)
    head.scale.setScalar(1.065)
    part(body,coat,jacket,0,0,0,1,1,.735)
    roll(body,skin,0,.485,0,.059,.134,.059)
    for(let i=0;i<3;i++)oval(body,scarf,0,.44+i*.023,0,.134-i*.006,.039,.125)
    box(body,scarf,-.067,.319,.126,.081,.228,.033).rotation.z=-.21
    for(let j=0;j<3;j++)oval(body,0xc09359,.019,.19-j*.067,.127,.009,.009,.006)
    for(const k of [-1,1]){
      oval(head,skin,k*.083,.074,.002,.013,.026,.016)
      oval(root,0x292837,k*.086,-.041,.156,.094,.092,.248)
      roll(root,0x292837,k*.091,-.289,.334,.072,.427,.073).rotation.x=.08
      oval(root,0x271d1c,k*.09,-.546,.383,.072,.065,.137)
    }
    oval(head,hair,0,.128,-.042,.101,.122,.094)
    oval(head,hair,0,.191,-.008,.106,.069,.114)
    for(const k of [-1,1]){
      oval(head,hair,k*.081,.128,-.016,.023,.083,.081)
      oval(head,hair,k*.046,.185,.065,.06,.036,.049).rotation.z=k*.4
    }
    if(cell===1||cell===3)oval(head,hair,0,.15,-.146,.081,.075,.077)
    if(cell===5||cell===3)for(const k of [-1,1])
      oval(head,hair,k*.093,.012,-.064,.032,.159,.073).rotation.z=k*.12
    if(cell===4||cell===1)for(const k of [-1,1])
      part(head,rim,0x705544,k*.038,.085,.106,.032,.027,.026).rotation.y=k*.2
    if(cell===0||cell===4){
      oval(head,scarf,0,.214,-.012,.119,.091,.131)
      roll(head,scarf,0,.177,-.012,.116,.04,.126)
    }
    if(cell===1||cell===4)
      box(head,0x684932,0,.084,.11,.023,.004,.007)
    const prop=pivot(body,0,0,0)
    if(action==='tea'){
      roll(prop,0xf4dfba,0,0,0,.055,.081,.055)
      roll(prop,0xd8a65e,0,.038,0,.056,.006,.056)
      roll(prop,0x6b351b,0,.042,0,.049,.004,.049)
      part(prop,rim,0xc79655,.057*aisle,0,0,.027,.032,.035)
    }else if(action==='phone'){
      box(prop,0x101522,0,0,0,.083,.15,.014)
      box(prop,0x8fc9df,0,0,-.009,.072,.128,.007)
      oval(prop,0x506474,.022,.051,.008,.011,.013,.005)
    }else if(action==='read'){
      for(const k of [-1,1]){
        box(prop,0x703129,k*.085,0,0,.179,.2,.032).rotation.y=k*.29
        box(prop,0xe7cda3,k*.085,0,-.017,.17,.185,.019).rotation.y=k*.29
      }
    }else if(action==='bag'){
      box(prop,0x613a29,0,0,0,.385,.235,.194)
      box(prop,0x804732,0,.102,0,.392,.058,.201)
      for(const k of [-1,1]){
        box(prop,0x362323,k*.124,.009,0,.04,.253,.206)
        box(prop,0xb98744,k*.124,.054,.105,.055,.052,.012)
        box(prop,0x392825,k*.06,.154,0,.022,.067,.023)
      }
      box(prop,0x392825,0,.183,0,.137,.021,.026)
    }
    // Two links meet at a bent elbow. Targets are expressed in chest space,
    // so the hands stay on the cup, book or case even as the torso leans.
    const hands=[-1,1].map(k=>{
      const shoulder=new T.Vector3(k*.189,.37,0)
      const upper=oval(body,jacket,0,0,0,.075,1,.073)
      const fore=oval(body,jacket,0,0,0,.058,1,.059)
      const palm=oval(body,skin,0,0,0,.036,.046,.047)
      const delta=new T.Vector3(),bend=new T.Vector3(),elbow=new T.Vector3()
      function link(node,a,b){
        node.position.lerpVectors(a,b,.5)
        node.scale.y=a.distanceTo(b)*.5+.036
        node.quaternion.setFromUnitVectors(up,delta.subVectors(b,a).normalize())
      }
      return (x,y,z)=>{
        const point=palm.position.set(x,y,z)
        const half=point.distanceTo(shoulder)*.5
        delta.subVectors(point,shoulder).normalize()
        bend.set(k*.33,-1,-.33)
        bend.addScaledVector(delta,-bend.dot(delta)).setLength(Math.sqrt(Math.max(0,.293**2-half*half)))
        elbow.lerpVectors(shoulder,point,.5).add(bend)
        link(upper,shoulder,elbow);link(fore,elbow,point)
      }
    })
    return (t,st,camZ,forward)=>{
      const dz=camZ-z
      root.visible=face.visible=Math.abs(dz)<(st.low?6.8:11.4)&&(!forward||dz>-.67)
      if(!root.visible)return
      const time=t+index*2.718
      const talk=action==='talk',chat=talk||action==='listen'
      const beat=chat?(t+bay*2)%10:time%12
      const exchange=pulse(beat,.3,1.15,3.65,4.5)
      const answer=pulse(beat,4.53,5.22,7.92,8.7)
      const speak=talk?exchange:answer
      const nod=(talk?answer:exchange)*sin(5.2*t)
      const checking=room==='coach'&&action==='tea'?pulse(t%12,1,1.9,4.1,5):0
      const sip=pulse(beat,1.4,2.92,4.2,5.75)*(1-checking)
      const glance=pulse(beat,7,8.45,10.46,11.34)
      const quiet=action==='sleep'||st.tunnel
      body.rotation.x=.036+.015*sin(time*1.7)+(chat?.103*speak:action==='bag'?.19*exchange:0)
      body.rotation.z=.019*sin(t*1.84+cell)
      head.rotation.set(.055+.019*cos(time*2.2),.12*sin(time*.82),.03*sin(time))
      const near=hands[aisle===1?1:0],far=hands[aisle===1?0:1]
      const table=dining?.277:.06
      near(aisle*.129,table,.324);far(-aisle*.12,table,.334)
      if(chat){
        head.rotation.x+=.122*nod-.052*speak
        head.rotation.y+=aisle*(.46*glance+.08*speak)
        near(aisle*(.123+.063*sin(t*4)*speak),table+speak*(.40-table+.077*cos(5*t)),.33+speak*.118)
      }else if(action==='tea'){
        prop.position.set(aisle*(.105-.101*sip),.278+.295*sip,.365-.182*sip)
        prop.rotation.x=-.39*sip
        near(prop.position.x+aisle*.072,prop.position.y-.012,prop.position.z)
        head.rotation.x+=.18-.245*sip-.55*checking
        head.rotation.y+=aisle*(.51*glance+.71*checking)
        far(-aisle*.112,.06+.325*checking,.33+.098*checking)
      }else if(action==='phone'){
        prop.position.set(aisle*.013,.37+.07*glance,.303)
        prop.rotation.x=-.38
        head.rotation.x+=.484-.26*glance
        near(aisle*.046,prop.position.y-.039,.307)
        far(-aisle*.047,prop.position.y-.013+.026*sin(6*t),.297)
      }else if(action==='bag'){
        prop.position.set(.04*aisle*sin(beat*2)*exchange,.19+.063*exchange,.299)
        head.rotation.x+=.51-.41*glance
        near(prop.position.x+aisle*.039,prop.position.y+.183,.3)
        far(prop.position.x-aisle*.128,prop.position.y+.122,.327)
      }else if(action==='read'){
        prop.position.set(0,.307,.309)
        prop.rotation.x=-.67
        head.rotation.x+=.42-.38*glance
        head.rotation.y+=.098*sin(time*2.33)
        for(const k of [-1,1])hands[(k+1)/2](k*.152,.274,.28)
      }else head.rotation.y-=aisle*(.89+.22*sin(time*.6))
      if(quiet)head.rotation.set(.42+.04*sin(time*1.7),.25*aisle,.19*aisle)
      root.updateMatrixWorld()
      head.matrixWorld.decompose(face.position,face.quaternion,face.scale)
    }
  }
  const actors=seats[room].map(passenger)
  const draws=[]
  for(const [geometry,items] of batches){
    const mesh=new T.InstancedMesh(geometry,fabric,items.length)
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled=false
    for(const item of items)item.color=new T.Color(item.c)
    display.add(mesh)
    draws.push(()=>{
      mesh.count=0
      for(const {node,owner,color} of items)if(owner.visible){
        mesh.setMatrixAt(mesh.count,node.matrixWorld)
        mesh.setColorAt(mesh.count++,color)
      }
      mesh.visible=mesh.count>0
      if(mesh.visible){
        mesh.instanceMatrix.needsUpdate=true
        mesh.instanceColor.needsUpdate=true
      }
    })
  }
  let last=-Infinity
  return (t,st,camZ,forward)=>{
    display.visible=!st.sleeping&&!st.moment
    if(!display.visible)return
    // The background does not need a full skeleton update at monitor speed.
    if(t-last<(st.low?1/18:1/36))return
    last=t
    for(const update of actors)update(t,st,camZ,forward)
    for(const draw of draws)draw()
  }
}
