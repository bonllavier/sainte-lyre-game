import './gift.css'
import {explore} from './explore.js'
import {translated,subtitle,threads,pagePhoto} from './lastLeg.js'
import {playNapkin} from './vale.js'
import {messageText} from './emote.js'
import {conversation} from './conversation.js'
import {event as activity,papers} from './events.js'
import {direction,sequence,slowText,timed} from './finale.js'
import {paths,scales,lyrics,phraseLength,draftLength,fullLength} from './song.js'
import './style.css'
import './winter.css'
import {balcony} from './valley.js'
import {log,thoughts} from './valleyStory.js'
import {tablon} from './thendones.js'
import {rooms,prologue,departureTime,dadScene,mystery,tales,ticketLines} from './story.js'
import {snowfall,illustrationSnow} from './snow.js'
import {player,coverTheme} from './ost.js'
import {railway} from './sound.js'
import {startCrossing} from './opening.js'
import {platformWalk} from './platformWalk.js'

const $=id=>document.getElementById(id)
const world=$('world'),story=$('story'),menu=$('menu')
const key='sainte-lyre-1'
const localPreview=import.meta.env.DEV || ['127.0.0.1','localhost','[::1]'].includes(location.hostname)
const debugging=localPreview && new URLSearchParams(location.search).get('debug')==='1'
const initial=()=>({version:3,revision:46,lights:[],chapter:0,stop:0,done:[],photos:{},aurora:[],active:'intro',line:0,music:.61,sound:true,notes:[],low:false})
const places=Object.fromEntries(rooms.flatMap(c=>[...(c.arrive?[c.arrive]:[]),...c.stops.flat()]).map(p=>[p.id,p]))
Object.assign(places,{papa:dadScene,paneton:mystery,balcon:{id:'balcon',name:'Las luces del valle',entry:log,lines:[{type:'balcon'}]}})
places.intro={lines:prologue,id:'intro'}
let s=initial(),scene,audio,running=false,started=false,failed=false,skyKeys=null,game=null,paused=false,shotTime=0,shot=0,clockLast=0
try{
  const saved=JSON.parse(localStorage.getItem(key))
  if(saved?.version===3){s=saved;started=true
    if(!s.revision){
      // Line numbers changed only in Sainte-Lyre. Preserve the notebook and the photos.
      if(s.chapter===4&&s.active!=='end'){s.active='llegada';s.line=0}
      if(s.notes.length===4)s.path=0
      s.revision=1
    }}
  else if(saved&&!debugging){
    localStorage.setItem(key+'-v2',JSON.stringify(saved))
    s.music=saved.music??s.music;s.sound=saved.sound??s.sound;s.low=!!saved.low
  }
}catch{}
if(s.revision<35){
  s.revision=35;s.lights=[]
  if(['nina','sobre','postal','mensajes','caja','banco','tazas','ventano','asiento'].includes(s.active))s.line=0
  if(s.done.includes('butaca')&&!s.done.includes('mensajes')&&s.chapter<=2){
    s.chapter=2;s.stop=1
    s.active='balcon';s.line=0
  }
}
if(s.revision<38){
  if(s.chapter===4)s.chapter=5
  // Resume changed scenes at their opening, preserving photos, choices and compositions.
  if(['revisora','viajera','mary','pagina','mirador','tren','banco','amigo','caja'].includes(s.active))s.line=0
  if(s.active==='butaca'&&s.line>=places.butaca.lines.length-3)s.line=places.butaca.lines.length-3
  if(s.valley?.id==='llorar'&&s.valley.i>=6)s.valley.i+=2
  s.revision=38
}
if(s.revision<39){
  // Preserve the point reached in 3.8, including the timer and optional puzzles.
  const inserted={viajera:[5,2],apagon:[40,2],despedidas:[11,1],leyenda:[6,1]}
  const shift=inserted[s.active]
  if(shift&&s.line>=shift[0])s.line+=shift[1]
  if(s.active==='tren'&&s.line>4)s.line++
  if(s.active==='llegada'&&s.line>3)s.line++
  if(s.active==='banco'&&s.line>29)s.line--
  if(s.valley?.id==='papa'&&s.valley.i>=4)s.valley.i+=2
  s.revision=39
}
if(s.revision<41){
  // Thresholds are all in the previous script, before any line has moved.
  const additions={
    espejo:[[2,1]],apagon:[[40,1]],llamada:[[4,2]],paneton:[[5,1]],leyenda:[[15,1]],
    caja:[[7,4],[64,1],[69,1],[90,3],[103,1]]
  }
  const oldLine=s.line
  for(const [from,count] of additions[s.active]??[])if(oldLine>=from)s.line+=count
  s.revision=41
}
if(s.revision<42){
  // The removed window shot at index 74 now resumes on the empty chair.
  if(s.active==='caja'&&s.line>74)s.line--
  s.revision=42
}
if(s.revision<43){
  // The platform became playable: lines 2 to 24 of the prologue are now one walk.
  if(s.active==='intro'){
    if(s.line>=25)s.line-=21
    else if(s.line>=2)s.line=3
  }
  s.revision=43
}
const beforeMoon=s.revision<44
if(s.revision<44){
  // The moon over both houses, the goodbye on the phone and the morning on the bench.
  if(s.active==='caja'){
    const at=text=>places.caja.lines.findIndex(l=>typeof l==='string'&&l.startsWith(text))
    const moon=at('Cecilia|Sal al patio'),out=at('Sainte-Lyre · 08:15|')
    const old=s.line
    if(old>=moon)s.line+=5
    if(old>=moon+1)s.line+=1
    if(old>=moon+5)s.line=out
    if(old>=moon+6)s.line=places.caja.lines.length-(moon+8-old)
  }
  s.revision=44
}
if(s.revision<45){
  // The cloud sea now starts on the balcony, before the fog closes.
  if(s.valley?.id==='nubes')s.valley.i=0
  s.revision=45
}
if(s.revision<46){
  // The message about the top and the thought after it became one line.
  if(!beforeMoon&&s.active==='caja'){
    const moon=places.caja.lines.findIndex(l=>typeof l==='string'&&l.startsWith('Cecilia|Sal al patio'))
    if(s.line>=moon+8)s.line--
  }
  s.revision=46
}
function save(){
  if(debugging)return
  try{localStorage.setItem(key,JSON.stringify(s))}catch{failed=true}
}
function add(container,tag,text='',cls=''){
  const el=document.createElement(tag)
  el.className=cls
  el.textContent=text
  container.append(el)
  return el
}
function button(parent,text,fn,cls=''){
  const el=add(parent,'button',text,cls)
  el.onclick=fn
  return el
}
function picture(parent,src,alt,cls){
  const img=add(parent,'img','',cls)
  img.src=src;img.alt=alt
  return img
}
const done=id=>s.done.includes(id)
// Inés leaves after her farewell, before Cecilia decides whether to step outside.
const inesLeft=()=>done('butaca')||(s.active==='butaca'&&s.line>=2)
const room=()=>rooms[s.chapter]
const missing=p=>p.needs.filter(id=>!done(id))
const village=()=>s.chapter===5
const lastLeg=rooms[4].stops.flat().map(p=>p.id)
const base=import.meta.env.BASE_URL

