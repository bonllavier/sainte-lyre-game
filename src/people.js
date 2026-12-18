import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Cross-sections follow the body from the feet upwards, in metres.
// Each row describes height, half-width, depth radius and optional centre offsets.
function section(rows, sides=10){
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

const surface=new T.MeshStandardMaterial({vertexColors:true,roughness:.84,flatShading:true,side:T.DoubleSide})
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
  const mesh=piece(p,new T.SphereGeometry(1,8,6),color,x,y,z)
  mesh.scale.set(w,h,d)
  return mesh
}
function line(p,color,a,b,r){
  const start=new T.Vector3(...a), end=new T.Vector3(...b)
  const mid=start.clone().lerp(end,.5)
  const rod=piece(p,new T.CylinderGeometry(r,r,start.distanceTo(end),6),color,...mid)
  rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize())
}
export function person(parent,x,z,kind){
  const group=joint(parent,x,0,z)
  const player=kind==='player', woman=player||kind==='singer'
  const hair=kind==='clerk'?0x685d52:0x24191c
  const skin=player?0xd79d79:0xc99475
  const jacket={player:0x802732,singer:0x20544d,clerk:0xd5c4a5,man:0x43464e}[kind]
  const gold=0xe2af65, boots=0x382522, pants=0x272732
  const body=joint(group,0,.9,0)
  const legs=[], arms=[], knees=[]
  piece(body,section([[-.115,.146,.109,-.012],[-.03,.17,.12],[.105,.135,.096],[.26,.165,.121,.015],[.33,.18,.122,.012],[.43,woman?.194:.224,.099],[.465,.118,.08],[.485,.06,.056]]),jacket)
  piece(body,section([[.437,.064,.062],[.54,.051,.055],[.607,.064,.06]]),skin)
  piece(body,section([[.29,.008,.006,.144],[.414,.088,.024,.101],[.48,.069,.065,.014]]),0xe3c69b)
  piece(body,section([[-.072,.17,.122],[-.035,.174,.125]]),boots)
  for(const side of [-1,1]){
    const arm=joint(body,side*(woman?.183:.219),.389,0)
    arms.push(arm)
    piece(arm,section([[-.523,.042,.046,.085],[-.466,.048,.05,.071],[-.34,.054,.061,.014],[-.259,.056,.058,-.018],[-.23,.068,.068,-.017],[-.066,.073,.075],[.02,.061,.062],[.05,.029,.035]]),jacket)
    piece(arm,section([[-.53,.046,.05,.09],[-.49,.05,.055,.08]]),boots)
    oval(arm,skin,0,-.579,.101,.033,.081,.042)
    oval(arm,skin,-side*.024,-.564,.131,.016,.04,.018)
    finish(arm)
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
  finish(body)
  const head=joint(body,0,.545,.017)
  piece(head,section([[-.018,.032,.045,.042],[.015,.068,.072,.024],[.074,.09,.092,.012],[.14,.093,.096],[.188,.08,.082],[.213,.054,.053]] ,12),skin)
  piece(head,section([[.047,.015,.012,.102],[.057,.014,.023,.101],[.099,.01,.006,.097]],6),0xc78a6a)
  oval(head,0x853f3c,0,.025,.099,.026,.005,.004)
  oval(head,hair,0,.161,-.027,.108,.083,.111)
  for(const side of [-1,1]){
    oval(head,skin,side*.093,.061,0,.016,.029,.016)
    oval(head,0xefe1cc,side*.039,.085,.097,.023,.009,.008)
    oval(head,0x251919,side*.039,.085,.104,.007,.007,.003)
    line(head,hair,[side*.019,.108,.102],[side*.054,.113,.091],.004)
    line(head,hair,[side*.054,.113,.091],[side*.067,.109,.081],.003)
    line(head,hair,[side*.022,.089,.103],[side*.053,.094,.099],.002)
    oval(head,0xffedcf,side*.039-.002,.088,.107,.0016,.0016,.001)
    if(player){
      piece(head,new T.TorusGeometry(.041,.0036,5,16),gold,side*.045,.082,.117)
      line(head,gold,[side*.086,.09,.117],[side*.096,.087,0],.003)
      piece(head,new T.TorusGeometry(.012,.0028,4,10),gold,side*.103,.029,0)
    }
  }
  if(player) line(head,gold,[-.009,.084,.119],[.009,.084,.119],.004)
  if(player){
    oval(head,0x704432,-.051,.054,.093,.0028,.0028,.003)
    oval(head,0x704432,-.029,.011,.091,.0025,.0025,.003)
  }
  if(woman){
    for(const side of [-1,1]){
      oval(head,hair,side*.054,.186,.028,.067,.061,.063).rotation.z=side*-.44
      oval(head,0x322122,side*.093,.126,.024,.035,.085,.054).rotation.z=side*.21
      for(let n=0;n<5;n++){
        const offset=.014*Math.sin(n*2)
        oval(head,n%2?0x342222:hair,side*(.107+offset),.064-n*.058,.034+offset,.032,.063,.032).rotation.z=side*(n%2?.39:-.35)
      }
    }
    for(let i=0;i<13;i++){
      const a=(i-6)*.32, sx=Math.sin(a), sz=-Math.cos(a)
      const length=.21+.044*Math.sin(i*4)
      const curl=[[-length,.007,.013],[-.135,.036,.041],[-.06,.043,.048],[.018,.04,.046],[.116,.039,.044],[.18,.04,.046],[.222,.023,.027]]
      piece(head,section(curl.map(([y,w,d],j)=>{
        const radius=[.157,.134,.123,.105,.091,.077,.042][j]
        return [y,w,d,sz*radius-.03+Math.sin(i+j*2)*.012,sx*radius+.013*Math.sin(i+j)]
      }),6),[0x302125,0x432a27,0x21181b][i%3])
    }
  }
  finish(head)
  if(kind==='man'){
    legs.forEach(leg=>leg.rotation.x=-1.42)
    knees.forEach(knee=>knee.rotation.x=1.45)
    group.position.y=-.37
  }
  return {group,animate(t,moving){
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
    })
  }}
}
