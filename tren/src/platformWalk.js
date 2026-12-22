// The playable platform in Zürich: Cecilia walks to coach 01 in third person while her
// thoughts, Mateo's messages and the voice note happen around her. Only this scene gives
// the player her body. At the door the film takes over again.
//
// The controller owns input, movement, collisions, the camera and the order of the script.
// station.js draws Cecilia and the crowd from `scene.walk`.
import {platformScript as script} from './story.js'
import {messageText} from './emote.js'

const {PI,sin,cos,atan2,hypot,min,max,abs}=Math
const clamp=(x,a,b)=>max(a,min(b,x))
const wrap=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI
const approach=(v,t,rate,dt)=>v+(t-v)*(1-Math.exp(-rate*dt))
const ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)}
const split=line=>{const i=line.indexOf('|');return [line.slice(0,i),line.slice(i+1)]}
// Long enough to read twice at a calm pace.
const reading=text=>clamp(2.3+text.length*.053,3.3,10)

// Walking pace and a real run: the platform is two hundred metres long.
const WALK=1.38,RUN=4.2,RADIUS=.27
// The platform: yellow line, hall side, the way back to the concourse, the locomotive.
const bounds={edge:.72,wall:8.45,back:15.6,far:-199.5}
const door={x:.55,z:-194.4}
const pillars=Array.from({length:24},(_,i)=>({x:5.9,z:4-i*10,r:.3}))
const benches=Array.from({length:24},(_,i)=>({x0:6.34,x1:7.16,z0:1-i*10-1.47,z1:1-i*10+1.47}))
// Where the crane of the first shot ends.
const opening={from:[2.54,3.69,14],at:[.08,1.33,1.5]}

