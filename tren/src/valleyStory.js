export const scripts={
  "balcon": [
    "Coche 03|El tren deja atrás la cuarta parada. Cecilia lleva diez minutos mirando el móvil con el brazo levantado.",
    "Móvil|Subiendo «Video de hoy»… 2 %. Sin conexión.",
    "Cecilia · Piensa|Un video cada día, todo el año. No voy a romper la racha en un tren suizo.",
    "Revisora|(sin levantar la vista) Al fondo hay un balcón. Es el único sitio del tren con señal. Una rayita.",
    "Cecilia|¿Se puede salir con el tren en marcha?",
    "Revisora|Agarrada a la barandilla, sí. Salgo con usted, que tengo que mirar el farol de cola.",
    {
      "type": "cue",
      "cue": "outside",
      "caption": "Salen. El hierro está helado. La vía se aleja hacia atrás y a un lado se abre el valle. A su espalda, la puerta se cierra: clac."
    },
    {
      "type": "cue",
      "cue": "handle",
      "caption": "La revisora prueba el picaporte. No se mueve. Lo prueba otra vez."
    },
    "Revisora|Ah.",
    "Cecilia|¿«Ah» qué?",
    "Revisora|«Ah» de que alguien vendrá.",
    "Cecilia|¿Cuándo?",
    "Revisora|En este tren, alguien siempre viene. Tarde o temprano.",
    "Móvil|Una rayita. Subiendo… 3 %.",
    "Cecilia|Perfecto. Al 3 %, encerrada en un balcón, a cuatro bajo cero. Lo normal de mi año.",
    {
      "type": "lights"
    }
  ],
  "papa": [
    "Valle|En una casa cerca de la vía, una ventana parpadea en azul.",
    "Revisora|El señor Brunner. Setenta y cuatro años. Juega al fútbol en la consola hasta las tres de la mañana. Su mujer le apaga el router.",
    "Cecilia|(se ríe) ¿Y él qué hace?",
    "Revisora|Lo vuelve a encender. Llevan así desde 1998.",
    "Cecilia|¿Cómo sabe todo eso?",
    "Revisora|Me sé este viaje de memoria. Cada luz.",
    "Cecilia|Mi papá es igual. Ahora mismo está en mi computadora, en Perú.",
    {
      "type": "reply",
      "key": "dad",
      "options": [
        "Cecilia|Le di la contraseña. Ya lo veo jugando con mis partidas guardadas.",
        "Cecilia|Intentando adivinar la contraseña. Le di una pista. Error: ahora no va a dormir.",
        "Cecilia|Sin contraseña. Estará mirando el fondo de pantalla, ofendido."
      ]
    },
    "Revisora|¿Y usted de quién sacó lo de los videojuegos?",
    "Cecilia|… (lo piensa de verdad) De él, supongo. Lo veía jugar de noche, con el volumen bajito para no despertar a nadie. Nunca lo había pensado así.",
    "Revisora|Entonces la culpa es de él.",
    "Cecilia|La culpa y el mérito. Pero no se lo diga, que se lo cree.",
    "Móvil|Subiendo… 24 %."
  ],
  "comunidad": [
    "Valle|Abajo, luces sueltas. Una casa aquí, otra mucho más allá.",
    "Cecilia|(mira la barra) Y cuando por fin suba, mañana tendrá cuarenta visitas. Treinta y ocho, de gente que lo abrió sin querer.",
    "Revisora|¿Y las otras dos?",
    "Cecilia|Mi papá. Y alguien que siempre está. No sé quién es, pero siempre está.",
    "Revisora|(señala el valle con la barbilla) ¿Cuántas luces hay ahí abajo?",
    "Cecilia|(al instante) Catorce. No: quince. Hay una detrás del árbol.",
    "Revisora|¿Le parecen pocas?",
    {
      "type": "pause",
      "seconds": 2
    },
    "Cecilia|… Desde aquí no. Desde aquí parece que en cada una hay alguien despierto.",
    "Revisora|Un tren no deja de salir porque lleve tres pasajeros.",
    "Cecilia|¿Porque les pagan igual?",
    "Revisora|Porque los tres van a algún sitio.",
    "Móvil|Subiendo… 39 %."
  ],
  "pasitos": [
    "Valle|En una cocina sale vapor por la ventana. Alguien mueve una olla.",
    "Cecilia|Huele a sopa desde aquí. O tengo hambre. O las dos cosas.",
    "Revisora|¿Usted cocina?",
    "Cecilia|Estoy aprendiendo. Mi primer arroz tenía la textura de una mala decisión.",
    "Revisora|¿Y el segundo?",
    "Cecilia|De una decisión regular. El quinto ya se lo serví a otra persona. Sobrevivió y todo.",
    "Revisora|(vuelve a probar el picaporte. Nada.) Ya que está aprendiendo cosas, ¿sabe abrir puertas?",
    "Cecilia|Déjeme. Voy al gimnasio.",
    {
      "type": "push"
    },
    "Balcón|La puerta cruje y se abre apenas una rendija. Ni un milímetro más.",
    "Cecilia|(sin aliento) … Voy al gimnasio desde hace poco.",
    "Revisora|Se abrió una rendija.",
    "Cecilia|En enero, cuando empecé, no la habría movido nada. Créame.",
    "Revisora|Le creo. Una rendija más que en enero.",
    "Cecilia · Piensa|Nadie aplaude un arroz que no se pegó, ni una rendija de puerta. Pero ahí están.",
    "Móvil|Subiendo… 52 %."
  ],
  "montana": [
    "Valle|Muy arriba, casi en la cresta, brilla la luz de un refugio.",
    "Revisora|A ese lo subieron a mano. Piedra por piedra. Once veranos.",
    "Cecilia|¿Once? Yo me desespero si un video tarda una hora en subir.",
    "Móvil|Subiendo… 53 %.",
    "Cecilia|¿Ve? Un uno por ciento. Y yo desesperada.",
    {
      "type": "pause",
      "seconds": 2
    },
    "Cecilia|¿Y si no alcanza? Hay gente que sube todos los días y nunca llega a ningún refugio. Querer mucho algo no paga las cuentas.",
    "Revisora|No. No las paga.",
    "Cecilia|Se supone que ahora usted me dice algo bonito.",
    "Revisora|Yo a su edad lo pensaba todo tres veces.",
    "Cecilia|¿Y qué hacía?",
    "Revisora|Lo pensaba una cuarta. (mira la vía que se aleja) Y una vez me bajé de un tren antes de tiempo. No se lo recomiendo.",
    "Cecilia|Anotado: no bajarse antes. Y no pensarlo la cuarta vez.",
    "Revisora|Con tres ya era demasiado.",
    "Móvil|Subiendo… 61 %."
  ],
  "llorar": [
    "Valle|Una luz del valle parpadea y se apaga.",
    {
      "type": "cue",
      "cue": "shout",
      "caption": "Desde dentro del coche, alguien grita algo en alemán, fuerte y de golpe."
    },
    {
      "type": "cue",
      "cue": "drop",
      "caption": "Cecilia se encoge sin querer y se le cae el móvil al suelo del balcón."
    },
    "Revisora|(sin alzar la voz, más bajito que antes) Es el señor de la corona. Grita dormido.",
    "Cecilia|Ah. (respira) No me gustan los gritos. Aunque no sean para mí.",
    "Revisora|A mí tampoco. Por eso me gustan los trenes de noche.",
    "Revisora|Es la tercera vez que lo grita esta noche: «¡Ya voy, cinco minutos más!».",
    "Cecilia|(sonríe, sin querer) Hasta dormido dice «ya voy».",
    {
      "type": "cue",
      "cue": "pickup",
      "caption": "Cecilia recoge el móvil."
    },
    "Móvil|Error de subida. Se perdió la conexión. ¿Reintentar?",
    "Cecilia|No. No, no, no. Iba por el sesenta.",
    "Balcón|Se le llenan los ojos de lágrimas. Se ríe a la vez, enfadada consigo misma.",
    "Cecilia|No es por el video. Bueno, un poco sí es por el video.",
    {
      "type": "cue",
      "cue": "cloth",
      "caption": "La revisora le da un pañuelo de tela enorme, de los de antes. No le dice que no llore."
    },
    "Cecilia|Lloro con todo. Con jefes finales, en directo… El chat ya lo sabe: si me callo de golpe, me dan un minuto.",
    "Revisora|¿Y después?",
    "Cecilia|Después lo vuelvo a intentar. A veces lloro otra vez. Y al final lo termino.",
    {
      "type": "cue",
      "cue": "relight",
      "caption": "Abajo, la luz del valle se vuelve a encender."
    },
    "Cecilia|(se suena con mucha dignidad) Llorar no es abandonar la partida. Es la pantalla de carga.",
    "Revisora|Esa es buena.",
    "Cecilia|Me la acabo de inventar. Mañana la digo en directo como si la tuviera pensada.",
    {
      "type": "retry"
    }
  ],
  "abuela": [
    {
      "type": "answer"
    },
    "Cecilia|¡Abuelita!",
    "Abuelita|¡Hijita! ¿Dónde estás, que se ve todo negro?",
    "Cecilia|En un tren, abuelita. En las montañas. Afuera, en un balcón.",
    "Abuelita|¿Afuera? ¡Con el frío que debe hacer! Métete. ¿Ya comiste?",
    "Cecilia|No puedo meterme. Nos hemos quedado encerradas.",
    "Abuelita|¿Encerradas? ¿Con quién?",
    {
      "type": "cue",
      "cue": "greet",
      "caption": "Cecilia gira el móvil. La revisora, pillada, saluda a la cámara con la mano y con el farol."
    },
    "Abuelita|Ay, buenas noches, señora. Cuídemela, por favor.",
    "Revisora|(un segundo más de lo normal; luego se da la vuelta hacia el valle, con la voz un poco rara) Buenas noches, señora. Se la cuido.",
    "Abuelita|Tu papá está otra vez en tu computadora. Dice que te la está cuidando.",
    {
      "type": "reply",
      "key": "dad",
      "options": [
        "Cecilia|Ya sé. Le di la contraseña. Error mío.",
        "Cecilia|¿Ya la adivinó? No me digas.",
        "Cecilia|¿Sin contraseña? Entonces está mirando el fondo de pantalla."
      ]
    },
    {
      "type": "cue",
      "cue": "freeze",
      "caption": "Se corta la señal. La imagen se congela. La voz llega a trozos."
    },
    "Abuelita|…¿me escuchas? …hijita… ¿y esa canción que cantabas de chiquita en el patio? La del trompo. Siempre la dejabas a la mitad y yo te decía: «¿Y luego, hijita?».",
    "Cecilia|¿Te acuerdas de eso?",
    "Abuelita|¿Cómo no me voy a acordar? A ver si un día me la cantas entera.",
    "Cecilia|Te la canto. Te lo prometo. Entera.",
    "Abuelita|…cuídate. Abrígate. Te quiero mucho, mi amor. Llámame cuando llegues.",
    "Cecilia|Yo también te quiero, abuelita. Te llamo.",
    {
      "type": "cue",
      "cue": "hangup",
      "caption": "Se corta la llamada. Cecilia se queda con el móvil contra el pecho. Un rato. La revisora tampoco dice nada."
    },
    "Revisora|¿Siempre contesta?",
    "Cecilia|Siempre. Aunque esté en directo. El chat ya la saluda: «¡Hola, abuelita!». Ella no los ve, pero yo le paso los saludos.",
    "Cecilia · Piensa|Hay voces que no se dejan para después."
  ],
  "nubes": [
    {
      "type": "cue",
      "cue": "fog",
      "caption": "El tren entra en una curva muy larga y empieza a subir. Desde el fondo del valle sube también la niebla, y va tapando las luces una a una."
    },
    "Cecilia|Pronto no se va a ver ni una luz. Si mi abuelita vuelve a llamar, ni me encuentra.",
    "Revisora|Por poco tiempo. La vía da una vuelta entera a la montaña para ganar altura. Arriba hay un viaducto, y la niebla no llega tan alto.",
    "Cecilia|¿Y qué se ve desde el viaducto?",
    "Revisora|Las nubes, desde arriba. Y la cuarta parada, otra vez, al otro lado de la curva.",
    {
      "type": "reply",
      "key": "termo",
      "options": [
        "Cecilia|En Zúrich le prometí a una señora que miraría el valle entero. Y llevo media noche mirando una barra.",
        "Cecilia|Y yo llevo media noche mirando una barra."
      ]
    },
    {
      "type": "look"
    },
    {
      "type": "sky",
      "shot": "film",
      "seconds": 34
    },
    "Cecilia|Mi abuelita me preguntó dónde estaba y solo vio negro. Nos faltaron cinco minutos.",
    "Revisora|La luna va hacia allá. Llegará en unas horas.",
    "Cecilia|Entonces esta misma noche se la enseño.",
    "Revisora|(señala hacia atrás con el farol) Mire. Por esa ladera hemos subido.",
    "Valle|Abajo, la vía sale de un túnel y pasa por la cuarta parada. En el andén quedan dos personas, abrazadas junto a una linterna.",
    {
      "type": "reply",
      "key": "termo",
      "options": [
        "Cecilia|La señora del termo. Su hermana sí estaba.",
        "Cecilia|Siguen abrazadas. Con este frío."
      ]
    },
    "Revisora|En esa parada hay farolas desde hace años. La linterna la trae igual.",
    "Cecilia|¿Cuántas veces ha visto esto?",
    "Revisora|Pasar por aquí, todas las Nochebuenas. Mirarlo, esta.",
    {
      "type": "pause",
      "seconds": 2
    },
    "Revisora|Tantos años en este tren, y siempre iba mirando el reloj.",
    {
      "type": "pause",
      "seconds": 3
    },
    "Cecilia|Pues hoy no hay prisa. Seguimos encerradas.",
    {
      "type": "sky",
      "shot": "out",
      "seconds": 3.6
    },
    {
      "type": "cue",
      "cue": "clear",
      "caption": "El viaducto queda atrás. El tren cruza otra vez la niebla y, poco a poco, vuelven las luces del valle."
    }
  ],
  "salida": [
    {
      "type": "cue",
      "cue": "star",
      "caption": "Las nubes se abren sobre la cresta. Aparece una sola estrella, muy blanca, por encima de todo."
    },
    "Móvil|Subiendo… 97 %.",
    "Revisora|Bueno. ¿Y cómo sale el año?",
    "Cecilia|¿El balance? (cuenta con los dedos, rapidísimo) Menos público del que quería. Más gente de verdad. Un arroz decente. Una puerta que se abrió una rendija. Una abuela que siempre llama. Un papá que me roba la computadora.",
    "Cecilia|… Y una canción a medias.",
    "Móvil|«Video de hoy» · Subido ✓",
    "Cecilia|Pero en este canal siempre terminamos los juegos.",
    {
      "type": "cue",
      "cue": "knock",
      "caption": "Toc, toc en el cristal. Vale tiene la cara aplastada contra el vidrio, con la nariz de cerdito."
    },
    "Vale|(a través del cristal) ¿Qué hacen ahí fuera?",
    "Cecilia|¡Estamos encerradas!",
    {
      "type": "cue",
      "cue": "open",
      "caption": "Vale levanta un pestillo pequeñito por dentro, con un dedo. La puerta se abre sola."
    },
    "Vale|Lo puso mi mamá. Para que no saliera yo.",
    {
      "type": "pause",
      "seconds": 2
    },
    "Revisora|Y yo que me sabía este tren de memoria.",
    "Cecilia|Y yo yendo al gimnasio.",
    "Vale|¡Mi mamá dice que entres, que te estás congelando!",
    "Cecilia|Ya voy.",
    {
      "type": "reply",
      "key": "caption",
      "options": [
        "Cecilia · Piensa|Esta vez lo digo sin pedir perdón: ya voy.",
        "Cecilia · Piensa|«Ya voy.» Lo mismo que le escribí a Mateo."
      ]
    },
    "Móvil|«Video de hoy» · 1 visualización.",
    {
      "type": "reply",
      "key": "dad",
      "options": [
        "Papá · Mensaje|Ya lo vi. Desde tu computadora. Buen video, hija.",
        "Papá · Mensaje|Ya lo vi. Buen video, hija. Sigo con la contraseña.",
        "Papá · Mensaje|Ya lo vi desde el celular. Buen video, hija. Ahora la contraseña."
      ]
    },
    "Revisora|(bajito, al cerrar la puerta) ¿Le sirvió el aire?",
    "Cecilia|Salgo en positivo. Por poco, pero en positivo.",
    "Revisora|Por poco también cuenta."
  ]
}
export const thoughts={
  "papa": "Lo que amo lo aprendí mirando a alguien que lo amaba primero.",
  "comunidad": "Las luces no se cuentan. Cada una es alguien.",
  "pasitos": "Pasitos pequeños. Pero todos los días.",
  "montana": "No sé qué hay arriba. Pero no me bajo antes.",
  "llorar": "Llorar no es abandonar la partida. Es la pantalla de carga.",
  "abuela": "Hay voces que no se dejan para después."
}
export const log="Me quedé encerrada en el balcón del coche 03 con la revisora, intentando subir el video de hoy. Subió. Llamó mi abuelita y le prometí cantarle la canción entera. Mi papá fue el primero en verlo. En este canal siempre terminamos los juegos."