const keys=[55,57,59,61,62,64,66,69,71,74,76]
const names=['Sol','La','Si','Do♯','Re','Mi','Fa♯','La','Si','Re↑','Mi↑']
const noteNames=()=>s.notes.map(n=>names[keys.indexOf(n)]).join(' · ')
function playNotes(notes){
  audio.cancelNotes()
  audio.melody(notes)
}
function sound(name){
  audio.music.level(s.music)
  audio.music.switchTo(name)
}
// The train waits at the aurora viewpoint until Cecilia is back on board.
const stopped=()=>s.chapter===3&&!done('tren')
// Replays the silent cues already passed in a place, so a reload keeps music, light, wind and view.
function cues(p,upto=s.line){
  const st={track:p&&p.track!==undefined?p.track:room().track,dark:false,wind:false,speed:stopped()?0:1,view:p?.view||null}
  for(const part of p?p.lines.slice(0,upto):[]){
    if(part?.type==='fx')for(const k of ['track','dark','wind','speed','view','shot','black','clock'])if(k in part)st[k]=part[k]
  }
  // A restored game can start after Cecilia has already closed the notebook.
  if(p?.id==='cabos'&&typeof p.lines[upto]==='string')st.track=null
  if(p?.id==='intro')st.windLevel=p.lines[upto]?.type==='voicenote' ? .12 : .45
  return st
}
function ambience(st){
  if(scene&&!village()){
    scene.tunnel=st.dark;scene.speed=st.speed;scene.black=!!st.black
  }
  audio.tunnel(st.dark,village()||st.speed===0)
  audio.wind(st.wind,st.windLevel)
}
const drawSnow=illustrationSnow($('view'))
let illustration
function background(name){
  illustration=name
  $('view').style.backgroundImage=name?'url("'+base+name+'.webp'+(name==='mano'?'?sandia=1':'')+'")':''
  $('view').hidden=!name
  $('ride').classList.toggle('outside',!!name)
}
function position(view=null){
  if(scene){scene.capture=null;scene.chase=null;scene.groupPhoto=null;scene.exposure=false;scene.captureSize=null;scene.spin=null}
  const dest=view||room().room
  background(village()?'sainte-lyre':null)
  if(!scene||village())return
  scene.inesLeft=inesLeft()
  if(scene.room!==dest)scene.changeRoom(dest)
  scene.focus=null;scene.detail=null;scene.arrival=false;scene.sleeping=false;scene.coat=false
  scene.speed=stopped()?0:1
  scene.goal=[6.25,2.55,-1.6][s.stop]
  if(s.low)scene.z=scene.goal
  scene.center()
}

