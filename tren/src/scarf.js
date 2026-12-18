import * as T from 'three'

// Same wool and two gold stripes on the travelling scarf and on both loose ends.
const wool=new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide})
const steps=48
export function ribbon(parent){
  const mesh=new T.BufferGeometry()
  const vertices=new T.BufferAttribute(new Float32Array((steps+1)*6),3)
  const colors=[],triangles=[]
  for(let i=0;i<=steps;i++){
    const stripe=[3,5,steps-3,steps-5].includes(i)
    const color=new T.Color(stripe?0xffba62:i%2?0xd81f31:0xe32939)
    colors.push(...color.toArray(),...color.toArray())
    const n=i*2
    if(i)triangles.push(n-2,n-1,n,n-1,n+1,n)
  }
  mesh.setAttribute('position',vertices)
  mesh.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  mesh.setIndex(triangles)
  const cloth=new T.Mesh(mesh,wool)
  cloth.frustumCulled=false
  parent.add(cloth)
  return function drape(shape){
    cloth.visible=!!shape
    if(!shape)return
    for(let i=0;i<=steps;i++)for(let j=0;j<2;j++)
      vertices.setXYZ(i*2+j,...shape(i/steps,j?.074:-.074))
    vertices.needsUpdate=true
    mesh.computeVertexNormals()
  }
}

export function scarf(body){
  const wrap=new T.Group()
  body.add(wrap)
  for(let i=0;i<3;i++){
    const band=new T.Mesh(new T.TorusGeometry(.126,.038,9,34),
      new T.MeshStandardMaterial({color:[0xc30c23,0xe92634,0xd21025][i]}))
    band.position.set(0,.424+.033*i,.01)
    band.rotation.x=Math.PI/2+.09*i
    band.rotation.y=.14-i*.1
    wrap.add(band)
  }
  const front=ribbon(wrap),back=ribbon(wrap)
  front((u,w)=>[.086+w+.025*Math.sin(5*u),.45-u*.48,.162+.025*Math.sin(3*u)])
  back((u,w)=>[-.123+w-.064*u,.46-u*.55,-.119-.177*Math.sin(u*1.92)])
  return wrap
}

export function gust(ground,cast,cam,light,fill){
  const fly=ribbon(ground),ceci=cast[5],guide=cast[0]
  return film=>{
    if(film.type!=='gust'){fly(null);return}
    const t=film.t,wind=T.MathUtils.smoothstep(t,.44,2.86)
    for(const actor of cast)actor.group.visible=actor===ceci||actor===guide
    ceci.group.position.set(.58,0,2.68)
    ceci.group.rotation.set(0,-.64,0)
    ceci.animate(t,false);ceci.head.rotation.x=-.09
    ceci.head.rotation.y=-.65*T.MathUtils.smoothstep(t,.5,1.25)
    ceci.arms[0].rotation.x=-1.7*Math.sin(Math.PI*T.MathUtils.smoothstep(t,.58,2.4))
    ceci.scarf.visible=t<.55
    guide.group.position.set(-.26,.41,.23)
    guide.group.rotation.y=.37
    guide.animate(t,false)
    guide.lantern.material.color.set(0xff3017)
    guide.arms[1].rotation.z=2.44
    const palm=guide.lantern.getWorldPosition(new T.Vector3())
    light.position.copy(palm);light.color.set(0xff3422);light.intensity=2
    fill.position.set(.3,2.2,4);fill.intensity=5
    const x=.54-wind*6.8,y=1.38+Math.sin(wind*Math.PI)*.41-wind*.38
    fly(t>.37&&((u,w)=>{
      const v=u-.5,k=t*8-u*6,stretch=T.MathUtils.smoothstep(t,.37,.94)
      return [x+v*1.49*stretch+w*Math.cos(k),y-Math.abs(v)*.86*(1-stretch)+.107*Math.sin(k)+w*Math.sin(k),2.78-wind*1.07+v*.45+.12*Math.cos(k)]
    }))
    const pan=Math.min(wind,.72)
    cam.position.set(.54-4.65*pan,1.55,cam.aspect<1?5.2:5.06)
    cam.lookAt(.48-6.45*pan,1.21+.18*Math.sin(Math.PI*pan),2.65-wind)
    fill.position.set(x,2.5,3.6)
  }
}
