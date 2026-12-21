import * as T from 'three'
import {person} from './people.js'
import {ribbon} from './scarf.js'
import {hairMotion} from './hair.js'
import {kit,firs,texture,skyPanel} from './railwayArt.js'
import {arcade} from './stationHall.js'
import {vehicle,cabLength,carLength} from './railVehicle.js'
import {halo} from './materials.js'

const iron=0x1d2431,brass=0xba8050,snow=0xbfd4ef,red=0xbe1923,ivory=0xfff4de
const half=Math.PI/2,smooth=T.MathUtils.smoothstep
const mesh=(root,geo,mat,x,y,z)=>{
  const m=new T.Mesh(geo,mat)
  m.position.set(x,y,z)
  root.add(m)
  return m
}

// Break up the reflections with the cobbles. Three moving lights, no reflection pass.
function pavement(world){
  const lights={value:new T.Vector3()}
  const mat=new T.MeshBasicMaterial({map:texture('rail/paving')})
  mat.onBeforeCompile=s=>{
    s.uniforms.crossingLights=lights
    s.vertexShader='varying vec3 street;\n'+s.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      street=(modelMatrix*vec4(transformed,1.)).xyz;`)
    s.fragmentShader='varying vec3 street; uniform vec3 crossingLights;\n'+s.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 p=street.xz;
      vec3 stone=diffuseColor.rgb;
      float ice=clamp(stone.b*8.,0.,1.);
      vec2 ray=(p-cameraPosition.xz)/max(cameraPosition.y,.4);
      vec2 r=p+ray*3.15+(ice-.45)*vec2(.94,2.8);
      float verge=smoothstep(2.45,3.45,abs(p.x)+ice*.76);
      vec3 c=stone*vec3(.72,.94,1.38)+vec3(.067,.122,.205)*verge*(.36+ice);
      vec2 d=vec2(abs(p.x)-2.78,mod(p.y+3.5,7.)-3.5);
      float pool=exp(-dot(d,d)*.44);
      vec2 l=vec2(abs(r.x)-2.78,mod(r.y+3.5,7.)-3.5);
      float glint=exp(-l.x*l.x*2.8-l.y*l.y*.48);
      c+=vec3(1.,.51,.16)*(.18*pool+.34*glint)*(.2+ice)*smoothstep(2.,4.,abs(p.y));
      vec2 signal=vec2(abs(r.x)-2.,abs(r.y)-3.14);
      float flash=exp(-signal.x*signal.x*2.9-signal.y*signal.y*.33);
      c+=vec3(.87,.024,.008)*flash*crossingLights.x*(.28+ice);
      float shop=exp(-abs(p.y+14.)*.27)*(.68+.32*cos(p.x*1.57));
      float train=exp(-abs(p.y)*.46)*(.71+.29*cos((p.x-crossingLights.y)*4.93));
      c+=vec3(1.,.42,.12)*(.61*shop+train*crossingLights.z)*(.3+ice);
      diffuseColor.rgb=c;
    `)
  }
  const geo=new T.PlaneGeometry(72,60)
  const uv=geo.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*12,uv.getY(i)*10)
  mesh(world,geo,mat,0,-.012,0).rotation.x=-half
  return lights
}

function plaque(world,x,y,z,w,h,clock=false){
  const c=document.createElement('canvas')
  c.width=clock?384:1024;c.height=clock?384:192
  const a=c.getContext('2d')
  if(clock){
    a.fillStyle='#ffebc6';a.fillRect(0,0,384,384)
    a.translate(192,192)
    a.fillStyle='#201d2b'
    for(let i=0;i<60;i++){
      a.fillRect(i%5?-2:-6,-180,i%5?4:12,i%5?14:38)
      a.rotate(Math.PI/30)
    }
    for(const [angle,width,length] of [[8.58/12,14,96],[35/60,10,154]]){
      a.save();a.rotate(angle*Math.PI*2);a.fillRect(-width/2,-length,width,length+16);a.restore()
    }
    a.fillStyle='#d52a20';a.beginPath();a.arc(0,0,12,0,Math.PI*2);a.fill()
  }else{
    a.fillStyle='#0c1c31';a.fillRect(0,0,1024,192)
    a.strokeStyle='#e0ae68';a.lineWidth=7;a.strokeRect(7,7,1010,178)
    a.fillStyle='#fff1cc';a.textAlign='center';a.font='bold 116px Georgia'
    a.fillText('Z Ü R I C H   H B',512,136)
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  mesh(world,clock?new T.CircleGeometry(w/2,48):new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:false}),x,y,z)
}