let exploration
function redraw(){
  exploration=null
  cancelPassage()
  $('ride').classList.remove('finalChapter')
  resetInput()
  audio.drone(false)
  audio.stopSong()
  if(village()&&!s.active)s.active=sequence.find(id=>!done(id))||'end'
  save()
  $('phase').textContent=room().time+'  ·  '+room().title+lima(room().time)
  world.replaceChildren()
  story.hidden=true
  world.hidden=false
  shot=0
  position(s.active==='intro'?'station':null)
  if(s.active==='end')return ending()
  if(s.active){
    if(s.chapter===4&&s.active==='despedidas')audio.song('sapins',s)
    if(s.chapter===4&&s.active==='leyenda')audio.song('legend',s)
    const p=places[s.active]
    const st=cues(p)
    if(st.view)position(st.view)
    if(scene&&!st.view&&!village()&&room().stops[s.stop].includes(p)){
      const side=room().stops[s.stop].indexOf(p)===0?1:-1
      scene.pan(side*(p.id==='cristal'||p.id==='ventana'?1.36:.16))
    }
    sound(p.id==="intro"&&!st.shot&&s.line===0?null:st.track)
    ambience(st)
    line()
    return
  }
  sound(room().track)
  ambience(cues(null))
  if(s.chapter===1&&s.stop===0&&done('ventano')&&!done('paneton')&&!s.offered){
    s.offered=true;save()
    const m=modal('Comedor')
    add(m,'p','La mamá de Vale levanta el plato de panetón. Solo quedan migas.')
    button(m,'Investigar el último trozo',()=>{menu.close();s.active='paneton';redraw()})
    button(m,'Quizá después',()=>menu.close())
  }
  const options=[...room().stops[s.stop]]
  if(s.chapter===1&&s.stop===0&&done('ventano'))options.push(mystery)
  exploration=explore({world,add,button,options,done,missing,activate(p){
    if(passage||boarding||menu.open||s.active)return
    if(missing(p).length)return hint(p)
    if(done(p.id))return read(p)
    s.active=p.id;s.line=0;redraw()
  }})
  const foot=add(world,'div','','walk')
  if(!village()){
    const prev=button(foot,'← Volver',()=>move(-1))
    prev.disabled=!s.stop&&!s.chapter
    const stops=add(foot,'div','','stops')
    room().stops.forEach((pair,i)=>{
      const b=button(stops,pair.every(p=>done(p.id))?'✓':String(i+1),()=>{s.stop=i;redraw()})
      b.setAttribute('aria-label','Tramo '+(i+1))
      b.setAttribute('aria-pressed',String(i===s.stop))
    })
    button(foot,s.stop===2?room().next+' →':'Avanzar →',()=>move(1),s.stop===2&&done(room().goal)?'ticket':'')
    const first=scene&&s.chapter===0&&s.stop===0&&!done('sobre')&&!done('revisora')
    add(exploration.tray,'div',failed?'Guardado no disponible':first?'Toca a la revisora o elige una acción':'Coche 0'+(s.chapter+1)+'   ·   Tramo '+(s.stop+1)+' de 3','guide')
  }else{
    button(foot,'← Al tren',()=>move(-1))
    add(foot,'b','Sainte-Lyre  ·  1 086 m')
  }
}
let passage=null
function cancelPassage(){
  if(!passage)return
  scene?.endCrossing()
  passage=null
  $('ride').classList.remove('coachPassage')
}
function move(dir){
  if(s.active||menu.open||passage)return
  if(dir>0&&village())return
  const boundary=dir<0?s.stop===0:s.stop===2
  if(!boundary){s.stop+=dir;redraw();return}
  const dest=s.chapter+dir
  if(!rooms[dest])return
  if(dir>0&&!done(room().goal))return hint(places[room().goal],true)
  if(!scene||dest>=4||village()||matchMedia('(prefers-reduced-motion: reduce)').matches){
    return enterCoach(dest,dir)
  }
  // Keep the original stop saved until both doors have been crossed.
  world.hidden=true
  $('ride').classList.add('coachPassage')
  const {room:nextRoom,arrive}=rooms[dest]
  passage=scene.cross(nextRoom,dir,Math.min(s.chapter,dest),audio,dir>0&&!!arrive&&!done(arrive.id))
  passage.arrive=()=>enterCoach(dest,dir)
}
function enterCoach(dest,dir){
  const target=passage?.target
  cancelPassage()
  s.chapter=dest;s.stop=dir>0?0:2
  const arrival=room().arrive
  if(dir>0&&arrival&&!done(arrival.id)){s.active=arrival.id;s.line=0}
  redraw()
  if(scene&&target!=null)scene.z=target
}
function releaseControls(){
  game?.release?.()
  skyKeys?.release()
}
function modal(title){
  releaseControls()
  menu.replaceChildren()
  const h=add(menu,'header')
  add(h,'span',title)
  button(h,'Cerrar ×',()=>menu.close())
  if(!menu.open)menu.showModal()
  menu.scrollTop=0
  return menu
}
function hint(p,door=false){
  const m=modal(door?'Antes de partir':p.name)
  add(m,'p',door?'Queda algo pendiente en este coche.':'Primero investiga estas pistas.')
  const required=missing(p)
  for(const id of required.length?required:[p.id]){
    const i=room().stops.findIndex(pair=>pair.includes(places[id==='balcon'?'butaca':id]))
    button(m,places[id].name+(village()?'':' · tramo '+(i+1)),()=>{menu.close();s.stop=i;redraw()})
  }
}
function read(p){
  const m=modal(p.name)
  if(p.id==='pagina')add(m,'p',papers[s.maryLine??2][0])
  if(s.photos[p.id])picture(m,s.photos[p.id],p.name,'print')
  add(m,'p',p.entry)
  if(p.id==='asiento')add(m,'p','A Mateo le escribí: '+(s.caption?'«Ya voy».':'«Perdón, al final no terminé la canción».'))
  if(p.id==='balcon')for(const id of [...s.lights,'abuela'])add(m,'p',thoughts[id])
  if(p.id==='cuentos')add(m,'p','Conté «'+tales.lines.find(x=>x.key==='tale').answers[s.tale]+'».')
  if(p.id==='mirador'){album(m);if(s.photos.tercera)picture(m,s.photos.tercera,'Página tres','print')}
  if(p.id==='nina')add(m,'p','Récord de Vale · '+s.spinRecord+' s')
  if(['postal','dibujo'].includes(p.id))picture(m,base+p.id+'.webp?sandia=1',p.name,'print')
  button(m,'← Cuaderno',book)
}
function book(){
  const m=modal('Cuaderno de Cecilia')
  audio.play(false)
  if(!s.done.length)add(m,'p','Aquí guardaré las fotos y los recuerdos del viaje.')
  for(const c of rooms){
    const extra=[dadScene,mystery,places.balcon][rooms.indexOf(c)]
    const entries=[c.arrive,...c.stops.flat(),extra].filter(p=>p&&done(p.id))
    if(!entries.length)continue
    add(m,'h2',c.title)
    for(const p of entries)button(m,(s.photos[p.id]?'▣ ':'')+p.name+(p.lamp?' · '+p.lamp:''),()=>read(p))
  }
  if(s.aurora?.length){add(m,'h2','Fotos de la aurora');album(m)}
  if(s.active==='end'&&s.notes.length===4)button(m,'♫ '+noteNames(),()=>{menu.close();audio.song('full',s)})
}
function album(parent,count=Infinity){
  const row=add(parent,'div','','album')
  for(const photo of (s.aurora||[]).slice(0,count)){
    const figure=add(row,'figure')
    picture(figure,photo.src,photo.caption,'print')
    add(figure,'figcaption',photo.caption)
  }
}
function keepAurora(){
  (s.aurora||[]).forEach((photo,i)=>setTimeout(()=>{
    const a=document.createElement('a')
    a.href=photo.src;a.download='Aurora '+(i+1)+' · Col de la Lyre.jpg'
    document.body.append(a);a.click();a.remove()
  },i*450))
}
// Cover both camera cuts on boarding. Swap scenes only under an opaque curtain.
let boarding=null
function next(){
  if(boarding||!places[s.active])return
  if(s.active==='intro'){
    const lines=places.intro.lines
    const departure=lines[s.line].type==='depart'
    if(departure||s.line===lines.length-1){
      const curtain=add($('ride'),'div','','boarding')
      const out=departure?1.1:.45, reveal=departure?1.45:.75
      let elapsed=0,inside=false
      story.inert=world.inert=true
      boarding=dt=>{
        // A slow first WebGL frame must not consume the whole fade.
        elapsed+=Math.min(dt,.1)
        const t=Math.min(1,elapsed/(inside?reveal:out))
        const eased=t*t*(3-2*t)
        curtain.style.opacity=inside?1-eased:eased
        if(t<1)return
        if(!inside){
          inside=true;elapsed=0
          advanceLine()
        }else finishBoarding()
      }
      return
    }
  }
  advanceLine()
}
function finishBoarding(){
  boarding=null
  $('ride').querySelector('.boarding')?.remove()
  story.inert=world.inert=false
}
function advanceLine(){
  if(++s.line>=places[s.active].lines.length){
    const id=s.active
    if(id!=='intro')s.done.push(id)
    s.active=village()?sequence[sequence.indexOf(id)+1]:null
    if(s.chapter===0&&!done('papa')&&room().stops.flat().filter(p=>done(p.id)).length>=2)s.active='papa'
    if(id==='butaca')s.active='balcon'
    if(id==='paneton')s.panetonSolved=true
    if(id==='tren'){s.chapter=4;s.stop=0;s.active=lastLeg[0]}
    else if(s.chapter===4){
      s.active=lastLeg[lastLeg.indexOf(id)+1]
      if(!s.active){s.chapter=5;s.active='llegada'}
    }
    s.line=0
    redraw()
  }else{save();line()}
}
// Her phone keeps two clocks. Lima runs six hours behind Switzerland in December.
function lima(time){
  const m=/^(\d\d):(\d\d)$/.exec(time||'')
  return m?'  ·  Lima '+String((+m[1]+18)%24).padStart(2,'0')+':'+m[2]:''
}
function panel(title,text,cls=''){
  story.replaceChildren()
  const card=add(story,'article','',cls)
  add(card,'b',title)
  add(card,'p',text)
  return card
}
function resetInput(deciding=false){
  skyKeys?.release()
  skyKeys=null
  game?.dispose?.()
  $('ride').classList.remove('platformReveal','wordless')
  $('ride').classList.toggle('deciding',deciding)
  audio?.music.decision(deciding)
  audio?.dialogue.stop()
  audio?.voice()
  game=null
  if(scene){scene.memo=null;scene.film=null;scene.balcony=null;scene.entry=null;scene.moment=null;scene.dimming=1}
  audio?.music.duck(1)
  $('view').className=''
  $('view').replaceChildren()
  $('view').removeAttribute('data-image')
  story.querySelector('.stationSign')?.remove()
  audio?.engine(false)
  story.onpointerdown=story.onpointermove=story.onpointerup=story.onpointercancel=null
  story.style.background=''
  story.classList.remove('eyes','flashed')
  $('ride').classList.remove('cinema','departing','memo','closing','insert')
  $('clock')?.remove()
  $('boardSign')?.remove()
}
function line(){
  const p=places[s.active]
  $('ride').classList.toggle('finalChapter',village())
  const deciding=p.id==='butaca'&&s.stay==null&&cues(p).clock===true
  resetInput(deciding)
  let part=p.lines[s.line]
  if(scene)scene.detail=(part.type==='photo'||['piano','trompo','ventana'].includes(p.id))?p.id:null
  world.hidden=true;story.hidden=false
  if(typeof part==='function')part=part(s)
  if(!part)return next()
  if(p.id==='tren'&&part.startsWith?.('Mirador|Una ráfaga')){
    const c=panel('Mirador',part.split('|')[1],'caption subtitleFilm')
    const go=button(c,'Siguiente →',next,'advance')
    audio.hiss(1.5)
    if(scene){
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
      scene.film={type:'gust',t:reduced?1.18:0}
      if(!reduced){
        go.disabled=true
        game=timed(3.1,t=>{scene.film.t=t;go.disabled=t<2.55},()=>{})
      }
    }
    return
  }
  if(part.type==='tunnelEntry'){
    if(!scene||matchMedia('(prefers-reduced-motion: reduce)').matches){
      button(panel('Túnel',part.caption,'dialogue'),'Siguiente →',next,'advance')
      return
    }
    scene.focus=null;scene.arrival=true;scene.entry=0
    $('ride').classList.add('cinema')
    const [arrival,brake]=part.caption.split('. ')
    const c=panel('Túnel',arrival+'.','caption')
    let entered=false
    game={press:()=>false,tick(dt){
      const before=scene.entry
      scene.entry+=Math.min(.12,dt)
      if(!entered&&scene.entry>=3.15){entered=true;audio.tunnel(true,false)}
      if(before<7&&scene.entry>=7)c.querySelector('p').textContent=brake
      if(scene.entry>=scene.entryDuration)next()
    }}
    return
  }
  if(part.type==='balcon'){
    $('phase').textContent='22:55  ·  Las luces del valle'+lima('22:55')
    game=balcony({s,story,save,view:$('view'),panel,add,button,next,background,audio,scene})
    return
  }
  if(part.type==='interrupt'){
    audio.note(790);audio.note(932,.15)
    return next()
  }
  if(part.type==='clues'){
    const c=panel('El último trozo','Gira las tres pistas antes de señalar a alguien.','task')
    const deck=add(c,'div','','clues')
    part.cards.forEach(card=>{
      const [label,detail]=card.split('|')
      const b=button(deck,label,()=>{
        b.classList.add('turned');b.textContent=detail
        if(deck.querySelectorAll('.turned').length===3&&!c.querySelector('.advance'))button(c,'Tengo una teoría →',next,'advance')
      })
    })
    return
  }
  if(s.chapter===4){
    const stop=lastLeg.indexOf(p.id)
    const waiting=stop===0&&s.line<p.lines.length-1
    audio.tunnel(false,stop===2||stop===0&&(waiting||!!scene))
    if(scene){
      scene.dimming=[.73,.45,.27,.12][stop]
      scene.speed=stop===0?0:1
      scene.sleeping=true
      scene.center()
    }
    if(stop===0&&s.line===0)audio.brake()
    if(stop===3&&s.line===p.lines.length-1)story.style.background='black'
  }
  if(scene){
    const crown=p.id==='revisora'&&s.line>=p.lines.length-6||p.id==='tren'&&typeof part==='string'&&part.includes('Herr Baumann')
    if(crown||p.id==='leyenda'&&s.line>0)scene.moment={type:'king',awake:p.id==='leyenda'&&s.line>0&&s.line<p.lines.findIndex(l=>l.startsWith?.('Coche 01|Se vuelve a dormir'))}
    if(p.id==='despedidas'){
      const last=p.lines.length-1
      const shot=({0:'arrival',1:'packing',5:'toast',[last-2]:'call',[last-1]:'threshold',[last]:'departure'})[s.line]
      if(shot){
        const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
        scene.film={type:'sapins',shot,reduced}
        if(shot==='departure'){
          audio.slide()
          scene.film.onDeparture=()=>{
            scene.speed=1
            audio.tunnel(false,false)
            audio.engine(true)
          }
        }
      }
    }
    if(p.id==='reflejo'&&s.line<p.lines.length-1)scene.film={type:'glass',i:s.line}
    if(p.id==='butaca'&&[p.lines.length-3,p.lines.length-2].includes(s.line))scene.moment={type:'flicker'}
  }
  if(p.id==='mirador'&&s.line>p.lines.findIndex(l=>l.type==='selfie')+2)audio.music.duck(.065)
  if(part.type==='pagePhoto')return pagePhoto({s,add,panel,audio,button,next})
  if(part.type==='threads'){game=threads({s,add,button,panel,audio,next});return}
  if(part.type==='pause'&&!village()){
    story.replaceChildren();game=timed(part.seconds,()=>{},next);return
  }
  if(part.voice==='old'){
    story.replaceChildren();audio.song('old',s);game=timed(draftLength,()=>{},next);return
  }
  if(village()||part.type==='walkFilm'){
    if(p.id==='caja'&&s.line>=p.lines.findIndex(x=>x.type==='complete')){
      const dawn=p.lines.findIndex(l=>typeof l==='string'&&l.startsWith('Taller · 06:00|'))
      const outside=p.lines.findIndex(l=>typeof l==='string'&&l.startsWith('Sainte-Lyre · 08:15|'))
      const time=part.type==='farewell'?'00:20':s.line>=outside?'08:15':dawn>=0&&s.line>=dawn?'06:00':'00:00'
      $('phase').textContent=part.type==='postcards'?'Epílogo':part.type==='thanks'?'Sainte-Lyre':time+'  ·  Sainte-Lyre'+lima(time)
    }
    game=direction({s,p,part,story,scene,add,audio,sound,base,background,next})
    if(game)return
  }
  if(p.id==='apagon'&&typeof part==='string'&&part.startsWith('Vale|…lleva'))audio.song('echo',s)
  if(part.type==='rescue')audio.stopSong()
  if(part.type==='fx'){
    if(part.shake&&scene)scene.shake=part.shake
    if(part.brake)audio.brake()
    if('track' in part)sound(part.track)
    const st=cues(p,s.line+1)
    if('view' in part)position(st.view)
    ambience(st)
    if(p.id==='intro'&&s.line===0){
      game=startCrossing({scene,audio,story,button,add,background,next})
      return
    }
    return advanceLine()
  }
  if(part.type==='platform'){
    // Cecilia is played here, from the end of the crane to the door of coach 01.
    const st=cues(p)
    audio.wind(st.wind,st.windLevel)
    shot=0
    game=platformWalk({s,scene,audio,story,add,button,panel,sound,save,next,
      voicenote:done=>activity({type:'voicenote'},{s,scene,audio,story,button,add,panel,next:done,save,background,sound,base})})
    return
  }
  const st=cues(p)
  const cinema=p.id==='intro'&&st.shot
  if(cinema){
    audio.engine(true)
    $('ride').classList.add('cinema')
    if(shot!==st.shot){
      shot=st.shot;shotTime=0
      if(shot===4)audio.note(145,0,.19,.48,'triangle')
      if(shot===6)audio.note(640,0,.68,.26)
    }
    if(scene){scene.shot=shot;if(!shotTime)scene.travel=0}
    audio.music.level(s.music*[0,0,0,.27,.44,.31,.64,.8,.87,1][shot])
    if(shot===9)$('ride').classList.add('departing')
    if(shot===8){background('mano');$('view').classList.add('helpingHand')}
    else if(!scene)background('anden-zurich')
    if(shot===6){
      const sign=add($('ride'),'div','NOCTURNO 026 · SAINTE-LYRE · 20:40 · VÍA 7','boardSign')
      sign.id='boardSign';add(sign,'small','●  Salida inminente')
    }
    audio.wind(st.wind,st.windLevel)
    if(part.type==='voicenote')$('ride').classList.add('memo')
  }
  if(p.id==='butaca'&&s.line>=2&&s.line<p.lines.length-3){
    if(s.line>=p.lines.findIndex(l=>l.type==='timer')+2){
      background('parada')
      $('view').dataset.image='parada'
    }else if(!scene)background('anden-zurich')
  }
  if(p.id==='butaca'&&s.line>=p.lines.length-3){
    background(null)
    if(scene)scene.speed=1
    audio.tunnel(false,false)
  }
  if(deciding){
    s.remaining??=180
    const timer=add($('ride'),'div','','stationClock')
    timer.id='clock'
    add(timer,'i');add(timer,'span','Zürich HB · 22:52');add(timer,'strong',clockText())
    audio.engine(true)
  }else if(!cinema)audio.engine(false)
  if(scene){
    scene.inesLeft=inesLeft()
    scene.focus=scene.moment||scene.film?null:conversation(p,s.line,part)
    if(p.id==='mirador'&&typeof part==='string'&&part.startsWith('Página tres|')){scene.focus=null;scene.center();scene.look(0,.22)}
    scene.arrival=p.id==='apagon'
    scene.sleeping=s.chapter===4||p.id==='tren'&&st.view==='coach'
    scene.coat=scene.sleeping&&s.line>=p.lines.findIndex(l=>typeof l==='string'&&l.includes('tiembla'))
    if(p.id==='intro'&&!st.shot)scene.detail='asiento'
    scene.maryLine=papers[s.maryLine??2][0]
    scene.green=done('ventano')||p.id==='ventano'&&s.line>=8
    if(p.id==='apagon'&&st.dark&&!scene.chase){
      // A save just after a flash resumes at that hiding place, not the first.
      const lastSeek=p.lines.slice(0,s.line).findLast(cue=>cue.type==='seek')
      scene.chase={round:lastSeek?.round??1,run:1,yaw:0,found:!!lastSeek&&!st.black}
    }
    if(p.id==='apagon'&&typeof part==='string'&&part.includes('Se va la luz'))scene.chase={round:1,run:0,yaw:0,first:true}
    if(p.id==='apagon'&&st.black&&scene.chase?.round!==4)scene.chase={round:4,run:1,yaw:0}
    if(p.id==='apagon'&&!st.dark&&s.line>12)scene.chase={round:4,rescue:1,run:1,yaw:0}
    if(scene.sleeping&&(s.chapter!==4||p.id==='leyenda'&&s.line===0))scene.detail='asiento'
    if(part.type==='curve')scene.detail='curve'
  }

  if(typeof part!=='string'){
    game=activity(part,{s,scene,audio,story,button,add,panel,next,save,background,sound,base})
    if(game)return
  }
  if(part.type==='aurora')return sky(part)

  if(typeof part==='string'){
    const [who,raw]=part.split('|')
    const [text,foreign]=translated(raw,who)
    audio.dialogue.speak(who,text)
    const thinking=who==='Cecilia · Piensa'
    const card=panel(cinema&&thinking?'':who,text,'dialogue'+(thinking?' thinking':'')+(who.includes('Mensaje')?' bubble':''))
    if(!village())messageText(card.querySelector('p'),text)
    subtitle(card,foreign)
    if(p.id==='papa'&&s.line===1)card.classList.add('incoming')
    if(scene?.focus)card.classList.add('faceToFace')
    if(shot===5&&cinema)add(card,'small','Notas de voz borradas: 12')
    if(['postal','dibujo'].includes(p.id)&&s.line<=(p.id==='dibujo'?3:4)){
      picture(story,base+p.id+'.webp?sandia=1',p.name,'keepsake')
    }
    if(p.id==='amigo'&&s.line===7)album(card)
    if(p.id==='tren'&&s.line===0)audio.note(840,0,.89,.4)
    if(p.id==='pagina'&&s.line===0){
      add(card,'small',papers[s.maryLine??2][0])
      add(story,'div','Notas de voz borradas: 12','phoneAlert')
    }
    if(p.id==='banco'&&text.startsWith('La revisora saca del bolsillo'))add(story,'div','🍉 NOCTURNO 026  /  ASIENTO 11  ·  ODENHT','ticketStub')
    if(p.id==='banco'&&text.startsWith('Cecilia le da las fotos'))album(card,3)
    if(p.id==='banco'&&text.startsWith('(saca la foto')&&s.aurora?.[3])picture(story,s.aurora[3].src,'La figura del fondo','keepsake')
    if(ticketLines.includes(part)){
      const stub=add(scene?.focus?card:story,'div','','ticketStub'+(scene?.focus?' closeTicket':''))
      messageText(stub,'🍉 NOCTURNO 026  /  COCHE 01  ·  ASIENTO 11')
    }
    if(!village()&&!cinema&&!thinking&&who.startsWith('Cecilia'))picture(card,base+'cecilia.webp','Cecilia','portrait')
    const advance=button(card,s.line===p.lines.length-1?'Continuar ✓':'Siguiente →',next,'advance')
    if(village()){
      game=slowText(card,text,advance,s.sound&&p.id==='caja'&&who==='Abuelita'?5.4:1.5)
    }
    return
  }
  if(part.type==='reveal'){
    const card=panel('Sainte-Lyre','La revisora se gira. Bajo la luz del andén, las mismas gafas, la raya del pelo, la misma sonrisa torcida.','dialogue')
    button(card,'Siguiente →',next,'advance')
    return
  }
  if(part.type==='paper'){
    const card=panel(part.title,part.body,village()?'paper letter38':'paper')
    button(card,'Doblar la carta',next,'advance')
    return
  }
  if(part.type==='photo'){
    const card=panel('En el visor',part.view,'finder')
    button(card,'◎  Hacer una foto',e=>{
      e.currentTarget.disabled=true
      const show=src=>{
        s.photos[p.id]=src
        audio.shutter()
        const c=panel('Revelado',part.caption,'develop')
        picture(c,src,part.caption,'print')
        button(c,'Guardar en el cuaderno',next,'advance')
      }
      if(scene)scene.capture=show
      else show(base+'interior.webp')
    })
    return
  }
  if(part.type==='motif'){
    sound(null)
    const mode=p.id==='piano'?'piano':'phone'
    const clock=t=>'0:'+String(Math.floor(t)).padStart(2,'0')+'   /   0:'+draftLength
    const c=panel(mode==='phone'?'Nota de voz  ·  12':'La canción del zumbayllu',clock(0),'task')
    const listen=()=>{
      audio.song(mode,s)
      game=timed(draftLength,t=>c.querySelector('p').textContent=clock(t),()=>{})
    }
    listen()
    button(c,'↻ Escuchar',listen)
    button(c,'Continuar →',()=>{audio.stopSong();sound(cues(p).track);next()},'advance')
    return
  }
  if(part.type==='compose')return compose()
  if(part.type==='napkin')return playNapkin(part,{panel,add,button,audio,next})
  const c=panel(part.type==='quiz'?'Una pista':'Cecilia',part.title,'task')
  const result=add(c,'small')
  part.answers.forEach((answer,i)=>{const [label,original]=translated(answer,p.id==='mary'?'Mary':'');subtitle(button(c,label,()=>{
    if(part.type==='quiz'&&i!==part.correct){
      result.textContent=part.wrong?part.wrong[i].replace('|',' · ')+'  '+part.hint:part.hint
      return
    }
    if(p.id==='cabos')sound(null)
    if(part.key)s[part.key]=i
    next()
  }),original)})
}
function describe(v){
  if(!v)return 'La aurora sobre el valle.'
  if(v.pitch<0)return 'La nieve sobre la baranda y las luces del pueblo al fondo. Arriba asoma la aurora.'
  if(v.yaw>.45)return 'Un arco verde sobre las montañas de la izquierda, con las estrellas encima.'
  if(v.yaw<-.45)return 'Columnas rosas y violetas sobre los pinos de la derecha.'
  if(v.pitch>.38)return 'Cortinas verdes y rosas justo encima de tu cabeza.'
  return 'La aurora sobre el valle, con la luna y el mirador delante.'
}
function sky(part){
  s.aurora??=[]
  const count=s.aurora.length
  if(count>=part.count){
    const c=panel('Fotos de la aurora','Ya tienes tus fotos en la cámara.','task')
    album(c)
    button(c,'Continuar →',next,'advance')
    return
  }
  const c=panel('Fotos de la aurora  ·  '+count+' / '+part.count,count?'Busca otra parte del cielo y vuelve a disparar.':'Apunta con las flechas y mantén pulsado el disparador 3 segundos.','task sky')
  add(story,'div','','viewfinder')
  const pad=add(c,'div','','aim')
  for(const [label,yaw,pitch,name] of [['◀',.14,0,'Mirar a la izquierda'],['▲',0,.08,'Mirar arriba'],['▼',0,-.08,'Mirar abajo'],['▶',-.14,0,'Mirar a la derecha']]){
    button(pad,label,()=>scene?.look(yaw,pitch)).setAttribute('aria-label',name)
  }
  const shutter=add(c,'button','','shutter')
  const fill=add(shutter,'i')
  add(shutter,'span','●  Mantén pulsado 3 s')
  const note=add(c,'small')
  let start=0,raf=0
  const take=()=>{
    skyKeys=null
    let caption=describe(scene?.view())
    if(s.aurora.some(x=>x.caption===caption))caption='El mismo trozo de cielo, un minuto después. La aurora ya cambió de forma.'
    const keep=src=>{
      s.aurora.push({src,caption});save();audio.shutter()
      const card=panel('Revelado  ·  '+s.aurora.length+' / '+part.count,caption,'develop')
      picture(card,src,caption,'print')
      if(s.aurora.length<part.count)button(card,'Otra foto →',()=>sky(part),'advance')
      else button(card,'Guardar las fotos ✓',next,'advance')
    }
    if(!scene)return keep(base+'exterior.webp')
    scene.exposure=true;scene.captureSize=[1200,750]
    scene.capture=src=>{
      if(scene){scene.exposure=false;scene.captureSize=null}
      keep(src)
    }
  }
  const tick=()=>{
    const k=Math.min(1,(performance.now()-start)/3000)
    fill.style.transform='scaleX('+k+')'
    if(k<1)return raf=requestAnimationFrame(tick)
    start=0;take()
  }
  const press=e=>{
    e?.preventDefault?.()
    if(start)return
    start=performance.now()
    note.textContent='Quieta…'
    audio.note(1250,0,.03,.25,'square')
    raf=requestAnimationFrame(tick)
  }
  const release=()=>{
    if(!start)return
    cancelAnimationFrame(raf);start=0
    fill.style.transform='scaleX(0)'
    note.textContent='Aguanta hasta llenar la barra.'
  }
  shutter.onpointerdown=press
  shutter.onpointerup=shutter.onpointerleave=shutter.onpointercancel=release
  skyKeys={press,release}
}
function compose(){
  const c=panel('El luego',s.path==null?'¿Hacia dónde va?':'La última frase · '+paths[s.path],'task composing')
  if(s.path==null){
    paths.forEach((name,i)=>button(c,name,()=>{
      s.path=i;s.notes=[];save();audio.song('path',s);compose()
    },'path'))
    return
  }
  const words=['y no','estaba','sola en el','frío']
  const phrase=add(c,'div','','phrase')
  words.forEach((word,i)=>add(phrase,'span',word+'\n'+(names[keys.indexOf(s.notes[i])]||'○')))
  const keyboard=add(c,'div','','keys')
  scales[s.path].forEach(n=>button(keyboard,names[keys.indexOf(n)],()=>{
    audio.stopSong();s.notes.push(n);playNotes([n+12]);save();compose()
  }).disabled=s.notes.length===4)
  button(c,'Cambiar de camino',()=>{audio.stopSong();s.path=null;s.notes=[];save();compose()})
  button(c,'Deshacer',()=>{audio.stopSong();s.notes.pop();save();compose()}).disabled=!s.notes.length
  const line=add(c,'p','','previewLine')
  button(c,'♫ Probar',()=>{
    audio.song('full',s)
    game=timed(fullLength,t=>line.textContent=lyrics[Math.floor(t/phraseLength)]||'',()=>{})
  }).disabled=s.notes.length!==4
  if(s.notes.length===4)button(c,'Grabar en la caja',()=>{audio.cancelNotes();audio.stopSong();next()},'advance')
}
let comforting=false
function comfort(){
  comforting=true
  audio.play(s.sound)
  audio.song('full',s)
  const m=modal('Para un día difícil')
  const options=tablon.filter((_,i)=>i!==s.lastNote)
  const note=options[Math.floor(Math.random()*options.length)]||tablon[0]
  s.lastNote=tablon.indexOf(note);save()
  const photos=s.aurora||[]
  picture(m,photos[s.lastNote%photos.length]?.src||base+'exterior.webp','La aurora','print')
  messageText(add(m,'p',note.texto),note.texto)
  add(m,'small',note.firma||'Los Thendones')
}
function ending(){
  background('sainte-lyre')
  sound(null)
  ambience({dark:false,wind:false,speed:0})
  story.hidden=false;world.hidden=true
  $('phase').textContent='00:20  ·  Sainte-Lyre'
  const text='Gracias por cada directo, por cada video y por cada vez que no te rendiste. En este canal siempre terminamos los juegos: este lo terminaste tú. — Los Thendones 🍉'
  const c=panel('Feliz Navidad, Thendo.',text,'task ending')
  messageText(c.querySelector('p'),text)
  button(c,'♫ Mi canción',()=>audio.song('full',s))
  button(c,'🍉 Para un día difícil',comfort)
  button(c,'Portada',home)
  const memory=add(c,'details')
  add(memory,'summary','Guardar recuerdos ↓')
  button(memory,'Guardar canción ↓',()=>audio.song('full',s,true))
  button(memory,'Pista para cantar ↓',()=>audio.song('backing',s,true))
  if(s.aurora?.length)button(memory,'Guardar fotos de la aurora ↓',keepAurora)
}
function home(){
  cancelPassage()
  finishBoarding()
  running=false;paused=false;audio.engine(false);audio.drone(false)
  resetInput()
  menu.close();audio.stopSong();audio.cancelNotes();audio.play(false)
  $('ride').hidden=true;$('cover').hidden=false
  theme.start()
  coverButtons()
}
// A browser never asks again for a module that failed once, so one dropped request would
// leave the whole trip without 3D. Load the page again instead, at most twice in a row.
const retryKey='lyre-retry'
async function recovered(error,boarding=false){
  if(!/import(ed|ing)|loading dynamically|preload/i.test(error?.message||''))return false
  try{
    const tries=Number(sessionStorage.getItem(retryKey)?.split('|')[0])||0
    if(tries>=2)return false
    // Without a connection a reload would only lose the page.
    const answer=await fetch(location.href,{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(4000)})
    if(!answer.ok)return false
    sessionStorage.setItem(retryKey,tries+1+(boarding?'|cover':''))
  }catch{return false}
  location.reload()
  return true
}
let waitingForDeparture=!debugging

