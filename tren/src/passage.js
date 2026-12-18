import * as T from 'three'
import {length,spacing} from './coach.js'
import {halo} from './materials.js'

const gap=3.5,half=length/2
const smooth=T.MathUtils.smoothstep
const mix=T.MathUtils.lerp
const pi=Math.PI

// A single open platform, shared by all pairs of coaches. Local -Z points
// towards the destination, with the first door at zero and the second at -gap.
export function platform(scene){
  const root=new T.Group()
  scene.add(root)
  root.visible=false
  const steel=new T.MeshStandardMaterial({color:0x1c3042,metalness:.38,roughness:.58})
  const gold=new T.MeshStandardMaterial({color:0xbb8a4b,metalness:.4,roughness:.31})
  const drift=new T.MeshLambertMaterial({color:0xc8deef})
  const glow=new T.MeshBasicMaterial({color:0xffda88})
  function put(parent,geo,mat,x,y,z){
    const m=new T.Mesh(geo,mat)
    parent.add(m);m.position.set(x,y,z)
    return m
  }
  const cube=new T.BoxGeometry()
  function box(mat,x,y,z,w,h,d){
    const m=put(root,cube,mat,x,y,z)
    m.scale.set(w,h,d)
    return m
  }
  box(steel,0,-.11,-gap/2,1.95,.2,gap)
  // Snow gathers against the rails and at the seam between carriages.
  const surface=new T.PlaneGeometry(1.91,gap,34,58)
  surface.rotateX(-pi/2)
  const vertices=surface.attributes.position
  const colors=[]
  for(let i=0;i<vertices.count;i++){
    const x=vertices.getX(i),z=vertices.getZ(i),edge=Math.abs(x)
    const track=Math.exp(-80*(edge-.155)**2)
    const h=(.036+.13*edge**4+.065*Math.exp(-5*z*z)-.027*track+Math.random()*.018)*smooth(gap/2-Math.abs(z),0,.36)
    vertices.setY(i,h)
    const shade=.78+.16*Math.random()-.19*track
    colors.push(.69*shade,.84*shade,shade)
  }
  surface.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  surface.computeVertexNormals()
  put(root,surface,new T.MeshLambertMaterial({vertexColors:true}),0,0,-gap/2)
  const mountains=new T.TextureLoader().load(import.meta.env.BASE_URL+'valle.webp')
  mountains.colorSpace=T.SRGBColorSpace
  const distant=new T.MeshBasicMaterial({map:mountains,fog:false,toneMapped:false,transparent:true,depthWrite:false})
  const ridge=distant.clone()
  ridge.map=new T.TextureLoader().load(import.meta.env.BASE_URL+'cover/valle.webp')
  ridge.map.colorSpace=T.SRGBColorSpace
  const vistas=[]
  for(const side of [-1,1]){
    const x=.89*side
    const view=put(root,new T.PlaneGeometry(30,12.75),distant,side*6.1,1.38,-gap/2)
    view.rotation.y=-side*pi/2
    view.renderOrder=-2
    vistas.push(view)
    for(let i=0;i<=6;i++){
      const z=-.15-i*(gap-.3)/6
      box(steel,x,.55,z,.047,1.1,.047)
      box(gold,x,1.015,z,.062,.055,.062)
      if(i%3===0)box(steel,x,.22,z,.091,.44,.091)
    }
    for(const h of [.49,.93,1.09])box(steel,x,h,-gap/2,.064,.054,gap)
    box(drift,x,1.132,-gap/2,.074,.035,gap)
    for(const z of [0,-gap]){
      box(gold,side*.646,1.1,z,.032,.7,.032)
      box(steel,side*1.72,1.4,z,.115,2.84,.17)
    }
  }
  for(const z of [-.23,.23-gap]){
    box(steel,0,2.68,z,2.18,.12,.6)
    box(drift,0,2.76,z,2.2,.049,.61)
    box(gold,0,2.6,z,.28,.09,.23)
    box(glow,0,2.53,z,.2,.08,.17)
    const sprite=new T.Sprite(new T.SpriteMaterial({map:halo,opacity:.64,blending:T.AdditiveBlending,depthWrite:false}))
    sprite.scale.setScalar(1.15);sprite.position.set(0,2.48,z);root.add(sprite)
    box(gold,0,.017,z,.99,.036,.092)
  }
  const flakes=new T.BufferGeometry()
  const dots=new Float32Array(560*3)
  const seeds=Array.from(dots,()=>Math.random())
  flakes.setAttribute('position',new T.BufferAttribute(dots,3))
  const snow=new T.Points(flakes,new T.PointsMaterial({color:0xf1fbff,size:.019,transparent:true,opacity:.82,depthWrite:false}))
  snow.frustumCulled=false;root.add(snow)

  // Leading hand in a wool mitten. Anchor the wrist to the moving brass handle
  // during the pull, then withdraw it before walking across the threshold.
  const arm=new T.Group()
  root.add(arm)
  const coat=new T.MeshLambertMaterial({color:0x15213a})
  const knit=new T.MeshLambertMaterial({color:0x92223d})
  const wool=new T.MeshLambertMaterial({color:0x382737})
  const oval=new T.SphereGeometry(1,18,12)
  put(arm,oval,wool,0,0,0).scale.set(.062,.09,.057)
  put(arm,oval,wool,-.042,.014,.029).scale.set(.038,.057,.027)
  put(arm,oval,coat,.11,-.197,.208).scale.set(.099,.126,.29)
  arm.children[2].rotation.set(.68,.39,0)
  for(let i=0;i<6;i++){
    const cuff=put(arm,new T.CylinderGeometry(.078,.079,.016,20),knit,.019+i*.005,-.062-i*.009,.054+i*.009)
    cuff.rotation.set(-.8,0,.35)
  }
  const boot=new T.Group()
  const leather=new T.MeshStandardMaterial({color:0x341e1d,roughness:.54})
  const sole=new T.MeshLambertMaterial({color:0x120e10})
  root.add(boot)
  put(boot,oval,sole,0,.022,-.06).scale.set(.076,.035,.154)
  put(boot,oval,leather,0,.069,-.064).scale.set(.073,.062,.15)
  put(boot,new T.CylinderGeometry(.075,.068,.19,16),leather,0,.133,.009)
  // Join the ankle and bent knee back to the hip below the camera.
  const shin=put(boot,new T.CylinderGeometry(.086,.073,1,16),coat,0,0,0)
  const thigh=put(boot,new T.CylinderGeometry(.118,.087,1,16),coat,0,0,0)
  const knee=put(boot,oval,coat,0,0,0)
  knee.scale.set(.088,.094,.092)
  const up=new T.Vector3(0,1,0),axis=new T.Vector3()
  function limb(mesh,a,b){
    axis.subVectors(b,a)
    mesh.scale.y=axis.length()
    mesh.position.lerpVectors(a,b,.5)
    mesh.quaternion.setFromUnitVectors(up,axis.normalize())
  }
  const ankle=new T.Vector3(0,.19,0),hip=new T.Vector3()
  function balance(x,d,dir,slip,effort){
    boot.position.set(-.158*dir,.061,-d-.31-.09*effort+.08*slip)
    knee.position.set(.025*dir,.47-.12*effort,.06+.05*slip)
    hip.set(x-.115*dir-boot.position.x,.82-.149*effort,-d-boot.position.z+.14)
    limb(shin,ankle,knee.position)
    limb(thigh,knee.position,hip)
  }
  for(let j=0;j<4;j++)for(const side of [-1,1]){
    const lace=put(boot,cube,knit,0,.13-j*.003,-.064-j*.016)
    lace.scale.set(.084,.007,.006)
    lace.rotation.y=side*.24
  }
  return {root,arm,boot,balance,vistas,ridge,distant,weather(t,dir){
    for(let j=0;j<dots.length;j+=3){
      dots[j]=seeds[j]*10-5+.19*Math.sin(t*2+seeds[j+1]*11)
      dots[j+1]=3.45-(seeds[j+1]*3.45+t*(.68+seeds[j]))%3.45
      dots[j+2]=-gap/2+dir*((seeds[j+2]*gap+t*(2+seeds[j]*2))%gap-gap/2)
    }
    flakes.attributes.position.needsUpdate=true
  }}
}

