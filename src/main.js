import './style.css'
import { rooms, documents, progression, talks } from './story.js'
import { makeWorld } from './world.js'
import { audio } from './audio.js'

const base=new URL(import.meta.env.BASE_URL,document.baseURI).href
const key='hotel-santa-cecilia-v1'
const app=document.querySelector('#app')
const fresh=()=>({room:'lobby',found:[],archived:false,melody:false,access:false,verified:false,ended:'',sound:true,started:false})
function read(){
  try {
    const saved=JSON.parse(localStorage.getItem(key))
    if(saved && rooms[saved.room] && Array.isArray(saved.found)) return {...fresh(),...saved}
  } catch { /* A blocked or cleared storage starts a new stay. */ }
  return fresh()
}
let state=read()
let playing=false, world, sound=false, dialogueNext=null, opener=null
const has=id=>state.found.includes(id)
const done=id=>has(id)||Boolean(state[id])
function save(){
  try {
    localStorage.setItem(key,JSON.stringify(state))
    return true
  } catch { return false }
}

app.innerHTML=`
  <header class="masthead">
    <a class="brand" href="./" aria-label="Hotel Santa Cecilia, portada"><span class="seal">SC</span><span>HOTEL SANTA CECILIA<small>EST. 1998</small></span></a>
    <div class="mastdate">24 DIC 2026 <span>✦</span> NIEVE EN LA COSTA</div>
    <button class="quiet" id="sound" type="button" aria-pressed="false">Activar sonido</button>
  </header>
  <main>
    <section id="cover" class="cover" aria-labelledby="title" style="--cover:url('${base}portada.webp')">
      <div class="cover-snow" aria-hidden="true"></div>
      <div class="cover-content">
        <div class="eyebrow"><span></span> UN MISTERIO DE NOCHEBUENA</div>
        <h1 id="title">Hotel<br>Santa Cecilia</h1>
        <p class="tagline">Hay 25 habitaciones en este hotel.<br>La tuya es la 26.</p>
        <div class="cover-actions"><button class="primary" id="start"></button><button class="quiet" id="restart" hidden>Nueva partida</button></div>
      </div>
      <div class="cover-stamp" aria-hidden="true"><span>RESERVA</span><strong>26</strong><span>24 DIC</span></div>
    </section>
    <section id="game" class="game" hidden aria-label="Partida">
      <div class="stage">
        <div class="stage-label"><span id="location"></span><b id="time"></b></div>
        <canvas id="world" aria-label="Escenario tridimensional del hotel"></canvas>
        <div id="markers" class="markers"></div>
        <p id="fallback" class="fallback" hidden>Vista 3D no disponible. Puedes investigar desde la lista de la habitación.</p>
      </div>
      <aside class="sidebar">
        <div class="eyebrow">EXPEDIENTE 026</div>
        <h2>Cuaderno</h2>
        <p class="goal" id="goal"></p>
        <button class="primary" id="notebook">Consultar pistas <span id="count"></span></button>
        <details open><summary>En esta habitación</summary><div id="room-actions"></div></details>
        <button class="quiet" id="model" aria-pressed="false">Ver a Cecilia</button>
        <button class="quiet" id="hint">Pedir una pista</button>
      </aside>
    </section>
  </main>
  <footer><span>❄ &nbsp; Una estancia para Thendo</span><span id="status">AVENTURA 3D · PARTIDA LOCAL</span><span class="keyboard"><kbd>W A S D</kbd> mover &nbsp; <kbd>E</kbd> examinar</span></footer>
  <dialog id="modal" aria-labelledby="modal-title"></dialog>
`
const $=selector=>app.querySelector(selector)
const modal=$('#modal')
const cover=$('#cover')
const game=$('#game')
let fallback=false
const button=(text,action,classes='primary')=>{
  const element=document.createElement('button')
  element.type='button'
  element.className=classes
  element.textContent=text
  element.addEventListener('click',action)
  return element
}
function refresh(){
  $('#start').textContent=state.ended?'Ver factura →':state.started?'Continuar estancia →':'Registrarse →'
  $('#restart').hidden=!state.started
  $('#sound').textContent=sound?'Sonido activado':'Activar sonido'
  $('#sound').setAttribute('aria-pressed',String(sound))
  $('#count').textContent=String(state.found.length).padStart(2,'0')
  $('#goal').textContent=state.ended?'La estancia ha concluido.':rooms[state.room].objective
  if(!playing) return
  $('#status').textContent=save()?'PARTIDA GUARDADA':'PARTIDA EN MEMORIA'
}
function enter(id){
  state.room=id
  const room=rooms[id]
  $('#location').textContent=room.name
  $('#time').textContent=room.time
  $('#room-actions').replaceChildren(...room.spots.map(([spot,text])=>button(text,()=>inspect(spot),'room-item')))
  if(viewing) preview(false)
  world?.visit(id,room.spots)
  refresh()
}
function start(){
  playing=true
  state.started=true
  cover.hidden=true
  game.hidden=false
  sound=audio.set(state.sound)
  if(!world && !fallback){
    try { world=makeWorld($('#world'),$('#markers'),inspect) } catch {
      fallback=true
      $('#model').hidden=true
      $('#fallback').hidden=false
    }
  }
  enter(state.room)
  world?.focus(true)
  if(state.ended) ending()
}
function show(kicker,title,description){
  if(!modal.open) opener=document.activeElement
  world?.focus(false)
  dialogueNext=null
  modal.replaceChildren()
  const top=document.createElement('div')
  top.className='dialog-top'
  top.append(Object.assign(document.createElement('span'),{textContent:kicker}),button('×',()=>modal.close(),'close'))
  top.lastChild.setAttribute('aria-label','Cerrar')
  const h=document.createElement('h2')
  h.id='modal-title'
  h.textContent=title
  modal.append(top,h)
  if(description){
    const p=document.createElement('p')
    p.className='dialog-copy'
    p.textContent=description
    modal.append(p)
  }
  if(!modal.open) modal.showModal()
  return modal
}
function storeDoc(id){
  if(!has(id)) state.found.push(id)
  refresh()
}
function evidence(id){
  storeDoc(id)
  const [title,copy]=documents[id]
  show('PISTA ARCHIVADA',title,copy).append(button('Guardar en el cuaderno',()=>modal.close()))
}
function say(lines,finish=()=>modal.close()){
  let index=0
  function line(){
    const [speaker,words]=lines[index]
    show('CONVERSACIÓN',speaker,words)
    if(speaker==='Cecilia'){
      const portrait=document.createElement('img')
      portrait.src=base+'cecilia.webp'
      portrait.className='portrait'
      portrait.alt='Cecilia'
      portrait.addEventListener('error',()=>portrait.remove())
      modal.querySelector('.dialog-copy').before(portrait)
    }
    dialogueNext=()=>{
      index+=1
      if(index===lines.length) finish()
      else line()
    }
    const next=button(index===lines.length-1?'Continuar':'Siguiente →',dialogueNext)
    modal.append(next)
    next.focus()
  }
  line()
}
function notebook(){
  show('EXPEDIENTE 026','Cuaderno de Cecilia',state.found.length?'':'Las pistas que recojas quedarán registradas aquí.')
  for(const id of state.found){
    if(!documents[id]) continue
    const [name,copy]=documents[id]
    const details=document.createElement('details')
    const summary=document.createElement('summary')
    summary.textContent=name
    const p=document.createElement('p')
    p.textContent=copy
    details.append(summary,p)
    modal.append(details)
  }
}
function puzzle(title,copy,fields,check,success){
  show('INVESTIGACIÓN',title,copy)
  const form=document.createElement('form')
  for(const field of fields){
    const label=document.createElement('label')
    label.textContent=field.label
    const input=document.createElement(field.options?'select':'input')
    input.name=field.name
    input.required=true
    if(field.options) for(const value of field.options) input.append(new Option(value,value))
    else {
      input.inputMode='numeric'
      input.maxLength=field.maxLength??5
      input.autocomplete='off'
      input.placeholder=field.placeholder??''
    }
    label.append(input)
    form.append(label)
  }
  const feedback=document.createElement('p')
  feedback.className='feedback'
  feedback.setAttribute('role','status')
  const submit=button('Confirmar',()=>{})
  submit.type='submit'
  form.append(feedback,submit)
  form.addEventListener('submit',event=>{
    event.preventDefault()
    const result=check(Object.fromEntries(new FormData(form)))
    if(result) feedback.textContent=result
    else success()
  })
  modal.append(form,button('Consultar cuaderno',notebook,'quiet'))
}
function music(){
  if(!state.archived) return show('SALÓN','Piano','Solo hay tres notas escritas en una servilleta. Quizá el archivo tenga la grabación completa.')
  if(state.melody) return evidence('transfer')
  show('SALÓN','Piano del hotel','Toca los cuatro pulsos de la partitura. La pausa tiene su propia tecla.')
  let sequence=[]
  const readout=document.createElement('p')
  readout.className='sequence'
  readout.setAttribute('aria-live','polite')
  const keyboard=document.createElement('div')
  keyboard.className='piano'
  const update=()=>{readout.textContent=Array.from({length:4},(_,i)=>sequence[i]??'—').join('  /  ')}
  update()
  for(const note of ['DO','RE','MI','FA','SOL','PAUSA']){
    keyboard.append(button(note,()=>{
      if(sequence.length===4) sequence=[]
      sequence.push(note)
      audio.note(note)
      update()
      if(sequence.length===4){
        if(sequence.join(',')==='SOL,MI,PAUSA,RE'){
          state.melody=true
          evidence('transfer')
        } else readout.textContent+=' · La grabación no encaja'
      }
    },'room-item'))
  }
  modal.append(readout,keyboard,button('Empezar de nuevo',()=>{sequence=[];update()},'quiet'),button('Consultar cuaderno',notebook,'quiet'))
}
function ending(){
  const broadcast=state.ended==='broadcast'
  show('CHECK-OUT · 25 DIC','Factura de la habitación 26',broadcast
    ?'La luz roja de la cabina se apaga. Los Thendones escuchan la canción. Después viene un segundo entero en el que nadie escribe.'
    :'Cecilia se guarda la cinta. Cuando cruza el patio, la nieve amortigua sus pasos. Por primera vez desde que llegó, son más de las 16:47.')
  const receipt=document.createElement('div')
  receipt.className='receipt'
  for(const line of ['Alojamiento · 1 noche','Segundo de silencio · Incluido','Importe pendiente · 0,00 €','Feliz Navidad, Thendo.']) receipt.append(Object.assign(document.createElement('p'),{textContent:line}))
  modal.append(receipt, button('Volver a la portada',()=>{
    modal.close()
    playing=false
    audio.set(false)
    sound=false
    game.hidden=true
    cover.hidden=false
    refresh()
  }))
}
function departure(){
  if(state.ended) return ending()
  show('HABITACIÓN 26','El último segundo','Los Thendones dejaron la línea abierta para que decidas qué hacer con la cinta.')
  function conclude(choice){
    state.ended=choice
    refresh()
    audio.ending()
    ending()
  }
  modal.append(button('Transmitir la canción',()=>conclude('broadcast')),button('Llevarte la cinta',()=>conclude('keep'),'quiet'))
}
const examine={
  desk:()=>has('key')?say([['Recepcionista','En cuanto encuentre la habitación, comuníquenos dónde está. Así podemos cobrarle por la vista.']]):say(talks.desk,()=>evidence('key')),
  tree:()=>show('RECEPCIÓN','Árbol de Navidad','La estrella pertenece a una vajilla. Del árbol cuelga un gorro rojo con una etiqueta: «Concurso de baile. Devolver a la ganadora».'),
  window:()=>evidence('postcard'),
  clock:()=>show('RECEPCIÓN','Reloj de pared','Marca las 16:47. El segundero avanza hasta el doce y vuelve a caer un segundo. Bajo el reloj hay una etiqueta: HORA LOCAL.'),
  map:()=>evidence('plan'),
  guest:()=>say(talks.guest,()=>evidence('slip')),
  archive:()=>has('key')?enter('archive'):show('PASILLO','Archivo cerrado','El lector pide una llave de huésped. Recepción sigue abierta.'),
  shadow:()=>show('PASILLO','Papel de pared','Alguien arrancó un trozo con forma de mirilla. Detrás, otra capa de papel está tibia.'),
  ledger:()=>evidence('log'),
  notice:()=>evidence('circular'),
  cassette:()=>state.archived?evidence('tape'):show('ARCHIVO','Casete 26','La cinta está bajo llave. Un cable va de la caja al monitor.'),
  screen:()=>state.archived?evidence('tape'):puzzle('Registro de llamadas','Recupera la llamada recibida a las 16:47 hora local. Introduce su hora según el registro del archivo, su habitación y su clasificación.',[
    {label:'Hora en Lima',name:'time',placeholder:'HH:MM'},
    {label:'Habitación',name:'room',placeholder:'00',maxLength:2},
    {label:'Resultado',name:'status',options:['ATENDIDA','AUSENTE','DEVUELTA']}
  ],data=>data.time.replace(':','').trim()!=='1047'?'Comprueba la postal o la nota de la puerta 13.':data.room!=='26'||data.status!=='DEVUELTA'?'La hora coincide. Revisa la fila del registro.':'',()=>{
    state.archived=true
    evidence('tape')
  }),
  singer:()=>say(talks.singer),
  music:()=>evidence('score'),
  piano:music,
  table:()=>show('SALÓN','Mesa reservada','Hay veinticinco copas y un solo sobre de azúcar. El cartel dice PRIVADO. Alguien ha dibujado una sandía en el reverso.'),
  man:()=>say(talks.man),
  plate:()=>evidence('valve'),
  dial:()=>state.access?enter('booth'):puzzle('Servicio de mantenimiento','Introduce las tres cifras del resguardo. La última identifica la válvula que lleva cerrada desde 1998.',[
    {label:'Código',name:'code',placeholder:'000',maxLength:3}
  ],data=>!state.melody?'Falta el resguardo del piano.':data.code!=='267'?'Revisa el número de la voz y qué válvula corresponde a la piscina.':'',()=>{
    state.access=true
    enter('booth')
    show('CABINA','Señal recuperada','En el monitor parpadea un rótulo: «Nochebuena · Última transmisión». El contador de espectadores sube a veinticinco.')
  }),
  letters:()=>evidence('guests'),
  mirror:()=>say(talks.mirror,()=>evidence('glass')),
  signal:()=>state.verified?show('CABINA','Centralita','Línea 26 libre. Ya puedes cruzar el pasillo de servicio.'):puzzle('Centralita','Hay veinticinco voces en la línea y veintiséis sobres. La centralita te pide clasificar el sobre que queda.',[
    {label:'Remitente del sobre 26',name:'sender',options:['La cantante','Un Thendón','Sin remitente']},
    {label:'¿Qué dejaron los demás?',name:'message',options:['Una contraseña','Un segundo de silencio','Una grabación de aplausos']}
  ],data=>!has('guests')?'Lee la correspondencia que dejaron junto a los monitores.':data.sender!=='Sin remitente'||data.message!=='Un segundo de silencio'?'Comprueba las firmas y la petición escrita en los sobres.':'',()=>{
    state.verified=true
    refresh()
    show('LÍNEA 26','Un segundo libre','Durante un segundo, la luz de la cabina se apaga. Al encenderse de nuevo, hay una puerta donde antes estaba el reflejo.')
  }),
  room26:()=>state.verified?enter('room26'):show('CABINA','Pasillo de servicio','El vidrio devuelve la imagen de una puerta que no puedes tocar. La centralita sigue ocupada.'),
  recorder:()=>say(talks.recorder,departure),
  receipt:()=>state.ended?ending():show('HABITACIÓN 26','Factura provisional','El importe de la estancia ya se pagó. Queda un cargo pendiente: «Un segundo de silencio».')
}
function inspect(id){
  if(modal.open) return
  if(viewing) preview(false)
  if(examine[id]) examine[id]()
  else if(rooms[id]) enter(id)
}
let viewing=false
function preview(value){
  viewing=value
  world?.portrait(value)
  $('#model').setAttribute('aria-pressed',String(value))
  $('#model').textContent=value?'Volver al hotel':'Ver a Cecilia'
  $('#markers').hidden=value
  $('#location').textContent=value?'Cecilia · Arrastra para girar':rooms[state.room].name
}
$('#model').onclick=()=>preview(!viewing)
$('#start').onclick=start
$('#restart').onclick=()=>{
  show('RECEPCIÓN','¿Otra estancia?','Empezar de nuevo sustituirá tu partida guardada.')
  modal.append(button('Empezar de nuevo',()=>{state=fresh();modal.close();start()}),button('Conservar partida',()=>modal.close(),'quiet'))
}
$('#sound').onclick=()=>{
  sound=audio.set(!sound)
  state.sound=sound
  refresh()
  if(playing) save()
}
$('#notebook').onclick=notebook
$('#hint').onclick=()=>show('RECEPCIÓN','Una pista',progression.find(([id])=>!done(id))?.[1]??'Ya puedes consultar la factura.')
modal.addEventListener('close',()=>{
  dialogueNext=null
  world?.focus(playing)
  if(opener?.isConnected && opener.getClientRects().length) opener.focus()
})
window.addEventListener('blur',()=>{world?.focus(false)})
window.addEventListener('focus',()=>{world?.focus(playing&&!modal.open)})
const movement=['w','a','s','d','arrowup','arrowleft','arrowdown','arrowright']
window.addEventListener('keydown',e=>{
  const key=e.key.toLowerCase()
  if(modal.open || !playing || e.ctrlKey || e.altKey || e.metaKey) return
  if(viewing && (movement.includes(key)||key==='escape'||key==='e')) preview(false)
  if(movement.includes(key)){
    e.preventDefault()
    world?.key(key,true)
  }
  if(e.repeat) return
  if(key==='e') world?.closest()
  if(key==='n') notebook()
})
window.addEventListener('keyup',e=>world?.key(e.key.toLowerCase(),false))
refresh()