function scheduleDeparture(){
  if(debugging)return
  const panel=$('departure')
  const departure=Date.parse(panel.querySelector('time').dateTime)
  const digits=panel.querySelectorAll('strong')
  const units=['día','hora','minuto','segundo']
  let offset=0
  let timer
  function update(){
    clearTimeout(timer)
    const remaining=departure-(Date.now()+offset)
    if(remaining<=0){
      waitingForDeparture=false
      panel.hidden=true
      document.removeEventListener('visibilitychange',update)
      coverButtons()
      return
    }
    const seconds=Math.ceil(remaining/1000)
    const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60]
    digits.forEach((digit,i)=>{
      const value=String(values[i]).padStart(2,'0')
      if(digit.textContent===value)return
      digit.textContent=value
      digit.nextSibling.textContent=units[i]+(values[i]===1?'':'s')
    })
    panel.hidden=false
    timer=setTimeout(update,remaining%1000||1000)
  }

  // Use the static host's clock if available, including on a device set to another date.
  fetch(location.href,{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(3000)})
    .then(response=>{
      const time=Date.parse(response.headers.get('Date'))
      if(response.ok&&Number.isFinite(time))offset=time-Date.now()
    })
    .catch(()=>{ /* Offline previews use the device clock. */ })
    .finally(()=>{
      document.addEventListener('visibilitychange',update)
      update()
    })
}

