export const grandmaMemory="Revisora|¿Sabes lo que más me ha gustado? Cuando tu abuelita me dijo «cuídemela». Se me había olvidado lo bonito que lo dice."
import {napkin} from './vale.js'
// Each stop has several places to inspect. `needs` lists the notebook ids that must be read first.
// A room can open with an `arrive` place, which plays on its own the first time the player enters.
//
// The conductor is Odenht, a ghost from a Christmas that has not happened yet: the
// woman Cecilia would become if she got off this train too early. Her name holds the
// letters of Thendo out of order. It is smudged on her old ticket until the bench.
 const place=(id,name,needs,entry,lines,extra={})=>({id,name,needs:needs.split(' ').filter(Boolean),entry,lines,...extra})
const choose=(title,answers,key)=>({type:'choose',title,answers,key})
const puzzle=(title,answers,correct,hint)=>({type:'quiz',title,answers,correct,hint})
const snap=(view,caption)=>({type:'photo',view,caption})
// Silent cues: music, darkness, train speed, wind and viewpoint.
const fx=cue=>({type:'fx',...cue})
// At the fourth stop Cecilia may step onto the platform (stay 0) or stay in her seat (stay 1).
const left=s=>s.stay===0
export const letter=`Ceci:
Cuando llegues, te espera una caja de música en el taller. Se traba siempre en el mismo sitio.
Ayer la desarmé dos veces y el mecanismo está perfecto. Creo que te está esperando a ti.
No te la puedo mandar en video. Hay cosas que se tienen que ver y oír en persona.
Te mando la cámara de mi papá. La clave del candado está escondida en esta carta.
Ah, y no prepares nada. Esta vez invito yo.
Mateo  ·  Sainte-Lyre

PD: Sí, sigo desafinando hasta cuando silbo. No me pidas los coros.`
export const departureTime=9.4
// The platform is played: Cecilia walks to coach 01 while her thoughts, Mateo's messages
// and the voice note happen around her (platformWalk.js). Everything after the door is a film.
export const prologue=[
 fx({view:'station',shot:1,wind:true,speed:0,track:null}),
 {type:'title'},
 fx({view:'station',shot:3,wind:true,speed:0,track:'anden'}),
 {type:'platform'},
 fx({view:'station',shot:8,wind:true,speed:0,track:'anden'}),
 "Voz desde la puerta|Cuidado, que el estribo resbala.",
 "Voz desde la puerta|¿Ve? Lo difícil era el primer escalón.",
 fx({view:'station',shot:9,wind:false,speed:0,track:'anden'}),
 {type:'depart',seconds:departureTime-1.1}, fx({view:'coach',wind:false,speed:1,shot:0}),
 "Coche 01|Zúrich se queda atrás, llena de luces. Cecilia se sienta en el 11, junto a la ventanilla.",
 "Coche 01|En el asiento de al lado, el 12, hay una tarjeta: «Reservado · Zúrich → Sainte-Lyre». Las puertas se cerraron hace rato y no ha venido nadie.",
]

// Andén de Zúrich, jugable. Lines use the same «Quién|Texto» form as the rest of the script.
// A conversation is a list of lines. {choose:[...],then:[[...],[...]]} offers a reply.
export const platformScript={
  start:"Cecilia · Piensa|¿Qué hago aquí?",
  // Her monologue, while she walks. It waits during a conversation.
  thoughts:[
    "Cecilia · Piensa|Quince años sin ver a Mateo. Me escribe una carta, en papel y con sello, y yo cruzo media Europa en Nochebuena.",
    "Cecilia · Piensa|¿Quién hace eso? ¿Quién deja su casa, su gente y su silla de directos para ir a un pueblo de cuarenta y un habitantes?",
    "Cecilia · Piensa|Mi móvil tiene dos relojes: «Zúrich 20:36 · Lima 14:36». Allá todavía están almorzando. Yo, en un andén.",
    "Cecilia · Piensa|Hasta avisé en el canal: «Esta Nochebuena no hay directo». Los Thendones me llenaron el chat de corazones. Como si no pasara nada.",
    "Cecilia · Piensa|Pensé que me haría bien. Salir. Mirar algo que no tenga botón de pausa.",
    "Cecilia · Piensa|¿Y si no me hace bien? ¿Y si llego, lo veo y no sé qué decirle?"
  ],
  // The phone vibrates. She reads and answers while she walks.
  messages:[
    "Mateo · Mensaje|¿Ya subiste? Yo ya estoy en la estación de Sainte-Lyre. Llegué tres horas antes. No me juzgues.",
    "Cecilia|Quince años sin vernos y me citas en un pueblo de 41 habitantes en plena Nochebuena. Muy tú.",
    "Cecilia|¿Me vas a decir qué es eso que no me puedes mandar por foto?",
    "Mateo · Mensaje|Si te lo mando por foto, lo miras dos segundos y me pones «qué lindo». Esto hay que verlo y oírlo en persona."
  ],
  memo:"Cecilia|Doce intentos. Y en todos me paro en el mismo sitio.",
  announcement:[
    "Megafonía|Nocturno 026 con destino Sainte-Lyre. Cierre de puertas en dos minutos.",
    "Cecilia · Piensa|Coche 01. El primero, claro. Cruzo media Europa y me toca la otra punta del tren."
  ],
  // The first time she walks back towards the hall, or at the door if she never does.
  doubt:[
    "Cecilia · Piensa|Si me doy la vuelta ahora, nadie se entera.",
    "Cecilia · Piensa|Le digo a Mateo que hubo un problema con los trenes. Él no preguntaría."
  ],
  back:[
    "Cecilia · Piensa|No. Ya estoy aquí.",
    "Cecilia · Piensa|Llegó tres horas antes. Lo mínimo es que yo llegue.",
    "Cecilia · Piensa|El vestíbulo sigue ahí. El tren, no por mucho tiempo."
  ],
  edge:[
    "Cecilia · Piensa|La línea amarilla. Como en el metro, pero con nieve.",
    "Cecilia · Piensa|Detrás de la línea. Lo que me faltaba: perder el tren por caerme a la vía."
  ],
  far:"Cecilia · Piensa|Más allá solo queda la locomotora. Y no creo que me deje conducir.",
  // Six people on the platform, all optional. Each one says something about leaving or waiting.
  people:[
    {id:'paquete',name:'Señor del paquete',verb:'Hablar',lines:[
      "Señor del paquete|¿También espera el de Berna? Viene con doce minutos de retraso. En Suiza eso es casi un escándalo.",
      {choose:['No, yo me voy. En el nocturno.','¿Espera a alguien?'],then:[
        ["Señor del paquete|Ah, entonces usted es de las que se van. Yo soy de los que esperan. Llevo una hora aquí, con este paquete."],
        ["Señor del paquete|A mi hija. Seis Navidades sin venir. Llevo una hora aquí, con este paquete."]
      ]},
      "Cecilia|¿Una hora?",
      "Señor del paquete|Ya lo sé. Mi mujer dice que exagero. Pero si llego tarde, ella baja del tren, no me ve y piensa que no vine. Y eso no se arregla con un regalo.",
      "Cecilia · Piensa|Hay gente que llega una hora antes. Y gente que duda hasta el último minuto.",
      "Señor del paquete|Buen viaje. Y si alguien la espera allá, no le haga esperar mucho."
    ],after:"Señor del paquete|Doce minutos. Ahora once."},
    // A teenager. Thendo's audience is young: nobody older recognises her on the platform.
    {id:'chica',name:'Chica del gorro',verb:'Hablar',lines:[
      "Cecilia|Perdona, ¿este es el nocturno a Sainte-Lyre?",
      "Chica del gorro|Sí, el de la vía 7. Espera… esa voz. ¿Tú eres la de los directos? ¿La de la silla?",
      {choose:['Sí, soy yo.','Depende de quién lo pregunte.'],then:[
        ["Chica del gorro|¡Lo sabía! Mi hermano y yo te vemos desde Winterthur. En casa hablamos español: mi mamá es de Guayaquil. Bueno, él te ve. Yo te escucho mientras hago los deberes.",
         "Cecilia|Eso cuenta. Eso cuenta mucho."],
        ["Chica del gorro|Lo pregunta alguien que te vio llorar con un jefe final y no se rio. Bueno, un poquito.",
         "Cecilia · Piensa|Mi chat, en persona. En un andén de Zúrich.",
         "Cecilia|Está bien, soy yo. Pero no se lo digas a nadie."]
      ]},
      "Cecilia · Piensa|A veces somos cuatro en el directo. Y una de las cuatro está aquí.",
      "Chica del gorro|Hoy no hay directo, ¿no? Lo vi en el canal. Te llenamos el chat de corazones.",
      "Cecilia|Hoy no. Hoy me toca mirar algo que no tenga botón de pausa.",
      "Chica del gorro|Qué bonito eso. Cuando vuelvas, lo pongo en el chat. Feliz Navidad."
    ],after:"Chica del gorro|¡Mi hermano no se lo va a creer!"},
    {id:'termo',name:'Señora del termo',verb:'Hablar',lines:[
      "Señora del termo|¿Un poco de té? Es de manzanilla, con un chorrito de algo que no le voy a decir.",
      {choose:['Un poquito, gracias.','No, gracias. Estoy bien.'],then:[
        ["Cecilia|…Eso no es solo manzanilla.",
         "Señora del termo|No. Pero es Nochebuena."],
        ["Señora del termo|Nadie está bien a estas horas en un andén. Pero lo respeto."]
      ]},
      "Señora del termo|Voy a ver a mi hermana, como cada Nochebuena desde hace cuarenta años. Me espera en su andén con una linterna, aunque ya haya farolas.",
      "Señora del termo|Una vez perdí el tren y llegué a la mañana siguiente. Seguía allí, con la linterna. Desde entonces llego a Zúrich con una hora de sobra.",
      "Cecilia|¿Va hasta Sainte-Lyre?",
      "Señora del termo|No, me bajo antes. Pero desde la ventanilla se ve el valle entero, con las luces de los pueblos. Mírelo, ¿eh? Prométamelo.",
      "Cecilia|Se lo prometo."
    ],after:"Señora del termo|El valle. No se le olvide."},
    {id:'jefe',name:'Jefe de andén',verb:'Hablar',lines:[
      "Jefe de andén|Nocturno a Sainte-Lyre, vía 7. Sale a las 20:40. Ni un minuto antes, ni uno después.",
      "Cecilia|¿Y si alguien llega a las 20:41?",
      "Jefe de andén|Entonces lo ve irse. Treinta años en este andén: los trenes salen a su hora. Las personas, no tanto.",
      {choose:['¿Dónde queda el coche 01?','¿No se cansa del frío?'],then:[
        ["Jefe de andén|Al fondo del todo, junto a la locomotora. El coche 01 siempre está al fondo del todo. Es una ley de la física ferroviaria."],
        ["Jefe de andén|¿Del frío? No. De la gente que corre, sí. El tren no sale antes porque usted corra. Ni después."]
      ]},
      "Jefe de andén|Camine tranquila, señorita. Aún tiene tiempo. Pero no tanto como cree."
    ],after:"Jefe de andén|Vía 7. Al fondo."},
    {id:'nino',name:'Niño del abrigo amarillo',verb:'Hablar',lines:[
      "Niño del abrigo amarillo|¿Tú también te vas en el tren grande?",
      "Cecilia|Sí. Hasta Sainte-Lyre.",
      "Niño del abrigo amarillo|Mi papá también se va. Vuelve pasado mañana. Le hice un dibujo del tren, pero le puse demasiadas ventanas.",
      {choose:['Los trenes nunca tienen demasiadas ventanas.','A lo mejor es un tren muy largo.'],then:[
        ["Niño del abrigo amarillo|¡Eso le dije a mamá!"],
        ["Niño del abrigo amarillo|¡Sí! Llega hasta la luna."]
      ]},
      "Mamá del niño|Perdone. Con los trenes se emociona mucho.",
      "Cecilia|No se preocupe. Yo también."
    ],after:"Niño del abrigo amarillo|¡Adiós, señora del tren!"},
    {id:'pareja',name:'Pareja que se despide',verb:'Mirar',lines:[
      "Cecilia · Piensa|Unos se van y otros se quedan. Yo todavía no sé cuál de las dos soy."
    ],after:"Cecilia · Piensa|Mejor los dejo tranquilos."}
  ]
}
export const signature='Hace dos años que veo tus directos. Casi nunca escribo. Pero cuando te despides, siempre te mando esto. 🍉'
export const ticketLines=[
  'Coche 01|La revisora pica el billete tres veces. Con un lápiz dibuja una tajada de sandía alrededor de los agujeritos. Al devolverle el billete, se le sube la manga. En la muñeca lleva tatuada la misma sandía, ya descolorida.',
  'Coche 01|Del bolsillo de la revisora asoma un billete viejo, amarillento. «Zúrich → Sainte-Lyre · 24.12 · Asiento 11». En una esquina, una sandía a lápiz. Tres agujeritos en lugar de pepitas. El año y el nombre están borrados por el roce.'
]

