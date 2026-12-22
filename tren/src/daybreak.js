import * as T from 'three'
import {highCountry,deckY} from './highCountry.js'
import {lantern} from './cloudSea.js'
import {batchStatic,firs} from './railwayArt.js'
import {fabric} from './materials.js'
import {person} from './people.js'
import {sleeve} from './sleeve.js'
import {hairMotion} from './hair.js'
import {scarfCloth} from './scarf.js'
import {breathe} from './bench.js'

// A quarter past eight. The same valley and the same bridge, seen from the bench. The sun
// takes the highest peak first and walks down until it finds her. A train goes by without
// a sound. Nothing has to be done here.
const {smoothstep:smooth,lerp:mix}=T.MathUtils
const {sin,cos,PI,exp,abs,max}=Math
export const trainTime=[5,25],morningLength=30
const before={
  sun:[-.93,.045,-.5],peak:[-.86,.3,.32],
  zenith:0x1d3c78,middle:0x7c94cf,haze:0xc9a0ae,glow:0xff9d6a,light:0xaeb0d6,shade:0x4c5f9c,
  peakCol:0xff9468,peakShade:0x4d66a8,rock:0x39445f,cirrus:0xffab8c,disc:0xffd9a8,
  radius:.012,stars:.22,maria:0,farness:8600,line:760,bands:.3,lamp:0xffa03c,self:.55
}
const after={
  sun:[-.93,.13,-.5],peak:[-.84,.36,.3],
  zenith:0x2a66b8,middle:0x7db4e8,haze:0xf0c096,glow:0xffb570,light:0xffdcae,shade:0x7189c0,
  peakCol:0xffd9a4,peakShade:0x6f8fd0,rock:0x4a5570,cirrus:0xffe2c4,disc:0xfff3d6,
  radius:.021,stars:0,maria:0,farness:9800,line:-700,bands:.22,lamp:0xffa03c,self:.5
}

