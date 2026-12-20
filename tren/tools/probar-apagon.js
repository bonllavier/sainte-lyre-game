// Con Vite, desde la consola del navegador:
// (await import('/tools/probar-apagon.js')).probarApagon()
import * as T from 'three'
import {staging} from '../src/blocking.js'
import {carriageCast} from '../src/carriageCast.js'

export function probarApagon(){
  const coach=new T.Group(),camera=new T.PerspectiveCamera(65,16/9,.032,170)
  coach.position.z=12 // El vagón puede estar desplazado tras un cruce.
  const {guests,play}=carriageCast(coach,'night')
  const guide=guests.find(actor=>actor.kind==='guide')
  const original=new Map()
  guide.group.traverse(mesh=>{
    if(mesh.isMesh)original.set(mesh,[mesh.material,mesh.visible])
  })
  const cap=guide.head.getObjectByName('cap')
  const stage=staging(coach,'night')
  const light=coach.children.find(object=>object.isPointLight)
  const rim=new T.PointLight()
  const chase={round:4,run:1,yaw:0}
  const state={arrival:true,black:true,chase}
  const world=mesh=>mesh.getWorldPosition(new T.Vector3())
  function frame(t){
    play(t,state,kind=>kind!=='guide'||!state.arrival)
    stage(state,camera,t,1/60,guests,rim)
  }
  frame(0)
  if(guide.group.visible||light.intensity)throw Error('El farol delata a Vale antes de la canción')
  for(let i=0;i<=70;i++){
    chase.rescue=i/70
    frame(i/10)
    if(!guide.group.visible)throw Error('Falta la silueta en el rescate')
    if(cap.visible)throw Error('La gorra delata a la revisora')
    guide.group.traverseVisible(mesh=>{
      if(!mesh.isMesh||mesh.parent===guide.handle)return
      const m=mesh.material
      if(!m.isMeshBasicMaterial||m.color.getHex()!==0||m.fog)throw Error('Hay rasgos iluminados durante el rescate')
    })
    if(world(light).distanceTo(world(guide.lantern))>1e-5)throw Error('Luz separada del farol')
    if(i===35&&!(light.intensity>0&&guide.group.position.y<0))throw Error('Falta la pose junto a Vale')
  }
  if(light.intensity||guide.group.position.y!==0)throw Error('La revisora no terminó de retirarse')
  const door=guide.group.position.z
  state.black=false
  frame(8)
  if(guide.group.visible||light.intensity)throw Error('El rescate continúa tras volver la luz')
  for(const [mesh,[material,visible]] of original){
    if(mesh.material!==material||mesh.visible!==visible)throw Error('Quedó oculta parte de la revisora')
  }
  if(!cap.visible)throw Error('La gorra sigue oculta después del apagón')
  state.chase=null
  state.arrival=false
  frame(9)
  if(!guide.group.visible||guide.group.position.z===door)throw Error('La revisora no volvió al pasillo')
  return 'Apagón, farol, retirada y regreso al pasillo verificados'
}