function concourse(world,parts,glow){
  const {box,pipe,beam,bulb,part}=parts
  const front=-14
  const hall=arcade(true).rotateY(-half)
  const stone=new T.MeshBasicMaterial({map:texture('rail/hall'),vertexColors:true,side:T.DoubleSide,toneMapped:false})
  // A return wing and the strings of lights reflected in the reverse shot.
  const wing=mesh(world,hall,stone,10,0,15)
  wing.rotation.y=-half
  for(let j=0;j<5;j++){
    const z=6.99+j*4
    box(iron,9.48,3.17,z,.28,.44,.28)
    bulb(0xffcc77,9.32,3.17,z,.06,.34,.22)
    glow(9.18,3.17,z,2)
    for(let k=0;k<16;k++){
      const y=2.91-.83*Math.sin(Math.PI*k/16)
      const x=8.4+.4*Math.cos(k)
      glow(x,y,z+k*.25,.55,.85,k%4?0xffc269:0xff6448)
      bulb(0xffdc84,x,y,z+k*.25,.07,.082,.07)
    }
  }
  for(const x of [-20,0,20]){
    mesh(world,hall,stone,x,0,front)
    box(iron,x,3,front-4.6,20,6.3,7.75)
    box(snow,x,6.44,front-3.65,20,.19,8.28)
    box(iron,x,6.18,front+.1,20,.28,.64)
    box(brass,x,6.27,front+.44,20,.035,.03)
    for(let i=-2;i<=2;i++){
      const column=x+4*i-2
      for(const y of [1.2,3.79])box(snow,column,y,front+.32,.96,.055,.22)
      box(iron,column,3.19,front+.48,.23,.36,.34)
      bulb(0xffca76,column,3.2,front+.68,.16,.29,.08)
      glow(column,3.21,front+.84,2.15)
      for(let j=0;j<10;j++){
        const y=5.96-.33*Math.sin(j*Math.PI/10)
        box(0x11302a,column+j*.4,y,front+.4,.42,.18,.21)
        bulb(j%4?0xffd488:0xff5846,column+j*.4,y-.09,front+.53,.055,.065,.05)
      }
    }
  }
  // Clock pavilion, two little roofs and the Swiss banners either side of the entrance.
  box(iron,0,6.85,front-1.4,9,2.3,3.4)
  for(const side of [-1,1]){
    beam(snow,0,9.28,front-1.75,side*5.5,6.36,.21,5.5)
    beam(brass,0,9.04,front+1,side*5.5,6.12,.065)
    const x=side*5.2
    box(red,x,4.97,front+.69,.94,2.42,.09)
    box(ivory,x,5.15,front+.742,.66,.19,.04)
    box(ivory,x,5.15,front+.742,.19,.66,.04)
    box(brass,x,6.2,front+.69,1.27,.085,.16)
    for(const k of [9,16,22]){
      const tower=k*side
      box(0x3a3441,tower,7,front-2,3.6,1.6,4)
      for(let i=-2;i<=2;i++)bulb(0xffbe72,tower+i*.6,7,front+.03,.35,.76,.08)
      part(new T.ConeGeometry(2.94,3,4).rotateY(Math.PI/4),snow,tower,9.25,front-2,1,1,1)
      pipe(brass,tower,11,front-2,.06,1.2,.06)
    }
  }
  const gable=new T.Shape()
  gable.moveTo(-5.2,6.4);gable.lineTo(0,9.23);gable.lineTo(5.2,6.4)
  mesh(world,new T.ShapeGeometry(gable),new T.MeshPhongMaterial({color:0x594435}),0,0,front+.76)
  plaque(world,0,5.86,front+.89,4.75,.88)
  plaque(world,0,7.62,front+.83,1.76,1.76,true)
  part(new T.TorusGeometry(.91,.065,8,48),brass,0,7.62,front+.84,1,1,1)
  glow(0,7.62,front+1,4,.37)
}

