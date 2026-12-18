import {tunnel,entryDuration} from './tunnel.js'
import {workshop} from './workshop.js'
import {procession} from './procession.js'
import {platform as makePlatform,crossing} from './passage.js'
import {makeBalcony} from './balcony3d.js'
import {station} from './station.js'
import {staging} from './blocking.js'
import {views,details} from './details.js'
import {winterScenes} from './winterScenes.js'
import {person} from './people.js'
import * as T from 'three'
import {coach,spacing,length} from './coach.js'

function landscape(scene){
  const outside=new T.Group()
  scene.add(outside)
  const moving=[]
  function scatter(geo,color,count,place,speed,span){
    const mesh=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color,vertexColors:!!geo.attributes.color}),count)
    const dummy=new T.Object3D()
    for(let i=0;i<count;i++){
      place(dummy,i)
      dummy.updateMatrix()
      mesh.setMatrixAt(i,dummy.matrix)
    }
    outside.add(mesh)
    moving.push({mesh,speed,span})
  }
  for(const side of [-1,1]){
    for(let i=0;i<2;i++){
      const ridge=(o,j)=>{
        const height=12+Math.sin(j*4.8)*6+Math.sin(j*.83)*4
        o.position.set(side*(55-i*18),-14-i*2,j*7-157)
        o.rotation.y=j
        o.scale.set(14,2*(height+10-i*4),13)
      }
      scatter(new T.ConeGeometry(1,1,5),i?0x264566:0x6384a1,45,ridge,.6,32)
      scatter(new T.ConeGeometry(1,1,5),i?0xa7bed3:0xdde8ef,45,(o,j)=>{
        ridge(o,j)
        o.position.y+=o.scale.y*.39
        o.scale.multiplyScalar(.238)
      },.6,32)
    }
    // Alternate open stretches of track with dense stands of snow-laden firs.
    const tree=new T.LatheGeometry([
      [0,-.44],[.97,-.43],[.51,-.22],[.87,-.29],[.36,-.03],
      [.72,-.11],[.26,.14],[.54,.045],[.16,.29],[.34,.2],[0,.5]
    ].map(v=>new T.Vector2(...v)),7)
    const colors=[]
    const coords=tree.attributes.position
    for(let k=0;k<coords.count;k++){
      const level=k%11
      const snow=[3,5,7,9,10].includes(level)
      const tint=new T.Color(snow?0x839db6:0x081828)
      tint.multiplyScalar(.53+.36*Math.cos(k*.8))
      colors.push(...tint)
    }
    tree.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    scatter(tree,0xffffff,105,(o,j)=>{
      const i=j%21
      const height=6.2+Math.sin(i*77)*2.5
      o.position.set(side*(9+Math.cos(i)*2.8),height*.43-1.65,j*2.1-110)
      o.scale.set(1.1,height,1.1)
    },8,44.1)
    scatter(new T.BoxGeometry(.013,.009,.063),0xe7f6ff,650,(o,j)=>{
      const n=j%130
      o.position.set(side*(3.5+Math.cos(n*1337)*1.2),1.6+Math.sin(n*87)*2.2,j*.085-31)
      o.rotation.x=.085
    },10,11.05)
  }
  const bank=new T.Mesh(new T.PlaneGeometry(250,250),new T.MeshBasicMaterial({color:0x809ab6}))
  bank.rotation.x=-Math.PI/2
  bank.position.y=-1.5
  outside.add(bank)
  // Blend only the distant scenery into the clear color, after tone mapping.
  // View depth alone would leave the ground visible at the edges of wide screens.
  const horizon={value:new T.Color()}
  const mist={value:0}
  for(const mesh of outside.children){
    mesh.material.onBeforeCompile=shader=>{
      shader.uniforms.horizonColor=horizon
      shader.uniforms.mistStrength=mist
      shader.vertexShader='varying vec3 landscapePosition;\n'+shader.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nlandscapePosition = mvPosition.xyz;'
      )
      shader.fragmentShader=`
        varying vec3 landscapePosition;
        uniform vec3 horizonColor;
        uniform float mistStrength;
      `+shader.fragmentShader.replace('#include <fog_fragment>',`
        #include <fog_fragment>
        float distanceFade = smoothstep(12.0, 51.0, length(landscapePosition));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, horizonColor, distanceFade * mistStrength);
      `)
    }
  }
  return (t,dark,bridge,inCoach)=>{
    outside.visible=!dark&&!bridge
    horizon.value.copyLinearToSRGB(scene.background)
    mist.value=inCoach ? 1 : 0
    for(const {mesh,speed,span} of moving) mesh.position.z=t*speed%span
  }
}

