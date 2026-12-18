import * as T from 'three'
import {halo,plate} from './materials.js'

const bay=9,cut=3.9
export const entryDuration=8.1
const smooth=T.MathUtils.smoothstep

// One repeat of the masonry, with a pool of lamplight baked into the bricks.
function masonry(warm){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=512
  const c=canvas.getContext('2d')
  c.fillStyle='#0b1019'
  c.fillRect(0,0,1024,512)
  for(let j=0;j<12;j++){
    for(let i=-1;i<12;i++){
      c.fillStyle='hsl(216 14% '+(15+Math.random()*13)+'%)'
      c.fillRect((i+j%2*.5)*1024/12,j*512/12,83.5,41)
    }
  }
  for(let i=0;i<34000;i++){
    c.fillStyle=i%2?'#bba89a26':'#01020b40'
    c.fillRect(Math.random()*1024,Math.random()*512,1+Math.random()*6,2)
  }
  if(warm){
    const gradient=c.createRadialGradient(512,243,6,512,243,404)
    gradient.addColorStop(0,'#ffebbd');gradient.addColorStop(.22,'#db9258')
    gradient.addColorStop(.68,'#474346');gradient.addColorStop(1,'#272d37')
    c.globalCompositeOperation='multiply'
    c.fillStyle=gradient;c.fillRect(0,0,1024,512)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return map
}

export function tunnel(scene){
  const front=new T.Scene(),lens=new T.PerspectiveCamera(59,1,.05,150)
  front.background=new T.Color(0x182b48)
  front.fog=new T.FogExp2(0x101827,.024)
  const tube=new T.Group(),portal=new T.Group()
  front.add(tube,portal)
  const plain=color=>new T.MeshBasicMaterial({color})
  const steel=plain(0x1a2230),rail=plain(0x909eaa),snow=plain(0xb2cce0)
  const yellow=plain(0xffdb84),white=plain(0xfff4ce)
  const rock=new T.MeshBasicMaterial({map:masonry(false)})
  const wall=new T.MeshBasicMaterial({map:masonry(true)})
  const unit=new T.BoxGeometry()
  function box(parent,mat,x,y,z,w,h,d){
    const m=new T.Mesh(unit,mat)
    m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m)
    return m
  }
  function bulb(parent,x,y,z,size){
    const m=new T.Sprite(new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,depthWrite:false,opacity:.8}))
    m.position.set(x,y,z);m.scale.setScalar(size);parent.add(m)
  }
  // Portal in the cutting, including an open arch and snow on the coping.
  const arch=new T.Shape()
  arch.moveTo(-12,-1.5);arch.lineTo(-3,-1.5);arch.lineTo(-3,1.6)
  arch.absarc(0,1.6,3,Math.PI,0,true)
  arch.lineTo(3,-1.5);arch.lineTo(12,-1.5);arch.lineTo(12,6.6);arch.lineTo(-12,6.6)
  const face=new T.ShapeGeometry(arch,36)
  const uv=face.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(uv.getX(i)+12)/8,(uv.getY(i)+1.5)/4)
  rock.map.wrapS=rock.map.wrapT=T.RepeatWrapping
  portal.add(new T.Mesh(face,rock))
  const border=[plain(0x647585),plain(0x536171)]
  for(let j=0;j<23;j++){
    const a=(j+.5)*Math.PI/23
    box(portal,border[j%2],3.26*Math.cos(a),1.6+3.26*Math.sin(a),.1,.53,.425,.28).rotation.z=a
  }
  box(portal,steel,0,6.58,0,24,.28,1)
  box(portal,snow,0,6.76,0,24,.15,1.05)
  box(portal,plate('LYRE  •  1898'),0,5.84,.18,3.38,.74,.13)
  box(portal,steel,0,-1.15,-55,6.2,.14,110)
  const vault=new T.Mesh(new T.CylinderGeometry(3,3,99,36,1,true,-Math.PI/2,Math.PI),
    new T.MeshBasicMaterial({color:0x151b25,side:T.DoubleSide}))
  vault.rotation.x=-Math.PI/2;vault.position.set(0,1.6,-49.5)
  portal.add(vault)
  for(const side of [-1,1]){
    for(let j=0;j<6;j++)box(portal,border[j%2],side*3.26,j*.5-1.15,.11,.53,.477,.28)
    box(portal,steel,side*4.18,1.12,.21,.64,1.07,.35)
    box(portal,yellow,side*4.18,1.12,.41,.43,.82,.08)
    bulb(portal,side*4.18,1.12,.49,3.8)
    box(portal,snow,side*8.7,-1.24,21,15,.54,43)
    for(let j=0;j<48;j++){
      const h=4+Math.random()*11
      const m=new T.Mesh(new T.ConeGeometry(h*.22,h,7),plain(j%3?0x1b3546:0x294358))
      m.position.set(side*(5.5+Math.random()*10),h/2-1.13,Math.random()*48-9)
      portal.add(m)
      const cap=new T.Mesh(m.geometry,snow)
      cap.scale.setScalar(.42);cap.position.copy(m.position);cap.position.y+=h*.33;portal.add(cap)
    }
    box(portal,rail,side*.74,-.91,0,.105,.18,104)
  }
  box(portal,plain(0x28303e),0,-1.19,20,3,.1,42)
  for(let i=-24;i<68;i++)box(portal,steel,0,-1.06,i*.64,2.58,.1,.26)

  // Matching tunnel walls in the forward shot and outside both carriage windows.
  const section=new T.Group()
  for(const side of [-1,1]){
    const x=side*3
    box(section,wall,x,1.14,0,.11,4.65,bay)
    box(section,steel,x*.969,1.14,-4.41,.15,4.62,.16)
    for(const h of [.54,.62,2.16])box(section,steel,x*.958,h,0,.06,.045,bay)
    box(section,steel,x*.951,1.38,0,.19,.5,1.02)
    box(section,yellow,x*.91,1.38,0,.09,.32,.81)
    box(section,white,x*.89,1.38,0,.075,.18,.72)
    for(const dz of [-.24,.24])box(section,steel,x*.872,1.38,dz,.04,.34,.027)
    bulb(section,x*.85,1.38,0,2.7)
    box(section,rail,x*.948,.87,2.6,.05,.11,.43)
  }
  const ribs=new T.Mesh(new T.TorusGeometry(2.91,.095,6,32,Math.PI),steel)
  ribs.position.set(0,1.6,-4.41)
  section.add(ribs)
  // Reduce the number of draw calls for repeated sleepers, rails and fittings.
  function batch(parent){
    const byMaterial=new Map()
    for(const m of parent.children){
      if(m.geometry!==unit)continue
      if(!byMaterial.has(m.material))byMaterial.set(m.material,[])
      byMaterial.get(m.material).push(m)
    }
    for(const [mat,parts] of byMaterial){
      const set=new T.InstancedMesh(unit,mat,parts.length)
      parts.forEach((m,i)=>{m.updateMatrix();set.setMatrixAt(i,m.matrix);parent.remove(m)})
      parent.add(set)
    }
  }
  batch(portal);batch(section)
  // Reuse the same geometry across all bays.
  const bays=Array.from({length:10},()=>{
    const g=section.clone()
    tube.add(g);return g
  })
  const wash=new T.PointLight(0xffab54,0,3.8)
  scene.add(wash)
  let phase=0,exiting=false,exitZ=0,velocity=0
  function place(z){
    tube.position.z=z
    for(let i=0;i<bays.length;i++)bays[i].position.z=-(i+.5)*bay
  }
  function update(state,dt){
    const t=state.entry
    wash.intensity=0
    if(t!=null){
      exiting=false
      if(t<cut){
        if(tube.parent!==front){front.add(tube);for(const g of bays)g.visible=true}
        const z=10*t-32
        portal.position.z=z
        place(z)
        return
      }
      // The nose has gone through; a moment later the portal reaches coach 03.
      phase=10*(t-cut)-3
      velocity=10
    }else if(state.tunnel){
      exiting=false
      velocity=T.MathUtils.damp(velocity,10*state.speed,2.8,dt)
      phase+=dt*velocity
      if(phase<15)phase=15
      if(phase>30)phase-=bay
    }else if(state.room==='night'&&tube.parent===scene&&state.arrival){
      if(!exiting){
        exiting=true
        // Stop recycling at the final joint and let that edge pass each window.
        exitZ=phase-bay*Math.ceil((phase+9)/bay)
      }
      velocity=T.MathUtils.damp(velocity,10*state.speed,2,dt)
      exitZ+=dt*velocity
      phase+=dt*velocity
      if(exitZ>=14){tube.removeFromParent();return}
    }else{
      tube.removeFromParent();phase=velocity=0
      return
    }
    if(tube.parent!==scene)scene.add(tube)
    place(phase)
    for(const g of bays){
      const z=phase+g.position.z
      g.visible=z>-17&&z<18&&(!exiting||z>=exitZ)
    }
    // Keep a single warm spill moving across the upholstery, not a global flash.
    const z=phase-bay*(Math.round((phase-state.z)/bay-.5)+.5)
    wash.position.set(1.68,1.51,z)
    if(z<phase&&(!exiting||z>=exitZ)&&!state.black){
      wash.intensity=(state.tunnel?.68:2.9)*(1-smooth(Math.abs(z-state.z),2.4,4.5))
    }
  }
  function forward(renderer,aspect,t){
    if(t<cut){
      lens.aspect=aspect;lens.fov=lens.aspect<1?79:57;lens.updateProjectionMatrix()
      lens.position.set(.015*Math.sin(3*t),1.49+.012*Math.sin(8*t),0)
      lens.lookAt(0,1.64,-10)
      renderer.render(front,lens)
      return true
    }
    return false
  }
  function windowView(camera,t){
    const turn=1-smooth(t,6.6,entryDuration)
    camera.position.set(1.12*turn,1.48+.009*Math.sin(8*t),6.25+.62*turn)
    camera.rotation.set(-.065,-1.12*turn,.003*Math.sin(5*t),'YXZ')
  }
  return {update,forward,windowView,covered:()=>tube.parent===scene&&(exiting?exitZ< -8:phase>=9)}
}