function gates(world,glow){
  const signals=[],arms=[]
  const shade=new T.CylinderGeometry(.207,.207,.275,24,1,true).rotateX(half)
  const rim=new T.TorusGeometry(.181,.024,8,32)
  const lens=new T.SphereGeometry(.16,20,12)
  const metal=new T.MeshPhongMaterial({color:iron,side:T.DoubleSide})
  const face=new T.MeshBasicMaterial({toneMapped:false})
  for(const side of [1,-1]){
    const group=new T.Group()
    group.position.z=side*3.16
    if(side<0)group.rotation.y=Math.PI
    world.add(group)
    const {pipe,box,part,finish}=kit(group)
    const x=2.04
    box(iron,x,.32,0,.43,.64,.48)
    box(snow,x,.65,0,.47,.046,.52)
    pipe(iron,x,2,0,.13,3.74,.13)
    for(let i=0;i<6;i++)pipe(0xfbb345,x,.8+i*.39,0,.14,.18,.14)
    box(iron,x,2.79,0,1.08,.54,.21)
    for(const dx of [-.32,.32])box(0x364051,x+dx,2.79,-.113,.036,.54,.035)
    box(brass,x,2.79,-.124,.18,.086,.045)
    box(snow,x,3.073,0,1.14,.054,.27)
    for(const dir of [-1,1]){
      const angle=dir*.54
      box(ivory,x,3.56,dir*.04,1.59,.171,.08,angle)
      for(const end of [-1,1])box(red,x+end*.55,3.56+end*dir*.33,.13,.37,.177,.022,angle)
      const lx=x+dir*.254
      mesh(group,shade,metal,lx,2.79,.21)
      part(rim,iron,lx,2.79,.363,1,1,1)
      const light=mesh(group,lens,face.clone(),lx,2.79,.29)
      const lamp=glow(lx,2.79,.51,2.2,1,0xff2110,group)
      signals.push({light,lamp,dir})
    }
    // Independent hinge and counterweight, rotating around the same pivot.
    const hinge=new T.Group()
    hinge.position.set(x,1.04,.32);group.add(hinge);arms.push(hinge)
    const boom=kit(hinge)
    boom.box(iron,.29,0,0,.67,.22,.16)
    for(let j=0;j<10;j++){
      const at=-.205-.41*j
      boom.box(j%2?ivory:red,at,0,0,.41,.127,.093)
      if(j%2)boom.bulb(0xff3921,at,0,.051,.12,.036,.01)
    }
    boom.finish()
    part(new T.CylinderGeometry(.155,.155,.24,16).rotateX(half),brass,x,1.04,.34,1,1,1)
    box(iron,-x,.49,0,.14,.98,.14)
    box(0xeeb748,-x,.84,0,.15,.14,.15)
    finish()
  }
  return ({signal,closed})=>{
    for(const arm of arms)arm.rotation.z=-1.49*(1-closed)
    for(const {light,lamp,dir} of signals){
      const lit=signal===dir
      light.material.color.set(lit?0xff3923:0x390f15)
      lamp.visible=lit
    }
  }
}

