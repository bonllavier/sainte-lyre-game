// Ejecutar desde tren con node tools/guion.mjs [--check]. No lee partidas.
import {readFileSync,writeFileSync} from 'node:fs'
import {rooms,prologue,dadScene,mystery,seen,chorus,platformScript} from '../src/story.js'
import {scripts,thoughts,log} from '../src/valleyStory.js'
import {papers} from '../src/events.js'
import {flood,tablon,carta,titles,real} from '../src/thendones.js'
import {paths,scales,lyrics,phraseLength,draftLength,fullLength,glassLength} from '../src/song.js'
import {conversation} from '../src/conversation.js'

const file=name=>new URL('../'+name,import.meta.url)
const read=name=>readFileSync(file(name),'utf8')
const out=[],add=(...items)=>out.push(...items)
const code=x=>'\x60'+x+'\x60'
const list=items=>items.map(x=>'- '+x).join('\n')
const dialogue=x=>x==null?'Se omite este turno.':x.replace(/^([^|]+)\|/,'**$1** — ').replaceAll('\n','  \n')
const heading=(id,text)=>add('<a id="esc-'+id+'"></a>','## '+text+' · '+code(id))
const route=[{id:'intro',name:'Andén de Zúrich',lines:prologue,track:null}]
for(const [chapter,r] of rooms.entries()){
  const include=(p,via)=>route.push({...p,chapter,via})
  if(r.arrive)include(r.arrive,'Entrada automática')
  r.stops.forEach((stop,n)=>stop.forEach(p=>{
    include(p,chapter<4?'Tramo '+(n+1):'Secuencia automática')
    if(p.id==='revisora')include(dadScene,'Interrupción al terminar dos lugares del primer coche, sean cuales sean')
    if(p.id==='ventano')include(mystery,'Opcional al volver al tramo 1 tras ventano')
    if(p.id==='butaca')include({id:'balcon',name:'Las luces del valle',entry:log,lines:[]},'Automático después de la cuarta parada')
  }))
}
route.push({id:'end',chapter:5,name:'Dedicatoria',lines:[],via:'Después de los créditos',track:null})
const all=route.flatMap(p=>p.lines)
const choices=Object.fromEntries(all.filter(x=>x.type==='choose').map(x=>[x.key,x.answers]))
Object.assign(choices,{termo:['Si habló con la señora del termo en Zúrich','Si no habló con ella'],stay:['Bajar al andén','Quedarse o agotar el tiempo'],pose:['En el suelo','A medio llegar','En su sitio'],maryLine:['Papel I','Papel II','Papel III','Papel IV','Papel V'],timedOut:['Decide a tiempo','Se agota el reloj']})
function variants(fn){
  let key
  fn(new Proxy({},{get:(_,k)=>{key??=k;return 0}}))
  if(key==='cake'||key==='cups')return [[0,false,'Nada'],[1,false,'Un objeto'],[2,true,'Taza y panetón'],[2,false,'Dos tazas'],[3,true,'Todo salvo el trompo']].map(([cups,cake,label])=>[label,fn({cups,cake})])
  if(!choices[key])throw Error('Faltan variantes de '+key)
  const grouped=new Map()
  choices[key].forEach((label,i)=>{
    const text=fn({[key]:i})
    if(!grouped.has(text))grouped.set(text,[])
    grouped.get(text).push(label)
  })
  return [...grouped].map(([text,labels])=>[code(key)+' · '+labels.join(' / '),text])
}
const actions={
 title:'Zúrich · 24 de diciembre · 20:36. Rótulo durante 8 s.',
 depart:'En el pasillo, Cecilia mira al padre junto a la ventanilla y sigue su mirada hasta el andén. Se apaga el viento, se oye el escape de aire y el tren toma velocidad. Un niño de gorro rojo corre saludando, tropieza y cae de rodillas. El padre baja la mano y Cecilia se inclina hacia el cristal. La madre se agacha a ayudarlo. El niño se levanta y los dos vuelven a saludarse. A los 8,3 s empieza el fundido de 1,1 s hacia el coche 01.',
 voicenote:'Cecilia saca el móvil del bolso, mira la pantalla y se lo acerca al oído. Suena la nota de diez segundos. Al terminar, baja el móvil y espera mirando la pantalla. «Borrar» o Espacio permite interrumpir la toma. Cecilia toca la pantalla, guarda el móvil en el bolso y vuelve a sonar el tema del andén.',
 interrupt:'Dos tonos de notificación, 790 y 932 Hz. Continúa sin pedir clic.',
 curve:'«Prepararme». Hay 6 s para sujetar dos tazas y el panetón. El trompo rueda siempre. Se conservan cups y cake.',
 count:'Cuenta hasta diez en 4 s. Si Cecilia mira antes, Vale protesta «¡Tramposa! ¡Te vi mirando!».',
 rescue:'Plano de 7 s. Un farol rojo ilumina a Vale y se aleja hacia la puerta. Quien lo lleva permanece en sombra. Vale levanta la mirada. Aparece «Acercarme →».',
 timer:'Zürich HB · 22:52. Elegir «Bajar al andén» o «Quedarme en mi asiento». La cuenta ya corre desde la orden clock. Al llegar a cero se queda.',
 selfie:'Temporizador de 10 s. Correr o pulsar Espacio varias veces. El hielo resta avance. Bajo 31 % cae, desde 31 % llega a medias, desde 80 % llega a su sitio. Sin WebGL se usa la pose intermedia.',
 pagePhoto:'La tercera página de Mary. Se puede seguir sin foto. Si se fotografía, se usa la primera aurora o la foto de grupo de respaldo.',
 reveal:'La revisora se gira. Bajo la luz del andén, las mismas gafas, la raya del pelo, la misma sonrisa torcida.',
 block:'Primer intento. A los 12 s aparece «Mala vale. En blanco, no.». «Otra vez» activa el temblor y el segundo intento, que se corta a los 9,15 s.',
 tears:'Taller desenfocado durante 3 s. «Cecilia se tapa la cara. Llora. Nadie le dice que no llore.»',
 sendnote:'Abuelita ❤️ · Nota de voz 13 · 0:35 · «Abuelita: aquí está el luego.». Pulsar «Enviar». El recibo y la respuesta pertenecen a los turnos siguientes.',
 farewell:'Sainte-Lyre · 25 de diciembre · 00:20. Plano de despedida, viento al 32 % del nivel de referencia y botón «Epílogo →». Duración máxima de '+glassLength+' s.',
 sky:'Pantalla completa, sin texto ni botones.',
 dawn:'08:15, en el banco. Nadie habla y no hay nada que pulsar durante 38 s. Plano muy abierto: Cecilia, pequeña, con la gorra de Odenht. El valle es un mar de nubes. El sol toca primero el pico más alto y baja por las laderas. Un tren diminuto cruza el viaducto por encima de la niebla, con una luz verde en la cola. No hace ruido. Empieza «Un ratito más», un vals lento de voces, pads y cuerdas con sordina que se queda en bucle hasta las postales. Al alejarse el tren suenan las cuatro notas que eligió la jugadora. A los 30 s la luz le llega a la cara.',
 linger:'Sin objetivo. «Quedarse un ratito más» o «Volver». Quedarse deja la pantalla limpia 20 s y vuelve a ofrecer las dos opciones, todas las veces que se quiera. Mateo y Cecilia siguen sentados, con sus tazas.',
 look:'Video de hoy · «Sigue subiendo solo, también desde el bolsillo.» Pulsar «Guardar el móvil y mirar». La niebla cierra el balcón en 4 s y la escena siguiente empieza dentro de ella.',
 lights:'Elegir tres luces distintas para recibir la llamada. Después se pueden explorar las otras dos o esperar.',
 answer:'Videollamada entrante · Abuelita ❤️. Timbre cada 3 s. Desde el tercer timbre, «Ella siempre contesta». Pulsar «Contestar».',
 push:'Empujar la puerta. El hombro y el pestillo se mueven durante 1,25 s.',
 retry:'Video de hoy · Se perdió la conexión. Pulsar «Reintentar».'
}
const pairs=[...read('src/lastLeg.js').matchAll(/\['([^']+)','([^']+)'\]/g)].map(m=>m[1]+' ↔ '+m[2])
const cards=[...read('src/epilogue.js').split('const postcards=[')[1].split('\n]')[0].matchAll(/^  '(.+)'/gm)].map(m=>m[1].replaceAll('\\n',' / '))
if(cards.length!==6||pairs.length!==8)throw Error('Revisar postales o parejas')
const credit=read('src/main.js').match(/function ending\(\)[\s\S]*?const text='([^']+)'/)[1]
function action(x,p){
  const t=x.type
  if(t==='sky')return actions.sky+' '+(x.shot==='out'?'La niebla vuelve a tapar el balcón en '+x.seconds+' s.':x.seconds+' s en tres planos. La niebla se abre detrás de Cecilia y Odenht, apoyadas en la baranda. Desde lejos, el tren iluminado cruza el viaducto bajo la luna y la sombra de los arcos cae sobre las nubes. De cerca, Cecilia mira el paisaje y Odenht mira a Cecilia. El borrador de la canción suena en notas sueltas.')
  if(actions[t])return actions[t]
  switch(t){
    case 'fx':return 'Orden interna, sin texto. '+Object.entries(x).slice(1).map(([k,v])=>code(k+'='+v)).join(' · ')
    case 'pause':return 'Silencio visual de '+x.seconds+' s.'
    case 'cue':return code(x.cue)+' · '+x.caption
    case 'reply':return code(x.key)+'\n\n'+list(x.options.map((text,i)=>choices[x.key][i]+' → '+dialogue(text)))
    case 'choose':case 'quiz':return x.title+(x.key?' · '+code(x.key):'')+'\n\n'+list(x.answers.map((v,i)=>v+(x.correct===i?' ✓':'')+(x.wrong?.[i]?' → '+dialogue(x.wrong[i]):'')))+(x.hint?'\n\nPista — '+x.hint:'')
    case 'paper':return x.title+'\n\n> '+x.body.replaceAll('\n','\n> ')
    case 'clues':return 'Girar las tres tarjetas antes de formular la teoría.\n\n'+list(x.cards.map(dialogue))
    case 'photo':return 'Visor — '+x.view+'\n\nRevelado — '+x.caption
    case 'motif':return 'Suena '+code(x.voice||({piano:'piano',asiento:'phone',caja:'box'})[p.id])+' · '+draftLength+' s.'
    case 'spin':return x.sing?'Cantar y lanzar. El trompo gira 10 s al ritmo del borrador.':'Lanzar cerca de la franja verde. De 4 a 9 s según la distancia al centro.'
    case 'napkin':return x.title+' · '+x.opening+'\n\n'+x.rounds.map((r,i)=>'**Dibujo '+(i+1)+'** — '+r.alt+'\n\nVale — '+r.clue+'\n\n'+list(r.choices.map((v,j)=>v+(r.replies[j]?' → '+r.replies[j]:' ✓')))).join('\n\n')+'\n\nVale — '+x.finish
    case 'tunnelEntry':return x.caption+' Entrada 3D de 8,1 s. Con movimiento reducido se avanza por botón.'
    case 'seek':return 'Ronda '+x.round+'. '+(x.round===4?'Dos disparos sin respuesta. Llamar más fuerte provoca un sollozo. El flash la deslumbra. Cantar la canción del zumbayllu permite acercarse.':'Girar y disparar. Tras tres fallos se ofrece «Saltar» y aparece «'+['¡Entre los asientos de la derecha! Ups.','¡Estoy cerca de la mesa! Ups.','¡No mires atrás!'][x.round-1]+'».' )
    case 'papers':return 'Leer tres como mínimo. Elegir uno.\n\n'+list(papers.map((row,i)=>choices.maryLine[i]+' · '+row.join(' / ')))
    case 'aurora':return 'Hacer '+x.count+' fotos. Mantener el disparador o Espacio 3 s por foto. Se conservan en orden.'
    case 'steps':case 'street':case 'walkFilm':{
      const times=x.approach?[0,13,27]:t==='walkFilm'?[3,7,13,20,29,32,35,38,45,48,52,59]:[2,6,9,13,21,24,27,34]
      return x.seconds+' s'+(x.approach?' de avance efectivo. Al final, «Que personne ne reste sur le quai. / Que nadie se quede en el andén.» Pulsar «Sentarse a su lado».':'.')+(x.words?'\n\n'+list(x.words.map((v,i)=>times[i]+' s · '+dialogue(v))):'')
    }
    case 'threads':return 'Emparejar Ella y Yo. La octava pareja depende de panetonSolved.\n\n'+list(pairs)
    case 'signal':return '3 s · '+(x.color==='green'?'En las manos de la revisora, la luz cambia a verde.':'Cecilia levanta la vista. La revisora sostiene el farol en rojo.')
    case 'flood':return 'Mensajes en orden de llegada.\n\n'+list(flood.map(dialogue))
    case 'compose':return 'El luego. Elegir un camino y cuatro notas para «y no / estaba / sola en el / frío». Valores MIDI disponibles por camino.\n\n'+list(paths.map((v,i)=>v+' · '+scales[i].join(', ')))
    case 'complete':return [
      'Gira, gira · '+fullLength+' s de música. Las cuatro notas de la última frase son las de la partida.',
      list(lyrics.map((v,i)=>i*phraseLength+' s · '+v+(i>=4?' — '+chorus[i-4]:''))),
      'A los '+draftLength+' s, en «tren», la canción se corta donde se cortaban las notas de voz. Se retiran la letra y los recuerdos. Queda el zumbido del trompo. A los 3 s aparece «¿Y luego, hijita?» sin voz.',
      'Con la pregunta se deshiela la ventana del taller. Detrás no está la calle: es el patio, a las seis de la tarde, con la ropa tendida, la cocina encendida, una radio y una niña de espaldas con un trompo.',
      '«Mantén pulsado para seguir cantando». Mantener el botón, Espacio, Intro o ↑ durante 4,6 s (1,8 s sin 3D). Mientras tanto, la luz del patio cruza la mesa hasta las manos de Cecilia. Al soltar retrocede poco a poco. Cuando canta, vuelve la nieve. La canción continúa desde el corte. Se oyen doce campanadas, una cada 1,9 s.',
      'Recuerdos antes y después del corte. Las fotos de la aurora ocupan los segundos 12 y 14. Entre el 10 y el 12 sigue la ventana.',
      list(seen.map(([who,v],i)=>who+' — '+(i===3?'Aquí estamos.':v))),
      'Mateo entra tarde y una octava por debajo. La foto se revela delante de la escena mientras Odenht todavía está con Cecilia. Cuando se retira la foto, quedan los tres a solas. En el último verso la voz y la figura de Odenht se desvanecen juntas. La silla queda vacía durante la resonancia. Solo en el taller acompañan a Cecilia las voces de Mateo y Odenht.'
    ].join('\n\n')
    case 'postcards':return 'La mañana en el banco se mantiene 1,6 s. Fundido de salida y entrada de 1,6 s cada uno. Un año después · 6 s por postal o avance manual.\n\n'+list(cards)
    case 'platform':{
      const P=platformScript
      const talk=lines=>lines.map(l=>typeof l==='string'?'- '+dialogue(l):'- _Elegir_\n'+l.choose.map((c,i)=>'  - «'+c+'» → '+l.then[i].map(dialogue).join(' · ')).join('\n')).join('\n')
      return ['Andén jugable en tercera persona, desde el final de la grúa hasta la puerta del coche 01. WASD o flechas, Mayús para correr, arrastrar para mirar y E para hablar. En pantalla táctil, el lado izquierdo es un joystick. Cecilia no puede salir del andén: la línea amarilla, el fondo del vestíbulo y la locomotora tienen su propio pensamiento. El guion avanza por distancia o por tiempo, y espera mientras dura una conversación.',
        '**1 · Al empezar** — '+dialogue(P.start),
        '**2 · Por el camino** (al alejarse del vestíbulo o a los 7 s)\n\n'+list(P.thoughts.map(dialogue)),
        '**3 · Mensajes** — El móvil vibra pasados los 38 m o a los 16 s y repite cada 14 s. «📱 Leer el mensaje de Mateo». Cecilia camina con el móvil a media velocidad.\n\n'+list(P.messages.map(dialogue)),
        '**4 · Nota de voz** — Automática pasados los 88 m o a los 20 s. Usa el evento '+code('voicenote')+' con el encuadre del plano 5 y después: '+dialogue(P.memo),
        '**5 · Aviso** — Pasados los 148 m o a los 32 s. Campanilla y tablero.\n\n'+list(P.announcement.map(dialogue)),
        '**6 · La duda** — La primera vez que vuelve hacia el vestíbulo, o al llegar a la puerta si nunca lo hizo.\n\n'+list(P.doubt.map(dialogue)),
        '**Límites** — Vestíbulo después de la duda: '+P.back.map(dialogue).join(' / ')+'\n\nLínea amarilla: '+P.edge.map(dialogue).join(' / ')+'\n\nLocomotora: '+dialogue(P.far),
        '**Puerta** — A menos de 1,7 m de la puerta del coche 01: «Subir al coche 01». Cecilia camina sola hasta el estribo, se gira hacia la puerta, sube el primer peldaño y alza la mano hacia la puerta. A los 2,25 s de la subida termina el control y sigue el plano 8, la mano de la revisora.',
        '**Pasajeros opcionales**. La segunda visita repite solo la última línea.\n\n'+P.people.map(w=>'_'+w.name+' · '+w.verb+'_\n\n'+talk(w.lines)+'\n- Otra vez → '+dialogue(w.after)).join('\n\n')
      ].join('\n\n')
    }
    case 'thanks':return 'Créditos y carta.\n\n'+titles.join('\n\n')+'\n\n'+carta+'\n\n**Tablón** · '+(real?'Firmas activadas':'Mensajes de ficción')+'\n\n'+list(tablon.map(n=>n.texto+' — '+(n.firma||'Un Thendon')))
    default:throw Error('Evento sin documentar '+t)
  }
}
const frame={guide:'Revisora',king:'Herr Baumann',singer:'Inés',author:'Mary',child:'Vale',man:'Estudiante',clerk:'Mamá de Vale'}
const valleyNames={balcon:'El pestillo',papa:'Ventana azul',comunidad:'Casas',pasitos:'Cocina',montana:'Refugio',llorar:'Destello',abuela:'Videollamada',nubes:'El mar de nubes',salida:'Salida'}
let count=0,branches=0
function emit(part,i,p,sub){
  count++
  const n='**'+String(i+1).padStart(2,'0')+'**'
  if(typeof part==='string'){
    if(sub==='abuela'&&i===10){
      add(n+' '+dialogue(part),'_Si Papá sigue sin contraseña_ — Tu papá sigue delante de tu computadora. Dice que te la está cuidando.')
      return
    }
    if(sub==='salida'){
      const alternatives=[['Si Papá sigue sin contraseña',part.replace('me roba la computadora','me pide la contraseña')],['Si no se visitó la cocina',part.replace(' Una puerta que se abrió una rendija.','').replace('Y yo yendo al gimnasio.','Y nosotras esperando.')]].filter(([,text])=>text!==part)
      if(alternatives.length){
        add(n+' '+dialogue(part),list(alternatives.map(([label,text])=>label+' → '+dialogue(text))))
        return
      }
    }
    const focus=!sub&&conversation(p,i,part)
    add(n+' '+dialogue(part)+(focus?' · _Plano de '+frame[focus]+'._':''))
  }else if(typeof part==='function'){
    branches++
    add(n+' **Variantes**\n\n'+list(variants(part).map(([label,line])=>label+' → '+dialogue(line))))
  }else add(n+' '+code(part.type)+' · '+action(part,p))
}
add('# El tren de Sainte-Lyre · Guion jugable',
'[Guion de diseño](GUION_V3.md) · [Dirección y continuidad](HISTORIA_Y_ASSETS.md) · [Abrir panel local](http://127.0.0.1:8261/?debug=1)',
'**Contiene la revelación y las soluciones.** Para leer la historia sigue los números en negrita. Cada grupo de variantes se lee por separado. La lista sigue el orden del selector de pruebas. Durante la exploración puedes elegir otro orden si se cumplen los requisitos.',
'**Para reproducir un turno**, selecciona capítulo, escena y número en F8. Los números incluyen órdenes automáticas. El índice interno es el número menos uno. El balcón tiene su propia numeración dentro de cada luz. El prólogo está en La carta. La dedicatoria es una pantalla sin turnos.',
'El texto conserva las acotaciones y el orden bilingüe de la fuente. En pantalla se separa la traducción. Las notas de plano indican el interlocutor que pide conversation.js al mostrar una línea fija. Una inserción o una ilustración puede ocupar el encuadre. Las órdenes de música describen la base de entrada y los cambios del guion. Los efectos y las excepciones se detallan en la guía de continuidad.',
'Documento generado con '+code('node tools/guion.mjs')+'. Para corregir el texto edita las fuentes. Las descripciones de acciones se mantienen en el generador.',
'## Índice de escenas',
'| Capítulo | Escena | Acceso | Turnos |\n|---|---|---|---:|\n'+route.map(p=>'| '+(rooms[p.chapter]?.title||'Prólogo')+' | ['+p.name+'](#esc-'+p.id+') | '+(p.via||'Subir al tren')+' | '+(p.id==='balcon'?'Por luz':p.lines.length||'Pantalla')+' |').join('\n'))
for(const p of route){
  const r=rooms[p.chapter]
  heading(p.id,(p.id==='end'?'00:20':p.id==='balcon'?'22:55':r?.time||'20:36')+' · '+p.name)
  const track=p.track===undefined?r?.track:p.track
  add([p.via||'Prólogo',r?.title,p.needs?.length?'Requiere '+p.needs.map(k=>'['+k+'](#esc-'+k+')').join(', '):'',r?.goal===p.id?'Objetivo del capítulo':'','Base musical '+code(track||'sin pista de fondo')].filter(Boolean).join(' · '))
  if(p.id==='balcon'){
    add('Se abre como una sola escena en F8. Los porcentajes impresos son el texto de origen. El juego actualiza el indicador según las luces visitadas. Las tres primeras activan la llamada. Las dos restantes son opcionales.')
    for(const [id,lines] of Object.entries(scripts)){
      add('### '+valleyNames[id]+' · '+code('valley.'+id))
      lines.forEach((l,i)=>emit(l,i,p,id))
      if(thoughts[id])add('**Reflexión** — '+thoughts[id])
    }
  }else if(p.id==='end')add('**Feliz Navidad, Thendo.**',credit,'Mi canción · Para un día difícil · Portada · Guardar recuerdos. Las descargas incluyen la canción, la pista para cantar y las fotos disponibles.')
  else p.lines.forEach((l,i)=>emit(l,i,p))
  if(p.entry)add('**Cuaderno** — '+p.entry)
}
const stats=route.length+' accesos · '+all.length+' turnos principales · '+(count-all.length)+' turnos del balcón · '+branches+' turnos condicionales del guion principal'
out.splice(2,0,stats)
const result=out.join('\n\n').trimEnd()+'\n'
if(/undefined|\[object Object\]|NaN/.test(result))throw Error(result.match(/.*(?:undefined|\[object Object\]|NaN).*/)[0])
const target='GUION_JUGABLE.md'
if(process.argv.includes('--check')){
  if(read(target)!==result)throw Error('Actualiza el guion con node tools/guion.mjs')
}else writeFileSync(file(target),result)
console.log(stats)
