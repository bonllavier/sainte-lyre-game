import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {CoachSide} from './railwayArt.js'

export const cabLength=11.4,carLength=12.5
const paneSpacing=107.2/1024*(carLength-.32)

export function vehicle(engine,images,flare,platform){
  const wheelOffset=platform?.halfGauge??.89
  const root=new T.Group(),groups=new Map()
  const length=(engine?cabLength:carLength)-.32,front=length/2
  const paint=color=>new T.MeshStandardMaterial({color,metalness:.18,roughness:.64})
  const iron=paint(0x252733),brass=paint(0x966437),snow=paint(0x9db4d3),wine=paint(0x491924)
  const side=engine?new T.MeshBasicMaterial({map:images.engine,side:T.DoubleSide})
    :new CoachSide({map:images.coach,side:T.DoubleSide})
  const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,10),wheel=new T.CylinderGeometry(.38,.38,.17,24)
  const axis=new T.Vector3(0,1,0)
  function batch(geometry,mat,x,y,z,w=1,h=1,d=1,q){
    const geo=geometry.clone()
    geo.scale(w,h,d)
    if(q)geo.applyQuaternion(q)
    geo.translate(x,y,z)
    if(!groups.has(mat))groups.set(mat,[])
    groups.get(mat).push(geo)
  }
  const box=(m,...args)=>batch(cube,m,...args)
  function line(m,a,b,r){
    const start=new T.Vector3(...a),v=new T.Vector3(...b).sub(start)
    const mid=start.addScaledVector(v,.5)
    batch(rod,m,...mid.toArray(),r,v.length(),r,new T.Quaternion().setFromUnitVectors(axis,v.normalize()))
  }
  const shadow=new T.Mesh(new T.PlaneGeometry(3.06,length+.17),new T.MeshBasicMaterial({
    color:0x030713,transparent:true,opacity:.74,depthWrite:false
  }))
  shadow.rotation.x=-Math.PI/2
  shadow.position.y=.012
  root.add(shadow)
  // Recessed bogies with separate axles, hubs and suspension.
  box(iron,0,.83,0,2.74,.31,length)
  box(iron,0,.57,0,1.97,.45,length*.44)
  for(const dir of [-1,1]){
    const pivot=dir*(front-1.98)
    box(iron,0,.61,pivot,2.23,.31,3.54)
    for(const sign of [-1,1]){
      const z=pivot+sign*1.01
      for(const x of [-wheelOffset,wheelOffset]){
        batch(wheel,iron,x,.38,z,1,1,1,new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),Math.PI/2))
        line(brass,[x,.38,z],[1.18*x,.38,z],.116)
      }
    }
    box(iron,0,2,dir*(front+.07),1.78,2.65,.22)
    box(iron,0,.6,dir*(front+.15),.22,.16,.34)
  }
  box(wine,0,2.25,0,2.93,2.8,length)
  for(const sign of [-1,1]){
    const wall=new T.PlaneGeometry(length,2.85)
    wall.rotateY(sign*Math.PI/2)
    batch(wall,side,sign*1.47,2.25,0)
    box(brass,sign*1.478,.833,0,.032,.046,length)
    box(iron,sign*1.48,3.68,0,.048,.105,length)
    box(snow,sign*1.48,3.733,0,.044,.024,length)
    for(const z of [front-.17,.17-front]){
      line(brass,[sign*1.505,.96,z],[sign*1.505,2.32,z],.023)
      for(let j=0;j<3;j++)box(iron,sign*1.42,.45+j*.17,z,.26,.044,.41)
    }
  }
  if(platform&&!engine){
    // Lower the blinds over the dining scenes on the cover artwork. Use
    // the drawn fabric from the door, keeping the clerestory and snow.
    for(let j=0;j<8;j++){
      const z=(3.5-j)*paneSpacing
      const drop=[153,121,173,147,132,167,126,158][j]
      const blind=new T.PlaneGeometry(1.036,.751).rotateY(Math.PI/2)
      const uv=blind.attributes.uv
      for(let k=0;k<uv.count;k++){
        const u=uv.getX(k),v=uv.getY(k)
        uv.setXY(k,(24+29*(j%2?1-u:u))/1024,1-(drop-(drop-77)*v)/342)
      }
      batch(blind,side,1.478,2.399,z)
      box(brass,1.495,2.78,z,.048,.036,1.072)
      box(iron,1.495,1.975,z,.098,.048,1.074)
      box(snow,1.502,2.007,z,.115,.023,1.046)
    }
  }
  // Snow-capped barrel roof.
  const roof=new T.CylinderGeometry(1,1,length,32,1,true,-Math.PI/2,Math.PI)
  roof.scale(1.49,1,.44);roof.rotateX(-Math.PI/2)
  batch(roof,snow,0,3.68,0)
  for(const z of [-front,front]){
    const cap=new T.CircleGeometry(1,24,0,Math.PI)
    cap.scale(1.49,.44,1)
    if(z<0)cap.rotateY(Math.PI)
    batch(cap,iron,0,3.68,z)
  }
  for(let z=1-front;z<front;z+=1.65){
    box(iron,0,4.13,z,.66,.087,.63)
    box(snow,0,4.18,z,.68,.028,.63)
  }
  if(engine){
    const face=new T.PlaneGeometry(3.03,3.96,32,20)
    const pos=face.attributes.position
    for(let j=0;j<pos.count;j++){
      const x=pos.getX(j)/1.515,y=pos.getY(j)/1.98
      pos.setZ(j,.205*(1-x*x)-.16*Math.max(y,0)**3)
      pos.setY(j,pos.getY(j)-.32*Math.pow(x,4)*Math.max(0,y)**5)
    }
    batch(face,new T.MeshBasicMaterial({map:images.front}),0,2.19,front+.25)
    box(iron,0,.35,front+.18,2.9,.23,.21)
    for(const x of [-.85,.85]){
      line(iron,[x,4,1.85],[x,4.27,1.85],.09)
      line(brass,[x,4.27,1.85],[x,4.8,.35],.029)
      line(brass,[x,4.8,.35],[x,5.4,2.12],.026)
      line(iron,[x,4.22,.22],[x,4.8,1.9],.024)
      line(iron,[x,4.8,1.9],[x,5.4,2.12],.024)
    }
    line(iron,[-1.19,5.4,2.12],[1.19,5.4,2.12],.044)
  }
  if(engine&&flare){
    for(const [x,y] of [[0,3.7],[-.88,1.66],[.88,1.66]]){
      const glow=new T.Sprite(new T.SpriteMaterial({map:flare,blending:T.AdditiveBlending,depthWrite:false}))
      glow.position.set(x,y,front+.51)
      glow.scale.setScalar(x?1.56:2.12);root.add(glow)
    }
    const beam=new T.Mesh(new T.PlaneGeometry(6,12),new T.MeshBasicMaterial({map:flare,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.62}))
    beam.rotation.x=-Math.PI/2;beam.position.set(0,.05,front+2.78);root.add(beam)
    const spill=beam.clone()
    spill.material=beam.material.clone()
    spill.material.opacity=.33
    spill.material.color.setHex(0xff883f)
    spill.scale.set(1.22,.52,1)
    spill.position.set(-1.27,.06,front+1.8)
    root.add(spill)
  }
  for(const [material,parts] of groups){
    root.add(new T.Mesh(mergeGeometries(parts),material))
    parts.forEach(p=>p.dispose())
  }
  return root
}

// The platform camera travels along +X. Only the straight section of
// track is occupied, with the cab stopping short of the bench.
const nose=-4.75
// Soft pools of amber on the station side of the lit coaches.
export function coachLight(x,z){
  const distance=nose-cabLength-x
  if(distance<0||z<-.8||z>2.1)return 0
  const offset=distance%carLength-carLength/2
  const edge=Math.max(0,Math.abs(offset)-3.5*paneSpacing)
  return Math.exp(-edge*edge*1.4-(z-2)**2*.81)*(.54-.23*Math.cos(2*Math.PI*offset/paneSpacing))
}

export function parkedTrain(root,images,trackZ,railTop,halfGauge){
  const cab=vehicle(true,images,null,{halfGauge})
  const coach=vehicle(false,images,null,{halfGauge})
  const cars=[cab,coach,coach.clone()]
  let end=nose
  for(const car of cars){
    const length=car===cab?cabLength:carLength
    car.rotation.y=Math.PI/2
    car.position.set(end-length/2,railTop,trackZ)
    root.add(car)
    end-=length
  }
}