function trackside(world,parts,glow){
  const {box,pipe,bulb,beam,part}=parts
  const fir=[]
  const cap=new T.CylinderGeometry(.09,.34,.18,8)
  const glass=new T.CylinderGeometry(.22,.155,.42,8)
  const warm=new T.MeshBasicMaterial({color:0xffdf97})
  for(const sign of [-1,1]){
    // Boarded footway across the ballast, with open grooves for the flanges.
    const rail=.735*sign
    box(0x53637b,0,-.054,rail,150,.15,.135)
    box(0xc2d3ea,0,.022,rail,150,.016,.08)
    for(const x of [-38,38]){
      box(0x141826,x,-.068,0,72,.11,3.34)
      for(let i=0;i<92;i++)box(0x453a39,x-35.5+.78*i,-.01,0,.245,.038,2.55)
    }
    for(const z of [-7,7,14]){
      const x=z===7&&sign===1?4.18:sign*2.78
      pipe(iron,x,.39,z,.28,.78,.28)
      pipe(iron,x,1.92,z,.109,2.8,.109)
      for(const y of [.78,2.98])pipe(brass,x,y,z,.19,.09,.19)
      part(glass,0xffffff,x,3.29,z,1,1,1,0,warm)
      part(cap,iron,x,3.58,z,1,1,1)
      part(cap,snow,x,3.63,z,.92,1,.92)
      for(const d of [-1,1])box(iron,x+d*.16,3.3,z+.075,.028,.46,.028)
      glow(x,3.28,z,3.8)
    }
    for(const z of [-2.56,2.56]){
      for(let i=0;i<32;i++){
        const x=sign*(2.11+i*1.11)
        box(iron,x,.54,z,.076,1.08,.076)
        for(const y of [.29,.98])box(iron,x+sign*.555,y,z,1.11,.055,.065)
        box(snow,x+sign*.555,1.023,z,1.11,.038,.074)
        for(let k=1;k<=4;k++)box(iron,x+sign*k*.22,.64,z,.027,.7,.027)
      }
    }
    for(let i=0;i<27;i++){
      const x=sign*(4.35+i*1.48),z=-6.9-3*Math.sin(7.4*i)
      const h=4.7+2.38*Math.cos(2.36*i)
      fir.push([x,0,z,h,.55*sign],[x,0,z,h,-.75*sign])
      if(sign<0||i>4)fir.push([x,0,6+i%5,h*1.3,-.59*sign])
      if(i%4===0){
        for(let k=0;k<44;k++){
          const a=k*2.4,r=h*(1-k/54)*.225
          bulb(k%4?0xffca63:0xff7247,x+Math.cos(a)*r,h*(.14+k*.017),z+Math.sin(a)*r,.055,.065,.055)
        }
      }
    }
    for(let i=0;i<5;i++){
      const x=sign*(6.4+i*17)
      box(iron,x,3.65,-2.38,.16,7.3,.15)
      box(iron,x,6.19,-.88,.092,.105,3.49)
      box(iron,x,5.86,0,.066,.83,.066)
      for(const y of [5.56,5.68,5.8])pipe(0x667496,x,y,0,.18,.047,.18)
      beam(iron,x,6.16,-2.38,x+sign*2.2,7.1,.055)
      for(const dx of [-3,3,6])box(iron,x+dx,5.82,0,.014,.8,.014)
    }
  }
  for(const [x,z,height] of [[5.3,5.2,4.5],[6.1,6.05,4.9],[5.2,12.1,5.6],[4.6,15,5]]){
    fir.push([x,0,z,height,z>10?.49:-1.02])
  }
  for(const y of [5.44,6.21])box(0x101c2b,0,y,0,160,.026,.026)
  for(let i=-5;i<=5;i++){
    if(Math.abs(i)===3)continue
    box(i%2?0x403739:0x524645,0,0,i*.254,4.1,.041,.243)
  }
  for(const x of [-1.96,1.96]){
    box(brass,x,.032,0,.065,.014,2.84)
    for(let j=0;j<24;j++)box(0xffce7a,x,.006,3.66+.286*j,.061,.016,.23)
  }
  firs(world,fir,0x95b1d7)
}

