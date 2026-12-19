import {messageText} from './emote.js'
import {flood,tablon,carta,titles,real} from './thendones.js'
import {draftLength,fullLength} from './song.js'

const postcards=[
  'Le estoy tejiendo otro. Con dos puntos mal, para que haga juego con el primero. — Inés',
  'Ya me sé la canción entera. Ahora inventa otra. ¿Y luego? — Vale (7 años y medio)',
  '«Nadie en este tren sabe que tengo miedo.»\n«Mentira. Ella lo sabía. Y se quedó igual.»\nPara C., que sujetó el papel. — Mary',
  'Saqué la flauta del cajón, Ceci. Ya me sale la parte en la que te parabas. ¿Me enseñas el luego? — Mateo 🍉',
  'Una chica perdió el último tren. Le da cuerda a una caja que dice «Para quien viaje con una duda. 🍉» En un banco duerme Herr Baumann. La corona nueva está un poco más torcida. La hizo su nieta, un año mayor. Debajo de la placa del banco ya no está la carta de Odenht.',
  'Nochebuena en Lima, Perú · Cecilia, en directo en Twitch desde su cuarto.\n«Papá, ¿se me oye?»\n🍉 Papá · HIJA SE ESCUCHA BIEN'
]
function clock(update){return {press:()=>false,tick:update}}
export function epilogue({scene,s,view,part,story,add,audio,base,next,image}){
  const {type}=part
  const icon=(parent,tag,text)=>messageText(add(parent,tag,text),text)
  const action=(parent,text,fn)=>{
    const b=add(parent,'button',text,'advance')
    b.onclick=fn
    return b
  }
  story.replaceChildren()
  let time=0
  if(type==='block'){
    let retry=false,waiting=false
    audio.song('attempt',s)
    return clock(dt=>{
      if(waiting)return
      time+=dt
      if(retry&&time>=draftLength-.85){audio.stopSong();next()}
      else if(!retry&&time>=draftLength+2){
        waiting=true
        const memory=add(story,'article','','dialogue thinking')
        add(memory,'b','Cecilia · Piensa')
        add(memory,'p','Mala vale. En blanco, no.')
        action(memory,'Otra vez',()=>{
          story.replaceChildren();retry=true;waiting=false;time=0
          view.classList.add('tremble');audio.song('attempt',s)
        })
      }
    })
  }
  if(type==='signal'||type==='tears'){
    if(type==='tears'){
      view.classList.add('blurred')
      add(story,'article','Cecilia se tapa la cara. Llora. Nadie le dice que no llore.','caption')
    }else{
      const lifted=part.color==='green'
      add(story,'article',lifted?'En las manos de la revisora, la luz cambia a verde.':'Cecilia levanta la vista. La revisora sostiene el farol en rojo.','caption')
      audio.note(195,0,.12,.48,'triangle')
    }
    return clock(dt=>{if((time+=dt)>=3)next()})
  }
  if(type==='flood'){
    const c=add(story,'article','','phone35')
    add(c,'b','Los Thendones')
    const feed=add(c,'div','','feed35')
    let n=0,due=0
    return clock(dt=>{
      time+=dt
      while(n<flood.length&&time>=due){
        const [name,line]=flood[n].split('|')
        const m=add(feed,'div')
        add(m,'small',name);icon(m,'p',line)
        feed.scrollTop=feed.scrollHeight
        audio.note(980,0,.17,.32/(1+n*.22))
        // Let longer memories breathe before the repeated closing messages.
        due+=Math.max(.48,2-Math.max(0,n-4)*.17,line.length>55?line.length*.034:0)
        n++
      }
      if(n===flood.length&&time>=due){
        n++
        rainMelons(story,add,base)
        action(c,'Seguir →',next)
      }
    })
  }
  if(type==='sendnote'){
    const c=add(story,'article','','task voice')
    add(c,'b','Abuelita ❤️ · Nota de voz 13')
    add(c,'p','0:'+fullLength)
    add(c,'small','«Abuelita: aquí está el luego.»')
    const wave=add(c,'div','','wave')
    for(let i=0;i<72;i++)add(wave,'i').style.height=(6+55*Math.abs(Math.sin(.175*i)*Math.sin(5*i)))+'px'
    action(c,'Enviar',()=>{audio.note(760);next()})
    return clock(()=>{})
  }
  if(type==='postcards'){
    // Keep the last dawn shot until the screen is dark. The game clock pauses with the menu.
    const fade=add(story,'div','','postcardFade')
    const duration=1.6
    const ease=t=>t*t*(3-2*t)
    let index=-1,firstButton
    const preload=i=>{
      const card=new Image()
      card.src=base+'recuerdos/'+i+'.webp'
      return card
    }
    const first=preload(0)
    function show(){
      story.replaceChildren()
      const waiting=scene&&index===4
      if(scene)scene.film=waiting?{type:'waiting'}:null
      image(waiting?null:'recuerdos/'+index)
      if(index+1<postcards.length)preload(index+1)
      const c=add(story,'article','','dialogue')
      add(c,'b','Un año después  ·  '+(index+1)+' / '+postcards.length)
      icon(c,'p',postcards[index])
      return action(c,'Siguiente →',advance)
    }
    function advance(){
      time=0
      if(++index===postcards.length)next()
      else show()
    }
    return clock(dt=>{
      time+=dt
      if(index<0){
        const t=Math.min(1,Math.max(0,time/duration-1))
        fade.style.opacity=ease(t)
        if(t<1||(!first.complete&&time<6))return
        index=0
        time=0
        firstButton=show()
        firstButton.disabled=true
        story.append(fade)
        audio.song('glass',s)
      }
      if(firstButton){
        fade.style.opacity=1-ease(Math.min(1,time/duration))
        if(time<duration)return
        fade.remove()
        firstButton.disabled=false
        firstButton=null
        time=0
      }
      if(time>=6)advance()
    })
  }
  if(type==='thanks'){
    audio.song('credits',s)
    view.style.backgroundImage='none';view.className='creditSnow'
    const copy=add(story,'article','','thanks35')
    const lines=[...titles,...(real?['Los mensajes que llegaron al móvil del taller los escribieron Thendones de verdad.']:[]),...carta.split('\n\n')]
    let n=0,due=0
    return clock(dt=>{
      time+=dt
      while(time>=due&&n<=lines.length+tablon.length){
        if(n<lines.length){
          const text=lines[n]
          icon(copy,'p',text)
          copy.scrollTop=copy.scrollHeight
          due+=Math.max(2,text.length*.05)
        }else if(n<lines.length+tablon.length){
          if(n===lines.length){
            copy.className='board35'
            copy.replaceChildren()
          }
          const note=tablon[n-lines.length],card=add(copy,'div')
          icon(card,'p',note.texto)
          add(card,'small',note.firma||'Un Thendon')
          copy.scrollTop=copy.scrollHeight
          due+=1.6
        }else {action(copy,'Continuar →',next);copy.scrollTop=copy.scrollHeight}
        n++
      }
    })
  }
}

export function rainMelons(parent,add,base){
  const rain=add(parent,'div','','melonRain')
  for(let j=0;j<48;j++){
    const m=add(rain,'img');m.src=base+'sandia.svg'
    m.style.cssText='left:'+Math.random()*96+'%;animation-delay:'+Math.random()*2+'s'
  }
}
