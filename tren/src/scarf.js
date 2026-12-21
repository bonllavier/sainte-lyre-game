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
  const rest=[
    (u,w)=>[.086+w+.025*Math.sin(5*u),.45-u*.48,.162+.025*Math.sin(3*u)],
    (u,w)=>[-.123+w-.064*u,.46-u*.55,-.119-.177*Math.sin(u*1.92)]
  ]
  front(rest[0]);back(rest[1])
  wrap.ends=[front,back]
  wrap.rest=rest
  return wrap
}

// Cheap cloth for the two loose ends: a Verlet chain each, ten points, pinned at the
// collar. Gravity, the body's own motion, air drag and gusts. The torso and the satchel
// push the wool out. About 200 vector operations a frame.
const links=9
export function scarfCloth(girl){
  const wrap=girl.scarf
  const tmp=new T.Vector3(),local=new T.Vector3()
  const chains=wrap.rest.map(shape=>{
    // Rest pose in the wrap's frame gives the anchor and the length of each link.
    const rest=Array.from({length:links+1},(_,i)=>new T.Vector3(...shape(i/links,0)))
    const length=rest.slice(1).reduce((sum,p,i)=>sum+p.distanceTo(rest[i]),0)/links
    return {rest,length,now:rest.map(p=>p.clone()),was:rest.map(p=>p.clone()),pts:rest.map(p=>p.clone()),ready:false}
  })
  // Body-space ellipsoids: torso and satchel. Centre and radii, in the body's frame.
  const shells=[[0,.2,.005,.205,.34,.15],[0,.2,-.205,.185,.23,.115],[0,.47,.01,.11,.09,.1]]
  const inverse=new T.Matrix4()
  const smooth=new T.Vector3()
  let wind=0
  function collide(p){
    local.copy(p).applyMatrix4(inverse)
    for(const [x,y,z,a,b,c] of shells){
      const dx=(local.x-x)/a,dy=(local.y-y)/b,dz=(local.z-z)/c
      const d=Math.hypot(dx,dy,dz)
      if(d<1&&d>1e-4){
        local.set(x+dx/d*a,y+dy/d*b,z+dz/d*c)
        p.copy(local).applyMatrix4(girl.scarf.parent.matrixWorld)
      }
    }
  }
  return (dt,{breeze=.35,time=0,move=null}={})=>{
    // She moves through still air: the relative wind grows with the square of her speed.
    const ax=move?-.32*Math.hypot(move[0],move[1])*move[0]:0,az=move?-.32*Math.hypot(move[0],move[1])*move[1]:0
    wrap.updateWorldMatrix(true,false)
    inverse.copy(girl.scarf.parent.matrixWorld).invert()
    const step=Math.min(dt,1/20)
    // Two substeps keep the chain stable when the frame rate drops.
    const n=step>1/45?2:1,h=step/n
    wind+=(Math.random()-.5)*h*3
    wind*=.995
    for(const c of chains){
      if(!c.ready){
        for(let i=0;i<=links;i++){c.now[i].copy(c.rest[i]).applyMatrix4(wrap.matrixWorld);c.was[i].copy(c.now[i])}
        c.ready=true
      }
    }
    for(let k=0;k<n;k++){
      const gust=breeze*(.55+.45*Math.sin(time*1.7+k*h)+.35*Math.sin(time*4.3)+wind)
      for(const c of chains){
        c.now[0].copy(c.rest[0]).applyMatrix4(wrap.matrixWorld)
        for(let i=1;i<=links;i++){
          const p=c.now[i],q=c.was[i]
          // Verlet with drag: the free end feels the air more than the knot.
          const drag=.985-.012*i/links
          tmp.subVectors(p,q).multiplyScalar(drag)
          q.copy(p)
          p.add(tmp)
          p.y-=9.8*h*h
          p.x+=gust*h*h*1.6*(i/links)
          p.z+=gust*h*h*.8*(i/links)
          p.x+=ax*h*h*(i/links);p.z+=az*h*h*(i/links)
        }
        for(let it=0;it<3;it++){
          for(let i=1;i<=links;i++){
            const a=c.now[i-1],b=c.now[i]
            tmp.subVectors(b,a)
            const d=tmp.length()||1e-6
            const fix=(d-c.length)/d
            if(i===1)b.addScaledVector(tmp,-fix)
            else{a.addScaledVector(tmp,.5*fix);b.addScaledVector(tmp,-.5*fix)}
          }
          for(let i=2;i<=links;i++)collide(c.now[i])
        }
      }
    }
    // Back into the wrap's frame, as a smooth curve, for the ribbon mesh.
    const toWrap=inverse.copy(wrap.matrixWorld).invert()
    chains.forEach((c,j)=>{
      const pts=c.pts
      for(let i=0;i<=links;i++)pts[i].copy(c.now[i]).applyMatrix4(toWrap)
      wrap.ends[j]((u,w)=>{
        const f=u*links,i=Math.min(links-1,Math.floor(f)),t=f-i
        const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(links,i+2)]
        // Catmull-Rom through the chain.
        const t2=t*t,t3=t2*t
        smooth.set(0,0,0)
          .addScaledVector(p0,-.5*t3+t2-.5*t)
          .addScaledVector(p1,1.5*t3-2.5*t2+1)
          .addScaledVector(p2,-1.5*t3+2*t2+.5*t)
          .addScaledVector(p3,.5*t3-.5*t2)
        return [smooth.x+w,smooth.y,smooth.z]
      })
    })
  }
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