export const dadScene=place('papa','Papá','','Mi papá quiere la contraseña de mi computadora, "para cuidármela". Quizá de él me viene todo esto.',[
 {type:'interrupt'},
 "Móvil|Vibra el móvil. En la pantalla: «Papá».",
 "Papá · Mensaje|Hija, ¿ya estás en el tren? Abrígate.",
 "Papá · Mensaje|Otra cosa. Tu computadora me pide una contraseña para actualizar un juego. Es solo para cuidártela.",
 "Cecilia|¿Para cuidármela o para jugar?",
 "Papá · Mensaje|Para cuidártela. Y de paso ver si funciona bien.",
 choose('¿Qué le contestas?',['Darle la contraseña','Darle una pista y que la adivine','«Ni hablar. Abrígate tú.»'],'dad'),
 s=>[
  "Papá · Mensaje|Gracias, hija. Te dejo la partida guardada.",
  "Cecilia|Es el nombre del primer juego en el que me ganaste.",
  "Papá · Mensaje|Ya me abrigué. Ahora la contraseña."
][s.dad],
 s=>[
  "Cecilia · Piensa|Me va a cambiar todos los atajos del teclado.",
  "Papá · Mensaje|… Dame una hora.",
  "Cecilia · Piensa|De alguien tenía que sacar lo terca."
][s.dad],
 s=>[
  null,
  "Cecilia · Piensa|Le va a tomar tres. Y la va a adivinar.",
  null
][s.dad],
 "Cecilia · Piensa|Quizá de ahí me viene todo esto de los videojuegos. De verlo jugar de noche, con el volumen bajito para no despertar a nadie."
])
export const mystery=place('paneton','El último trozo','','Resolví el misterio del último trozo de panetón. Fue la revisora. Aparta las frutitas verdes igual que yo.',[
 "Comedor|La mamá de Vale levanta el plato del panetón. Vacío. Quedan migas y, en el borde, las frutitas verdes apartadas una por una.",
 "Mamá de Vale|¡Alguien se comió el último trozo!",
 "Estudiante|(desde el asiento de enfrente, con un paquete de galletas) Como en las novelas de detectives: nadie sale de este vagón.",
 "Vale|(señalando a Cecilia) ¡Ella aparta las verdes! ¡La vi!",
 "Cecilia|Tres datos antes de acusar a nadie. Uno a la vez.",
 "Cecilia · Piensa|Como en Ace Attorney, pero con migas.",
 {type:'clues',cards:[
  "Pista 1 · El plato|Las frutitas verdes están apartadas una por una, en fila. Quien se lo comió las separa igual que Cecilia.",
  "Pista 2 · Las migas de Vale|Vale tiene migas en la ropa, pero son de galleta de jengibre. Las del estudiante.",
  "Pista 3 · El señor de la corona|Lleva dormido desde Zúrich. La corona de papel no se le ha movido ni un milímetro."
]},
 {...puzzle('¿Quién se comió el último trozo?',['Vale','El estudiante','Cecilia','La revisora'],3, 'Durante la curva tenías las dos manos en las tazas. ¿Quién más aparta las frutitas verdes?'),wrong:[
  "Vale|¡Son de galleta! ¡Mira, mira!",
  "Estudiante|Yo traje galletas. Tengo coartada y tengo galletas.",
  "Cecilia|Yo estaba sujetando dos tazas en una curva. Me acuso de muchas cosas, pero no de esa."
] },
 "Cecilia|Solo hay otra persona en este tren que separa las verdes así.",
 "Comedor|Al fondo del vagón, la revisora se limpia una miga de la manga con mucha dignidad.",
 "Revisora|Culpable. Pero las verdes se las dejé.",
 "Vale|¡Caso cerrado!"
])
export const tales=place('cuentos','Cuentos del salón','aviso','En el salón contamos un cuento cada uno.',[
 "Salón|Mientras esperan, el estudiante propone un juego: un cuento cada uno, de menos de un minuto. El que se pase, paga el chocolate.",
 "Señor de la corona|Había una vez un hombre que se durmió en un tren con una corona de papel. Fin. (Se vuelve a dormir.)  [Es war einmal ein Mann mit einer Papierkrone, der im Zug einschlief. Ende.]",
 "Mary|Había una vez una chica que arrancaba todas sus páginas. Una noche, en un tren, alguien le sujetó el papel. Fin. Bueno: página uno.  [Once there was a girl who tore out every page. One night, on a train, someone held the paper. The end. Well: page one.]",
 "Vale|¡Había una vez un trompo que no sabía bailar hasta que le cantaron! Fin. ¡Te toca!",
 choose('¿Qué cuento cuentas?',['El juego que no podía terminar','El patio de mi abuelita','Mi papá y la contraseña'],'tale'),
 s=>[
  "Cecilia|Había una vez un juego que me tuvo una semana en la misma pantalla. Lloré, me reí, lo apagué, lo volví a encender. El día que lo terminé, el chat se volvió loco.",
  "Cecilia|Había una vez una niña que cantaba en el patio de su abuela una canción que nunca terminaba. Y la abuela le preguntaba siempre: «¿Y luego?».",
  "Cecilia|Había una vez un papá que quería «cuidar» la computadora de su hija. Fin. Bueno, no tiene fin. Sigue cuidándola."
][s.tale],
 s=>[
  "Estudiante|¿Y la moraleja?",
  "Vale|¡Como yo!",
  "Salón|Se ríen todos. Hasta el señor de la corona, que dormía."
][s.tale],
 s=>[
  "Cecilia|En este canal siempre terminamos los juegos. Aunque cueste una semana y dos paquetes de pañuelos.",
  "Cecilia|Como tú. Ustedes dos se llevarían bien.",
  null
][s.tale],
 "Revisora|(desde el piano, sin girarse) Buen cuento. Corto, como deben ser."
])

