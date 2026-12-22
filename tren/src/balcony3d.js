import {firs,textureView,skyPanel} from './railwayArt.js'
import * as T from 'three'
import {grain,fogBank,fogTint,fogClock} from './highCountry.js'
import {coach,length} from './coach.js'
import {person,translucent} from './people.js'
import {halo} from './materials.js'

// Distances are in metres, looking across the open side of the carriage.
const smooth=T.MathUtils.smoothstep
const homes=[
  ['papa',-25,-4.5,-50],['comunidad',-18,.5,-75],['pasitos',1,-3.3,-56],
  ['montana',22,4.8,-83],['llorar',26,-2,-57]
]
export function makeBalcony(){
  const world=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.035,200)
  world.background=new T.Color(0x152b47)
  world.fog=new T.FogExp2(0x385275,.012)
  const sky=new T.HemisphereLight(0xb8dbff,0x536788,1.28)
  const moon=new T.DirectionalLight(0xa8ccff,1.64)
  moon.position.set(-8,12,-6)
  world.add(sky,moon)
  const group=(parent=world)=>{
    const g=new T.Group();parent.add(g);return g
  }
  function mesh(parent,geo,mat,x,y,z){
    const m=new T.Mesh(geo,mat)
    m.position.set(x,y,z);parent.add(m);return m
  }
  const cube=new T.BoxGeometry()
  const matte=color=>new T.MeshLambertMaterial({color})
  const lit=color=>new T.MeshBasicMaterial({color,fog:false})
  const white=matte(0xbbcee3),wood=matte(0x633421),trim=matte(0x321d19)
  const iron=matte(0x182538),brass=matte(0xc49352)
  function box(parent,mat,x,y,z,w,h,d){
    const m=mesh(parent,cube,mat,x,y,z)
    m.scale.set(w,h,d)
    return m
  }
  function glow(parent,x,y,z,size,color){
    const m=new T.Sprite(new T.SpriteMaterial({map:halo,depthWrite:false,blending:T.AdditiveBlending,color,fog:false}))
    m.position.set(x,y,z);m.scale.setScalar(size);parent.add(m);return m
  }
  function lamp(parent,color,intensity,range,x,y,z){
    const l=new T.PointLight(color,intensity,range)
    l.position.set(x,y,z);parent.add(l);return l
  }
  // Only the distant ridge is painted. The snowfield, trees and houses are geometry.
  const ridge=textureView('rail/aldeas')
  ridge.colorSpace=T.SRGBColorSpace
  ridge.wrapS=T.MirroredRepeatWrapping
  ridge.repeat.x=3;ridge.offset.x=-1
  const skyline=skyPanel('rail/aldeas',0xabc2e2,world.background)
  skyline.map=ridge
  mesh(world,new T.PlaneGeometry(1040,154),skyline,0,-18,-99)
  const valley=group()
  let seed=421
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  function altitude(x,z){
    const y=-9-z*.14+1.6*Math.sin(x*.22+z*.1)+.92*Math.cos(z*.26)
    let sum=y*.07,w=.07
    for(const [,hx,hy,hz] of homes){
      const d=Math.hypot(x-hx,z-hz)
      if(d<3.8)return hy-1.15
      const k=Math.exp(-((d-3.8)**2)/55)
      sum+=(hy-1.15)*k;w+=k
    }
    return sum/w
  }
  const hill=new T.PlaneGeometry(168,92,132,82)
  hill.rotateX(-Math.PI/2);hill.translate(0,0,-49)
  const p=hill.attributes.position
  const ground=[]
  for(let j=0;j<p.count;j++){
    const x=p.getX(j),z=p.getZ(j)
    p.setY(j,altitude(x,z)-.09*rand())
    // Moonlit drifts with a pool of light just below each window.
    const shade=.62+.08*Math.sin(x*.73+z*.16)+rand()*.09
    const tint=new T.Color(0x637fa0).multiplyScalar(shade)
    for(const [key,hx,,hz] of homes){
      const d=Math.hypot(x-hx,z-hz)
      tint.multiplyScalar(.6+.4*smooth(d,2.5,6))
      const spill=Math.exp(-((x-hx)**2*.15+(z-hz-2.2)**2*.43))
      tint.lerp(new T.Color(key==='papa'?0x6db7ec:0xe6ac6e),.58*spill)
    }
    ground.push(...tint)
  }
  hill.setAttribute('color',new T.Float32BufferAttribute(ground,3))
  hill.computeVertexNormals()
  mesh(valley,hill,new T.MeshLambertMaterial({vertexColors:true}),0,0,0)
  const branches=[],caps=[]
  const matrix=new T.Object3D()
  function fir(x,y,z,h){
    for(let k=0;k<4;k++){
      const w=h*(.23-k*.036)
      matrix.position.set(x,y+h*(.29+k*.175),z)
      matrix.scale.set(w,h*.43,w)
      matrix.rotation.y=x*3
      matrix.updateMatrix();branches.push(matrix.matrix.clone())
      matrix.position.y+=h*.04
      matrix.scale.multiplyScalar(.858)
      matrix.updateMatrix();caps.push(matrix.matrix.clone())
    }
  }
  for(let i=0;i<1020;i++){
    const x=rand()*139-69,z=-rand()*73-18
    if(homes.some(([,hx,,hz])=>Math.hypot(hx-x,hz-z)<5||z>hz&&Math.abs(x-hx*z/hz)<4.45))continue
    fir(x,altitude(x,z)-.52,z,1.2+rand()*3.4)
  }
  const cone=new T.ConeGeometry(1,1,9)
  for(const [transforms,color] of [[branches,0x0b1925],[caps,0x56718d]]){
    const forest=new T.InstancedMesh(cone,matte(color),transforms.length)
    transforms.forEach((m,i)=>forest.setMatrixAt(i,m));valley.add(forest)
  }
  // The balcony is the reference frame. At 9 m/s the near line passes
  // one mast every six rail joints (the soundtrack has a joint every .8 s).
  const speed=9,span=speed*.8*6
  const poles=group()
  const porcelain=matte(0xb8c8cc),wire=matte(0x101b27)
  const markerLight=lit(0xffce81)
  for(let j=-1;j<=1;j++){
    const x=j*span,z=-7.6
    box(poles,iron,x,1.12,z,.145,8.48,.16)
    box(poles,iron,x,5.06,z,.14,.12,1.54)
    box(poles,iron,x,4.68,z+.32,.077,.94,.07).rotation.x=.67
    for(const dz of [-.57,.58]){
      box(poles,porcelain,x,5.2,z+dz,.14,.2,.14)
      box(poles,wire,x,5.34,z+dz,span,.023,.022)
    }
    box(poles,white,x,5.4,z,.18,.07,.22)
    box(poles,brass,x,1.11,z+.092,.24,.56,.06)
    for(const y of [.99,1.23])box(poles,markerLight,x,y,z+.133,.18,.093,.03)
    glow(poles,x,1.11,z+.19,.88,0xffbc68)
  }
  // Each strip repeats outside the frustum. Leave gaps between clusters
  // so the windows remain visible even at the tightest camera angle.

  function treeStrip(depth,spacing,heights){
    const strip=group(),trees=[]
    const period=heights.length*spacing
    const stand=heights.map(h=>({h,z:-depth-rand()*1.7,dx:rand()*1.3}))
    for(let repeat=-1;repeat<=1;repeat++){
      stand.forEach(({h,z,dx},j)=>{
        if(h===null)return
        const x=(repeat-.5)*period+j*spacing+dx
        const size=(depth>10?1.28:1)*(.94+.13*Math.sin(j))
        trees.push([x,h-size*3.82,z,3.96*size])
      })
    }
    firs(strip,trees)
    return {strip,period}
  }
  const foreground=treeStrip(9.8,4.2,[.25,1.21,null,null,.44,null,-.15,.67,null,null,1.76,null,.31,.68])
  const hillside=treeStrip(17,4.1,[-.36,-1.17,-.63,-1.1,null,-1.2,.08,-.78,-1.1,-.91,null,null,-.28,-.85,.14,-1.26,-.34,-.94])
  // Keep the moving treetops below the line of sight to the windows.
  foreground.strip.position.y=-1.64
  hillside.strip.position.y=-1.36
  const points={},windows={}
  function cabin(key,x,y,z,scale=1){
    const house=group(valley)
    house.position.set(x,y,z);house.scale.setScalar(scale)
    house.rotation.y=Math.atan2(-x,-z)+.22
    const light=lit(key==='papa'?0x69ccff:0xffc56a)
    box(house,wood,0,0,0,4.6,2.6,3.3)
    box(house,trim,0,-.98,0,4.8,.24,3.48)
    for(let i=0;i<9;i++)box(house,wood,0,1.35+i*.15,0,4.55-i*.51,.16,3.29)
    for(const side of [-1,1]){
      box(house,trim,side*1.27,1.94,0,3.16,.24,4.15).rotation.z=-side*.51
      box(house,white,side*1.27,2.11,0,3.22,.24,4.22).rotation.z=-side*.51
      box(house,trim,side*1.2,.21,1.68,1.08,1.24,.12)
      box(house,light,side*1.2,.21,1.76,.93,1.02,.06)
      box(house,trim,side*1.2,.21,1.81,.055,1.03,.04)
      box(house,trim,side*1.2,.31,1.81,.94,.06,.04)
      box(house,white,side*1.2,-.34,1.81,1.19,.1,.19)
      box(house,light,side*2.31,.23,.22,.06,.91,.69)
    }
    box(house,trim,0,-.08,1.67,.95,2.13,.12)
    box(house,light,0,1.54,1.67,.63,.55,.06)
    box(house,trim,1.49,2.64,-.65,.46,1.39,.53)
    box(house,white,1.49,3.36,-.65,.59,.11,.62)
    const shine=glow(house,0,.6,2.02,8,key==='papa'?0x69ceff:0xffb861)
    if(key){
      points[key]=house;windows[key]={light,shine}
    }
  }
  for(const home of homes)cabin(...home)
  for(const [x,z] of [[-24,-79],[-13,-82],[-31,-73],[8,-67],[40,-68],[-6,-68]]){
    cabin(null,x,altitude(x,z)+.88,z,.72)
  }
  // Batch the static timber, roofs and window frames per material.
  function batch(parent,geometry){
    parent.updateMatrixWorld()
    const groups=new Map()
    parent.traverse(m=>{
      if(m.geometry!==geometry)return
      if(!groups.has(m.material))groups.set(m.material,[])
      groups.get(m.material).push(m)
    })
    for(const [mat,parts] of groups){
      const batch=new T.InstancedMesh(geometry,mat,parts.length)
      parts.forEach((m,i)=>{batch.setMatrixAt(i,m.matrixWorld);m.removeFromParent()})
      parent.add(batch)
    }
  }
  batch(valley,cube)
  batch(poles,cube)
  const steam=Array.from({length:13},()=>{
    const puff=glow(points.pasitos,0,0,0,1,0xaccaff)
    puff.material.blending=T.NormalBlending
    return puff
  })
  const star=glow(world,3,19,-66,9,0xffffff)
  const ray=lit(0xffffff)
  const rays=group()
  for(let i=0;i<2;i++)box(rays,ray,3,19,-66,i?2.2:.11,i?.11:3.6,.08)

  const train=group()
  // The door and the glass here are the same ones used between cars.
  const car=group(train)
  car.rotation.y=Math.PI/2;car.position.x=-length/2-1.72
  const door=coach(car,'night').doors[1]
  const reflections=['player','guide'].map((kind,i)=>{
    const actor=person(door,i?.18:-.17,.095,kind)
    actor.group.scale.setScalar(.74)
    actor.group.position.y=.38
    translucent(actor.group,i?.145:.36)
    return actor
  })
  const latch=box(door,brass,-.35,1.24,.095,.23,.043,.038)
  const vale=person(car,0,length/2-.41,'child')
  const guide=person(train,-1.32,-.91,'guide')
  guide.group.rotation.y=.82
  guide.lantern.material.color.set(0xff5833)
  glow(guide.lantern,0,0,.1,.86,0xff6432)
  lamp(guide.lantern,0xff7439,.65,1.74,0,.08,.12)
  lamp(train,0xffc586,3.2,4,-2.15,2.17,.22)
  lamp(train,0xffce98,1.5,3,-.36,1.95,.27)
  box(train,iron,0,-.12,0,3.45,.2,3.38)
  for(let j=0;j<17;j++)box(train,wood,0,0,j*.196-1.57,3.4,.036,.187)
  for(const [angle,x,z] of [[0,0,-1.61],[-Math.PI/2,1.63,0],[Math.PI,0,1.61]]){
    const rail=group(train);rail.rotation.y=angle;rail.position.set(x,0,z)
    for(let k=0;k<=10;k++){
      const at=k*.326-1.63
      box(rail,iron,at,.46,0,.042,.92,.043)
      if(k%5===0)box(rail,brass,at,.81,0,.075,.086,.075)
    }
    for(const h of [.21,.9])box(rail,iron,0,h,0,3.33,.067,.086)
    box(rail,white,0,.949,0,3.34,.038,.095)
    box(rail,white,0,.051,0,3.34,.084,.33)
  }
  const red=lit(0xff4621)
  const lanternX=1.53
  box(train,iron,lanternX,1.18,-1.61,.24,.51,.22)
  box(train,red,lanternX,1.19,-1.49,.17,.28,.05)
  glow(train,lanternX,1.18,-1.44,1.2,0xff4721)
  lamp(train,0xff3f1b,.64,1.45,lanternX,1.16,-1.39)

  const snow=new T.BufferGeometry(),dots=new Float32Array(1250*3)
  const seeds=Array.from(dots,rand)
  snow.setAttribute('position',new T.BufferAttribute(dots,3))
  const flakes=new T.Points(snow,new T.PointsMaterial({size:.023,color:0xdcf4ff,opacity:.83,transparent:true,depthWrite:false}))
  flakes.frustumCulled=false;world.add(flakes)
  // Fog. `rise` climbs from the valley floor and puts the lights out from the bottom up. It
  // stays outside the rail. `shut` is the bank that finally closes over the lens.
  const fogUniforms={grain:{value:grain()},rise:{value:0},shut:{value:0},clock:{value:0},shift:{value:0},wide:{value:1},tint:{value:new T.Color(fogTint)}}
  const fogEnd=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`
  const rising=mesh(world,new T.PlaneGeometry(64,30),new T.ShaderMaterial({uniforms:fogUniforms,transparent:true,depthWrite:false,
    vertexShader:'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 vP;uniform sampler2D grain;uniform float rise,clock,shift;uniform vec3 tint;
      void main(){
        vec2 p=vP+vec2(-shift,0.);
        float broad=texture2D(grain,p*vec2(.011,.02)+vec2(0.,-clock*.004)).r;
        float puff=texture2D(grain,p*vec2(.034,.055)+vec2(0.,-clock*.011)).g;
        float fine=texture2D(grain,p*.13+vec2(0.,-clock*.02)).g;
        float height=vP.y+7.-rise*17.-broad*5.-puff*3.4;
        float a=smoothstep(3.2,-2.6,height)*smoothstep(0.,.14,rise);
        a=clamp(a*(.8+.35*puff)+.12*fine*a,0.,1.)*(.93+.07*rise);
        vec3 c=tint*mix(.2,.46,smoothstep(-9.,2.,height))*(.72+.4*puff+.2*fine);
        gl_FragColor=vec4(c,a);`+fogEnd}),0,1.5,-4.6)
  const closing=mesh(world,new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:fogUniforms,transparent:true,depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`varying vec2 vUv;uniform sampler2D grain;uniform float shut,clock;uniform vec3 tint;${fogBank}
      void main(){
        // bank() blends towards the fog; asked for black and white, it gives its own mask.
        float a=bank(vec3(0.),vUv,shut,clock,vec3(1.)).r;
        vec3 full=bank(vec3(0.),vUv,1.,clock,tint);
        float n=full.b/tint.b;
        gl_FragColor=vec4(full,clamp(a/max(n,.01),0.,1.));`+fogEnd}),0,0,0)
  closing.frustumCulled=false;closing.renderOrder=20;rising.renderOrder=10
  let rise=0,shut=0
  const aim=new T.Vector3(),marker=new T.Vector3()
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let time=0,doorTime=0,force=0,distance=0
  return (renderer,aspect,dt,state)=>{
    const {id,i,buttons,push,knock,open,starry,off,guideShot,greeting}=state
    time+=dt
    state.elapsed=(state.elapsed||0)+dt
    doorTime=state.elapsed
    const t=time
    const selected=points[id]
    const mirror=state.mirror
    reflections.forEach(a=>{a.group.visible=mirror;a.animate(t,false)})
    const atDoor=mirror||knock||push||state.handle||state.outside
    const narrow=aspect<1.24
    // Keep moving across dialogue changes. Track the distant village on
    // the bend without ever reversing it or letting a choice leave the view.
    if(!reduced)distance+=dt*speed
    const offset=(period,rate)=>distance*rate%period-period/2
    poles.position.x=offset(span,1)
    foreground.strip.position.x=offset(foreground.period,1)
    hillside.strip.position.x=offset(hillside.period,.58)
    valley.position.x=3.1*Math.atan(distance/420)-1.12
    ridge.offset.x=-1-distance/145000
    const beat=distance/(speed*.8)*Math.PI*2
    train.rotation.z=.004*Math.sin(beat*.29)+.0009*Math.sin(beat*2)
    train.position.y=.008*Math.sin(beat*.46)+.003*Math.cos(beat*2)
    const pan=reduced?1:1-Math.exp(-dt*3.5)
    camera.aspect=aspect
    const fov=atDoor?56:guideShot?48:selected?(narrow?48:35):narrow?72:Math.max(48,2*Math.atan(.855/aspect)*180/Math.PI)
    camera.fov=T.MathUtils.lerp(camera.fov,fov,pan)
    camera.updateProjectionMatrix()
    // Lean away from the tail lamp when looking at the rightmost window.
    const lean=selected?-Math.sign(selected.position.x)*.38:0
    camera.position.set(T.MathUtils.lerp(camera.position.x,lean,pan),
      1.55+train.position.y+(reduced?0:.012*Math.sin(2.3*t)),T.MathUtils.lerp(camera.position.z,selected?-.28:.62,pan))
    if(mirror)aim.set(-1.72,1.34,1)
    else if(atDoor)aim.set(-1.72,open?1.16:1.19,0)
    else if(guideShot)aim.set(-1.32,1.28,-.91)
    else if(selected){selected.getWorldPosition(aim);aim.y-=1.1}
    else aim.set(0,starry?4.6:0,-50)
    const yaw=Math.atan2(camera.position.x-aim.x,camera.position.z-aim.z)
    const pitch=Math.atan2(aim.y-camera.position.y,Math.hypot(aim.x-camera.position.x,aim.z-camera.position.z))
    camera.rotation.set(T.MathUtils.lerp(camera.rotation.x,pitch,pan),T.MathUtils.lerp(camera.rotation.y,yaw,pan),train.rotation.z,'YXZ')
    camera.updateMatrixWorld()
    guide.animate(t,false)
    guide.head.rotation.y+=guideShot?-.13:.42
    guide.arms[1].rotation.x=greeting?-2.25:-.42
    vale.group.visible=knock
    vale.animate(t,false)
    vale.group.position.z=length/2-(open?.74:.37)
    vale.head.rotation.x=-.13
    vale.arms[1].rotation.x=open?-1.54:.02
    force=T.MathUtils.damp(force,state.pushed?.052:0,9,dt)
    latch.position.y=T.MathUtils.damp(latch.position.y,open?1.36:1.24,9,dt)
    door.position.x=open?-smooth(doorTime,.16,1.14):state.handle?-.018*Math.sin(doorTime*19): -force
    if(open&&i>10)door.position.x=-1
    if(state.outside)door.position.x=-1+smooth(doorTime,0,.59)
    if(push&&state.pushed)camera.position.x=-.14*smooth(force,0,.05)
    star.visible=starry
    rays.visible=starry
    for(const [key,{light,shine}] of Object.entries(windows)){
      const dark=key==='llorar'&&off&&(i!==0||doorTime>.78)
      const strength=key==='papa'?.75+.25*Math.sin(t*4):key==='llorar'?.7+.3*Math.cos(t*6):1
      light.color.set(dark?0x162135:key==='papa'?0x238dff:0xffc064).multiplyScalar(strength*2)
      shine.material.opacity=dark?0:strength*.68
    }
    steam.forEach((p,j)=>{
      const u=(t*.26+j/steam.length)%1
      p.position.set(1.5+u*2.5+.14*Math.sin(u*10+t),3.3+u*3,-.65);p.scale.setScalar(.6+u*2.6)
      p.material.opacity=.56*(1-u)
    })
    for(let j=0;j<dots.length;j+=3){
      dots[j]=(seeds[j]*30+distance*.78+t*(.67+seeds[j+1]*1.5))%30-15
      dots[j+1]=6-(seeds[j+1]*12+t*(1.2+seeds[j]))%12
      dots[j+2]=1-seeds[j+2]*18
    }
    snow.attributes.position.needsUpdate=true
    for(const b of buttons){
      points[b.dataset.light].getWorldPosition(marker)
      marker.y+=4.2;marker.project(camera)
      b.style.left=T.MathUtils.clamp(50+marker.x*50,10,90)+'%'
      b.style.top=T.MathUtils.clamp(50-marker.y*50,26,60)+'%'
    }
    // It gathers slowly and never jumps, except on the way back, when it starts closed.
    if(state.parting&&!state.met){state.met=true;rise=1;shut=1}
    const goal=state.fog||0
    rise=reduced?goal:rise+T.MathUtils.clamp(goal-rise,-dt/5.5,dt/13)
    shut=T.MathUtils.clamp(shut+(state.closing?dt/3.6:-dt/4.2),0,1)
    fogUniforms.rise.value=rise;fogUniforms.shut.value=shut*shut*(3-2*shut)
    fogUniforms.clock.value=fogClock();fogUniforms.shift.value=distance*.12%800
    rising.visible=rise>.001;closing.visible=shut>0
    renderer.render(world,camera)
  }
}