function terrace(world){
  const root=new T.Group()
  root.position.set(-30,90,440);world.add(root)
  const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,14),ball=new T.SphereGeometry(1,18,12)
  const mats=new Map(),paint=(c,roughness=.85,metalness=0)=>{const k=c+'/'+roughness;if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:c,roughness,metalness}));return mats.get(k)}
  const oak=new T.MeshStandardMaterial({map:fabric('walnut'),roughness:.75}),snow=paint(0xe9eefb,.95)
  function put(m,geo,x,y,z,w,h,d,parent=root){
    const o=new T.Mesh(geo,m.isMaterial?m:paint(m))
    o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o)
    return o
  }
  const box=(m,...a)=>put(m,cube,...a)
  const height=(x,z)=>-16*smooth(-z,3.3,17)+.05*sin(x*1.3+z*.7)+.035*sin(z*2.1-x*.6)+.42*smooth(abs(x+1),6,15)*(1+.3*sin(z*.6+x*.4))
  const ground=new T.PlaneGeometry(64,44,300,220);ground.rotateX(-PI/2);ground.translate(0,0,5)
  const p=ground.attributes.position,shades=[]
  // Two trails cross the snow from the station. Three people walked here last night.
  const steps=[]
  for(let i=0;i<26;i++)for(const [lane,k] of [[0,0],[.78,.43]]){
    const u=(i+k)*.62,x=6.7-u*.6+.35*sin(u*.35)+lane*.85,z=7.1-u*.36+lane*.7,a=Math.atan2(-.6+.12*cos(u*.35),-.42)
    if(x>-9)steps.push([x+(i%2?.105:-.105)*cos(a),z-(i%2?.105:-.105)*sin(a),a])
  }
  const deep=(x,z)=>{
    let d=0
    for(const [a,b,t] of steps){
      const dx=x-a,dz=z-b
      if(dx*dx+dz*dz>.09)continue
      const u=(dx*cos(t)-dz*sin(t))/.075,v=(dx*sin(t)+dz*cos(t))/.165
      d=max(d,1-smooth(u*u+v*v,.35,1.25))
    }
    return d
  }
  // The coarse ground dips out of the way under the fine one.
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,height(x,z)-.16*smooth(Math.min(4.8-abs(x-2.4),3.3-abs(z-4.6)),.05,.5))}
  ground.computeVertexNormals()
  const field=new T.Mesh(ground,snow);field.receiveShadow=true;root.add(field)
  // The part she can see up close has a mesh fine enough to hold a footprint.
  const close=new T.PlaneGeometry(9.6,6.6,560,384);close.rotateX(-PI/2);close.translate(2.4,0,4.6)
  const q=close.attributes.position
  for(let i=0;i<q.count;i++){
    const x=q.getX(i),z=q.getZ(i),rim=smooth(Math.min(4.8-abs(x-2.4),3.3-abs(z-4.6)),0,.4),d=deep(x,z)*rim
    q.setY(i,height(x,z)+rim*.012-.085*d-(1-rim)*.02);shades.push(1-.5*d,1-.42*d,1-.24*d)
  }
  close.computeVertexNormals();close.setAttribute('color',new T.Float32BufferAttribute(shades,3))
  const near=new T.Mesh(close,new T.MeshStandardMaterial({color:0xe9eefb,roughness:.95,vertexColors:true}));near.receiveShadow=true;root.add(near)
  // Her bench, its plate, and the letter that nobody sent in all those years.
  const bench=new T.Group();root.add(bench)
  for(let n=0;n<5;n++)put(oak,cube,0,.444,-.23+.115*n,2.23,.066,.109,bench)
  for(let n=0;n<3;n++)put(oak,cube,0,.591+n*.145,.274+.017*n,2.24,.137,.075,bench).rotation.x=.116
  for(const side of [-1,1]){
    const x=.946*side
    for(const d of [-1,1]){put(0x1d2029,cube,x,.222,d*.204,.062,.444,.066,bench).rotation.x=-d*.23;put(0x1d2029,cube,x,.031,d*.25,.145,.063,.139,bench)}
    put(0x1d2029,cube,x,.405,0,.101,.066,.61,bench);put(0x1d2029,cube,x,.668,.275,.064,.584,.074,bench).rotation.x=.116
    put(oak,cube,x,.737,-.014,.09,.053,.371,bench);put(0x1d2029,cube,x,.58,-.17,.05,.31,.05,bench)
  }
  put(snow,rod,0,.962,.308,.062,2.2,.04,bench).rotation.z=PI/2
  put(0xc0955a,cube,0,.718,.351,1.34,.282,.043,bench)
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=216
  const c=canvas.getContext('2d');c.fillStyle='#c79a58';c.fillRect(0,0,1024,216);c.strokeStyle='#6d4a22';c.lineWidth=6;c.strokeRect(12,12,1000,192)
  c.fillStyle='#3f2810';c.textAlign='center';c.font='600 47px Georgia';c.fillText('Que personne ne reste sur le quai.',512,96);c.font='italic 43px Georgia';c.fillText('Que nadie se quede en el andén.',512,158)
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  put(new T.MeshStandardMaterial({map,roughness:.45,metalness:.25}),new T.PlaneGeometry(1.29,.262),0,.718,.374,1,1,1,bench)
  const letter=put(0xf6ead0,cube,.72,.487,.12,.21,.008,.14,bench);letter.rotation.y=.3;put(0xe4d3ae,cube,.72,.492,.115,.1,.004,.07,bench).rotation.y=.3
  // Fence, lamp, the end of the line.
  for(let i=0;i<13;i++){const x=-9.4+i*1.5;box(oak,x,height(x,-3)+.35,-3,.11,.92,.11);put(snow,ball,x,height(x,-3)+.83,-3,.085,.045,.085)}
  for(const y of [.36,.66]){box(oak,-.4,y,-3,18.2,.085,.055);if(y>.6)box(snow,-.4,y+.06,-3,18.2,.045,.085)}
  const post=new T.Group();post.position.set(-3.5,0,-2.2);root.add(post)
  put(0x20242e,rod,0,1.45,0,.045,2.9,.045,post);put(0x20242e,rod,0,.12,0,.1,.24,.1,post);put(0x20242e,cube,.18,2.86,0,.42,.05,.05,post)
  const flame=put(new T.MeshBasicMaterial({color:0xffc56e}),rod,.36,2.62,0,.08,.24,.08,post);put(0x20242e,new T.ConeGeometry(1,1,14),.36,2.8,0,.17,.14,.17,post);put(snow,ball,.36,2.88,0,.15,.05,.15,post)
  const lampGlow=lantern(post,.36,2.62,0,1.5,0xffb35c)
  batchStatic(root,bench,post);batchStatic(bench);batchStatic(post)
  root.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}})
  field.castShadow=near.castShadow=false
  const trees=[]
  for(let i=0;i<46;i++){
    const side=i%2?1:-1,x=side*(9.5+3.6*abs(sin(i*4.7))+i*.18),z=-7+((i*7.3)%19)
    trees.push([x,height(x,z)-.3,z,5.2+2.8*abs(sin(i*2.9)),side*-.6])
  }
  for(const [x,z,h] of [[-6.6,-5.2,3.4],[7.4,-5.6,4.1],[8.8,-4.2,5],[-8.4,-4.4,4.6]])trees.push([x,height(x,z)-.3,z,h,0])
  for(let i=0;i<30;i++)trees.push([-20+i*1.4+sin(i*5.1),.1,18.5+(i*5.3)%6,5.5+3*abs(sin(i*1.7)),0])
  // Behind her the village: two chalets with the shutters still closed.
  for(const [x,z,turn] of [[-6.5,17,.25],[7.5,17.6,-.3]]){
    const g=new T.Group();g.position.set(x,0,z);g.rotation.y=turn;root.add(g)
    put(0xcdbb9c,cube,0,.9,0,5.6,1.9,4,g);put(oak,cube,0,2.7,0,5.6,1.9,4,g)
    for(const d of [-1,1]){put(0x4a2c20,cube,d*1.75,4.3,0,4,.14,5.2,g).rotation.z=-d*.5;put(snow,cube,d*1.78,4.5,0,4.1,.3,5.3,g).rotation.z=-d*.5}
    put(oak,cube,0,3.9,0,2.6,1.4,3.96,g)
    for(const y of [1.05,2.75])for(const w of [-1.5,1.5]){put(y<2?0x4d5870:new T.MeshBasicMaterial({color:0xffcf86}),cube,w,y,-2.02,.72,.9,.04,g);for(const d of [-1,1])put(0x315d4a,cube,w+d*.58,y,-2.04,.36,.94,.05,g)}
    put(0x5a3524,cube,0,.75,-2.03,.95,1.7,.06,g);put(snow,cube,0,1.85,-2.35,2.2,.12,.8,g)
    batchStatic(g)
  }
  const wood=firs(root,trees,0xffffff)
  // The church and the highest roofs come out of the fog below.
  const town=new T.Group();town.position.set(-118,-60,-215);root.add(town)
  const stone=paint(0xd8c6a8),slate=paint(0x50617e)
  put(stone,cube,0,8,0,8,52,8,town);put(slate,new T.ConeGeometry(1,1,4),0,44,0,7.4,21,7.4,town).rotation.y=PI/4
  put(0xc79a4a,rod,0,56.5,0,.22,5,.22,town);put(0x3a2a22,cube,4.1,27,0,.2,6,2.6,town);put(0x3a2a22,cube,0,27,4.1,2.6,6,.2,town)
  for(const [x,y,z,s] of [[26,2,14,1],[46,-3,-8,1.1],[-24,1,20,.95],[-46,-4,2,1.1],[12,-2,42,1]]){
    put(0x8a5a3a,cube,x,y,z,13*s,22,11*s,town)
    for(const d of [-1,1]){const o=put(snow,cube,x,y+14.2,z+d*3.4*s,15*s,1.2,8.8*s,town);o.rotation.x=d*.62}
    put(0x6d4a3a,cube,x+3,y+18,z,1.6,7,1.6,town)
  }
  batchStatic(town)
  return {root,flame,lampGlow,wood}
}