export const rooms=[
{title:'La carta',time:'20:40',room:'coach',track:'anden',goal:'cristal',next:'Coche comedor',stops:[
[
place('sobre','Carta de Mateo','','Mateo dice que en su taller hay una caja de música que se traba siempre en el mismo sitio. Y que no prepare nada.',[
 'Cecilia|Una carta de papel, con sello y todo. Mateo es la única persona que conozco que todavía escribe cartas.',
 {type:'paper',title:'Taller de Sainte-Lyre',body:letter},
 'Cecilia|¿Una caja de música que me está esperando? Me hiciste cruzar media Europa por un misterio, Mateo.',
 'Cecilia|Y eso de «no prepares nada»… Lo escribió porque me conoce.',
 "Cecilia|«Sigo desafinando hasta cuando silbo.» Quince años en Suiza y no aprendió ni a cantar a la tirolesa.",
 "Cecilia · Piensa|De chico decía que él era la orquesta. Una orquesta de un trompo y una flauta que sonaba a tetera."
]),
place('revisora','Revisora','','Farol ámbar. La revisora dibujó una sandía en mi billete. Tres agujeritos por pepitas, como en mis cuadernos. Lleva la misma sandía tatuada en la muñeca. Me pidió que guarde el 12 para alguien que llegará cansada.',[
 "Revisora|Buenas noches. Billete, por favor.",
 "Cecilia|¿Usted me ayudó a subir? Gracias por lo del estribo.",
 "Revisora|Es mi trabajo. Que nadie se quede en el andén.",
 "Coche 01|Es una mujer mayor, con el pelo gris recogido bajo la gorra y un farol de luz ámbar colgado del brazo.",
 'Revisora|¿Va hasta el final?',
 'Cecilia|Hasta Sainte-Lyre.',
 'Revisora|Muy bien. Mucha gente se baja antes, justo cuando el viaje se pone bonito.',
 ticketLines[0],
 'Cecilia|Tres pepitas… De niña marcaba así mis cuadernos. Las hacía con la punta del lápiz.',
 'Revisora|¿Ah, sí? Qué cosas.',
 'Cecilia|¿Sabe quién viene en el 12? Está reservado y no ha subido nadie.',
 'Revisora|Ya vendrá. Llega tarde, pero llega. Guárdele el sitio, ¿quiere? Seguro que llega cansada.',
 'Coche 01|Se aleja por el pasillo con el farol ámbar.',
 "Coche 01|Al pasar, la revisora le sube la manta a un señor mayor que duerme con una corona de papel dorado. Él ni se mueve.",
 "Revisora|Herr Baumann. Va hasta el final de la línea, a Sainte-Lyre. Se durmió antes de que saliera el tren.",
 "Cecilia|¿Y la corona?",
 "Revisora|Se la hizo su nieta. Me lo contó al subir, antes de dormirse: le prometió no quitársela hasta llegar a casa.",
 "Señor de la corona|(dormido, en alemán) … Ni un milímetro.  [… Keinen Millimeter.]",
 "Cecilia|(bajito) Está dormido y aun así cumple."
],{lamp:'Ámbar'})
],[
place('viajera','Señora del abrigo','','Inés va a conocer a su nieto. Le recordé que se baja en la cuarta parada. Dice que mi «memoria inútil» la salvó.',[
 'Inés|Perdona, ¿hablas español? Qué alivio. Se me mojó el billete con la nieve y ya no se lee dónde me bajo.',
 'Cecilia|En la cuarta parada. Lo vi en la pantalla del andén cuando usted subió delante de mí.',
 'Inés|¿Y te acuerdas de eso?',
 'Cecilia|Me acuerdo de cosas inútiles. Horarios, matrículas, la clave del wifi de un hotel de hace tres años.',
 'Inés|Me llamo Inés. Y esa cosa inútil me acaba de salvar.',
 'Cecilia|No es para tanto. Es una pantalla.',
 'Inés|Sí es para tanto. Voy a conocer a mi nieto. Tiene cuatro meses.',
 'Inés|Le tejí un gorro. Tiene un punto mal, aquí. ¿Crees que se va a dar cuenta?',
 'Cecilia|Tiene cuatro meses, Inés.',
 'Inés|Ya. Pero yo sí me doy cuenta. ¿Y tú? ¿Sola en Nochebuena?',
 'Cecilia|Voy a ver a un amigo. Hace quince años que no lo veo.',
 'Inés|Ah. Por eso miras el móvil cada dos minutos.',
 "Inés|(mira a la revisora, que pasa por el pasillo) Qué farol tan antiguo. Ya ningún revisor lleva farol.",
 "Cecilia|A lo mejor es una tradición de Nochebuena.",
 "Inés|A lo mejor. O a lo mejor ella también es de otra época, como yo."
]),
place('camara','Cámara','sobre','La cámara del papá de Mateo se abría con CANTA. Nota: «De noche la luz tarda en llegar. Aguanta quieta tres segundos: la cámara ve lo que uno todavía no ve».',[
 'Cecilia|La cámara viene en una funda con un candado de cinco letras. Típico de Mateo.',
 {type:'paper',title:'La carta, otra vez',body:letter},
 puzzle('¿Qué palabra abre el candado?',['CARTA','CALLA','CANTA'],2,'Mateo esconde cosas en las cartas. Lee solo la primera letra de cada línea, desde «Cuando» hasta «Ah», sin contar la posdata.'),
 'Cecilia|C, A, N, T, A. «Canta». Qué sutil, Mateo. Nada sutil.',
 'Dentro de la funda|Una cámara instantánea antigua, de las que sacan la foto en el momento. Papel para doce fotos. Y una nota de Mateo.',
 'Nota de Mateo|«Era de mi papá. De noche la luz tarda en llegar: aguanta quieta tres segundos sin soltar el botón. Mi papá decía que la cámara ve lo que uno todavía no ve».',
 'Cecilia|Consejos de fotógrafo. Su papá decía cosas así todo el tiempo.'
])
],[
place('asiento','Mi móvil','','Doce notas de voz borradas, todas cortadas en el mismo sitio. Llegó un aviso: esta noche podría haber auroras. Mateo tiene algo más que contarme en el andén.',[
 "Asiento 11|Cecilia abre la papelera del móvil. Doce notas de voz. Todas se cortan en el mismo sitio, a los diez segundos. La última es de hace diez minutos, en el andén.",
 'Cecilia|Es una canción que empecé de niña. Quería traérsela terminada a Mateo, como regalo.',
 {type:'motif'},
 'Cecilia|Y siempre me paro ahí.',
 'Móvil|Llega un aviso: «Tormenta solar fuerte. Esta noche podrían verse auroras en los Alpes».',
 'Cecilia|¿Auroras aquí? Seguro que exageran.',
 'Móvil|En el chat con Mateo, Cecilia empieza a escribir: «Perdón, al final no terminé la canción…».',
 choose('¿Lo envías?',['Enviarlo así','Borrarlo y escribir «Ya voy»'],'caption'),
 s=>s.caption===0?'Mateo · Mensaje|¿Perdón por qué? Te dije que no trajeras nada. Ven y ya.':'Mateo · Mensaje|¡Eso! Te espero con panetón.',
 'Mateo · Mensaje|Ah, y hay otra cosa que te tengo que contar. Pero esa en el andén, mirándote a la cara.'
]),
place('cristal','Ventanilla','camara revisora asiento viajera','Primera foto: los pinos nevados y mi reflejo. Estaba sonriendo y no me había dado cuenta.',[
 'Coche 01|Afuera pasan pinos cargados de nieve. Con la luz del vagón, en el cristal también se ve el reflejo de Cecilia.',
 'Cecilia|A ver si la cámara funciona. Una de prueba.',
 snap('Los pinos, la nieve y, muy tenue, tu reflejo.','Los pinos nevados. Y tu reflejo en el cristal: estabas sonriendo.'),
 'Cecilia|Estaba sonriendo. No me había dado cuenta.',
 'Revisora|Pase al comedor, que hay chocolatada. Se huele desde aquí.',
 'Cecilia|¿Chocolatada? ¿En un tren suizo?',
 'Revisora|Usted vaya.'
])
]]},
{title:'El comedor',time:'21:30',room:'dining',track:'gira',goal:'dibujo',next:'Coche 03',stops:[
[
place('tazas','Chocolate caliente','','Chocolatada en el tren, con panetón. Aparté las frutitas verdes, como siempre. Inés vio auroras rosadas desde su balcón en mayo de 2024.',[
 'Comedor|En una mesa, la mamá de la niña de la flor amarilla saca de su bolso un termo enorme y un panetón. Huele a chocolate con canela.',
 'Mamá de Vale|¿Gusta una tacita? Es chocolate peruano. Sin chocolatada no es Navidad.',
 'Cecilia|¿Es usted peruana? Yo también. Claro que gusto.',
 'Comedor|Cecilia aparta las frutitas verdes del panetón a un lado del plato, una por una, sin pensarlo.',
 'Inés|¿Chocolate caliente con bizcocho de frutas? ¿Esto se come junto?',
 'Cecilia|En el Perú, en Navidad, sí. Aunque haga un calor horrible. Allá diciembre es verano.',
 'Inés|Pues póngame un poco. ¿Vieron el aviso? En mayo de 2024 vi auroras desde mi balcón, en Berna. Rosadas.',
 'Mamá de Vale|¿Auroras en Suiza? Entonces mi hija no se va a dormir nunca.'
]),
place('postal','Foto vieja','','En la funda de la cámara había una foto: Mateo con su zumbayllu y yo con una sandía de tres pepitas dibujada en el dorso de la mano. La revisora dijo «qué sol hacía ese verano», como si se acordara.',[
 "Funda de la cámara|En un bolsillo de la funda hay una foto vieja. Dos niños en un banco, con los ojos entrecerrados por el sol.",
 "Cecilia|Mateo y yo. Él con el zumbayllu que le hizo su abuelo. Yo con una sandía de tres pepitas dibujada en el dorso de la mano.",
 "Al dorso|Con la letra de Mateo: «Navidad. Último verano en el barrio». Esa misma tarde se fue a Suiza.",
 "Cecilia|Esa tarde le estaba cantando algo. No me acuerdo de qué.",
 "Cecilia · Piensa|Sí me acuerdo.",
 "Cecilia · Piensa|Yo cantaba y él hacía bailar el zumbayllu en el banco. Zumbaba por debajo de mi voz, siempre en la misma nota, como si me sostuviera.",
 "Cecilia · Piensa|Él no sabía cantar. Pero sin ese zumbido, la canción sonaba sola.",
 "Comedor|La revisora pasa junto a la mesa, mira la foto un segundo y sigue andando.",
 "Revisora|Qué sol hacía ese verano.",
 "Cecilia|¿Perdón?",
 "Revisora|La foto. Se nota el sol. Siga, siga.",
])
],[
place('nina','Niña del trompo','','Vale tiene un zumbayllu. Le canté mi canción y me preguntó: «¿Y luego?». Dice que todas las canciones tienen luego.',[
 "Comedor|«¡Vale, cuidado con las tazas!», le avisa su mamá. Una niña de unos siete años intenta hacer girar un trompo de madera en el pasillo. Se le cae de lado. Lleva una flor amarilla en el pelo.",
 "Vale|No me sale. Mi abuelo lo tira y baila un montón.",
 "Cecilia|¿Eso es un zumbayllu?",
 "Vale|¿Cómo sabes? Aquí nadie sabe cómo se llama.",
 "Cecilia|Un amigo mío tenía uno igual. Se lo hizo su abuelo. Lo hacía bailar mientras yo cantaba.",
 "Vale|¿Y bailaba bien?",
 "Cecilia|El trompo, sí. Mi amigo, no.",
 "Cecilia|A ver, préstamelo.",
 {type:'spin',sing:false},
 "Vale|¡Bailó! Pero mi abuelo dice que si le cantas, baila más rato.",
 "Cecilia|Eso es un cuento de abuelo.",
 "Vale|Pruébalo.",
 {type:'spin',sing:true},
 "Vale|¡¿Viste?! ¡Récord del tren! ¿Qué canción era esa?",
 "Cecilia|Una que inventé de niña. «Gira, gira, zumbayllu, lleva mi voz por el río, súbela al tren de la nieve, que yo no conozco el frío.»",
 "Vale|¿Y luego?",
 "Cecilia|No tiene luego. Nunca la terminé.",
 "Vale|Todas las canciones tienen luego.",
 choose('Vale te mira muy seria: «¿Tú eres cantante?»',['«No, solo canto en mi casa.»','«Más o menos. Canto para gente por internet.»'],'child'),
 s=>s.child===0?'Vale|Pues mi trompo bailó un montón. O sea que sí eres.':'Vale|Entonces sí eres. Y mi trompo es tu público.'
]),
place('trompo','Enseñar la canción','nina','Vale dibujó mi canción en una servilleta. La tapé con la mano y se la sabía entera. Ahora la canta más fuerte que yo.',[
 'Vale|Se me mezclan las palabras. ¿Me prestas tu lápiz?',
 'Cecilia|Toma. Te la puedo escribir si quieres.',
 'Vale|Mejor la dibujo en esta servilleta. Tú adivina qué verso es. Si lo aciertas, es que lo dibujé bien.',
 napkin,
 'Comedor|Cecilia tapa la servilleta con la mano. Vale canta la estrofa entera, a gritos. El trompo gira sobre la mesa y zumba como un abejorro.',
 'Mamá de Vale|Vale, más bajito, que la gente está cenando.',
 'Inés|Déjela. Es lo mejor que ha pasado en este tren.'
])
],[
place('ventano','Revisora','trompo tazas','Farol verde. La revisora sabía qué es un zumbayllu y adivinó la curva. En su plato, las frutitas verdes del panetón apartadas a un lado. Como en el mío.',[
 "Comedor|La revisora se ha sentado un momento al final del comedor. Tiene delante un trozo de panetón y un café.",
 "Revisora|Sujeten las tazas. En la próxima curva el chocolate se va de paseo. Y ese zumbayllu se va a ir debajo de un asiento.",
 "Cecilia|¿Cómo sabe que viene una curva?",
 "Revisora|Me sé este viaje de memoria.",
 {type:'curve'},
 s=>'Comedor|'+['Las tazas y el panetón se fueron de paseo. La mamá de Vale se ríe y sirve más chocolate.','Salvaste una cosa. La mamá de Vale se ríe y sirve más chocolate.',s.cake?'Una taza menos. La mamá de Vale se ríe y sirve otra.':'Las dos tazas a salvo. El panetón aterriza en la falda de la revisora.','Salvaste las dos tazas y el panetón.'][s.cups]+' El zumbayllu rueda y se mete debajo de un asiento, tal como dijo. Vale se ríe.',
 "Cecilia|¿Usted sabe lo que es un zumbayllu?",
 "Revisora|En este trabajo se aprenden muchas palabras.",
 "Comedor|En el plato de la revisora, las frutitas verdes del panetón están apartadas en un borde. Una por una.",
 "Comedor|Se levanta y cambia la luz de su farol. Ahora es verde.",
 "Revisora|Ámbar para avisar, verde para seguir, rojo para parar. Con este farol paro un tren entero.",
],{lamp:'Verde'}),
place('dibujo','Dibujo de Vale','tazas trompo ventano postal','Vale me dibujó: «La señora que canta». Al lado dibujó a la revisora y dice que es igual que yo, pero viejita.',[
 'Vale|Te hice un dibujo. Eres tú cantando y mi trompo bailando.',
 'Dibujo|Una mujer con gafas redondas, la boca muy abierta y notas musicales por todas partes. Debajo pone: «La señora que canta».',
 'Cecilia|¿Señora? ¿Y esta otra, la de la gorra?',
 'Vale|Es la señora del farol. Es igual que tú, pero viejita.',
 'Mamá de Vale|Para ella, todo el que tiene más de quince años es señora. Y todas las señoras se parecen. No se lo tome a mal.',
 'Vale|El trompo se fue rodando al otro vagón. ¡Ahorita vuelvo!',
 'Mamá de Vale|¡Vale, no corras!',
 'Cecilia|Yo voy con ella. Tengo que pasar por ahí de todos modos.'
])
]]},
{title:'El túnel',time:'22:15',room:'night',track:'hielo',goal:'mensajes',next:'Salón',
arrive:place('apagon','Apagón en el túnel','','Apagón en el túnel. Vale lo convirtió en un escondite. Al final dejó de contestar y la encontré cantando. Dice que lo bonito de esconderse es que te encuentren. No estaba sola. Vi un farol rojo a su lado. ¿Quién lo llevaba?',[
 "Coche 03|Cecilia cruza al coche siguiente detrás de Vale. Las luces son azuladas y casi no hay nadie: una chica que escribe en un cuaderno cerca de la puerta y la señora del abrigo, que dormita.",
 "Cecilia|Vale, tu mamá te está llamando.",
 {type:'tunnelEntry',caption:'El tren entra en un túnel largo. De pronto, frena de golpe.'},
 fx({dark:true,shake:1,brake:true,track:null,speed:.32}),
 "Coche 03|Se va la luz. Solo quedan las luces de emergencia, rojas y débiles, junto al suelo.",
 "Vale|(entre risas) ¡Escondidas! ¡Cuenta hasta diez!",
 "Cecilia|Vale, no es momento de…",
 "Vale|¡Diez! ¡No vale mirar!",
 {type:'count'},
 "Cecilia|… ocho, nueve, diez. ¡Voy!",
 "Cecilia|No veo nada. El flash de la cámara se puede disparar sin sacar foto. Algo es algo.",
 {type:'seek',round:1},
 "Vale|¡Ay! ¡Me encontraste! Otra vez, otra vez. ¡Cuenta!",
 {type:'seek',round:2},
 "Vale|¡No vale! ¡Me delató el trompo!",
 {type:'seek',round:3},
 "Chica del cuaderno|No veo nada. Nada.  [I see nothing. Nothing.]",
 "Vale|¡Ella es mi equipo!",
 fx({shake:1.2,brake:true,black:true,speed:.16}),
 "Coche 03|El tren da otro tirón. Chirría el metal. Las luces de emergencia parpadean y se apagan del todo.",
 "Coche 03|Desde el comedor, lejos, la voz de la mamá: «¡Vale! ¡Valentina!». Ya no suena a juego.",
 "Cecilia|Vale, ya está. Ganaste. Sal.",
 "Coche 03|Nadie contesta. Ni «frío» ni «caliente». Nada.",
 {type:'seek',round:4},
 'Cecilia|Gira, gira, zumbayllu…', 'Vale|…lleva mi voz por el río.', {type:'rescue'},
 fx({dark:false,black:false,track:'hielo',speed:.55}),
 "Coche 03|Las luces vuelven una por una. El tren sigue despacio.",
 "Vale|Al principio era un juego.",
 "Cecilia|¿Y después?",
 "Vale|Después me escondí tan bien que me dio miedo. Pensé que ya nadie me estaba buscando.",
 "Cecilia|¿Y por qué no saliste?",
 "Vale|Porque si sales sola, pierdes.",
 "Cecilia|Eso no es perder, Vale.",
 "Vale|En el escondite, sí.",
 "Vale|Lo bonito de esconderse es que te encuentren. Si no te encuentra nadie, ya no es un juego. Es estar sola.",
 "Cecilia · Piensa|Doce notas de voz borradas. Yo también me escondo muy bien.",
 "Mamá de Vale|¡Vale! Gracias, de verdad. ¿Cómo la encontró con todo apagado?",
 "Cecilia|Cantando. Bueno, cantamos las dos.",
 "Cecilia · Piensa|A oscuras es más fácil cantar. Nadie te mira.",
 "Mamá de Vale|Le debo una.",
 "Cecilia|Con otra tacita de chocolate estamos en paz.",
 "Vale|(bajito) La próxima vez te escondes tú y yo te encuentro.",
],{track:null}),
stops:[
[
place('espejo','Reflejo','','Ensayé cómo saludar a Mateo en el reflejo de la ventanilla. Vale me imitó. Lo hizo mejor que yo.',[
 'Ventanilla|Afuera es noche cerrada. Con las luces encendidas, la ventanilla funciona como un espejo.',
 'Cecilia|Hola, Mateo. No. «¡Mateo!», con abrazo. ¿O sin abrazo? Quince años sin vernos.',
 "Cecilia · Piensa|En directo hablo horas. En persona necesito diez minutos de calentamiento.",
 'Cecilia · Piensa|¿Y si en persona no tenemos nada que decirnos? ¿Y si se acuerda de una Ceci más divertida?',
 'Ventanilla|En el reflejo, detrás de ella, aparece Vale con los brazos abiertos: «¡Mateo!».',
 'Cecilia|Gracias, Vale. Muy útil.',
 'Vale|De nada. Así se saluda.'
]),
place('mary','La escritora','','Mary va a Ginebra a un taller de escritura. Se llama así por Mary Shelley. Su cuento no tiene final.',[
"Asiento del fondo|Una chica escribe en un cuaderno, tacha y arranca la hoja. Tiene la mesa llena de bolitas de papel.",
 "Mary|Perdona. Con el apagón perdí la página. Y perdona por esconder a la niña debajo de mi abrigo. Miento fatal.  [Sorry. I lost my page in the blackout. And sorry for hiding the kid under my coat. I'm a terrible liar.]",
 "Cecilia|Fue un túnel largo. ¿Qué escribes?",
 "Mary|Un cuento. El lunes lo tengo que leer en un taller de escritura en Ginebra. No tiene final.  [A story. I read it on Monday at a writing workshop in Geneva. It has no ending.]",
 "Cecilia|(mira las bolitas de papel) ¿Y todo esto?",
 "Mary|Mi profesora tiene una regla: una página al día, como mínimo. Mala vale. En blanco, no.  [My teacher's rule: at least one page a day. Bad is allowed. Blank isn't.]",
 "Mary|La regla es fácil. Lo difícil es no arrancarlas. Llevo toda la noche escribiendo páginas malas y arrancándolas: voy por la página cero.  [The rule is easy. Not tearing them out is the hard part. I've been tearing out bad pages all night: I'm on page zero.]",
 "Asiento del fondo|Cecilia desarruga una.",
 {type:'papers'},
 s=>s.maryLine===2?"Mary|¿Esa? Es la peor.  [That one? It's the worst one.]":"Mary|¿Esa? Ja, ja… Mira la que estaba debajo. «Nadie en este tren sabe que tengo miedo». Es la peor.  [Ha… Look at the one underneath. It's the worst one.]",
 "Cecilia|Es la única que suena a ti.",
 "Mary|Me llamo Mary. Sí, como Shelley. Idea de mi mamá. Cero presión.  [I'm Mary. Yes, like Shelley. My mum's idea. No pressure.]",
 choose('¿Qué le dices a Mary?',['«Seguro que está genial.»','«¿Qué te da miedo? Escribe eso.»'],'maryReply'),
 s=>s.maryReply===0?'Mary|No lo has leído.  [You haven’t read it.]':'Mary|Que se den cuenta de que no sé lo que hago.  [That they’ll find out I don’t know what I’m doing.]',
 s=>s.maryReply===0?'Cecilia|Es verdad.':'Cecilia|A mí también me da miedo eso. Todos los días.',
 "Mary|¿Te quedas mientras escribo una página? Si alguien me mira, no me atrevo a arrancarla.  [Stay while I write one page? If someone's watching, I can't tear it out.]"
],{track:'martes'})
],[
place('pagina','Página de Mary','mary','Mary escribe como mínimo una página al día: mala vale, en blanco no. Esta noche no arrancó la suya porque yo le sujetaba el papel. Dice que eso es ayudar.',[
 "Mesa|El tren se mueve. Cecilia sujeta la hoja con la correa roja de su cámara. Mary escribe hasta el borde y no arranca nada.",
 "Mary|Página uno. Entera. Y sigue aquí.  [Page one. Whole. And it's still here.]",
 "Cecilia|¿Está bien?",
 "Mary|Está mala. Mala vale.  [It's bad. Bad is allowed.]",
 "Mary|Ahora tengo un problema nuevo: la página dos.  [Now I have a new problem: page two.]",
 "Cecilia|Como en los juegos. Pasas un nivel y te dan otro.",
 "Mary|¿Le sacas una foto? Para que mañana no pueda decir que no escribí nada.  [Take a picture? So tomorrow I can't say I wrote nothing.]",
 snap('La página llena, la pluma y la correa roja de tu cámara.','Una página entera de Mary. Y la correa roja de tu cámara sujetando el papel.'),
 "Mary|Quédatela. Tú ayudaste.  [Keep it. You helped.]",
 "Cecilia|Solo sujeté el papel.",
 "Mary|Exacto. Eso era lo que me faltaba: alguien que se quedara.  [Exactly. That's what I was missing: someone who stayed.]"
]),
 place('butaca','Cuarta parada','','Cuarta parada. Enfrente esperaba el último tren a Zúrich y pensé en volverme. Inés le puso el gorro a su nieto: le quedó torcido y nadie buscó el punto mal.',[
 "Butaca|El tren frena: cuarta parada. Inés se pone el abrigo y saca el gorro de la bolsa.",
 "Inés|Me bajo aquí. Gracias, ¿eh? Sin tu memoria inútil yo terminaba en Italia.",
 "Andén|En la vía de enfrente espera otro tren con el letrero encendido: «Zürich HB · 22:52». El último de la noche.",
 fx({clock:true,speed:0}),
 "Cecilia · Piensa|Otra vez la idea del andén de Zúrich. Bajo, vuelvo y le digo a Mateo que hubo un problema con los trenes. Él no preguntaría.",
 "Cecilia · Piensa|Quince años después, llegar con media canción y las manos vacías. Seguro que él se imagina otra cosa.",
 {type:'timer'},
 s=>s.timedOut?'Cecilia · Piensa|No decidí nada. Y aun así seguí aquí.':null,
 s=>left(s)?'Andén|Cecilia baja con la mochila. El frío la despierta de golpe. A unos metros, una mujer joven abraza a Inés. Lleva un bebé en brazos.':'Ventanilla|Cecilia se queda sentada, con la mochila en las rodillas. Por el cristal ve a Inés en el andén. Una mujer joven la abraza. Lleva un bebé en brazos.',
 'Andén|Inés le pone el gorro al bebé. Le queda torcido. El bebé se ríe y agarra la lana con las dos manos. Nadie busca el punto mal.',
 s=>left(s)?'Inés|¿Cecilia? ¿Tú no ibas hasta el final?':'Andén|Inés ve a Cecilia en la ventanilla y le enseña al bebé con el gorro torcido, muy orgullosa.',
 s=>left(s)?'Cecilia|Sí. Solo bajé a ver el gorro.':'Cecilia|Ni se dio cuenta del punto.',
 s=>left(s)?'Andén|En la puerta del vagón, la revisora espera con el farol bajado. No pregunta nada. Levanta la luz verde.':'Andén|En el andén, la revisora espera a que se cierren las puertas. Levanta la luz verde y mira un momento hacia la ventanilla de Cecilia.',
 s=>left(s)?'Coche 03|Cecilia sube de un salto. Detrás de ella, el farol de la revisora parpadea. Ella se agarra a la puerta, como si se mareara.':'Coche 03|El tren arranca. Al fondo del pasillo, el farol de la revisora parpadea. Ella se agarra a un respaldo, como si se mareara.',
 'Revisora|(a nadie) Las curvas.',
 'Ventanilla|Cecilia ve alejarse el tren de Zúrich.'
],{lamp:'Verde'})
],[
place('rojo','Revisora','','Farol rojo. La revisora tiene gafas redondas como las mías. Era ella quien sostenía el farol. Se quedó con Vale hasta que llegué.',[
 'Coche 03|La revisora recorre el pasillo con el farol. Ahora la luz es roja.',
 'Revisora|¿Fue usted la que cantó en el túnel?',
 'Cecilia|Sí. Perdón. Desafiné un montón.',
 'Revisora|Un poco. Pero la niña la encontró.',
 "Cecilia|Era usted la que estaba con Vale, ¿no? Reconocí el farol.",
 "Revisora|Alguien tenía que quedarse quieta a su lado. Encontrarla le tocaba a usted.",
 "Cecilia|¿Por qué a mí?",
 "Revisora|Porque usted sabía la canción.",
 'Coche 03|Al levantar el farol, el cristal refleja sus gafas: redondas y finas, como las de Cecilia.',
 'Revisora|Próximo coche, el salón. Abríguese. Esta noche el cielo va a dar trabajo.'
],{lamp:'Rojo'}),
place('mensajes','Mensajes','pagina espejo balcon rojo','Los Thendones me escribieron. Y Mateo me confesó que es él quien manda la sandía al final de cada directo.',[
 'Móvil|El móvil vibra varias veces seguidas. En la montaña casi no había señal y ahora entra todo de golpe: mensajes del grupo de los Thendones.',
 'Un Thendon|Encontré esta foto: el directo de baile con gorro de Navidad. Mira el chat: todos bailando sentados en la silla.',
 'Otra Thendon|Me acuerdo de lo que ganaste en directo. Pero me acuerdo más de cuando perdías y te reías igual.',
 "Otro Thendon|Vi tu video de hoy. El de siempre, a la hora de siempre. No sé cómo lo haces todos los días, pero ahí estás.",
 "Otra Thendon|Un día que me fue fatal puse tu directo de fondo y me sentí acompañada. Nunca te lo dije. Te lo digo ahora.",
 "Un Thendon|Somos pocos, pero no nos vamos a ir. Tú vas a pasitos pequeños. Nosotros también.",
 "Un Thendon|PD: ¿cómo va el gimnasio? Queremos ver ese disco de más.",
 'Mateo · Mensaje|Oye. Te adelanto una parte de lo del andén.',
 'Mateo · Mensaje|'+signature,
 'Cecilia|¿Tú eres el de la sandía?',
 'Mateo · Mensaje|Culpable. Lo de por qué te escribí justo este año sí te lo cuento en persona. Y mira el cielo. Ya empezó.',
 "Cecilia · Piensa|Dos años escondido detrás de una sandía. Y yo pensando que la que se escondía era yo.",
],{track:'martes'})
]]},
{title:'La aurora',time:'23:05',room:'music',track:'foto',goal:'tren',next:'El último tramo',stops:[
[
place('aviso','Aviso','','El tren paró quince minutos en el mirador del Col de la Lyre por la tormenta solar. Desde dentro, la aurora parecía una nube sucia.',[
 'Salón|El tren frena despacio y se detiene en lo alto de un puerto de montaña. Suena un aviso por los altavoces.',
 'Megafonía|Señores pasajeros: por la tormenta solar, nos detenemos quince minutos en el mirador del Col de la Lyre. Pueden bajar a ver el cielo. Abríguense.',
 "Salón|Todo el mundo se pega a las ventanillas. Vale es la primera: aplasta la nariz contra el cristal.",
 'Cecilia|¿Eso es una aurora? Parece una nube sucia.'
]),
tales,
place('piano','Piano','','La revisora tocó mi canción en el piano, hasta donde yo llego. Antes cantaba. Nunca siguió la canción porque pensaba que lo que viniera después iba a ser peor que el principio.',[
 'Salón|Al fondo hay un piano. La revisora se ha sentado delante, con el farol en el suelo, como quien tiene un rato libre.',
 'Revisora|¿Sabe tocar?',
 'Cecilia|Un poco. ¿Y usted?',
 'Revisora|Antes cantaba. Ahora pico billetes. Me sé el principio de una.',
 {type:'motif'},
 'Cecilia|Esa es mi canción. ¿Se la aprendió en el comedor?',
 'Revisora|Hace mucho. ¿Y cómo sigue?',
 'Cecilia|No sé. Ahí me paro siempre.',
 'Revisora|Yo también.',
 'Cecilia|¿Y por qué no la siguió?',
 'Revisora|Porque pensaba que lo que viniera después iba a ser peor que el principio. Y así se quedó: un principio muy bonito.'
])
],[
place('ventana','Ventana con escarcha','aviso piano','La ventana del salón estaba escarchada por fuera. Desde dentro, la aurora era una mancha gris. Para verla de verdad había que salir.',[
 'Ventana|Cecilia frota el cristal con la manga. No sirve de nada: la escarcha está por fuera. Solo se ve una mancha rojiza encima de las montañas.',
 'Cecilia|Así no se ve nada. Habrá que salir.',
 'Vale|¡Vamos afuera! ¡Mi mamá dice que sí!',
 'Cecilia|Voy por el abrigo.'
]),
place('llamada','Llamada de Mateo','','Mateo me llamó desde Sainte-Lyre: todo el pueblo estaba en la calle. «Lo especial es esperar», dice.',[
 'Móvil|Llama Mateo. Se oye viento y gente que grita «¡ahí, ahí!».',
 'Mateo|¿La estás viendo? Aquí en Sainte-Lyre todo el pueblo está en la calle.',
 'Cecilia|Desde el tren parece una nube sucia.',
 'Mateo|Porque la estás mirando con los ojos. Sácale una foto con la cámara de mi papá. Aguanta quieta tres segundos. Después me cuentas.',
 "Cecilia|Tres segundos. La paciencia no es mi mayor virtud.",
 "Mateo|Ya lo sé. Por eso te mandé una cámara que tarda.",
 'Cecilia|¿Qué tiene de especial tu cámara?',
 'Mateo|Nada. Lo especial es esperar.'
])
],[
place('mirador','Bajar al mirador','ventana llamada','Tres fotos de la aurora. A simple vista era una nube gris. En el papel salieron verdes y rosas. En la foto de grupo aparezco yo. Mary me leyó su página tres. Escribió que yo sabía que tenía miedo y me quedé igual. Me preguntó cuántas notas de voz había borrado: doce. "Doce páginas en blanco." La próxima no la borro.',[
 {type:'walkFilm',seconds:70,words:["Vale|¡Está blandita! ¡La nieve está blandita!", "Mamá de Vale|Vale, los guantes. ¡Los guantes!", "Revisora|Por aquí. Pisen donde piso yo, que debajo hay hielo.", "Mary|Página dos, caminando por la nieve. Muy romántico. Muy tonto.  [Page two, walking in the snow. Very romantic. Very stupid.]", "Vale|¡El rey está despierto!", "Señor de la corona|Para la aurora, sí.  [Für das Polarlicht, ja.]", "Cecilia|¿No dormía?", "Señor de la corona|Duermo en todo lo que no importa. Para lo que importa, me despierto.  [Ich schlafe bei allem, was nicht wichtig ist. Für das Wichtige wache ich auf.]", "Señor de la corona|Para el frío.  [Gegen die Kälte.]", "Estudiante|(le ofrece el paquete) ¿Galleta? Están rotas, pero saben igual.", "Cecilia · Piensa|Yo estoy despierta para todo. Hasta para lo que no importa.", "Cecilia · Piensa|En Zúrich los miraba desde el andén, por la ventanilla. Ahora camino con ellos."]},
 fx({view:'bridge',wind:true,track:'puente'}),
 'Mirador|Encima de las montañas hay un resplandor pálido, entre gris y rojo. Se mueve muy despacio, como una cortina.',
 'Vale|¿Eso es? Yo pensé que iba a ser verde.',
 'Cecilia|Yo también. Vamos a probar con la cámara.',
 {type:'aurora',count:3},
 'Mirador|Vale mira las fotos con la boca abierta. En el papel salen verdes y rosas que a simple vista no se veían.',
 'Vale|¡Tu cámara es mágica!',
 'Cecilia|No es mágica. Es que estaba ahí todo el rato.',
 "Vale|¡Ahora una contigo! Tú nunca sales en tus fotos.",
 "Cecilia|Yo soy la que hace las fotos.",
 "Vale|Por eso.",
 {type:'selfie'},
 s=>"Mirador|En el papel salen Vale haciendo cuernitos, su mamá con los ojos cerrados, Mary despeinada y Cecilia a medio llegar, riéndose. Detrás, al borde de la foto, una figura con un farol, medio transparente, como si se hubiera apartado justo a tiempo.".replace('a medio llegar, riéndose', ['en el suelo, riéndose','a medio llegar, riéndose','en su sitio, riéndose'][s.pose]),
 "Cecilia|Esta vez sí salgo. Y no de reflejo en una ventana.",
 "Mirador|El grupo se dispersa. Mary abre el cuaderno por la página tres y se lo tiende a Cecilia bajo la luz del móvil.",
 "Mary|Página tres. Te la quiero leer. Si la leo en voz alta, ya no la puedo arrancar.  [Page three. I want to read it to you. If I read it out loud, I can't tear it out.]",
 "Mirador|Cecilia sujeta el cuaderno abierto con la correa roja, como en el tren. Mary lee.",
 "Página tres|«Esta noche, en un tren, una chica que no conozco sujetó mi papel con la correa de su cámara.»",
 "Página tres|«No me dijo nada bonito. Se quedó y ya está.»",
 "Página tres|«En la página uno escribí: \"Nadie en este tren sabe que tengo miedo\".»",
 "Página tres|«Mentira. Ella lo sabía. Y se quedó igual.»",
 {type:'pause',seconds:2},
 "Mary|Está mala.  [It's bad.]",
 "Cecilia|(con los ojos brillantes, riéndose) Malísima.",
 "Mary|Mala vale.  [Bad is allowed.]",
 "Cecilia|En blanco, no.",
 "Mary|Te toca. ¿Cuántas notas de voz has borrado?  [Your turn. How many voice notes have you deleted?]",
 "Cecilia|… ¿Cómo sabes eso?",
 "Mary|Cuando me sujetabas el papel, se te encendió el móvil: «Notas de voz borradas: 12». Perdona. Soy escritora: leo todo lo que tengo delante.  [When you held my paper, your phone lit up: «Deleted voice notes: 12». Sorry. I'm a writer: I read everything in front of me.]",
 "Cecilia|Doce.",
 "Mary|Doce páginas en blanco.  [Twelve blank pages.]",
 "Cecilia|No es lo mismo.",
 "Mary|Es exactamente lo mismo.  [It's exactly the same.]",
 "Mary|La próxima no la borres. Aunque salga mala.  [Don't delete the next one. Even if it's bad.]",
 {type:'pagePhoto'}
 ],{view:'bridge',track:'puente'}),
place('tren','Volver al tren','mirador','La revisora paró el tren con el farol rojo para esperarme y se le escapó mi nombre. Se durmió en el 12, el asiento reservado. En su bolsillo llevaba un billete viejo del asiento 11, con mi sandía de tres pepitas. El viento se llevó mi bufanda roja.',[
 'Mirador|Suena el silbato. Los pasajeros suben corriendo. Cecilia sigue con la cámara en la mano, mirando el cielo.',
 choose('El tren está a punto de salir.',['Sacar una foto más','Correr al tren'],'rest'),
 s=>s.rest===0?'Mirador|Cecilia levanta la cámara otra vez. Detrás de ella, la revisora alza el farol en rojo. El maquinista espera.':'Mirador|Cecilia corre por el andén helado. La revisora alza el farol en rojo para que el maquinista la espere.',
 fx({wind:true}),
 'Mirador|Una ráfaga le arranca a Cecilia la bufanda roja y se la lleva por el andén, hacia la oscuridad. No hay tiempo de ir a buscarla.',
 'Revisora|¡Suba, Ceci…! Suba, señorita, que se me congela el brazo.',
 'Cecilia|¿Cómo sabe mi nombre?',
 'Revisora|Lo pone en su billete.',
 fx({view:'coach',wind:false,speed:1,track:'anden'}),
 "Coche|Herr Baumann ya está dormido otra vez antes de que el tren arranque. La corona, en su sitio.",
 'Coche 01|El tren arranca. Cecilia vuelve a su asiento, el 11. La revisora quita la tarjeta de «Reservado» del 12 y se sienta. En dos minutos se queda dormida con la gorra sobre la cara.',
 'Cecilia|Así que la del 12 era usted. Llegó cansada. Le guardé el sitio.',
 'Coche 01|La revisora tiembla un poco. Cecilia se quita el abrigo y se lo echa encima.',
 ticketLines[1],
 'Cecilia|Asiento 11. Es el mío.',
 'Coche 01|Cecilia lo vuelve a meter en el bolsillo, sin despertarla. Ya falta poco.'
],{view:'bridge',track:'puente'})
]]},
{title:'El último tramo',time:'23:30',room:'coach',track:null,goal:'reflejo',stops:[[
place('despedidas','Les Sapins','tren',"Mary y Vale se bajaron en Les Sapins. Vale me dijo un secreto: la abuelita de la revisora también le preguntaba «¿Y luego?». Como la mía.",[
 "Megafonía|Les Sapins. Correspondencia para Ginebra.",
 "Coche 01|El tren frena. Mary se pone el abrigo. La mamá de Vale baja la maleta.",
 "Mary|El lunes leo la página tres en el taller. Si me tiembla la voz, pienso en tu correa.  [On Monday I read page three at the workshop. If my voice shakes, I'll think of your strap.]",
 "Cecilia|Mala vale.",
 "Mary|En blanco, no.  [Blank isn't.]",
 "Les Sapins|Mary baja. Desde el andén levanta el cuaderno, como un brindis.",
 "Vale|(tirando de la manga de Cecilia) ¿Me la cantas entera algún día?",
 "Cecilia|Te la canto entera. Prometido.",
 "Vale|(se acerca y baja la voz, muy seria) Te digo un secreto. En el túnel, la señora del farol me abrazaba y me cantaba tu canción bajito.",
 "Cecilia|Sí, me la tocó en el piano. Dice que se la sabe desde hace mucho.",
 "Vale|No es eso. Me dijo que su abuelita le preguntaba siempre: «¿Y luego?». Como yo.",
 "Cecilia · Piensa|«¿Y luego, hijita?». Eso me decía la mía.",
 "Mamá de Vale|¡Vale, que se va el tren!",
 "Vale|(ya en la puerta) ¡Y luego qué! ¡Nunca dice el luego!",
 "Les Sapins|Las puertas se cierran. Vale pega la nariz al cristal desde el andén. El tren arranca."
]),
place('leyenda','La leyenda','despedidas',"Herr Baumann dice que en Nochebuena viaja una revisora de más, que viene de una Navidad que todavía no ha pasado. Dice que tiene mi cara, con más años, y que no viene a asustarme.",[
 "Coche 01|Solo quedan tres personas en el tren: Cecilia; la revisora, dormida en el 12 con la gorra sobre la cara; y Herr Baumann, en el asiento de enfrente, con su corona.",
 "Cecilia · Piensa|«Para lo que importa, me despierto.» Lo dijo en el mirador.",
 "Señor de la corona|Usted quiere preguntarme algo.  [Sie möchten mich etwas fragen.]",
 "Cecilia|¿Conoce a la revisora?",
 "Señor de la corona|Cuarenta Nochebuenas en este tren. Siempre una revisora con farol. Nunca la misma cara.  [Vierzig Heiligabende in diesem Zug. Immer eine Schaffnerin mit Laterne. Nie dasselbe Gesicht.]",
 "Señor de la corona|En Sainte-Lyre se cuenta que viene de una Navidad que todavía no ha pasado. Acompaña a quien está a punto de bajarse antes de tiempo.  [In Sainte-Lyre erzählt man, dass sie aus einer Weihnacht kommt, die noch nicht war. Sie begleitet den, der zu früh aussteigen will.]",
 "Señor de la corona|Tiene la misma cara que usted, con más años. No viene a asustarla. Viene a darle la mano.  [Sie hat Ihr Gesicht, nur älter. Sie kommt nicht, um Ihnen Angst zu machen. Sie reicht Ihnen die Hand.]",
 "Señor de la corona|Llega hasta Sainte-Lyre, mira el andén desde la puerta y nunca baja. Se sabe el viaje de memoria. Cada curva.  [Sie fährt bis Sainte-Lyre, schaut von der Tür auf den Bahnsteig und steigt nie aus. Sie kennt die Strecke auswendig. Jede Kurve.]",
 "Cecilia|¿Y si un año baja?",
 "Señor de la corona|Entonces ya no hace falta. Y se va contenta.  [Dann wird sie nicht mehr gebraucht. Und geht glücklich.]",
 "Cecilia|¿Contenta?",
 "Señor de la corona|Es lo único que quería.  [Das war alles, was sie wollte.]",
 "Cecilia|Es un cuento de pueblo.",
 "Señor de la corona|(se acomoda la corona) Claro. Los cuentos de pueblo también pasan.  [Natürlich. Auch Dorfgeschichten werden wahr.]",
 "Coche 01|Se vuelve a dormir. En dos segundos ronca.",
 "Cecilia · Piensa|No, el cerdito se durmió de nuevo.",
 "Cecilia · Piensa|«Me sé este viaje de memoria», me dijo en el comedor. Y lo primero que me dijo al subir fue: «Que nadie se quede en el andén»."
]),
place('cabos','Atar cabos','leyenda',"Até cabos. No lo voy a escribir porque es imposible. Pero los hilos van todos al mismo sitio.",[
 {type:'threads'},
 puzzle('¿Quién es la revisora?',['La mamá de Mateo','Yo, dentro de muchos años. La que sería si me bajo.','Inés, que volvió al tren'],1,'Mira los hilos. Todos van al mismo sitio. Y acuérdate de la leyenda.'),
 "Cecilia|(cierra el cuaderno de golpe) No.",
 "Cecilia|No puede ser.",
 "Cecilia · Piensa|Lo pienso una vez. Dos. Tres. Y los hilos siguen yendo al mismo sitio.",
 "Cecilia · Piensa|Me va a tocar preguntárselo a ella."
],{track:'cabos'}),
place('reflejo','El reflejo','cabos',"La revisora tararea mi canción. A ella también le preguntaban «¿Y luego?» en el patio. Dijo: \"Aquí no puedo. En el andén.\"",[
 "Coche 01|En el reflejo, la revisora se despierta. No sabe que la miran. Se quita la gorra y se alisa el pelo: gris, casi blanco, con la misma raya al lado.",
 "Coche 01|Mira por la ventanilla y, muy bajito, tararea.",
 {type:'motif',voice:'old'},
 {type:'pause',seconds:3},
 "Cristal|En el cristal, las miradas se cruzan.",
 "Cecilia|(sin girarse, al reflejo) ¿Su abuelita también le preguntaba «¿y luego?»?",
 {type:'pause',seconds:2},
 "Revisora|Todas las tardes. En el patio.",
 "Cecilia|¿Y el final?",
 "Revisora|Nunca me lo supe.",
 "Cristal|La revisora se pone la gorra y se levanta. Coge el farol.",
 "Cecilia|(se gira) Espere. Usted es…",
 "Revisora|(sin mirarla, la voz rota) Aquí no puedo.",
 "Revisora|En el andén.",
 "Coche 01|Se va hacia la cabina. El farol, en ámbar, se aleja por el pasillo.",
 "Megafonía|Próxima y última parada: Sainte-Lyre.",
 "Señor de la corona|(dormido, hacia el pasillo por donde se fue la revisora) Este año bájese.  [Dieses Jahr steigen Sie aus.]"
])]]},
{title:'Sainte-Lyre',time:'23:58',room:'village',track:null,goal:'caja',arrive:place('llegada','Última parada','','Mateo me esperaba en el andén con la sandía del chat dibujada en un cartón.',[
 "Megafonía|Sainte-Lyre. Fin de trayecto. Feliz Navidad.",
 "Cecilia · Piensa|Ya no quedan paradas donde bajarse antes.",
 {"type": "pause", "seconds": 4},
 "Coche 01|La revisora ha vuelto. Está junto a la puerta, mirando el andén. Le caen lágrimas.",
 "Cecilia|¿Está bien?",
 "Revisora|Sí. Es que yo nunca llegué a ver esto: alguien esperando en ese banco.",
 "Cecilia|La sandía… Será tonto.",
 "Cecilia · Piensa|A veces tardaba un poquito más en cerrar el directo, esperando a que apareciera esa sandía.",
 {"type": "steps", "seconds": 6},
],{track:'vuelta'}),stops:[[
place('amigo','Mateo','','Hace un mes, Mateo oyó media canción en mi directo y volvió a abrir el taller de su papá.',[
 "Sainte-Lyre · 41 habitantes|El tren se detiene. Sobre las montañas todavía queda un poco de aurora. En el andén, un hombre con gorro de lana levanta en una mano un cartón con una sandía dibujada y, en la otra, un panetón, como si fuera un trofeo.",
 "Mateo|¡Ceci!",
 {type:"pause",seconds:2},
 "Cecilia|Llegaste tres horas antes.",
 "Mateo|Tres horas y cuarto.",
 "Mateo|En ese banco. Me sé de memoria cuántas tablas tiene.",
 "Mateo|¿Sacaste fotos?",
 "Cecilia|En el mirador saqué tres de la aurora y una de grupo. Mira. Desde el tren parecía una nube sucia.",
 "Mateo|¿Ves? Te lo dije. Lo especial es esperar.",
 "Cecilia|Oye, esa sandía es para despedirse.",
 "Mateo|Hoy es para darte la bienvenida.",
 "Andén|No hace falta ensayar nada. Ni los diez minutos de calentamiento. Se abrazan. El panetón queda un poco aplastado.",
 "Mateo|Te prometí contarte algo aquí, en el andén. Hace un mes estaba cerrando el taller de mi papá. Para siempre. Ya había vendido las herramientas.",
 "Mateo|Tenía tu directo puesto. Se te colgó el juego y, mientras cargaba, tarareaste el principio de una canción sin darte cuenta.",
 "Mateo|Era la del banco del barrio. La última tarde. Me la estabas cantando cuando mi mamá me llamó desde el taxi.",
 "Mateo|Te cortaste justo antes del final. Y yo me pasé quince años preguntándome cómo seguía.",
 {type:"pause",seconds:3},
 "Cecilia|Ahí me paro siempre.",
 "Mateo|Ya lo sé. Esa noche me quedé en el taller e hice un cilindro con ese principio. Al día siguiente volví a abrir.",
 "Cecilia|¿Por media canción?",
 "Mateo|Por media canción tuya. Y deja de decir «no es para tanto», que te veo venir.",
 "Mateo|Oye. La señora del farol bajó antes que tú. Se sentó en mi banco, dejó una bufanda roja al lado y me pidió que te dijera que te guardaba sitio.",
 "Mateo|¿La conoces?",
 "Cecilia|(mirando el banco) Creo que sí.",
 "Mateo|Ve. Yo caliento el panetón. Bueno, lo desaplasto.",
 {type:'steps',seconds:40,approach:true,words:["Cecilia · Piensa|Si es la de la leyenda, ¿qué se le dice a la que serías?", "Cecilia · Piensa|Si no lo es, voy a quedar fatal.", "Cecilia · Piensa|Pasitos pequeños."]},
],{track:'vuelta'}),
place('banco','El banco','amigo','La revisora es la que sería yo si me bajaba antes de tiempo: un fantasma de una Navidad que todavía no ha pasado. Alguien muy parecido a Mateo la esperó en este banco hasta el último tren. Su nombre estaba en su billete viejo: Odenht. Esta noche pisó el andén de Sainte-Lyre por primera vez. Le regalé la foto más verde de la aurora. La invité a venir con nosotros.',[
 "Banco|Cecilia se sienta. Entre las dos, guardando el sitio, está su bufanda roja: la que se le voló en el mirador. Hace un frío que corta: Cecilia echa vaho al respirar. La revisora, no.",
 {type:'pause',seconds:3},
 "Revisora|(sin mirarla, a las vías) Una Nochebuena, hace muchos años, alguien me esperó aquí. En este banco. Hasta el último tren.",
 "Revisora|Yo no llegué.",
 {type:'reveal'},
 "Cecilia|Las gafas. Los lunares. La sandía. Las frutitas verdes… Pensé que eras yo.",
 "Revisora|Casi. Soy la que se bajó en la cuarta parada. Lo que serías tú si esta noche hubieras tomado el tren de vuelta a Zúrich.",
 s=>left(s)?'Cecilia|Yo también bajé. Pero volví a subir.':'Cecilia|Yo me quedé en mi asiento.',
 "Revisora|Ya. Desde aquí me tienes que contar tú cómo sigue.",
 "Cecilia|¿Y quién te esperaba?",
 "Revisora|Alguien muy parecido a tu Mateo. El nombre da igual: el banco es el mismo.",
 "Cecilia|¿Por qué te bajaste?",
 s=>left(s)?'Revisora|Por lo mismo que tú. Por si llegaba y no era suficiente.':'Revisora|Me dio miedo que, después de esperarme tanto, me viera bajar y pensara «¿eso era todo?».',
 "Revisora|Me esperó muchas Navidades. Yo siempre decía «el año que viene».",
 "Revisora|Hasta que un año ya no hubo nadie en el banco.",
 {type:'pause',seconds:3},
 "Cecilia|¿Por qué no me lo dijiste en el tren?",
 "Revisora|Si te lo decía, ibas a llegar por miedo a ser yo. Y el miedo te puede hacer quedarte en el tren, pero no te hace querer llegar.",
 "Revisora|Tenías que querer llegar tú.",
 "Cecilia|¿Quién te ayudó a subir aquella noche?",
 "Revisora|Nadie. Me resbalé en el estribo. Me acuerdo de lo que me dolió la rodilla. Por eso esta vez te di la mano.",
 "Cecilia|(saca la foto de grupo) Mira tu manga. Se ven las luces del pueblo a través de ella.",
 "Revisora|Pensé que me había apartado a tiempo.",
 "Cecilia|En el piano dijiste que antes cantabas. ¿Por qué lo dejaste?",
 "Revisora|Un día dejé de encender la cámara «para descansar». Pensé que nadie lo iba a notar.",
 "Revisora|Me equivoqué. Pero eso lo supe tarde.",
 "Cecilia|Herr Baumann dice que vienes de una Navidad que todavía no ha pasado.",
 "Revisora|La tuya, dentro de muchos años, si hubieras vuelto a Zúrich. Pero estás aquí, Ceci.",
 "Revisora|Por eso me sé este viaje de memoria. Y por eso las frutitas verdes. Lo siento: eso no se quita con los años.",
 "Revisora|¿Y tú? En Zúrich te preguntabas para qué habías subido. ¿Ya lo sabes?",
 "Cecilia|Pensé que me haría bien. Salir un poco.",
 "Revisora|¿Y te hizo bien?",
 "Cecilia|Todavía no lo sé.",
 "Revisora|No hacía falta saber por qué subías. A veces una sube para averiguarlo.",
 "Revisora|Enséñame las de la aurora.",
 "Banco|Cecilia le da las fotos de la aurora. La mujer las mira despacio, una por una, como quien ve un cielo por primera vez.",
 "Revisora|Desde el tren era una nube sucia. Hubo que bajar, quedarse quieta y esperar. Y mira todo lo que había.",
 "Revisora|Contigo pasa igual. Esta noche Inés vio tu memoria. Vale, tu voz. Mary, que te quedaste a su lado. Y Mateo volvió a abrir un taller por media canción tuya.",
 "Banco|La revisora le devuelve las fotos. Cecilia le vuelve a poner una en la mano: la más verde.",
 "Cecilia|Quédatela. Gracias por lo del estribo. Y por lo del balcón. Y por todo.",
 "Revisora|(la mira, incómoda) No es para tanto.",
 "Cecilia|Sí es para tanto.",
 {type:'pause',seconds:2},
 "Banco|Las dos se oyen. Se les escapa la misma risa, por la nariz.",
 "Revisora|Así que eso es lo que se oye desde fuera.",
 "Cecilia|Me lo dijo Inés en el coche 01. Te lo paso.",
 s=>s.caption===0?'Revisora|En el tren le escribiste a Mateo pidiendo perdón por no traer la canción. Yo también escribí que había habido un problema con los trenes. La diferencia es que tú viniste igual.':'Revisora|En el tren borraste el «perdón» y le escribiste «ya voy». Yo escribí que había habido un problema con los trenes. Tardé toda la vida en aprender lo que tú hiciste en un minuto.',
 "Cecilia|¿Y en el asiento 12? ¿De verdad estabas dormida?",
 "Revisora|Había ensayado un discurso para ti. Se me olvidó entero y me hice la dormida.",
 "Revisora|Y tú me guardaste el sitio. En todos estos años, nadie me lo había guardado.",
 "Banco|La revisora saca del bolsillo el billete viejo del asiento 11 y se lo da. Con la luz del andén, por fin se lee el nombre que el roce había borrado: «ODENHT».",
 "Cecilia|Odenht. Lo pone en tu billete.",
 "Revisora|(se ríe por la nariz) Eso te lo dije yo en el mirador. Hacía muchísimos años que nadie lo decía en voz alta.",
 "Revisora|Ponlo junto al tuyo. El mío nunca llegó a Sainte-Lyre. Que llegue con el tuyo.",
 s=>[
  'Revisora|Cuando contaste lo de aquella pantalla, pensé en mí. Yo me quedé toda la vida en la misma.',
  'Revisora|En el salón, cuando contaste lo del patio, me acordé de su «¿y luego?». Lo sigue preguntando, ¿sabes? Nunca se cansa.',
  'Revisora|Me gustó el cuento de tu papá. A mí también me «cuidaba» la computadora.'
 ][s.tale],
 grandmaMemory,
 "Cecilia|¿Y tú? ¿Alguna vez habías pisado este andén?",
 fx({track:null}),
 "Revisora|Hasta esta noche, no.",
 {type:"pause",seconds:2},
 "Cecilia|Entonces ven al taller. Mateo hizo panetón para tres. Bueno, lo compró.",
 "Revisora|¿Yo? ¿Con este uniforme?",
 "Cecilia|Esta vez invita él. Hay que dejarse invitar.",
 "Banco|Antes de levantarse, la revisora saca un último sobre. No tiene sello ni nombre, solo «Sainte-Lyre · Andén», con letra de muchacha. Lo deja en el banco, debajo de la placa.",
 "Revisora|La escribí hace muchos años y nunca la mandé. Empieza así: «No hubo ningún problema con los trenes».",
 "Banco|A las dos se les escapa la misma sonrisa torcida. La revisora recoge la bufanda roja del banco y se la pone a Cecilia.",
 "Revisora|Se te voló en el mirador. Alguien tenía que recogerla.",
],{track:'llegada'}),
place('calle','Camino al taller','banco','La revisora se quedó un momento mirando el taller desde la calle.',[
 {type:'street',seconds:40,words:["Vecina|(desde la puerta de la panadería) ¡Mateo! ¿Es ella? ¿La de la canción?", "Mateo|Es ella.", "Cecilia|¿«La de la canción»? ¿Qué les contaste?", "Mateo|Nada. Que venía alguien. Este pueblo tiene cuarenta y un habitantes: no hace falta contar nada.", "Nieta|¿Te la quitaste?  [Hast du sie abgenommen?]", "Señor de la corona|Ni un milímetro.  [Keinen Millimeter.]", "Cecilia · Piensa|Ni un milímetro. Yo también tengo una promesa pendiente: cantarle a mi abuelita la canción entera.", "Revisora|(sin que la oigan, mirando el escaparate) Así que era aquí."]}]),
place('caja','La caja de música','calle','Esta noche terminé la canción. La segunda parte la hice sin prepararla. Mateo también dejó la música el día del taxi. Esta noche hizo bailar el trompo de su abuelo mientras yo cantaba. Como antes. Me paré en la nota de siempre y me acordé de mi abuelita: «¿Y luego, hijita?». Seguí. Y ahí estaba Mateo, el que no hacía coros. Odenht cantó conmigo hasta la última nota y se llevó la foto verde. Su nombre tiene las letras de Thendo, desordenadas. A las seis de la mañana, en Lima dieron las doce y les dije: «Ya llegué». Este año tuve dos Navidades.',[
 "Taller|Huele a madera y a aceite. Una estufa de leña, una mesa de trabajo, un reloj de pared.",
 "Taller|En la pared, las siluetas pintadas de herramientas que ya no están. Las vendió. Solo han vuelto unas pocas, colgadas en su sitio.",
 "Taller|Clavada encima de la mesa, la misma foto que estaba en la funda de la cámara: dos niños en un banco, con los ojos entrecerrados por el sol.",
 "Taller|En una estantería, una fila de cilindros de latón. Cecilia cuenta: treinta.",
 "Taller|En un cajón entreabierto, una flauta dulce de colegio. En un trozo de cinta adhesiva, con letra de niño: «MATEO · 4.º B».",
 "Cecilia|¡La tetera!",
 "Mateo|Tetera afinada. Hay diferencia.",
 "Mateo|(señala la foto clavada) Ese verano me ganaste al Mario Kart con Wario. Todavía no lo entiendo.",
 "Cecilia|Wario no se explica. Se respeta.",
 "Mateo|Y encontraste todos los Poes del Zelda. Yo ni uno, y eso que me los señalabas en la pantalla.",
 "Cecilia|Con el dedo. Pegado al vidrio.",
 "Taller|Al lado, envuelto en un pañuelo, un zumbayllu viejo con la pintura gastada.",
 "Cecilia|¿Es el de tu abuelo?",
 "Mateo|El mismo. No lo hago bailar desde aquel banco del barrio.",
 "Cecilia|¿Y los treinta cilindros de la estantería?",
 "Mateo|Intenté terminarla yo. Treinta veces.",
 "Mateo|Ninguna sonaba a ti.",
 "Mateo|De chico quería ser músico. ¿Te acuerdas? Yo iba a tocar y tú ibas a cantar.",
 "Mateo|Luego llegué aquí. No entendía a nadie. Guardé la flauta en el cajón y no la volví a sacar.",
 "Mateo|Mi papá arreglaba cajas de música. Un día me sentó en esta mesa y me dijo: «Si no te sale cantar, haz que las cosas canten».",
 "Mateo|Así que me quedé con eso.",
 "Cecilia|¿Y dónde te paraste tú?",
 {type:'pause',seconds:2},
 "Mateo|En el taxi.",
 "Mateo|(con una media sonrisa) Bueno. Tú en una nota y yo en un taxi. Cada uno se para donde puede.",
 {"type": "pause", "seconds": 3},
 "Cecilia · Piensa|Doce notas de voz borradas. Treinta cilindros. Una flauta en un cajón. Llevábamos quince años parados en el mismo sitio, cada uno en un país.",
 "Taller|En el escaparate, una caja de nogal con un cilindro de latón. Mateo le da cuerda.",
 {"type": "motif"},
 {"type": "pause", "seconds": 3},
 "Mateo|Y aquí se traba. Bueno, no se traba. Es que la canción se acaba ahí. El final no existe todavía.",
 "Mateo|Por eso no te la podía mandar en video. La caja también se para ahí. Le faltabas tú.",
 "Taller|La revisora se sienta junto a la estufa, con la gorra en las rodillas. Mateo descuelga una guitarra y se la da a Cecilia.",
 "Mateo|La afiné ayer. Por si acaso.",
 "Mateo|¿Sabes que nunca me dijiste que la canción era de mi trompo?",
 "Cecilia|Se llama «Gira, gira, zumbayllu». Era bastante obvio.",
 "Mateo|Tenía once años. Pensé que tenías buen gusto para los trompos.",
 {type:'block'},
 "Cecilia|No puedo. Siempre aquí. Siempre en el mismo sitio.",
 "Cecilia|Mejor otro día. Total, no es para…",
 {type:'signal',color:'red'},
 "Revisora|Yo también decía «mejor otro día».",
 {type:'pause',seconds:3},
 "Revisora|Me pasé la vida esperando ese día, Ceci.",
 {type:'tears'},
 "Taller|Mateo deja su móvil encima de la mesa, boca arriba, delante de Cecilia.",
 "Mateo|No te enojes.",
 "Mateo|Hace una hora escribí en el grupo de los Thendones que esta noche llegabas. Y que a lo mejor cantabas.",
 {type:'flood'},
 "Cecilia|(riendo y llorando a la vez) Me están usando mi propia frase.",
 "Mateo|Es que es buena.",
 "Cecilia|No es para…",
 {type:'pause',seconds:2},
 "Cecilia|… Gracias.",
 "Cecilia|No vine a traer una canción terminada. Vine a que me encontraran.",
 {type:'signal',color:'green'},
 "Cecilia|Una niña me dijo hoy que todas las canciones tienen luego.",
 "Mateo|Pues no lo pienses. Si suena rara, la dejamos rara.",
 "Taller|Mateo desenvuelve el zumbayllu de su abuelo. Le enrolla la cuerda despacio, como si se acordara con las manos.",
 "Mateo|¿Como antes?",
 "Cecilia|Como antes.",
 "Taller|Mateo lanza el trompo sobre la mesa. Baila. Zumba.",
 "Cecilia|Espera. Puedo ver el dibujo de la silla a través de tu abrigo.",
 "Revisora|No mires la silla, Ceci. Mírame a mí. Todavía estoy aquí.",
 "Cecilia|En la foto era solo la manga…",
 {type:'pause',seconds:2},
 "Cecilia|¿Te quedas a escucharla entera?",
 "Revisora|Hasta la última nota. Te lo prometo.",
 "Cecilia · Piensa|Cierro los ojos. Como en el túnel: a oscuras es más fácil.",
 "Taller|Faltan segundos para las doce. Cecilia cierra los ojos. La revisora marca el compás con los dedos sobre la gorra.",
 {"type": "compose"},
 {"type": "complete"},
 {"type": "pause", "seconds": 3},
 "Cecilia|(abre los ojos) ¿Oíste? Al final sí me salió el…",
 "Taller|La silla junto a la estufa está vacía. Sobre el asiento quedan la gorra y el farol en verde. Cecilia levanta la gorra. Debajo está la tarjeta del asiento 12.",
 "Taller|Le da la vuelta. Reconoce la letra antes de leer la primera palabra: es la suya, con más años.",
 {type:'paper',title:'Reservado  ·  Asiento 12',body:"Ceci:\n\nGracias por guardarme el sitio. En todos estos años, nadie me lo había guardado.\n\nGracias por fiarte de una desconocida con farol.\nY de ti, que era más difícil.\n\nPor fin sé cómo sigue la canción.\nYa no hago falta.\nEs la mejor noticia que me han dado nunca.\n\nSi un día me echas de menos, cántala otra vez.\nPasitos pequeños. Y termina los juegos.\n\n— Odenht, asiento 12\n\nPD: La foto verde me la llevo. Le quiero enseñar a alguien lo que había detrás de la nube."},
 {type:'pause',seconds:4},
 "Cecilia · Piensa|«Hasta la última nota». Yo creía que después íbamos a aplaudir las dos.",
 "Cecilia · Piensa|Leo la firma otra vez, letra por letra. O, D, E, N, H, T.",
 {type:'pause',seconds:2},
 "Cecilia · Piensa|Son las letras de Thendo. Desordenadas. La que sería yo si me bajaba antes de tiempo.",
 "Cecilia|(a la silla, bajito) Buen viaje, Odenht.",
 {type:'pause',seconds:2},
 "Taller|Cecilia se queda con la mano tendida sobre el asiento. Mateo acerca un taburete y se sienta a su lado.",
 "Taller|Sobre la mesa se termina de revelar la foto que Mateo hizo durante la canción: Cecilia cantando con los ojos cerrados, el trompo bailando… y la silla junto a la estufa, ya vacía.",
 "Mateo|Mi papá decía que la cámara ve lo que uno todavía no ve. Nunca le creí.",
 "Mateo|¿La conocías de antes?",
 "Cecilia|Desde Zúrich. Ella a mí, desde mucho antes.",
 "Mateo|Cuando le dije que venías, sonrió igualito que tú. Así, de lado.",
 "Taller|A lo lejos pita el último tren. Cecilia se pone la gorra. Le tapa los ojos. Por primera vez desde que terminó la canción, se ríe.",
 "Cecilia|Verde para seguir.",
 "Mateo|(mira el trompo, ya quieto en la mesa) Hace quince años que no tocaba nada.",
 "Cecilia|Tocaste un trompo.",
 "Mateo|Es mi instrumento. No me juzgues.",
 "Cecilia|Y cantaste los coros.",
 "Mateo|Te dije que no me los pidieras.",
 "Cecilia|No te los pedí.",
 "Taller|En la mesa, el móvil de Cecilia sigue grabando. Mateo le dio a grabar cuando ella empezó a cantar.",
 "Móvil|Nota de voz 13 · 0:35. No se corta.",
 "Cecilia · Piensa|La número 13. La primera que no borro. Mary estaría orgullosísima. E insoportable.",
 {type:'sendnote'},
 "Cecilia · Piensa|En el Perú son las seis de la tarde. Estará poniendo la mesa.",
 {type:'pause',seconds:4},
 "Móvil|Nota de voz de Abuelita ❤️ · 0:05",
 "Abuelita|(voz de llamada, con ruido de cocina detrás) … Ese es el luego, hijita. Feliz Navidad.",
 "Cecilia|Feliz Navidad, abuelita.",
 {type:'farewell'},
 "Taller · 06:00|Casi seis horas después. La estufa está casi apagada. Mateo duerme sobre la mesa de trabajo, con la flauta de colegio en la mano. Del panetón solo quedan las frutitas verdes, apartadas en fila en el borde del plato.",
 "Móvil|Videollamada · Abuelita ❤️. En Lima están dando las doce.",
 "Taller · 06:00|Cecilia contesta. Al otro lado se oyen cohetes, villancicos en la radio y a toda la familia hablando a la vez. Por encima de todos, su abuelita pregunta si ya llegó.",
 "Taller · 06:00|Al fondo, alguien ha puesto la nota 13 en el altavoz. Su abuelita la canta por encima, entera, sin equivocarse en el luego.",
 "Cecilia|Ya llegué, abuelita.",
 {type:'pause',seconds:3},
 "Cecilia|Sal al patio, abuelita. ¿La ves?",
 {type:'pause',seconds:4},
 "Taller · 06:00|En el teléfono, la luna sobre el patio. En la ventana del taller, la misma luna sobre la nieve.",
 "Cecilia|Yo también.",
 {type:'pause',seconds:3},
 "Taller · 06:00|De vuelta en la sala, alguien acerca el teléfono al nacimiento. El Niño ya está en su sitio. Al lado, en un plato, han dejado un trozo de panetón con una servilleta encima. En la servilleta pone «Ceci».",
 "Taller · 06:00|Se despiden tres veces antes de colgar. Al minuto, vibra el móvil.",
 "Papá · Mensaje|Hija, una confesión de Navidad. Nunca necesité la contraseña: tus directos se ven sin ella.",
 "Papá · Mensaje|Solo quería sentarme un rato en tu silla. Desde ahí se te escucha más cerca.",
 "Cecilia · Piensa|«Para cuidártela». Me estaba cuidando a mí.",
 "Cecilia · Piensa|Este año tuve dos Navidades. Una a las doce de aquí y otra a las doce de allá.",
 "Sainte-Lyre · 08:15|Mateo sigue dormido. Cecilia sale sin hacer ruido, con la gorra puesta, y se sienta en el banco.",
 "Cecilia · Piensa|Anoche vinimos tres por esta calle. En la nieve hay huellas de dos.",
 {type:'dawn',seconds:38},
 "Mateo|(con dos tazas) ¿Qué miras?",
 "Cecilia|Un tren.",
 "Mateo|A esta hora no pasa ninguno.",
 "Cecilia|Ya lo sé.",
 {type:'pause',seconds:3},
 "Cecilia · Piensa|«¿Y te hizo bien?», me preguntó Odenht en este banco. Sí. Me hizo bien.",
 {type:'linger'},
 {type:'postcards'},{type:'thanks'}
],{track:null})
]]}]
export const seen=[
 ['Inés','«Esa cosa inútil me acaba de salvar.»'],
 ['Vale','«Lo bonito de esconderse es que te encuentren.»'],
 ['Mary','«Mala vale. En blanco, no.»'],
 ['Los Thendones','«Me acuerdo de cuando perdías y te reías igual.»'],
 ['Mateo','«Lo especial es esperar.»'],
 ['La revisora','«Hasta la última nota. Te lo prometo.»']
]

export const chorus=[
 'Mateo hace los coros. Desafina. No para.',
 'Mateo levanta la cámara de su papá y dispara sin hacer ruido. En el revelado, la silla junto a la estufa ya está vacía.',
 'Mateo baja la cámara. La revisora toma aire con Cecilia.',
 'Odenht canta el último verso con ella.'
]
