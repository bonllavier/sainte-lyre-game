import {translated,subtitle} from './lastLeg.js'
import {messageText} from './emote.js'
import {lyrics,fullLength,draftLength,phraseLength,glassLength,presence} from './song.js'
import {epilogue,rainMelons} from './epilogue.js'
import {flood} from './thendones.js'
import {seen,grandmaMemory,chorus} from './story.js'
import {morning} from './morning.js'

export const sequence=['llegada','amigo','banco','calle','caja','end']
export function timed(seconds,frame,end){
  let elapsed=0
  frame(0)
  return {press:()=>false,tick(dt){
    elapsed+=dt
    frame(Math.min(seconds,elapsed))
    if(elapsed>=seconds)end()
  }}
}
export function slowText(card,text,advance,minimum=1.5){
  const p=card.querySelector('p')
  advance.disabled=true
  const show=()=>{p.textContent=text}
  let revealed=false
  p.onclick=()=>{show();revealed=true}
  return timed(Math.max(minimum,text.length*.047),t=>{
    if(!revealed)p.textContent=text.slice(0,Math.ceil(t/.047))
    advance.disabled=t<minimum
    advance.style.visibility=advance.disabled?'hidden':'visible'
  },show)
}
export function direction({s,p,part,story,scene,add,audio,sound,base,background,next}){
  const i=s.line,id=p.id,type=part.type,view=document.getElementById('view')
  const at=kind=>p.lines.findIndex(x=>x.type===kind)
  function image(name){
    background(name)
    view.dataset.image=name||''
  }
  if(id==='llegada'){
    image(i<3?'llegada':i<6?'puerta':'cartel')
    if(i<2)view.classList.add('windowPane')
    if(i===2)view.classList.add('valleyWide')
    if(i===6||i===7)add(view,'div','SAINTE-LYRE  ·  1 086 m','stationSign')
    audio.tunnel(false,i>=3)
    if(i===3)audio.hiss(1.5)
  }
  if(id==='amigo')image('cartel')
  if(id==='banco'){
    const returnAt=p.lines.length-2
    if(scene&&i>=returnAt){
      image(null);scene.film={type:'bench',sat:true,wrap:true,still:i>returnAt}
    }else if(i<at('reveal')||scene&&type==='reveal'){
      if(scene){image(null);scene.film={type:'bench',sat:true,reveal:type==='reveal'}}
      else image('sainte-lyre')
    }else{
      const memoryAt=p.lines.indexOf(grandmaMemory)
      image(memoryAt>=0&&i>=memoryAt?'banco':'banco-encuentro')
      const mist=add(view,'div','','breath38')
      mist.style.left='calc(50% - max(10vw,18vh))';mist.style.top='calc(50% - max(5vw,9vh))'
    }
  }
  if(id==='calle')image('calle')
  if(id==='caja'){
    const finish=at('complete'),motif=at('motif'),send=at('sendnote')
    const green=p.lines.findIndex(x=>x.color==='green')
    const cue=prefix=>p.lines.findIndex(l=>l.startsWith?.(prefix))
    const launch=cue('Taller|Mateo lanza'),whistle=cue('Taller|A lo lejos pita')
    const rack=cue('Taller|En una estantería'),drawer=cue('Taller|En un cajón')
    const summer=cue('Mateo|(señala la foto'),top=cue('Taller|Al lado, envuelto')
    const cylinders=cue('Cecilia|¿Y los treinta'),dawn=cue('Taller · 06:00|')
    const red=i>=at('signal')&&i<at('tears')
    let shot='taller'
    if(i>=drawer&&i<summer||i>=top&&i<cylinders||i>=cue('Taller|Mateo desenvuelve')&&i<launch)shot='cajon'
    if(red||(i>=green&&i<finish&&shot!=='cajon'))shot='junto-al-fuego'
    if(red)view.classList.add('redSignal')
    if(i===finish)shot='canto'
    if(i>finish&&i<whistle)shot='silla-vacia'
    if(i>=cue('Taller|Sobre la mesa se termina')&&i<cue('Mateo|¿La conocías'))shot='revelado'
    if(i>=whistle&&i<cue('Taller|En la mesa, el móvil')){
      shot='gorra'
      if(i>whistle)view.classList.add('greenSignal')
    }
    if(type==='farewell')shot='despedida'
    if(i>=dawn&&i<=at('postcards'))shot='amanecer'
    const moon=cue('Cecilia|Sal al patio'),outside=cue('Sainte-Lyre · 08:15|')
    if(scene&&type==='compose')setTimeout(()=>scene.warm('patio'),500)
    // Nothing moves while she waits for the two blue ticks: the best moment to build the morning.
    if(scene&&(i===send+2||type==='farewell'))setTimeout(()=>scene.warm('dawn'),i===send+2?250:2500)
    if(i>=moon&&i<=moon+4&&scene){image(null);scene.roll('moon')}
    else if(i>=outside&&i<=at('postcards')){
      if(scene)image(null)
      else{image('sainte-lyre');view.classList.add('morningLight')}
      const film=morning({s,part,scene,story,add,audio,sound,next,stage:i-outside})
      if(film)return film
    }else
    image(shot)
    if(i===at('paper')-1)add(view,'div','Reservado · 12','reserved38')
    if(i===cue('Taller|Clavada encima')||i>=summer&&i<top)view.classList.add('pin')
    if(i===drawer)view.classList.add('fluteDetail')
    if(i===cue('Taller|En la pared')||i===top)view.classList.add('closeDetail')
    const shelf=i===rack||i>=cylinders&&i<cue('Mateo|De chico')
    if(scene&&(shelf||i>=motif-1&&i<=motif+3)){
      image(null)
      scene.film={type:shelf?'rack':'box',t:0,playing:type==='motif'}
    }
    audio.drone(i>=launch&&i<=finish)
    if(i>launch&&i<finish)view.classList.add('faintSleeve')
    if(i===whistle){audio.note(520,0,2.3,.19);audio.note(698,.07,2,.09)}
    if(i>send&&i<=send+4){
      const badge=add(view,'div',i<=send+2?'Abuelita ❤️   ·   0:35   ✓✓':'Abuelita ❤️   ▸  ▏▎▏▐ ▏▎▏▐  0:05','receipt')
      if(i===send+2)story.replaceChildren()
      if(i===send+2)return timed(4,t=>{if(t>=3)badge.style.color='#69c7ff'},next)
      if(i===send+3)audio.note(830)
      if(i===send+4)audio.voice('abuela8')
    }
    if(['block','signal','tears','flood','sendnote','postcards','thanks'].includes(type))
      return epilogue({scene,s,part,story,view,add,audio,base,next,image})
  }
  // The music leaves before this line. Only the note that Cecilia never reached.
  if(id==='banco'&&typeof part==='string'&&part.includes('Hasta esta noche, no.')){
    for(const n of [293.66,440,587.33])audio.note(n,0,2.4,.16)
  }
  if(type==='pause'){
    story.replaceChildren()
    return timed(part.seconds,()=>{},next)
  }
  if(part.approach){
    story.replaceChildren()
    sound(null)
    audio.song('quai',s);audio.wind(true)
    if(scene){image(null);scene.film={type:'bench',t:0,duration:part.seconds}}
    else image('sainte-lyre')
    const c=add(story,'article','','caption')
    const words=add(c,'p','Caminar hacia el banco')
    const walk=add(c,'button','Avanzar','advance')
    const duration=part.seconds
    let moving=false,elapsed=0,seating=false
    walk.onclick=()=>{
      if(elapsed>=duration){
        audio.wind(false)
        if(!scene||matchMedia('(prefers-reduced-motion: reduce)').matches){next();return}
        seating=true
        scene.film={type:'bench',sat:true,enter:true,t:0}
        walk.disabled=true
        c.hidden=true
        return
      }
      moving=!moving
      walk.textContent=moving?'Detenerse':'Avanzar'
    }
    return {press:k=>{if(k!=='ArrowUp')return false;walk.click();return true},tick(dt){
      if(seating){
        const film=scene.film,prev=film.t
        film.t+=Math.min(.32,dt)
        for(const at of [.22,.81,1.34])if(prev<at&&film.t>=at)audio.steps(-.13)
        if(film.t>=3.36)next()
        return
      }
      if(!moving)return
      const prev=elapsed
      elapsed=Math.min(duration,elapsed+dt)
      if(scene)scene.film.t=elapsed
      if(Math.floor(prev*1.55)!==Math.floor(elapsed*1.55))audio.steps(.18*Math.sin(elapsed*5))
      words.textContent=elapsed>=duration?'Que personne ne reste sur le quai.\nQue nadie se quede en el andén.':part.words[elapsed<13?0:elapsed<27?1:2].split('|')[1]
      if(elapsed===duration){moving=false;walk.textContent='Sentarse a su lado'}
    }}
  }
  if(['walkFilm','street','steps'].includes(type)){
    story.replaceChildren()
    const walk=type==='walkFilm',street=type==='street'
    if(!street){
      if(scene){scene.film={type,t:0};image(null)}
      else image(walk?'anden-zurich':'cartel')
    }
    if(walk){sound(null);audio.wind(true);audio.hiss()}
    if(street){audio.wind(true);audio.stopSong();view.classList.add('street')}
    const times=walk?[3,7,13,20,29,32,35,38,45,48,52,59,68]:[2,6,9,13,21,24,27,34,39]
    const caption=add(story,'article','','caption subtitleFilm')
    let prev=-1,sec=-1
    return timed(part.seconds,t=>{
      if(street&&scene&&t>=17&&!scene.film){
        image(null)
        scene.film={type:'town'}
      }
      if(scene?.film)scene.film.t=t
      if(sec!==Math.floor(t)){
        sec=Math.floor(t)
        if(walk&&t<63||street&&t<36||type==='steps'&&t>1&&t<4)audio.steps(.26*Math.sin(t))
        if(walk&&[4,43].includes(sec))audio.giggle(-.28)
        if(walk&&[8,29,54].includes(sec))audio.hiss(.48)
        if(street&&[1,14,27].includes(sec))audio.note(387,0,3,.16)
      }
      const k=times.filter(v=>v<=t).length-1
      if(k!==prev){
        prev=k
        if(walk&&k===2){sound('puente');audio.music.level(s.music*.23)}
        if(walk&&k===11)sound(null)
        const msg=part.words?.[k]
        caption.hidden=!msg
        caption.replaceChildren()
        if(msg){
          const [who,line]=msg.split('|')
          const [text,original]=translated(line,who)
          audio.dialogue.speak(who,text)
          add(caption,'b',who);add(caption,'p',text);subtitle(caption,original)
        }
      }
    },()=>{if(scene)scene.film=null;audio.wind(false);next()})
  }
  if(id==='caja'&&type==='motif'){
    audio.song('box',s)
    story.replaceChildren()
    view.classList.add('winding')
    return timed(draftLength,t=>{if(scene?.film)scene.film.t=t},next)
  }
  if(type==='complete'){
    story.replaceChildren()
    // Use the audio clock once the sample bank has loaded. Muted games use frame time.
    let ready=false,elapsed
    const play=(offset=0)=>audio.song('finale',s,false,offset).then(clock=>{
      elapsed=clock
      ready=true
      if(offset&&caption.isConnected)audio.bells()
    })
    // Preload the cuts so a slow connection cannot reveal them a verse late.
    for(const name of ['revelado','junto-al-fuego','silla-vacia'])new Image().src=base+name+'.webp'
    const empty=add(view,'div','','chairAfter')
    const seated=add(view,'div','','chairBefore')
    empty.style.opacity=seated.style.opacity=0
    const memories=['parada','dibujo',s.photos.tercera||s.photos.pagina||'interior','chat',...s.aurora.slice(0,3).map(a=>a.src)]
    const caption=add(story,'div','','songLines'),quote=add(caption,'small'),lyric=add(caption,'p')
    play()
    let last=null,t=0,halted=false,resumed=false,waited=0,hold=null,fill,held=0,input=null
    // Six in the evening behind the glass. It thaws with the question, the light crosses the
    // room while she holds the note, and the snow comes back when she sings.
    const holding=scene?4.6:1.8
    let film=null,melt=0,after=0
    const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
    function patio(dt){
      if(!film)return
      if(resumed){
        after+=dt
        film.near=after<1.1;film.singing=true
        film.melt=after<1.1?1:1-ease((after-1.1)/1.5)
        film.k=after<1.1?1:Math.max(.2,1-ease((after-1.1)/1.2))
        return
      }
      melt=ease((waited-2.6)/3)
      film.k=held/holding
      film.melt=melt*(.6+.4*ease(film.k*2.4))
      film.near=film.k>.64
    }
    const clear=()=>view.querySelectorAll('.memory').forEach(card=>card.remove())
    function begin(key){
      if(!hold||input!==null)return false
      input=key
      return true
    }
    function release(key){
      if(!hold||key!=null&&key!==input)return
      input=null
    }
    function holdOn(){
      hold=add(caption,'button','','shutter holdSing')
      fill=add(hold,'i')
      add(hold,'span','Mantén pulsado para seguir cantando')
      hold.onpointerdown=e=>{
        e.preventDefault()
        if(e.button===0&&begin(e.pointerId))hold.setPointerCapture(e.pointerId)
      }
      hold.onpointerup=hold.onpointercancel=hold.onlostpointercapture=e=>release(e.pointerId)
      hold.focus({preventScroll:true})
    }
    return {release,press:k=>[' ','Enter','ArrowUp'].includes(k)&&begin(k),tick(dt){
      if(halted&&!resumed){
        waited+=Math.min(dt,.1)
        patio(dt)
        if(waited>=3&&!lyric.textContent)lyric.textContent='«¿Y luego, hijita?»'
        if(waited>=(film?6.4:4.8)&&!hold)holdOn()
        if(hold&&input===null&&held){
          // Letting go is not a mistake. The light walks back as slowly as it came.
          held=Math.max(0,held-dt*1.2)
          fill.style.transform='scaleX('+held/holding+')'
        }
        if(input!==null){
          held+=Math.min(dt,.1)
          fill.style.transform='scaleX('+Math.min(1,held/holding)+')'
          if(held>=holding){
            resumed=true
            hold.remove();hold=null
            caption.classList.remove('halted')
            lyric.textContent=''
            ready=false
            play(draftLength)
          }
        }
        return
      }
      if(resumed)patio(Math.min(dt,.1))
      if(!ready)return
      t=Math.max(t,elapsed?.()??t+dt)
      if(!halted&&t>=draftLength){
        halted=true;t=draftLength
        audio.stopSong()
        clear()
        quote.textContent=lyric.textContent=''
        caption.classList.add('halted')
        if(scene){
          image(null)
          film=scene.roll('patio')
          document.getElementById('ride').classList.add('wordless')
          Object.assign(film,{k:0,melt:0,near:false,singing:false})
        }
        return
      }
      const verse=Math.floor(t/phraseLength)
      // The next phrase belongs to the room again: three of them round the stove.
      if(film&&t>=3*phraseLength){film=null;scene.film=null;image('canto');document.getElementById('ride').classList.remove('wordless')}
      const k=verse<4?Math.floor(2*t/phraseLength)-1:verse+3
      if(verse>=7){
        empty.style.opacity=1
        seated.style.opacity=presence(t)
        if(t>=fullLength){audio.drone(false);next();return}
      }
      if(last===k)return
      last=k
      lyric.textContent=verse===2&&!resumed?'súbela al tren…':lyrics[verse]||''
      if(verse>=4){
        clear()
        quote.textContent=chorus[verse-4]||''
        if(verse===5){
          // The print appears on the left while Odenht is still there on the right.
          const card=add(view,'div','','memory developingPhoto')
          const img=add(card,'img')
          img.alt='Cecilia canta con los ojos cerrados. La gorra y el farol ocupan la silla.'
          img.src=base+'revelado.webp'
        }
        return
      }
      const src=memories[k]
      if(!src||film)return
      const card=add(view,'div','','memory')
      if(src==='chat'){
        add(card,'b','Thendones')
        rainMelons(card,add,base)
        for(const m of flood.slice(0,3).map(x=>x.split('|')[1]))messageText(add(card,'p',m),m)
      }else{
        const img=add(card,'img')
        img.src=/^(data:|\/|\.\/)/.test(src)?src:base+src+'.webp'
      }
      const [who,line]=seen[k===6?5:Math.min(k,4)]
      quote.textContent=k===3?'Los Thendones · Aquí estamos.':who+'   ·   '+line
      const cards=view.querySelectorAll('.memory')
      if(cards.length>2)cards[0].remove()
    }}
  }
  if(type==='farewell'){
    audio.stopSong();audio.wind(true,.32)
    story.replaceChildren();image('despedida')
    document.getElementById('ride').classList.add('closing')
    const c=add(story,'article','','caption')
    add(c,'p','Sainte-Lyre · 25 de diciembre · 00:20')
    const skip=add(c,'button','Epílogo →','advance')
    skip.onclick=()=>{audio.wind(false);next()}
    return timed(glassLength,()=>{},skip.onclick)
  }
}