// A geomagnetic storm over the Alps. To the eye it is a faint grey-red veil; a long exposure
// brings out the green base and the pink and violet tops, as in the photos of May 2024.
function aurora(scene){
  const group=new T.Group()
  scene.add(group)
  const uniforms={time:{value:0},gain:{value:.55},boost:{value:0}}
  const material=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float time;
      varying vec2 vUv;
      void main(){
        vUv=uv;
        vec3 p=position;
        p.z+=sin(p.x*.05+time*.21)*7.+sin(p.x*.017-time*.11)*12.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform float time,gain,boost;
      varying vec2 vUv;
      float hash(float x){return fract(sin(x*127.1)*43758.5453);}
      float noise(float x){float i=floor(x),f=fract(x);return mix(hash(i),hash(i+1.),f*f*(3.-2.*f));}
      void main(){
        float x=vUv.x*46.;
        float rays=.35+.65*noise(x*1.9+time*.35)*noise(x*.37-time*.12+3.);
        float body=smoothstep(0.,.07,vUv.y)*(1.-smoothstep(.12,1.,vUv.y));
        float sides=smoothstep(0.,.14,vUv.x)*smoothstep(1.,.86,vUv.x);
        float pulse=.8+.2*sin(time*.4+vUv.x*9.);
        vec3 green=vec3(.22,1.,.52),pink=vec3(1.,.32,.7),violet=vec3(.55,.3,1.);
        vec3 colour=mix(green,mix(pink,violet,smoothstep(.6,1.,vUv.y)),smoothstep(.18,.62,vUv.y));
        vec3 eye=mix(vec3(.62,.5,.55),vec3(.8,.42,.45),vUv.y);
        float a=body*sides*rays*pulse*gain*(1.+boost*1.7);
        gl_FragColor=vec4(mix(eye,colour,boost)*a,a);
      }`
  })
  for(const [x,y,z,turn,width,height] of [[0,17,-82,0,210,58],[-82,27,-18,Math.PI/2,150,52],[82,25,-22,-Math.PI/2,150,50]]){
    const sheet=new T.PlaneGeometry(width,height,180,1)
    sheet.translate(0,height/2,0)
    const curtain=new T.Mesh(sheet,material)
    curtain.position.set(x,y,z)
    curtain.rotation.y=turn
    group.add(curtain)
  }
  const points=[]
  for(let i=0;i<1100;i++){
    const a=Math.random()*Math.PI*2,h=.12+Math.random()*.88
    const r=Math.sqrt(1-h*h)
    points.push(Math.cos(a)*r*150,h*150,Math.sin(a)*r*150)
  }
  const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3)),
    new T.PointsMaterial({color:0xfff6e6,size:1.6,sizeAttenuation:false,transparent:true,opacity:.75,fog:false}))
  group.add(stars)
  return (t,visible,exposing)=>{
    group.visible=visible
    uniforms.time.value=t
    uniforms.boost.value=exposing?1:0
    uniforms.gain.value=exposing?.9:.55
    stars.material.size=exposing?2.3:1.6
  }
}

export function createScene(canvas){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
  renderer.setPixelRatio(Math.min(1.4,devicePixelRatio))
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.19
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(65,1,.032,170)
  camera.rotation.order='YXZ'

  const portraits=new Map()
  function frameConversation(kind,dark){
    if(!portraits.has(kind))portraits.set(kind,person(scene,0,0,kind))
    const actor=portraits.get(kind)
    const outside=state.room==='bridge'
    const z=outside?-1.42:state.goal-1.9
    const scale=actor.group.scale.y
    const eyes=1.53*scale
    const height=kind==='child'?.145:0
    // Match the vertical framing across phone and desktop fields of view.
    const distance=scale*(.10+.46/Math.tan(T.MathUtils.degToRad(camera.fov/2)))
    actor.group.visible=true
    actor.group.position.set(0,0,z)
    actor.animate(elapsed,false)
    actor.head.rotation.set(-Math.atan2(height,distance)+.014*Math.sin(elapsed*2),.036*Math.sin(elapsed*.87),.026*Math.sin(elapsed*.53))
    if(actor.lantern)actor.lantern.material.color.set(outside||state.room==='night'?0xff250d:state.green?0x47fc81:0xffc253)
    camera.position.set(0,eyes+height,z+distance)
    camera.lookAt(0,eyes-.144*scale,z)
    bounce.position.copy(camera.position)
    bounce.position.x=-.23
    bounce.position.y+=.19
    bounce.color.set(outside?0xffebe2:0xffe4cc)
    bounce.intensity=(dark?.26:1.05)*scale*scale
  }
  const cabins=new Map()
  let interior,platform,walk,desk,elapsed=0
  function changeRoom(room){
    if(room==='station'){platform??=station();state.room=room;return}
    interior=prepare(room)
    for(const [key,cabin] of cabins)cabin.group.visible=key===room
    state.room=room
    state.speed=room==='bridge'?0:1
    state.z=state.goal=room==='bridge'?-1.6:6.25
    targetYaw=0
    targetPitch=room==='bridge'?.16:-.075
    camera.rotation.set(targetPitch,0,0,'YXZ')
  }
  function prepare(room){
    if(!cabins.has(room)){
      const group=new T.Group()
      scene.add(group)
      const guests=[]
      const people={coach:[[.24,4,'guide'],[-.25,.2,'singer']],dining:[[.31,3.5,'clerk'],[-.24,4,'singer'],[-.24,.25,'child'],[.25,-3.9,'guide']],night:[[.25,4,'author'],[-.25,.2,'singer'],[-.25,-3.9,'guide']],music:[[.27,-3.9,'guide']]}
      for(const [x,z,kind] of people[room]||[]){
        const guest=person(group,x,z,kind)
        guest.group.rotation.y=-x*.55
        guests.push(guest)
      }
      cabins.set(room,{group,guests,stage:staging(group,room),animate:details(group,room),...coach(group,room)})
    }
    return cabins.get(room)
  }
  const move=landscape(scene)
  const sky=aurora(scene)
  const flash=new T.PointLight(0xffe8a5,0,14,1)
  scene.add(flash)

  const blue=new T.Color(0x35597b)
  const night=new T.Color(0x0a162b)
  const black=new T.Color(0x01030b)
  scene.background=blue.clone()
  scene.fog=new T.FogExp2(0x324961,.034)
  const fill=new T.HemisphereLight(0xb9d7f6,0x88614a,.73)
  const moon=new T.DirectionalLight(0x80bfff,1.18)
  moon.position.set(-4,2,-3)
  scene.add(fill,moon)
  const bulbs=[]
  for(let i=0;i<6;i++){
    const bulb=new T.PointLight(0xffbe78,3.5,3.9)
    bulb.position.set(0,2.36,(i-2.5)*spacing)
    bulbs.push(bulb)
    scene.add(bulb)
  }
  const bounce=new T.PointLight(0xffbd78,1.2,3.5)
  scene.add(bounce)
  let time=0,targetYaw=0,targetPitch=-.075,darkness=0
  const state={entryDuration,flash,quality(low){renderer.setPixelRatio(low?.65:Math.min(1.4,devicePixelRatio));resize()},z:6.17,tunnel:false,goal:6.25,changeRoom,speed:1,shake:0}
  function passengerVisible(kind,arrival=false){
    if(kind==='singer')return !state.inesLeft
    return kind!=='guide'||!arrival
  }
  let deck,pass,balcony,bore,winter
  state.cross=(room,dir,chapter,audio)=>{
    deck??=makePlatform(scene)
    const to=prepare(room)
    for(const guest of to.guests)guest.group.visible=passengerVisible(guest.kind)
    pass=crossing({deck,from:interior,to,dir,start:state.z,chapter,audio,bulbs})
    pass.time=0
    return pass
  }
  state.endCrossing=()=>{pass?.clear();pass=null}
  function resize(){
    if(!canvas.clientWidth) return
    camera.aspect=canvas.clientWidth/canvas.clientHeight
    camera.fov=camera.aspect<1?83:65
    camera.updateProjectionMatrix()
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
  }
  new ResizeObserver(resize).observe(canvas)
  resize()
  state.pan=yaw=>{targetYaw=yaw}
  state.center=()=>{targetYaw=0;targetPitch=state.room==='bridge'?.16:-.075}
  // Aim the camera on the viewpoint: small steps left, right, up and down.
  state.look=(yaw,pitch)=>{
    targetYaw=T.MathUtils.clamp(targetYaw+yaw,-1.25,1.25)
    targetPitch=T.MathUtils.clamp(targetPitch+pitch,-.12,.62)
  }
  state.view=()=>({yaw:targetYaw,pitch:targetPitch})
  state.update=dt=>{
    elapsed+=dt
    if(state.balcony){
      balcony??=makeBalcony()
      return balcony(renderer,camera.aspect,dt,state.balcony)
    }
    if(state.film?.type&&['glass','sapins','bench','town','waiting'].includes(state.film.type)){
      winter??=winterScenes()
      return winter(renderer,camera.aspect,state.film,elapsed,dt)
    }
    if(state.film&&["rack","box"].includes(state.film.type)){desk??=workshop();return desk(renderer,camera.aspect,state.film,elapsed)}
    if(state.film){walk??=procession(aurora);return walk(renderer,camera.aspect,state.film)}
    if(state.room==='station')return platform(renderer,camera.aspect,state.shot||1,state.travel||0,dt)
    time+=dt*state.speed
    if(state.entry!=null||state.tunnel)bore??=tunnel(scene)
    bore?.update(state,dt)
    if(state.entry!=null&&bore.forward(renderer,camera.aspect,state.entry))return
    darkness=T.MathUtils.damp(darkness,state.tunnel?1:0,3.1,dt)
    const dark=darkness>.69
    const starry=state.room==='bridge'||state.room==='music'
    scene.background.copy(starry?night:blue).lerp(black,Math.min(darkness*1.42,1))
    scene.fog.color.copy(scene.background).multiplyScalar(.43)
    scene.fog.density=.032+darkness*.074
    if(state.room==='night')interior.glass.opacity=(state.entry!=null||state.tunnel) ? .085 : .34
    move(time,dark||bore?.covered(),state.room==='bridge',!pass)
    state.z=T.MathUtils.damp(state.z,state.goal,4,dt)

    flash.position.set(.1,1.72,state.z-.68)
    flash.intensity*=Math.exp(-dt*16)
    const dim=(1-darkness)*(state.dimming??1)
    fill.intensity=.24+dim*.52
    moon.intensity=.18+dim*1.03
    bounce.position.set(.2,1.68,state.z-.23)
    bounce.intensity=.48+dim*1.09
    bounce.color.set(dark?0x839dd8:0xffc188)
    bulbs.forEach((b,i)=>{
      b.color.set(state.room==='night'?0x99dcff:state.room==='dining'?0xffce86:0xffb364)
      b.intensity=dark?(i%2?.24:1.54):3.3*dim
    })
    interior.light.color.set(dark?0x851c12:0xffdfab)
    interior.shade.color.set(dark?0x782114:0xffc16f)
    interior.glow.opacity=dark?.14:.58
    camera.position.set(.022*Math.sin(time*1.4),1.546+.008*Math.cos(time*2),state.z)
    camera.rotation.y=T.MathUtils.damp(camera.rotation.y,targetYaw,15,dt)
    camera.rotation.x=T.MathUtils.damp(camera.rotation.x,targetPitch,15,dt)
    camera.rotation.z=.004*Math.sin(time*1.8)
    if(state.room==='bridge'){
      camera.position.y=1.65
      scene.fog.density=.012
      fill.intensity=1.2
      moon.intensity=2.5
    }
    if(state.shake>0){
      camera.rotation.z+=Math.sin(time*75)*state.shake*.09
      state.shake=Math.max(0,state.shake-dt*3)
    }
    if(dark){
      fill.intensity=state.black?.009:.12
      bounce.intensity=state.black?.002:.07
      moon.intensity=.01
      bulbs.forEach((b,i)=>{
        b.position.y=.21
        b.color.set(0xff1909)
        b.intensity=state.black?0:(i%2?.68:1.48)
      })
      interior.light.color.set(0x220900)
      interior.shade.color.set(0x160900)
    }else bulbs.forEach(b=>b.position.y=2.36)
    for(const guest of interior.guests){
      guest.group.visible=passengerVisible(guest.kind,state.arrival)
      const guide=guest.kind==='guide'
      const sleep=guide&&state.sleeping
      if(guide){
        guest.lantern.material.color.set(state.room==='night'?0xff250d:state.green?0x47fc81:0xffc253)
        if(state.room==='coach'){
          guest.group.position.set(...(sleep?[1.08,-.336,-4.76]:[.25,0,1.3]))
          guest.group.rotation.y=sleep?-.4:2.68
        }
      }
      guest.animate(elapsed,false,sleep?'sleep':'')
    }
    interior.animate?.(elapsed,state)
    if(views[state.detail]){
      const [from,to]=views[state.detail]
      camera.position.set(...from)
      camera.lookAt(...to)
      bounce.position.copy(camera.position)
      bounce.intensity=.55
    }
    interior.stage?.(state,camera,elapsed,dt,interior.guests)
    for(const actor of portraits.values())actor.group.visible=false
    const hidden=[]
    if(state.focus){
      for(const guest of interior.guests){
        if(guest.group.visible){hidden.push(guest.group);guest.group.visible=false}
      }
      frameConversation(state.focus,dark)
    }
    if(state.moment){
      const king=state.moment.type==='king'
      const kind=king?'king':'guide'
      for(const guest of interior.guests)guest.group.visible=false
      frameConversation(kind,false)
      const actor=portraits.get(kind)
      if(king){
        actor.head.rotation.x=state.moment.awake?-.04:.46+.03*Math.sin(elapsed*2)
        bounce.intensity=state.tunnel?.43:1.25
      }else{
        const light=.12+.88*Math.pow(Math.cos(10*elapsed),4)
        actor.lantern.material.color.setRGB(.1,light,.22)
        actor.arms[1].rotation.x=-.98
        actor.arms[0].rotation.z=-1.25
        actor.head.rotation.z=.18
        camera.position.z+=.62
        camera.lookAt(0,1.1,actor.group.position.z)
        bounce.intensity=.38+light
      }
    }
    if(state.entry!=null)bore.windowView(camera,state.entry)
    if(pass)pass.pose(pass.time,camera,bounce)
    const exposing=!!(state.capture&&state.exposure)
    sky(time+performance.now()/1000,state.room==='bridge',exposing)
    renderer.toneMappingExposure=exposing?1.5:1.19
    if(state.groupPhoto){
      bounce.position.set(.4,1.7,.03);bounce.color.set(0xfff4ec);bounce.intensity=3
    }
    renderer.render(scene,camera)
    for(const group of hidden)group.visible=true
    if(state.capture){
      const [width,height]=state.captureSize||[480,300]
      const thumb=document.createElement('canvas')
      thumb.width=width;thumb.height=height
      const w=Math.min(canvas.width,canvas.height*1.6),h=w/1.6
      thumb.getContext('2d').drawImage(canvas,(canvas.width-w)/2,(canvas.height-h)/2,w,h,0,0,width,height)
      if(state.detail==='pagina' && state.maryLine){
        const paper=thumb.getContext('2d')
        paper.fillStyle='#f4e6cb'
        paper.fillRect(0,height-38,width,38)
        paper.fillStyle='#39251d'
        paper.font='italic 17px Georgia'
        paper.fillText(state.maryLine,14,height-13,width-28)
      }
      state.capture(thumb.toDataURL('image/jpeg',.84))
      state.capture=null
    }
  }
  return state
}
