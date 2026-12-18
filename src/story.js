export const rooms = {
  lobby: { name:'Recepción', time:'16:47', objective:'Pregunta por tu reserva.', spots:[
    ['desk','Recepcionista',2.9,2.3,-2.7], ['tree','Árbol de Navidad',-3.7,1.9,-2.9],
    ['clock','Reloj de pared',.4,2.9,-4.75], ['window','Ventanales',-3.4,2.8,-4.8],
    ['hall','Pasillo',4,1.35,2], ['lounge','Salón',-4,1.2,2]
  ]},
  hall: { name:'Pasillo norte', time:'16:47', objective:'Sigue el rastro de la habitación 26.', spots:[
    ['map','Plano',-2.9,2.1,-4.6], ['guest','Puerta 13',-.5,1.8,-4.5],
    ['archive','Archivo',2.6,1.9,-4.5], ['shadow','Papel de pared',4.4,2.3,-4.5],
    ['pool','Patio',3.6,1.1,1.3], ['lobby','Recepción',-3.6,1.1,1.3]
  ]},
  archive: { name:'Archivo', time:'16:47', objective:'Contrasta el registro con la voz del salón.', spots:[
    ['ledger','Registro de llamadas',-2.6,1.7,-2.5], ['cassette','Casete',.3,1.4,-2.9],
    ['notice','Circular 98',3,2.6,-4.5], ['screen','Monitor',2.9,1.5,-2.8], ['hall','Pasillo',-3.8,1.1,1.75]
  ]},
  lounge: { name:'Salón de baile', time:'16:47', objective:'Escucha a la cantante y revisa su repertorio.', spots:[
    ['singer','La cantante',.4,2.25,-3.2], ['music','Atril',-2.6,1.65,-2.65],
    ['piano','Piano',2.8,1.5,-2.2], ['table','Mesa reservada',-3,1.35,.4],
    ['lobby','Recepción',3.7,1.1,1.8]
  ]},
  pool: { name:'Patio de invierno', time:'16:47', objective:'Encuentra el acceso a la cabina.', spots:[
    ['man','Huésped de la piscina',-1.6,1.85,-1.7], ['plate','Placa de evacuación',-3.7,2.1,-4.45],
    ['dial','Servicio de mantenimiento',2.9,1.8,-4.4], ['hall','Pasillo',-3.5,1.1,2]
  ]},
  booth: { name:'Cabina de transmisión', time:'23:59', objective:'Averigua a quién pertenece la reserva.', spots:[
    ['letters','Correspondencia',-2.6,1.45,-2.3], ['signal','Centralita',.35,1.75,-3],
    ['mirror','Vidrio de la cabina',3.05,2.25,-4.4], ['room26','Habitación 26',3.7,1.1,1.2], ['pool','Patio',-3.6,1.1,1.25]
  ]},
  room26: { name:'Habitación 26', time:'00:00', objective:'Decide qué hacer con la grabación.', spots:[
    ['recorder','Grabadora',-.35,1.55,-3], ['receipt','Factura',2.75,1.3,-2.4], ['booth','Cabina',-3.6,1.1,1.25]
  ]}
}