let stationLoading
function warmStation(){
  stationLoading??=import('./railwayArt.js').then(m=>m.stationArt()).catch(()=>{})
  return stationLoading
}
function coverButtons(){
  for(const id of ['board','restart','listen','coverSong']){
    $(id).disabled=waitingForDeparture
    $(id).hidden=waitingForDeparture
  }
  $('gallery').classList.toggle('ticket',waitingForDeparture)
  if(waitingForDeparture)return
  const progress=s.done.length>0||s.line>0||s.active!=='intro'
  if(!progress)warmStation()
  $('board').textContent=s.active==='end'?'Volver a los recuerdos →':progress?'Continuar →':'Subir al tren →'
  $('restart').hidden=!progress
  $('restart').textContent='↺ Empezar de cero'
  $('restart').classList.remove('confirm')
}
$('restart').onclick=()=>{
  if(waitingForDeparture)return
  const b=$('restart')
  if(!b.classList.contains('confirm')){
    b.classList.add('confirm')
    b.textContent='¿Borrar el viaje? Pulsa otra vez'
    return
  }
  const keep={music:s.music,sound:s.sound,low:s.low}
  s={...initial(),...keep}
  save()
  audio?.cancelNotes()
  coverButtons()
}
// Global listening preference, independent of the current journey.
const murmurKey='lyre-murmurs'
let murmurVolume=.57
try{
  const value=Number(localStorage.getItem(murmurKey)??murmurVolume)
  if(value>=0&&value<=1)murmurVolume=value
}catch{}
function pause(){
  paused=true
  const m=modal('Nocturno 026')
  add(m,'p','Toca a quien tenga un bocadillo de diálogo o elige una acción abajo. También puedes usar Q, E y R según la tecla indicada. El candado muestra lo que falta y ✓ abre un recuerdo. Recorre el coche con las flechas. Espacio avanza el diálogo. En el mirador, apunta con las flechas y mantén pulsado el disparador o la barra espaciadora.')
  const label=add(m,'label','Música','mix')
  const input=add(label,'input')
  input.type='range';input.min=0;input.max=100;input.value=s.music*100
  input.oninput=()=>{s.music=input.value/100;audio.music.level(s.music);audio.songLevel(s.music);save()}
  const voices=add(m,'label','Murmullos','mix')
  const slider=add(voices,'input')
  slider.type='range';slider.min=0;slider.max=100;slider.value=Math.round(murmurVolume*100)
  const value=add(voices,'output',slider.value+' %')
  slider.oninput=()=>{
    value.textContent=slider.value+' %'
    murmurVolume=slider.value/100
    audio.dialogue.level(murmurVolume)
    try{if(!debugging)localStorage.setItem(murmurKey,String(murmurVolume))}catch{}
  }
  button(m,s.sound?'Silenciar':'Activar sonido',()=>{s.sound=!s.sound;save();pause()})
  button(m,s.low?'Calidad alta':'Calidad ligera',()=>{s.low=!s.low;scene?.quality(s.low);save();pause()})
  button(m,'Reanudar',()=>menu.close(),'ticket')
  button(m,'Portada',home)
  button(m,'Nuevo viaje',()=>{
    modal('Nuevo viaje')
    add(m,'p','¿Borrar el cuaderno y la melodía de este viaje?')
    button(m,'Conservar partida',pause)
    button(m,'Empezar de cero',()=>{s=initial();menu.close();audio.stopSong();audio.cancelNotes();scene?.quality(false);redraw()})
  })
  audio.play(false)
}
menu.onclose=()=>{
  paused=false
  if(comforting){comforting=false;audio.stopSong()}
  if(running)audio.play(s.sound)
}
$('pause').onclick=pause
$('book').onclick=book
$('gallery').onclick=()=>{
  const m=modal('El viaje')
  add(m,'p','Quince años después de despedirse de Mateo, Cecilia recibe una carta. Su amigo la espera en Sainte-Lyre, un pueblo de los Alpes suizos de apenas 41 habitantes. Tiene algo para ella que, según dice, «no se puede mandar por foto».')
  add(m,'p','Es Nochebuena. En el andén de Zúrich, Cecilia escucha por última vez la canción que quería llevarle de regalo. La grabación dura diez segundos. Siempre se detiene en la misma nota.')
  add(m,'p','Recorre los vagones, conoce a los pasajeros y sigue las pistas con una cámara prestada. Guarda un poco de película para el cielo de los Alpes.')
  add(m,'p','Una aventura en seis capítulos para Thendo y los Thendones. Puedes jugar a tu ritmo. Tu partida se guarda en este navegador.')
}
$('aiNote').onclick=()=>{
  const m=modal('Nota sobre la IA')
  add(m,'p','Buena parte de este juego (imágenes, escenas y programación) se creó con inteligencia artificial. Las decisiones sobre el sonido, el estilo artístico, la narrativa y la revisión de cada detalle las tomó una persona, con mucho cuidado. Sin esa ayuda, este pequeño juego no habría podido hacerse en cuatro días.')
}
const theme=coverTheme(()=>s)
player(theme)
snowfall($('cover'))
coverButtons()
scheduleDeparture()
$('board').onclick=async()=>{
  if(waitingForDeparture)return
  theme.stop(true)
  $('board').disabled=true
  audio??=railway()
  // The opening score decodes while the station textures load.
  if(s.active==='intro'&&!s.line)audio.music.prefetch('cruce')
  audio.dialogue.level(murmurVolume)
  audio.play(s.sound)
  if(s.active==='intro'){
    $('cover').inert=true
    $('board').textContent='Subiendo al tren…'
    await Promise.race([warmStation(),new Promise(resolve=>setTimeout(resolve,2700))])
    $('cover').inert=false
  }
  $('cover').hidden=true;$('ride').hidden=false
  if(!scene){
    try{
      const {createScene}=await import('./scene.js')
      scene=createScene(document.querySelector('#ride canvas'))
      scene.quality(s.low)
      try{sessionStorage.removeItem(retryKey)}catch{}
    }catch(err){
      if(await recovered(err,true))return
      console.warn('Vista ilustrada',err);$('ride').classList.add('flat')
    }
  }
  running=true;redraw();$('board').disabled=false
}
document.addEventListener('keydown',e=>{
  if(!running||menu.open||e.repeat)return
  if(boarding)return
  if(game?.press(e.key)){e.preventDefault();return}
  if($('ride').classList.contains('memo'))return
  if(skyKeys&&!story.hidden&&story.querySelector('.shutter')){
    const aim={ArrowLeft:[.14,0],ArrowRight:[-.14,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key]
    if(aim){e.preventDefault();scene?.look(...aim);return}
    if(e.code==='Space'){e.preventDefault();skyKeys.press();return}
  }
  if(exploration&&!world.hidden&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&exploration.press(e.key)){
    e.preventDefault();return
  }
  if(e.key==='Escape')pause()
  else if(e.key.toLowerCase()==='n')book()
  else if(e.key==='ArrowRight'||e.key==='ArrowUp')move(1)
  else if(e.key==='ArrowLeft'||e.key==='ArrowDown')move(-1)
  else if(e.code==='Space'&&story.querySelector('.advance')&&!story.hidden){
    e.preventDefault();story.querySelector('.advance').click()
  }
})
window.addEventListener('blur',releaseControls)
document.addEventListener('keyup',e=>{
  game?.release?.(e.key)
  if(skyKeys&&e.code==='Space')skyKeys.release()
})
document.querySelector('#ride canvas').addEventListener('webglcontextlost',e=>{
  e.preventDefault()
  cancelPassage()
  const capture=scene?.capture
  finishBoarding()
  scene=null
  $('ride').classList.add('flat')
  if(capture){
    const aurora=places[s.active]?.lines[s.line]?.type==='aurora'
    capture(base+(aurora?'exterior':s.active==='mirador'?'foto-grupo':'interior')+'.webp')
  }
  if(running)redraw()
})
function clockText(){const n=Math.ceil(s.remaining);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
let last=0
function frame(t){
  const dt=Math.max(0,(t-last)/1000)
  if(running&&!paused){
    if(!menu.open){
      // Keep the farewell and its sound cues together after an inactive tab.
      const step=scene?.room==='station'&&shot===9?Math.min(.15,dt):dt
      if(scene?.room==='station'){
        const duration=[0,8,10,10,10,6,10,8,6,departureTime][shot]||8
        const before=shotTime
        shotTime+=step
        scene.travel=Math.min(1,shotTime/duration)
        if([2,3,4,6].includes(shot)&&shotTime<duration&&Math.floor(before)!==Math.floor(shotTime))audio.steps()
      }
      if(s.active==='caja'&&s.line<places.caja.lines.findIndex(x=>x.type==="flood")&&Math.floor(t/1000)!==Math.floor(last/1000)){
        audio.note(1280,0,.031,.065)
        if(s.line<10&&Math.random()<.4)audio.hiss(.09)
      }
      if(passage){
        passage.time+=Math.min(.12,dt)
        if(passage.time>=passage.duration)passage.arrive()
      }else if(boarding)boarding(dt)
      else game?.tick(step)
      // The painted street becomes the backdrop of the 3D walk at 17 s.
      drawSnow(scene?.film?.type==='town'?'calle':illustration,dt,s.low)
    }
    if(!menu.open&&$('clock')){
      s.remaining=Math.max(0,s.remaining-dt)
      const sec=Math.ceil(s.remaining)
      if(sec!==clockLast){
        clockLast=sec;save()
        $('clock').querySelector('strong').textContent=clockText()
        $('clock').style.setProperty('--sec',(180-sec)*6+'deg')
        audio.note(1020,0,.042,.18,'triangle')
        if(sec===30)audio.note(730,0,.97,.42)
      }
      if(!sec){
        audio.hiss()
        s.stay=1;s.timedOut=true
        s.line=places.butaca.lines.findIndex(l=>l.type==='timer')
        next()
      }
    }
    if(scene&&(!village()||scene.film)&&(!menu.open||scene.capture)){
      // Sampled station gestures can catch up with sound on slow frames.
      const stationFilm=scene.film?.type==='sapins'||scene.film?.type==='bench'
      const limit=stationFilm?.5:.1
      const choices=world.hidden?null:exploration
      scene.update(Math.min(limit,dt),choices?.interest)
      if(choices?.targets.length)scene.projectTargets(choices)
    }
  }
  last=t
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

// The original painted cover stays visible until the first complete frame.
import('./cover.js').then(({mountCover})=>mountCover($('cover'))).catch(error=>{
  console.warn('Portada ilustrada',error)
  // Only while the envelope is closed. Later on, boarding takes care of it.
  if($('gift')&&!$('gift').classList.contains('unsealed'))recovered(error)
})
// She had already opened the envelope before the page had to load again.
try{
  const again=sessionStorage.getItem(retryKey)
  if(again?.endsWith('|cover')){
    sessionStorage.setItem(retryKey,again.split('|')[0])
    $('gift')?.remove()
    $('cover').inert=false
  }
}catch{}

// Read-only probe for automated playthroughs on a local server. Never on the published site.
if(localPreview)globalThis.__qa={get s(){return s},places,get running(){return running},get boarding(){return !!boarding},get passage(){return !!passage},get scene(){return scene}}
if(debugging){
  $('gift')?.remove()
  $('cover').inert=false
  import('./debug.js').then(({install})=>install({
    rooms,places,initial,add,button,modal,menu,current:()=>s,
    suspend(){releaseControls();paused=true;audio?.play(false);theme.stop()},
    jump(state){
      if(running)home()
      else menu.close()
      s=state
      shotTime=0
      $('board').click()
    }
  }))
}