function mug(parent,color){
  const g=new T.Group(),m=new T.MeshStandardMaterial({color,roughness:.5});parent.add(g)
  const cup=new T.Mesh(new T.CylinderGeometry(.043,.037,.09,20),m),drink=new T.Mesh(new T.CylinderGeometry(.038,.038,.004,20),new T.MeshStandardMaterial({color:0x4a2413,roughness:.3})),ear=new T.Mesh(new T.TorusGeometry(.025,.007,8,18),m)
  drink.position.y=.044;ear.position.x=.05;g.add(cup,drink,ear)
  const steam=Array.from({length:5},(_,i)=>{const s=lantern(g,0,.1,0,.1,0xfff1e0);s.material.blending=T.NormalBlending;s.userData.p=i/5;return s})
  return (t,seen)=>{g.visible=seen;steam.forEach(s=>{const a=(s.userData.p+t*.28)%1;s.position.set(.02*sin(t+s.userData.p*9)*a,.06+a*.26,0);s.scale.setScalar(.05+a*.17);s.material.opacity=.22*sin(PI*a)});return g}
}

export function daybreak(){
  const land=highCountry({coaches:6,look:before}),{world,u,sun,fill}=land
  const place=terrace(world),{root}=place
  // Facing the valley.
  const ceci=person(root,-.42,.05,'player',{bag:false}),mateo=person(root,.4,.05,'man')
  ceci.group.rotation.y=mateo.group.rotation.y=PI
  ceci.head.getObjectByName('beret').visible=false
  const cap=person(new T.Group(),0,0,'guide').head.getObjectByName('cap')
  cap.rotation.set(.05,0,.07);cap.position.y=-.012;ceci.head.add(cap)
  const locks=hairMotion(ceci.head),wool=scarfCloth(ceci),mist=breathe(ceci)
  const hers=[-1,1].map(d=>sleeve(ceci,d,0x802732,true)),his=[-1,1].map(d=>sleeve(mateo,d,0x43464e,true,mateo.body,0x3f5a48))
  // The green hat with the pompom.
  const knit=c=>new T.MeshStandardMaterial({color:c,roughness:1}),hat=new T.Group();mateo.head.add(hat)
  const dome=new T.Mesh(new T.SphereGeometry(.128,28,18,0,PI*2,0,PI*.52),knit(0x2f5d45));dome.scale.set(1,1.12,1.06);dome.position.y=.125;hat.add(dome)
  for(const [y,r,c] of [[.128,.13,0x35694e],[.15,.128,0x35694e],[.176,.121,0xb8433a],[.19,.117,0xead9b4],[.204,.111,0xb8433a]]){const b=new T.Mesh(new T.TorusGeometry(r,.0135,8,40),knit(c));b.rotation.x=PI/2;b.position.y=y;hat.add(b)}
  for(let i=0;i<26;i++){const a=i*2.4,h=1-2*(i+.5)/26,q=Math.sqrt(1-h*h),b=new T.Mesh(new T.SphereGeometry(.02,8,6),knit(i%2?0x6f9a5a:0xead9b4));b.position.set(.031*q*cos(a),.283+.031*h,.031*q*sin(a));hat.add(b)}
  const cups=[mug(root,0xb8433a),mug(root,0xe8dcc2)]
  for(const g of [ceci.group,mateo.group])g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})
  land.train.traverse(o=>{if(o.isMesh)o.castShadow=false})
  // The last coach carries a green lamp now. Green means go on.
  const c=document.createElement('canvas');c.width=c.height=64
  const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#16ff70ff');r.addColorStop(.22,'#12e868d0');r.addColorStop(1,'#0cc85800');g.fillStyle=r;g.fillRect(0,0,64,64)
  const green=new T.CanvasTexture(c);green.colorSpace=T.SRGBColorSpace
  const tail=new T.Sprite(new T.SpriteMaterial({map:green,transparent:true,depthWrite:false}));tail.scale.setScalar(13);tail.position.set(-land.train.userData.length-2,3.2,0);land.train.add(tail)
  const spark=new T.Mesh(new T.SphereGeometry(1.15,12,8),new T.MeshBasicMaterial({color:0x10f060}));spark.position.copy(tail.position);land.train.add(spark)
  // The ridge behind the village: its shadow slides down over her as the sun climbs.
  const ridge=new T.Mesh(new T.BoxGeometry(1,40,60),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));ridge.castShadow=true;root.add(ridge)
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;sun.shadow.radius=2
  Object.assign(sun.shadow.camera,{left:-13,right:13,top:9,bottom:-9,near:1,far:70})
  const cam=new T.PerspectiveCamera(40,1,.05,14000),low=new T.Color(),aim=new T.Vector3(),from=new T.Vector3()
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  land.bridge.visible=true
  let time=0
  function settle(actor){
    actor.group.position.y=.39*(cos(1.36)-1);actor.group.position.z=-.07
    for(let j=0;j<2;j++){actor.legs[j].rotation.x=-1.36;actor.knees[j].rotation.x=1.36}
  }
  const draw=(renderer,aspect,film,dt,quality)=>{
    time+=dt
    const {shot,t}=film,portrait=aspect<1,calm=reduced
    // One clock for the whole morning: prints, the empty minutes, the two cups, and after.
    const day=shot==='prints'?.05*smooth(t,0,9):shot==='open'?.05+.6*smooth(t,1,morningLength):shot==='face'?mix(.65,.8,smooth(t,0,6)):shot==='cups'?mix(.8,.86,smooth(t,0,20)):shot==='side'?mix(.86,.9,smooth(t,0,20)):mix(.9,1,smooth(t,0,40))
    land.paint(before,after,day)
    // Peaks first. The line of light comes down the walls faster than the sky changes.
    u.line.value=shot==='prints'?mix(1000,860,smooth(t,0,9)):shot==='open'?mix(860,-520,smooth(t,0,26)):-700
    const reach=shot==='prints'?0:shot==='open'?smooth(t,23,30)*.5:shot==='face'?.5+.5*smooth(t,.4,5.5):1
    sun.color.set(0xff9c62).lerp(low.set(0xffd3a0),day);sun.intensity=mix(.2,4.2,smooth(reach,0,.6))
    fill.color.set(0x7f9ce0).lerp(low.set(0xbcd0ff),day);fill.groundColor.set(0x4a5c98).lerp(low.set(0xd8b8a0),day*.6);fill.intensity=mix(1.15,1.5,day)
    aim.set(-.8,.24,-.42).normalize()
    sun.target.position.copy(root.position);sun.position.copy(root.position).addScaledVector(aim,34)
    ridge.position.copy(aim).multiplyScalar(26);ridge.rotation.y=Math.atan2(-aim.z,aim.x)
    ridge.position.y+=mix(2.6,-1.4,smooth(reach,.45,1))-20
    ridge.visible=reach<1
    place.flame.material.color.set(0xffc56e).multiplyScalar(mix(1,.35,day));place.lampGlow.material.opacity=1-.85*day
    place.wood.material.color.set(0x8ea4dc).lerp(low.set(0xffe9cc).multiplyScalar(1.7),max(day*.8,reach*.9))
    const passing=shot==='open'
    land.train.visible=passing&&t>trainTime[0]-1&&t<trainTime[1]+1
    u.bridgeOn.value=1;u.train.value.w=land.train.visible?.12:0
    const k=(t-trainTime[0])/(trainTime[1]-trainTime[0])
    if(passing)land.place(mix(-250,390,k),1);else land.place(9000,1)
    u.scroll.value.set(calm?0:-time*1.6,calm?0:time*.5)

    ceci.animate(time,false);settle(ceci);ceci.body.rotation.x=.05
    const him=shot==='cups'?smooth(t,0,3.2):shot==='stay'||shot==='side'?1:0,down=shot==='cups'?smooth(t,2.5,4):him
    mateo.group.visible=him>0||shot==='cups'
    mateo.animate(time,shot==='cups'&&him<1)
    if(down>0){const legs=[-1.36*down,1.36*down];mateo.group.position.y=.39*(cos(1.36*down)-1);for(let j=0;j<2;j++){mateo.legs[j].rotation.x=mix(mateo.legs[j].rotation.x,legs[0],down);mateo.knees[j].rotation.x=mix(mateo.knees[j].rotation.x,legs[1],down)}}
    mateo.group.position.x=mix(3.4,.4,him);mateo.group.position.z=mix(-.95,mix(-.5,-.07,down),smooth(him,.2,1))
    mateo.group.rotation.y=mix(-PI/2,-PI,smooth(him,.72,1))
    mateo.head.rotation.y=down>.9?.3*(shot==='cups'?1:shot==='side'?1-smooth(t,5,7.5):0):0
    // One cup each. The red one is hers.
    const given=shot==='side'?smooth(t,.4,1.9):shot==='stay'?1:0
    ceci.head.rotation.y=shot==='cups'?-.45*smooth(t,1.6,2.8):shot==='side'?-.45*(1-smooth(t,1.6,3.4)):shot==='prints'?.32:.05*sin(time*.4)
    ceci.head.rotation.x=shot==='prints'?.2:-.05+.02*sin(time*.6)
    hers[0](-.12,mix(.03,.14,given),.33,-.3,given>0);hers[1](mix(.12,.09,given),mix(.03,.12,given),.34,.3,given>0)
    his[0](-.16,.15,.32,0,true);his[1](.17,.15,.32,0,true)
    root.updateMatrixWorld(true)
    const at=(actor,x,y,z)=>root.worldToLocal(actor.body.localToWorld(aim.set(x,y,z)))
    const a=at(mateo,.17,.2,.335).clone(),b=at(ceci,-.03,.18,.36).clone(),c=at(mateo,-.05,.18,.35)
    cups[0](time,mateo.group.visible).position.lerpVectors(a,b,given).add(from.set(0,.05*sin(PI*given),0))
    cups[1](time,mateo.group.visible).position.copy(given>0?c.lerp(at(mateo,-.16,.2,.335),1-given):at(mateo,-.16,.2,.335))
    locks(dt,{breeze:.6,wind:[.9,0,-.5],gust:calm?.2:.7+.3*sin(time*.9)})
    wool(dt,{breeze:calm?.4:1.1+.5*sin(time*.8),time})
    mist(time,shot==="face"?.36:.8)

    cam.fov=40
    if(shot==='prints'){
      const d=calm?.5:smooth(t,0,12)
      cam.fov=portrait?52:36
      from.set(mix(4.1,3.5,d),mix(1.5,1.62,d),mix(7.9,7.2,d));aim.set(mix(1,.75,d),mix(.3,.5,d),1.2)
    }else if(shot==='open'){
      // She is small, the horizon is low and there is a great deal of sky.
      const d=calm?.5:t/morningLength
      cam.fov=portrait?60:40
      from.set(mix(1.7,1.25,d),mix(3.05,3.25,d),mix(12.9,11.9,d));aim.set(mix(.3,.1,d),mix(3.6,3.9,d),-20)
    }else if(shot==='face'){
      const d=calm?1:smooth(t,0,9)
      cam.fov=portrait?38:27
      from.set(mix(-1.55,-1.4,d),mix(1.1,1.06,d),mix(-2.5,-2.3,d));aim.set(-.4+(portrait?0:.24),.93,.1)
    }else if(shot==='cups'){
      const d=calm?.6:1-exp(-t/7)
      cam.fov=portrait?54:36
      from.set(mix(.5,.34,d),mix(1.86,1.9,d),mix(3.9,3.6,d));aim.set(portrait?.05:.1,mix(1.2,1.26,d),-1.5)
    }else if(shot==='side'){
      const d=calm?.6:1-exp(-t/9)
      cam.fov=portrait?56:38
      from.set(mix(-2.15,-2.3,d),mix(1.4,1.46,d),mix(.95,1.15,d));aim.set(portrait?-.2:.2,.98,portrait?-.4:-.75)
    }else{
      const d=calm?.4:1-exp(-t/22)
      cam.fov=portrait?58:42
      from.set(mix(.6,1.6,d),mix(1.95,3.5,d),mix(5.4,14.2,d));aim.set(mix(.1,.2,d),mix(1.9,4.3,d),-14)
    }
    cam.position.copy(from).add(root.position);cam.lookAt(aim.add(root.position))
    // Slide the picture up so the words sit under the bench instead of over it.
    const lift={prints:.1,cups:.17,side:.2}[shot]||0
    cam.aspect=aspect;cam.setViewOffset(1000*aspect,1000,0,1000*lift,1000*aspect,1000)
    land.screen.veil.value=shot==='prints'&&!calm?.9*(1-smooth(t,0,2.6)):0
    land.screen.strength.value=.36
    const shadows=renderer.shadowMap.enabled,kind=renderer.shadowMap.type
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
    renderer.toneMappingExposure=1.05
    land.render(renderer,cam,time,quality)
    renderer.shadowMap.enabled=shadows;renderer.shadowMap.type=kind
    renderer.toneMappingExposure=1.19
  }
  draw.release=land.release
  return draw
}
