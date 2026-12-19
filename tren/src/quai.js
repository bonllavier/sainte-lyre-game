import * as T from 'three'
import {batchStatic,firs,texture} from './railwayArt.js'
import {parkedTrain,coachLight} from './railVehicle.js'
import {fabric,halo} from './materials.js'

const {cos,sin,PI,exp}=Math
const {smoothstep:smooth}=T.MathUtils

// The long axis of the station is X. The bench looks across the platform
// towards +Z. Keep the track and its clearance in the same coordinate system.
const centre=x=>3.85+.012*Math.max(0,x-9)**2
const halfGauge=.73,railTop=-.0635
const lamps=[-27,-20,-13,-6,1.72,8.4,15]
const lampZ=x=>x===1.72?-.87:-1.72

// Amber glass. The panes darken at their edges, and the silhouettes of
// pine branches and candles break up the light behind the wooden frames.
function glazing(seed){
  const c=document.createElement('canvas')
  c.width=256;c.height=320
  const g=c.getContext('2d')
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const a=60+rand()*132,b=180+rand()*62
  const gradient=g.createRadialGradient(a,b,15,a,b,233)
  for(const [t,col] of [[0,'#fff7c2'],[.34,'#ffbd61'],[.74,'#d67027'],[1,'#622914']])
    gradient.addColorStop(t,col)
  g.fillStyle=gradient;g.fillRect(0,0,256,320)
  g.fillStyle='#57231477'
  for(let i=0;i<90;i++){
    const x=rand()*256,y=320-rand()*77
    g.beginPath();g.moveTo(x,320);g.lineTo(x+18,y);g.lineTo(x+6,319);g.fill()
  }
  for(const x of [39,131,202]){
    const y=236+rand()*57
    g.fillStyle='#fff3bb';g.fillRect(x,y,10,320-y)
    g.beginPath();g.ellipse(x+5,y-8,4,10,.26,0,2*PI);g.fill()
    const flare=g.createRadialGradient(x,y,3,x,y,38)
    flare.addColorStop(0,'#fffde2');flare.addColorStop(1,'#ffb74d00')
    g.fillStyle=flare;g.fillRect(x-38,y-38,76,76)
  }
  for(let i=0;i<180;i++){
    const x=rand()*256,y=rand()*128
    g.fillStyle=i%4?'#55201055':'#fff2aacc'
    g.beginPath();g.arc(x,y*.72*(.65+.35*cos(x/27)),1+rand()*6,0,2*PI);g.fill()
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  return new T.MeshBasicMaterial({map})
}

// Warm light and contact shadows baked into the snow, including the pools
// under the windows. No shadow maps or per-lamp lights on the walking path.
function snowField(root){
  const geo=new T.PlaneGeometry(80,48,256,120)
  geo.rotateX(-PI/2)
  const p=geo.attributes.position,colors=[]
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i)+6,track=Math.abs(z-centre(x))
    const path=smooth(Math.abs(z),.95,2)
    const mound=.46*sin(1.3*x+.8*z)+.33*sin(2.1*z-.7*x)+.16*cos(x*4+z*3)
    const bank=smooth(track,1.3,3.7)*smooth(z,4,8)
    const ledge=smooth(z,1.7,1.85)*(1-smooth(track,1.32,2.27))
    const side=smooth(-z,1.8,3.7)
    const height=bank*(.6+.6*mound)+side*(.23+.18*mound)
    p.setXYZ(i,x,-.014+height+.013*mound*path-.31*ledge,z)
    let light=0
    for(const lx of lamps){
      const d=(x-lx)**2+(z-lampZ(lx)-.66)**2
      if(d<48)light+=exp(-d/5.5)+.42*exp(-d/1.3)
    }
    const windows=exp(-((z+3.32)**2)/3.3)*(.7+.26*cos(2.5*x))
    const warm=light*.86+windows*.92+coachLight(x,z)
    const shade=(1-.87*exp(-x*x*.96-7*(z-.06)**2))*(1-.69*ledge)*(.92+.09*mound)
    colors.push((.042+warm*.88)*shade,(.096+warm*.244)*shade,(.214+warm*.004)*shade)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const map=texture('rail/paving')
  const mat=new T.MeshBasicMaterial({vertexColors:true,map})
  mat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      vec3 grain=texture2D(map,vMapUv*vec2(16.,9.6)).rgb;
      diffuseColor.rgb*=.77+min(1.25,grain.r*2.4);
    `)
  }
  root.add(new T.Mesh(geo,mat))
}

export function stationQuay(root,sign){
  const town=new T.Group()
  root.add(town)
  const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,12)
  const ball=new T.SphereGeometry(1,8,6),cone=new T.CylinderGeometry(.28,1,1,8)
  const oak=new T.MeshLambertMaterial({map:fabric('walnut')})
  const black=0x172035,brass=0xbc8044,cream=0xa7bcda,edge=0x49261f
  const light=new T.MeshBasicMaterial({color:0xffe5ac})
  const fire=new T.MeshBasicMaterial({color:0xffb357})
  const panes=[7,12,17].map(glazing)
  const litSnow=new T.MeshBasicMaterial({color:0x6f88aa})
  const materials=new Map()
  function put(g,geo,m,x,y,z,w,h,d){
    if(!m.isMaterial){
      if(!materials.has(m))materials.set(m,new T.MeshLambertMaterial({color:m}))
      m=materials.get(m)
    }
    const o=new T.Mesh(geo,m)
    o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o)
    return o
  }
  const box=(...a)=>put(town,cube,...a)
  const post=(m,x,y,z,r,h)=>put(town,round,m,x,y,z,r,h,r)
  const bead=(m,x,y,z,r)=>put(town,ball,m,x,y,z,r,r,r)
  const glow=new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,transparent:true,depthWrite:false,color:0xffce8d})
  function bloom(x,y,z,size){
    const lamp=new T.Sprite(glow)
    lamp.position.set(x,y,z);lamp.scale.setScalar(size);town.add(lamp)
  }
  function scroll(points,r,m){
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    return put(town,new T.TubeGeometry(curve,20,r,7),m,0,0,0,1,1,1)
  }
  snowField(root)
  // Centre the distant mountain belt on the eye so it never slides with
  // the foreground. Ease the upper edge and seam into the night.
  const skyMat=new T.MeshBasicMaterial({map:texture('rail/aldeas'),side:T.BackSide,fog:false,color:0x91a4c9})
  skyMat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 uvSky=vec2(vMapUv.x,clamp((vMapUv.y-.5)*2.55+.47,0.,1.));
      vec3 valley=texture2D(map,uvSky).rgb*diffuseColor.rgb;
      float keep=1.-smoothstep(.80,1.,uvSky.y);
      keep*=smoothstep(0.,.025,min(uvSky.x,1.-uvSky.x));
      diffuseColor.rgb=mix(vec3(.005,.013,.039),valley,keep);
    `)
  }
  const sky=new T.Mesh(new T.CylinderGeometry(62,62,152,96,1,true),skyMat)
  sky.rotation.y=-1.18
  root.add(sky)

  // Sleepers, rail heads and the ballast use the very same bend.
  for(let j=-66;j<66;j++){
    const x=j*.62,z=centre(x),yaw=-Math.atan(.024*Math.max(0,x-9))
    const dist=.62/cos(yaw)
    box(0x2b2e3a,x,-.31,z,dist+.05,.095,2.72).rotation.y=yaw
    box(0x513731,x,-.235,z,.21,.095,2.28).rotation.y=yaw
    for(const side of [-1,1]){
      const a=x+side*halfGauge*sin(yaw),b=z+side*halfGauge*cos(yaw)
      box(black,a,-.146,b,dist+.04,.14,.081).rotation.y=yaw
      box(litSnow,a,railTop-.0095,b,dist+.04,.019,.093).rotation.y=yaw
    }
  }
  for(let j=-19;j<10;j++){
    box(0x535c69,j*2,-.19,1.87,1.994,.354,.31)
    box(cream,j*2,-.014,1.87,1.99,.04,.315)
    box(0xc19454,j*2,-.009,1.58,1.984,.031,.057)
  }
  parkedTrain(root,{
    engine:texture('cover/engine'),coach:texture('cover/coach'),front:texture('cover/front')
  },centre(0),railTop,halfGauge)
  // The grove lies beyond the opposite bank or behind the station.
  const trees=[]
  for(let j=0;j<116;j++){
    const x=-38+(j%58)*1.34+.41*sin(13*j),h=4.25+1.83*cos(11*j)+(j>57?2:0)
    const z=centre(x)+11+.44*h+(j>57?3.4:0)+.6*sin(j)
    trees.push([x,-.38,z,h,.91+.28*sin(j*4)])
  }
  for(let j=0;j<64;j++){
    const x=-38+j*1.23,h=5.8+2.42*sin(j*4.2)
    trees.push([x,-.21,-10.4-1.1*cos(4*j),h,-.91+.21*sin(j)])
  }
  for(const x of [-24.6,-15.9,-8.4,4.4,6.1,13,18,22,28,33]){
    trees.push([x,0,(x<7?-3.73:-3.06)+.19*sin(x),4.3+.98*cos(x),-1])
  }
  for(const x of [-27,-23,-14,-5.4,1.71,8.2,14.8,19.5,22,26,30]){
    const z=centre(x)+3.7
    trees.push([x,-.04,z,4.42+cos(x),.85])
  }
  for(let k=0;k<19;k++){
    const x=19+k*1.1
    trees.push([x,-.4,centre(x)-4.32-.89*cos(k),3.6+.98*cos(k*1.6),-1.3])
  }
  firs(root,trees,0xbbc8e0)
  // Pickets mark the far bank. Keep the roadbed independent of the drifts.
  for(let i=-15;i<=9;i++){
    const x=i*2,z=centre(x)+2.72
    box(edge,x,.306,z,.121,1.09,.121)
    box(cream,x,.884,z,.163,.087,.163)
    const dz=centre(x+2)-centre(x)
    for(const [m,y] of [[oak,.49],[oak,.754],[cream,.828]]){
      box(m,x+1,y,z+dz/2,Math.hypot(2,dz),m===cream?.043:.105,.091).rotation.y=-Math.atan(dz*.5)
    }
  }

  // Old station lamps, with a cap of snow and curled hanging brackets.
  for(const x of lamps){
    const z=lampZ(x)
    post(black,x,1.55,z,.046,3.1)
    post(black,x,.29,z,.11,.58)
    for(const [y,r] of [[.07,.145],[.49,.126],[.6,.097],[.69,.078],[2.48,.071],[3.02,.077]])post(brass,x,y,z,r,.048)
    bead(brass,x,3.13,z,.072)
    const a=x-.35,b=z+.46
    scroll([[x,2.61,z],[x-.15,2.86,z+.191],[a,3.03,b],[a-.031,2.88,b+.04],[a,2.81,b]],.027,black)
    post(black,a,2.77,b,.043,.22)
    put(town,cone,black,a,2.63,b,.234,.18,.234)
    put(town,cone,cream,a,2.67,b,.214,.16,.214)
    post(light,a,2.35,b,.136,.391)
    post(brass,a,2.144,b,.168,.041)
    bead(black,a,2.077,b,.074)
    for(let k=0;k<6;k++)post(black,a+.135*cos(k*PI/3),2.35,b+.135*sin(k*PI/3),.012,.384)
    bloom(a,2.35,b,3.25)
  }

  // Timber walls, recessed panes and strings of winter lights.
  const triangle=new T.Shape()
  triangle.moveTo(-.5,0);triangle.lineTo(.5,0);triangle.lineTo(0,1);triangle.closePath()
  const gable=new T.ExtrudeGeometry(triangle,{depth:1,bevelEnabled:false})
  function lodge(x,z,w,h,yaw,near=false){
    const house=new T.Group()
    house.position.set(x,0,z);house.rotation.y=yaw;town.add(house)
    const block=(...a)=>put(house,cube,...a)
    block(oak,0,h/2,-1.92,w,h,3.84)
    put(house,gable,oak,0,h-.035,-3.84,w,.432*(w/2+.51),3.84)
    for(const y of [h-.38,h-.29,h-.2])block(edge,0,y,-1.879,w+.28,.055,4.15)
    const wall=near?oak:edge
    for(let i=0;i<h;i+=.26)block(wall,0,i,.027,w+.13,.033,.071)
    for(const side of [-1,1]){
      const half=w/2+.51
      const angle=-side*.45
      for(const [dy,m] of [[0,edge],[.147,cream]])
        block(m,side*half/2,h+half*.19+dy,-1.86,half/cos(angle)+.06,.18,5.28).rotation.z=angle
      block(edge,side*(w/2-.09),h/2,.06,.19,h,.18)
    }
    const top=h+w*.11
    block(0x553b35,w*.269,top,-2,.43,1.11,.4)
    block(cream,w*.269,top+.57,-2,.56,.12,.57)
    for(const y of [.22,h-.15])block(edge,0,y,.098,w+.17,.145,.208)
    const n=Math.floor(w/1.55)
    for(let j=0;j<n;j++){
      const a=w*((j+.5)/n-.5),b=1.61
      block(edge,a,b,.07,1.26,1.66,.23)
      block(panes[(j+Math.abs(Math.round(x)))%3],a,b,.195,1.016,1.308,.03)
      for(const dx of [-.48,-.16,.16,.48])block(oak,a+dx,b,.229,.051,1.38,.059)
      for(const dy of [-.64,-.22,.22,.64])block(oak,a,b+dy,.235,1.04,.05,.069)
      block(edge,a,.871,.185,1.37,.09,.47)
      block(cream,a,.937,.29,1.35,.081,.34)
      if(!near)bloom(x+a*cos(yaw)+.31*sin(yaw),b,z-a*sin(yaw)+.31*cos(yaw),2.1)
      if(near){
        bloom(x+a,1.62,z+.29,2.65)
        block(0x142f28,a,2.43,.27,1.34,.152,.14)
        for(let k=-3;k<=3;k++)put(house,ball,k%2?fire:0x94271b,a+k*.18,2.4+.05*cos(k*6),.355,.041,.05,.04)
      }
    }
    for(const side of [-1,1]){
      const end=side*w*.5
      for(const z of [-.95,-2.88]){
        block(edge,end,1.66,z,.11,1.39,1.12)
        block(panes[1],end+side*.067,1.66,z,.035,1.14,.92)
        for(const dz of [-.43,0,.43])block(oak,end+side*.1,1.66,z+dz,.062,1.24,.052)
        for(const y of [1.1,1.77,2.22])block(oak,end+side*.1,y,z,.061,.064,1.01)
        block(cream,end+side*.14,1.04,z,.25,.075,1.12)
      }
    }
    if(near){
      for(let i=0;i<32;i++){
        const u=i/31
        const y=h-.24-.34*Math.abs(sin(PI*2*u))
        put(house,ball,0x102d23,(u-.5)*w,y,.18,.158,.113,.132)
        put(house,ball,i%3?light:fire,(u-.5)*w,y-.064,.309,.036,.04,.04)
      }
    }
    return house
  }
  for(const x of [-29,-20,-12,0])lodge(x,-4.24,7.07,3.14,0,true)
  lodge(-5.52,-5.45,3.8,3,0)
  lodge(9.5,-4.2,5.3,3.2,.29)
  for(let i=0;i<8;i++){
    const x=-28+i*6.5
    lodge(x,centre(x)+6.35+.75*sin(i*1.9),5.3,3.31+.7*cos(i),PI+.29*sin(i))
  }
  // Bell tower at the foot of the mountains, well to the left of the bend.
  const tx=25,tz=-4.8
  box(0xc4ad8c,tx,4,tz,2.54,8,2.54)
  bloom(tx-1.45,6.9,tz,4.5)
  for(const y of [5.41,7.94])box(edge,tx,y,tz,2.81,.2,2.81)
  for(const d of [-.43,.43])box(fire,tx-1.28,6.9,tz+d,.08,1.24,.44)
  put(town,new T.ConeGeometry(2.08,5,4),0x52688c,tx,10.5,tz,1,1,1).rotation.y=PI/4
  post(brass,tx,13,tz,.042,1.12)
  box(brass,tx,13.34,tz,.06,.083,.62)
  sign(town,['SAINTE-LYRE'],0,2.75,-3.81,2.68,.48)

  // Bench slats run parallel to the tracks. The brass plate faces the path.
  for(let n=0;n<5;n++)box(oak,0,.444,.23-.115*n,2.23,.066,.109)
  for(let n=0;n<3;n++)box(oak,0,.591+n*.145,-.274-.017*n,2.24,.137,.075).rotation.x=-.116
  for(const side of [-1,1]){
    const x=.946*side
    for(const dir of [-1,1]){
      box(black,x,.222,dir*.204,.062,.444,.066).rotation.x=-dir*.23
      box(black,x,.031,dir*.25,.145,.063,.139)
    }
    box(black,x,.405,0,.101,.066,.61)
    box(black,x,.668,-.275,.064,.584,.074).rotation.x=-.116
    scroll([[x,.433,.17],[x,.578,.268],[x,.696,.199],[x,.715,-.144],[x,.64,-.216],[x,.528,-.131],[x,.59,-.065]],.029,black)
    box(oak,x,.737,.014,.090,.053,.371)
    for(let n=0;n<3;n++)bead(brass,x,.591+n*.145,-.321-.017*n,.017)
  }
  box(cream,0,.961,-.308,2.26,.043,.097)
  box(brass,0,.718,-.351,1.34,.282,.043)
  const plate=new T.Group()
  plate.rotation.y=PI;plate.position.set(0,.718,-.376);town.add(plate)
  sign(plate,['Que personne ne reste sur le quai.','Que nadie se quede en el andén.'],0,0,0,1.298,.253)
  for(const side of [-1,1])for(const y of [.612,.822])bead(brass,.624*side,y,-.378,.016)
  // Feathered occlusion under the feet anchors the ironwork to the snow.
  const shadow=new T.MeshBasicMaterial({map:halo,color:0x080c22,transparent:true,opacity:.96,depthWrite:false})
  const patch=new T.PlaneGeometry()
  for(const [x,z,r] of [...lamps.map(x=>[x,lampZ(x),1.41]),[-.946,.25,.83],[.946,.25,.83],[-.946,-.25,.83],[.946,-.25,.83]])
    put(town,patch,shadow,x,.002,z,r,r*.69,1).rotation.x=-PI/2
  batchStatic(town)
  return sky
}