export const documents = {
  key:['Llave 26','Latón verde. En el reverso, a mano: «Si le dicen que no existe, pida que se lo pongan por escrito».'],
  postcard:['Postal de Nochebuena','Al dorso alguien escribió: «Aquí son las 16:47. Llámame cuando en Lima sean las 10:47».'],
  plan:['Plano del hotel','Veinticinco habitaciones. La puerta de servicio comunica el patio con la cabina. La cabina carece de número.'],
  slip:['Nota bajo la puerta 13','«Si busca la llamada de Nochebuena, el archivo usa la hora de Lima. El recepcionista tiene la manía de anunciarla en hora local».'],
  circular:['Circular 98','«Las voces sin respuesta se conservan hasta medianoche. Para autorizar la reproducción, clasifique cada llamada por su resultado: ATENDIDA, AUSENTE o DEVUELTA».'],
  log:['Registro de llamadas','10:31 · 13 · ATENDIDA\n10:47 · 26 · DEVUELTA\n11:04 · 25 · AUSENTE'],
  tape:['Casete 26','Cecilia, escuchándose a sí misma: «Si vuelves a oír esto, la pausa también cuenta. El hotel cobra por ella».'],
  score:['Partitura a lápiz','SOL · MI · [PAUSA] · RE. «La pausa ocupa el tercer pulso. No deje al pianista rellenarla».'],
  transfer:['Resguardo del piano','«Para abrir mantenimiento: número de la voz recuperada, seguido del número de la válvula cerrada».'],
  valve:['Placa del patio','Llaves de paso: 3 · CALDERA, 7 · PISCINA, 9 · FUENTE. La piscina lleva cerrada desde la Nochebuena de 1998.'],
  guests:['Sobre de los Thendones','Hay veinticinco sobres. Distintas firmas, una misma petición: «Dejen un segundo de silencio al final, para que Cecilia pueda entrar a tiempo». La casilla REMITENTE del sobre 26 está en blanco.'],
  glass:['Reflejo de la cabina','La figura al otro lado respira un segundo después de ti. Cuando levantas la mano, ella termina de bajarla.']
}

export const progression = [
  ['key','Recoge la llave de la habitación 26 en recepción.'],
  ['archived','Busca en el pasillo el archivo y la hora de la llamada.'],
  ['melody','En el salón, averigua qué hizo la cantante con el tercer pulso.'],
  ['access','Cruza el patio. El resguardo y la placa indican cómo abrir mantenimiento.'],
  ['verified','Lee la correspondencia y confirma quién envió el sobre 26.'],
  ['ended','Escucha lo que quedó grabado en la habitación 26.']
]

export const talks = {
  desk: [
    ['Recepcionista','Buenas tardes. Ya nos entregó su documento mañana.'],
    ['Cecilia','¿Puedo entregárselo hoy? Me vendría bien tachar una cosa de la lista.'],
    ['Recepcionista','Eso duplicaría el trámite. Su llave. Habitación veintiséis.'],
    ['Cecilia','El cartel dice que solo tienen veinticinco.'],
    ['Recepcionista','El cartel es de contabilidad. No le cuente nada sobre el ascensor.']
  ],
  guest: [
    ['Voz detrás de la puerta','¿Es usted la que va a terminar la canción?'],
    ['Cecilia','Solo venía a dormir.'],
    ['Voz detrás de la puerta','Yo también. El jueves pasado. Todavía no es jueves. Le paso una nota.']
  ],
  singer: [
    ['La cantante','Me contrataron para hacer tiempo. Cobro por minuto y hoy son siempre las 16:47.'],
    ['Cecilia','¿Puede tocar la otra canción? La del casete.'],
    ['La cantante','Busque en el atril. Hay una pausa en la que el pianista quiere meter un solo. Por eso tocamos sin pianista.']
  ],
  man: [
    ['Huésped','Estoy negociando la compra del Atlántico. ¿Sabe de administración?'],
    ['Cecilia','Lo suficiente para pedirle que me enseñe el balance.'],
    ['Huésped','En enero. Ahora mismo tengo un problema de liquidez.'],
    ['Cecilia','Ya veo. La piscina está vacía.'],
    ['Huésped','Y aun así me cobran el gorro. Mire la placa. Aquí saben ponerle número a todo.']
  ],
  mirror: [
    ['Cecilia','Pensé que habría alguien al otro lado.'],
    ['La otra Cecilia','Siempre lo hay. Se oye mejor cuando nadie está hablando.']
  ],
  recorder: [
    ['Grabación','Prueba de voz. Cecilia. Veinticuatro de diciembre. Si alguien encuentra esto, perdón por cantar tan bajito.'],
    ['Grabación','En los directos cuesta dejar un silencio. Parece que se ha roto algo. Esta noche dejé uno a propósito.'],
    ['Cecilia','¿Y qué hiciste con él?'],
    ['Grabación','Te lo reservé.']
  ]
}
