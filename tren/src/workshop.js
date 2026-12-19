import {batchStatic} from './railwayArt.js'
import * as T from 'three'
import {fabric,halo} from './materials.js'

export function workshop(){
  const room=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.01,30)
  const wood=new T.MeshStandardMaterial({map:fabric('walnut'),roughness:.72})
  const metal=(color,roughness=.31)=>new T.MeshStandardMaterial({color,roughness,metalness:.53})
  const brass=metal(0xe5a144),gold=metal(0xffd68c),iron=metal(0x443132),steel=metal(0xbfcdd8)
  const felt=new T.MeshStandardMaterial({color:0x390f19})
  const block=new T.BoxGeometry()
  function piece(g,material,x,y,z,w,h,d,parent=room){
    const mesh=new T.Mesh(g,material)
    mesh.scale.set(w,h,d);mesh.position.set(x,y,z);parent.add(mesh)
    return mesh
  }
  const box=(...args)=>piece(block,...args)
  const tube=new T.CylinderGeometry(.5,.5,1,48)
  const rod=(mat,x,y,z,length,diam,parent)=>piece(tube,mat,x,y,z,diam,length,diam,parent).rotateZ(Math.PI/2)
  const backdrop=new T.TextureLoader().load(import.meta.env.BASE_URL+'taller.webp')
  backdrop.colorSpace=T.SRGBColorSpace
  box(new T.MeshBasicMaterial({map:backdrop}),0,.23,-2.2,8,4.5,.02)
  box(wood,0,-.04,0,4,.08,2.3)
  const shelf=new T.Group()
  room.add(shelf)
  shelf.position.set(0,0,-.73)
  box(felt,0,.33,-.12,1.47,.66,.02,shelf)
  for(const x of [-.73,.73])box(wood,x,.33,0,.045,.69,.25,shelf)
  for(let row=0;row<4;row++){
    box(wood,0,row*.218+.017,0,1.5,.034,.25,shelf)
    box(brass,0,row*.218+.02,.127,1.48,.004,.005,shelf)
    if(row===3)break
    for(let j=0;j<10;j++){
      const x=(j-4.5)*.142,y=row*.218+.114
      const roll=piece(tube,brass,x,y,0,.103,.193,.103,shelf)
      roll.rotateX(Math.PI/2)
      for(const side of [-1,1])piece(tube,gold,0,side*.49,0,1.11,.045,1.11,roll)
      piece(tube,iron,0,.54,0,.23,.06,.23,roll)
      box(wood,x,y-.068,0,.107,.033,.176,shelf)
    }
  }
  const player=new T.Group()
  room.add(player)
  box(wood,0,.081,0,.69,.16,.45,player)
  box(felt,0,.164,0,.651,.01,.416,player)
  for(const y of [.025,.145])box(brass,0,y,0,.694,.008,.454,player)
  box(gold,0,.099,.229,.081,.059,.012,player)
  box(iron,0,.098,.238,.013,.025,.005,player)
  const lid=new T.Group()
  player.add(lid);lid.position.set(0,.16,-.22);lid.rotation.x=-.22
  box(wood,0,.225,0,.688,.45,.048,lid)
  box(brass,0,.225,.026,.628,.39,.006,lid)
  box(felt,0,.225,.031,.618,.38,.006,lid)
  const photo=new T.TextureLoader().load(import.meta.env.BASE_URL+'postal.webp?sandia=1')
  photo.colorSpace=T.SRGBColorSpace
  box(new T.MeshBasicMaterial({map:photo}),0,.225,.035,.42,.28,.005,lid)
  const cylinder=new T.Group()
  player.add(cylinder)
  cylinder.position.set(0,.261,-.046)
  rod(brass,0,0,0,.425,.149,cylinder)
  rod(iron,0,0,0,.6,.043,cylinder)
  for(const side of [-1,1]){
    rod(gold,.21*side,0,0,.015,.161,cylinder)
    box(brass,.26*side,.219,-.046,.05,.112,.095,player)
  }
  const pins=new T.InstancedMesh(block,gold,350)
  for(let i=0;i<350;i++){
    const a=i*2.4
    pins.setMatrixAt(i,new T.Matrix4().makeTranslation((i%35-17)*.011,.075*Math.cos(a),.075*Math.sin(a)).scale(new T.Vector3(.003,.006,.006)))
  }
  cylinder.add(pins)
  for(let j=0;j<35;j++)box(steel,(j-17)*.011,.23,.096,.009,.009,.134,player).rotation.x=.25
  box(brass,0,.226,.153,.442,.044,.04,player)
  // Gilt beading, corner brackets and the winding key of the music box.
  for(const side of [-1,1]){
    box(gold,side*.332,.225,.027,.006,.421,.005,lid)
    box(gold,0,.225+side*.21,.027,.671,.006,.005,lid)
    box(gold,side*.228,.225,.038,.005,.305,.006,lid)
    box(gold,0,.225+side*.151,.038,.461,.005,.006,lid)
    for(const end of [-1,1]){
      box(brass,side*.319,.079,.219*end,.061,.115,.022,player)
      box(brass,side*.34,.079,.20*end,.014,.115,.059,player)
      box(iron,side*.292,.013,.185*end,.085,.026,.059,player)
    }
    for(const h of [.044,.118])piece(tube,gold,side*.318,h,.233,.011,.007,.011,player).rotateX(Math.PI/2)
    for(let j=0;j<3;j++)piece(tube,gold,side*(.11+j*.043),.25,.154,.008,.007,.008,player)
  }
  rod(brass,.389,.078,0,.092,.018,player)
  box(gold,.435,.108,0,.018,.084,.018,player)
  rod(wood,.463,.147,0,.052,.021,player)
  batchStatic(shelf)
  batchStatic(player,cylinder)
  const lamp=new T.PointLight(0xffca82,2,4)
  lamp.position.set(-.51,.83,.36)
  room.add(lamp,new T.HemisphereLight(0xffdca5,0x6b4338,1.18))
  const rim=new T.PointLight(0xffebbd,1.16,3)
  rim.position.set(.52,.7,-.11);room.add(rim)
  const glow=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,blending:T.AdditiveBlending}))
  glow.position.copy(lamp.position);room.add(glow)
  return (renderer,aspect,film,t)=>{
    const rack=film.type==='rack',narrow=aspect<1
    player.visible=!rack
    cylinder.rotation.x=film.playing?film.t*.32:0
    cam.aspect=aspect;cam.fov=narrow?56:38;cam.updateProjectionMatrix()
    const sway=.06*Math.sin(t*.23)
    if(rack){
      cam.position.set(.24+sway,.53,-.67+Math.max(1.72,1.84/aspect))
      cam.lookAt(0,.16,-.67)
    }else{
      cam.position.set(.29+sway,.67,.84+(narrow?.45:0))
      cam.lookAt(0,film.playing?.29:.184,0)
    }
    renderer.render(room,cam)
  }
}