export function platformWalk({s,scene,audio,story,add,button,panel,sound,save,next,voicenote}){
  const ride=story.parentNode
  if(!scene)return flat()
  story.replaceChildren()
  ride.classList.add('walking')
  const coarse=matchMedia('(pointer: coarse)').matches
  const hud=add(ride,'div','','walkHud')
  const line=add(hud,'div','','walkLine'),lineWho=add(line,'b'),lineText=add(line,'p')
  const phoneBox=add(hud,'div','','walkPhone')
  const talkBox=add(hud,'div','','walkTalk')
  const prompt=add(hud,'button','','walkPrompt')
  const help=add(hud,'div',coarse?'Desliza a la izquierda para caminar  ·  Arrastra a la derecha para mirar  ·  Toca el botón para hablar'
    :'WASD o flechas para caminar  ·  Mayús para correr  ·  Arrastra para mirar  ·  E para hablar','walkHelp')
  const stick=add(hud,'div','','walkStick'),knob=add(stick,'i')
  stick.hidden=true

  const saved=s.walk??={x:1.87,z:8,yaw:PI,stage:0,talked:[],doubt:false}
  const me={x:saved.x,z:saved.z,yaw:saved.yaw,speed:0,turn:0}
  const walk={x:me.x,z:me.z,yaw:me.yaw,speed:0,turn:0,look:null,phone:null,talking:false,
    view:{from:[...opening.from],at:[...opening.at],fov:48}}
  walk.onStep=side=>audio.footfall(true,side*.12)
  scene.walk=walk
  sound('anden')
  audio.music.level(s.music*.55)
  audio.engine(true)

  // ------------------------------------------------------------ input
  const held=new Set()
  let run=false,stickVec=[0,0],stickId=null,lookId=null,lookLast=null,manual=-9
  const keys={w:'up',arrowup:'up',s:'down',arrowdown:'down',a:'left',arrowleft:'left',d:'right',arrowright:'right'}
  function interactive(target){return target.closest?.('button,.walkTalk,.walkPhone,.task,dialog')}
  function down(e){
    if(mode==='memo'||interactive(e.target))return
    const left=e.pointerType!=='mouse'&&e.clientX<innerWidth*.45
    if(left&&stickId==null){
      stickId=e.pointerId
      stick.hidden=false
      stick.style.left=e.clientX+'px';stick.style.top=e.clientY+'px'
      stick.dataset.x=e.clientX;stick.dataset.y=e.clientY
    }else if(lookId==null){
      lookId=e.pointerId;lookLast=[e.clientX,e.clientY]
    }else return
    ride.setPointerCapture?.(e.pointerId)
  }
  function moveP(e){
    if(e.pointerId===stickId){
      const dx=e.clientX-stick.dataset.x,dy=e.clientY-stick.dataset.y
      const r=hypot(dx,dy),k=min(1,r/56)
      stickVec=r?[dx/r*k,-dy/r*k]:[0,0]
      knob.style.transform=`translate(${stickVec[0]*44}px,${-stickVec[1]*44}px)`
    }else if(e.pointerId===lookId){
      const dx=e.clientX-lookLast[0],dy=e.clientY-lookLast[1]
      lookLast=[e.clientX,e.clientY]
      cam.yaw-=dx*.0055
      cam.pitch=clamp(cam.pitch+dy*.0035,-.12,.62)
      manual=clock
    }
  }
  function up(e){
    if(e.pointerId===stickId){stickId=null;stickVec=[0,0];stick.hidden=true;knob.style.transform=''}
    if(e.pointerId===lookId)lookId=null
  }
  ride.addEventListener('pointerdown',down)
  ride.addEventListener('pointermove',moveP)
  ride.addEventListener('pointerup',up)
  ride.addEventListener('pointercancel',up)
  prompt.onclick=()=>interact()

  // ------------------------------------------------------------ subtitles while walking
  const queue=[]
  let current=null
  function say(lines,then){
    lines.forEach((text,i)=>queue.push({text,gap:i===lines.length-1?2:.9,then:i===lines.length-1?then:null}))
  }
  function showLine(item){
    const [who,text]=split(item.text)
    const thinking=who==='Cecilia · Piensa'
    lineWho.textContent=thinking?'Cecilia piensa':who
    lineText.textContent=text
    messageText(lineText,text)
    line.className='walkLine shown'+(thinking?' thinking':'')+(who==='Megafonía'?' speaker':'')
    audio.dialogue.speak(who,text)
    current={...item,left:reading(text)}
  }
  function subtitles(dt){
    if(mode==='talk'||mode==='memo'||mode==='board'){line.classList.remove('shown');return}
    if(current){
      current.left-=dt
      if(current.left<=0){
        line.classList.remove('shown')
        current.wait=(current.wait??current.gap)-dt
        if(current.wait<=0){const then=current.then;current=null;then?.()}
      }else line.classList.add('shown')
      return
    }
    if(queue.length)showLine(queue.shift())
  }
  const quiet=()=>!current&&!queue.length

  // ------------------------------------------------------------ the script, in order
  // 0 start · 1 thoughts · 2 messages · 3 voice note · 4 announcement · 5 the door
  let clock=0,stageTime=0,busy=false,buzz=-1,cooldown={back:0,edge:0,far:0}
  function advance(){saved.stage++;stageTime=0;busy=false;store()}
  function stages(dt){
    stageTime+=dt
    if(busy||mode!=='free'&&mode!=='phone')return
    switch(saved.stage){
      case 0:
        if(stageTime>1.4){busy=true;say([script.start],advance)}
        break
      case 1:
        if(me.z<5||stageTime>7){busy=true;say(script.thoughts,advance)}
        break
      case 2:
        if(mode==='phone')break
        if(buzz<0&&stageTime>2.5&&(me.z<-38||stageTime>16))vibrate()
        if(buzz>=0&&clock-buzz>14)vibrate()
        break
      case 3:
        if(stageTime>4&&(me.z<-88||stageTime>20)&&quiet())memo()
        break
      case 4:
        if(stageTime>3&&(me.z<-148||stageTime>32)&&quiet())announce()
        break
    }
  }
  function vibrate(){
    buzz=clock
    audio.note(170,0,.11,.42,'square');audio.note(170,.18,.11,.42,'square')
  }

  // ------------------------------------------------------------ Mateo's messages
  let messages=null
  function readMessages(){
    mode='phone';buzz=-1
    messages={i:0,left:0,memo:{take:0,listen:0,played:0,tap:0,off:0}}
    walk.phone=messages.memo
    phoneBox.replaceChildren()
    add(phoneBox,'header','Mateo')
    phoneBox.classList.add('shown')
    nextMessage()
  }
  function nextMessage(){
    const text=script.messages[messages.i]
    if(text===undefined){
      messages.closing=0
      phoneBox.classList.remove('shown')
      return
    }
    const [who,body]=split(text)
    const mine=who==='Cecilia'
    const bubble=add(phoneBox,'p',body,mine?'mine':'theirs')
    messageText(bubble,body)
    if(mine)audio.note(990,0,.05,.12,'triangle')
    else audio.note(1320,0,.07,.16)
    audio.dialogue.speak(who,body)
    messages.left=reading(body)+.6
    messages.i++
    const keep=phoneBox.querySelectorAll('p')
    if(keep.length>3)keep[0].remove()
  }
  function phone(dt){
    if(!messages)return
    const m=messages.memo
    if(messages.closing!=null){
      messages.closing+=dt
      m.take=1-ease(messages.closing/.8)
      if(messages.closing>=.85){walk.phone=null;messages=null;mode='free';advance()}
      return
    }
    m.take=min(1,m.take+dt*1.4)
    messages.left-=dt
    if(messages.left<=0)nextMessage()
  }

  // ------------------------------------------------------------ the voice note
  let memoGame=null,memoTime=0
  function memo(){
    mode='memo';memoTime=0
    ride.classList.add('cinema','memo')
    line.classList.remove('shown');prompt.hidden=true
    memoGame=voicenote(()=>{
      memoGame=null
      story.replaceChildren()
      ride.classList.remove('cinema','memo')
      scene.memo=null
      audio.music.level(s.music*.55)
      mode='free'
      say([script.memo],advance)
      busy=true
    })
  }

  // ------------------------------------------------------------ the announcement
  function announce(){
    busy=true
    audio.note(640,0,.68,.26);audio.note(512,.5,.8,.22)
    const sign=add(ride,'div','NOCTURNO 026 · SAINTE-LYRE · 20:40 · VÍA 7','boardSign')
    sign.id='boardSign';add(sign,'small','●  Salida inminente')
    say(script.announcement,advance)
  }

  // ------------------------------------------------------------ conversations
  let talk=null
  const people=Object.fromEntries(script.people.map(p=>[p.id,p]))
  function interact(){
    if(mode==='talk'){talk?.step?.();return}
    if(mode!=='free')return
    if(near?.kind==='messages')return readMessages()
    if(near?.kind==='door')return board()
    if(near?.kind==='person')return converse(near.who)
  }
  function converse(who){
    const person=people[who.id]
    const first=!saved.talked.includes(who.id)
    mode='talk'
    talk={who,person,queue:[...(first?person.lines:[person.after])],speaker:null,first}
    walk.talking=true
    walk.attend[who.id]??={near:1}
    walk.attend[who.id].talk=!who.watch
    prompt.hidden=true
    talkBox.classList.add('shown')
    showTalk()
  }
  function showTalk(){
    talkBox.replaceChildren()
    const item=talk.queue.shift()
    if(item===undefined)return endTalk()
    if(typeof item==='object'){
      add(talkBox,'b','Cecilia')
      const options=add(talkBox,'div','','walkChoices')
      item.choose.forEach((label,i)=>button(options,(i+1)+'  '+label,()=>{
        talk.queue.unshift(...item.then[i])
        showTalk()
      }))
      talk.step=null
      talk.choose=i=>options.children[i]?.click()
      setSpeaker('me')
      return
    }
    talk.choose=null
    const [who,text]=split(item)
    const thinking=who==='Cecilia · Piensa'
    add(talkBox,'b',thinking?'Cecilia piensa':who,thinking?'thought':'')
    const said=add(talkBox,'p',text,thinking?'thinking':'')
    messageText(said,text)
    audio.dialogue.speak(who,text)
    const go=button(talkBox,talk.queue.length?'Siguiente ▸':'Terminar ✓',showTalk,'walkNext')
    talk.step=()=>go.click()
    setSpeaker(who.startsWith('Cecilia')?'me':'them')
  }
  function setSpeaker(who){
    if(talk.speaker!==who)walk.view.cut=true
    talk.speaker=who
    const a=walk.attend[talk.who.id]
    if(a)a.speaking=who==='them'
  }
  function endTalk(){
    const {who,first}=talk
    if(first&&!who.watch)saved.talked.push(who.id)
    if(first&&who.watch)saved.talked.push(who.id)
    const a=walk.attend[who.id]
    if(a){a.talk=false;a.speaking=false}
    talk=null;walk.talking=false;mode='free'
    talkBox.classList.remove('shown')
    walk.view.cut=true
    store()
  }

  // ------------------------------------------------------------ boarding
  // She walks to the foot of the steps, turns to the door and climbs. The film takes over
  // with the conductor's hand once she is on the steps.
  let leaving=false,boarding=null
  const foot={x:.8,z:door.z}
  function board(){
    if(leaving)return
    leaving=true
    mode='board'
    boarding={phase:'walk'}
    walk.view.cut=true
    held.clear();run=false
    queue.length=0;current=null
    line.classList.remove('shown')
    prompt.hidden=true
    saved.x=door.x;saved.z=door.z
    save()
  }
  function climb(dt){
    const b=boarding
    if(b.phase==='walk'){
      const dx=foot.x-me.x,dz=foot.z-me.z,d=hypot(dx,dz)
      const want=atan2(dx,dz),diff=wrap(want-me.yaw)
      const turn=clamp(diff,-5*dt,5*dt)
      me.yaw=wrap(me.yaw+turn);me.turn=turn/max(dt,1e-3)
      me.speed=approach(me.speed,WALK*min(1,.3+d/.9)*(1-.6*min(1,abs(diff)/1.2)),5,dt)
      const step=min(me.speed*dt,d)
      if(d>1e-4){me.x+=dx/d*step;me.z+=dz/d*step}
      if(d<.04)b.phase='turn'
    }else if(b.phase==='turn'){
      me.speed=approach(me.speed,0,9,dt)
      const diff=wrap(-PI/2-me.yaw)
      const turn=clamp(diff,-3.5*dt,3.5*dt)
      me.yaw=wrap(me.yaw+turn);me.turn=turn/max(dt,1e-3)
      if(abs(diff)<.03&&me.speed<.05){b.phase='climb';me.speed=0;me.turn=0;walk.climb=0}
    }else{
      walk.climb+=dt
      if(walk.climb>2.25&&!b.done){b.done=true;next()}
    }
  }

  // ------------------------------------------------------------ movement
  const cam={yaw:me.yaw,pitch:.16,dist:3.1}
  let mode='free',intro=saved.stage===0&&saved.z>7?1:0
  let near=null
  function input(){
    if(mode==='talk'||mode==='memo')return [0,0]
    let ix=(held.has('right')?1:0)-(held.has('left')?1:0)
    let iy=(held.has('up')?1:0)-(held.has('down')?1:0)
    if(stickId!=null){ix=stickVec[0];iy=stickVec[1]}
    const m=hypot(ix,iy)
    return m>1?[ix/m,iy/m]:[ix,iy]
  }
  // Two people and a wall can close round her. If she keeps trying to leave and cannot,
  // the travellers let her through until she is clear of all of them.
  let contacts=0,yielding=false,tight=false,trying=0,mark=[0,0]
  function collide(dt){
    contacts=0
    for(const p of pillars)push(p.x,p.z,p.r,dt)
    let among=false
    for(const spot of walk.spots||[]){
      if(!yielding)push(spot.x,spot.z,spot.r,dt)
      else if(hypot(me.x-spot.x,me.z-spot.z)<spot.r+RADIUS+.12)among=true
    }
    if(!among)yielding=false
    for(const b of benches){
      if(me.z<b.z0-RADIUS||me.z>b.z1+RADIUS||me.x<b.x0-RADIUS||me.x>b.x1+RADIUS)continue
      const px=clamp(me.x,b.x0,b.x1),pz=clamp(me.z,b.z0,b.z1)
      const dx=me.x-px,dz=me.z-pz,d=hypot(dx,dz)
      if(d<RADIUS){
        contacts++
        if(d>1e-4){me.x=px+dx/d*RADIUS;me.z=pz+dz/d*RADIUS}
        else me.x=b.x0-RADIUS
      }
    }
  }
  function push(x,z,r,dt){
    const dx=me.x-x,dz=me.z-z,d=hypot(dx,dz),limit=r+RADIUS
    if(d<limit&&d>1e-4){
      contacts++
      me.x=x+dx/d*limit;me.z=z+dz/d*limit
      // Head-on into someone: step round them, towards the middle of the platform.
      const tx=-dz/d,tz=dx/d,along=tx*sin(me.yaw)+tz*cos(me.yaw)
      if(abs(along)<.35&&me.speed>.2){
        const sign=abs(along)>.03?Math.sign(along):Math.sign(tx*(4.6-me.x))||1
        const nudge=me.speed*dt*.6
        me.x+=tx*sign*nudge;me.z+=tz*sign*nudge
      }
    }
  }
  function move(dt){
    if(mode==='board')return climb(dt)
    const [ix,iy]=input()
    const mag=hypot(ix,iy)
    const jog=(run||stickId!=null&&mag>.94)&&mode==='free'
    let target=0
    if(mag>.08){
      const c=cam.yaw
      const dx=sin(c)*iy-cos(c)*ix,dz=cos(c)*iy+sin(c)*ix
      const want=atan2(dx,dz)
      const diff=wrap(want-me.yaw)
      // A sharp turn from standing: turn first, then walk.
      const pivot=me.speed<.5&&abs(diff)>1.7
      const rate=me.speed<.6?7.5:4.6-1.6*(me.speed/RUN)
      const turn=clamp(diff,-rate*dt,rate*dt)
      me.yaw=wrap(me.yaw+turn)
      me.turn=turn/max(dt,1e-3)
      target=pivot?0:mag*(jog?RUN:WALK)*(mode==='phone'?.55:1)*(1-.5*min(1,abs(diff)/1.6))
    }else{
      me.turn=approach(me.turn,0,10,dt)
    }
    me.speed=approach(me.speed,target,target>me.speed?2.2:4.4,dt)
    if(me.speed<.01)me.speed=0
    const fx=sin(me.yaw),fz=cos(me.yaw)
    const ox=me.x,oz=me.z
    me.x+=fx*me.speed*dt;me.z+=fz*me.speed*dt
    collide(dt)
    // The edges of the platform, each with its own thought the first time.
    if(me.x<bounds.edge){me.x=bounds.edge;if(fx<-.3&&me.speed>.3)remark('edge',script.edge,22)}
    if(me.x>bounds.wall){me.x=bounds.wall;contacts++}
    if(me.z>bounds.back){
      me.z=bounds.back
      if(fz>.3&&me.speed>.2){
        if(!saved.doubt){saved.doubt=true;cooldown.back=clock+12;say(script.doubt);store()}
        else remark('back',script.back,12)
      }
    }
    if(me.z<bounds.far){me.z=bounds.far;if(fz<-.3&&me.speed>.2)remark('far',[script.far],20)}
    // A blocked step must not keep her walking into the wall.
    const moved=hypot(me.x-ox,me.z-oz)
    if(mag<=.08||mode!=='free'||!trying){trying=mag>.08?1e-6:0;tight=false;mark=[me.x,me.z]}
    else{
      tight||=contacts>1
      if((trying+=dt)>.7){
        if(tight&&hypot(me.x-mark[0],me.z-mark[1])<.3)yielding=true
        trying=0
      }
    }
    if(me.speed>0&&moved<me.speed*dt*.35)me.speed=approach(me.speed,moved/dt,8,dt)
  }
  let remarkIndex={edge:0,back:0,far:0}
  function remark(kind,lines,wait){
    if(clock<cooldown[kind]||!quiet())return
    cooldown[kind]=clock+wait
    say([lines[remarkIndex[kind]++%lines.length]])
  }

  // ------------------------------------------------------------ who is close
  function surroundings(dt){
    near=null
    let best=Infinity,look=null,lookBest=3.6
    const fx=sin(me.yaw),fz=cos(me.yaw)
    for(const who of walk.talkers||[]){
      const dx=who.x-me.x,dz=who.z-me.z,d=hypot(dx,dz)
      const a=walk.attend[who.id]??={near:0}
      a.near=approach(a.near,d<4.2&&!who.watch?1:0,3,dt)
      if(d<lookBest&&(dx*fx+dz*fz)/d>-.1){lookBest=d;look=[who.x,who.head,who.z]}
      const facing=(dx*fx+dz*fz)/max(d,1e-3)
      const range=who.watch?3.4:2.1
      if(d<range&&facing>.25&&d<best){best=d;near={kind:'person',who}}
    }
    if(mode==='free'&&saved.stage===2&&buzz>=0)near={kind:'messages'}
    const atDoor=hypot(me.x-door.x,me.z-door.z)
    if(saved.stage>=5&&atDoor<2.6){
      if(!saved.doubt){
        if(quiet()){saved.doubt=true;say(script.doubt);store()}
      }else if(quiet()&&atDoor<1.7)near={kind:'door'}
    }
    if(mode==='talk'){
      const w=talk.who
      walk.look=[w.x,w.head,w.z]
    }else if(mode==='free')walk.look=look
    else walk.look=null
    prompt.hidden=!near||mode!=='free'
    if(near){
      const label=near.kind==='messages'?'📱  Leer el mensaje de Mateo':near.kind==='door'?'Subir al coche 01'
        :people[near.who.id].verb+'  ·  '+people[near.who.id].name
      const text=(coarse?'':'E  ·  ')+label
      if(prompt.textContent!==text)prompt.textContent=text
      // A two-line thought on a short screen reaches the prompt's height: lift it above the line.
      const top=line.classList.contains('shown')?line.getBoundingClientRect().top:Infinity
      const lift=Math.max(0,hud.clientHeight-top+14)
      const bottom=lift>.2*hud.clientHeight?lift+'px':''
      if(prompt.style.bottom!==bottom)prompt.style.bottom=bottom
    }
  }

  // ------------------------------------------------------------ the camera
  function camera(dt){
    const v=walk.view
    let from,at,fov=48
    const fx=sin(me.yaw),fz=cos(me.yaw),rx=-cos(me.yaw),rz=sin(me.yaw)
    if(mode==='board'){
      // In profile from the locomotive side: her face, the lit door, the hand she lifts.
      from=[.42,1.4,door.z-2.6]
      at=[.66,1.2+.18*ease((walk.climb??0)/2),door.z+.1]
      fov=44
    }else if(mode==='memo'){
      // The framing of the voice note, around her wherever she stands.
      const m=scene.memo||{take:0}
      memoTime+=dt
      const wide=ease((innerWidth/innerHeight-1.15)/.19)
      const close=m.take
      const d=1.88-.52*close-.09*ease(memoTime/6)+.11*(1-wide)
      const a=.64*d,b=.77*d
      from=[me.x+rx*a+fx*b,1.51,me.z+rz*a+fz*b]
      at=[me.x-rx*.29*wide+fx*.23*wide,1.24+.185*close-.13*(1-wide),me.z-rz*.29*wide+fz*.23*wide]
    }else if(mode==='talk'){
      const w=talk.who
      const dx=w.x-me.x,dz=w.z-me.z,d=max(.5,hypot(dx,dz))
      const ux=dx/d,uz=dz/d,px=-uz,pz=ux
      if(w.watch){
        from=[me.x-ux*1.6+px*.7,1.72,me.z-uz*1.6+pz*.7]
        at=[w.x,1.35,w.z]
        fov=40
      }else if(talk.speaker==='them'){
        // Over Cecilia's shoulder, on her side of the line.
        from=[me.x-ux*1.25+px*.62,1.62,me.z-uz*1.25+pz*.62]
        at=[w.x,w.head-.08,w.z]
        fov=34
      }else{
        from=[w.x+ux*1.25+px*.62,max(1.25,min(1.66,w.head+.12)),w.z+uz*1.25+pz*.62]
        at=[me.x,1.45,me.z]
        fov=34
      }
    }else{
      // Behind and over her right shoulder. It eases back behind her when she walks.
      if(clock-manual>1.8&&me.speed>.35)cam.yaw=wrap(cam.yaw+wrap(me.yaw-cam.yaw)*(1-Math.exp(-dt*(.6+.5*me.speed))))
      const reading=mode==='phone'
      const dist=reading?2.1:cam.dist+.6*(me.speed/RUN)
      const pitch=reading?.24:cam.pitch
      const cx=sin(cam.yaw),cz=cos(cam.yaw),sx=-cos(cam.yaw),sz=sin(cam.yaw)
      const shoulder=reading?.42:.36
      const tx=me.x+sx*shoulder+cx*.4,tz=me.z+sz*shoulder+cz*.4,ty=reading?1.38:1.42
      from=[tx-cx*dist*cos(pitch),ty+dist*sin(pitch)+.12,tz-cz*dist*cos(pitch)]
      at=[tx,ty,tz]
      fov=reading?42:50+6*ease((me.speed-WALK)/(RUN-WALK))
    }
    // Keep the camera over the platform and clear of the canopy columns.
    from[0]=clamp(from[0],.15,9.1)
    for(const p of pillars){
      const dx=from[0]-p.x,dz=from[2]-p.z,d=hypot(dx,dz)
      if(d<.55&&d>1e-4){from[0]=p.x+dx/d*.55;from[2]=p.z+dz/d*.55}
    }
    if(intro>0){
      // Hand over from the opening crane.
      const k=ease(intro)
      from=from.map((x,i)=>x+(opening.from[i]-x)*k)
      at=at.map((x,i)=>x+(opening.at[i]-x)*k)
      intro=max(0,intro-dt/2.4)
    }
    if(v.cut){v.cut=false;v.from=[...from];v.at=[...at];v.fov=fov}
    else{
      const rate=mode==='free'||mode==='phone'?7:mode==='board'?2.2:3
      for(let i=0;i<3;i++){
        v.from[i]=approach(v.from[i],from[i],rate,dt)
        v.at[i]=approach(v.at[i],at[i],rate+2,dt)
      }
      v.fov=approach(v.fov,fov,3,dt)
    }
  }

  // ------------------------------------------------------------ frame
  let storeTime=0
  function store(){
    saved.x=me.x;saved.z=me.z;saved.yaw=me.yaw
    save()
  }
  function face(dt){
    if(mode!=='talk')return
    const w=talk.who
    const want=atan2(w.x-me.x,w.z-me.z)
    const diff=wrap(want-me.yaw)
    const turn=clamp(diff,-3*dt,3*dt)
    me.yaw=wrap(me.yaw+turn)
    me.turn=turn/max(dt,1e-3)
  }
  function tick(raw){
    const dt=min(raw,.1)
    clock+=dt
    if(memoGame){memoGame.tick(dt)}
    help.classList.toggle('gone',clock>9||mode!=='free')
    move(dt)
    face(dt)
    phone(dt)
    stages(dt)
    subtitles(dt)
    surroundings(dt)
    camera(dt)
    Object.assign(walk,{x:me.x,z:me.z,yaw:me.yaw,speed:me.speed,turn:me.turn})
    storeTime+=dt
    if(storeTime>2.5&&mode==='free'){storeTime=0;store()}
  }
  return {
    tick,
    press(key){
      const k=key.toLowerCase()
      if(mode==='memo')return memoGame?.press(key)??false
      if(keys[k]){held.add(keys[k]);return true}
      if(k==='shift'){run=true;return true}
      if(mode==='talk'&&talk?.choose&&['1','2','3'].includes(k)){talk.choose(+k-1);return true}
      if(['e','enter',' '].includes(k)){interact();return true}
      return false
    },
    release(key){
      if(key===undefined){held.clear();run=false;return}
      const k=key.toLowerCase()
      if(keys[k])held.delete(keys[k])
      if(k==='shift')run=false
    },
    dispose(){
      ride.removeEventListener('pointerdown',down)
      ride.removeEventListener('pointermove',moveP)
      ride.removeEventListener('pointerup',up)
      ride.removeEventListener('pointercancel',up)
      ride.classList.remove('walking','cinema','memo')
      hud.remove()
      scene.walk=null
      if(!leaving)store()
    }
  }

  // Without WebGL the same script plays as cards, in order.
  function flat(){
    const steps=[script.start,...script.thoughts,...script.messages,'memo',script.memo,...script.announcement,...script.doubt]
    let i=0,sub=null
    function show(){
      sub=null
      const item=steps[i++]
      if(item===undefined)return next()
      if(item==='memo'){sub=voicenote(show);return}
      const [who,text]=split(item)
      const card=panel(who,text,'dialogue'+(who==='Cecilia · Piensa'?' thinking':''))
      audio.dialogue.speak(who,text)
      button(card,'Siguiente →',show,'advance')
    }
    show()
    return {tick:dt=>sub?.tick(dt),press:k=>sub?.press(k)??false}
  }
}
