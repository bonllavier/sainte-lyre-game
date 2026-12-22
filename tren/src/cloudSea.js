import * as T from 'three'
import {highCountry,submerge,deckY,night} from './highCountry.js'
import {vehicle,carLength} from './railVehicle.js'
import {batchStatic,firs,texture} from './railwayArt.js'
import {fabric,halo} from './materials.js'
import {person} from './people.js'
import {sleeve} from './sleeve.js'
import {hairMotion} from './hair.js'
import {scarfCloth} from './scarf.js'

// The train climbs out of the snow, over the fog, under the moon. Nobody speaks.
// `film`: the rear balcony, the bridge seen from far away, and the two of them. The later
// shots hold as long as the player reads. The world scrolls under a balcony that stays put.
const {smoothstep:smooth,lerp:mix}=T.MathUtils
const {sin,cos,abs,PI,exp}=Math
export const cuts=[12.5,24.5],crossingLength=34
const floor=deckY+1.06,speed=13

export function lantern(parent,x,y,z,size,color){
  const s=new T.Sprite(new T.SpriteMaterial({map:halo,color,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
  s.position.set(x,y,z);s.scale.setScalar(size);parent.add(s)
  return s
}

// The last platform of the coach: planks, iron rail with snow on it, the lit door.
function balcony(world){
  const root=new T.Group()
  root.position.y=floor;world.add(root)
  const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,10)
  const oak=new T.MeshStandardMaterial({map:fabric('walnut'),roughness:.8})
  const mat=(color,metalness=0,roughness=.8)=>new T.MeshStandardMaterial({color,metalness,roughness})
  const iron=mat(0x1b2740,.5,.45),brass=mat(0xc49352,.6,.35),snow=mat(0xe4eeff),blue=mat(0x172a4c,.2,.5)
  const lit=new T.MeshBasicMaterial({color:0xffc277}),warm=new T.MeshBasicMaterial({color:0xffe3a8})
  function box(m,x,y,z,w,h,d,geo=cube){
    const o=new T.Mesh(geo,m)
    o.position.set(x,y,z);o.scale.set(w,h,d);root.add(o)
    return o
  }
  box(iron,0,-.13,0,3.45,.2,3.38)
  for(let j=0;j<17;j++)box(oak,0,0,j*.2-1.6,3.4,.036,.187)
  for(const [side,along] of [['z',-1.61],['z',1.61],['x',1.65]]){
    const put=(m,a,y,w,h,d)=>side==='z'?box(m,a,y,along,w,h,d):box(m,along,y,a,d,h,w)
    for(let k=0;k<=20;k++){
      const at=k*.163-1.63
      put(iron,at,.46,k%5?.018:.044,.9,k%5?.018:.044)
      if(k%5===0)put(brass,at,.83,.07,.08,.07)
    }
    put(iron,0,.17,3.3,.05,.07);put(iron,0,.9,3.36,.055,.09)
    put(oak,0,.935,3.38,.035,.12);put(snow,0,.972,3.36,.045,.105)
    put(snow,0,.045,3.3,.07,.24)
  }
  // The end wall of the coach.
  const wall=-1.74
  box(blue,wall-.05,1.35,0,.1,2.75,2.95)
  for(const z of [-1.4,1.4])box(brass,wall+.02,1.35,z,.05,2.7,.05)
  box(brass,wall+.02,.35,0,.04,.035,2.9);box(brass,wall+.02,2.55,0,.04,.035,2.9)
  box(oak,wall+.03,1.1,0,.09,2.2,.98)
  box(lit,wall+.085,1.5,0,.012,.86,.62)
  for(const z of [-.33,0,.33])box(oak,wall+.1,1.5,z,.03,.9,.035)
  for(const y of [1.06,1.5,1.95])box(oak,wall+.1,y,0,.03,.035,.68)
  box(brass,wall+.12,1.02,.38,.06,.04,.14)
  for(const z of [-.98,.98]){box(lit,wall+.01,1.62,z,.03,.74,.44);box(iron,wall+.03,1.62,z,.02,.8,.03);box(snow,wall+.05,1.22,z,.1,.04,.54)}
  box(blue,wall+.2,2.78,0,.62,.07,3.05);box(snow,wall+.2,2.86,0,.66,.1,3.1)
  // An old tin lamp above the door.
  box(brass,wall+.2,2.4,0,.34,.03,.03);box(iron,wall+.36,2.32,0,.2,.06,.2,rod).scale.set(.13,.05,.13)
  box(warm,wall+.36,2.23,0,1,1,1,rod).scale.set(.06,.13,.06)
  lantern(root,wall+.36,2.23,0,1.1,0xffb35c)
  const tail=box(new T.MeshBasicMaterial({color:0xd8301a}),1.62,1.08,1.5,.085,.12,.085)
  box(iron,1.62,1.17,1.5,.12,.05,.12)
  lantern(root,1.62,1.08,1.5,.55,0xff4a20)
  batchStatic(root)
  // The rest of the coach runs ahead, to the left.
  const coach=vehicle(false,{coach:texture('cover/coach')})
  coach.children[0].visible=false
  coach.rotation.y=PI/2;coach.position.set(wall-.12-carLength/2,floor-1.0,0)
  world.add(coach)
  const lamp=new T.PointLight(0xffa552,5.2,5.4,1.6)
  lamp.position.set(wall+.6,2.15,0);root.add(lamp)
  return {root,coach,lamp,tail}
}

// The fourth stop, on the flank of the mountain the viaduct runs into. The line comes out of a
// tunnel, passes the platform on a walled ledge and goes on round the shoulder, climbing: that is
// how the train has come up here. Local X follows the line, +Z looks towards the bridge.
const mouth=-26.5,bend=32
const line=x=>x<-6?-(bend-Math.sqrt(bend*bend-Math.max(x,mouth-4)*Math.max(x,mouth-4)-12*Math.max(x,mouth-4)-36)):x>17?-((x-17)**2)/230:0
const slant=x=>(line(x+.05)-line(x-.05))/.1
function flank(x,z){
  const lean=slant(Math.max(x,mouth)),d=(z-line(x))*cos(Math.atan(lean))
  const shelf=3.3+7.6*smooth(x,-20,-6)*(1-smooth(x,16,30))
  const rough=sin(x*.11+z*.07)+.6*sin(x*.047-z*.13+1.7)+.45*sin(x*.31+z*.23)
  const drop=d>2.2?-(d-3.9)*(1.02+.14*rough)*(d>3.9?1:0)-3.4*smooth(d,2.2,3.1):0
  const up=Math.max(0,-d-shelf)
  let y=drop+128*(1-exp(-up*.95/128))+rough*Math.min(7,up*.16)+9*sin(x*.021+1.1)*smooth(up,10,70)
  // Rock over the tunnel. The portal hides the seam.
  const s=(line(mouth)-z)*sin(Math.atan(slant(mouth)))+(mouth-x)*cos(Math.atan(slant(mouth)))
  if(s>0)y=Math.max(y,8.4*smooth(s,0,1.5)+Math.min(s,16)*.22+rough*smooth(s,2,9)-Math.max(0,d+2)*1.02-.03*Math.max(0,d+2)**2)
  return y
}
function littleHalt(world,u){
  const ground=new T.Group()
  world.add(ground)
  const skin=m=>submerge(m,u)
  const snow=skin(new T.MeshStandardMaterial({color:0xcfdcf6,roughness:.95})),field=skin(new T.MeshStandardMaterial({color:0xcfdcf6,roughness:.95,vertexColors:true}))
  // Fine cells near the stop, wide ones towards the ends of the slope.
  const nx=250,nz=170,points=new Float32Array((nx+1)*(nz+1)*3),index=[],shades=[]
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
    const a=i/nx*2-1,c=j/nz*2-1,x=a*70+a*a*a*190,z=c*42+c*c*c*120-26,k=j*(nx+1)+i
    points.set([x,flank(x,z),z],k*3)
    // The wood keeps the moon off the snow under it.
    const d=z-line(Math.max(x,mouth)),wood=smooth(-d,x>-13&&x<25?9:4,x>-13&&x<25?17:12)*(.8+.2*sin(x*.4+z*.27))+.35*smooth(d,8,22)
    shades.push(1-.62*wood,1-.52*wood,1-.34*wood)
    if(i&&j)index.push(k-nx-2,k-1,k-nx-1,k-nx-1,k-1,k)
  }
  const slope=new T.BufferGeometry()
  slope.setAttribute('position',new T.BufferAttribute(points,3))
  slope.setAttribute('color',new T.Float32BufferAttribute(shades,3))
  slope.setIndex(index);slope.computeVertexNormals()
  ground.add(new T.Mesh(slope,field))
  const unit=new T.BoxGeometry()
  const steel=skin(new T.MeshStandardMaterial({color:0x141c30,roughness:.45,metalness:.3}))
  const tie=skin(new T.MeshStandardMaterial({color:0x4a4350,roughness:.95}))
  const stone=skin(new T.MeshStandardMaterial({map:texture('rail/paving'),color:0xd2c4b8,roughness:.95}))
  stone.color.multiplyScalar(3.2)
  const dark=new T.MeshBasicMaterial({color:0x02040a})
  const way=new T.Group();ground.add(way)
  function along(x,side,y,m,w,h,d){
    const turn=Math.atan(slant(x)),o=new T.Mesh(unit,m)
    o.position.set(x-side*sin(turn),y,line(x)+side*cos(turn))
    o.rotation.y=-turn;o.scale.set(w,h,d);way.add(o)
    return o
  }
  // Sleepers, two rails the train has just swept clean, and the wall that holds the ledge.
  for(let x=mouth-3;x<165;x+=.8*cos(Math.atan(slant(x))))along(x,0,.07,tie,.3,.1,2.7)
  for(let x=mouth-3;x<165;x+=1.5){
    const w=1.62/cos(Math.atan(slant(x)))
    for(const side of [-.76,.76])along(x,side,.2,steel,w,.17,.13)
    along(x,2.95,-1.9,stone,w,4.2,1.5);along(x,2.95,.27,snow,w,.2,1.7)
    if(Math.round(x/1.5)%4===0)along(x,3.6,-2.3,stone,.9,3.9,.6)
  }
  // Telegraph poles follow the line and leave with it round the shoulder.
  for(const x of [-17,25,44,64,85,107,130,154]){
    along(x,-2.6,3.1,tie,.17,6.4,.17)
    for(const y of [5.9,5.3]){along(x,-2.6,y,tie,.12,.12,1.5);along(x,-2.6,y+.1,snow,.16,.07,1.5)}
  }
  // The tunnel: dressed stone, a dark mouth and a cornice of snow.
  const portal=new T.Group(),lean=Math.atan(slant(mouth))
  portal.position.set(mouth,-.1,line(mouth));portal.rotation.y=PI/2-lean;ground.add(portal)
  const face=new T.Shape(),hole=new T.Path()
  face.moveTo(-7,-3);face.lineTo(7,-3);face.lineTo(7,8.4);face.lineTo(-7,8.4);face.closePath()
  hole.moveTo(-2.7,0);hole.lineTo(-2.7,3.2);hole.absarc(0,3.2,2.7,PI,0,true);hole.lineTo(2.7,0);hole.closePath()
  face.holes.push(hole)
  const front=new T.ExtrudeGeometry(face,{depth:1.6,bevelEnabled:false,curveSegments:20})
  const uv=front.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/4,uv.getY(i)/4)
  portal.add(new T.Mesh(front,stone))
  const inside=new T.Mesh(new T.PlaneGeometry(7,7),dark);inside.position.set(0,3,.05);portal.add(inside)
  const ring=new T.Shape();ring.absarc(0,3.2,3.35,PI,0,true);ring.absarc(0,3.2,2.7,0,PI,false)
  const vault=new T.Mesh(new T.ExtrudeGeometry(ring,{depth:.3,bevelEnabled:false,curveSegments:20}),skin(new T.MeshStandardMaterial({color:0xb7b4c0,roughness:.9})))
  vault.position.z=1.6;portal.add(vault)
  for(const [y,w,h,d] of [[8.55,14.6,.4,2.2],[8.95,14.8,.5,2.4]]){const o=new T.Mesh(unit,y<8.8?stone:snow);o.position.set(0,y,.8);o.scale.set(w,h,d);portal.add(o)}
  // The signal behind the train is still at danger.
  along(18.5,-2.4,2,steel,.13,4,.13);along(18.5,-2.4,3.9,steel,.42,.95,.3)
  const red=along(18.5,-2.2,4.1,new T.MeshBasicMaterial({color:0xff5a3a}),.2,.2,.1)
  lantern(ground,red.position.x,4.1,red.position.z+.1,1.5,0xff4326)
  batchStatic(way)
  const root=new T.Group()
  root.position.set(5,.2,-5.4);ground.add(root)
  const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,12),ball=new T.SphereGeometry(1,16,12)
  const oak=skin(new T.MeshStandardMaterial({map:fabric('walnut'),roughness:.85}))
  const mats=new Map(),paint=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.85}));return mats.get(c)}
  const glass=new T.MeshBasicMaterial({color:0xffc06a})
  function put(m,geo,x,y,z,w,h,d,parent=root){
    const o=new T.Mesh(geo,m.isMaterial?m:paint(m))
    o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o)
    return o
  }
  const box=(m,...a)=>put(m,cube,...a)
  box(0x5d6880,0,-.05,1.9,15,.5,3.2);box(0xdce8ff,0,.215,1.9,15,.06,3.2)
  // The shelter: three timber walls, one lamp-lit window, a deep roof of snow.
  box(oak,-3.6,1.4,-.5,3.6,2.4,2.1);box(oak,-3.6,.32,.8,2.4,.09,.5)
  for(const x of [-4.4,-2.7]){box(0x3a2119,x,1.55,.57,.94,1.05,.07);box(glass,x,1.55,.62,.8,.9,.04);box(0x3a2119,x,1.55,.65,.045,.94,.03);box(0x3a2119,x,1.55,.65,.84,.045,.03)}
  for(const side of [-1,1]){
    const r=box(0x37231f,-3.6,2.95,-.45+side*.82,4.6,.12,1.96);r.rotation.x=side*.42
    const s=box(0xe6efff,-3.6,3.13,-.45+side*.84,4.7,.26,2);s.rotation.x=side*.42
  }
  box(0x40292a,-2.4,3.5,-.6,.42,1.1,.42);box(0xe6efff,-2.4,4.1,-.6,.52,.14,.52)
  // A lamp-post. The village put it up years ago; the lantern still comes along.
  put(0x1c2742,rod,3.9,1.7,.6,.045,3.4,.045);box(0x1c2742,3.9,3.4,.6,.34,.05,.34)
  put(glass,rod,3.9,3.18,.6,.11,.34,.11);put(0xe6efff,ball,3.9,3.47,.6,.23,.1,.23)
  lantern(root,3.9,3.18,.6,3.4,0xffb35c)
  for(let i=0;i<8;i++)box(oak,-7+i*2,.62,-2.4,.1,.8,.1)
  box(oak,0,.86,-2.4,14.2,.09,.07);box(0xe6efff,0,.93,-2.4,14.2,.06,.11)
  // The two sisters, seen from very far: two coats, one embrace.
  const pair=new T.Group()
  pair.position.set(.7,.24,2);root.add(pair)
  const coat=new T.LatheGeometry([[.27,0],[.29,.06],[.235,.45],[.2,.82],[.235,1.08],[.2,1.24],[.075,1.36]].map(a=>new T.Vector2(...a)),18)
  function sister(x,turn,wool,hat,shawl,hair,lean){
    const g=new T.Group()
    g.position.set(x,0,0);g.rotation.y=turn;g.rotation.x=lean;pair.add(g)
    put(wool,coat,0,0,0,1,1,.86,g)
    put(0xc99a80,ball,0,1.52,.02,.1,.125,.105,g);put(hair,ball,0,1.55,-.045,.118,.13,.1,g)
    put(hat,ball,0,1.63,-.01,.126,.085,.128,g)
    for(let k=0;k<2;k++)put(shawl,ball,0,1.36+k*.045,0,.15,.05,.15,g)
    for(const side of [-1,1]){
      const arm=put(wool,rod,side*.2,1.1,.2,.068,.52,.068,g);arm.rotation.set(1.25,0,-side*.42)
      put(hat,ball,side*.07,1.17,.43,.062,.06,.05,g)
    }
    return g
  }
  const a=sister(-.23,PI/2,0x7a4766,0x4a3850,0xe8c58a,0xd4cfc8,.09)
  const b=sister(.23,-PI/2,0x35586a,0x8d3540,0xc4553f,0xe6e2dc,.09)
  // Her suitcase, and the lantern left on the snow because both arms were needed.
  box(0x6d3420,-1,.42,.1,.2,.42,.62,root).position.set(-.35,.47,2.4);box(0xc69a55,-.24,.47,2.4,.02,.2,.1)
  const lamp=new T.Group()
  lamp.position.set(1.62,.25,2.62);root.add(lamp)
  put(0xb3843e,rod,0,.04,0,.12,.07,.12,lamp);put(new T.MeshBasicMaterial({color:0xffe2a0}),rod,0,.2,0,.085,.25,.085,lamp)
  put(0xb3843e,rod,0,.36,0,.11,.06,.11,lamp)
  const flame=lantern(lamp,0,.22,.05,3.8,0xffa84a)
  const glow=new T.PointLight(0xffa04a,26,13,1.6)
  glow.position.set(0,.5,.12);lamp.add(glow)
  const post=new T.PointLight(0xffb668,14,12,1.7)
  post.position.set(3.9,3,1.1);root.add(post)
  // The shadow of the embrace, thrown over the snow by the lantern.
  const shade=new T.Mesh(new T.PlaneGeometry(3.4,1.1),new T.MeshBasicMaterial({map:halo,color:0x070c22,transparent:true,opacity:.75,depthWrite:false}))
  shade.rotation.x=-PI/2;shade.rotation.z=.32;shade.position.set(-.95,.262,1.72);root.add(shade)
  batchStatic(root,pair)
  // A wood holds the snow above the line. Below it only a few tops look over the wall.
  let seed=2412
  const rand=()=>(seed=seed*16807%2147483647)/2147483647
  const trees=[]
  for(let i=0;i<1700;i++){
    const a=rand()*2-1,c=rand()
    const x=a*60+a*a*a*170,z=line(Math.max(x,mouth))+26-c*150
    const d=z-line(x),open=x>-13&&x<25?11.5:4.6
    if(d<4.8&&d>-open-1.5*abs(sin(i*3.1)))continue
    if(x<mouth+9&&x>mouth-7&&d>-9&&d<10)continue
    const h=5.5+7.5*rand()
    // Nothing may stand between the bridge and the platform.
    if(d>0&&x>-34&&x<24&&flank(x,z)+h>-2.2)continue
    trees.push([x,flank(x,z)-.5,z,h,.3*sin(i)])
  }
  skin(firs(ground,trees,0x7e97c6).material)
  return t=>{
    const k=.92+.08*sin(t*9)*sin(t*3.1)
    glow.intensity=26*k;flame.scale.setScalar(3.8*k)
    // They rock a little, the way people do when nobody lets go.
    pair.rotation.z=.022*sin(t*.9);pair.rotation.y=.1*sin(t*.45)-.2
    a.rotation.x=.09+.012*sin(t*1.1);b.rotation.x=.09-.012*sin(t*1.1)
    return ground
  }
}

