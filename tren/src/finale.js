import {translated,subtitle} from './lastLeg.js'
import {messageText} from './emote.js'
import {lyrics,fullLength,draftLength,phraseLength,glassLength} from './song.js'
import {epilogue,rainMelons} from './epilogue.js'
import {flood} from './thendones.js'
import {seen,grandmaMemory} from './story.js'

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
    }else if(i<at('reveal')){
      if(scene){image(null);scene.film={type:'bench',t:40,sat:true}}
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
    const launch=p.lines.findIndex(l=>l.startsWith?.('Taller|Mateo lanza'))
    const whistle=p.lines.findIndex(l=>l.startsWith?.('Taller|A lo lejos pita'))
    const paper=at('paper')
    // Keep the camera on the seat from the last chord through the unanswered thanks.
    let shot='taller'
    if(i>=4&&i<=9||i>=launch-3&&i<launch)shot='cajon'
    const red=i>=at('signal')&&i<at('tears')
    if(red||(i>=green&&i<finish&&shot!=='cajon'))shot='junto-al-fuego'
    if(red)view.classList.add('redSignal')
    if(i===finish)shot='canto'
    if(i>finish&&i<whistle)shot='silla-vacia'
    if(type==='farewell')shot='despedida'
    image(shot)
    if(i===paper-1)add(view,'div','Reservado · 12','reserved38')
    if(i===2)view.classList.add('pin')
    if([1,4,7].includes(i))view.classList.add('closeDetail')
    if(scene&&([3,10,11,12].includes(i)||i>=motif-1&&i<=motif+3)){
      image(null)
      scene.film={type:i<13?'rack':'box',t:0,playing:type==='motif'}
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
    if(scene){image(null);scene.film={type:'bench',t:0}}
    else image('sainte-lyre')
    const c=add(story,'article','','caption')
    const words=add(c,'p','Caminar hacia el banco')
    const walk=add(c,'button','Avanzar','advance')
    let moving=false,elapsed=0
    walk.onclick=()=>{
      if(elapsed>=40){audio.wind(false);next();return}
      moving=!moving
      walk.textContent=moving?'Detenerse':'Avanzar'
    }
    return {press:k=>{if(k!=='ArrowUp')return false;walk.click();return true},tick(dt){
      if(!moving)return
      const prev=elapsed
      elapsed=Math.min(40,elapsed+dt)
      if(scene)scene.film.t=elapsed
      if(Math.floor(prev*1.55)!==Math.floor(elapsed*1.55))audio.steps(.18*Math.sin(elapsed*5))
      words.textContent=elapsed>=40?'Que personne ne reste sur le quai.\nQue nadie se quede en el andén.':part.words[elapsed<13?0:elapsed<27?1:2].split('|')[1]
      if(elapsed===40){moving=false;walk.textContent='Sentarse a su lado'}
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
      if(street&&t>=34&&view.dataset.image!=='taller-ventana'){
        if(scene)scene.film=null
        view.classList.remove('street')
        image('taller-ventana')
      }else if(street&&scene&&t<34){
        if(t>=17&&t<34){
          if(!scene.film){image(null);scene.film={type:'town'}}
        }else if(scene.film){scene.film=null;image('calle')}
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
    const play=(offset=0)=>audio.song('full',s,false,offset).then(clock=>{elapsed=clock;ready=true})
    play()
    const empty=add(view,'div','','chairAfter')
    const seated=add(view,'div','','chairBefore')
    empty.style.opacity=seated.style.opacity=0
    const memories=['parada','dibujo',s.photos.tercera||s.photos.pagina||'interior','chat',...s.aurora.slice(0,3).map(a=>a.src),s.aurora[3]?.src||'foto-grupo']
    const caption=add(story,'div','','songLines'),quote=add(caption,'small'),lyric=add(caption,'p')
    let last=-1,atChair=false
    const lastVerse=phraseLength*(lyrics.length-1)
    const lastChord=lastVerse+phraseLength
    let t=0
    // The song stops by itself where every draft stopped. Silence, then her
    // grandmother's question, and the player holds on to sing the rest.
    let halted=false,resumed=false,waited=0,hold=null,finder=false
    function resume(){
      resumed=true;hold?.remove();hold=null
      caption.classList.remove('halted')
      lyric.textContent='';quote.textContent=''
      ready=false;play(draftLength)
      audio.bells()
    }
    function holdOn(){
      hold=add(caption,'button','','shutter holdSing')
      const fill=add(hold,'i')
      add(hold,'span','Mantén pulsado para seguir cantando')
      let began=0,raf=0
      const grow=()=>{
        const k=Math.min(1,(performance.now()-began)/1800)
        fill.style.transform='scaleX('+k+')'
        if(k<1)raf=requestAnimationFrame(grow)
        else if(!resumed)resume()
      }
      const press=e=>{e?.preventDefault?.();if(began||resumed)return;began=performance.now();raf=requestAnimationFrame(grow)}
      const release=()=>{if(!began||resumed)return;cancelAnimationFrame(raf);began=0;fill.style.transform='scaleX(0)'}
      hold.onpointerdown=press
      hold.onpointerup=hold.onpointerleave=hold.onpointercancel=release
      hold.focus()
      return press
    }
    let keyPress=null
    return {press:k=>{
      if(!keyPress||![' ','Enter','ArrowUp'].includes(k))return false
      keyPress();return true
    },tick(dt){
      if(halted&&!resumed){
        waited+=dt
        if(waited>=3.2&&!lyric.dataset.asked){
          lyric.dataset.asked='1'
          lyric.textContent='«¿Y luego, hijita?»'
        }
        if(waited>=4.8&&!hold)keyPress=holdOn()
        return
      }
      if(!ready)return
      t=elapsed?.()??t+dt
      if(!halted&&t>=draftLength-.04){
        halted=true;t=draftLength
        audio.stopSong()
        view.querySelectorAll('.memory').forEach(card=>card.remove())
        quote.textContent=''
        caption.classList.add('halted')
        return
      }
      lyric.textContent=lyrics[Math.floor(t/phraseLength)]||''
      if(t>=lastVerse){
        if(!atChair){
          view.querySelectorAll('.memory').forEach(card=>card.remove())
          quote.textContent=''
          atChair=true
        }
        empty.style.opacity=1
        // She keeps her promise through the last sung syllable.
        seated.style.opacity=1-Math.min(1,Math.max(0,(t-lastChord)/2.3))
        if(t>=fullLength){audio.drone(false);next()}
        return
      }
      // Mateo's father's camera sees the empty chair before anyone else does.
      if(t>=5*phraseLength){
        if(!finder){
          finder=true
          view.querySelectorAll('.memory').forEach(card=>card.remove())
          const card=add(view,'div','','memory finder')
          const img=add(card,'img');img.src=base+'silla-vacia.webp'
          quote.textContent='Mateo levanta la cámara de su papá y dispara sin hacer ruido. En el revelado, la silla junto a la estufa ya está vacía.'
        }
        return
      }
      const k=Math.floor(2*t/phraseLength)-1
      if(last===k)return
      last=k
      if(k>=memories.length){
        view.querySelectorAll('.memory').forEach(card=>card.remove())
        quote.textContent=''
        return
      }
      const src=memories[k]
      if(!src)return
      const card=add(view,'div','','memory')
      if(src==='chat'){
        add(card,'b','Thendones')
        rainMelons(card,add,base)
        for(const m of flood.slice(0,3).map(x=>x.split('|')[1]))messageText(add(card,'p',m),m)
      }else{
        const img=add(card,'img')
        img.src=/^(data:|\/|\.\/)/.test(src)?src:base+src+'.webp'
      }
      const [who,line]=seen[k===memories.length-1?5:Math.min(k,4)]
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
