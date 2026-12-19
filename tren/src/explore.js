// The same action is reachable from the 3D subject and from the controls.
// Belongings in Cecilia's bag have no fabricated position in the compartment.
const actions={
  sobre:['Leer la carta de Mateo','letter'],
  revisora:['Hablar con la revisora','talk','guide'],
  viajera:['Saludar a la señora','talk','singer'],
  camara:['Examinar la cámara','camera'],
  asiento:['Revisar mi móvil','phone'],
  cristal:['Mirar por la ventanilla','window',[1.65,1.75,-3.55]],
  tazas:['Compartir un chocolate','cup','clerk'],
  postal:['Mirar la foto antigua','photo'],
  paneton:['Investigar el último trozo','search','clerk'],
  nina:['Hablar con la niña','talk','child'],
  trompo:['Enseñar la canción','music',[.86,.97,1.32]],
  ventano:['Hablar con la revisora','talk','guide'],
  dibujo:['Ver el dibujo de Vale','photo'],
  espejo:['Mirar mi reflejo','window',[-1.65,1.66,3.82]],
  mary:['Hablar con la escritora','talk','author'],
  pagina:['Ayudar a la escritora','book','author'],
  butaca:['Despedirme de Inés','talk','singer'],
  rojo:['Hablar con la revisora','talk','guide'],
  mensajes:['Leer mis mensajes','phone'],
  aviso:['Escuchar el aviso','sound'],
  cuentos:['Contar un cuento','book','man'],
  piano:['Acercarme al piano','music','guide'],
  ventana:['Mirar la escarcha','window',[-1.65,1.65,.65]],
  llamada:['Contestar a Mateo','phone'],
  mirador:['Bajar al mirador','mountain'],
  tren:['Volver al tren','train']
}

const paths={
  talk:'M20.8 11c0 4.4-4 7.6-8.8 7.6-1 0-2-.1-3-.4L4 21l1.3-5A7 7 0 0 1 3 11c0-4.3 4-7.6 9-7.6s8.8 3.3 8.8 7.6Z M8 11h.35m3.5 0h.35m3.5 0h.35',
  letter:'M2 5h20v14H2z M2 5l10 8L22 5M2 19l7-8m6 0 7 8',
  camera:'M2 7h5l2-3h6l2 3h5v13H2Z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0M18 10h1',
  phone:'M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2M10 5h4m-3 14h2',
  window:'M5 3h14q2 0 2 3v12q0 3-2 3H5q-2 0-2-3V6q0-3 2-3M3 8h18M4 18l5-6 5 6m-2-3 4-4 5 6',
  cup:'M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 10h2a3 3 0 0 1 0 6h-2M8 3q-2 1 0 3m5-3q-2 1 0 3M2 21h18',
  photo:'M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 6 M18 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  search:'M16 9A7 7 0 1 1 2 9a7 7 0 0 1 14 0m-2 5 8 8',
  music:'M8 17V6l12-3v12M8 10l12-3M8 17a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0M20 15a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  train:'M8 3h8q3 0 3 3v9q0 3-3 3H8q-3 0-3-3V6q0-3 3-3M5 11h14M8 15h1m6 0h1M9 18l-4 4m10-4 4 4',
  sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
  mountain:'M1 19l8-14 8 14ZM13 12l3-5 7 12h-6M6 11l2 1 2-2 2 1',
  lock:'M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3M12 14v3',
  check:'M4 12l5 5L20 6'
}
function icon(parent,key){
  const ns='http://www.w3.org/2000/svg'
  const svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path')
  svg.setAttribute('viewBox','0 0 24 24')
  svg.setAttribute('aria-hidden','true')
  path.setAttribute('d',paths[key])
  svg.append(path)
  parent.append(svg)
}

export function explore({world,add,button,options,done,missing,activate}){
  const tray=add(world,'div','','actions')
  tray.setAttribute('role','group')
  tray.setAttribute('aria-label','Acciones de Cecilia')
  const targets=[]
  let interest=null
  const buttons=options.map((p,i)=>{
    const seen=done(p.id),locked=missing(p).length>0
    let [text,type,subject]=actions[p.id]||[p.name,'book']
    // Once Vale has introduced herself, talking to her continues the song.
    if(done('nina')&&p.id==='nina')subject=null
    if(done('nina')&&p.id==='trompo')subject='child'
    const key='QER'[i]
    const run=()=>activate(p)
    const el=button(tray,'',run,'spot '+(seen?'remembered':locked?'pending':'available'))
    el.dataset.id=p.id
    el.setAttribute('aria-keyshortcuts',key)
    const label=seen?'Recordar · '+p.name:text
    el.setAttribute('aria-label',locked?text+'. Ver pistas pendientes':label)
    icon(el,seen?'check':locked?'lock':type)
    add(el,'span',label)
    add(el,'kbd',key).setAttribute('aria-hidden','true')
    if(subject&&!seen){
      const pin=button(world,'',run,'subject'+(locked?' pending':''))
      pin.hidden=true
      pin.tabIndex=-1
      pin.onmousedown=e=>e.preventDefault()
      pin.setAttribute('aria-hidden','true')
      pin.dataset.for=p.id
      const badge=add(pin,'span')
      icon(badge,locked?'lock':type)
      const attention=active=>{
        if(!locked&&typeof subject==='string')interest=active?subject:null
      }
      for(const b of [el,pin]){
        const peer=b===el?pin:el
        b.onpointerenter=()=>{peer.classList.add('linked');attention(true)}
        b.onpointerleave=()=>{peer.classList.remove('linked');attention(false)}
      }
      el.onfocus=el.onpointerenter
      el.onblur=el.onpointerleave
      targets.push({subject,pin})
    }
    return el
  })
  return {tray,targets,get interest(){return interest},press(key){
    const index='qer'.indexOf(key.toLowerCase())
    if(!buttons[index])return false
    buttons[index].click()
    return true
  }}
}
