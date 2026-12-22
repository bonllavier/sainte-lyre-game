# El tren de Sainte-Lyre · Guion jugable

[Guion de diseño](GUION_V3.md) · [Dirección y continuidad](HISTORIA_Y_ASSETS.md) · [Abrir panel local](http://127.0.0.1:8261/?debug=1)

40 accesos · 663 turnos principales · 164 turnos del balcón · 24 turnos condicionales del guion principal

**Contiene la revelación y las soluciones.** Para leer la historia sigue los números en negrita. Cada grupo de variantes se lee por separado. La lista sigue el orden del selector de pruebas. Durante la exploración puedes elegir otro orden si se cumplen los requisitos.

**Para reproducir un turno**, selecciona capítulo, escena y número en F8. Los números incluyen órdenes automáticas. El índice interno es el número menos uno. El balcón tiene su propia numeración dentro de cada luz. El prólogo está en La carta. La dedicatoria es una pantalla sin turnos.

El texto conserva las acotaciones y el orden bilingüe de la fuente. En pantalla se separa la traducción. Las notas de plano indican el interlocutor que pide conversation.js al mostrar una línea fija. Una inserción o una ilustración puede ocupar el encuadre. Las órdenes de música describen la base de entrada y los cambios del guion. Los efectos y las excepciones se detallan en la guía de continuidad.

Documento generado con `node tools/guion.mjs`. Para corregir el texto edita las fuentes. Las descripciones de acciones se mantienen en el generador.

## Índice de escenas

| Capítulo | Escena | Acceso | Turnos |
|---|---|---|---:|
| Prólogo | [Andén de Zúrich](#esc-intro) | Subir al tren | 12 |
| La carta | [Carta de Mateo](#esc-sobre) | Tramo 1 | 6 |
| La carta | [Revisora](#esc-revisora) | Tramo 1 | 19 |
| La carta | [Papá](#esc-papa) | Interrupción al terminar dos lugares del primer coche, sean cuales sean | 11 |
| La carta | [Señora del abrigo](#esc-viajera) | Tramo 2 | 15 |
| La carta | [Cámara](#esc-camara) | Tramo 2 | 7 |
| La carta | [Mi móvil](#esc-asiento) | Tramo 3 | 10 |
| La carta | [Ventanilla](#esc-cristal) | Tramo 3 | 7 |
| El comedor | [Chocolate caliente](#esc-tazas) | Tramo 1 | 8 |
| El comedor | [Foto vieja](#esc-postal) | Tramo 1 | 11 |
| El comedor | [Niña del trompo](#esc-nina) | Tramo 2 | 20 |
| El comedor | [Enseñar la canción](#esc-trompo) | Tramo 2 | 7 |
| El comedor | [Revisora](#esc-ventano) | Tramo 3 | 11 |
| El comedor | [El último trozo](#esc-paneton) | Opcional al volver al tramo 1 tras ventano | 12 |
| El comedor | [Dibujo de Vale](#esc-dibujo) | Tramo 3 | 8 |
| El túnel | [Apagón en el túnel](#esc-apagon) | Entrada automática | 44 |
| El túnel | [Reflejo](#esc-espejo) | Tramo 1 | 7 |
| El túnel | [La escritora](#esc-mary) | Tramo 1 | 16 |
| El túnel | [Página de Mary](#esc-pagina) | Tramo 2 | 11 |
| El túnel | [Cuarta parada](#esc-butaca) | Tramo 2 | 16 |
| El túnel | [Las luces del valle](#esc-balcon) | Automático después de la cuarta parada | Por luz |
| El túnel | [Revisora](#esc-rojo) | Tramo 3 | 10 |
| El túnel | [Mensajes](#esc-mensajes) | Tramo 3 | 12 |
| La aurora | [Aviso](#esc-aviso) | Tramo 1 | 4 |
| La aurora | [Cuentos del salón](#esc-cuentos) | Tramo 1 | 9 |
| La aurora | [Piano](#esc-piano) | Tramo 1 | 11 |
| La aurora | [Ventana con escarcha](#esc-ventana) | Tramo 2 | 4 |
| La aurora | [Llamada de Mateo](#esc-llamada) | Tramo 2 | 8 |
| La aurora | [Bajar al mirador](#esc-mirador) | Tramo 3 | 36 |
| La aurora | [Volver al tren](#esc-tren) | Tramo 3 | 16 |
| El último tramo | [Les Sapins](#esc-despedidas) | Secuencia automática | 15 |
| El último tramo | [La leyenda](#esc-leyenda) | Secuencia automática | 17 |
| El último tramo | [Atar cabos](#esc-cabos) | Secuencia automática | 6 |
| El último tramo | [El reflejo](#esc-reflejo) | Secuencia automática | 17 |
| Sainte-Lyre | [Última parada](#esc-llegada) | Entrada automática | 9 |
| Sainte-Lyre | [Mateo](#esc-amigo) | Secuencia automática | 26 |
| Sainte-Lyre | [El banco](#esc-banco) | Secuencia automática | 67 |
| Sainte-Lyre | [Camino al taller](#esc-calle) | Secuencia automática | 1 |
| Sainte-Lyre | [La caja de música](#esc-caja) | Secuencia automática | 137 |
| Sainte-Lyre | [Dedicatoria](#esc-end) | Después de los créditos | Pantalla |

<a id="esc-intro"></a>

## 20:36 · Andén de Zúrich · `intro`

Prólogo · Base musical `sin pista de fondo`

**01** `fx` · Orden interna, sin texto. `view=station` · `shot=1` · `wind=true` · `speed=0` · `track=null`

**02** `title` · Zúrich · 24 de diciembre · 20:36. Rótulo durante 8 s.

**03** `fx` · Orden interna, sin texto. `view=station` · `shot=3` · `wind=true` · `speed=0` · `track=anden`

**04** `platform` · Andén jugable en tercera persona, desde el final de la grúa hasta la puerta del coche 01. WASD o flechas, Mayús para correr, arrastrar para mirar y E para hablar. En pantalla táctil, el lado izquierdo es un joystick. Cecilia no puede salir del andén: la línea amarilla, el fondo del vestíbulo y la locomotora tienen su propio pensamiento. El guion avanza por distancia o por tiempo, y espera mientras dura una conversación.

**1 · Al empezar** — **Cecilia · Piensa** — ¿Qué hago aquí?

**2 · Por el camino** (al alejarse del vestíbulo o a los 7 s)

- **Cecilia · Piensa** — Quince años sin ver a Mateo. Me escribe una carta, en papel y con sello, y yo cruzo media Europa en Nochebuena.
- **Cecilia · Piensa** — ¿Quién hace eso? ¿Quién deja su casa, su gente y su silla de directos para ir a un pueblo de cuarenta y un habitantes?
- **Cecilia · Piensa** — Mi móvil tiene dos relojes: «Zúrich 20:36 · Lima 14:36». Allá todavía están almorzando. Yo, en un andén.
- **Cecilia · Piensa** — Hasta avisé en el canal: «Esta Nochebuena no hay directo». Los Thendones me llenaron el chat de corazones. Como si no pasara nada.
- **Cecilia · Piensa** — Pensé que me haría bien. Salir. Mirar algo que no tenga botón de pausa.
- **Cecilia · Piensa** — ¿Y si no me hace bien? ¿Y si llego, lo veo y no sé qué decirle?

**3 · Mensajes** — El móvil vibra pasados los 38 m o a los 16 s y repite cada 14 s. «📱 Leer el mensaje de Mateo». Cecilia camina con el móvil a media velocidad.

- **Mateo · Mensaje** — ¿Ya subiste? Yo ya estoy en la estación de Sainte-Lyre. Llegué tres horas antes. No me juzgues.
- **Cecilia** — Quince años sin vernos y me citas en un pueblo de 41 habitantes en plena Nochebuena. Muy tú.
- **Cecilia** — ¿Me vas a decir qué es eso que no me puedes mandar por foto?
- **Mateo · Mensaje** — Si te lo mando por foto, lo miras dos segundos y me pones «qué lindo». Esto hay que verlo y oírlo en persona.

**4 · Nota de voz** — Automática pasados los 88 m o a los 20 s. Usa el evento `voicenote` con el encuadre del plano 5 y después: **Cecilia** — Doce intentos. Y en todos me paro en el mismo sitio.

**5 · Aviso** — Pasados los 148 m o a los 32 s. Campanilla y tablero.

- **Megafonía** — Nocturno 026 con destino Sainte-Lyre. Cierre de puertas en dos minutos.
- **Cecilia · Piensa** — Coche 01. El primero, claro. Cruzo media Europa y me toca la otra punta del tren.

**6 · La duda** — La primera vez que vuelve hacia el vestíbulo, o al llegar a la puerta si nunca lo hizo.

- **Cecilia · Piensa** — Si me doy la vuelta ahora, nadie se entera.
- **Cecilia · Piensa** — Le digo a Mateo que hubo un problema con los trenes. Él no preguntaría.

**Límites** — Vestíbulo después de la duda: **Cecilia · Piensa** — No. Ya estoy aquí. / **Cecilia · Piensa** — Llegó tres horas antes. Lo mínimo es que yo llegue. / **Cecilia · Piensa** — El vestíbulo sigue ahí. El tren, no por mucho tiempo.

Línea amarilla: **Cecilia · Piensa** — La línea amarilla. Como en el metro, pero con nieve. / **Cecilia · Piensa** — Detrás de la línea. Lo que me faltaba: perder el tren por caerme a la vía.

Locomotora: **Cecilia · Piensa** — Más allá solo queda la locomotora. Y no creo que me deje conducir.

**Puerta** — A menos de 1,7 m de la puerta del coche 01: «Subir al coche 01». Cecilia camina sola hasta el estribo, se gira hacia la puerta, sube el primer peldaño y alza la mano hacia la puerta. A los 2,25 s de la subida termina el control y sigue el plano 8, la mano de la revisora.

**Pasajeros opcionales**. La segunda visita repite solo la última línea.

_Señor del paquete · Hablar_

- **Señor del paquete** — ¿También espera el de Berna? Viene con doce minutos de retraso. En Suiza eso es casi un escándalo.
- _Elegir_
  - «No, yo me voy. En el nocturno.» → **Señor del paquete** — Ah, entonces usted es de las que se van. Yo soy de los que esperan. Llevo una hora aquí, con este paquete.
  - «¿Espera a alguien?» → **Señor del paquete** — A mi hija. Seis Navidades sin venir. Llevo una hora aquí, con este paquete.
- **Cecilia** — ¿Una hora?
- **Señor del paquete** — Ya lo sé. Mi mujer dice que exagero. Pero si llego tarde, ella baja del tren, no me ve y piensa que no vine. Y eso no se arregla con un regalo.
- **Cecilia · Piensa** — Hay gente que llega una hora antes. Y gente que duda hasta el último minuto.
- **Señor del paquete** — Buen viaje. Y si alguien la espera allá, no le haga esperar mucho.
- Otra vez → **Señor del paquete** — Doce minutos. Ahora once.

_Chica del gorro · Hablar_

- **Cecilia** — Perdona, ¿este es el nocturno a Sainte-Lyre?
- **Chica del gorro** — Sí, el de la vía 7. Espera… esa voz. ¿Tú eres la de los directos? ¿La de la silla?
- _Elegir_
  - «Sí, soy yo.» → **Chica del gorro** — ¡Lo sabía! Mi hermano y yo te vemos desde Winterthur. En casa hablamos español: mi mamá es de Guayaquil. Bueno, él te ve. Yo te escucho mientras hago los deberes. · **Cecilia** — Eso cuenta. Eso cuenta mucho.
  - «Depende de quién lo pregunte.» → **Chica del gorro** — Lo pregunta alguien que te vio llorar con un jefe final y no se rio. Bueno, un poquito. · **Cecilia · Piensa** — Mi chat, en persona. En un andén de Zúrich. · **Cecilia** — Está bien, soy yo. Pero no se lo digas a nadie.
- **Cecilia · Piensa** — A veces somos cuatro en el directo. Y una de las cuatro está aquí.
- **Chica del gorro** — Hoy no hay directo, ¿no? Lo vi en el canal. Te llenamos el chat de corazones.
- **Cecilia** — Hoy no. Hoy me toca mirar algo que no tenga botón de pausa.
- **Chica del gorro** — Qué bonito eso. Cuando vuelvas, lo pongo en el chat. Feliz Navidad.
- Otra vez → **Chica del gorro** — ¡Mi hermano no se lo va a creer!

_Señora del termo · Hablar_

- **Señora del termo** — ¿Un poco de té? Es de manzanilla, con un chorrito de algo que no le voy a decir.
- _Elegir_
  - «Un poquito, gracias.» → **Cecilia** — …Eso no es solo manzanilla. · **Señora del termo** — No. Pero es Nochebuena.
  - «No, gracias. Estoy bien.» → **Señora del termo** — Nadie está bien a estas horas en un andén. Pero lo respeto.
- **Señora del termo** — Voy a ver a mi hermana, como cada Nochebuena desde hace cuarenta años. Me espera en su andén con una linterna, aunque ya haya farolas.
- **Señora del termo** — Una vez perdí el tren y llegué a la mañana siguiente. Seguía allí, con la linterna. Desde entonces llego a Zúrich con una hora de sobra.
- **Cecilia** — ¿Va hasta Sainte-Lyre?
- **Señora del termo** — No, me bajo antes. Pero desde la ventanilla se ve el valle entero, con las luces de los pueblos. Mírelo, ¿eh? Prométamelo.
- **Cecilia** — Se lo prometo.
- Otra vez → **Señora del termo** — El valle. No se le olvide.

_Jefe de andén · Hablar_

- **Jefe de andén** — Nocturno a Sainte-Lyre, vía 7. Sale a las 20:40. Ni un minuto antes, ni uno después.
- **Cecilia** — ¿Y si alguien llega a las 20:41?
- **Jefe de andén** — Entonces lo ve irse. Treinta años en este andén: los trenes salen a su hora. Las personas, no tanto.
- _Elegir_
  - «¿Dónde queda el coche 01?» → **Jefe de andén** — Al fondo del todo, junto a la locomotora. El coche 01 siempre está al fondo del todo. Es una ley de la física ferroviaria.
  - «¿No se cansa del frío?» → **Jefe de andén** — ¿Del frío? No. De la gente que corre, sí. El tren no sale antes porque usted corra. Ni después.
- **Jefe de andén** — Camine tranquila, señorita. Aún tiene tiempo. Pero no tanto como cree.
- Otra vez → **Jefe de andén** — Vía 7. Al fondo.

_Niño del abrigo amarillo · Hablar_

- **Niño del abrigo amarillo** — ¿Tú también te vas en el tren grande?
- **Cecilia** — Sí. Hasta Sainte-Lyre.
- **Niño del abrigo amarillo** — Mi papá también se va. Vuelve pasado mañana. Le hice un dibujo del tren, pero le puse demasiadas ventanas.
- _Elegir_
  - «Los trenes nunca tienen demasiadas ventanas.» → **Niño del abrigo amarillo** — ¡Eso le dije a mamá!
  - «A lo mejor es un tren muy largo.» → **Niño del abrigo amarillo** — ¡Sí! Llega hasta la luna.
- **Mamá del niño** — Perdone. Con los trenes se emociona mucho.
- **Cecilia** — No se preocupe. Yo también.
- Otra vez → **Niño del abrigo amarillo** — ¡Adiós, señora del tren!

_Pareja que se despide · Mirar_

- **Cecilia · Piensa** — Unos se van y otros se quedan. Yo todavía no sé cuál de las dos soy.
- Otra vez → **Cecilia · Piensa** — Mejor los dejo tranquilos.

**05** `fx` · Orden interna, sin texto. `view=station` · `shot=8` · `wind=true` · `speed=0` · `track=anden`

**06** **Voz desde la puerta** — Cuidado, que el estribo resbala.

**07** **Voz desde la puerta** — ¿Ve? Lo difícil era el primer escalón.

**08** `fx` · Orden interna, sin texto. `view=station` · `shot=9` · `wind=false` · `speed=0` · `track=anden`

**09** `depart` · En el pasillo, Cecilia mira al padre junto a la ventanilla y sigue su mirada hasta el andén. Se apaga el viento, se oye el escape de aire y el tren toma velocidad. Un niño de gorro rojo corre saludando, tropieza y cae de rodillas. El padre baja la mano y Cecilia se inclina hacia el cristal. La madre se agacha a ayudarlo. El niño se levanta y los dos vuelven a saludarse. A los 8,3 s empieza el fundido de 1,1 s hacia el coche 01.

**10** `fx` · Orden interna, sin texto. `view=coach` · `wind=false` · `speed=1` · `shot=0`

**11** **Coche 01** — Zúrich se queda atrás, llena de luces. Cecilia se sienta en el 11, junto a la ventanilla.

**12** **Coche 01** — En el asiento de al lado, el 12, hay una tarjeta: «Reservado · Zúrich → Sainte-Lyre». Las puertas se cerraron hace rato y no ha venido nadie.

<a id="esc-sobre"></a>

## 20:40 · Carta de Mateo · `sobre`

Tramo 1 · La carta · Base musical `anden`

**01** **Cecilia** — Una carta de papel, con sello y todo. Mateo es la única persona que conozco que todavía escribe cartas.

**02** `paper` · Taller de Sainte-Lyre

> Ceci:
> Cuando llegues, te espera una caja de música en el taller. Se traba siempre en el mismo sitio.
> Ayer la desarmé dos veces y el mecanismo está perfecto. Creo que te está esperando a ti.
> No te la puedo mandar en video. Hay cosas que se tienen que ver y oír en persona.
> Te mando la cámara de mi papá. La clave del candado está escondida en esta carta.
> Ah, y no prepares nada. Esta vez invito yo.
> Mateo  ·  Sainte-Lyre
> 
> PD: Sí, sigo desafinando hasta cuando silbo. No me pidas los coros.

**03** **Cecilia** — ¿Una caja de música que me está esperando? Me hiciste cruzar media Europa por un misterio, Mateo.

**04** **Cecilia** — Y eso de «no prepares nada»… Lo escribió porque me conoce.

**05** **Cecilia** — «Sigo desafinando hasta cuando silbo.» Quince años en Suiza y no aprendió ni a cantar a la tirolesa.

**06** **Cecilia · Piensa** — De chico decía que él era la orquesta. Una orquesta de un trompo y una flauta que sonaba a tetera.

**Cuaderno** — Mateo dice que en su taller hay una caja de música que se traba siempre en el mismo sitio. Y que no prepare nada.

<a id="esc-revisora"></a>

## 20:40 · Revisora · `revisora`

Tramo 1 · La carta · Base musical `anden`

**01** **Revisora** — Buenas noches. Billete, por favor. · _Plano de Revisora._

**02** **Cecilia** — ¿Usted me ayudó a subir? Gracias por lo del estribo. · _Plano de Revisora._

**03** **Revisora** — Es mi trabajo. Que nadie se quede en el andén. · _Plano de Revisora._

**04** **Coche 01** — Es una mujer mayor, con el pelo gris recogido bajo la gorra y un farol de luz ámbar colgado del brazo. · _Plano de Revisora._

**05** **Revisora** — ¿Va hasta el final? · _Plano de Revisora._

**06** **Cecilia** — Hasta Sainte-Lyre. · _Plano de Revisora._

**07** **Revisora** — Muy bien. Mucha gente se baja antes, justo cuando el viaje se pone bonito. · _Plano de Revisora._

**08** **Coche 01** — La revisora pica el billete tres veces. Con un lápiz dibuja una tajada de sandía alrededor de los agujeritos. Al devolverle el billete, se le sube la manga. En la muñeca lleva tatuada la misma sandía, ya descolorida. · _Plano de Revisora._

**09** **Cecilia** — Tres pepitas… De niña marcaba así mis cuadernos. Las hacía con la punta del lápiz. · _Plano de Revisora._

**10** **Revisora** — ¿Ah, sí? Qué cosas. · _Plano de Revisora._

**11** **Cecilia** — ¿Sabe quién viene en el 12? Está reservado y no ha subido nadie. · _Plano de Revisora._

**12** **Revisora** — Ya vendrá. Llega tarde, pero llega. Guárdele el sitio, ¿quiere? Seguro que llega cansada. · _Plano de Revisora._

**13** **Coche 01** — Se aleja por el pasillo con el farol ámbar. · _Plano de Revisora._

**14** **Coche 01** — Al pasar, la revisora le sube la manta a un señor mayor que duerme con una corona de papel dorado. Él ni se mueve. · _Plano de Revisora._

**15** **Revisora** — Herr Baumann. Va hasta el final de la línea, a Sainte-Lyre. Se durmió antes de que saliera el tren. · _Plano de Revisora._

**16** **Cecilia** — ¿Y la corona? · _Plano de Revisora._

**17** **Revisora** — Se la hizo su nieta. Me lo contó al subir, antes de dormirse: le prometió no quitársela hasta llegar a casa. · _Plano de Revisora._

**18** **Señor de la corona** — (dormido, en alemán) … Ni un milímetro.  [… Keinen Millimeter.] · _Plano de Herr Baumann._

**19** **Cecilia** — (bajito) Está dormido y aun así cumple.

**Cuaderno** — Farol ámbar. La revisora dibujó una sandía en mi billete. Tres agujeritos por pepitas, como en mis cuadernos. Lleva la misma sandía tatuada en la muñeca. Me pidió que guarde el 12 para alguien que llegará cansada.

<a id="esc-papa"></a>

## 20:40 · Papá · `papa`

Interrupción al terminar dos lugares del primer coche, sean cuales sean · La carta · Base musical `anden`

**01** `interrupt` · Dos tonos de notificación, 790 y 932 Hz. Continúa sin pedir clic.

**02** **Móvil** — Vibra el móvil. En la pantalla: «Papá».

**03** **Papá · Mensaje** — Hija, ¿ya estás en el tren? Abrígate.

**04** **Papá · Mensaje** — Otra cosa. Tu computadora me pide una contraseña para actualizar un juego. Es solo para cuidártela.

**05** **Cecilia** — ¿Para cuidármela o para jugar?

**06** **Papá · Mensaje** — Para cuidártela. Y de paso ver si funciona bien.

**07** `choose` · ¿Qué le contestas? · `dad`

- Darle la contraseña
- Darle una pista y que la adivine
- «Ni hablar. Abrígate tú.»

**08** **Variantes**

- `dad` · Darle la contraseña → **Papá · Mensaje** — Gracias, hija. Te dejo la partida guardada.
- `dad` · Darle una pista y que la adivine → **Cecilia** — Es el nombre del primer juego en el que me ganaste.
- `dad` · «Ni hablar. Abrígate tú.» → **Papá · Mensaje** — Ya me abrigué. Ahora la contraseña.

**09** **Variantes**

- `dad` · Darle la contraseña → **Cecilia · Piensa** — Me va a cambiar todos los atajos del teclado.
- `dad` · Darle una pista y que la adivine → **Papá · Mensaje** — … Dame una hora.
- `dad` · «Ni hablar. Abrígate tú.» → **Cecilia · Piensa** — De alguien tenía que sacar lo terca.

**10** **Variantes**

- `dad` · Darle la contraseña / «Ni hablar. Abrígate tú.» → Se omite este turno.
- `dad` · Darle una pista y que la adivine → **Cecilia · Piensa** — Le va a tomar tres. Y la va a adivinar.

**11** **Cecilia · Piensa** — Quizá de ahí me viene todo esto de los videojuegos. De verlo jugar de noche, con el volumen bajito para no despertar a nadie.

**Cuaderno** — Mi papá quiere la contraseña de mi computadora, "para cuidármela". Quizá de él me viene todo esto.

<a id="esc-viajera"></a>

## 20:40 · Señora del abrigo · `viajera`

Tramo 2 · La carta · Base musical `anden`

**01** **Inés** — Perdona, ¿hablas español? Qué alivio. Se me mojó el billete con la nieve y ya no se lee dónde me bajo. · _Plano de Inés._

**02** **Cecilia** — En la cuarta parada. Lo vi en la pantalla del andén cuando usted subió delante de mí. · _Plano de Inés._

**03** **Inés** — ¿Y te acuerdas de eso? · _Plano de Inés._

**04** **Cecilia** — Me acuerdo de cosas inútiles. Horarios, matrículas, la clave del wifi de un hotel de hace tres años. · _Plano de Inés._

**05** **Inés** — Me llamo Inés. Y esa cosa inútil me acaba de salvar. · _Plano de Inés._

**06** **Cecilia** — No es para tanto. Es una pantalla. · _Plano de Inés._

**07** **Inés** — Sí es para tanto. Voy a conocer a mi nieto. Tiene cuatro meses. · _Plano de Inés._

**08** **Inés** — Le tejí un gorro. Tiene un punto mal, aquí. ¿Crees que se va a dar cuenta? · _Plano de Inés._

**09** **Cecilia** — Tiene cuatro meses, Inés. · _Plano de Inés._

**10** **Inés** — Ya. Pero yo sí me doy cuenta. ¿Y tú? ¿Sola en Nochebuena? · _Plano de Inés._

**11** **Cecilia** — Voy a ver a un amigo. Hace quince años que no lo veo. · _Plano de Inés._

**12** **Inés** — Ah. Por eso miras el móvil cada dos minutos. · _Plano de Inés._

**13** **Inés** — (mira a la revisora, que pasa por el pasillo) Qué farol tan antiguo. Ya ningún revisor lleva farol. · _Plano de Inés._

**14** **Cecilia** — A lo mejor es una tradición de Nochebuena. · _Plano de Inés._

**15** **Inés** — A lo mejor. O a lo mejor ella también es de otra época, como yo. · _Plano de Inés._

**Cuaderno** — Inés va a conocer a su nieto. Le recordé que se baja en la cuarta parada. Dice que mi «memoria inútil» la salvó.

<a id="esc-camara"></a>

## 20:40 · Cámara · `camara`

Tramo 2 · La carta · Requiere [sobre](#esc-sobre) · Base musical `anden`

**01** **Cecilia** — La cámara viene en una funda con un candado de cinco letras. Típico de Mateo.

**02** `paper` · La carta, otra vez

> Ceci:
> Cuando llegues, te espera una caja de música en el taller. Se traba siempre en el mismo sitio.
> Ayer la desarmé dos veces y el mecanismo está perfecto. Creo que te está esperando a ti.
> No te la puedo mandar en video. Hay cosas que se tienen que ver y oír en persona.
> Te mando la cámara de mi papá. La clave del candado está escondida en esta carta.
> Ah, y no prepares nada. Esta vez invito yo.
> Mateo  ·  Sainte-Lyre
> 
> PD: Sí, sigo desafinando hasta cuando silbo. No me pidas los coros.

**03** `quiz` · ¿Qué palabra abre el candado?

- CARTA
- CALLA
- CANTA ✓

Pista — Mateo esconde cosas en las cartas. Lee solo la primera letra de cada línea, desde «Cuando» hasta «Ah», sin contar la posdata.

**04** **Cecilia** — C, A, N, T, A. «Canta». Qué sutil, Mateo. Nada sutil.

**05** **Dentro de la funda** — Una cámara instantánea antigua, de las que sacan la foto en el momento. Papel para doce fotos. Y una nota de Mateo.

**06** **Nota de Mateo** — «Era de mi papá. De noche la luz tarda en llegar: aguanta quieta tres segundos sin soltar el botón. Mi papá decía que la cámara ve lo que uno todavía no ve».

**07** **Cecilia** — Consejos de fotógrafo. Su papá decía cosas así todo el tiempo.

**Cuaderno** — La cámara del papá de Mateo se abría con CANTA. Nota: «De noche la luz tarda en llegar. Aguanta quieta tres segundos: la cámara ve lo que uno todavía no ve».

<a id="esc-asiento"></a>

## 20:40 · Mi móvil · `asiento`

Tramo 3 · La carta · Base musical `anden`

**01** **Asiento 11** — Cecilia abre la papelera del móvil. Doce notas de voz. Todas se cortan en el mismo sitio, a los diez segundos. La última es de hace diez minutos, en el andén.

**02** **Cecilia** — Es una canción que empecé de niña. Quería traérsela terminada a Mateo, como regalo.

**03** `motif` · Suena `phone` · 10 s.

**04** **Cecilia** — Y siempre me paro ahí.

**05** **Móvil** — Llega un aviso: «Tormenta solar fuerte. Esta noche podrían verse auroras en los Alpes».

**06** **Cecilia** — ¿Auroras aquí? Seguro que exageran.

**07** **Móvil** — En el chat con Mateo, Cecilia empieza a escribir: «Perdón, al final no terminé la canción…».

**08** `choose` · ¿Lo envías? · `caption`

- Enviarlo así
- Borrarlo y escribir «Ya voy»

**09** **Variantes**

- `caption` · Enviarlo así → **Mateo · Mensaje** — ¿Perdón por qué? Te dije que no trajeras nada. Ven y ya.
- `caption` · Borrarlo y escribir «Ya voy» → **Mateo · Mensaje** — ¡Eso! Te espero con panetón.

**10** **Mateo · Mensaje** — Ah, y hay otra cosa que te tengo que contar. Pero esa en el andén, mirándote a la cara.

**Cuaderno** — Doce notas de voz borradas, todas cortadas en el mismo sitio. Llegó un aviso: esta noche podría haber auroras. Mateo tiene algo más que contarme en el andén.

<a id="esc-cristal"></a>

## 20:40 · Ventanilla · `cristal`

Tramo 3 · La carta · Requiere [camara](#esc-camara), [revisora](#esc-revisora), [asiento](#esc-asiento), [viajera](#esc-viajera) · Objetivo del capítulo · Base musical `anden`

**01** **Coche 01** — Afuera pasan pinos cargados de nieve. Con la luz del vagón, en el cristal también se ve el reflejo de Cecilia.

**02** **Cecilia** — A ver si la cámara funciona. Una de prueba.

**03** `photo` · Visor — Los pinos, la nieve y, muy tenue, tu reflejo.

Revelado — Los pinos nevados. Y tu reflejo en el cristal: estabas sonriendo.

**04** **Cecilia** — Estaba sonriendo. No me había dado cuenta.

**05** **Revisora** — Pase al comedor, que hay chocolatada. Se huele desde aquí. · _Plano de Revisora._

**06** **Cecilia** — ¿Chocolatada? ¿En un tren suizo? · _Plano de Revisora._

**07** **Revisora** — Usted vaya. · _Plano de Revisora._

**Cuaderno** — Primera foto: los pinos nevados y mi reflejo. Estaba sonriendo y no me había dado cuenta.

<a id="esc-tazas"></a>

## 21:30 · Chocolate caliente · `tazas`

Tramo 1 · El comedor · Base musical `gira`

**01** **Comedor** — En una mesa, la mamá de la niña de la flor amarilla saca de su bolso un termo enorme y un panetón. Huele a chocolate con canela. · _Plano de Mamá de Vale._

**02** **Mamá de Vale** — ¿Gusta una tacita? Es chocolate peruano. Sin chocolatada no es Navidad. · _Plano de Mamá de Vale._

**03** **Cecilia** — ¿Es usted peruana? Yo también. Claro que gusto. · _Plano de Mamá de Vale._

**04** **Comedor** — Cecilia aparta las frutitas verdes del panetón a un lado del plato, una por una, sin pensarlo. · _Plano de Mamá de Vale._

**05** **Inés** — ¿Chocolate caliente con bizcocho de frutas? ¿Esto se come junto? · _Plano de Inés._

**06** **Cecilia** — En el Perú, en Navidad, sí. Aunque haga un calor horrible. Allá diciembre es verano. · _Plano de Inés._

**07** **Inés** — Pues póngame un poco. ¿Vieron el aviso? En mayo de 2024 vi auroras desde mi balcón, en Berna. Rosadas. · _Plano de Inés._

**08** **Mamá de Vale** — ¿Auroras en Suiza? Entonces mi hija no se va a dormir nunca. · _Plano de Mamá de Vale._

**Cuaderno** — Chocolatada en el tren, con panetón. Aparté las frutitas verdes, como siempre. Inés vio auroras rosadas desde su balcón en mayo de 2024.

<a id="esc-postal"></a>

## 21:30 · Foto vieja · `postal`

Tramo 1 · El comedor · Base musical `gira`

**01** **Funda de la cámara** — En un bolsillo de la funda hay una foto vieja. Dos niños en un banco, con los ojos entrecerrados por el sol.

**02** **Cecilia** — Mateo y yo. Él con el zumbayllu que le hizo su abuelo. Yo con una sandía de tres pepitas dibujada en el dorso de la mano.

**03** **Al dorso** — Con la letra de Mateo: «Navidad. Último verano en el barrio». Esa misma tarde se fue a Suiza.

**04** **Cecilia** — Esa tarde le estaba cantando algo. No me acuerdo de qué.

**05** **Cecilia · Piensa** — Sí me acuerdo.

**06** **Cecilia · Piensa** — Yo cantaba y él hacía bailar el zumbayllu en el banco. Zumbaba por debajo de mi voz, siempre en la misma nota, como si me sostuviera.

**07** **Cecilia · Piensa** — Él no sabía cantar. Pero sin ese zumbido, la canción sonaba sola.

**08** **Comedor** — La revisora pasa junto a la mesa, mira la foto un segundo y sigue andando.

**09** **Revisora** — Qué sol hacía ese verano. · _Plano de Revisora._

**10** **Cecilia** — ¿Perdón? · _Plano de Revisora._

**11** **Revisora** — La foto. Se nota el sol. Siga, siga. · _Plano de Revisora._

**Cuaderno** — En la funda de la cámara había una foto: Mateo con su zumbayllu y yo con una sandía de tres pepitas dibujada en el dorso de la mano. La revisora dijo «qué sol hacía ese verano», como si se acordara.

<a id="esc-nina"></a>

## 21:30 · Niña del trompo · `nina`

Tramo 2 · El comedor · Base musical `gira`

**01** **Comedor** — «¡Vale, cuidado con las tazas!», le avisa su mamá. Una niña de unos siete años intenta hacer girar un trompo de madera en el pasillo. Se le cae de lado. Lleva una flor amarilla en el pelo. · _Plano de Vale._

**02** **Vale** — No me sale. Mi abuelo lo tira y baila un montón. · _Plano de Vale._

**03** **Cecilia** — ¿Eso es un zumbayllu? · _Plano de Vale._

**04** **Vale** — ¿Cómo sabes? Aquí nadie sabe cómo se llama. · _Plano de Vale._

**05** **Cecilia** — Un amigo mío tenía uno igual. Se lo hizo su abuelo. Lo hacía bailar mientras yo cantaba. · _Plano de Vale._

**06** **Vale** — ¿Y bailaba bien? · _Plano de Vale._

**07** **Cecilia** — El trompo, sí. Mi amigo, no. · _Plano de Vale._

**08** **Cecilia** — A ver, préstamelo. · _Plano de Vale._

**09** `spin` · Lanzar cerca de la franja verde. De 4 a 9 s según la distancia al centro.

**10** **Vale** — ¡Bailó! Pero mi abuelo dice que si le cantas, baila más rato. · _Plano de Vale._

**11** **Cecilia** — Eso es un cuento de abuelo. · _Plano de Vale._

**12** **Vale** — Pruébalo. · _Plano de Vale._

**13** `spin` · Cantar y lanzar. El trompo gira 10 s al ritmo del borrador.

**14** **Vale** — ¡¿Viste?! ¡Récord del tren! ¿Qué canción era esa? · _Plano de Vale._

**15** **Cecilia** — Una que inventé de niña. «Gira, gira, zumbayllu, lleva mi voz por el río, súbela al tren de la nieve, que yo no conozco el frío.» · _Plano de Vale._

**16** **Vale** — ¿Y luego? · _Plano de Vale._

**17** **Cecilia** — No tiene luego. Nunca la terminé. · _Plano de Vale._

**18** **Vale** — Todas las canciones tienen luego. · _Plano de Vale._

**19** `choose` · Vale te mira muy seria: «¿Tú eres cantante?» · `child`

- «No, solo canto en mi casa.»
- «Más o menos. Canto para gente por internet.»

**20** **Variantes**

- `child` · «No, solo canto en mi casa.» → **Vale** — Pues mi trompo bailó un montón. O sea que sí eres.
- `child` · «Más o menos. Canto para gente por internet.» → **Vale** — Entonces sí eres. Y mi trompo es tu público.

**Cuaderno** — Vale tiene un zumbayllu. Le canté mi canción y me preguntó: «¿Y luego?». Dice que todas las canciones tienen luego.

<a id="esc-trompo"></a>

## 21:30 · Enseñar la canción · `trompo`

Tramo 2 · El comedor · Requiere [nina](#esc-nina) · Base musical `gira`

**01** **Vale** — Se me mezclan las palabras. ¿Me prestas tu lápiz? · _Plano de Vale._

**02** **Cecilia** — Toma. Te la puedo escribir si quieres. · _Plano de Vale._

**03** **Vale** — Mejor la dibujo en esta servilleta. Tú adivina qué verso es. Si lo aciertas, es que lo dibujé bien. · _Plano de Vale._

**04** `napkin` · La servilleta de Vale · Gira, gira, zumbayllu,

**Dibujo 1** — Un barquito de papel con notas musicales baja entre dos orillas.

Vale — Mi barquito va al mar, pero todavía no llega. Lleva algo que se oye y no se ve.

- lleva mi carta por el río → ¿Y cómo se canta un sobre? En mi barco van notas musicales.
- lleva mi voz por el río ✓
- lleva mi voz por el mar → ¡Todavía no! Mira las dos orillas. El mar queda más allá.

**Dibujo 2** — Un tren cruza un puente entre montañas nevadas.

Vale — Para seguir viaje, la voz se sube a algo que silba. ¡Y tiene azúcar en el techo! Bueno… parece azúcar.

- súbela al tren de la noche → También viaja de noche, pero fíjate en lo blanco que se derrite en el techo.
- súbela al barco de la nieve → ¡Pobre barco! ¿Cómo va a andar sobre rieles?
- súbela al tren de la nieve ✓

**Dibujo 3** — Un sol, una playa y una bufanda de lana tachada.

Vale — La inventaste en Perú, en Navidad, cuando era verano. ¿Qué no conocías todavía? Tiene que rimar con «río».

- que yo no conozco el frío ✓
- que yo no conozco el mar → El mar sí lo conocías. ¡Si hasta te dibujé la playa! Y «mar» no rima con «río».
- que el tren no viaje vacío → «Vacío» rima, pero ¿para qué te pondrías la bufanda?

Vale — ¡Ya me la sé! Ahora tapa la servilleta. A ver si me sale sin mirar.

**05** **Comedor** — Cecilia tapa la servilleta con la mano. Vale canta la estrofa entera, a gritos. El trompo gira sobre la mesa y zumba como un abejorro. · _Plano de Vale._

**06** **Mamá de Vale** — Vale, más bajito, que la gente está cenando. · _Plano de Mamá de Vale._

**07** **Inés** — Déjela. Es lo mejor que ha pasado en este tren. · _Plano de Inés._

**Cuaderno** — Vale dibujó mi canción en una servilleta. La tapé con la mano y se la sabía entera. Ahora la canta más fuerte que yo.

<a id="esc-ventano"></a>

## 21:30 · Revisora · `ventano`

Tramo 3 · El comedor · Requiere [trompo](#esc-trompo), [tazas](#esc-tazas) · Base musical `gira`

**01** **Comedor** — La revisora se ha sentado un momento al final del comedor. Tiene delante un trozo de panetón y un café. · _Plano de Revisora._

**02** **Revisora** — Sujeten las tazas. En la próxima curva el chocolate se va de paseo. Y ese zumbayllu se va a ir debajo de un asiento. · _Plano de Revisora._

**03** **Cecilia** — ¿Cómo sabe que viene una curva? · _Plano de Revisora._

**04** **Revisora** — Me sé este viaje de memoria. · _Plano de Revisora._

**05** `curve` · «Prepararme». Hay 6 s para sujetar dos tazas y el panetón. El trompo rueda siempre. Se conservan cups y cake.

**06** **Variantes**

- Nada → **Comedor** — Las tazas y el panetón se fueron de paseo. La mamá de Vale se ríe y sirve más chocolate. El zumbayllu rueda y se mete debajo de un asiento, tal como dijo. Vale se ríe.
- Un objeto → **Comedor** — Salvaste una cosa. La mamá de Vale se ríe y sirve más chocolate. El zumbayllu rueda y se mete debajo de un asiento, tal como dijo. Vale se ríe.
- Taza y panetón → **Comedor** — Una taza menos. La mamá de Vale se ríe y sirve otra. El zumbayllu rueda y se mete debajo de un asiento, tal como dijo. Vale se ríe.
- Dos tazas → **Comedor** — Las dos tazas a salvo. El panetón aterriza en la falda de la revisora. El zumbayllu rueda y se mete debajo de un asiento, tal como dijo. Vale se ríe.
- Todo salvo el trompo → **Comedor** — Salvaste las dos tazas y el panetón. El zumbayllu rueda y se mete debajo de un asiento, tal como dijo. Vale se ríe.

**07** **Cecilia** — ¿Usted sabe lo que es un zumbayllu? · _Plano de Revisora._

**08** **Revisora** — En este trabajo se aprenden muchas palabras. · _Plano de Revisora._

**09** **Comedor** — En el plato de la revisora, las frutitas verdes del panetón están apartadas en un borde. Una por una. · _Plano de Revisora._

**10** **Comedor** — Se levanta y cambia la luz de su farol. Ahora es verde. · _Plano de Revisora._

**11** **Revisora** — Ámbar para avisar, verde para seguir, rojo para parar. Con este farol paro un tren entero. · _Plano de Revisora._

**Cuaderno** — Farol verde. La revisora sabía qué es un zumbayllu y adivinó la curva. En su plato, las frutitas verdes del panetón apartadas a un lado. Como en el mío.

<a id="esc-paneton"></a>

## 21:30 · El último trozo · `paneton`

Opcional al volver al tramo 1 tras ventano · El comedor · Base musical `gira`

**01** **Comedor** — La mamá de Vale levanta el plato del panetón. Vacío. Quedan migas y, en el borde, las frutitas verdes apartadas una por una.

**02** **Mamá de Vale** — ¡Alguien se comió el último trozo! · _Plano de Mamá de Vale._

**03** **Estudiante** — (desde el asiento de enfrente, con un paquete de galletas) Como en las novelas de detectives: nadie sale de este vagón. · _Plano de Estudiante._

**04** **Vale** — (señalando a Cecilia) ¡Ella aparta las verdes! ¡La vi! · _Plano de Vale._

**05** **Cecilia** — Tres datos antes de acusar a nadie. Uno a la vez. · _Plano de Vale._

**06** **Cecilia · Piensa** — Como en Ace Attorney, pero con migas. · _Plano de Vale._

**07** `clues` · Girar las tres tarjetas antes de formular la teoría.

- **Pista 1 · El plato** — Las frutitas verdes están apartadas una por una, en fila. Quien se lo comió las separa igual que Cecilia.
- **Pista 2 · Las migas de Vale** — Vale tiene migas en la ropa, pero son de galleta de jengibre. Las del estudiante.
- **Pista 3 · El señor de la corona** — Lleva dormido desde Zúrich. La corona de papel no se le ha movido ni un milímetro.

**08** `quiz` · ¿Quién se comió el último trozo?

- Vale → **Vale** — ¡Son de galleta! ¡Mira, mira!
- El estudiante → **Estudiante** — Yo traje galletas. Tengo coartada y tengo galletas.
- Cecilia → **Cecilia** — Yo estaba sujetando dos tazas en una curva. Me acuso de muchas cosas, pero no de esa.
- La revisora ✓

Pista — Durante la curva tenías las dos manos en las tazas. ¿Quién más aparta las frutitas verdes?

**09** **Cecilia** — Solo hay otra persona en este tren que separa las verdes así. · _Plano de Vale._

**10** **Comedor** — Al fondo del vagón, la revisora se limpia una miga de la manga con mucha dignidad. · _Plano de Vale._

**11** **Revisora** — Culpable. Pero las verdes se las dejé. · _Plano de Revisora._

**12** **Vale** — ¡Caso cerrado! · _Plano de Vale._

**Cuaderno** — Resolví el misterio del último trozo de panetón. Fue la revisora. Aparta las frutitas verdes igual que yo.

<a id="esc-dibujo"></a>

## 21:30 · Dibujo de Vale · `dibujo`

Tramo 3 · El comedor · Requiere [tazas](#esc-tazas), [trompo](#esc-trompo), [ventano](#esc-ventano), [postal](#esc-postal) · Objetivo del capítulo · Base musical `gira`

**01** **Vale** — Te hice un dibujo. Eres tú cantando y mi trompo bailando.

**02** **Dibujo** — Una mujer con gafas redondas, la boca muy abierta y notas musicales por todas partes. Debajo pone: «La señora que canta».

**03** **Cecilia** — ¿Señora? ¿Y esta otra, la de la gorra?

**04** **Vale** — Es la señora del farol. Es igual que tú, pero viejita.

**05** **Mamá de Vale** — Para ella, todo el que tiene más de quince años es señora. Y todas las señoras se parecen. No se lo tome a mal. · _Plano de Mamá de Vale._

**06** **Vale** — El trompo se fue rodando al otro vagón. ¡Ahorita vuelvo! · _Plano de Vale._

**07** **Mamá de Vale** — ¡Vale, no corras! · _Plano de Mamá de Vale._

**08** **Cecilia** — Yo voy con ella. Tengo que pasar por ahí de todos modos. · _Plano de Mamá de Vale._

**Cuaderno** — Vale me dibujó: «La señora que canta». Al lado dibujó a la revisora y dice que es igual que yo, pero viejita.

<a id="esc-apagon"></a>

## 22:15 · Apagón en el túnel · `apagon`

Entrada automática · El túnel · Base musical `sin pista de fondo`

**01** **Coche 03** — Cecilia cruza al coche siguiente detrás de Vale. Las luces son azuladas y casi no hay nadie: una chica que escribe en un cuaderno cerca de la puerta y la señora del abrigo, que dormita.

**02** **Cecilia** — Vale, tu mamá te está llamando.

**03** `tunnelEntry` · El tren entra en un túnel largo. De pronto, frena de golpe. Entrada 3D de 8,1 s. Con movimiento reducido se avanza por botón.

**04** `fx` · Orden interna, sin texto. `dark=true` · `shake=1` · `brake=true` · `track=null` · `speed=0.32`

**05** **Coche 03** — Se va la luz. Solo quedan las luces de emergencia, rojas y débiles, junto al suelo.

**06** **Vale** — (entre risas) ¡Escondidas! ¡Cuenta hasta diez! · _Plano de Vale._

**07** **Cecilia** — Vale, no es momento de… · _Plano de Vale._

**08** **Vale** — ¡Diez! ¡No vale mirar! · _Plano de Vale._

**09** `count` · Cuenta hasta diez en 4 s. Si Cecilia mira antes, Vale protesta «¡Tramposa! ¡Te vi mirando!».

**10** **Cecilia** — … ocho, nueve, diez. ¡Voy!

**11** **Cecilia** — No veo nada. El flash de la cámara se puede disparar sin sacar foto. Algo es algo.

**12** `seek` · Ronda 1. Girar y disparar. Tras tres fallos se ofrece «Saltar» y aparece «¡Entre los asientos de la derecha! Ups.».

**13** **Vale** — ¡Ay! ¡Me encontraste! Otra vez, otra vez. ¡Cuenta!

**14** `seek` · Ronda 2. Girar y disparar. Tras tres fallos se ofrece «Saltar» y aparece «¡Estoy cerca de la mesa! Ups.».

**15** **Vale** — ¡No vale! ¡Me delató el trompo!

**16** `seek` · Ronda 3. Girar y disparar. Tras tres fallos se ofrece «Saltar» y aparece «¡No mires atrás!».

**17** **Chica del cuaderno** — No veo nada. Nada.  [I see nothing. Nothing.] · _Plano de Mary._

**18** **Vale** — ¡Ella es mi equipo!

**19** `fx` · Orden interna, sin texto. `shake=1.2` · `brake=true` · `black=true` · `speed=0.16`

**20** **Coche 03** — El tren da otro tirón. Chirría el metal. Las luces de emergencia parpadean y se apagan del todo.

**21** **Coche 03** — Desde el comedor, lejos, la voz de la mamá: «¡Vale! ¡Valentina!». Ya no suena a juego.

**22** **Cecilia** — Vale, ya está. Ganaste. Sal.

**23** **Coche 03** — Nadie contesta. Ni «frío» ni «caliente». Nada.

**24** `seek` · Ronda 4. Dos disparos sin respuesta. Llamar más fuerte provoca un sollozo. El flash la deslumbra. Cantar la canción del zumbayllu permite acercarse.

**25** **Cecilia** — Gira, gira, zumbayllu…

**26** **Vale** — …lleva mi voz por el río.

**27** `rescue` · Plano de 7 s. Un farol rojo ilumina a Vale y se aleja hacia la puerta. Quien lo lleva permanece en sombra. Vale levanta la mirada. Aparece «Acercarme →».

**28** `fx` · Orden interna, sin texto. `dark=false` · `black=false` · `track=hielo` · `speed=0.55`

**29** **Coche 03** — Las luces vuelven una por una. El tren sigue despacio. · _Plano de Vale._

**30** **Vale** — Al principio era un juego. · _Plano de Vale._

**31** **Cecilia** — ¿Y después? · _Plano de Vale._

**32** **Vale** — Después me escondí tan bien que me dio miedo. Pensé que ya nadie me estaba buscando. · _Plano de Vale._

**33** **Cecilia** — ¿Y por qué no saliste? · _Plano de Vale._

**34** **Vale** — Porque si sales sola, pierdes. · _Plano de Vale._

**35** **Cecilia** — Eso no es perder, Vale. · _Plano de Vale._

**36** **Vale** — En el escondite, sí. · _Plano de Vale._

**37** **Vale** — Lo bonito de esconderse es que te encuentren. Si no te encuentra nadie, ya no es un juego. Es estar sola. · _Plano de Vale._

**38** **Cecilia · Piensa** — Doce notas de voz borradas. Yo también me escondo muy bien. · _Plano de Vale._

**39** **Mamá de Vale** — ¡Vale! Gracias, de verdad. ¿Cómo la encontró con todo apagado? · _Plano de Mamá de Vale._

**40** **Cecilia** — Cantando. Bueno, cantamos las dos. · _Plano de Mamá de Vale._

**41** **Cecilia · Piensa** — A oscuras es más fácil cantar. Nadie te mira. · _Plano de Mamá de Vale._

**42** **Mamá de Vale** — Le debo una. · _Plano de Mamá de Vale._

**43** **Cecilia** — Con otra tacita de chocolate estamos en paz. · _Plano de Mamá de Vale._

**44** **Vale** — (bajito) La próxima vez te escondes tú y yo te encuentro. · _Plano de Vale._

**Cuaderno** — Apagón en el túnel. Vale lo convirtió en un escondite. Al final dejó de contestar y la encontré cantando. Dice que lo bonito de esconderse es que te encuentren. No estaba sola. Vi un farol rojo a su lado. ¿Quién lo llevaba?

<a id="esc-espejo"></a>

## 22:15 · Reflejo · `espejo`

Tramo 1 · El túnel · Base musical `hielo`

**01** **Ventanilla** — Afuera es noche cerrada. Con las luces encendidas, la ventanilla funciona como un espejo.

**02** **Cecilia** — Hola, Mateo. No. «¡Mateo!», con abrazo. ¿O sin abrazo? Quince años sin vernos.

**03** **Cecilia · Piensa** — En directo hablo horas. En persona necesito diez minutos de calentamiento.

**04** **Cecilia · Piensa** — ¿Y si en persona no tenemos nada que decirnos? ¿Y si se acuerda de una Ceci más divertida?

**05** **Ventanilla** — En el reflejo, detrás de ella, aparece Vale con los brazos abiertos: «¡Mateo!».

**06** **Cecilia** — Gracias, Vale. Muy útil. · _Plano de Vale._

**07** **Vale** — De nada. Así se saluda. · _Plano de Vale._

**Cuaderno** — Ensayé cómo saludar a Mateo en el reflejo de la ventanilla. Vale me imitó. Lo hizo mejor que yo.

<a id="esc-mary"></a>

## 22:15 · La escritora · `mary`

Tramo 1 · El túnel · Base musical `martes`

**01** **Asiento del fondo** — Una chica escribe en un cuaderno, tacha y arranca la hoja. Tiene la mesa llena de bolitas de papel. · _Plano de Mary._

**02** **Mary** — Perdona. Con el apagón perdí la página. Y perdona por esconder a la niña debajo de mi abrigo. Miento fatal.  [Sorry. I lost my page in the blackout. And sorry for hiding the kid under my coat. I'm a terrible liar.] · _Plano de Mary._

**03** **Cecilia** — Fue un túnel largo. ¿Qué escribes? · _Plano de Mary._

**04** **Mary** — Un cuento. El lunes lo tengo que leer en un taller de escritura en Ginebra. No tiene final.  [A story. I read it on Monday at a writing workshop in Geneva. It has no ending.] · _Plano de Mary._

**05** **Cecilia** — (mira las bolitas de papel) ¿Y todo esto? · _Plano de Mary._

**06** **Mary** — Mi profesora tiene una regla: una página al día, como mínimo. Mala vale. En blanco, no.  [My teacher's rule: at least one page a day. Bad is allowed. Blank isn't.] · _Plano de Mary._

**07** **Mary** — La regla es fácil. Lo difícil es no arrancarlas. Llevo toda la noche escribiendo páginas malas y arrancándolas: voy por la página cero.  [The rule is easy. Not tearing them out is the hard part. I've been tearing out bad pages all night: I'm on page zero.] · _Plano de Mary._

**08** **Asiento del fondo** — Cecilia desarruga una. · _Plano de Mary._

**09** `papers` · Leer tres como mínimo. Elegir uno.

- Papel I · It was a dark and stormy night. / Era una noche oscura y tormentosa. / Stolen. Badly. · Robada. Y mal.
- Papel II · The monster was misunderstood. / El monstruo era un incomprendido. / My mum would love it. That’s the problem. · A mi madre le encantaría. Ese es el problema.
- Papel III · Nobody on this train knows I'm scared. / Nadie en este tren sabe que tengo miedo. / …
- Papel IV · Chapter one, in which nothing happens. / Capítulo uno, en el que no pasa nada. / Honest, at least. · Por lo menos es sincero.
- Papel V · Milk, bread, two apples. / Leche, pan, dos manzanas. / Ignore that. · Ignora eso.

**10** **Variantes**

- `maryLine` · Papel I / Papel II / Papel IV / Papel V → **Mary** — ¿Esa? Ja, ja… Mira la que estaba debajo. «Nadie en este tren sabe que tengo miedo». Es la peor.  [Ha… Look at the one underneath. It's the worst one.]
- `maryLine` · Papel III → **Mary** — ¿Esa? Es la peor.  [That one? It's the worst one.]

**11** **Cecilia** — Es la única que suena a ti. · _Plano de Mary._

**12** **Mary** — Me llamo Mary. Sí, como Shelley. Idea de mi mamá. Cero presión.  [I'm Mary. Yes, like Shelley. My mum's idea. No pressure.] · _Plano de Mary._

**13** `choose` · ¿Qué le dices a Mary? · `maryReply`

- «Seguro que está genial.»
- «¿Qué te da miedo? Escribe eso.»

**14** **Variantes**

- `maryReply` · «Seguro que está genial.» → **Mary** — No lo has leído.  [You haven’t read it.]
- `maryReply` · «¿Qué te da miedo? Escribe eso.» → **Mary** — Que se den cuenta de que no sé lo que hago.  [That they’ll find out I don’t know what I’m doing.]

**15** **Variantes**

- `maryReply` · «Seguro que está genial.» → **Cecilia** — Es verdad.
- `maryReply` · «¿Qué te da miedo? Escribe eso.» → **Cecilia** — A mí también me da miedo eso. Todos los días.

**16** **Mary** — ¿Te quedas mientras escribo una página? Si alguien me mira, no me atrevo a arrancarla.  [Stay while I write one page? If someone's watching, I can't tear it out.] · _Plano de Mary._

**Cuaderno** — Mary va a Ginebra a un taller de escritura. Se llama así por Mary Shelley. Su cuento no tiene final.

<a id="esc-pagina"></a>

## 22:15 · Página de Mary · `pagina`

Tramo 2 · El túnel · Requiere [mary](#esc-mary) · Base musical `hielo`

**01** **Mesa** — El tren se mueve. Cecilia sujeta la hoja con la correa roja de su cámara. Mary escribe hasta el borde y no arranca nada. · _Plano de Mary._

**02** **Mary** — Página uno. Entera. Y sigue aquí.  [Page one. Whole. And it's still here.] · _Plano de Mary._

**03** **Cecilia** — ¿Está bien? · _Plano de Mary._

**04** **Mary** — Está mala. Mala vale.  [It's bad. Bad is allowed.] · _Plano de Mary._

**05** **Mary** — Ahora tengo un problema nuevo: la página dos.  [Now I have a new problem: page two.] · _Plano de Mary._

**06** **Cecilia** — Como en los juegos. Pasas un nivel y te dan otro. · _Plano de Mary._

**07** **Mary** — ¿Le sacas una foto? Para que mañana no pueda decir que no escribí nada.  [Take a picture? So tomorrow I can't say I wrote nothing.] · _Plano de Mary._

**08** `photo` · Visor — La página llena, la pluma y la correa roja de tu cámara.

Revelado — Una página entera de Mary. Y la correa roja de tu cámara sujetando el papel.

**09** **Mary** — Quédatela. Tú ayudaste.  [Keep it. You helped.] · _Plano de Mary._

**10** **Cecilia** — Solo sujeté el papel. · _Plano de Mary._

**11** **Mary** — Exacto. Eso era lo que me faltaba: alguien que se quedara.  [Exactly. That's what I was missing: someone who stayed.] · _Plano de Mary._

**Cuaderno** — Mary escribe como mínimo una página al día: mala vale, en blanco no. Esta noche no arrancó la suya porque yo le sujetaba el papel. Dice que eso es ayudar.

<a id="esc-butaca"></a>

## 22:15 · Cuarta parada · `butaca`

Tramo 2 · El túnel · Base musical `hielo`

**01** **Butaca** — El tren frena: cuarta parada. Inés se pone el abrigo y saca el gorro de la bolsa. · _Plano de Inés._

**02** **Inés** — Me bajo aquí. Gracias, ¿eh? Sin tu memoria inútil yo terminaba en Italia. · _Plano de Inés._

**03** **Andén** — En la vía de enfrente espera otro tren con el letrero encendido: «Zürich HB · 22:52». El último de la noche.

**04** `fx` · Orden interna, sin texto. `clock=true` · `speed=0`

**05** **Cecilia · Piensa** — Otra vez la idea del andén de Zúrich. Bajo, vuelvo y le digo a Mateo que hubo un problema con los trenes. Él no preguntaría.

**06** **Cecilia · Piensa** — Quince años después, llegar con media canción y las manos vacías. Seguro que él se imagina otra cosa.

**07** `timer` · Zürich HB · 22:52. Elegir «Bajar al andén» o «Quedarme en mi asiento». La cuenta ya corre desde la orden clock. Al llegar a cero se queda.

**08** **Variantes**

- `timedOut` · Decide a tiempo → Se omite este turno.
- `timedOut` · Se agota el reloj → **Cecilia · Piensa** — No decidí nada. Y aun así seguí aquí.

**09** **Variantes**

- `stay` · Bajar al andén → **Andén** — Cecilia baja con la mochila. El frío la despierta de golpe. A unos metros, una mujer joven abraza a Inés. Lleva un bebé en brazos.
- `stay` · Quedarse o agotar el tiempo → **Ventanilla** — Cecilia se queda sentada, con la mochila en las rodillas. Por el cristal ve a Inés en el andén. Una mujer joven la abraza. Lleva un bebé en brazos.

**10** **Andén** — Inés le pone el gorro al bebé. Le queda torcido. El bebé se ríe y agarra la lana con las dos manos. Nadie busca el punto mal.

**11** **Variantes**

- `stay` · Bajar al andén → **Inés** — ¿Cecilia? ¿Tú no ibas hasta el final?
- `stay` · Quedarse o agotar el tiempo → **Andén** — Inés ve a Cecilia en la ventanilla y le enseña al bebé con el gorro torcido, muy orgullosa.

**12** **Variantes**

- `stay` · Bajar al andén → **Cecilia** — Sí. Solo bajé a ver el gorro.
- `stay` · Quedarse o agotar el tiempo → **Cecilia** — Ni se dio cuenta del punto.

**13** **Variantes**

- `stay` · Bajar al andén → **Andén** — En la puerta del vagón, la revisora espera con el farol bajado. No pregunta nada. Levanta la luz verde.
- `stay` · Quedarse o agotar el tiempo → **Andén** — En el andén, la revisora espera a que se cierren las puertas. Levanta la luz verde y mira un momento hacia la ventanilla de Cecilia.

**14** **Variantes**

- `stay` · Bajar al andén → **Coche 03** — Cecilia sube de un salto. Detrás de ella, el farol de la revisora parpadea. Ella se agarra a la puerta, como si se mareara.
- `stay` · Quedarse o agotar el tiempo → **Coche 03** — El tren arranca. Al fondo del pasillo, el farol de la revisora parpadea. Ella se agarra a un respaldo, como si se mareara.

**15** **Revisora** — (a nadie) Las curvas.

**16** **Ventanilla** — Cecilia ve alejarse el tren de Zúrich.

**Cuaderno** — Cuarta parada. Enfrente esperaba el último tren a Zúrich y pensé en volverme. Inés le puso el gorro a su nieto: le quedó torcido y nadie buscó el punto mal.

<a id="esc-balcon"></a>

## 22:55 · Las luces del valle · `balcon`

Automático después de la cuarta parada · El túnel · Base musical `hielo`

Se abre como una sola escena en F8. Los porcentajes impresos son el texto de origen. El juego actualiza el indicador según las luces visitadas. Las tres primeras activan la llamada. Las dos restantes son opcionales.

### El pestillo · `valley.balcon`

**01** **Coche 03** — El tren deja atrás la cuarta parada. Cecilia lleva diez minutos mirando el móvil con el brazo levantado.

**02** **Móvil** — Subiendo «Video de hoy»… 2 %. Sin conexión.

**03** **Cecilia · Piensa** — Un video cada día, todo el año. No voy a romper la racha en un tren suizo.

**04** **Revisora** — (sin levantar la vista) Al fondo hay un balcón. Es el único sitio del tren con señal. Una rayita.

**05** **Cecilia** — ¿Se puede salir con el tren en marcha?

**06** **Revisora** — Agarrada a la barandilla, sí. Salgo con usted, que tengo que mirar el farol de cola.

**07** `cue` · `outside` · Salen. El hierro está helado. La vía se aleja hacia atrás y a un lado se abre el valle. A su espalda, la puerta se cierra: clac.

**08** `cue` · `handle` · La revisora prueba el picaporte. No se mueve. Lo prueba otra vez.

**09** **Revisora** — Ah.

**10** **Cecilia** — ¿«Ah» qué?

**11** **Revisora** — «Ah» de que alguien vendrá.

**12** **Cecilia** — ¿Cuándo?

**13** **Revisora** — En este tren, alguien siempre viene. Tarde o temprano.

**14** **Móvil** — Una rayita. Subiendo… 3 %.

**15** **Cecilia** — Perfecto. Al 3 %, encerrada en un balcón, a cuatro bajo cero. Lo normal de mi año.

**16** `lights` · Elegir tres luces distintas para recibir la llamada. Después se pueden explorar las otras dos o esperar.

### Ventana azul · `valley.papa`

**01** **Valle** — En una casa cerca de la vía, una ventana parpadea en azul.

**02** **Revisora** — El señor Brunner. Setenta y cuatro años. Juega al fútbol en la consola hasta las tres de la mañana. Su mujer le apaga el router.

**03** **Cecilia** — (se ríe) ¿Y él qué hace?

**04** **Revisora** — Lo vuelve a encender. Llevan así desde 1998.

**05** **Cecilia** — ¿Cómo sabe todo eso?

**06** **Revisora** — Me sé este viaje de memoria. Cada luz.

**07** **Cecilia** — Mi papá es igual. Ahora mismo está en mi computadora, en Perú.

**08** `reply` · `dad`

- Darle la contraseña → **Cecilia** — Le di la contraseña. Ya lo veo jugando con mis partidas guardadas.
- Darle una pista y que la adivine → **Cecilia** — Intentando adivinar la contraseña. Le di una pista. Error: ahora no va a dormir.
- «Ni hablar. Abrígate tú.» → **Cecilia** — Sin contraseña. Estará mirando el fondo de pantalla, ofendido.

**09** **Revisora** — ¿Y usted de quién sacó lo de los videojuegos?

**10** **Cecilia** — … (lo piensa de verdad) De él, supongo. Lo veía jugar de noche, con el volumen bajito para no despertar a nadie. Nunca lo había pensado así.

**11** **Revisora** — Entonces la culpa es de él.

**12** **Cecilia** — La culpa y el mérito. Pero no se lo diga, que se lo cree.

**13** **Móvil** — Subiendo… 24 %.

**Reflexión** — Lo que amo lo aprendí mirando a alguien que lo amaba primero.

### Casas · `valley.comunidad`

**01** **Valle** — Abajo, luces sueltas. Una casa aquí, otra mucho más allá.

**02** **Cecilia** — (mira la barra) Y cuando por fin suba, mañana tendrá cuarenta visitas. Treinta y ocho, de gente que lo abrió sin querer.

**03** **Revisora** — ¿Y las otras dos?

**04** **Cecilia** — Mi papá. Y alguien que siempre está. No sé quién es, pero siempre está.

**05** **Revisora** — (señala el valle con la barbilla) ¿Cuántas luces hay ahí abajo?

**06** **Cecilia** — (al instante) Catorce. No: quince. Hay una detrás del árbol.

**07** **Revisora** — ¿Le parecen pocas?

**08** `pause` · Silencio visual de 2 s.

**09** **Cecilia** — … Desde aquí no. Desde aquí parece que en cada una hay alguien despierto.

**10** **Revisora** — Un tren no deja de salir porque lleve tres pasajeros.

**11** **Cecilia** — ¿Porque les pagan igual?

**12** **Revisora** — Porque los tres van a algún sitio.

**13** **Móvil** — Subiendo… 39 %.

**Reflexión** — Las luces no se cuentan. Cada una es alguien.

### Cocina · `valley.pasitos`

**01** **Valle** — En una cocina sale vapor por la ventana. Alguien mueve una olla.

**02** **Cecilia** — Huele a sopa desde aquí. O tengo hambre. O las dos cosas.

**03** **Revisora** — ¿Usted cocina?

**04** **Cecilia** — Estoy aprendiendo. Mi primer arroz tenía la textura de una mala decisión.

**05** **Revisora** — ¿Y el segundo?

**06** **Cecilia** — De una decisión regular. El quinto ya se lo serví a otra persona. Sobrevivió y todo.

**07** **Revisora** — (vuelve a probar el picaporte. Nada.) Ya que está aprendiendo cosas, ¿sabe abrir puertas?

**08** **Cecilia** — Déjeme. Voy al gimnasio.

**09** `push` · Empujar la puerta. El hombro y el pestillo se mueven durante 1,25 s.

**10** **Balcón** — La puerta cruje y se abre apenas una rendija. Ni un milímetro más.

**11** **Cecilia** — (sin aliento) … Voy al gimnasio desde hace poco.

**12** **Revisora** — Se abrió una rendija.

**13** **Cecilia** — En enero, cuando empecé, no la habría movido nada. Créame.

**14** **Revisora** — Le creo. Una rendija más que en enero.

**15** **Cecilia · Piensa** — Nadie aplaude un arroz que no se pegó, ni una rendija de puerta. Pero ahí están.

**16** **Móvil** — Subiendo… 52 %.

**Reflexión** — Pasitos pequeños. Pero todos los días.

### Refugio · `valley.montana`

**01** **Valle** — Muy arriba, casi en la cresta, brilla la luz de un refugio.

**02** **Revisora** — A ese lo subieron a mano. Piedra por piedra. Once veranos.

**03** **Cecilia** — ¿Once? Yo me desespero si un video tarda una hora en subir.

**04** **Móvil** — Subiendo… 53 %.

**05** **Cecilia** — ¿Ve? Un uno por ciento. Y yo desesperada.

**06** `pause` · Silencio visual de 2 s.

**07** **Cecilia** — ¿Y si no alcanza? Hay gente que sube todos los días y nunca llega a ningún refugio. Querer mucho algo no paga las cuentas.

**08** **Revisora** — No. No las paga.

**09** **Cecilia** — Se supone que ahora usted me dice algo bonito.

**10** **Revisora** — Yo a su edad lo pensaba todo tres veces.

**11** **Cecilia** — ¿Y qué hacía?

**12** **Revisora** — Lo pensaba una cuarta. (mira la vía que se aleja) Y una vez me bajé de un tren antes de tiempo. No se lo recomiendo.

**13** **Cecilia** — Anotado: no bajarse antes. Y no pensarlo la cuarta vez.

**14** **Revisora** — Con tres ya era demasiado.

**15** **Móvil** — Subiendo… 61 %.

**Reflexión** — No sé qué hay arriba. Pero no me bajo antes.

### Destello · `valley.llorar`

**01** **Valle** — Una luz del valle parpadea y se apaga.

**02** `cue` · `shout` · Desde dentro del coche, alguien grita algo en alemán, fuerte y de golpe.

**03** `cue` · `drop` · Cecilia se encoge sin querer y se le cae el móvil al suelo del balcón.

**04** **Revisora** — (sin alzar la voz, más bajito que antes) Es el señor de la corona. Grita dormido.

**05** **Cecilia** — Ah. (respira) No me gustan los gritos. Aunque no sean para mí.

**06** **Revisora** — A mí tampoco. Por eso me gustan los trenes de noche.

**07** **Revisora** — Es la tercera vez que lo grita esta noche: «¡Ya voy, cinco minutos más!».

**08** **Cecilia** — (sonríe, sin querer) Hasta dormido dice «ya voy».

**09** `cue` · `pickup` · Cecilia recoge el móvil.

**10** **Móvil** — Error de subida. Se perdió la conexión. ¿Reintentar?

**11** **Cecilia** — No. No, no, no. Iba por el sesenta.

**12** **Balcón** — Se le llenan los ojos de lágrimas. Se ríe a la vez, enfadada consigo misma.

**13** **Cecilia** — No es por el video. Bueno, un poco sí es por el video.

**14** `cue` · `cloth` · La revisora le da un pañuelo de tela enorme, de los de antes. No le dice que no llore.

**15** **Cecilia** — Lloro con todo. Con jefes finales, en directo… El chat ya lo sabe: si me callo de golpe, me dan un minuto.

**16** **Revisora** — ¿Y después?

**17** **Cecilia** — Después lo vuelvo a intentar. A veces lloro otra vez. Y al final lo termino.

**18** `cue` · `relight` · Abajo, la luz del valle se vuelve a encender.

**19** **Cecilia** — (se suena con mucha dignidad) Llorar no es abandonar la partida. Es la pantalla de carga.

**20** **Revisora** — Esa es buena.

**21** **Cecilia** — Me la acabo de inventar. Mañana la digo en directo como si la tuviera pensada.

**22** `retry` · Video de hoy · Se perdió la conexión. Pulsar «Reintentar».

**Reflexión** — Llorar no es abandonar la partida. Es la pantalla de carga.

### Videollamada · `valley.abuela`

**01** `answer` · Videollamada entrante · Abuelita ❤️. Timbre cada 3 s. Desde el tercer timbre, «Ella siempre contesta». Pulsar «Contestar».

**02** **Cecilia** — ¡Abuelita!

**03** **Abuelita** — ¡Hijita! ¿Dónde estás, que se ve todo negro?

**04** **Cecilia** — En un tren, abuelita. En las montañas. Afuera, en un balcón.

**05** **Abuelita** — ¿Afuera? ¡Con el frío que debe hacer! Métete. ¿Ya comiste?

**06** **Cecilia** — No puedo meterme. Nos hemos quedado encerradas.

**07** **Abuelita** — ¿Encerradas? ¿Con quién?

**08** `cue` · `greet` · Cecilia gira el móvil. La revisora, pillada, saluda a la cámara con la mano y con el farol.

**09** **Abuelita** — Ay, buenas noches, señora. Cuídemela, por favor.

**10** **Revisora** — (un segundo más de lo normal; luego se da la vuelta hacia el valle, con la voz un poco rara) Buenas noches, señora. Se la cuido.

**11** **Abuelita** — Tu papá está otra vez en tu computadora. Dice que te la está cuidando.

_Si Papá sigue sin contraseña_ — Tu papá sigue delante de tu computadora. Dice que te la está cuidando.

**12** `reply` · `dad`

- Darle la contraseña → **Cecilia** — Ya sé. Le di la contraseña. Error mío.
- Darle una pista y que la adivine → **Cecilia** — ¿Ya la adivinó? No me digas.
- «Ni hablar. Abrígate tú.» → **Cecilia** — ¿Sin contraseña? Entonces está mirando el fondo de pantalla.

**13** `cue` · `freeze` · Se corta la señal. La imagen se congela. La voz llega a trozos.

**14** **Abuelita** — …¿me escuchas? …hijita… ¿y esa canción que cantabas de chiquita en el patio? La del trompo. Siempre la dejabas a la mitad y yo te decía: «¿Y luego, hijita?».

**15** **Cecilia** — ¿Te acuerdas de eso?

**16** **Abuelita** — ¿Cómo no me voy a acordar? A ver si un día me la cantas entera.

**17** **Cecilia** — Te la canto. Te lo prometo. Entera.

**18** **Abuelita** — …cuídate. Abrígate. Te quiero mucho, mi amor. Llámame cuando llegues.

**19** **Cecilia** — Yo también te quiero, abuelita. Te llamo.

**20** `cue` · `hangup` · Se corta la llamada. Cecilia se queda con el móvil contra el pecho. Un rato. La revisora tampoco dice nada.

**21** **Revisora** — ¿Siempre contesta?

**22** **Cecilia** — Siempre. Aunque esté en directo. El chat ya la saluda: «¡Hola, abuelita!». Ella no los ve, pero yo le paso los saludos.

**23** **Cecilia · Piensa** — Hay voces que no se dejan para después.

**Reflexión** — Hay voces que no se dejan para después.

### El mar de nubes · `valley.nubes`

**01** `cue` · `fog` · El tren entra en una curva muy larga y empieza a subir. Desde el fondo del valle sube también la niebla, y va tapando las luces una a una.

**02** **Cecilia** — Pronto no se va a ver ni una luz. Si mi abuelita vuelve a llamar, ni me encuentra.

**03** **Revisora** — Por poco tiempo. La vía da una vuelta entera a la montaña para ganar altura. Arriba hay un viaducto, y la niebla no llega tan alto.

**04** **Cecilia** — ¿Y qué se ve desde el viaducto?

**05** **Revisora** — Las nubes, desde arriba. Y la cuarta parada, otra vez, al otro lado de la curva.

**06** `reply` · `termo`

- Si habló con la señora del termo en Zúrich → **Cecilia** — En Zúrich le prometí a una señora que miraría el valle entero. Y llevo media noche mirando una barra.
- Si no habló con ella → **Cecilia** — Y yo llevo media noche mirando una barra.

**07** `look` · Video de hoy · «Sigue subiendo solo, también desde el bolsillo.» Pulsar «Guardar el móvil y mirar». La niebla cierra el balcón en 4 s y la escena siguiente empieza dentro de ella.

**08** `sky` · Pantalla completa, sin texto ni botones. 34 s en tres planos. La niebla se abre detrás de Cecilia y Odenht, apoyadas en la baranda. Desde lejos, el tren iluminado cruza el viaducto bajo la luna y la sombra de los arcos cae sobre las nubes. De cerca, Cecilia mira el paisaje y Odenht mira a Cecilia. El borrador de la canción suena en notas sueltas.

**09** **Cecilia** — Mi abuelita me preguntó dónde estaba y solo vio negro. Nos faltaron cinco minutos.

**10** **Revisora** — La luna va hacia allá. Llegará en unas horas.

**11** **Cecilia** — Entonces esta misma noche se la enseño.

**12** **Revisora** — (señala hacia atrás con el farol) Mire. Por esa ladera hemos subido.

**13** **Valle** — Abajo, la vía sale de un túnel y pasa por la cuarta parada. En el andén quedan dos personas, abrazadas junto a una linterna.

**14** `reply` · `termo`

- Si habló con la señora del termo en Zúrich → **Cecilia** — La señora del termo. Su hermana sí estaba.
- Si no habló con ella → **Cecilia** — Siguen abrazadas. Con este frío.

**15** **Revisora** — En esa parada hay farolas desde hace años. La linterna la trae igual.

**16** **Cecilia** — ¿Cuántas veces ha visto esto?

**17** **Revisora** — Pasar por aquí, todas las Nochebuenas. Mirarlo, esta.

**18** `pause` · Silencio visual de 2 s.

**19** **Revisora** — Tantos años en este tren, y siempre iba mirando el reloj.

**20** `pause` · Silencio visual de 3 s.

**21** **Cecilia** — Pues hoy no hay prisa. Seguimos encerradas.

**22** `sky` · Pantalla completa, sin texto ni botones. La niebla vuelve a tapar el balcón en 3.6 s.

**23** `cue` · `clear` · El viaducto queda atrás. El tren cruza otra vez la niebla y, poco a poco, vuelven las luces del valle.

### Salida · `valley.salida`

**01** `cue` · `star` · Las nubes se abren sobre la cresta. Aparece una sola estrella, muy blanca, por encima de todo.

**02** **Móvil** — Subiendo… 97 %.

**03** **Revisora** — Bueno. ¿Y cómo sale el año?

**04** **Cecilia** — ¿El balance? (cuenta con los dedos, rapidísimo) Menos público del que quería. Más gente de verdad. Un arroz decente. Una puerta que se abrió una rendija. Una abuela que siempre llama. Un papá que me roba la computadora.

- Si Papá sigue sin contraseña → **Cecilia** — ¿El balance? (cuenta con los dedos, rapidísimo) Menos público del que quería. Más gente de verdad. Un arroz decente. Una puerta que se abrió una rendija. Una abuela que siempre llama. Un papá que me pide la contraseña.
- Si no se visitó la cocina → **Cecilia** — ¿El balance? (cuenta con los dedos, rapidísimo) Menos público del que quería. Más gente de verdad. Un arroz decente. Una abuela que siempre llama. Un papá que me roba la computadora.

**05** **Cecilia** — … Y una canción a medias.

**06** **Móvil** — «Video de hoy» · Subido ✓

**07** **Cecilia** — Pero en este canal siempre terminamos los juegos.

**08** `cue` · `knock` · Toc, toc en el cristal. Vale tiene la cara aplastada contra el vidrio, con la nariz de cerdito.

**09** **Vale** — (a través del cristal) ¿Qué hacen ahí fuera?

**10** **Cecilia** — ¡Estamos encerradas!

**11** `cue` · `open` · Vale levanta un pestillo pequeñito por dentro, con un dedo. La puerta se abre sola.

**12** **Vale** — Lo puso mi mamá. Para que no saliera yo.

**13** `pause` · Silencio visual de 2 s.

**14** **Revisora** — Y yo que me sabía este tren de memoria.

**15** **Cecilia** — Y yo yendo al gimnasio.

- Si no se visitó la cocina → **Cecilia** — Y nosotras esperando.

**16** **Vale** — ¡Mi mamá dice que entres, que te estás congelando!

**17** **Cecilia** — Ya voy.

**18** `reply` · `caption`

- Enviarlo así → **Cecilia · Piensa** — Esta vez lo digo sin pedir perdón: ya voy.
- Borrarlo y escribir «Ya voy» → **Cecilia · Piensa** — «Ya voy.» Lo mismo que le escribí a Mateo.

**19** **Móvil** — «Video de hoy» · 1 visualización.

**20** `reply` · `dad`

- Darle la contraseña → **Papá · Mensaje** — Ya lo vi. Desde tu computadora. Buen video, hija.
- Darle una pista y que la adivine → **Papá · Mensaje** — Ya lo vi. Buen video, hija. Sigo con la contraseña.
- «Ni hablar. Abrígate tú.» → **Papá · Mensaje** — Ya lo vi desde el celular. Buen video, hija. Ahora la contraseña.

**21** **Revisora** — (bajito, al cerrar la puerta) ¿Le sirvió el aire?

**22** **Cecilia** — Salgo en positivo. Por poco, pero en positivo.

**23** **Revisora** — Por poco también cuenta.

**Cuaderno** — Me quedé encerrada en el balcón del coche 03 con la revisora, intentando subir el video de hoy. Subió. Llamó mi abuelita y le prometí cantarle la canción entera. Mi papá fue el primero en verlo. En este canal siempre terminamos los juegos.

<a id="esc-rojo"></a>

## 22:15 · Revisora · `rojo`

Tramo 3 · El túnel · Base musical `hielo`

**01** **Coche 03** — La revisora recorre el pasillo con el farol. Ahora la luz es roja. · _Plano de Revisora._

**02** **Revisora** — ¿Fue usted la que cantó en el túnel? · _Plano de Revisora._

**03** **Cecilia** — Sí. Perdón. Desafiné un montón. · _Plano de Revisora._

**04** **Revisora** — Un poco. Pero la niña la encontró. · _Plano de Revisora._

**05** **Cecilia** — Era usted la que estaba con Vale, ¿no? Reconocí el farol. · _Plano de Revisora._

**06** **Revisora** — Alguien tenía que quedarse quieta a su lado. Encontrarla le tocaba a usted. · _Plano de Revisora._

**07** **Cecilia** — ¿Por qué a mí? · _Plano de Revisora._

**08** **Revisora** — Porque usted sabía la canción. · _Plano de Revisora._

**09** **Coche 03** — Al levantar el farol, el cristal refleja sus gafas: redondas y finas, como las de Cecilia. · _Plano de Revisora._

**10** **Revisora** — Próximo coche, el salón. Abríguese. Esta noche el cielo va a dar trabajo. · _Plano de Revisora._

**Cuaderno** — Farol rojo. La revisora tiene gafas redondas como las mías. Era ella quien sostenía el farol. Se quedó con Vale hasta que llegué.

<a id="esc-mensajes"></a>

## 22:15 · Mensajes · `mensajes`

Tramo 3 · El túnel · Requiere [pagina](#esc-pagina), [espejo](#esc-espejo), [balcon](#esc-balcon), [rojo](#esc-rojo) · Objetivo del capítulo · Base musical `martes`

**01** **Móvil** — El móvil vibra varias veces seguidas. En la montaña casi no había señal y ahora entra todo de golpe: mensajes del grupo de los Thendones.

**02** **Un Thendon** — Encontré esta foto: el directo de baile con gorro de Navidad. Mira el chat: todos bailando sentados en la silla.

**03** **Otra Thendon** — Me acuerdo de lo que ganaste en directo. Pero me acuerdo más de cuando perdías y te reías igual.

**04** **Otro Thendon** — Vi tu video de hoy. El de siempre, a la hora de siempre. No sé cómo lo haces todos los días, pero ahí estás.

**05** **Otra Thendon** — Un día que me fue fatal puse tu directo de fondo y me sentí acompañada. Nunca te lo dije. Te lo digo ahora.

**06** **Un Thendon** — Somos pocos, pero no nos vamos a ir. Tú vas a pasitos pequeños. Nosotros también.

**07** **Un Thendon** — PD: ¿cómo va el gimnasio? Queremos ver ese disco de más.

**08** **Mateo · Mensaje** — Oye. Te adelanto una parte de lo del andén.

**09** **Mateo · Mensaje** — Hace dos años que veo tus directos. Casi nunca escribo. Pero cuando te despides, siempre te mando esto. 🍉

**10** **Cecilia** — ¿Tú eres el de la sandía?

**11** **Mateo · Mensaje** — Culpable. Lo de por qué te escribí justo este año sí te lo cuento en persona. Y mira el cielo. Ya empezó.

**12** **Cecilia · Piensa** — Dos años escondido detrás de una sandía. Y yo pensando que la que se escondía era yo.

**Cuaderno** — Los Thendones me escribieron. Y Mateo me confesó que es él quien manda la sandía al final de cada directo.

<a id="esc-aviso"></a>

## 23:05 · Aviso · `aviso`

Tramo 1 · La aurora · Base musical `foto`

**01** **Salón** — El tren frena despacio y se detiene en lo alto de un puerto de montaña. Suena un aviso por los altavoces.

**02** **Megafonía** — Señores pasajeros: por la tormenta solar, nos detenemos quince minutos en el mirador del Col de la Lyre. Pueden bajar a ver el cielo. Abríguense.

**03** **Salón** — Todo el mundo se pega a las ventanillas. Vale es la primera: aplasta la nariz contra el cristal.

**04** **Cecilia** — ¿Eso es una aurora? Parece una nube sucia.

**Cuaderno** — El tren paró quince minutos en el mirador del Col de la Lyre por la tormenta solar. Desde dentro, la aurora parecía una nube sucia.

<a id="esc-cuentos"></a>

## 23:05 · Cuentos del salón · `cuentos`

Tramo 1 · La aurora · Requiere [aviso](#esc-aviso) · Base musical `foto`

**01** **Salón** — Mientras esperan, el estudiante propone un juego: un cuento cada uno, de menos de un minuto. El que se pase, paga el chocolate.

**02** **Señor de la corona** — Había una vez un hombre que se durmió en un tren con una corona de papel. Fin. (Se vuelve a dormir.)  [Es war einmal ein Mann mit einer Papierkrone, der im Zug einschlief. Ende.] · _Plano de Herr Baumann._

**03** **Mary** — Había una vez una chica que arrancaba todas sus páginas. Una noche, en un tren, alguien le sujetó el papel. Fin. Bueno: página uno.  [Once there was a girl who tore out every page. One night, on a train, someone held the paper. The end. Well: page one.] · _Plano de Mary._

**04** **Vale** — ¡Había una vez un trompo que no sabía bailar hasta que le cantaron! Fin. ¡Te toca! · _Plano de Vale._

**05** `choose` · ¿Qué cuento cuentas? · `tale`

- El juego que no podía terminar
- El patio de mi abuelita
- Mi papá y la contraseña

**06** **Variantes**

- `tale` · El juego que no podía terminar → **Cecilia** — Había una vez un juego que me tuvo una semana en la misma pantalla. Lloré, me reí, lo apagué, lo volví a encender. El día que lo terminé, el chat se volvió loco.
- `tale` · El patio de mi abuelita → **Cecilia** — Había una vez una niña que cantaba en el patio de su abuela una canción que nunca terminaba. Y la abuela le preguntaba siempre: «¿Y luego?».
- `tale` · Mi papá y la contraseña → **Cecilia** — Había una vez un papá que quería «cuidar» la computadora de su hija. Fin. Bueno, no tiene fin. Sigue cuidándola.

**07** **Variantes**

- `tale` · El juego que no podía terminar → **Estudiante** — ¿Y la moraleja?
- `tale` · El patio de mi abuelita → **Vale** — ¡Como yo!
- `tale` · Mi papá y la contraseña → **Salón** — Se ríen todos. Hasta el señor de la corona, que dormía.

**08** **Variantes**

- `tale` · El juego que no podía terminar → **Cecilia** — En este canal siempre terminamos los juegos. Aunque cueste una semana y dos paquetes de pañuelos.
- `tale` · El patio de mi abuelita → **Cecilia** — Como tú. Ustedes dos se llevarían bien.
- `tale` · Mi papá y la contraseña → Se omite este turno.

**09** **Revisora** — (desde el piano, sin girarse) Buen cuento. Corto, como deben ser. · _Plano de Revisora._

**Cuaderno** — En el salón contamos un cuento cada uno.

<a id="esc-piano"></a>

## 23:05 · Piano · `piano`

Tramo 1 · La aurora · Base musical `foto`

**01** **Salón** — Al fondo hay un piano. La revisora se ha sentado delante, con el farol en el suelo, como quien tiene un rato libre.

**02** **Revisora** — ¿Sabe tocar? · _Plano de Revisora._

**03** **Cecilia** — Un poco. ¿Y usted? · _Plano de Revisora._

**04** **Revisora** — Antes cantaba. Ahora pico billetes. Me sé el principio de una. · _Plano de Revisora._

**05** `motif` · Suena `piano` · 10 s.

**06** **Cecilia** — Esa es mi canción. ¿Se la aprendió en el comedor? · _Plano de Revisora._

**07** **Revisora** — Hace mucho. ¿Y cómo sigue? · _Plano de Revisora._

**08** **Cecilia** — No sé. Ahí me paro siempre. · _Plano de Revisora._

**09** **Revisora** — Yo también. · _Plano de Revisora._

**10** **Cecilia** — ¿Y por qué no la siguió? · _Plano de Revisora._

**11** **Revisora** — Porque pensaba que lo que viniera después iba a ser peor que el principio. Y así se quedó: un principio muy bonito. · _Plano de Revisora._

**Cuaderno** — La revisora tocó mi canción en el piano, hasta donde yo llego. Antes cantaba. Nunca siguió la canción porque pensaba que lo que viniera después iba a ser peor que el principio.

<a id="esc-ventana"></a>

## 23:05 · Ventana con escarcha · `ventana`

Tramo 2 · La aurora · Requiere [aviso](#esc-aviso), [piano](#esc-piano) · Base musical `foto`

**01** **Ventana** — Cecilia frota el cristal con la manga. No sirve de nada: la escarcha está por fuera. Solo se ve una mancha rojiza encima de las montañas.

**02** **Cecilia** — Así no se ve nada. Habrá que salir.

**03** **Vale** — ¡Vamos afuera! ¡Mi mamá dice que sí! · _Plano de Vale._

**04** **Cecilia** — Voy por el abrigo. · _Plano de Vale._

**Cuaderno** — La ventana del salón estaba escarchada por fuera. Desde dentro, la aurora era una mancha gris. Para verla de verdad había que salir.

<a id="esc-llamada"></a>

## 23:05 · Llamada de Mateo · `llamada`

Tramo 2 · La aurora · Base musical `foto`

**01** **Móvil** — Llama Mateo. Se oye viento y gente que grita «¡ahí, ahí!».

**02** **Mateo** — ¿La estás viendo? Aquí en Sainte-Lyre todo el pueblo está en la calle.

**03** **Cecilia** — Desde el tren parece una nube sucia.

**04** **Mateo** — Porque la estás mirando con los ojos. Sácale una foto con la cámara de mi papá. Aguanta quieta tres segundos. Después me cuentas.

**05** **Cecilia** — Tres segundos. La paciencia no es mi mayor virtud.

**06** **Mateo** — Ya lo sé. Por eso te mandé una cámara que tarda.

**07** **Cecilia** — ¿Qué tiene de especial tu cámara?

**08** **Mateo** — Nada. Lo especial es esperar.

**Cuaderno** — Mateo me llamó desde Sainte-Lyre: todo el pueblo estaba en la calle. «Lo especial es esperar», dice.

<a id="esc-mirador"></a>

## 23:05 · Bajar al mirador · `mirador`

Tramo 3 · La aurora · Requiere [ventana](#esc-ventana), [llamada](#esc-llamada) · Base musical `puente`

**01** `walkFilm` · 70 s.

- 3 s · **Vale** — ¡Está blandita! ¡La nieve está blandita!
- 7 s · **Mamá de Vale** — Vale, los guantes. ¡Los guantes!
- 13 s · **Revisora** — Por aquí. Pisen donde piso yo, que debajo hay hielo.
- 20 s · **Mary** — Página dos, caminando por la nieve. Muy romántico. Muy tonto.  [Page two, walking in the snow. Very romantic. Very stupid.]
- 29 s · **Vale** — ¡El rey está despierto!
- 32 s · **Señor de la corona** — Para la aurora, sí.  [Für das Polarlicht, ja.]
- 35 s · **Cecilia** — ¿No dormía?
- 38 s · **Señor de la corona** — Duermo en todo lo que no importa. Para lo que importa, me despierto.  [Ich schlafe bei allem, was nicht wichtig ist. Für das Wichtige wache ich auf.]
- 45 s · **Señor de la corona** — Para el frío.  [Gegen die Kälte.]
- 48 s · **Estudiante** — (le ofrece el paquete) ¿Galleta? Están rotas, pero saben igual.
- 52 s · **Cecilia · Piensa** — Yo estoy despierta para todo. Hasta para lo que no importa.
- 59 s · **Cecilia · Piensa** — En Zúrich los miraba desde el andén, por la ventanilla. Ahora camino con ellos.

**02** `fx` · Orden interna, sin texto. `view=bridge` · `wind=true` · `track=puente`

**03** **Mirador** — Encima de las montañas hay un resplandor pálido, entre gris y rojo. Se mueve muy despacio, como una cortina.

**04** **Vale** — ¿Eso es? Yo pensé que iba a ser verde. · _Plano de Vale._

**05** **Cecilia** — Yo también. Vamos a probar con la cámara. · _Plano de Vale._

**06** `aurora` · Hacer 3 fotos. Mantener el disparador o Espacio 3 s por foto. Se conservan en orden.

**07** **Mirador** — Vale mira las fotos con la boca abierta. En el papel salen verdes y rosas que a simple vista no se veían.

**08** **Vale** — ¡Tu cámara es mágica! · _Plano de Vale._

**09** **Cecilia** — No es mágica. Es que estaba ahí todo el rato. · _Plano de Vale._

**10** **Vale** — ¡Ahora una contigo! Tú nunca sales en tus fotos. · _Plano de Vale._

**11** **Cecilia** — Yo soy la que hace las fotos. · _Plano de Vale._

**12** **Vale** — Por eso. · _Plano de Vale._

**13** `selfie` · Temporizador de 10 s. Correr o pulsar Espacio varias veces. El hielo resta avance. Bajo 31 % cae, desde 31 % llega a medias, desde 80 % llega a su sitio. Sin WebGL se usa la pose intermedia.

**14** **Variantes**

- `pose` · En el suelo → **Mirador** — En el papel salen Vale haciendo cuernitos, su mamá con los ojos cerrados, Mary despeinada y Cecilia en el suelo, riéndose. Detrás, al borde de la foto, una figura con un farol, medio transparente, como si se hubiera apartado justo a tiempo.
- `pose` · A medio llegar → **Mirador** — En el papel salen Vale haciendo cuernitos, su mamá con los ojos cerrados, Mary despeinada y Cecilia a medio llegar, riéndose. Detrás, al borde de la foto, una figura con un farol, medio transparente, como si se hubiera apartado justo a tiempo.
- `pose` · En su sitio → **Mirador** — En el papel salen Vale haciendo cuernitos, su mamá con los ojos cerrados, Mary despeinada y Cecilia en su sitio, riéndose. Detrás, al borde de la foto, una figura con un farol, medio transparente, como si se hubiera apartado justo a tiempo.

**15** **Cecilia** — Esta vez sí salgo. Y no de reflejo en una ventana.

**16** **Mirador** — El grupo se dispersa. Mary abre el cuaderno por la página tres y se lo tiende a Cecilia bajo la luz del móvil.

**17** **Mary** — Página tres. Te la quiero leer. Si la leo en voz alta, ya no la puedo arrancar.  [Page three. I want to read it to you. If I read it out loud, I can't tear it out.] · _Plano de Mary._

**18** **Mirador** — Cecilia sujeta el cuaderno abierto con la correa roja, como en el tren. Mary lee. · _Plano de Mary._

**19** **Página tres** — «Esta noche, en un tren, una chica que no conozco sujetó mi papel con la correa de su cámara.» · _Plano de Mary._

**20** **Página tres** — «No me dijo nada bonito. Se quedó y ya está.» · _Plano de Mary._

**21** **Página tres** — «En la página uno escribí: "Nadie en este tren sabe que tengo miedo".» · _Plano de Mary._

**22** **Página tres** — «Mentira. Ella lo sabía. Y se quedó igual.» · _Plano de Mary._

**23** `pause` · Silencio visual de 2 s.

**24** **Mary** — Está mala.  [It's bad.] · _Plano de Mary._

**25** **Cecilia** — (con los ojos brillantes, riéndose) Malísima. · _Plano de Mary._

**26** **Mary** — Mala vale.  [Bad is allowed.] · _Plano de Mary._

**27** **Cecilia** — En blanco, no. · _Plano de Mary._

**28** **Mary** — Te toca. ¿Cuántas notas de voz has borrado?  [Your turn. How many voice notes have you deleted?] · _Plano de Mary._

**29** **Cecilia** — … ¿Cómo sabes eso? · _Plano de Mary._

**30** **Mary** — Cuando me sujetabas el papel, se te encendió el móvil: «Notas de voz borradas: 12». Perdona. Soy escritora: leo todo lo que tengo delante.  [When you held my paper, your phone lit up: «Deleted voice notes: 12». Sorry. I'm a writer: I read everything in front of me.] · _Plano de Mary._

**31** **Cecilia** — Doce. · _Plano de Mary._

**32** **Mary** — Doce páginas en blanco.  [Twelve blank pages.] · _Plano de Mary._

**33** **Cecilia** — No es lo mismo. · _Plano de Mary._

**34** **Mary** — Es exactamente lo mismo.  [It's exactly the same.] · _Plano de Mary._

**35** **Mary** — La próxima no la borres. Aunque salga mala.  [Don't delete the next one. Even if it's bad.] · _Plano de Mary._

**36** `pagePhoto` · La tercera página de Mary. Se puede seguir sin foto. Si se fotografía, se usa la primera aurora o la foto de grupo de respaldo.

**Cuaderno** — Tres fotos de la aurora. A simple vista era una nube gris. En el papel salieron verdes y rosas. En la foto de grupo aparezco yo. Mary me leyó su página tres. Escribió que yo sabía que tenía miedo y me quedé igual. Me preguntó cuántas notas de voz había borrado: doce. "Doce páginas en blanco." La próxima no la borro.

<a id="esc-tren"></a>

## 23:05 · Volver al tren · `tren`

Tramo 3 · La aurora · Requiere [mirador](#esc-mirador) · Objetivo del capítulo · Base musical `puente`

**01** **Mirador** — Suena el silbato. Los pasajeros suben corriendo. Cecilia sigue con la cámara en la mano, mirando el cielo.

**02** `choose` · El tren está a punto de salir. · `rest`

- Sacar una foto más
- Correr al tren

**03** **Variantes**

- `rest` · Sacar una foto más → **Mirador** — Cecilia levanta la cámara otra vez. Detrás de ella, la revisora alza el farol en rojo. El maquinista espera.
- `rest` · Correr al tren → **Mirador** — Cecilia corre por el andén helado. La revisora alza el farol en rojo para que el maquinista la espere.

**04** `fx` · Orden interna, sin texto. `wind=true`

**05** **Mirador** — Una ráfaga le arranca a Cecilia la bufanda roja y se la lleva por el andén, hacia la oscuridad. No hay tiempo de ir a buscarla.

**06** **Revisora** — ¡Suba, Ceci…! Suba, señorita, que se me congela el brazo. · _Plano de Revisora._

**07** **Cecilia** — ¿Cómo sabe mi nombre? · _Plano de Revisora._

**08** **Revisora** — Lo pone en su billete. · _Plano de Revisora._

**09** `fx` · Orden interna, sin texto. `view=coach` · `wind=false` · `speed=1` · `track=anden`

**10** **Coche** — Herr Baumann ya está dormido otra vez antes de que el tren arranque. La corona, en su sitio.

**11** **Coche 01** — El tren arranca. Cecilia vuelve a su asiento, el 11. La revisora quita la tarjeta de «Reservado» del 12 y se sienta. En dos minutos se queda dormida con la gorra sobre la cara.

**12** **Cecilia** — Así que la del 12 era usted. Llegó cansada. Le guardé el sitio.

**13** **Coche 01** — La revisora tiembla un poco. Cecilia se quita el abrigo y se lo echa encima.

**14** **Coche 01** — Del bolsillo de la revisora asoma un billete viejo, amarillento. «Zúrich → Sainte-Lyre · 24.12 · Asiento 11». En una esquina, una sandía a lápiz. Tres agujeritos en lugar de pepitas. El año y el nombre están borrados por el roce.

**15** **Cecilia** — Asiento 11. Es el mío.

**16** **Coche 01** — Cecilia lo vuelve a meter en el bolsillo, sin despertarla. Ya falta poco.

**Cuaderno** — La revisora paró el tren con el farol rojo para esperarme y se le escapó mi nombre. Se durmió en el 12, el asiento reservado. En su bolsillo llevaba un billete viejo del asiento 11, con mi sandía de tres pepitas. El viento se llevó mi bufanda roja.

<a id="esc-despedidas"></a>

## 23:30 · Les Sapins · `despedidas`

Secuencia automática · El último tramo · Requiere [tren](#esc-tren) · Base musical `sin pista de fondo`

**01** **Megafonía** — Les Sapins. Correspondencia para Ginebra.

**02** **Coche 01** — El tren frena. Mary se pone el abrigo. La mamá de Vale baja la maleta.

**03** **Mary** — El lunes leo la página tres en el taller. Si me tiembla la voz, pienso en tu correa.  [On Monday I read page three at the workshop. If my voice shakes, I'll think of your strap.] · _Plano de Mary._

**04** **Cecilia** — Mala vale. · _Plano de Mary._

**05** **Mary** — En blanco, no.  [Blank isn't.] · _Plano de Mary._

**06** **Les Sapins** — Mary baja. Desde el andén levanta el cuaderno, como un brindis. · _Plano de Mary._

**07** **Vale** — (tirando de la manga de Cecilia) ¿Me la cantas entera algún día? · _Plano de Vale._

**08** **Cecilia** — Te la canto entera. Prometido. · _Plano de Vale._

**09** **Vale** — (se acerca y baja la voz, muy seria) Te digo un secreto. En el túnel, la señora del farol me abrazaba y me cantaba tu canción bajito. · _Plano de Vale._

**10** **Cecilia** — Sí, me la tocó en el piano. Dice que se la sabe desde hace mucho. · _Plano de Vale._

**11** **Vale** — No es eso. Me dijo que su abuelita le preguntaba siempre: «¿Y luego?». Como yo. · _Plano de Vale._

**12** **Cecilia · Piensa** — «¿Y luego, hijita?». Eso me decía la mía. · _Plano de Vale._

**13** **Mamá de Vale** — ¡Vale, que se va el tren! · _Plano de Mamá de Vale._

**14** **Vale** — (ya en la puerta) ¡Y luego qué! ¡Nunca dice el luego! · _Plano de Vale._

**15** **Les Sapins** — Las puertas se cierran. Vale pega la nariz al cristal desde el andén. El tren arranca. · _Plano de Vale._

**Cuaderno** — Mary y Vale se bajaron en Les Sapins. Vale me dijo un secreto: la abuelita de la revisora también le preguntaba «¿Y luego?». Como la mía.

<a id="esc-leyenda"></a>

## 23:30 · La leyenda · `leyenda`

Secuencia automática · El último tramo · Requiere [despedidas](#esc-despedidas) · Base musical `sin pista de fondo`

**01** **Coche 01** — Solo quedan tres personas en el tren: Cecilia; la revisora, dormida en el 12 con la gorra sobre la cara; y Herr Baumann, en el asiento de enfrente, con su corona.

**02** **Cecilia · Piensa** — «Para lo que importa, me despierto.» Lo dijo en el mirador.

**03** **Señor de la corona** — Usted quiere preguntarme algo.  [Sie möchten mich etwas fragen.]

**04** **Cecilia** — ¿Conoce a la revisora?

**05** **Señor de la corona** — Cuarenta Nochebuenas en este tren. Siempre una revisora con farol. Nunca la misma cara.  [Vierzig Heiligabende in diesem Zug. Immer eine Schaffnerin mit Laterne. Nie dasselbe Gesicht.]

**06** **Señor de la corona** — En Sainte-Lyre se cuenta que viene de una Navidad que todavía no ha pasado. Acompaña a quien está a punto de bajarse antes de tiempo.  [In Sainte-Lyre erzählt man, dass sie aus einer Weihnacht kommt, die noch nicht war. Sie begleitet den, der zu früh aussteigen will.]

**07** **Señor de la corona** — Tiene la misma cara que usted, con más años. No viene a asustarla. Viene a darle la mano.  [Sie hat Ihr Gesicht, nur älter. Sie kommt nicht, um Ihnen Angst zu machen. Sie reicht Ihnen die Hand.]

**08** **Señor de la corona** — Llega hasta Sainte-Lyre, mira el andén desde la puerta y nunca baja. Se sabe el viaje de memoria. Cada curva.  [Sie fährt bis Sainte-Lyre, schaut von der Tür auf den Bahnsteig und steigt nie aus. Sie kennt die Strecke auswendig. Jede Kurve.]

**09** **Cecilia** — ¿Y si un año baja?

**10** **Señor de la corona** — Entonces ya no hace falta. Y se va contenta.  [Dann wird sie nicht mehr gebraucht. Und geht glücklich.]

**11** **Cecilia** — ¿Contenta?

**12** **Señor de la corona** — Es lo único que quería.  [Das war alles, was sie wollte.]

**13** **Cecilia** — Es un cuento de pueblo.

**14** **Señor de la corona** — (se acomoda la corona) Claro. Los cuentos de pueblo también pasan.  [Natürlich. Auch Dorfgeschichten werden wahr.]

**15** **Coche 01** — Se vuelve a dormir. En dos segundos ronca.

**16** **Cecilia · Piensa** — No, el cerdito se durmió de nuevo.

**17** **Cecilia · Piensa** — «Me sé este viaje de memoria», me dijo en el comedor. Y lo primero que me dijo al subir fue: «Que nadie se quede en el andén».

**Cuaderno** — Herr Baumann dice que en Nochebuena viaja una revisora de más, que viene de una Navidad que todavía no ha pasado. Dice que tiene mi cara, con más años, y que no viene a asustarme.

<a id="esc-cabos"></a>

## 23:30 · Atar cabos · `cabos`

Secuencia automática · El último tramo · Requiere [leyenda](#esc-leyenda) · Base musical `cabos`

**01** `threads` · Emparejar Ella y Yo. La octava pareja depende de panetonSolved.

- Una sandía de tres pepitas tatuada en la muñeca ↔ Así marcaba mis cuadernos de niña
- Un billete viejo · Zúrich → Sainte-Lyre · 24.12 · Asiento 11 ↔ Mi asiento es el 11
- Gafas redondas y finas en el reflejo ↔ Las mías
- «Qué sol hacía ese verano», al ver la foto ↔ La foto del último verano en el barrio
- Se le escapó «Ceci» ↔ Así me llama Mateo
- Toca mi canción en el piano y se para en el mismo sitio ↔ Yo también me paro ahí
- Su abuelita le preguntaba siempre «¿Y luego?» (Vale) ↔ La mía también
- Aparta las frutitas verdes del panetón ↔ Yo también

**02** `quiz` · ¿Quién es la revisora?

- La mamá de Mateo
- Yo, dentro de muchos años. La que sería si me bajo. ✓
- Inés, que volvió al tren

Pista — Mira los hilos. Todos van al mismo sitio. Y acuérdate de la leyenda.

**03** **Cecilia** — (cierra el cuaderno de golpe) No.

**04** **Cecilia** — No puede ser.

**05** **Cecilia · Piensa** — Lo pienso una vez. Dos. Tres. Y los hilos siguen yendo al mismo sitio.

**06** **Cecilia · Piensa** — Me va a tocar preguntárselo a ella.

**Cuaderno** — Até cabos. No lo voy a escribir porque es imposible. Pero los hilos van todos al mismo sitio.

<a id="esc-reflejo"></a>

## 23:30 · El reflejo · `reflejo`

Secuencia automática · El último tramo · Requiere [cabos](#esc-cabos) · Objetivo del capítulo · Base musical `sin pista de fondo`

**01** **Coche 01** — En el reflejo, la revisora se despierta. No sabe que la miran. Se quita la gorra y se alisa el pelo: gris, casi blanco, con la misma raya al lado.

**02** **Coche 01** — Mira por la ventanilla y, muy bajito, tararea.

**03** `motif` · Suena `old` · 10 s.

**04** `pause` · Silencio visual de 3 s.

**05** **Cristal** — En el cristal, las miradas se cruzan.

**06** **Cecilia** — (sin girarse, al reflejo) ¿Su abuelita también le preguntaba «¿y luego?»?

**07** `pause` · Silencio visual de 2 s.

**08** **Revisora** — Todas las tardes. En el patio.

**09** **Cecilia** — ¿Y el final?

**10** **Revisora** — Nunca me lo supe.

**11** **Cristal** — La revisora se pone la gorra y se levanta. Coge el farol.

**12** **Cecilia** — (se gira) Espere. Usted es…

**13** **Revisora** — (sin mirarla, la voz rota) Aquí no puedo.

**14** **Revisora** — En el andén.

**15** **Coche 01** — Se va hacia la cabina. El farol, en ámbar, se aleja por el pasillo.

**16** **Megafonía** — Próxima y última parada: Sainte-Lyre.

**17** **Señor de la corona** — (dormido, hacia el pasillo por donde se fue la revisora) Este año bájese.  [Dieses Jahr steigen Sie aus.]

**Cuaderno** — La revisora tararea mi canción. A ella también le preguntaban «¿Y luego?» en el patio. Dijo: "Aquí no puedo. En el andén."

<a id="esc-llegada"></a>

## 23:58 · Última parada · `llegada`

Entrada automática · Sainte-Lyre · Base musical `vuelta`

**01** **Megafonía** — Sainte-Lyre. Fin de trayecto. Feliz Navidad.

**02** **Cecilia · Piensa** — Ya no quedan paradas donde bajarse antes.

**03** `pause` · Silencio visual de 4 s.

**04** **Coche 01** — La revisora ha vuelto. Está junto a la puerta, mirando el andén. Le caen lágrimas.

**05** **Cecilia** — ¿Está bien?

**06** **Revisora** — Sí. Es que yo nunca llegué a ver esto: alguien esperando en ese banco.

**07** **Cecilia** — La sandía… Será tonto.

**08** **Cecilia · Piensa** — A veces tardaba un poquito más en cerrar el directo, esperando a que apareciera esa sandía.

**09** `steps` · 6 s.

**Cuaderno** — Mateo me esperaba en el andén con la sandía del chat dibujada en un cartón.

<a id="esc-amigo"></a>

## 23:58 · Mateo · `amigo`

Secuencia automática · Sainte-Lyre · Base musical `vuelta`

**01** **Sainte-Lyre · 41 habitantes** — El tren se detiene. Sobre las montañas todavía queda un poco de aurora. En el andén, un hombre con gorro de lana levanta en una mano un cartón con una sandía dibujada y, en la otra, un panetón, como si fuera un trofeo.

**02** **Mateo** — ¡Ceci!

**03** `pause` · Silencio visual de 2 s.

**04** **Cecilia** — Llegaste tres horas antes.

**05** **Mateo** — Tres horas y cuarto.

**06** **Mateo** — En ese banco. Me sé de memoria cuántas tablas tiene.

**07** **Mateo** — ¿Sacaste fotos?

**08** **Cecilia** — En el mirador saqué tres de la aurora y una de grupo. Mira. Desde el tren parecía una nube sucia.

**09** **Mateo** — ¿Ves? Te lo dije. Lo especial es esperar.

**10** **Cecilia** — Oye, esa sandía es para despedirse.

**11** **Mateo** — Hoy es para darte la bienvenida.

**12** **Andén** — No hace falta ensayar nada. Ni los diez minutos de calentamiento. Se abrazan. El panetón queda un poco aplastado.

**13** **Mateo** — Te prometí contarte algo aquí, en el andén. Hace un mes estaba cerrando el taller de mi papá. Para siempre. Ya había vendido las herramientas.

**14** **Mateo** — Tenía tu directo puesto. Se te colgó el juego y, mientras cargaba, tarareaste el principio de una canción sin darte cuenta.

**15** **Mateo** — Era la del banco del barrio. La última tarde. Me la estabas cantando cuando mi mamá me llamó desde el taxi.

**16** **Mateo** — Te cortaste justo antes del final. Y yo me pasé quince años preguntándome cómo seguía.

**17** `pause` · Silencio visual de 3 s.

**18** **Cecilia** — Ahí me paro siempre.

**19** **Mateo** — Ya lo sé. Esa noche me quedé en el taller e hice un cilindro con ese principio. Al día siguiente volví a abrir.

**20** **Cecilia** — ¿Por media canción?

**21** **Mateo** — Por media canción tuya. Y deja de decir «no es para tanto», que te veo venir.

**22** **Mateo** — Oye. La señora del farol bajó antes que tú. Se sentó en mi banco, dejó una bufanda roja al lado y me pidió que te dijera que te guardaba sitio.

**23** **Mateo** — ¿La conoces?

**24** **Cecilia** — (mirando el banco) Creo que sí.

**25** **Mateo** — Ve. Yo caliento el panetón. Bueno, lo desaplasto.

**26** `steps` · 40 s de avance efectivo. Al final, «Que personne ne reste sur le quai. / Que nadie se quede en el andén.» Pulsar «Sentarse a su lado».

- 0 s · **Cecilia · Piensa** — Si es la de la leyenda, ¿qué se le dice a la que serías?
- 13 s · **Cecilia · Piensa** — Si no lo es, voy a quedar fatal.
- 27 s · **Cecilia · Piensa** — Pasitos pequeños.

**Cuaderno** — Hace un mes, Mateo oyó media canción en mi directo y volvió a abrir el taller de su papá.

<a id="esc-banco"></a>

## 23:58 · El banco · `banco`

Secuencia automática · Sainte-Lyre · Requiere [amigo](#esc-amigo) · Base musical `llegada`

**01** **Banco** — Cecilia se sienta. Entre las dos, guardando el sitio, está su bufanda roja: la que se le voló en el mirador. Hace un frío que corta: Cecilia echa vaho al respirar. La revisora, no.

**02** `pause` · Silencio visual de 3 s.

**03** **Revisora** — (sin mirarla, a las vías) Una Nochebuena, hace muchos años, alguien me esperó aquí. En este banco. Hasta el último tren.

**04** **Revisora** — Yo no llegué.

**05** `reveal` · La revisora se gira. Bajo la luz del andén, las mismas gafas, la raya del pelo, la misma sonrisa torcida.

**06** **Cecilia** — Las gafas. Los lunares. La sandía. Las frutitas verdes… Pensé que eras yo.

**07** **Revisora** — Casi. Soy la que se bajó en la cuarta parada. Lo que serías tú si esta noche hubieras tomado el tren de vuelta a Zúrich.

**08** **Variantes**

- `stay` · Bajar al andén → **Cecilia** — Yo también bajé. Pero volví a subir.
- `stay` · Quedarse o agotar el tiempo → **Cecilia** — Yo me quedé en mi asiento.

**09** **Revisora** — Ya. Desde aquí me tienes que contar tú cómo sigue.

**10** **Cecilia** — ¿Y quién te esperaba?

**11** **Revisora** — Alguien muy parecido a tu Mateo. El nombre da igual: el banco es el mismo.

**12** **Cecilia** — ¿Por qué te bajaste?

**13** **Variantes**

- `stay` · Bajar al andén → **Revisora** — Por lo mismo que tú. Por si llegaba y no era suficiente.
- `stay` · Quedarse o agotar el tiempo → **Revisora** — Me dio miedo que, después de esperarme tanto, me viera bajar y pensara «¿eso era todo?».

**14** **Revisora** — Me esperó muchas Navidades. Yo siempre decía «el año que viene».

**15** **Revisora** — Hasta que un año ya no hubo nadie en el banco.

**16** `pause` · Silencio visual de 3 s.

**17** **Cecilia** — ¿Por qué no me lo dijiste en el tren?

**18** **Revisora** — Si te lo decía, ibas a llegar por miedo a ser yo. Y el miedo te puede hacer quedarte en el tren, pero no te hace querer llegar.

**19** **Revisora** — Tenías que querer llegar tú.

**20** **Cecilia** — ¿Quién te ayudó a subir aquella noche?

**21** **Revisora** — Nadie. Me resbalé en el estribo. Me acuerdo de lo que me dolió la rodilla. Por eso esta vez te di la mano.

**22** **Cecilia** — (saca la foto de grupo) Mira tu manga. Se ven las luces del pueblo a través de ella.

**23** **Revisora** — Pensé que me había apartado a tiempo.

**24** **Cecilia** — En el piano dijiste que antes cantabas. ¿Por qué lo dejaste?

**25** **Revisora** — Un día dejé de encender la cámara «para descansar». Pensé que nadie lo iba a notar.

**26** **Revisora** — Me equivoqué. Pero eso lo supe tarde.

**27** **Cecilia** — Herr Baumann dice que vienes de una Navidad que todavía no ha pasado.

**28** **Revisora** — La tuya, dentro de muchos años, si hubieras vuelto a Zúrich. Pero estás aquí, Ceci.

**29** **Revisora** — Por eso me sé este viaje de memoria. Y por eso las frutitas verdes. Lo siento: eso no se quita con los años.

**30** **Revisora** — ¿Y tú? En Zúrich te preguntabas para qué habías subido. ¿Ya lo sabes?

**31** **Cecilia** — Pensé que me haría bien. Salir un poco.

**32** **Revisora** — ¿Y te hizo bien?

**33** **Cecilia** — Todavía no lo sé.

**34** **Revisora** — No hacía falta saber por qué subías. A veces una sube para averiguarlo.

**35** **Revisora** — Enséñame las de la aurora.

**36** **Banco** — Cecilia le da las fotos de la aurora. La mujer las mira despacio, una por una, como quien ve un cielo por primera vez.

**37** **Revisora** — Desde el tren era una nube sucia. Hubo que bajar, quedarse quieta y esperar. Y mira todo lo que había.

**38** **Revisora** — Contigo pasa igual. Esta noche Inés vio tu memoria. Vale, tu voz. Mary, que te quedaste a su lado. Y Mateo volvió a abrir un taller por media canción tuya.

**39** **Banco** — La revisora le devuelve las fotos. Cecilia le vuelve a poner una en la mano: la más verde.

**40** **Cecilia** — Quédatela. Gracias por lo del estribo. Y por lo del balcón. Y por todo.

**41** **Revisora** — (la mira, incómoda) No es para tanto.

**42** **Cecilia** — Sí es para tanto.

**43** `pause` · Silencio visual de 2 s.

**44** **Banco** — Las dos se oyen. Se les escapa la misma risa, por la nariz.

**45** **Revisora** — Así que eso es lo que se oye desde fuera.

**46** **Cecilia** — Me lo dijo Inés en el coche 01. Te lo paso.

**47** **Variantes**

- `caption` · Enviarlo así → **Revisora** — En el tren le escribiste a Mateo pidiendo perdón por no traer la canción. Yo también escribí que había habido un problema con los trenes. La diferencia es que tú viniste igual.
- `caption` · Borrarlo y escribir «Ya voy» → **Revisora** — En el tren borraste el «perdón» y le escribiste «ya voy». Yo escribí que había habido un problema con los trenes. Tardé toda la vida en aprender lo que tú hiciste en un minuto.

**48** **Cecilia** — ¿Y en el asiento 12? ¿De verdad estabas dormida?

**49** **Revisora** — Había ensayado un discurso para ti. Se me olvidó entero y me hice la dormida.

**50** **Revisora** — Y tú me guardaste el sitio. En todos estos años, nadie me lo había guardado.

**51** **Banco** — La revisora saca del bolsillo el billete viejo del asiento 11 y se lo da. Con la luz del andén, por fin se lee el nombre que el roce había borrado: «ODENHT».

**52** **Cecilia** — Odenht. Lo pone en tu billete.

**53** **Revisora** — (se ríe por la nariz) Eso te lo dije yo en el mirador. Hacía muchísimos años que nadie lo decía en voz alta.

**54** **Revisora** — Ponlo junto al tuyo. El mío nunca llegó a Sainte-Lyre. Que llegue con el tuyo.

**55** **Variantes**

- `tale` · El juego que no podía terminar → **Revisora** — Cuando contaste lo de aquella pantalla, pensé en mí. Yo me quedé toda la vida en la misma.
- `tale` · El patio de mi abuelita → **Revisora** — En el salón, cuando contaste lo del patio, me acordé de su «¿y luego?». Lo sigue preguntando, ¿sabes? Nunca se cansa.
- `tale` · Mi papá y la contraseña → **Revisora** — Me gustó el cuento de tu papá. A mí también me «cuidaba» la computadora.

**56** **Revisora** — ¿Sabes lo que más me ha gustado? Cuando tu abuelita me dijo «cuídemela». Se me había olvidado lo bonito que lo dice.

**57** **Cecilia** — ¿Y tú? ¿Alguna vez habías pisado este andén?

**58** `fx` · Orden interna, sin texto. `track=null`

**59** **Revisora** — Hasta esta noche, no.

**60** `pause` · Silencio visual de 2 s.

**61** **Cecilia** — Entonces ven al taller. Mateo hizo panetón para tres. Bueno, lo compró.

**62** **Revisora** — ¿Yo? ¿Con este uniforme?

**63** **Cecilia** — Esta vez invita él. Hay que dejarse invitar.

**64** **Banco** — Antes de levantarse, la revisora saca un último sobre. No tiene sello ni nombre, solo «Sainte-Lyre · Andén», con letra de muchacha. Lo deja en el banco, debajo de la placa.

**65** **Revisora** — La escribí hace muchos años y nunca la mandé. Empieza así: «No hubo ningún problema con los trenes».

**66** **Banco** — A las dos se les escapa la misma sonrisa torcida. La revisora recoge la bufanda roja del banco y se la pone a Cecilia.

**67** **Revisora** — Se te voló en el mirador. Alguien tenía que recogerla.

**Cuaderno** — La revisora es la que sería yo si me bajaba antes de tiempo: un fantasma de una Navidad que todavía no ha pasado. Alguien muy parecido a Mateo la esperó en este banco hasta el último tren. Su nombre estaba en su billete viejo: Odenht. Esta noche pisó el andén de Sainte-Lyre por primera vez. Le regalé la foto más verde de la aurora. La invité a venir con nosotros.

<a id="esc-calle"></a>

## 23:58 · Camino al taller · `calle`

Secuencia automática · Sainte-Lyre · Requiere [banco](#esc-banco) · Base musical `sin pista de fondo`

**01** `street` · 40 s.

- 2 s · **Vecina** — (desde la puerta de la panadería) ¡Mateo! ¿Es ella? ¿La de la canción?
- 6 s · **Mateo** — Es ella.
- 9 s · **Cecilia** — ¿«La de la canción»? ¿Qué les contaste?
- 13 s · **Mateo** — Nada. Que venía alguien. Este pueblo tiene cuarenta y un habitantes: no hace falta contar nada.
- 21 s · **Nieta** — ¿Te la quitaste?  [Hast du sie abgenommen?]
- 24 s · **Señor de la corona** — Ni un milímetro.  [Keinen Millimeter.]
- 27 s · **Cecilia · Piensa** — Ni un milímetro. Yo también tengo una promesa pendiente: cantarle a mi abuelita la canción entera.
- 34 s · **Revisora** — (sin que la oigan, mirando el escaparate) Así que era aquí.

**Cuaderno** — La revisora se quedó un momento mirando el taller desde la calle.

<a id="esc-caja"></a>

## 23:58 · La caja de música · `caja`

Secuencia automática · Sainte-Lyre · Requiere [calle](#esc-calle) · Objetivo del capítulo · Base musical `sin pista de fondo`

**01** **Taller** — Huele a madera y a aceite. Una estufa de leña, una mesa de trabajo, un reloj de pared.

**02** **Taller** — En la pared, las siluetas pintadas de herramientas que ya no están. Las vendió. Solo han vuelto unas pocas, colgadas en su sitio.

**03** **Taller** — Clavada encima de la mesa, la misma foto que estaba en la funda de la cámara: dos niños en un banco, con los ojos entrecerrados por el sol.

**04** **Taller** — En una estantería, una fila de cilindros de latón. Cecilia cuenta: treinta.

**05** **Taller** — En un cajón entreabierto, una flauta dulce de colegio. En un trozo de cinta adhesiva, con letra de niño: «MATEO · 4.º B».

**06** **Cecilia** — ¡La tetera!

**07** **Mateo** — Tetera afinada. Hay diferencia.

**08** **Mateo** — (señala la foto clavada) Ese verano me ganaste al Mario Kart con Wario. Todavía no lo entiendo.

**09** **Cecilia** — Wario no se explica. Se respeta.

**10** **Mateo** — Y encontraste todos los Poes del Zelda. Yo ni uno, y eso que me los señalabas en la pantalla.

**11** **Cecilia** — Con el dedo. Pegado al vidrio.

**12** **Taller** — Al lado, envuelto en un pañuelo, un zumbayllu viejo con la pintura gastada.

**13** **Cecilia** — ¿Es el de tu abuelo?

**14** **Mateo** — El mismo. No lo hago bailar desde aquel banco del barrio.

**15** **Cecilia** — ¿Y los treinta cilindros de la estantería?

**16** **Mateo** — Intenté terminarla yo. Treinta veces.

**17** **Mateo** — Ninguna sonaba a ti.

**18** **Mateo** — De chico quería ser músico. ¿Te acuerdas? Yo iba a tocar y tú ibas a cantar.

**19** **Mateo** — Luego llegué aquí. No entendía a nadie. Guardé la flauta en el cajón y no la volví a sacar.

**20** **Mateo** — Mi papá arreglaba cajas de música. Un día me sentó en esta mesa y me dijo: «Si no te sale cantar, haz que las cosas canten».

**21** **Mateo** — Así que me quedé con eso.

**22** **Cecilia** — ¿Y dónde te paraste tú?

**23** `pause` · Silencio visual de 2 s.

**24** **Mateo** — En el taxi.

**25** **Mateo** — (con una media sonrisa) Bueno. Tú en una nota y yo en un taxi. Cada uno se para donde puede.

**26** `pause` · Silencio visual de 3 s.

**27** **Cecilia · Piensa** — Doce notas de voz borradas. Treinta cilindros. Una flauta en un cajón. Llevábamos quince años parados en el mismo sitio, cada uno en un país.

**28** **Taller** — En el escaparate, una caja de nogal con un cilindro de latón. Mateo le da cuerda.

**29** `motif` · Suena `box` · 10 s.

**30** `pause` · Silencio visual de 3 s.

**31** **Mateo** — Y aquí se traba. Bueno, no se traba. Es que la canción se acaba ahí. El final no existe todavía.

**32** **Mateo** — Por eso no te la podía mandar en video. La caja también se para ahí. Le faltabas tú.

**33** **Taller** — La revisora se sienta junto a la estufa, con la gorra en las rodillas. Mateo descuelga una guitarra y se la da a Cecilia.

**34** **Mateo** — La afiné ayer. Por si acaso.

**35** **Mateo** — ¿Sabes que nunca me dijiste que la canción era de mi trompo?

**36** **Cecilia** — Se llama «Gira, gira, zumbayllu». Era bastante obvio.

**37** **Mateo** — Tenía once años. Pensé que tenías buen gusto para los trompos.

**38** `block` · Primer intento. A los 12 s aparece «Mala vale. En blanco, no.». «Otra vez» activa el temblor y el segundo intento, que se corta a los 9,15 s.

**39** **Cecilia** — No puedo. Siempre aquí. Siempre en el mismo sitio.

**40** **Cecilia** — Mejor otro día. Total, no es para…

**41** `signal` · 3 s · Cecilia levanta la vista. La revisora sostiene el farol en rojo.

**42** **Revisora** — Yo también decía «mejor otro día».

**43** `pause` · Silencio visual de 3 s.

**44** **Revisora** — Me pasé la vida esperando ese día, Ceci.

**45** `tears` · Taller desenfocado durante 3 s. «Cecilia se tapa la cara. Llora. Nadie le dice que no llore.»

**46** **Taller** — Mateo deja su móvil encima de la mesa, boca arriba, delante de Cecilia.

**47** **Mateo** — No te enojes.

**48** **Mateo** — Hace una hora escribí en el grupo de los Thendones que esta noche llegabas. Y que a lo mejor cantabas.

**49** `flood` · Mensajes en orden de llegada.

- **Un Thendon** — 🍉
- **Otra Thendon** — Aquí estamos.
- **Un Thendon** — Sin prisa, Thendo. Te esperamos.
- **Otra Thendon** — Gracias por cada directo. Hasta los de tres personas. Sobre todo esos.
- **Un Thendon** — Gracias por acordarte de mi nombre desde el segundo día.
- **Otra Thendon** — Me acompañaste en el peor año de mi vida y ni lo sabías.
- **Un Thendon** — Lloraste con GRIS, con Before Your Eyes y hasta con Minecraft. Y al día siguiente volviste.
- **Otra Thendon** — De todas las veces que te caíste en Celeste, no nos acordamos de ninguna. Nos acordamos de la cima.
- **Otra Thendon** — Tu video de hoy ya lo vi. El de mañana también lo voy a ver.
- **Un Thendon** — Eres igual en directo que fuera. Eso no se encuentra en cualquier parte.
- **Otra Thendon** — Gracias por parar el directo cada vez que te llama tu abuelita. Nos enseñaste algo con eso.
- **Un Thendon** — ¿Cómo va el gimnasio? Primero canta y luego nos cuentas.
- **Otra Thendon** — Pasitos pequeños. Vamos contigo.
- **Un Thendon** — En este canal siempre terminamos los juegos.
- **Otra Thendon** — En este canal siempre terminamos los juegos.
- **Un Thendon** — En este canal siempre terminamos los juegos.

**50** **Cecilia** — (riendo y llorando a la vez) Me están usando mi propia frase.

**51** **Mateo** — Es que es buena.

**52** **Cecilia** — No es para…

**53** `pause` · Silencio visual de 2 s.

**54** **Cecilia** — … Gracias.

**55** **Cecilia** — No vine a traer una canción terminada. Vine a que me encontraran.

**56** `signal` · 3 s · En las manos de la revisora, la luz cambia a verde.

**57** **Cecilia** — Una niña me dijo hoy que todas las canciones tienen luego.

**58** **Mateo** — Pues no lo pienses. Si suena rara, la dejamos rara.

**59** **Taller** — Mateo desenvuelve el zumbayllu de su abuelo. Le enrolla la cuerda despacio, como si se acordara con las manos.

**60** **Mateo** — ¿Como antes?

**61** **Cecilia** — Como antes.

**62** **Taller** — Mateo lanza el trompo sobre la mesa. Baila. Zumba.

**63** **Cecilia** — Espera. Puedo ver el dibujo de la silla a través de tu abrigo.

**64** **Revisora** — No mires la silla, Ceci. Mírame a mí. Todavía estoy aquí.

**65** **Cecilia** — En la foto era solo la manga…

**66** `pause` · Silencio visual de 2 s.

**67** **Cecilia** — ¿Te quedas a escucharla entera?

**68** **Revisora** — Hasta la última nota. Te lo prometo.

**69** **Cecilia · Piensa** — Cierro los ojos. Como en el túnel: a oscuras es más fácil.

**70** **Taller** — Faltan segundos para las doce. Cecilia cierra los ojos. La revisora marca el compás con los dedos sobre la gorra.

**71** `compose` · El luego. Elegir un camino y cuatro notas para «y no / estaba / sola en el / frío». Valores MIDI disponibles por camino.

- Volver a casa · 59, 62, 66, 69, 71
- Abrir la ventana · 57, 61, 62, 64, 66, 69
- Dejar la puerta abierta · 55, 59, 62, 64, 66, 69

**72** `complete` · Gira, gira · 35 s de música. Las cuatro notas de la última frase son las de la partida.

- 0 s · Gira, gira, zumbayllu,
- 4 s · lleva mi voz por el río,
- 8 s · súbela al tren de la nieve,
- 12 s · que yo no conozco el frío…
- 16 s · Gira, gira, zumbayllu, — Mateo hace los coros. Desafina. No para.
- 20 s · ya llegó mi voz al río; — Mateo levanta la cámara de su papá y dispara sin hacer ruido. En el revelado, la silla junto a la estufa ya está vacía.
- 24 s · me bajé del tren de nieve — Mateo baja la cámara. La revisora toma aire con Cecilia.
- 28 s · y no estaba sola en el frío. — Odenht canta el último verso con ella.

A los 10 s, en «tren», la canción se corta donde se cortaban las notas de voz. Se retiran la letra y los recuerdos. Queda el zumbido del trompo. A los 3 s aparece «¿Y luego, hijita?» sin voz.

Con la pregunta se deshiela la ventana del taller. Detrás no está la calle: es el patio, a las seis de la tarde, con la ropa tendida, la cocina encendida, una radio y una niña de espaldas con un trompo.

«Mantén pulsado para seguir cantando». Mantener el botón, Espacio, Intro o ↑ durante 4,6 s (1,8 s sin 3D). Mientras tanto, la luz del patio cruza la mesa hasta las manos de Cecilia. Al soltar retrocede poco a poco. Cuando canta, vuelve la nieve. La canción continúa desde el corte. Se oyen doce campanadas, una cada 1,9 s.

Recuerdos antes y después del corte. Las fotos de la aurora ocupan los segundos 12 y 14. Entre el 10 y el 12 sigue la ventana.

- Inés — «Esa cosa inútil me acaba de salvar.»
- Vale — «Lo bonito de esconderse es que te encuentren.»
- Mary — «Mala vale. En blanco, no.»
- Los Thendones — Aquí estamos.
- Mateo — «Lo especial es esperar.»
- La revisora — «Hasta la última nota. Te lo prometo.»

Mateo entra tarde y una octava por debajo. La foto se revela delante de la escena mientras Odenht todavía está con Cecilia. Cuando se retira la foto, quedan los tres a solas. En el último verso la voz y la figura de Odenht se desvanecen juntas. La silla queda vacía durante la resonancia. Solo en el taller acompañan a Cecilia las voces de Mateo y Odenht.

**73** `pause` · Silencio visual de 3 s.

**74** **Cecilia** — (abre los ojos) ¿Oíste? Al final sí me salió el…

**75** **Taller** — La silla junto a la estufa está vacía. Sobre el asiento quedan la gorra y el farol en verde. Cecilia levanta la gorra. Debajo está la tarjeta del asiento 12.

**76** **Taller** — Le da la vuelta. Reconoce la letra antes de leer la primera palabra: es la suya, con más años.

**77** `paper` · Reservado  ·  Asiento 12

> Ceci:
> 
> Gracias por guardarme el sitio. En todos estos años, nadie me lo había guardado.
> 
> Gracias por fiarte de una desconocida con farol.
> Y de ti, que era más difícil.
> 
> Por fin sé cómo sigue la canción.
> Ya no hago falta.
> Es la mejor noticia que me han dado nunca.
> 
> Si un día me echas de menos, cántala otra vez.
> Pasitos pequeños. Y termina los juegos.
> 
> — Odenht, asiento 12
> 
> PD: La foto verde me la llevo. Le quiero enseñar a alguien lo que había detrás de la nube.

**78** `pause` · Silencio visual de 4 s.

**79** **Cecilia · Piensa** — «Hasta la última nota». Yo creía que después íbamos a aplaudir las dos.

**80** **Cecilia · Piensa** — Leo la firma otra vez, letra por letra. O, D, E, N, H, T.

**81** `pause` · Silencio visual de 2 s.

**82** **Cecilia · Piensa** — Son las letras de Thendo. Desordenadas. La que sería yo si me bajaba antes de tiempo.

**83** **Cecilia** — (a la silla, bajito) Buen viaje, Odenht.

**84** `pause` · Silencio visual de 2 s.

**85** **Taller** — Cecilia se queda con la mano tendida sobre el asiento. Mateo acerca un taburete y se sienta a su lado.

**86** **Taller** — Sobre la mesa se termina de revelar la foto que Mateo hizo durante la canción: Cecilia cantando con los ojos cerrados, el trompo bailando… y la silla junto a la estufa, ya vacía.

**87** **Mateo** — Mi papá decía que la cámara ve lo que uno todavía no ve. Nunca le creí.

**88** **Mateo** — ¿La conocías de antes?

**89** **Cecilia** — Desde Zúrich. Ella a mí, desde mucho antes.

**90** **Mateo** — Cuando le dije que venías, sonrió igualito que tú. Así, de lado.

**91** **Taller** — A lo lejos pita el último tren. Cecilia se pone la gorra. Le tapa los ojos. Por primera vez desde que terminó la canción, se ríe.

**92** **Cecilia** — Verde para seguir.

**93** **Mateo** — (mira el trompo, ya quieto en la mesa) Hace quince años que no tocaba nada.

**94** **Cecilia** — Tocaste un trompo.

**95** **Mateo** — Es mi instrumento. No me juzgues.

**96** **Cecilia** — Y cantaste los coros.

**97** **Mateo** — Te dije que no me los pidieras.

**98** **Cecilia** — No te los pedí.

**99** **Taller** — En la mesa, el móvil de Cecilia sigue grabando. Mateo le dio a grabar cuando ella empezó a cantar.

**100** **Móvil** — Nota de voz 13 · 0:35. No se corta.

**101** **Cecilia · Piensa** — La número 13. La primera que no borro. Mary estaría orgullosísima. E insoportable.

**102** `sendnote` · Abuelita ❤️ · Nota de voz 13 · 0:35 · «Abuelita: aquí está el luego.». Pulsar «Enviar». El recibo y la respuesta pertenecen a los turnos siguientes.

**103** **Cecilia · Piensa** — En el Perú son las seis de la tarde. Estará poniendo la mesa.

**104** `pause` · Silencio visual de 4 s.

**105** **Móvil** — Nota de voz de Abuelita ❤️ · 0:05

**106** **Abuelita** — (voz de llamada, con ruido de cocina detrás) … Ese es el luego, hijita. Feliz Navidad.

**107** **Cecilia** — Feliz Navidad, abuelita.

**108** `farewell` · Sainte-Lyre · 25 de diciembre · 00:20. Plano de despedida, viento al 32 % del nivel de referencia y botón «Epílogo →». Duración máxima de 37 s.

**109** **Taller · 06:00** — Casi seis horas después. La estufa está casi apagada. Mateo duerme sobre la mesa de trabajo, con la flauta de colegio en la mano. Del panetón solo quedan las frutitas verdes, apartadas en fila en el borde del plato.

**110** **Móvil** — Videollamada · Abuelita ❤️. En Lima están dando las doce.

**111** **Taller · 06:00** — Cecilia contesta. Al otro lado se oyen cohetes, villancicos en la radio y a toda la familia hablando a la vez. Por encima de todos, su abuelita pregunta si ya llegó.

**112** **Taller · 06:00** — Al fondo, alguien ha puesto la nota 13 en el altavoz. Su abuelita la canta por encima, entera, sin equivocarse en el luego.

**113** **Cecilia** — Ya llegué, abuelita.

**114** `pause` · Silencio visual de 3 s.

**115** **Cecilia** — Sal al patio, abuelita. ¿La ves?

**116** `pause` · Silencio visual de 4 s.

**117** **Taller · 06:00** — En el teléfono, la luna sobre el patio. En la ventana del taller, la misma luna sobre la nieve.

**118** **Cecilia** — Yo también.

**119** `pause` · Silencio visual de 3 s.

**120** **Taller · 06:00** — De vuelta en la sala, alguien acerca el teléfono al nacimiento. El Niño ya está en su sitio. Al lado, en un plato, han dejado un trozo de panetón con una servilleta encima. En la servilleta pone «Ceci».

**121** **Taller · 06:00** — Se despiden tres veces antes de colgar. Al minuto, vibra el móvil.

**122** **Papá · Mensaje** — Hija, una confesión de Navidad. Nunca necesité la contraseña: tus directos se ven sin ella.

**123** **Papá · Mensaje** — Solo quería sentarme un rato en tu silla. Desde ahí se te escucha más cerca.

**124** **Cecilia · Piensa** — «Para cuidártela». Me estaba cuidando a mí.

**125** **Cecilia · Piensa** — Este año tuve dos Navidades. Una a las doce de aquí y otra a las doce de allá.

**126** **Sainte-Lyre · 08:15** — Mateo sigue dormido. Cecilia sale sin hacer ruido, con la gorra puesta, y se sienta en el banco.

**127** **Cecilia · Piensa** — Anoche vinimos tres por esta calle. En la nieve hay huellas de dos.

**128** `dawn` · 08:15, en el banco. Nadie habla y no hay nada que pulsar durante 38 s. Plano muy abierto: Cecilia, pequeña, con la gorra de Odenht. El valle es un mar de nubes. El sol toca primero el pico más alto y baja por las laderas. Un tren diminuto cruza el viaducto por encima de la niebla, con una luz verde en la cola. No hace ruido. Empieza «Un ratito más», un vals lento de voces, pads y cuerdas con sordina que se queda en bucle hasta las postales. Al alejarse el tren suenan las cuatro notas que eligió la jugadora. A los 30 s la luz le llega a la cara.

**129** **Mateo** — (con dos tazas) ¿Qué miras?

**130** **Cecilia** — Un tren.

**131** **Mateo** — A esta hora no pasa ninguno.

**132** **Cecilia** — Ya lo sé.

**133** `pause` · Silencio visual de 3 s.

**134** **Cecilia · Piensa** — «¿Y te hizo bien?», me preguntó Odenht en este banco. Sí. Me hizo bien.

**135** `linger` · Sin objetivo. «Quedarse un ratito más» o «Volver». Quedarse deja la pantalla limpia 20 s y vuelve a ofrecer las dos opciones, todas las veces que se quiera. Mateo y Cecilia siguen sentados, con sus tazas.

**136** `postcards` · La mañana en el banco se mantiene 1,6 s. Fundido de salida y entrada de 1,6 s cada uno. Un año después · 6 s por postal o avance manual.

- Le estoy tejiendo otro. Con dos puntos mal, para que haga juego con el primero. — Inés
- Ya me sé la canción entera. Ahora inventa otra. ¿Y luego? — Vale (7 años y medio)
- «Nadie en este tren sabe que tengo miedo.» / «Mentira. Ella lo sabía. Y se quedó igual.» / Para C., que sujetó el papel. — Mary
- Saqué la flauta del cajón, Ceci. Ya me sale la parte en la que te parabas. ¿Me enseñas el luego? — Mateo 🍉
- Una chica perdió el último tren. Le da cuerda a una caja que dice «Para quien viaje con una duda. 🍉» En un banco duerme Herr Baumann. La corona nueva está un poco más torcida. La hizo su nieta, un año mayor. Debajo de la placa del banco ya no está la carta de Odenht.
- Nochebuena en Lima, Perú · Cecilia, en directo en Twitch desde su cuarto. / «Papá, ¿se me oye?» / 🍉 Papá · HIJA SE ESCUCHA BIEN

**137** `thanks` · Créditos y carta.

Esta parte ya no es ficción.

Mateo, Vale, Inés, Mary, Herr Baumann y Odenht son inventados.

Lo que sienten por ti, no.

Thendo:

Este juego lo hicimos para decirte algo que en el chat no cabe: gracias.

Gracias por encender la cámara cada día, aunque a veces fuéramos pocos. Para nosotros nunca fue poco.

Gracias por saludarnos por nuestro nombre, por acordarte de lo que te contamos y por quedarte horas conversando de lo que fuera.

Gracias por ser la misma dentro y fuera del directo. Por no doblarte. Por encontrarle una salida a todo.

Te hemos visto frustrarte, llorar con un juego y volver al día siguiente para terminarlo. Te hemos visto parar un directo para contestarle a tu abuelita. También aprendimos de eso.

Si algún día sientes que lo que haces no alcanza, que sepas esto: nos ha acompañado en días que ni te imaginas. Eso es muchísimo.

Sigue a tu paso. Pasitos pequeños: el gimnasio, la cocina, los juegos difíciles, la montaña que quieras subir. Ojalá llegues tan lejos como mereces. Ahí vamos a estar, mandando sandías.

Feliz Navidad.

Los Thendones 🍉

**Tablón** · Mensajes de ficción

- Un video cada día, aunque lo vean pocos. Eso tiene nombre, y no es "poco": es constancia. — Un Thendon
- Te frustras, lloras, te ríes y lo vuelves a intentar. Eso es lo que venimos a ver. — Un Thendon
- Todas las estrellas del castillo de Mario «para ser principiante». Eres mejor de lo que te crees. — Un Thendon
- Eres auténtica. En internet, eso es lo más raro que hay. — Un Thendon
- Pasitos pequeños. Nosotros vamos a tu mismo paso. — Un Thendon
- Queremos ver ese disco de más en la barra. Y probar ese arroz. — Un Thendon
- Que nunca te falte la llamada de tu abuelita. Y que nunca la dejes de contestar. — Un Thendon
- En este canal siempre terminamos los juegos. Este también. — Un Thendon

**Cuaderno** — Esta noche terminé la canción. La segunda parte la hice sin prepararla. Mateo también dejó la música el día del taxi. Esta noche hizo bailar el trompo de su abuelo mientras yo cantaba. Como antes. Me paré en la nota de siempre y me acordé de mi abuelita: «¿Y luego, hijita?». Seguí. Y ahí estaba Mateo, el que no hacía coros. Odenht cantó conmigo hasta la última nota y se llevó la foto verde. Su nombre tiene las letras de Thendo, desordenadas. A las seis de la mañana, en Lima dieron las doce y les dije: «Ya llegué». Este año tuve dos Navidades.

<a id="esc-end"></a>

## 00:20 · Dedicatoria · `end`

Después de los créditos · Sainte-Lyre · Base musical `sin pista de fondo`

**Feliz Navidad, Thendo.**

Gracias por cada directo, por cada video y por cada vez que no te rendiste. En este canal siempre terminamos los juegos: este lo terminaste tú. — Los Thendones 🍉

Mi canción · Para un día difícil · Portada · Guardar recuerdos. Las descargas incluyen la canción, la pista para cantar y las fotos disponibles.