function train(world){
  const images={front:texture('cover/front'),coach:texture('cover/coach'),engine:texture('cover/engine')}
  const express=new T.Group()
  const cab=vehicle(true,images,halo,{halfGauge:.735}),coach=vehicle(false,images,null,{halfGauge:.735})
  express.rotation.y=half
  cab.position.z=-cabLength/2
  express.add(cab)
  for(let i=0;i<4;i++){
    const car=coach.clone()
    car.position.z=-cabLength-carLength*(.5+i)
    express.add(car)
  }
  world.add(express)
  return nose=>{
    express.position.set(nose,.031,0)
    express.visible=nose>-70&&nose<125
  }
}

// Where she looks: time, yaw (left +), pitch (down +), roll. Eased between keys.
const gaze=[
  [0,0,.2,0],[6.4,0,.2,0],               // walking in, head down, thinking
  [8.6,.1,-.03,0],[10.4,.04,0,.02],      // the bell: she looks up at the lights
  [12.8,0,.27,.06],[16.6,-.02,.29,.05],  // waiting, eyes on the snow
  [19.4,.93,-.04,.03],[21.2,.78,-.03,0], // a headlight on her left, the locomotive
  [24.6,.06,-.06,0],[28.4,.03,-.04,0],   // the lit windows go by
  [31.2,-.48,0,-.02],[33.4,-.32,.17,0],  // she follows the last coach
  [35.6,0,.27,.05],[37.2,0,.24,.04],     // the empty track
  [39.3,-1.12,.06,0],[40.7,-1.06,.1,0],  // a glance back, over her shoulder
  [42.5,0,.32,.06],[43.9,0,.29,.05],     // a sigh
  [46,.04,-.13,0],[47.8,0,.03,0],[60,0,.07,0] // up to the station clock, and on
]
function look(t){
  const i=Math.max(0,gaze.findLastIndex(([at])=>at<=t))
  const a=gaze[i],b=gaze[Math.min(i+1,gaze.length-1)]
  const u=b[0]>a[0]?smooth(t,a[0],b[0]):0
  return [1,2,3].map(k=>a[k]+(b[k]-a[k])*u)
}
// Her breath shows against the light: a few slow exhalations while she waits.
const exhales=[11.1,15.1,26.4,34.5,42.1,45.2]

function traveller(world){
  const girl=person(world,0,0,'player')
  girl.group.rotation.y=Math.PI
  // Let the long end lift in the slipstream without moving the collar.
  girl.scarf.children.at(-1).visible=false
  const tail=ribbon(girl.scarf)
  const shadow=mesh(world,new T.PlaneGeometry(1.58,2.26),new T.MeshBasicMaterial({
    map:halo,color:0x060a14,transparent:true,depthWrite:false,opacity:.95
  }),0,.04,0)
  shadow.rotation.x=-half
  // Her hair follows her steps and, while the train goes by, its slipstream.
  const locks=hairMotion(girl.head)
  let before=null
  return ({t,distance,pace,passing})=>{
    const z=13.31-distance
    const phase=distance*Math.PI/.68
    const [yaw,pitch,roll]=look(t)
    // A sigh lifts her shoulders and lets them fall.
    const sigh=Math.max(0,Math.sin(Math.PI*smooth(t,41.6,43.6)))
    girl.animate(phase/11,pace>0)
    const footHeight=.027*(1-smooth(Math.abs(z),1.23,1.48))
    girl.group.position.set(-.23+.023*Math.cos(phase)*pace,footHeight-.047*(Math.sin(phase)*pace)**2,z)
    girl.body.position.y=.9+.003*Math.sin(t*1.7)+.011*sigh
    girl.body.rotation.y*=pace
    // The shoulders follow a large turn of the head.
    girl.body.rotation.y+=.28*yaw*(1-pace)
    girl.body.rotation.x=.067*pace+.012*Math.sin(t*1.8)+.03*(pitch-.1)*(1-pace)-.02*sigh
    girl.head.rotation.y=.72*yaw+.04*Math.sin(t*1.3)+.2*passing
    girl.head.rotation.x=pitch
    girl.head.rotation.z=roll
    for(let i=0;i<2;i++){
      const arm=girl.arms[i]
      const knee=girl.knees[i].rotation.x*pace
      girl.legs[i].rotation.x=girl.legs[i].rotation.x*.85*pace-knee*.68
      girl.knees[i].rotation.x=knee*1.45
      arm.rotation.x=pace*arm.rotation.x-(1-pace)*(.15+.05*sigh)
      arm.rotation.z*=1+.45*passing
    }
    tail((u,w)=>{
      const air=passing*(.86+.14*Math.sin(7*t-4*u))
      return [-.135+w-.091*u-air*.47*u*u,
        .456-u*(.61-.34*air)+u*.036*Math.sin(6*t-7*u),
        -.11-.245*Math.sin(1.71*u)-u*(.066+.074*air)+u*.038*Math.cos(t*4-7*u)]
    })
    shadow.position.set(-.23,.041,z+.13)
    const dt=before==null?0:Math.min(.1,Math.max(0,t-before))
    before=t
    locks(dt,{breeze:.35+5.5*passing,wind:[1,0,.15],gust:1+.3*Math.sin(t*1.7)+.2*passing*Math.sin(7*t)})
    return {z,yaw:yaw*(.72+.28*(1-pace)),pitch}
  }
}

