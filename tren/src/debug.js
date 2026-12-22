import {grandmaMemory} from './story.js'
import './debug.css'
const labels={
  reveal:"Reconocimiento",complete:"Canción y desaparición",compose:"Componer",pause:"Silencio",
  signal:"Farol",tears:"Lágrimas",sendnote:"Enviar la nota",postcards:"Postales",thanks:"Agradecimientos",
  farewell:"Despedida",flood:"Los Thendones",block:"Bloqueo",street:"Camino al taller",steps:"Caminar al banco",
  timer:"Decisión",voicenote:"Nota de voz",platform:"Andén jugable",threads:"Atar cabos",walkFilm:"Camino al mirador",fx:"Cambio de escena",
  aurora:"Fotografiar la aurora",selfie:"Foto de grupo",tunnelEntry:"Entrada al túnel",photo:"Fotografía",
  motif:"Melodía",choose:"Elección",quiz:"Acertijo",title:"Título",depart:"Salida",pagePhoto:"Foto de Mary",
  dawn:"La mañana en el banco",linger:"Quedarse un ratito más",clues:"Pistas",papers:"Páginas",spin:"Trompo",curve:"Curva",rescue:"Rescate",balcon:"Las luces del valle"
}

// Derive locations from the same route as the game. Optional encounters are
// inserted after their prerequisites, even when they have no exploration spot.
export function install({rooms,places,initial,add,button,modal,menu,current,suspend,jump}){
  const original=current()
  const route=[]
  function entry(id,chapter,stop=0){
    route.push({id,chapter,stop,name:places[id]?.name||({intro:'Andén de Zúrich',end:'Dedicatoria'})[id]})
  }
  entry('intro',0)
  rooms.forEach((room,c)=>{
    if(room.arrive)entry(room.arrive.id,c)
    room.stops.forEach((pair,n)=>pair.forEach(p=>{
      entry(p.id,c,n)
      if(p.id==='revisora')entry('papa',c,n)
      if(p.id==='ventano')entry('paneton',c,0)
      if(p.id==='butaca')entry('balcon',c,n)
    }))
  })
  entry('end',5)
  const at=(id,type)=>places[id].lines.findIndex(l=>l.type===type)
  function start(id,line=0,explore=false,extra={}){
    const index=route.findIndex(r=>r.id===id)
    const {chapter,stop}=route[index]
    const done=route.slice(0,index).map(r=>r.id).filter(k=>k!=='intro')
    const {music,sound,low}=current()
    const state={...initial(),chapter,stop,done,active:id,line,music,sound,low,
      caption:original.caption??1,tale:original.tale??0,maryLine:original.maryLine??2,
      spinRecord:original.spinRecord??5,cups:2,child:1,maryReply:1,rest:1}
    if(done.includes('butaca')||id==='butaca'&&line>at(id,'timer'))state.stay=original.stay??1
    if(done.includes('balcon'))state.lights=['papa','comunidad','pasitos','montana','llorar']
    if(chapter>=3)state.photos={...original.photos}
    const count=done.includes('mirador')?4:id!=='mirador'?0:
      line>at(id,'selfie')?4:line>at(id,'aurora')?3:0
    state.aurora=['exterior','valle','parada','foto-grupo'].slice(0,count).map((name,i)=>
      original.aurora[i]||{src:'./'+name+'.webp',caption:'Foto de prueba '+(i+1)})
    if(id==='end'||id==='caja'&&line>at(id,'compose')){
      state.path=original.path??0
      state.notes=original.notes.length===4?[...original.notes]:[59,62,66,69]
    }
    if(explore)state.active=null
    Object.assign(state,extra)
    jump(state)
  }
  const shortcuts=[
    ['Llegada','llegada'],['Mateo','amigo'],['Caminar al banco','amigo',at('amigo','steps')],['El banco','banco'],
    ['Reconocimiento','banco',at('banco','reveal')],
    ['Lágrimas','banco',places.banco.lines.indexOf(grandmaMemory)],
    ['El taller','caja'],['Componer','caja',at('caja','compose')],
    ['Canción y desaparición','caja',at('caja','complete')],
    ['Silla vacía','caja',at('caja','complete')+1],
    ['Carta','caja',at('caja','paper')],['Despedida','caja',at('caja','farewell')],
    ['La misma luna','caja',places.caja.lines.findIndex(l=>typeof l==='string'&&l.startsWith('Cecilia|Sal al patio'))],
    ['La mañana en el banco','caja',places.caja.lines.findIndex(l=>typeof l==='string'&&l.startsWith('Sainte-Lyre · 08:15|'))],
    ['Las doce en Lima','caja',places.caja.lines.findIndex(l=>typeof l==='string'&&l.startsWith('Taller · 06:00|'))],
    ['Postales del epílogo','caja',at('caja','postcards')],['Dedicatoria','end']
  ]
  function open(){
    if(document.getElementById('board').disabled||document.getElementById('music').open)return
    suspend()
    const panel=add(modal('Pruebas · F8'),'section','','debugPanel')
    add(panel,'small','Partida temporal · Los saltos no se guardan. Las fotos y notas que falten se simulan.')
    add(panel,'h2','Explorar los vagones')
    const cars=add(panel,'div','','debugLinks')
    for(const room of rooms.slice(0,4)){
      button(cars,room.title,()=>start(room.stops[0][0].id,0,true))
    }
    add(panel,'h2','Estación de Zúrich')
    const station=add(panel,'div','','debugLinks')
    button(station,'Paso a nivel',()=>start('intro'))
    button(station,'Andén de Zúrich',()=>start('intro',at('intro','title')))
    button(station,'Andén jugable',()=>start('intro',at('intro','platform')))
    // The voice note starts as soon as she takes a step; the door needs the whole script.
    button(station,'Nota de voz',()=>start('intro',at('intro','platform'),false,{walk:{x:2,z:-90,yaw:Math.PI,stage:3,talked:[],doubt:false}}))
    button(station,'Puerta del coche 01',()=>start('intro',at('intro','platform'),false,{walk:{x:1.6,z:-186,yaw:Math.PI,stage:5,talked:[],doubt:true}}))
    button(station,'Despedida en la ventanilla',()=>start('intro',at('intro','depart')))
    button(cars,'El mar de nubes',()=>start('balcon',0,false,{lights:['papa','comunidad','pasitos'],valley:{id:'nubes',i:0,pct:52,called:true}}))
    add(panel,'h2','Final en Sainte-Lyre')
    const links=add(panel,'div','','debugLinks')
    for(const [name,id,i] of shortcuts)if(i==null||i>=0)button(links,name,()=>start(id,i))
    add(panel,'h2','Ir a una escena')
    function field(name){
      return add(add(panel,'label',name),'select')
    }
    const chapter=field('Capítulo'),spot=field('Escena'),line=field('Momento')
    rooms.forEach((r,i)=>chapter.add(new Option(r.time+' · '+r.title,i)))
    const now=current()
    chapter.value=now.chapter
    spot.onchange=()=>{
      line.replaceChildren()
      const lines=places[spot.value]?.lines
      line.parentElement.hidden=!lines
      lines?.forEach((part,i)=>{
        const label=typeof part==='string'?part.replace('|',' · '):part.title||labels[part.type]||part.type||'Diálogo según tus decisiones'
        line.add(new Option((i+1)+' · '+label.slice(0,90),i))
      })
      if(spot.value===now.active)line.value=now.line
    }
    chapter.onchange=()=>{
      spot.replaceChildren()
      route.filter(r=>r.chapter===+chapter.value).forEach(r=>spot.add(new Option(r.name,r.id)))
      if(+chapter.value===now.chapter&&now.active)spot.value=now.active
      spot.onchange()
    }
    chapter.onchange()
    button(panel,'Ir a la escena →',()=>start(spot.value,+line.value),'ticket')
    button(panel,'Salir de pruebas',()=>{const url=new URL(location);url.searchParams.delete('debug');location.href=url})
  }
  button(document.body,'Pruebas · F8',open,'debugToggle')
  document.addEventListener('keydown',e=>{
    if(e.key!=='F8'||e.repeat)return
    e.preventDefault()
    if(menu.open&&menu.querySelector('.debugPanel'))menu.close()
    else open()
  })
  open()
}
