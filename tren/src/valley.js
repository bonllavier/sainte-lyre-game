import {scripts} from './valleyStory.js'
import grandmother from './abuelita.webp?inline'

function videoCall(view,add){
  const frame=add(view,'div','Abuelita ❤️','callWindow')
  const feed=add(frame,'div','','callFeed')
  const camera=add(feed,'div','','phoneCamera')
  const portrait=add(camera,'img')
  portrait.alt='Abuelita sonríe desde su cama, junto a la ventana.'
  // The low-bandwidth layer shares the exact same crop and camera motion.
  const pixels=add(camera,'canvas')
  pixels.setAttribute('aria-hidden','true')
  pixels.width=pixels.height=34
  portrait.onload=()=>{
    const ctx=pixels.getContext('2d')
    ctx.imageSmoothingQuality='high'
    ctx.drawImage(portrait,0,0,pixels.width,pixels.height)
  }
  portrait.src=grandmother
  return frame
}

const lights=[
  ['papa','Ventana azul',14,53],['comunidad','Casas',31,43],['pasitos','Cocina',54,56],
  ['montana','Refugio',71,29],['llorar','Destello',87,60]
]
const dropAt=scripts.llorar.findIndex(part=>part.cue==='drop')
const pickupAt=scripts.llorar.findIndex(part=>part.cue==='pickup')
// The clouds begin and end on the balcony itself. Only the lines between the film and the
// closing bank of fog belong to the great landscape.
const filmAt=scripts.nubes.findIndex(part=>part.shot==='film')
const outAt=scripts.nubes.findIndex(part=>part.shot==='out')
const backAt=scripts.nubes.findIndex(part=>/señala hacia atrás/.test(part))
const cloudShot=i=>i<backAt?'two':i===backAt?'back':i<backAt+4?'halt':'two'
export function balcony({s,story,save,view,panel,add,button,next,background,audio,scene}){
  const v=s.valley??={id:'balcon',i:0,pct:2}
  let tick,pan,callWindow,mobile
  // On the platform in Zurich she may have met the lady with the thermos.
  const termo=part=>part.options[s.walk?.talked?.includes('termo')?0:1]
  const step=()=>{v.i++;draw()}
  function jump(id,i=0){
    v.id=id;v.i=i;draw()
  }
  // The call is over. The train climbs above the fog and nobody has to press anything.
  function drift(part,i){
    save()
    view.replaceChildren();story.replaceChildren();view.className=''
    pan=callWindow=mobile=null
    document.getElementById('ride').classList.toggle('wordless',part.type==='sky')
    const shot=part.shot||cloudShot(i)
    if(scene){
      scene.balcony=scene.focus=null
      background(null);scene.roll('sky',shot)
    }else background('valle')
    audio.music.duck(.16);audio.wind(true,.2,.5)
    if(part.type==='sky'){
      // Her own four bars, a note at a time, far away.
      const tune=shot==='film'?[[5,78],[7.2,69],[9.6,79],[12,69],[15.5,76],[18,81],[21,78],[25.5,74],[29,69]]:[]
      let time=0,played=0
      tick=dt=>{
        time+=Math.min(dt,.1)
        for(;played<tune.length&&time>=tune[played][0];played++)audio.note(440*2**((tune[played][1]-69)/12),0,2.8,.09)
        if(time>=(scene?part.seconds:Math.min(6,part.seconds)))step()
      }
      return
    }
    if(part.type==='pause'){
      let left=part.seconds
      tick=dt=>{if((left-=dt)<=0)step()}
      return
    }
    const line=part.type==='reply'?termo(part):part
    const [who,text]=line.split('|')
    audio.dialogue.speak(who,text)
    button(panel(who,text,'dialogue'),'Siguiente →',step,'advance')
  }
  function draw(){
    const {id,i}=v,lines=scripts[id],part=lines[i],count=s.lights.length
    tick=null
    audio.dialogue.stop()
    audio.voice()
    if(!part){
      if(id==='salida'){
        delete s.valley;audio.stopSong();audio.wind(false);next();return
      }
      if(id==='abuela'){v.called=true;return jump('nubes')}
      if(id==='nubes')return jump('balcon',scripts.balcon.length-1)
      s.lights.push(id)
      if(s.lights.length===3&&!v.called)return jump('abuela')
      return jump('balcon',scripts.balcon.length-1)
    }
    if(id==='nubes'&&i>=filmAt&&i<=outAt)return drift(part,i)
    // Back on the balcony: the menu returns and the cloud sea can leave the memory.
    document.getElementById('ride').classList.remove('wordless')
    if(scene?.film)scene.film=null
    const map=part.type==='lights',call=id==='abuela',end=id==='salida'
    const inside=id==='balcon'&&i<6
    const glass=end&&i>=7
    const failed=id==='llorar'&&i>pickupAt
    const onFloor=id==='llorar'&&i>=dropAt&&i<pickupAt
    if(id==='balcon'&&i>=13)v.pct=Math.max(3,v.pct)
    if(id==='llorar')v.pct=61
    if(!map&&!end&&!call&&id!=='balcon'&&typeof part==='string'&&part.startsWith('Móvil')){
      const finish=s.lights.includes('llorar')?61+count*7:[24,39,52,61,86][count]
      v.pct=Math.max(v.pct,i===lines.length-1?finish:Math.min(finish-1,v.pct+1))
    }
    if(end)v.pct=i>=5?100:i?97:v.pct
    save()
    const stage={
      id,i,mirror:part==='Cecilia|Ya voy.',buttons:[],push:part.type==='push',knock:glass,open:glass&&i>=10,
      starry:end&&!glass,off:id==='llorar'&&i<15,handle:part.cue==='handle',
      outside:part.cue==='outside',greeting:part.cue==='greet',
      fog:id==='nubes'&&i<filmAt?[.24,.42,.5,.62,.72,.86,1][i]:0,parting:id==='nubes'&&i>outAt,
      guideShot:!map&&((id==='nubes'&&(i===2||i===4))||(id==='balcon'&&i>=8&&i<13)||(call&&i>=19)||part.cue==='greet')
    }
    if(scene){
      scene.focus=inside&&i>=3?'guide':null
      scene.balcony=inside?null:stage
      background(null)
      view.hidden=inside
    }else background(inside?'interior':glass?'cristal-vale':'valle')
    const calling=call&&i<19
    audio.wind(!inside&&!(glass&&i>=10),calling ? .38 : .7,calling ? .09 : .9)
    audio.music.duck(calling ? .32 : 1)
    view.className=scene?'':inside?'':glass?'knock':'valley winter'
    const connected=calling&&i>0
    for(const child of [...view.children]){
      if(child===mobile&&!inside)continue
      if(child===callWindow&&connected)continue
      if(child===pan&&!inside&&!glass)continue
      child.remove()
    }
    story.replaceChildren()
    // Keep a single landscape while the dialogue advances, so the pan is uninterrupted.
    if(!scene&&!inside&&!glass){
      pan??=add(view,'div','','pan35')
      pan.style.backgroundImage=view.style.backgroundImage
      view.style.backgroundImage='none'
      if(!pan.isConnected)view.prepend(pan)
      const point=lights.find(light=>light[0]===id)
      if(point){
        pan.style.transformOrigin=point[2]+'% '+point[3]+'%'
        pan.style.transform='scale(1.31)'
      }else pan.style.transform=''
    }
    const mapButtons=map?document.createDocumentFragment():null
    if(!inside&&!glass){
      if(!scene)add(view,'div','','iron')
      if(end&&!scene)add(view,'div','✦','north')
      lights.forEach(([key,label,x,y])=>{
        if(!map&&(scene||key!==id))return
        if(id==='llorar'&&i<15)return
        const b=map?button(mapButtons,'✦ '+label,()=>jump(key),'beacon'):add(view,'span','✦','beacon lit')
        b.style.left=x+'%';b.style.top=y+'%'
        if(map){b.disabled=s.lights.includes(key);if(b.disabled)b.textContent='✓ '+label}
        b.dataset.light=key
        if(scene)stage.buttons.push(b)
      })
    }
    if(!inside){
      // Keep the phone across dialogue turns. Only the two script cues
      // change its position, including when resuming a saved conversation.
      if(!mobile?.isConnected)mobile=add(view,'div','','upload')
      mobile.textContent=failed?'Sin conexión':end&&i>=18?'1 visualización':v.pct===100?'Subido ✓':(call?'Ⅱ  ':'▂  ')+ 'Video de hoy · '+v.pct+' %'
      add(mobile,'i').style.width=(failed?0:v.pct)+'%'
      mobile.classList.toggle('dropped',onFloor)
    }
    if(map){
      const c=panel('Las luces del valle',v.called?count<5?'Aún puedes mirar otras luces.':'Ya has visto las cinco luces.':'Elige tres luces en el valle.  ·  '+count+' / 3','dialogue valleyHint')
      if(scene)add(story,'div','','valleyLights').append(mapButtons)
      else story.append(mapButtons)
      if(v.called)button(c,'Esperar a que alguien venga',()=>jump('salida'),'advance')
      return
    }
    if(part.type==='answer'){
      if(scene)setTimeout(()=>scene.warm('sky'),700)
      const c=panel('Abuelita ❤️','Videollamada entrante','task incoming')
      button(c,'Contestar',step,'ticket')
      let time=0,ring=-1
      tick=dt=>{
        time+=dt
        if(Math.floor(time/3)!==ring){
          ring=Math.floor(time/3)
          audio.note(660);audio.note(880,.18)
          if(ring===2)add(c,'small','Ella siempre contesta.')
        }
      }
      return
    }
    if(connected){
      // Keep the same video frame across lines, including the instant the signal drops.
      callWindow??=videoCall(view,add)
      callWindow.classList.toggle('weakSignal',i===10||i===11)
      callWindow.classList.toggle('frozen',i>=12)
      callWindow.classList.toggle('greeting',stage.greeting)
    }
    if(part.type==='pause'){
      let left=part.seconds
      tick=dt=>{if((left-=dt)<=0)step()}
      return
    }
    if(id==='nubes'&&i<filmAt&&scene)scene.warm('sky')
    if(!scene&&id==='nubes'){
      const fog=add(view,'div','','valleyFog'+(i>outAt?' parting':''))
      if(i<filmAt)fog.style.opacity=[.3,.45,.55,.65,.75,.85,.92][i]
    }
    if(part.type==='look'){
      // She decides when to look. The upload goes on in her pocket.
      const c=panel('Video de hoy','Sigue subiendo solo, también desde el bolsillo.','task')
      button(c,'Guardar el móvil y mirar',()=>{
        stage.closing=true
        story.replaceChildren();mobile?.classList.add('pocket')
        view.querySelector('.valleyFog')?.classList.add('closing')
        document.getElementById('ride').classList.add('wordless')
        audio.hiss(.3);audio.music.duck(.3)
        let left=4
        tick=dt=>{if((left-=dt)<=0)step()}
      },'ticket')
      return
    }
    if(part.type==='push'||part.type==='retry'){
      const push=part.type==='push'
      const door=push&&!scene?add(view,'div','','latch'):null
      const c=panel(push?'El pestillo':'Video de hoy',push?'Cecilia apoya el hombro en la puerta.':'Se perdió la conexión.',push&&scene?'dialogue':'task')
      button(c,push?'Empujar':'Reintentar',e=>{
        if(!push){audio.note(660);return step()}
        stage.pushed=true;door?.classList.add('pushed');audio.hiss(.34);audio.note(139,0,.48,.6,'triangle')
        e.currentTarget.disabled=true
        let left=1.25
        tick=dt=>{if((left-=dt)<=0)step()}
      })
      return
    }
    const cue=part.cue
    if(cue==='shout')audio.voice('voz')
    if(cue==='cloth')audio.hiss(.36)
    if(['outside','handle','knock','open','drop'].includes(cue)){
      audio.note(160,0,.12,.8,'triangle')
      if(['handle','knock'].includes(cue))audio.note(185,.24,.11,.8,'triangle')
      if(cue==='open'&&!scene)view.classList.add('openingDoor')
    }
    let line=cue?'Balcón|'+part.caption:part.key==='termo'?termo(part):part.type==='reply'?part.options[s[part.key]??2]:part
    if(call&&i===10&&s.dad!==0)line='Abuelita|Tu papá sigue delante de tu computadora. Dice que te la está cuidando.'
    if(end&&s.dad!==0)line=line.replace('me roba la computadora','me pide la contraseña')
    if(end&&!s.lights.includes('pasitos'))line=line.replace(' Una puerta que se abrió una rendija.','').replace('Y yo yendo al gimnasio.','Y nosotras esperando.')
    const [who,text]=line.replace(/Subiendo… \d+ %/,'Subiendo… '+v.pct+' %').split('|')
    if(who==='Abuelita')audio.voice(i===10&&s.dad!==0?'abuelaAlt':'abuela'+lines.slice(0,i).filter(x=>x.startsWith?.('Abuelita|')).length)
    else audio.dialogue.speak(who,text)
    const c=panel(who,text,'dialogue'+(who.includes('Mensaje')?' bubble':''))
    button(c,'Siguiente →',step,'advance')
  }
  draw()
  return {press:()=>false,tick(dt){tick?.(dt)}}
}