export function cloudSea(){
  const land=highCountry({coaches:7})
  const {world,u,sun,fill}=land
  const deck=balcony(world),embrace=littleHalt(world,land.u),halt=embrace(0)
  // Where the ledge lies: under the end of the bridge, looking back along the line.
  halt.position.set(205,-6,-125);halt.rotation.y=Math.atan2(-205,125)
  halt.updateMatrixWorld(true)
  const ceci=person(deck.root,.42,-1.2,'player'),guide=person(deck.root,-.42,-1.17,'guide')
  ceci.group.rotation.y=guide.group.rotation.y=PI
  ceci.head.getObjectByName('beret').visible=false
  const hands=[-1,1].map(side=>sleeve(ceci,side,0x802732,true))
  const hold=sleeve(guide,-1,0x14344a,false)
  const locks=hairMotion(ceci.head),wool=scarfCloth(ceci)
  guide.lantern.material=guide.lantern.material.clone()
  guide.lantern.material.color.set(0xffc469)
  lantern(guide.lantern,0,0,.05,.8,0xffa950)
  // Moonlight on the faces, and the clouds sending some of it back from below.
  const face=new T.PointLight(0xbcd4ff,0,7,1.2)
  deck.root.add(face)
  const cam=new T.PerspectiveCamera(40,1,.08,14000)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let travel=0,time=0,shift=0,zoom=0,turned=false
  const aim=new T.Vector3(),rake=new T.Vector3(.35,.6,.55).normalize()
  land.paint(night)
  sun.position.copy(u.sunDir.value);sun.color.set(0xb7d0ff);sun.intensity=2.7
  fill.color.set(0x7ea4e6);fill.groundColor.set(0x33559c);fill.intensity=1.15
  const draw=(renderer,aspect,film,dt,low)=>{
    time+=dt
    const {shot,t}=film,portrait=aspect<1
    const still=reduced
    if(!still)travel+=dt*speed
    const wide=shot==='film'&&t>=cuts[0]&&t<cuts[1]
    const close=shot==='two'||shot==='out'||shot==='film'&&t>=cuts[1]
    const far=shot==='halt'||shot==='back'
    const aboard=!wide
    deck.root.visible=deck.coach.visible=aboard&&!far
    deck.root.position.y=floor+(still?0:.006*sin(time*9)+.004*sin(time*5.3))
    halt.visible=far
    land.train.visible=wide
        u.bridgeOn.value=wide?1:0
    u.train.value.w=wide?.55:0
    // On the bridge shot the country stands still and the train crosses it.
    shift=aboard?-travel%26:0
    land.bridge.position.x=aboard?-shift:0
    u.scroll.value.set(aboard?-travel:0,0)
    cam.fov=40
    let veil=0
    if(shot==='film'&&!close&&!wide){
      // Behind them. The fog opens and there is nothing but sky.
      const k=still?.6:smooth(t,0,cuts[0]+2)
      cam.fov=portrait?62:42
      cam.position.set(mix(.55,.12,k),floor+mix(1.5,1.86,k),mix(portrait?5.6:4.3,portrait?4.9:3.45,k))
      cam.lookAt(mix(4,1.5,k),floor+mix(4.2,5.6,k),-40)
      veil=still?1-smooth(t,0,1):1-smooth(t,.4,5)
    }else if(wide){
      const a=t-cuts[0],k=still?.5:a/(cuts[1]-cuts[0])
      land.place(mix(96,-62,k),-1)
      cam.fov=portrait?66:41
      cam.position.set(mix(-96,-104,k),mix(38,43,k),mix(164,152,k))
      cam.lookAt(mix(10,4,k),mix(68,64,k),0)
    }else if(far){
      // First the whole flank, with the bridge they are on running into it. Then closer.
      const goal=shot==='halt'?1:0
      if(!turned)zoom=goal&&still?1:0
      zoom=still?goal:zoom+(goal-zoom)*(1-exp(-dt*(goal?.42:3)))
      const k=smooth(zoom,0,1)
      cam.fov=exp(mix(Math.log(portrait?56:32),Math.log(portrait?14.5:6.6-.5*(1-exp(-t/20))),k))
      cam.position.set(1.05,floor+2.6,-4.6)
      aim.set(mix(portrait?12:7,portrait?1:-4.5,k),mix(portrait?16:13,portrait?-3:1.6,k),0)
      cam.lookAt(halt.localToWorld(aim))
    }else{
      const a=shot==='film'?t-cuts[1]:shot==='out'?99:t,k=still?1:smooth(a,0,shot==='film'?10:16)
      // From outside the rail, so the moon they are looking at lights both faces.
      cam.fov=portrait?50:31
      cam.position.set(mix(1.5,1.28,k),floor+1.42,mix(-3.75,-3.5,k)-(portrait?.3:0))
      cam.lookAt(mix(-.02,.02,k),floor+1.4,-1.2)
      if(shot==='out')veil=smooth(t,.3,3.3)
    }
    turned=far;cam.near=far?1:.08
    // The fog lies lower on that side, and the moon rakes across the slope.
    u.sink.value=far?22:0;u.farness.value=far?1500:night.farness
    sun.position.copy(far?rake:u.sunDir.value);sun.intensity=far?1.75:2.7;fill.intensity=far?.62:1.15
    cam.aspect=aspect;cam.setViewOffset(1000*aspect,1000,0,far?70:0,1000*aspect,1000)
    land.screen.veil.value=veil
    renderer.toneMappingExposure=mix(1.12,1.19,veil)
    if(aboard){
      ceci.animate(time,false);guide.animate(time,false)
      const watching=close?smooth(shot==='film'?t-cuts[1]:9,1.2,3.4):0
      ceci.body.rotation.x=.07;ceci.head.rotation.x=close?-.09+.02*sin(time*.6):-.07
      ceci.head.rotation.y=far?.18:-.16+.05*sin(time*.31)
      hands[0](-.22,.055,.335,0,true);hands[1](.22,.055,.335,0,true)
      // Odenht has stopped looking at the valley. She looks at the girl who does.
      guide.body.rotation.y=-.22*watching
      guide.head.rotation.y=-.08-.72*watching+.025*sin(time*.5)
      guide.head.rotation.x=.035*watching
      hold(-.2,.07,.33,0,true)
      deck.root.updateMatrixWorld(true)
      const air=close?1.5:2
      locks(dt,{breeze:1.5,wind:[1.5,.1,-.35],gust:air*(.75+.35*sin(time*1.3)+.2*sin(time*3.7))})
      wool(dt,{breeze:2.5+1.3*sin(time*1.1),time})
      face.position.set(close?1.1:.4,1.75,close?-2.7:-2.6);face.intensity=close?2.5:1.1
      deck.lamp.intensity=5+.35*sin(time*7)*sin(time*2.3)
    }
    if(far)embrace(time)
    land.render(renderer,cam,time,low)
    renderer.toneMappingExposure=1.19
  }
  draw.release=land.release
  return draw
}