function flurry(world){
  const geo=new T.BufferGeometry(),coords=new Float32Array(3000*3)
  for(let i=0;i<coords.length;i++)coords[i]=Math.random()
  geo.setAttribute('position',new T.BufferAttribute(coords,3))
  const material=new T.PointsMaterial({color:0xe7efff,size:.074,transparent:true,depthWrite:false})
  const time={value:0}
  material.onBeforeCompile=s=>{
    s.uniforms.seconds=time
    s.vertexShader='uniform float seconds;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      vec3 transformed=fract(position+vec3(.023,-.1-position.x*.086,0.)*seconds)*vec3(36.,10.,32.)-vec3(18.,0.,14.);
    `).replace('#include <logdepthbuf_vertex>',`
      gl_PointSize=min(gl_PointSize*(.52+position.y*.74),14.);
      #include <logdepthbuf_vertex>
    `)
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      diffuseColor.a*=.88*(1.-smoothstep(.02,.5,distance(gl_PointCoord,vec2(.5))));
      #include <opaque_fragment>
    `)
  }
  const flakes=new T.Points(geo,material);flakes.frustumCulled=false;world.add(flakes)
  return (t,low)=>{time.value=t;geo.setDrawRange(0,low?1400:3000)}
}

export function levelCrossing(){
  const world=new T.Scene(),cam=new T.PerspectiveCamera(46,1,.045,130)
  world.background=new T.Color(0x132744)
  world.fog=new T.FogExp2(0x203753,.026)
  const parts=kit(world)
  function glow(x,y,z,size,opacity=.9,color=0xffbc74,parent=world){
    const light=new T.Sprite(new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,depthWrite:false,color,opacity}))
    light.position.set(x,y,z);light.scale.setScalar(size);parent.add(light)
    return light
  }
  world.add(new T.HemisphereLight(0xb6d6ff,0x83617b,1.36))
  const rim=new T.DirectionalLight(0xaccaff,2.06)
  rim.position.set(3,6,-7)
  const amber=new T.PointLight(0xffb045,10,6),spill=new T.PointLight(0xff3721,4,6)
  world.add(rim,amber,spill)
  const sky=skyPanel('valle',0x90acd7,world.background)
  const skyGeo=new T.PlaneGeometry(164,68)
  mesh(world,skyGeo,sky,0,2,-67)
  mesh(world,skyGeo,sky,-67,1,0).rotation.y=half
  mesh(world,skyGeo,sky,67,1,0).rotation.y=-half
  mesh(world,skyGeo,sky,0,2,67).rotation.y=Math.PI
  const reflections=pavement(world)
  concourse(world,parts,glow)
  trackside(world,parts,glow)
  parts.finish()
  const blink=gates(world,glow),pass=train(world),walk=traveller(world),snowfall=flurry(world)
  const breath=Array.from({length:8},()=>{
    const mist=new T.Sprite(new T.SpriteMaterial({map:halo,color:0xe1efff,depthWrite:false}))
    world.add(mist)
    return mist
  })
  return (renderer,aspect,{frame,reduced},low)=>{
    const {t,signal,nose,passing}=frame
    const {z,yaw,pitch}=walk(frame)
    blink(frame)
    pass(nose)
    snowfall(t,low)
    reflections.value.set(signal?1:0,nose,passing)
    const headlight=Math.exp(-((nose+1)**2)/25)
    amber.position.set(-1.58,2.42,z+.86-2.48*passing)
    amber.intensity=7+headlight*34+passing*(3+6*Math.sin(nose*.503))
    spill.position.set(1.93,2.86,3.6)
    spill.intensity=signal?(signal>0?7:4):0
    const narrow=1-smooth(aspect,.6,1.6)
    // Each breath leaves from her mouth in the direction she is facing.
    const ahead=[-Math.sin(yaw),-Math.cos(yaw)]
    const since=exhales.findLast(at=>at<=t)
    for(let i=0;i<breath.length;i++){
      const mist=breath[i],u=since===undefined?-1:(t-since-i*.12)/1.6
      mist.visible=u>0&&u<1
      if(!mist.visible)continue
      const reach=.15+.42*u
      mist.position.set(-.25+ahead[0]*reach+.016*Math.sin(3*i),1.49-.09*pitch+.11*u*u+.016*Math.sin(2*i),z+ahead[1]*reach)
      mist.material.opacity=.21*Math.sin(u*Math.PI)
      mist.scale.setScalar(.09+u*.52)
    }
    cam.aspect=aspect
    function aim(fov,x,y,d,X,Y,Z){
      cam.fov=fov+narrow*22
      cam.position.set(x,y,d)
      cam.lookAt(X,Y,Z)
    }
    const mix=(a,b,u)=>a+(b-a)*u
    if(reduced){
      aim(49,.55,1.61,z+4.25,0,1.64,z-3)
    }else if(t<10){
      // A crane settles behind her as she walks up to the crossing.
      const u=smooth(t,0,10.6)
      aim(44,mix(.2,.55,u),mix(6.4,2.35,u),mix(23,14.6,u),-.2,mix(.4,1.55,u),mix(-8,-6,u))
    }else if(t<18.6){
      // Across the track, through both barriers: she waits.
      const u=(t-10)/8.6
      aim(21-3*u,mix(1.05,.85,u),1.86,mix(-7.4,-6.6,u),-.25,1.3,z)
    }else if(t<27){
      // Over her shoulder, the night train comes in from the left.
      const u=smooth(t,18.6,27)
      aim(40,mix(1.75,1.35,u),1.72,z+3.1,mix(-6.5,-.8,u),1.62,mix(.8,0,u))
    }else if(t<36.67){
      // In profile, with the windows passing behind her.
      const u=(t-27)/9.67
      aim(36-4*u,mix(4.3,3.8,u),1.55,z+.25,-.3,1.38,z-1.35)
    }else if(t<46.67){
      // The barriers rise on an empty track. She stays.
      const u=(t-36.67)/10
      aim(21-2.5*u,.7,1.58,mix(-10.5,-9.6,u),-.24,1.4,4.3)
    }else{
      // She sets off. The crane rises towards the station and its clock.
      const u=smooth(t,46.67,62)
      aim(44,mix(-.55,-.95,u),mix(2.1,5,u),mix(9.6,9.2,u),mix(-.45,-.6,u),mix(1.1,3.8,u),mix(z-2.5,-14,u))
    }
    cam.updateProjectionMatrix()
    renderer.render(world,cam)
  }
}
