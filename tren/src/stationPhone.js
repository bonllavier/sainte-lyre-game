import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {sleeve} from './sleeve.js'

// The wrist, phone and fingers share a grip in Cecilia's local coordinates.
// The elbow follows the grip from the opening of her bag to her ear.
export function stationPhone(girl){
  const arm=new T.Group(),grip=new T.Group(),phone=new T.Group()
  girl.body.add(arm)
  arm.add(grip)
  grip.add(phone)
  const reach=sleeve(girl,-1,0x802732,false,arm)
  const skin=new T.MeshStandardMaterial({color:0xdcad96,roughness:.82})
  const finger=new T.SphereGeometry(1,12,8)
  function part(parent,geometry,material,x,y,z){
    const mesh=new T.Mesh(geometry,material)
    mesh.position.set(x,y,z)
    parent.add(mesh)
    return mesh
  }
  function oval(x,y,z,w,h,d){
    const mesh=part(grip,finger,skin,x,y,z)
    mesh.scale.set(w,h,d)
    return mesh
  }
  oval(-.025,-.013,.004,.026,.055,.023)
  for(let i=0;i<4;i++){
    const length=[.032,.037,.033,.026][i]
    oval(-.042+length,.021-i*.016,.021,length,.009,.009).rotation.z=.07
  }
  const thumb=oval(-.028,.009,-.009,.012,.032,.011)
  phone.position.set(.004,.032,.006)
  const casing=new T.MeshStandardMaterial({color:0x194450,metalness:.24,roughness:.47})
  part(phone,new RoundedBoxGeometry(.081,.161,.013,2,.006),casing,0,0,0)
  const glass=new T.MeshStandardMaterial({color:0x172435,emissive:0x649dc4})
  part(phone,new RoundedBoxGeometry(.073,.149,.002,2,.001),glass,0,0,-.007)
  const lens=new T.MeshStandardMaterial({color:0x0c1520,metalness:.52,roughness:.26})
  for(const y of [.045,.063])part(phone,new T.CylinderGeometry(.008,.008,.004,12),lens,-.028,y,.008).rotation.x=Math.PI/2
  const shine=new T.PointLight(0x96ceff,0,.57)
  phone.add(shine)
  shine.position.set(0,.048,-.043)
  const {lerp,smoothstep}=T.MathUtils
  return memo=>{
    arm.visible=!!memo
    girl.arms[0].visible=!memo
    if(!memo)return
    const {take,listen,tap}=memo
    const grasp=smoothstep(take,0,.29),read=smoothstep(take,.29,1)
    const arc=Math.sin(Math.PI*listen)
    const nod=.014*Math.sin(memo.played*2.1)
    girl.body.rotation.x=.05*grasp-.033*listen
    girl.head.rotation.set(.042+.41*grasp-.415*listen+nod,-.21*grasp+.32*listen,.102*listen)
    grip.position.set(
      -.241+.055*grasp+.093*read-.061*listen-.076*arc,
      -.179+.181*grasp+.335*read+.217*listen,
      .108+.055*grasp+.19*read-.295*listen+.052*arc)
    grip.rotation.set(.31*read-.48*listen,-.31*read-1.19*listen,-.09-.14*listen,'ZXY')
    phone.visible=take>.29
    phone.position.y=lerp(-.038,.032,smoothstep(take,.29,.54))
    thumb.rotation.z=-.15-.85*tap
    thumb.position.x=-.028+.014*tap
    const lit=read*(1-listen)*(1-memo.off)
    glass.emissiveIntensity=lit
    shine.intensity=.095*lit
    reach(grip.position.x,grip.position.y-.05*listen,grip.position.z,0,true)
  }
}
