import {scarf} from './scarf.js'
import {portrait} from './portrait.js'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Cross-sections follow the body from the feet upwards, in metres.
// Each row describes height, half-width, depth radius and optional centre offsets.
function section(rows, sides=18){
  const points=[], indices=[]
  rows.forEach(([y,w,d,z=0,x=0],i)=>{
    for(let j=0;j<sides;j++){
      const a=j*2*Math.PI/sides
      points.push(x+w*Math.sin(a),y,z+d*Math.cos(a))
      const k=i*sides+j, next=i*sides+(j+1)%sides
      if(i) indices.push(k-sides,next-sides,k,k,next-sides,next)
    }
  })
  const end=(rows.length-1)*sides
  for(let j=1;j<sides-1;j++) indices.push(0,j+1,j,end,end+j,end+j+1)
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

const surface=new T.MeshStandardMaterial({vertexColors:true,roughness:.84,flatShading:false,side:T.DoubleSide})
// Batch clothing, face and accessories into one draw call per moving joint.
function finish(part){
  const pieces=[]
  for(const item of [...part.children]){
    if(!item.userData.tint) continue
    item.updateMatrix()
    const geo=item.geometry.index?item.geometry.toNonIndexed():item.geometry
    geo.applyMatrix4(item.matrix)
    geo.deleteAttribute('uv')
    const color=new T.Color(item.userData.tint)
    const colors=[]
    for(let i=0;i<geo.attributes.position.count;i++) colors.push(color.r,color.g,color.b)
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    pieces.push(geo)
    part.remove(item)
  }
  part.add(new T.Mesh(mergeGeometries(pieces),surface))
}
function joint(parent,x,y,z){
  const group=new T.Group()
  group.position.set(x,y,z)
  parent.add(group)
  return group
}
function piece(parent,geo,color,x=0,y=0,z=0){
  const obj=new T.Mesh(geo,surface)
  obj.userData.tint=color
  obj.position.set(x,y,z)
  parent.add(obj)
  return obj
}
function oval(p,color,x,y,z,w,h,d){
  const mesh=piece(p,new T.SphereGeometry(1,16,12),color,x,y,z)
  mesh.scale.set(w,h,d)
  return mesh
}
function line(p,color,a,b,r){
  const start=new T.Vector3(...a), end=new T.Vector3(...b)
  const mid=start.clone().lerp(end,.5)
  const rod=piece(p,new T.CylinderGeometry(r,r,start.distanceTo(end),6),color,...mid)
  rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize())
}
const headAssets=new Map()
// Isolate materials before fading a reflection, never mutate shared wardrobe materials.
export function translucent(root,amount){
  root.traverse(m=>{
    if(!m.isMesh)return
    if(!m.userData.isolated){
      const source=m.material
      m.material=source.clone()
      m.material.onBeforeCompile=source.onBeforeCompile
      m.material.transparent=true
      m.material.side=T.FrontSide
      m.userData.isolated=true
    }
    m.material.opacity=amount
  })
}
export function person(parent,x,z,role,{bag=true}={}){
  const king=role==='king',kid=role==='grandchild'
  const kind=king?'man':kid?'child':role
  const group=joint(parent,x,0,z)
  const player=kind==='player'||kind==='guide', woman=kind!=='man'
  if(kind==='child') group.scale.set(.76,.8,.76)
  const skin=player?0xdcad96:kind==='author'?0xd4a68d:0xb97b58
  const jacket=kid?0x92b4d5:king?0x394e46:{guide:0x14344a,child:0xab4237,author:0x674869,player:0x802732,singer:0x20544d,clerk:0xd5c4a5,man:0x43464e}[kind]
  const gold=0xe2af65, boots=0x382522, pants=0x272732
  const body=joint(group,0,.9,0)
  const legs=[], arms=[], knees=[]
  piece(body,section([[-.115,.146,.109,-.012],[-.03,.17,.12],[.105,.135,.096],[.26,.165,.121,.015],[.33,.18,.122,.012],[.43,woman?.194:.224,.099],[.465,.118,.08],[.485,.06,.056]]),jacket)
  piece(body,section([[.437,.064,.062],[.484,.049,.046],[.514,.045,.047],[.568,.048,.05]] ,32),skin)
  piece(body,section([[.29,.008,.006,.144],[.414,.088,.024,.101],[.48,.069,.065,.014]]),0xe3c69b)
  piece(body,section([[-.072,.17,.122],[-.035,.174,.125]]),boots)
  for(const side of [-1,1]){
    const arm=joint(body,side*(woman?.183:.219),.389,0)
    arms.push(arm)
    piece(arm,section([[-.523,.042,.046,.085],[-.466,.048,.05,.071],[-.34,.054,.061,.014],[-.259,.056,.058,-.018],[-.23,.068,.068,-.017],[-.066,.073,.075],[.02,.061,.062],[.05,.029,.035]]),jacket)
    piece(arm,section([[-.53,.046,.05,.09],[-.49,.05,.055,.08]]),boots)
    finish(arm)
    const hand=joint(arm,0,0,0)
    hand.name='hand'
    oval(hand,skin,0,-.579,.101,.033,.081,.042)
    oval(hand,skin,-side*.024,-.564,.131,.016,.04,.018)
    finish(hand)
    const thigh=joint(group,side*.083,.862,0)
    const knee=joint(thigh,0,-.39,0)
    legs.push(thigh)
    knees.push(knee)
    piece(thigh,section([[-.428,.055,.058,.01],[-.36,.062,.072],[-.167,.078,.084],[-.051,.086,.105,-.009],[.049,.079,.097]]),pants)
    piece(knee,section([[-.398,.043,.049],[-.26,.055,.065,-.01],[-.147,.061,.071,-.015],[-.024,.053,.064],[.031,.05,.056]]),pants)
    piece(knee,section([[-.47,.059,.125,.048],[-.432,.063,.124,.05],[-.397,.059,.102,.036],[-.356,.054,.06],[-.287,.06,.064]]),boots)
    piece(knee,section([[-.467,.062,.128,.05],[-.446,.063,.129,.05]]),0x18151b)
    finish(thigh)
    finish(knee)
    line(body,player?0xb55548:boots,[side*.083,.448,.087],[side*.009,.275,.146],.013)
  }
  for(let i=0;i<4;i++) oval(body,gold,.011,.207-i*.064,.143-i*.006,.009,.009,.007)
  if(player){
    line(body,boots,[.154,.444,.075],[.044,.29,.158],.018)
    line(body,boots,[.044,.29,.158],[-.167,-.059,.135],.018)
    piece(body,section([[-.167,.108,.046],[-.034,.116,.049],[.004,.104,.037]]),0x673b28,-.173,0,.117)
    oval(body,gold,-.17,-.076,.166,.019,.015,.008)
  }
  if(kind==='player'&&bag){
    // Oiled leather satchel, overlapping flap, straps and buckle hardware.
    const leather=0x67351e,edge=0x301b19
    piece(body,section([[-.022,.114,.06],[.002,.163,.094],[.31,.168,.097],[.376,.135,.077],[.39,.09,.055]],18),leather,0,.012,-.196)
    piece(body,section([[.18,.112,.035],[.214,.159,.066],[.348,.167,.076],[.407,.118,.04]],18),0x804328,0,.01,-.235)
    piece(body,section([[.013,.121,.031],[.034,.137,.045],[.145,.133,.041],[.159,.119,.032]]),edge,0,0,-.257)
    for(const side of [-1,1]){
      const x=side*.086
      piece(body,new T.BoxGeometry(.036,.29,.019),edge,x,.218,-.309)
      for(const d of [-1,1]){
        piece(body,new T.BoxGeometry(.054,.008,.014),gold,x,.177+.022*d,-.329)
        piece(body,new T.BoxGeometry(.008,.044,.014),gold,x+.024*d,.177,-.329)
      }
      line(body,edge,[x,.356,-.309],[x,.403,-.191],.016)
      line(body,edge,[x,.403,-.191],[side*.129,.434,-.047],.016)
    }
    for(const side of [-1,1])line(body,boots,[side*.139,.44,.076],[side*.129,.05,.11],.017)
  }
  let handle
  if(kind==='guide'){
    const a=handle=joint(arms[1],0,0,0)
    piece(a,new T.TorusGeometry(.059,.007,6,12),gold,0,-.63,.12)
    piece(a,new T.CylinderGeometry(.068,.078,.157,10),gold,0,-.76,.12)
    for(const y of [-.842,-.68])piece(a,new T.CylinderGeometry(.09,.09,.023,10),boots,0,y,.12)
    finish(a)
  }
  const trim=new T.Color(jacket).lerp(new T.Color(0xbaa595),.095)
  for(const side of [-1,1]){
    const path=[[.204,.008,.007,.142,.014],[.33,.047,.018,.128,.065],[.39,.058,.019,.104,.094],[.407,.031,.018,.094,.092],[.424,.052,.02,.089,.105],[.472,.019,.016,.052,.074]]
    piece(body,section(path.map(([y,w,d,z,x])=>[y,w,d,z,x*side])),trim)
    if(kind==='guide'){
      line(body,gold,[side*.013,.214,.151],[side*.142,.393,.12],.0026)
      line(body,gold,[side*.142,.393,.12],[side*.091,.415,.112],.0026)
      line(body,gold,[side*.091,.415,.112],[side*.144,.428,.104],.0026)
      line(body,gold,[side*.144,.428,.104],[side*.07,.472,.068],.0026)
    }
  }
  if(kind==='guide'){
    piece(body,section([[.448,.078,.074,.025],[.477,.077,.073,.017],[.505,.069,.066,.008]],36),0xd6c6ac)
    for(const side of [-1,1]){
      piece(body,section([[.39,.001,.003,.128,side*.044],[.435,.029,.009,.12,side*.041],[.476,.023,.015,.089,side*.032],[.499,.011,.009,.072,side*.035]]),0xffedcf)
    }
    piece(body,section([[.304,.002,.006,.151],[.34,.026,.008,.149],[.421,.013,.009,.126],[.448,.021,.012,.117],[.46,.018,.009,.114]]),0x7a1b2b)
    oval(body,gold,-.108,.339,.136,.027,.009,.004)
    oval(body,gold,0,.425,.141,.006,.006,.004)
  }else if(kind!=='player'){
    const cloth=kind==='child'?0xe2b270:kind==='author'?0x513047:kind==='singer'?0x986247:0x876151
    for(let j=0;j<3;j++){
      const ring=piece(body,new T.TorusGeometry(.099+j*.009,.026,10,36),cloth,0,.478-j*.019,0)
      ring.rotation.x=1.48-j*.072
      ring.rotation.y=.18-j*.143
    }
    piece(body,section([[.206,.046,.012,.149,-.045],[.282,.046,.018,.154,-.047],[.407,.041,.022,.127,-.038],[.454,.037,.012,.124,-.023]]),cloth)
    for(let i=0;i<3;i++)line(body,0xe2b883,[-.088,.22+i*.008,.158],[0,.22+i*.008,.158],.002)
  }
  finish(body)
  const head=joint(body,0,.545,.017)
  if(!headAssets.has(role)){
    portrait(head,king?role:kind,skin,jacket,{piece,oval,line,section})
    if(kind==='guide')finish(head.getObjectByName('cap'))
    if(kind==='player')finish(head.getObjectByName('beret'))
    finish(head)
    // Every copy shares the hair material, so they need the same live uniforms too.
    headAssets.set(role,{node:head.clone(),hair:head.userData.hair})
  }else{
    const {node,hair}=headAssets.get(role)
    for(const child of node.children)head.add(child.clone())
    if(hair)head.userData.hair=hair
  }
  if(king){
    const crown=joint(head,0,.217,0)
    crown.name='crown'
    piece(crown,new T.CylinderGeometry(.128,.119,.052,24),gold)
    for(let j=0;j<10;j++){
      const u=j*Math.PI/5
      piece(crown,new T.ConeGeometry(.041,.062,4),0xffdb69,.121*Math.sin(u),.054,.121*Math.cos(u)).rotation.y=u
    }
    finish(crown)
    for(const side of [-1,1]){
      oval(head,0xb2aaa1,side*.02,.033,.093,.028,.011,.011).rotation.z=-side*.22
      oval(head,0xb9b4ad,side*.082,.121,-.014,.024,.061,.066)
    }
    finish(head)
    const rug=joint(body,0,.31,0)
    oval(rug,0x7a3330,0,0,0,.321,.16,.165)
    for(let j=-2;j<=2;j++)oval(rug,0xe4ac71,j*.095,0,0,.007,.151,.167*Math.sqrt(1-(j*.095/.33)**2))
    finish(rug)
  }
  if(kid){
    group.scale.setScalar(.67)
    for(const knee of knees){piece(knee,new T.CylinderGeometry(.064,.066,.18,12),0x803036,0,-.332,0);finish(knee)}
    for(let j=0;j<5;j++)line(body,0xf1e2db,[-.13,.04*j,.139],[.13,.04*j,.139],.006)
    finish(body)
  }
  if(kind==='man'){
    legs.forEach(leg=>leg.rotation.x=-1.42)
    knees.forEach(knee=>knee.rotation.x=1.45)
    group.position.y=-.37
  }
  if(kind==='child')head.scale.setScalar(1.08)
  let lantern
  if(kind==='guide'){
    lantern=new T.Mesh(new T.CylinderGeometry(.075,.081,.134,10),new T.MeshBasicMaterial({color:0xffbc45}))
    lantern.position.set(0,-.76,.12);handle.add(lantern)
  }
  return {group,kind:role,scarf:kind==='player'?scarf(body):null,lantern,handle,body,head,arms,legs,knees,animate(t,moving,pose=''){
    const stride=moving?Math.sin(t*11):0
    body.position.y=.9+(moving?.023*Math.abs(stride):.003*Math.sin(t*2.2))
    body.rotation.y=stride*.1
    head.rotation.y=moving?0:.16*Math.sin(t*.72)
    arms.forEach((arm,i)=>{
      const side=i?1:-1
      arm.rotation.z=side*.104
      arm.rotation.x=.03-side*stride*.33
      legs[i].rotation.x=side*stride*.48
      knees[i].rotation.x=moving?.46*Math.max(0,side*Math.cos(t*11)):0
      if(pose==='hug'||pose==='duck'||pose==='sleep'){
        const sit=pose==='sleep'
        legs[i].rotation.x=sit?-1.55:-2.33
        knees[i].rotation.x=sit?1.54:2.68
        arms[i].rotation.x=sit?-.64:-1.28
        arms[i].rotation.z=-side*.2
        head.rotation.x=sit?.72:.31
      }else head.rotation.x=0
      if(pose==='horns')arms[i].rotation.z=2.81*side
      if(pose==='step'&&i===0){legs[i].rotation.x=-1;knees[i].rotation.x=1.3}
    })
  }}
}
