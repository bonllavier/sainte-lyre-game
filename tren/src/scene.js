import {passengers} from './passengers.js'
import {carriageCast} from './carriageCast.js'
import {firs,skyPanel,textureView} from './railwayArt.js'
import {tunnel,entryDuration} from './tunnel.js'
import {workshop} from './workshop.js'
import {procession} from './procession.js'
import {platform as makePlatform,crossing} from './passage.js'
import {makeBalcony} from './balcony3d.js'
import {station} from './station.js'
import {levelCrossing} from './levelCrossing.js'
import {staging} from './blocking.js'
import {views,details} from './details.js'
import {winterScenes} from './winterScenes.js'
import {cloudSea} from './cloudSea.js'
import {patioFilm} from './patio.js'
import {daybreak} from './daybreak.js'
import {person} from './people.js'
import * as T from 'three'
import {coach,spacing,length} from './coach.js'

const panoramaDistance=48
function landscape(scene,doorHaze){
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
  // The end door looks down the line. Sleepers use the speed of the
  // closest snow, while the village moves by a fraction of a window.
  const line=new T.Group()
  outside.add(line)
  for(const x of [-.735,.735]){
    const rail=new T.Mesh(new T.BoxGeometry(.095,.16,68),new T.MeshBasicMaterial({color:0xbbcde2}))
    rail.position.set(x,-.26,-38)
    line.add(rail)
  }
  const ties=new T.InstancedMesh(new T.BoxGeometry(2.34,.09,.22),new T.MeshBasicMaterial({color:0x19283d}),90)
  for(let i=0;i<90;i++)ties.setMatrixAt(i,new T.Matrix4().makeTranslation(0,-.376,-5-.72*i))
  line.add(ties)
  const bed=new T.Mesh(new T.BoxGeometry(9,.65,68),new T.MeshBasicMaterial({color:0x607faa}))
  bed.position.set(0,-.71,-38);line.add(bed)
  const beyond=new T.Mesh(new T.PlaneGeometry(82,27),skyPanel('rail/aldeas',0x9ebdd0,scene.background,.37))
  beyond.position.set(0,2,-panoramaDistance)
  line.add(beyond)
  const views=[]
  for(const side of [-1,1]){
    const mat=skyPanel('rail/aldeas',0xa2c5e0,scene.background,.46)
    // Independent UV transforms share the decoded panorama. Mapping by
    // heading instead of linear distance avoids stretched houses at a glance.
    mat.map=textureView('rail/aldeas')
    mat.map.wrapS=T.MirroredRepeatWrapping
    const panel=new T.PlaneGeometry(152,37,64,1)
    const uv=panel.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setX(i,.5+Math.atan(panel.attributes.position.getX(i)/36)/2.21)
    const alps=new T.Mesh(panel,mat)
    views.push(alps)
    alps.rotation.y=-side*Math.PI/2
    alps.position.set(side*36,3.85,0)
    outside.add(alps)
    for(const [depth,count,speed] of [[8,11,8],[15,13,6.6],[26,16,4.4]]){
      const trees=[],span=56
      for(let k=-2;k<2;k++)for(let j=0;j<count;j++){
        const h=3.25+.068*depth+Math.sin(81*j+side)*1.78
        const z=(j/count+k)*span+Math.sin(j*4+side)*1.75
        trees.push([side*(depth+Math.cos(4*j)*1.95),-1.65,z,h,-side*Math.PI/2])
      }
      moving.push({mesh:firs(outside,trees,depth<10?0x819ab5:0x9dbada),speed,span})
    }
    scatter(new T.BoxGeometry(.013,.012,.046),0xe7f6ff,800,(o,j)=>{
      const n=j%130
      o.position.set(side*(3.5+Math.cos(n*1337)*1.2),1.6+Math.sin(n*87)*2.2,j*.085-31)
      o.rotation.x=.18
    },10,11.05)
  }
  // Stop the snow below the painted hills. Otherwise the ground draws
  // a straight horizon across the distant meadows and hides the track.
  const drifts=new T.PlaneGeometry(74,178,42,24)
  const pts=drifts.attributes.position,shades=[]
  for(let i=0;i<pts.count;i++){
    const x=pts.getX(i),z=pts.getY(i)
    const slope=T.MathUtils.smoothstep(Math.abs(x),4,9)
    const rise=.24*Math.sin(x*1.05+z*.38)+.18*Math.sin(z*.58-x*.67)
    pts.setZ(i,rise*slope-5*T.MathUtils.smoothstep(Math.abs(x),26,37))
    const shade=.75+rise*.36
    shades.push(.129*shade,.233*shade,.373*shade)
  }
  drifts.setAttribute('color',new T.Float32BufferAttribute(shades,3))
  const bank=new T.Mesh(drifts,new T.MeshBasicMaterial({vertexColors:true}))
  bank.rotation.x=-Math.PI/2
  bank.position.y=-1.28
  outside.add(bank)
  // Blend only the distant scenery into the clear color, after tone mapping.
  // View depth alone would leave the ground visible at the edges of wide screens.
  const horizon={value:new T.Color(0x506783).convertLinearToSRGB()}
  for(const mesh of outside.children){
    if(!mesh.material?.fog)continue
    mesh.material.onBeforeCompile=shader=>{
      shader.uniforms.horizonColor=horizon
      shader.vertexShader='varying vec3 landscapePosition;\n'+shader.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nlandscapePosition = mvPosition.xyz;'
      )
      shader.fragmentShader=`
        varying vec3 landscapePosition;
        uniform vec3 horizonColor;
      `+shader.fragmentShader.replace('#include <fog_fragment>',`
        #include <fog_fragment>
        float distanceFade = smoothstep(5.0, 41.0, length(landscapePosition));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, horizonColor, distanceFade);
      `)
    }
  }
  return (t,dark,bridge,inCoach,camZ,shift)=>{
    outside.visible=!dark&&!bridge
    line.visible=inCoach
    ties.position.z=t*8%.72
    // Crossing recentres both coaches. Keep the far ridge at infinity and
    // carry the same origin shift into the near layers in both directions.
    for(const view of views)view.position.z=camZ
    views[0].material.map.offset.x=.26+t*.004
    views[1].material.map.offset.x=-.12-t*.004
    bank.position.z=camZ
    const {r,g,b}=horizon.value
    doorHaze.horizon.value.set(r,g,b,outside.visible&&inCoach?panoramaDistance:0)
    for(const {mesh,speed,span} of moving)mesh.position.z=T.MathUtils.euclideanModulo(t*speed+shift,span)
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
    const respond=Math.max(0,Math.sin(elapsed*1.79))**4
    actor.head.rotation.x+=.071*respond
    actor.body.rotation.z=.016*Math.sin(elapsed*1.55)
    actor.arms[0].rotation.x-=.42*respond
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
  const doorHaze={horizon:{value:new T.Vector4()},condensation:{value:0}}
  let interior,platform,approach,walk,desk,elapsed=0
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
      const cast=carriageCast(group,room)
      const lampColor=new T.Color(room==='night'?0x99dcff:room==='dining'?0xffce86:0xffb873)
      cabins.set(room,{group,lampColor,...cast,crowd:passengers(group,room),stage:staging(group,room),animate:details(group,room),...coach(group,room,doorHaze)})
    }
    return cabins.get(room)
  }
  const sky=aurora(scene)
  const flash=new T.PointLight(0xffe8a5,0,14,1)
  scene.add(flash)

  const blue=new T.Color(0x1a3353)
  const night=new T.Color(0x0a162b)
  const black=new T.Color(0x01030b)
  scene.background=blue.clone()
  const move=landscape(scene,doorHaze)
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
  const state={entryDuration,flash,quality(low){state.low=low;renderer.setPixelRatio(low?.65:Math.min(1.4,devicePixelRatio));resize()},z:6.17,tunnel:false,goal:6.25,changeRoom,speed:1,shake:0}
  function passengerVisible(kind,arrival=false){
    if(kind==='singer')return !state.inesLeft
    return kind!=='guide'||!arrival
  }
  let deck,pass,incoming,balcony,bore,winter
  let sceneryShift=0,clearing=0
  state.cross=(room,dir,chapter,audio,arrival=false)=>{
    // Let the glass cloud over before we build the adjacent car. The passage
    // clock also pauses with the menu and bounds the cost of a slow first frame.
    state.center()
    pass={time:-.44,duration:Infinity,preview:{arrival,green:state.green},mount(){
      deck??=makePlatform(scene)
      incoming=prepare(room)
      Object.assign(pass,crossing({deck,from:interior,to:incoming,dir,start:state.z,chapter,audio,bulbs}))
    }}
    return pass
  }
  state.endCrossing=()=>{
    if(pass&&pass.time>=pass.duration){
      sceneryShift+=interior.group.position.z
      clearing=.52
    }else{
      // Cancelling resumes in the same car, so changeRoom won't reset the turn.
      clearing=0
      camera.rotation.set(targetPitch,targetYaw,0,'YXZ')
    }
    pass?.clear?.()
    pass=incoming=null
  }
  function resize(){
    if(!canvas.clientWidth) return
    camera.aspect=canvas.clientWidth/canvas.clientHeight
    camera.fov=camera.aspect<1?83:65
    camera.updateProjectionMatrix()
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
  }
  new ResizeObserver(resize).observe(canvas)
  resize()
  // Project after rendering so a pin uses the exact pose of the visible
  // character. Offscreen actions remain available in the lower controls.
  const point=new T.Vector3()
  state.projectTargets=({targets,tray})=>{
    const height=canvas.clientHeight,width=canvas.clientWidth
    const bar=tray.getBoundingClientRect()
    for(const {subject,pin} of targets){
      const actor=typeof subject==='string'
      const target=actor?interior.guests.find(g=>g.kind===subject)?.group:interior.group
      if(!target?.visible||Math.abs(state.z-state.goal)>.48){
        pin.hidden=true
        continue
      }
      // Only the student's shoulders and head clear the seat back.
      if(actor)point.set(0,subject==='man'?1.36:1.16,0)
      else point.fromArray(subject)
      point.applyMatrix4(target.matrixWorld).project(camera)
      const x=(1+point.x)*.5,y=(1-point.y)*.5
      const overBar=x*width>bar.left-24&&x*width<bar.right+24&&y*height>bar.top-24
      pin.hidden=point.z>=1||point.z<=-1||x*width<24||x*width>width-24||y<.16||y*height>height-70||overBar
      if(pin.hidden)continue
      const scale=actor?height*camera.projectionMatrix.elements[5]*target.scale.y/(2*Math.abs(state.z-target.position.z)):0
      pin.style.left=(100*x).toFixed(2)+'%'
      pin.style.top=(100*y).toFixed(2)+'%'
      pin.style.width=Math.max(48,Math.round(scale*.52))+'px'
      pin.style.height=Math.max(48,Math.round(scale*1.26))+'px'
    }
  }
  state.pan=yaw=>{targetYaw=yaw}
  state.center=()=>{targetYaw=0;targetPitch=state.room==='bridge'?.16:-.075}
  // Aim the camera on the viewpoint: small steps left, right, up and down.
  state.look=(yaw,pitch)=>{
    targetYaw=T.MathUtils.clamp(targetYaw+yaw,-1.25,1.25)
    targetPitch=T.MathUtils.clamp(targetPitch+pitch,-.12,.62)
  }
  state.view=()=>({yaw:targetYaw,pitch:targetPitch})
  // Three large sets. Each is built once and gives its pictures back when the film ends.
  const sets={sky:cloudSea,patio:patioFilm,moon:patioFilm,dawn:daybreak},built=new Map()
  const stageFor=type=>{const make=sets[type];if(!built.has(make))built.set(make,make());return built.get(make)}
  let onStage=null,reel=null
  // Keep one clock while several lines share the same shot.
  state.roll=(type,shot)=>{
    if(reel?.type!==type||reel.shot!==shot)reel={type,shot,t:0}
    return state.film=reel
  }
  // Build during a still moment and leave the shaders to the driver, so the page keeps
  // answering. Then draw each view once on a picture of one corner, one per frame.
  state.warm=async type=>{
    if(built.has(sets[type]))return
    const draw=stageFor(type)
    const views={sky:[{shot:'film',t:3},{shot:'film',t:16},{shot:'back',t:1}],patio:[{melt:.5,k:.5,t:0},{type:'moon',t:0}],dawn:[{shot:'open',t:8},{shot:'cups',t:5}]}[type]
    const small=new T.WebGLRenderTarget(16,16)
    const free=()=>onStage!==draw
    const play=film=>{
      renderer.setRenderTarget(small)
      draw(renderer,camera.aspect,{type,...film},.016,state.low)
      renderer.setRenderTarget(null)
    }
    const render=renderer.render,jobs=[]
    renderer.render=(world,cam)=>jobs.push(renderer.compileAsync(world,cam))
    try{views.forEach(play)}
    finally{renderer.render=render}
    await Promise.all(jobs)
    for(const film of views){
      await new Promise(requestAnimationFrame)
      if(!free())break
      play(film)
    }
    small.dispose()
    if(free())draw.release()
  }
  state.update=(dt,interest)=>{
    elapsed+=dt
    const grand=!state.balcony&&sets[state.film?.type]?stageFor(state.film.type):null
    if(onStage&&onStage!==grand)onStage.release()
    onStage=grand
    if(reel&&state.film!==reel)reel=null
    if(grand){
      state.film.t+=dt
      return grand(renderer,camera.aspect,state.film,dt,state.low)
    }
    if(state.film?.type==='crossing'){
      approach??=levelCrossing()
      return approach(renderer,camera.aspect,state.film,state.low)
    }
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
    if(state.room==='station')return platform(renderer,camera.aspect,state.shot||1,state.travel||0,dt,state.low,state.memo,state.walk)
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
    if(pass&&pass.time>=0&&!incoming)pass.mount()
    const smooth=T.MathUtils.smoothstep
    clearing=Math.max(0,clearing-dt)
    doorHaze.condensation.value=pass?Math.max(
      smooth(pass.time,-.44,-.08)-smooth(pass.time,.06,.68),
      smooth(pass.time,pass.duration-.4,pass.duration-.1)
    ):smooth(clearing,0,.52)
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
      b.color.copy(interior.lampColor)
      b.intensity=dark?(i%2?.24:1.54):3.3*dim
    })
    interior.light.color.set(dark?0x851c12:0xffdfab)
    interior.shade.color.set(dark?0x782114:0xffc16f)
    interior.glow.opacity=dark?.14:.68
    if(interior.gleam)interior.gleam.opacity=dim*.5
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
    interior.play?.(elapsed,state,passengerVisible)
    // Acknowledge Cecilia before the close-up. Keep the seated pose and
    // don't turn the pianist or the student away from their activity.
    for(const guest of interior.guests){
      const {group,head}=guest
      const interested=interest===guest.kind&&group.visible&&state.room!=='music'
      if(!interested&&!guest.attention)continue
      if(pass||state.focus||state.detail||state.moment||Math.abs(state.z-state.goal)>.48){
        guest.attention=0
        continue
      }
      const amount=T.MathUtils.damp(guest.attention||0,interested?1:0,6,dt)
      guest.attention=amount<.002?0:amount
      const yaw=Math.atan2(camera.position.x-group.position.x,camera.position.z-group.position.z)
      if(group.position.y===0)group.rotation.y=T.MathUtils.lerp(group.rotation.y,yaw,.8*amount)
      const turn=T.MathUtils.clamp(yaw-group.rotation.y,-.65,.65)
      head.rotation.y=T.MathUtils.lerp(head.rotation.y,turn,amount)
      head.rotation.x=T.MathUtils.lerp(head.rotation.x,group.position.y<0?-.16:-.03,amount)
    }
    if(incoming){
      // Stage Vale and the conductor before the player sees through the glass.
      incoming.play?.(elapsed,pass.preview,passengerVisible)
      incoming.stage?.(pass.preview,camera,elapsed,dt,incoming.guests)
      incoming.animate?.(elapsed,pass.preview)
    }
    interior.animate?.(elapsed,state)
    // Leave shoulder room while moving between two stops in the same car.
    if(!pass&&!state.detail&&!state.chase&&!state.focus&&!state.moment){
      for(const {group} of interior.guests){
        if(!group.visible||Math.abs(group.position.x)>.51)continue
        const gap=Math.abs(camera.position.z-group.position.z)
        camera.position.x-=Math.sign(group.position.x)*.165*(1-T.MathUtils.smoothstep(gap,.15,.91))
      }
    }
    if(views[state.detail]){
      const [from,to]=views[state.detail]
      camera.position.set(...from)
      camera.lookAt(...to)
      bounce.position.copy(camera.position)
      bounce.intensity=.55
    }
    interior.stage?.(state,camera,elapsed,dt,interior.guests,bounce)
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
    if(incoming)pass.pose(pass.time,camera,bounce)
    move(time,dark||bore?.covered(),state.room==='bridge',!incoming,camera.position.z,sceneryShift+interior.group.position.z)
    interior.crowd?.(elapsed,state,camera.position.z-interior.group.position.z,!pass&&Math.abs(camera.rotation.y)<.55)
    if(incoming)incoming.crowd?.(elapsed,state,camera.position.z-incoming.group.position.z)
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
