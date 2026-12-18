import { person } from './people.js'
import { texture } from './textures.js'
import * as T from 'three'

const palette = {
  wood:0x683a2b, darkWood:0x301c1b, gold:0xb28b4c, red:0x7e2836,
  cream:0xe2cba1, pine:0x274d40, floor:0x745a45, teal:0x345a54,
  snow:0xb6d1d0, glass:0x193e49, charcoal:0x252529
}
const materials = new Map()
const geometry = new T.BoxGeometry(1,1,1)

function material(color, glow = false) {
  const key = [color, glow].join()
  if (!materials.has(key)) materials.set(key, new T.MeshStandardMaterial({
    map:['wood','darkWood','teal','red','rug'].includes(color)?texture(color):null,
    color:color==='rug'?0x9e3842:palette[color] ?? color, roughness:.86,
    emissive:glow ? (palette[color] ?? color) : 0, emissiveIntensity:glow ? .72 : 0
  }))
  return materials.get(key)
}
function box(parent, x,y,z,w,h,d,color,glow=false) {
  const mesh = new T.Mesh(geometry, material(color,glow))
  mesh.scale.set(w,h,d)
  mesh.position.set(x,y,z)
  parent.add(mesh)
  return mesh
}
function shape(parent, geo,x,y,z,color,glow=false) {
  const mesh = new T.Mesh(geo,material(color,glow))
  mesh.position.set(x,y,z)
  parent.add(mesh)
  return mesh
}
function label(parent, text, x,y,z,w,h) {
  const canvas = document.createElement('canvas')
  canvas.width=512
  canvas.height=128
  const c=canvas.getContext('2d')
  c.fillStyle='#221e1a'
  c.fillRect(0,0,512,128)
  c.strokeStyle='#a98250'
  c.lineWidth=6
  c.strokeRect(8,8,496,112)
  c.fillStyle='#dec399'
  c.font='bold 42px Georgia'
  c.textAlign='center'
  c.textBaseline='middle'
  c.fillText(text,256,66,460)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h), new T.MeshBasicMaterial({map}))
  mesh.position.set(x,y,z)
  parent.add(mesh)
}
function lamp(p,x,y,z) {
  box(p,x,y+.21,z,.06,.44,.06,'gold')
  shape(p,new T.CylinderGeometry(.17,.28,.29,8),x,y+.49,z,0xfac391,true)
  const l=new T.PointLight(0xffb871,13,5)
  l.position.set(x,y+.42,z+.19)
  p.add(l)
}
function desk(p,x,z,w=2.6, color='wood') {
  box(p,x,.53,z,w,1.05,.8,color)
  box(p,x,1.07,z,w+.12,.09,.95,'darkWood')
  for(let i=.18;i<w;i+=.39) box(p,x-w/2+i,.52,z+.408,.27,.79,.025,color==='wood'?'darkWood':'wood')
}
function chair(p,x,z,angle=0) {
  const g=new T.Group()
  g.position.set(x,0,z)
  g.rotation.y=angle
  p.add(g)
  box(g,0,.41,0,.75,.2,.65,'red')
  box(g,0,.71,-.3,.75,.58,.14,'red')
  for (const a of [-.3,.3]) for(const b of [-.25,.25]) box(g,a,.15,b,.08,.31,.08,'darkWood')
}
function tree(p,x,z,size=2.9,fir=false) {
  const g=new T.Group()
  g.position.set(x,0,z)
  g.scale.setScalar(size/3)
  p.add(g)
  box(g,0,.3,0,.23,.6,.23,'wood')
  for(let level=0;level<4;level++){
    const r=.99-level*.19
    const h=.83+level*.49
    shape(g,new T.ConeGeometry(r,1.36,9),0,h,0,fir?0x263e41:'pine')
    if(fir) continue
    for(let j=0;j<12;j++){
      const angle=j*Math.PI/6+level*.8
      shape(g,new T.IcosahedronGeometry(.045,0), Math.sin(angle)*r*.86,h-.37,Math.cos(angle)*r*.86,j%3===0?0xbc4240:0xffc47d,true)
    }
  }
  if(!fir) shape(g,new T.OctahedronGeometry(.16),0,3.02,0,0xffd081,true)
}
function windowUnit(p,x,y,w,h) {
  box(p,x,y,-4.93,w+.15,h+.15,.12,'darkWood')
  box(p,x,y,-4.85,w,h,.04,'glass')
  for(let n=0;n<14;n++){
    const offset=((n*31)%17)/17
    const pine=shape(p,new T.ConeGeometry(.13+offset*.12,.31+offset*.65,3),x-w*.46+n*w*.07,y-h*.36+offset*.2,-4.815,0x25474d)
    pine.scale.z=.08
  }
  for(let n=0;n<35;n++){
    const flake=box(p,x+(Math.sin(n*78.33)*.49)*w,y+(Math.cos(n*11.77)*.46)*h,-4.79,.016+(n%4)*.006,.018,.014,0xb6d1d0,true)
    flake.userData.snow={ bottom:y-h*.47, top:y+h*.47, speed:.09+(n%6)*.025 }
  }
  box(p,x,y-h/2,-4.71,w+.22,.12,.28,'wood')
  for(const offset of [-.5,0,.5]) box(p,x+w*offset,y,-4.76,.065,h,.11,'darkWood')
  box(p,x,y,-4.76,w,.065,.11,'darkWood')
}
function decorate(p,id){
  if(id!=='pool'){
    box(p,0,4.43,-.8,11,.12,8.4,0x574237)
    for(const z of [-4.45,-2.1,.25,2.6]) box(p,0,4.24,z,11,.31,.21,'darkWood')
    for(const x of [-5.1,-1.56,1.86,5.1]){
      box(p,x,2.2,-4.72,.14,4.25,.15,'wood')
      for(const h of [1.3,3.98]) box(p,x,h,-4.71,.24,.1,.21,'gold')
    }
    for(const side of [-1,1]){
      const x=side*5.33
      box(p,x,2.73,-1.76,.08,2.86,6.29,'teal')
      for(let i=0;i<9;i++) box(p,x,.66,-4.49+i*.71,.09,1.19,.59,'wood')
      for(const h of [.14,1.32,3.96]) box(p,x,h,-1.76,.18,.11,6.36,'gold')
      lamp(p,x*.97,2,-1.44)
    }
    for(const x of [-2.72,1.66]){
      box(p,x,3.97,-1.73,.023,.76,.023,'gold')
      shape(p,new T.CylinderGeometry(.13,.34,.29,8),x,3.55,-1.73,0xe3a769,true)
      shape(p,new T.SphereGeometry(.112,8,6),x,3.41,-1.73,0xffd995,true)
    }
  }
  if(id==='lobby'){
    for(let i=0;i<5;i++) for(let j=0;j<4;j++){
      const x=2.35+i*.35,y=2.07+j*.3
      box(p,x,y,-4.53,.33,.285,.11,'darkWood')
      box(p,x,y+.095,-4.46,.26,.023,.03,'gold')
      if((i+j)%4) box(p,x,y-.009,-4.44,.05,.135,.027,'gold')
    }
    for(const x of [-4.73,-1.71]){
      for(let i=0;i<6;i++){
        const fold=box(p,x+i*.085-.19,2.18,-4.45,.108,3.46,.13,i%2?'red':0x58202e)
        fold.rotation.z=(i-2.5)*.028
      }
      box(p,x,1.73,-4.39,.55,.063,.21,'gold')
    }
    for(let i=0;i<4;i++){
      const gift=box(p,-3.9+i*.4,.19,-1.88+.21*Math.sin(i*4),.37,.38,.39,i%2?'red':'pine')
      box(p,gift.position.x,.194,gift.position.z,.062,.406,.405,'gold')
    }
    shape(p,new T.SphereGeometry(.094,12,8),2,1.15,-1.92,'gold')
    box(p,2,1.25,-1.92,.054,.04,.054,'darkWood')
    box(p,2.64,1.13,-1.99,.53,.03,.34,'cream')
    box(p,2.64,1.15,-1.99,.02,.01,.34,'wood')
  }
  if(id==='archive'||id==='booth'||id==='room26'){
    for(let i=0;i<5;i++){
      box(p,-3.86,.243+.446*i,-4.16,1.06,.425,.79,'wood')
      box(p,-3.86,.28+.446*i,-3.74,.22,.06,.09,'gold')
    }
    for(let i=0;i<5;i++){
      const page=box(p,(id==='archive'?2:1.08)+.04*i,1.138+i*.012,-2.61,.32,.01,.47,'cream')
      page.rotation.y=.19*i
    }
  }
  if(id==='room26'){
    box(p,3.84,.23,.47,2.1,.42,2.66,'darkWood')
    box(p,3.84,.54,.47,2.08,.29,2.66,'cream')
    box(p,3.84,.72,-.85,2.18,1.44,.17,'wood')
    for(const x of [3.34,4.35]) box(p,x,.75,-.42,.91,.2,.48,'cream').rotation.x=.25
    box(p,3.84,.687,.91,2.14,.15,1.82,'red')
    box(p,3.84,.77,1.34,2.18,.07,.53,'pine')
  }
  if(id==='hall'){
    for(const x of [-3.76,-.48,2.55]){
      box(p,x,.04,-3.92,1.27,.035,.77,'red')
      shape(p,new T.TorusGeometry(.21,.058,5,12),x,2.23,-4.46,'pine')
      box(p,x,2.02,-4.4,.17,.08,.06,'red')
    }
  }
  if(id==='pool'){
    for(const x of [-3.62,2.14]) for(let i=0;i<6;i++) box(p,x,.44,-3.91+i*.77,.049,.78,.049,'gold')
    for(const x of [-3.62,2.14]) box(p,x,.83,-1.96,.066,.066,3.98,'darkWood')
  }
  if(id==='lounge'){
    for(let i=0;i<18;i++) if(i%7!==2&&i%7!==6) box(p,1.85+i*.096,1.211,-2.36,.044,.042,.18,'charcoal')
    box(p,2.68,1.38,-2.85,1.94,.49,.49,'darkWood')
    for(let i=0;i<6;i++) box(p,-3.41+i*.15,.92,.73,.071,.19,.072,'cream')
  }
}
function door(p,x,text,narrow=false) {
  const w=narrow?.9:1.27
  box(p,x,1.37,-4.76,w+.16,2.76,.18,'darkWood')
  box(p,x,1.35,-4.64,w,2.6,.13,'wood')
  box(p,x,1.46,-4.56,w*.75,1.8,.025,'darkWood')
  shape(p,new T.SphereGeometry(.067,8,6),x+w*.35,1.1,-4.48,'gold')
  label(p,text,x,1.84,-4.53,w*.72,.27)
}
function rug(p,x,z,w,d) {
  box(p,x,.012,z,w,.023,d,'rug')
  for(const s of [-1,1]){
    box(p,x+s*(w/2-.12),.027,z,.045,.01,d-.2,'gold')
    box(p,x,.027,z+s*(d/2-.12),w-.2,.01,.045,'gold')
  }
}
function base(p,id) {
  const outdoors=id==='pool'
  box(p,0,-.11,-.7,11,.21,8.6,outdoors?'snow':'floor')
  if(!outdoors){
    const checks=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({map:texture('tile')}),21*14)
    const tile=new T.Object3D()
    tile.scale.set(.516,.03,.616)
    let index=0
    for(let x=-10;x<=10;x++) for(let z=-7;z<=6;z++){
      tile.position.set(x*.52,-.015,z*.62-.35)
      tile.updateMatrix()
      checks.setMatrixAt(index,tile.matrix)
      checks.setColorAt(index,new T.Color((x+z)%2===0?0x6c5345:0x514439))
      index++
    }
    p.add(checks)
  }
  box(p,0,2.2,-5,11,4.4,.14,outdoors?0x263d42:'teal')
  for(const side of [-1,1]) box(p,side*5.45,1.9,-1.85,.13,3.8,6.4,'darkWood')
  if(outdoors) return
  box(p,0,.64,-4.9,11,1.28,.14,'wood')
  for(let x=-5.25;x<5.4;x+=.38) box(p,x,.62,-4.8,.022,1.16,.031,'darkWood')
  for(const h of [.12,1.28,4.15]) box(p,0,h,-4.77,11,.11,.17,'darkWood')
  for(let x=-5.25;x<5.4;x+=.29) box(p,x,2.73,-4.92,.019,2.7,.018,0x45635b)
  for(const x of [-4.7,4.7]) lamp(p,x,1.9,-4.6)
}
const layouts = {
  lobby(p){
    windowUnit(p,-3.18,2.62,3.3,2.63)
    windowUnit(p,1.15,2.6,2.1,2.59)
    rug(p,.05,.1,4,5.4)
    tree(p,-3.8,-2.68)
    desk(p,2.87,-2.12,3.35)
    person(p,2.95,-2.92,'clerk')
    lamp(p,4.12,1.14,-2.17)
    label(p,'RECEPCIÓN',2.85,.74,-1.649,1.3,.23)
    const clock=shape(p,new T.CylinderGeometry(.32,.32,.07,20),.42,3.16,-4.75,'cream')
    clock.rotation.x=Math.PI/2
    const hand=box(p,.385,3.14,-4.702,.18,.02,.02,'darkWood')
    hand.rotation.z=.52
    box(p,.41,3.21,-4.701,.023,.14,.024,'darkWood').rotation.z=.42
    chair(p,-3.8,-.5,.68)
    chair(p,-3.75,.88,1.13)
    box(p,-3.45,.36,.2,.58,.08,.49,'darkWood')
    label(p,'SANTA CECILIA',2.98,3.58,-4.64,2.43,.43)
    for(let i=0;i<35;i++) shape(p,new T.IcosahedronGeometry(.047,0),-5+i*.29,3.95-Math.abs(Math.sin(i*.34))*.23,-4.64,i%5===0?0xb34032:0xfac181,true)
  },
  hall(p){
    rug(p,0,-1.05,9,2.1)
    door(p,-3.76,'12',true)
    door(p,-.48,'13')
    door(p,2.55,'ARCHIVO')
    label(p,'PLANTA 01',-2.32,2.34,-4.62,1.15,.44)
    label(p,'25',4.48,2.1,-4.62,.47,.24)
    for(const x of [-1.73,1.12,3.75]) lamp(p,x,2.18,-4.56)
  },
  archive(p){
    desk(p,-2.4,-2.53,2.45)
    desk(p,2.52,-2.67,2.8,'darkWood')
    desk(p,.24,-3.16,1.55)
    lamp(p,-3.02,1.13,-2.67)
    box(p,2.83,1.48,-2.78,.91,.65,.55,'charcoal')
    box(p,2.83,1.5,-2.49,.73,.47,.04,0x5b9c8b,true)
    box(p,-2.46,1.14,-2.37,.58,.034,.42,'cream')
    box(p,.31,1.14,-3.04,.46,.04,.27,'charcoal')
    label(p,'CIRCULAR 98',.9,2.7,-4.72,1.68,.41)
    for(let i=0;i<10;i++){
      box(p,-4.3+i*.24,1.82,-4.63,.18,.62,.4,i%2?'red':'cream')
      box(p,-4.3+i*.24,1.49,-4.65,.61,.05,.48,'darkWood')
    }
  },
  lounge(p){
    rug(p,.4,-2.5,7.4,2.9)
    box(p,.4,.11,-2.95,7,.23,2.8,'darkWood')
    for(let i=0;i<28;i++) box(p,-4.93+i*.365,2.58,-4.67,.38,3.58,.22,i%2?'red':0x542832)
    person(p,.45,-3.18,'singer')
    box(p,.02,1.08,-2.86,.035,1.25,.04,'gold')
    shape(p,new T.SphereGeometry(.075,8,5),.02,1.73,-2.86,'charcoal')
    desk(p,2.65,-2.8,1.85,'darkWood')
    for(let i=0;i<18;i++) box(p,1.81+i*.096,1.17,-2.28,.085,.06,.29,'cream')
    box(p,-2.61,.67,-2.58,.048,1.27,.052,'gold')
    box(p,-2.61,1.31,-2.58,.64,.035,.42,'cream').rotation.x=.48
    shape(p,new T.CylinderGeometry(.68,.7,.11,16),-3,.78,.48,'wood')
    box(p,-3,.38,.48,.12,.78,.12,'gold')
    lamp(p,-3,.84,.48)
    chair(p,-3.95,.54,Math.PI/2)
    chair(p,-2.1,.54,-Math.PI/2)
  },
  pool(p){
    box(p,-.72,.02,-1.94,5.68,.04,4,'glass')
    for(const x of [-3.6,2.16]) box(p,x,.06,-1.94,.14,.13,4,'cream')
    for(const z of [-3.94,.06]) box(p,-.72,.06,z,5.83,.13,.17,'cream')
    for(let i=0;i<6;i++) box(p,-1.8+i*.43,.047,-1.95,.022,.012,3.72,'teal')
    chair(p,-1.58,-1.81)
    person(p,-1.58,-1.77,'man')
    tree(p,-4.62,-2.91,3.18,true)
    tree(p,4.49,-3.45,3.68,true)
    door(p,2.86,'SERVICIO')
    label(p,'PISCINA CERRADA',-2.9,2.53,-4.85,1.76,.36)
    lamp(p,1.78,2.33,-4.58)
  },
  booth(p){
    desk(p,.1,-2.96,5.94,'darkWood')
    windowUnit(p,3.25,2.57,3,2.14)
    for(const x of [-1.15,0,1.15]){
      box(p,x,1.52,-3.09,1.03,.76,.61,'charcoal')
      box(p,x,1.53,-2.772,.86,.57,.03,x===0?0xbb514b:0x54877c,true)
    }
    for(let i=0;i<9;i++) box(p,-.61+i*.137,1.134,-2.47,.06,.044,.069,i%2?'cream':'red',i%3===0)
    box(p,-2.45,1.13,-2.7,.61,.034,.41,'cream')
    lamp(p,-2.84,1.12,-3.05)
    label(p,'EN EL AIRE',.05,2.72,-4.68,1.66,.38)
  },
  room26(p){
    rug(p,.2,-.26,5.4,4.9)
    windowUnit(p,1.37,2.68,4.7,2.45)
    tree(p,-3.82,-3.22,1.9)
    desk(p,.02,-2.65,3.43)
    box(p,-.41,1.21,-2.58,.82,.19,.48,'charcoal')
    for(const x of [-.61,-.2]) shape(p,new T.CylinderGeometry(.138,.138,.045,16),x,1.326,-2.61,'gold')
    desk(p,2.9,-2.59,1.42)
    lamp(p,3.15,1.12,-2.62)
    box(p,2.62,1.13,-2.31,.32,.052,.22,'cream')
    chair(p,.05,-1.39,Math.PI)
  }
}

