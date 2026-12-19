import * as T from 'three'
import {person} from './people.js'
import {batchStatic,firs,skyPanel,textureView} from './railwayArt.js'
import {halo} from './materials.js'
import {sleeve} from './sleeve.js'

const {smoothstep:smooth}=T.MathUtils
const {sin,PI}=Math

// The vestibule stays with the camera. Everything touching the platform,
// including the people, their luggage and the pools of light, shares one origin.
export function lesSapins(stop,{box,sign,bulb}){
  function group(parent){
    const g=new T.Group()
    parent.add(g)
    return g
  }
  const platform=group(stop),station=group(platform),train=group(stop)
  const bronze=0xc99051,oak=0x572618,iron=0x172435,snow=0xd9e5f1
  const valley=new T.Mesh(new T.PlaneGeometry(98,32),skyPanel('rail/aldeas',0x95a8c5,new T.Color(0x162942),.36))
  valley.position.set(0,4,-27)
  stop.add(valley)
  const paving=textureView('rail/paving')
  paving.repeat.set(6,1)
  const tiles=new T.Mesh(new T.PlaneGeometry(19,5),new T.MeshLambertMaterial({map:paving,color:0xabc7dc}))
  tiles.rotation.x=-PI/2
  tiles.position.set(0,0,-1.7)
  station.add(tiles)
  box(station,bronze,0,.004,.35,19,.012,.06)
  box(station,iron,0,-.14,.76,19,.27,.1)
  for(let n=-9;n<=9;n++)box(station,0x65778a,n,.002,-1.7,.013,.005,5)
  box(station,snow,0,.05,-4,19,.12,.34)
  sign(station,['LES SAPINS'],0,2.16,-2.95,2.65,.57)
  box(station,iron,0,2.16,-3,2.72,.61,.08)
  box(station,snow,0,2.5,-3,2.79,.083,.19)
  for(const x of [-1.14,1.14])box(station,iron,x,1,-3,.073,2,.075)
  for(const x of [-7,-2.21,2.21,7]){
    box(station,iron,x,1.1,-2.43,.078,2.3,.078)
    box(station,iron,x,.22,-2.43,.18,.44,.18)
    box(station,bronze,x,.47,-2.43,.19,.04,.19)
    bulb(station,x,2.33,-2.43)
    for(const y of [2.15,2.52])box(station,iron,x,y,-2.43,.32,.04,.32)
    box(station,snow,x,2.56,-2.43,.37,.052,.37)
    for(const dx of [-.105,.105])box(station,iron,x+dx,2.34,-2.32,.02,.36,.02)
    const pool=new T.Mesh(new T.PlaneGeometry(3.8,3.8),new T.MeshBasicMaterial({
      map:halo,color:0xffbc72,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}))
    pool.rotation.x=-PI/2
    pool.position.set(x,.016,-2.44)
    station.add(pool)
  }
  batchStatic(station)

  // The station only passes once. The forest beyond it continues for as long
  // as the player leaves the last line open, with no duplicate passengers.
  // Periodic snowdrifts share the 36 m wrap of the firs, including their normals.
  const ground=new T.PlaneGeometry(144,26,288,42)
  ground.rotateX(-PI/2)
  const pts=ground.attributes.position,colors=[]
  for(let i=0;i<pts.count;i++){
    const x=pts.getX(i)*PI/18,z=pts.getZ(i)-11
    const hill=.07*sin(x*5+z*.55)+.04*sin(11*x-z*1.2)+.016*sin(19*x+z*3)
    pts.setXYZ(i,pts.getX(i),-.183+hill,z)
    const shade=.76+hill*1.33
    colors.push(.295*shade,.43*shade,.61*shade)
  }
  ground.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  ground.computeVertexNormals()
  const drift=new T.Mesh(ground,new T.MeshLambertMaterial({vertexColors:true}))
  stop.add(drift)
  const forest=[drift]
  for(const [z,count] of [[-5.6,13],[-9.3,17],[-15,22]]){
    const trees=[]
    for(let k=-2;k<=1;k++)for(let n=0;n<count;n++){
      trees.push([k*36+n*36/count+.52*sin(n*9+z),-.36,z+.83*sin(n*5),4.6+1.95*sin(n*19.4+z)])
    }
    forest.push(firs(stop,trees,0x849ab6))
  }

  // Snow falls outside the window. Wrap each flake independently so the
  // entire field never jumps or follows the camera as the train pulls away.
  const seeds=Float32Array.from({length:1800},()=>Math.random())
  const dots=new T.BufferAttribute(new Float32Array(seeds.length),3)
  const flakes=new T.BufferGeometry().setAttribute('position',dots)
  const snowfall=new T.Points(flakes,new T.PointsMaterial({
    map:halo,size:.055,opacity:.76,transparent:true,depthWrite:false}))
  snowfall.frustumCulled=false
  stop.add(snowfall)

  // Sliding glazed door and brass reveal. The platform is visible through
  // the pane even when the leaves have closed.
  const door=group(train)
  for(const side of [-1,1]){
    box(train,oak,side*1.95,1.29,.92,2.04,2.7,.12)
    box(train,iron,side*.951,1.19,1.02,.094,2.4,.1)
    box(train,bronze,side*.94,1.19,1.076,.027,2.4,.016)
    box(door,oak,side*.886,1.22,.843,.127,2.44,.069)
    box(door,bronze,side*.819,1.38,.886,.018,1.25,.018)
  }
  box(train,oak,0,2.46,.93,2.12,.31,.19)
  box(train,iron,0,.02,1.68,6,.058,1.66)
  box(door,oak,0,.379,.843,1.65,.77,.069)
  box(door,oak,0,2.21,.843,1.65,.44,.069)
  for(const y of [.766,1.99])box(door,bronze,0,y,.887,1.64,.023,.019)
  box(door,bronze,.88,1.11,.938,.032,.34,.05)
  const pane=new T.Mesh(new T.PlaneGeometry(1.645,1.23),new T.MeshBasicMaterial({
    color:0x91bbde,transparent:true,opacity:.086,depthWrite:false}))
  pane.position.set(0,1.38,.843);door.add(pane)
  batchStatic(door)
  const mary=person(platform,-.8,-.55,'author')
  const mum=person(platform,.8,-.45,'clerk')
  const vale=person(platform,0,.35,'child')
  const palms=[-1,1].map(side=>sleeve(vale,side,0xab4237,true))
  const writer=[-1,1].map(side=>sleeve(mary,side,0x674869,false))
  const callHand=sleeve(mum,-1,0xd5c4a5,false)
  const carry=sleeve(mum,1,0xd5c4a5,false)
  const breath=new T.Mesh(new T.PlaneGeometry(.42,.26),new T.MeshBasicMaterial({
    map:halo,color:0xe0f0ff,transparent:true,depthWrite:false}))
  breath.position.set(0,1.176,.847);breath.renderOrder=2;door.add(breath)
  const book=group(mary.body)
  box(book,0x622438,0,0,0,.215,.302,.046)
  box(book,0xf6deab,0,0,.024,.194,.275,.012)
  box(book,bronze,-.096,0,.033,.021,.3,.015)
  for(let n=0;n<7;n++)box(book,0x775147,0,.082-n*.024,.032,n===6?.075:.14,.005,.002)
  const bag=group(platform)
  box(bag,0x713623,0,0,0,.45,.31,.22)
  for(const x of [-.148,.148]){
    box(bag,0x341819,x,0,0,.04,.324,.235)
    box(bag,bronze,x,.042,.12,.043,.041,.016)
    box(bag,bronze,x*.41,.19,0,.017,.08,.02)
  }
  box(bag,0x321c19,0,.226,0,.15,.025,.034)
  for(const prop of [book,bag])batchStatic(prop)
  const shadowMat=new T.MeshBasicMaterial({map:halo,color:0x070d1c,transparent:true,opacity:.9,depthWrite:false})
  const shadows=[mary,mum,vale].map(()=>{
    const m=new T.Mesh(new T.PlaneGeometry(1.17,.68),shadowMat)
    m.rotation.x=-PI/2;platform.add(m);return m
  })
  return (cam,key,shot,t,now,reduced)=>{
    const arriving=shot==='arrival',packing=shot==='packing',toast=shot==='toast'
    const leaving=shot==='departure',threshold=shot==='threshold',call=shot==='call'
    const portrait=cam.aspect<1
    const u=reduced?(leaving?3.2:3):t
    const run=leaving?Math.max(0,u-4.1):0
    // Continuous speed, including the instant acceleration gives way to cruising.
    const travel=run<5?.49*run*run:12.25+4.9*(run-5)
    const x=arriving?-2.7*(1-smooth(u,-.85,2.4)):travel
    platform.position.x=x
    platform.visible=x<22
    for(const row of forest)row.position.x=T.MathUtils.euclideanModulo(x,36)
    for(let i=0;i<seeds.length;i+=3){
      const dx=seeds[i]*18+x+now*.14
      const dy=seeds[i+1]*6-now*(.36+.19*seeds[i+2])
      dots.setXYZ(i/3,T.MathUtils.euclideanModulo(dx,18)-9,T.MathUtils.euclideanModulo(dy,6)-.3,-.1-seeds[i+2]*10)
    }
    dots.needsUpdate=true
    door.position.x=packing||arriving?0:leaving?-1.91*(1-smooth(u,.08,.79)):-1.91
    mary.group.visible=!arriving
    mum.group.visible=bag.visible=!arriving&&!toast
    vale.group.visible=threshold||leaving
    book.visible=!packing
    const step=toast?smooth(u,0,1.06):1
    mary.animate(now,toast&&step<1)
    mum.animate(now,false)
    const approach=leaving?smooth(u,.78,2.05):0
    const release=leaving?smooth(u,3.62,4.46):0
    const close=approach-release
    vale.animate(now,(threshold&&u>.38&&u<1.63)||(approach>0&&approach<1)||(release>0&&release<1))
    mary.group.position.set(packing?-.41:toast?-.34*step:-.77,0,packing?1.59:toast?.48-step*1.12:-.57)
    mary.group.rotation.y=toast?-2.85*(1-smooth(u,.32,1.22)):-.04
    const raise=toast?smooth(u,.83,1.74)-.24*smooth(u,3.25,4.8):0
    const collar=packing?smooth(u,0,.78)-smooth(u,1.55,2.33):0
    const left=-.27-.112*raise+.164*collar
    const grip=-.16+.85*raise+.57*collar
    writer[0](left,grip,.125+.13*raise+.06*collar)
    writer[1](.249-.143*collar,-.16+.57*collar,.122+.063*collar)
    book.position.set(left-.035,grip+.064,.163+.13*raise)
    book.rotation.z=.08+.09*raise
    mary.head.rotation.y=.24*raise-.36*smooth(travel,0,2)
    mary.head.rotation.x=.27*collar+.061*sin(now*2)
    mum.group.position.set(packing?.32:call?.4:.73,0,packing?1.55:-.4)
    mum.group.rotation.y=packing?-.08:-.22
    mum.head.rotation.y=-.15-.45*smooth(travel,0,2)
    mum.head.rotation.x=packing?-.24+.52*smooth(u,.32,1.63):.12
    const calling=call?smooth(u,0,.52)-smooth(u,1.79,2.41):0
    callHand(-.23+.14*calling,-.168+.774*calling,.12+.056*calling)
    // Move the grip first so the handle never leaves her palm.
    const lift=packing?1-smooth(u,.28,1.87):0
    const handleX=.324+.058*sin(lift*PI),handleY=-.13+.928*lift,handleZ=.227+.103*sin(lift*PI)
    carry(handleX,handleY,handleZ)
    bag.position.set(handleX,handleY-.226,handleZ).add(mum.body.position)
      .applyAxisAngle(T.Object3D.DEFAULT_UP,mum.group.rotation.y).add(mum.group.position)
    const wave=leaving?smooth(u,3.65,4.45):0
    vale.group.position.set(0,0,threshold?1.32-.99*smooth(u,.38,1.63):.33+.354*close)
    vale.body.rotation.x=.078*close
    vale.head.rotation.x=-.12-.06*close
    vale.head.rotation.y=.08*sin(now*2)-.4*smooth(travel,0,2)
    palms[0](-.248+wave*(-.093+.097*sin(now*7)), -.17+.741*close+.91*wave, .131+.055*wave,.28*wave*sin(now*7))
    palms[1](.248,-.17+.715*close,.131)
    breath.material.opacity=.52*(smooth(u,1.95,2.78)-smooth(u,3.66,5.1))*(leaving?1:0)
    shadows.forEach((m,j)=>{
      const g=[mary,mum,vale][j].group
      m.visible=g.visible&&!packing
      m.position.set(g.position.x,.013,g.position.z)
    })
    const z=packing?(portrait?4.3:3.68):arriving?2.18:toast?2.59:threshold?2.54-.37*smooth(u,.38,1.63):2.17-.245*close
    const y=packing?1.35:arriving?1.7:toast?1.38:call?1.32:1.22
    key.position.set(0,1.86,packing?2.54:1.31)
    key.intensity=packing?3.6:2.35
    cam.fov=portrait?76:48
    cam.updateProjectionMatrix()
    cam.position.set(0,y+.148,z)
    cam.lookAt(call?.35:0,y,packing?1.55:0)
    return leaving&&(reduced||run>0)
  }
}