export function crossing({deck,from,to,dir,start,chapter,audio,bulbs}){
  const {root,arm,boot,vistas}=deck
  const reverse=dir<0,turn=reverse?1.15:0
  const approach=turn+Math.max(.95,(half+dir*start-.61)/1.84+.32)
  const target=reverse?-1.6:6.25
  const end=5.62+(half-dir*target+.63)/1.74+.22
  const done=end+(reverse?1.16:0)
  const first=from.doors[-dir],last=to.doors[dir]
  const side=(chapter%2?1:-1)*dir
  root.visible=to.group.visible=true
  root.rotation.y=reverse?pi:0
  // The valley remains on the same side of the train on the return trip.
  vistas[0].material=side>0?deck.distant:deck.ridge
  vistas[1].material=side>0?deck.ridge:deck.distant
  const cold=new T.Color(0x96caff)
  let foot=0,previous=-approach-.01
  function pose(t,camera,bounce){
    const u=t-approach
    const enter=smooth(t,turn,approach)
    const exit=smooth(u,5.62,end)
    const walk=q=>q*.58+.42*smooth(q,0,1)
    const progress=(x,a,b)=>walk(T.MathUtils.clamp((x-a)/(b-a),0,1))
    // Distances along the walk. The boot slides back briefly in the drift.
    const slip=smooth(u,2.1,2.37)-smooth(u,2.42,3.12)
    const d=mix(-half-dir*start,-.61,progress(t,turn,approach))
      +1.94*progress(u,.78,2.3)-.18*slip+.61*smooth(u,2.93,3.79)
      +.93*smooth(u,3.7,4.86)+(gap-dir*target+half-2.87)*progress(u,5.62,end)
    const shift=(length+gap)*smooth(d,1.17,2.13)
    from.group.position.z=dir*shift
    root.position.z=dir*(shift-half)
    to.group.position.z=dir*(shift-length-gap)
    first.position.x=-.995*(smooth(u,.18,.86)-smooth(u,1.6,2.23))
    last.position.x=-.995*(smooth(u,4.99,5.68)-smooth(u,6.39,6.99))
    // Split the existing pool of warm carriage lights between the two doorways.
    const transfer=enter*(1-exit)
    for(const [i,lamp] of bulbs.entries()){
      const normal=(i-2.5)*spacing
      const near=dir*(i<3?shift-(2.5-i)*spacing:shift-length-gap+(5.5-i)*spacing)
      lamp.position.z=mix(normal,near,transfer)
    }
    const look=smooth(u,2.46,3.48)-smooth(u,3.81,4.78)
    deck.distant.opacity=deck.ridge.opacity=smooth(u,-1.15,.21)-smooth(u,5.73,6.64)
    const reach=(at)=>smooth(u,at-.27,at+.18)-smooth(u,at+.52,at+.94)
    const grip=reach(0)+reach(4.81)
    const second=u>4
    const handle=(second?last:first).position.x+.414
    const sway=enter*(1-exit)
    const cycle=(d+half+dir*start)*pi/.67
    const effort=smooth(u,1.73,2.32)-smooth(u,2.65,3.52)
    const weight=smooth(t,turn,turn+.33)*(1-smooth(u,end-.34,end))
    // Steer around people in the aisle instead of passing through a shoulder.
    const z=dir*(shift-half-d)
    const cabin=d<0?from:to
    let dodge=0
    for(const {group} of cabin.guests){
      if(!group.visible)continue
      const dz=Math.abs(group.position.z+cabin.group.position.z-z)
      dodge-=Math.sign(group.position.x)*.164*(1-smooth(dz,.16,1.27))
    }
    const x=dodge+dir*(.029*Math.sin(cycle)*weight-.112*slip+.085*side*look)
    camera.position.set(x,1.546+.019*Math.cos(2*cycle)*weight-.157*effort-.054*grip,z)
    const yaw=reverse?pi*(smooth(t,0,turn)+smooth(u,end,done)):0
    camera.rotation.set(-.075-.42*grip-.857*effort+.11*look,
      yaw+side*1.43*look-dir*.32*handle*grip,.054*slip+.012*weight*Math.sin(cycle),'YXZ')
    boot.visible=u>1.7&&u<3.26
    if(boot.visible)deck.balance(x,d,dir,slip,effort)
    arm.visible=grip>.01
    arm.position.set(mix(.32,dir*handle,grip),mix(.58,1.102,grip),mix(-d+.08,(second?-gap:0)+.108,grip))
    arm.scale.x=dir
    bounce.position.copy(camera.position);bounce.position.y+=.23
    bounce.color.set(0xffd19c).lerp(cold,sway)
    vistas.forEach(v=>v.position.z=-gap/2+(chapter-1)*2.45+dir*(u-3)*.28)
    deck.weather(t,dir)
    const step=Math.floor((d+half+dir*start)/.67)
    if(step>foot){foot=step;audio.footfall(d>0&&d<gap,step%2?.19:-.19)}
    const passed=at=>previous<at&&u>=at
    if(passed(.18)||passed(4.99))audio.slide()
    if(passed(.4))audio.wind(true)
    if(passed(1.6))audio.slide()
    if(passed(2.18)){audio.footfall(true,-.23);audio.hiss(.67)}
    if(passed(6.29)){audio.wind(false);audio.slide()}
    previous=u
  }
  function clear(){
    audio.wind(false)
    root.visible=to.group.visible=false
    first.position.x=last.position.x=from.group.position.z=to.group.position.z=0
    bulbs.forEach((lamp,i)=>lamp.position.z=(i-2.5)*spacing)
  }
  return {pose,clear,duration:approach+done,target}
}
