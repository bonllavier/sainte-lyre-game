import {texture} from './railwayArt.js'
import {styleHair} from './hair.js'
import * as T from 'three'

// Coordinates are relative to the neck pivot. One projected skin per cast member.
// The UVs stop at the temples, where the hair meets the face.
const cast={
  guide: [0,1,.99,0x989496,0xd8d0bf],
  player:[1,.97,1,0x2b1a1a,0x58342c],
  child: [2,1.02,.91,0x301922,0x64322a],
  author:[3,.96,1.02,0x823921,0xc07443],
  singer:[4,1.03,.98,0x67504a,0xb49c87],
  clerk: [5,1,.99,0x22171a,0x53332b],
  king:  [5,1.09,1.05,0x888480,0xd5caba],
  man:   [5,1.06,1.03,0x2f201e,0x69493a]
}
const atlas=texture('rostros')
const travellerAtlas=texture('rail/viajeros')
const heads=new Map()
const profile=[
  [-.023,.008,.054,.008],[-.016,.032,.049,.033],[0,.05,.062,.026],
  [.024,.063,.076,.017],[.05,.073,.086,.011],[.076,.081,.094,.004],
  [.093,.082,.098,-.001],[.113,.083,.101,-.002],[.141,.084,.099,-.004],
  [.165,.079,.095,-.007],[.19,.07,.084,-.011],[.212,.05,.065,-.014],[.228,.001,.002,-.014]
]
const bump=(v,w)=>Math.exp(-(v*v)/(w*w))
function skull(kind){
  if(heads.has(kind))return heads.get(kind).clone()
  const [cell,w,h]=cast[kind],kid=kind==='child',older=kind==='king'||kind==='singer'||kind==='guide'
  const positions=[],uv=[],indices=[],sides=80
  const curve=new T.CatmullRomCurve3(profile.map(([y,r,d])=>new T.Vector3(r,y,d)))
  for(let i=0;i<=96;i++){
    const {x:r,y,z:d}=curve.getPoint(i/96)
    const k=Math.min(profile.length-2,Math.floor(i/8))
    const offset=T.MathUtils.lerp(profile[k][3],profile[k+1][3],i/8-k)
    for(let j=0;j<sides;j++){
      const a=j*Math.PI*2/sides,cos=Math.cos(a)
      const x=r*Math.sin(a),u=Math.abs(x)
      let z=offset+d*cos
      if(cos>0){
        const cheek=bump(u-.044,.025)*bump(y-.067,.025)
        // Flatten the facial plane, then sculpt the bridge, alae, eyelids,
        // cheekbones, philtrum, lip bow and chin into the same continuous surface.
        z+=cos*(1-cos)*.049
        z+=cheek*(kid?.011:.008)
        z-=.006*bump(u-.035,.022)*bump(y-.091,.014)
        z+=.003*bump(u-.035,.022)*bump(y-.108,.008)
        z+=.004*bump(u-.035,.013)*bump(y-.09,.006)
        z+=(kid?.009:.015)*bump(x,.011)*bump(y-.077,.029)
        z+=(older?.019:.014)*bump(x,.012)*bump(y-.053,.01)
        z+=.005*bump(u-.012,.006)*bump(y-.051,.006)
        z+=.004*bump(x,.023)*bump(y-.026,.011)
        z-=.002*bump(x,.022)*bump(y-.024,.0019)
        z+=.004*bump(x,.019)*bump(y-.002,.009)
      }
      positions.push(x*w,y*h,z)
      const tx=T.MathUtils.clamp(.5+x/(kid?.154:.146),.015,.985)
      const ty=y>.117?.02+.10*Math.exp(-18*(y-.117)):
        y<.009?.98-.11*Math.exp(37*(y-.009)):.30+(.091-y)/.144
      uv.push((cell%3+tx)/3,1-(Math.floor(cell/3)+ty)/2)
      if(i){
        const v=i*sides+j,p=i*sides+(j+1)%sides
        indices.push(v-sides,p-sides,v,v,p-sides,p)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeVertexNormals()
  const mat=new T.MeshStandardMaterial({map:atlas,roughness:.86,color:cell<2?0xfffaff:0xfff4ee})
  if(cell<2)mat.color.multiply(new T.Color(1.16,1.45,1.57))
  // At the hairline the forehead spans a much taller strip of skin than
  // the atlas contains. Filter this strip separately to keep the eyes sharp.
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying float temple;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntemple=smoothstep(.119,.155,position.y);')
    shader.fragmentShader='varying float temple;\n'+shader.fragmentShader.replace('#include <map_fragment>', 'diffuseColor *= texture2D(map, vMapUv, temple*3.5);')
  }
  // Reuse the sculpted normals and UVs when the face is only a few pixels high.
  const reduced=new T.BufferGeometry(),coarse=[]
  for(const [name,attr] of Object.entries(g.attributes))reduced.setAttribute(name,attr)
  for(let i=0;i<96;i+=3)for(let j=0;j<sides;j+=2){
    const a=i*sides+j,b=i*sides+(j+2)%sides
    coarse.push(a,b,a+sides*3,a+sides*3,b,b+sides*3)
  }
  reduced.setIndex(coarse)
  const mesh=new T.LOD()
  mesh.addLevel(new T.Mesh(g,mat),0)
  mesh.addLevel(new T.Mesh(reduced,mat),3.1,.09)
  heads.set(kind,mesh)
  return mesh
}

export function portrait(head,kind,skin,jacket,{piece,oval,line,section}){
  const guide=kind==='guide'
  const gold=0xd2a065
  head.add(skull(kind))
  styleHair(head,kind==='king'?'man':kind,cast[kind][3],cast[kind][4])
  for(const side of [-1,1]){
    oval(head,skin,side*.081,.068,.004,.014,.026,.016)
    if(kind!=='child'&&kind!=='man'&&kind!=='king'){
      oval(head,gold,side*.086,.046,.017,.005,.005,.005)
      if(kind==='player'||guide)piece(head,new T.TorusGeometry(.009,.0014,6,20),gold,side*.086,.038,.014)
    }
    if(guide||kind==='player'){
      const rim=guide?0xb99057:0xb7a89f
      const ring=piece(head,new T.TorusGeometry(.0355,.00148,8,48),rim,side*.041,.086,.112)
      ring.rotation.y=side*.195
      ring.scale.y=.92
      line(head,rim,[side*.076,.087,.105],[side*.09,.085,.006],.0017)
      oval(head,rim,side*.076,.087,.105,.003,.0025,.003)
    }
  }
  if(guide||kind==='player')line(head,guide?0xb99057:0xb7a89f,[-.007,.092,.119],[.007,.092,.119],.0015)
  if(guide){
    const hat=new T.Group()
    hat.name='cap'
    head.add(hat)
    head=hat
    piece(head,section([[.173,.101,.105],[.187,.107,.111],[.217,.114,.117],[.239,.131,.137],[.254,.123,.13],[.26,.084,.09]],48),jacket)
    piece(head,section([[.177,.107,.111],[.202,.111,.116]],40),0x0c1724)
    for(const y of [.18,.199])piece(head,new T.CylinderGeometry(.111,.111,.003,48),gold,0,y,.003)
    oval(head,gold,0,.17,.076,.106,.009,.091)
    oval(head,0x101c28,0,.173,.076,.107,.01,.093)
    piece(head,new T.TorusGeometry(.014,.002,7,24),gold,0,.222,.126)
    for(const side of [-1,1]){
      for(let j=0;j<3;j++)line(head,gold,[side*.01,.214+j*.004,.127],[side*(.031+j*.004),.217+j*.005,.121],.0015)
      oval(head,gold,side*.09,.19,.066,.005,.005,.005)
    }
    oval(head,gold,0,.222,.128,.005,.008,.002)
    head=hat.parent
  }
  if(kind==='singer'){
    const wool=0x3c5249
    piece(head,section([[.156,.111,.115],[.192,.121,.122],[.232,.105,.112,-.008],[.262,.071,.078,-.03],[.279,.022,.025,-.05]],40),wool)
    for(let j=0;j<4;j++){
      const ring=piece(head,new T.TorusGeometry(.114,.006,7,40),j===1?0xc79761:wool,0,.158+j*.008,0)
      ring.rotation.x=1.55
    }
    oval(head,0x6c7a67,0,.281,-.055,.034,.031,.034)
  }
  if(kind==='child'){
    for(let i=0;i<9;i++){
      const angle=i*Math.PI*2/9
      oval(head,0xffce39,-.09+.021*Math.cos(angle),.144+.021*Math.sin(angle),.079,.018,.009,.007).rotation.z=angle
    }
    oval(head,0x91441c,-.09,.144,.086,.013,.013,.006)
  }
  if(kind==='player'){
    const beret=new T.Group()
    beret.name='beret'
    head.add(beret)
    piece(beret,section([[.169,.109,.109],[.19,.12,.12],[.226,.119,.121],[.26,.086,.097,-.016],[.273,.024,.031,-.022]],40),0x8a263b)
    piece(beret,new T.CylinderGeometry(.122,.116,.029,40),0xb43741,0,.188,0)
  }
}

// Reuse the distant facial contours, but give the background cast their own
// atlas and UV coordinates. Only the reduced index is submitted to the GPU.
const travellers=new Map()
export function passengerFace(cell){
  if(!travellers.has(cell)){
    const template=skull([0,2,4].includes(cell)?'man':'clerk').levels[1].object.geometry
    const g=new T.BufferGeometry(),pos=template.attributes.position,uv=[]
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i)
      const u=T.MathUtils.clamp(.5+x/.134,.02,.98)
      const v=T.MathUtils.clamp(.225+(.088-y)*8.2,.02,.97)
      uv.push((cell%3+u)/3,1-(Math.floor(cell/3)+v)/2)
    }
    g.setAttribute('position',pos)
    g.setAttribute('normal',template.attributes.normal)
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    const triangles=[]
    const sides=80
    for(let i=0;i<96;i+=4)for(let j=0;j<sides;j+=4){
      const a=i*sides+j,b=i*sides+(j+4)%sides
      triangles.push(a,b,a+4*sides,a+4*sides,b,b+4*sides)
    }
    g.setIndex(triangles)
    const material=new T.MeshLambertMaterial({map:travellerAtlas,color:0xf0e0d6})
    travellers.set(cell,new T.Mesh(g,material))
  }
  return travellers.get(cell).clone()
}