export function makeWorld(canvas, markers, onSelect){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.37
  const camera=new T.PerspectiveCamera(43,1,.1,72)
  const aim=new T.Vector3(0,1.49,-1.2)
  const scenes=new Map()
  const actor=person(new T.Group(),0,0,'player')
  const shadow=shape(actor.group,new T.CircleGeometry(1,16),0,.013,0,'charcoal')
  shadow.rotation.x=-Math.PI/2
  shadow.scale.set(.29,.16,1)
  shadow.material=new T.MeshBasicMaterial({color:0x130f17,transparent:true,opacity:.44,depthWrite:false})
  let portraitMode=false, drag=null
  const inspection=new T.Scene()
  inspection.background=new T.Color(0x162826)
  inspection.add(new T.HemisphereLight(0xffebd8,0xc7b9a5,1.31))
  const keyLight=new T.DirectionalLight(0xffdfba,2.05)
  keyLight.position.set(-2,3,3)
  const rimLight=new T.DirectionalLight(0xa3e2fa,3.1)
  rimLight.position.set(3,2,-3)
  inspection.add(keyLight,rimLight)
  const model=person(inspection,0,0,'player')
  const lens=new T.PerspectiveCamera(32,1,.05,10)
  function portrait(value){
    portraitMode=value
    target=null
    keys.clear()
    drag=null
    model.group.rotation.y=.28
    canvas.style.cursor=value?'grab':''
    canvas.style.touchAction=value?'none':'auto'
  }
  canvas.onpointerdown=e=>{
    if(!portraitMode) return
    canvas.setPointerCapture(e.pointerId)
    drag=e.clientX
  }
  canvas.onpointermove=e=>{
    if(drag===null) return
    model.group.rotation.y+=(e.clientX-drag)*.012
    drag=e.clientX
  }
  canvas.onlostpointercapture=()=>{drag=null}
  const keys=new Set()
  const project=new T.Vector3()
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let scene, room, anchorSpots=[], elapsed=0, previous=0, active=false, target=null
  function build(id){
    const s=new T.Scene()
    s.background=new T.Color(id==='pool'?0x172a37:0x191d1c)
    s.add(new T.HemisphereLight(0xccdfeb,0x704738,1.62))
    const front=new T.DirectionalLight(0xffdbab,1.87)
    front.position.set(-4,6,5)
    s.add(front)
    const back=new T.DirectionalLight(0x94c5e2,.78)
    back.position.set(2,4,-3)
    s.add(back)
    base(s,id)
    layouts[id](s)
    decorate(s,id)
    s.userData.flakes=[]
    s.traverse(o=>{ if(o.userData.snow) s.userData.flakes.push(o) })
    if(id==='pool'){
      const positions=new Float32Array(160*3)
      for(let i=0;i<positions.length;i+=3){
        positions[i]=(Math.random()-.5)*12
        positions[i+1]=Math.random()*7
        positions[i+2]=Math.random()*8-4.5
      }
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.BufferAttribute(positions,3))
      s.userData.outside=new T.Points(geo,new T.PointsMaterial({color:0xd2e2df,size:.036,transparent:true,opacity:.8}))
      s.add(s.userData.outside)
    }
    scenes.set(id,s)
    return s
  }
  function visit(id,spots){
    room=id
    scene=scenes.get(id) ?? build(id)
    scene.add(actor.group)
    actor.group.position.set(-.48,.03,1.22)
    actor.group.rotation.y=.55
    target=null
    markers.replaceChildren()
    anchorSpots=spots.map(([key,name,x,y,z],index)=>{
      const button=document.createElement('button')
      button.className='hotspot'
      button.textContent=name
      button.dataset.spot=key
      button.title=name
      button.addEventListener('click',()=>approach(index))
      markers.append(button)
      return {key, xyz:new T.Vector3(x,y,z),button}
    })
    resize()
  }
  function approach(index){
    const item=anchorSpots[index]
    if(!item || !active) return
    const x=T.MathUtils.clamp(item.xyz.x,-4.18,4.18)
    const z=T.MathUtils.clamp(item.xyz.z+(item.xyz.z<0?1.04:0),-2,2.3)
    target={x,z,key:item.key}
  }
  function closest(){
    let index=0, best=Infinity
    anchorSpots.forEach((spot,i)=>{
      const d=Math.hypot(spot.xyz.x-actor.group.position.x,spot.xyz.z-actor.group.position.z)
      if(d<best){best=d;index=i}
    })
    approach(index)
  }
  function resize(){
    const {clientWidth:w,clientHeight:h}=canvas
    if(!w || !h) return
    renderer.setSize(w,h,false)
    camera.aspect=w/h
    lens.aspect=w/h
    lens.position.set(0,1.48,Math.max(1.85,1.5/lens.aspect))
    lens.lookAt(0,1.31,0)
    lens.updateProjectionMatrix()
    const portrait=camera.aspect<1.25
    const depth=portrait?9.7+(1.25-camera.aspect)*7:8.05
    camera.position.set(room==='hall'?.38:1.4,portrait?3.8:3.18,depth)
    camera.lookAt(aim)
    camera.updateProjectionMatrix()
  }
  new ResizeObserver(resize).observe(canvas.parentElement)
  function tick(now){
    requestAnimationFrame(tick)
    if(!scene || !canvas.clientWidth || !canvas.clientHeight || now-previous<30) return
    const dt=Math.min((now-(previous||now))/1000,.05)
    previous=now
    elapsed+=dt
    if(portraitMode){
      model.animate(reduced?0:elapsed,false)
      renderer.render(inspection,lens)
      return
    }
    const p=actor.group.position
    let dx=0,dz=0
    if(active){
      dx=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'))
      dz=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'))
      if(dx || dz) target=null
      if(target){
        dx=target.x-p.x
        dz=target.z-p.z
        if(Math.hypot(dx,dz)<.13){
          const key=target.key
          target=null
          dx=0
          dz=0
          onSelect(key)
        }
      }
    }
    if(dx || dz){
      const distance=Math.hypot(dx,dz)
      const step=target?Math.min(1,dt*6.8/distance):dt*3.1/distance
      p.x=T.MathUtils.clamp(p.x+dx*step,-4.18,4.18)
      p.z=T.MathUtils.clamp(p.z+dz*step,-2.1,2.35)
      actor.group.rotation.y=Math.atan2(dx,dz)
    }
    actor.animate(elapsed,Boolean(dx||dz))
    if(!reduced){
      for(const flake of scene.userData.flakes){
        const {top,bottom,speed}=flake.userData.snow
        flake.position.y-=dt*speed
        if(flake.position.y<bottom) flake.position.y=top
      }
      const snow=scene.userData.outside?.geometry.attributes.position
      if(snow){
        for(let i=1;i<snow.array.length;i+=3){
          snow.array[i]-=dt*(.35+i%9*.024)
          if(snow.array[i]<0) snow.array[i]=7
        }
        snow.needsUpdate=true
      }
    }
    for(const item of anchorSpots){
      project.copy(item.xyz).project(camera)
      item.button.style.setProperty('--spot-x',50+project.x*50+'%')
      item.button.style.top=50-project.y*50+'%'
    }
    renderer.render(scene,camera)
  }
  requestAnimationFrame(tick)
  return {visit,closest,portrait,key:(key,pressed)=>pressed?keys.add(key):keys.delete(key),
    focus(value){active=value;if(!value){keys.clear();target=null}}}
}
