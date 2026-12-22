# El tren de Sainte-Lyre · Dirección de escenas y recursos

**Versión jugable 4.2 del 18 de diciembre de 2026.** Lee esta guía junto al [guion por turnos](GUION_JUGABLE.md) y la [continuidad narrativa](GUION_V3.md). El encargo artístico original se conserva al final como referencia histórica. Los números de momento siguen el [selector de pruebas](http://127.0.0.1:8261/?debug=1). Las rutas de código parten de `tren/src` y las imágenes de `tren/public`, salvo indicación expresa.

## Cómo llega una frase a la pantalla

1. [story.js](src/story.js) define el prólogo, las habitaciones, los lugares y los encuentros extra. Cada lugar tiene una clave, nombre, requisitos, entrada de cuaderno y lista de turnos. Puede cambiar el tema de su capítulo. Una cadena separa hablante y texto con una barra vertical. Una función devuelve la variante que corresponde a las decisiones guardadas. Un objeto pide una acción.
2. [main.js](src/main.js) reúne los lugares en `places`. Al volver a dibujar, `redraw` detiene la canción anterior, sitúa la cámara, recupera el ambiente y decide entre exploración, conversación y dedicatoria. `cues` recorre las órdenes silenciosas anteriores al turno para reconstruir música, luz, viento, velocidad, fondo, toma y reloj.
3. `line` limpia el plano anterior mediante `resetInput`, resuelve el turno y delega las acciones. Una respuesta nula salta al turno siguiente. Las órdenes `fx` avanzan solas. El balcón utiliza su propio recorrido. [finale.js](src/finale.js) recibe el paseo al mirador y las escenas de Sainte-Lyre. [events.js](src/events.js) controla las pruebas temporizadas de los coches.
4. [conversation.js](src/conversation.js) busca al último interlocutor reconocible y mantiene su plano cuando Cecilia responde. Cambian las reglas en los escondites, al bajar Inés, durante las fotos y en Les Sapins. [lastLeg.js](src/lastLeg.js) separa el texto en español del subtítulo extranjero. [emote.js](src/emote.js) inserta la sandía del canal en los textos que pasan por su formateador.
5. `next` y `advanceLine` registran la escena terminada, abren el siguiente encuentro automático o devuelven el control al pasillo. `frame` actualiza el reloj, la actividad y la vista. Las pulsaciones pueden pertenecer al minijuego antes que al diálogo. Una captura pendiente puede necesitar otro fotograma.
6. En Sainte-Lyre el texto aparece a razón de 47 ms por carácter. Tocar el párrafo lo revela. El avance queda bloqueado al menos 1,5 s, o 5,4 s durante la respuesta grabada de Abuelita con sonido activo. Los tiempos de los planos automáticos se cuentan aparte.

## Guía de planos en orden de juego

### Sobre, viaducto y andén

- [index.html](index.html), [gift.css](src/gift.css) y [ost.js](src/ost.js) presentan el sobre «Para Thendo». El primer clic desbloquea la música si está habilitada, abre la solapa, extrae la carta y acerca el sobre. El paisaje entra a los 2,19 s y termina de aparecer 0,68 s después. Al acabar se elimina el sobre del documento. Volver a portada conserva esa ausencia. Recargar lo crea de nuevo.
- [cover.js](src/cover.js) proyecta los puntos de la vía pintada sobre una curva espacial a partir de una referencia de 880 × 495. La locomotora y los coches mantienen su geometría mientras cambian distancia y orientación. El periodo es de 60 s. Recursos en `cover/` con los nombres valle, front, engine y coach. [snow.js](src/snow.js) dibuja la nieve delante del paisaje y por debajo del texto. `exterior.webp` conserva la portada mientras llega el primer fotograma.
- **Preludio de 60 s en el paso a nivel.** Al comenzar un viaje, [opening.js](src/opening.js) usa la primera orden interna de `intro` para conservar la numeración de los guardados. [levelCrossing.js](src/levelCrossing.js) sitúa el cruce ficticio delante de la estación de Zúrich. La película está montada sobre la pista «Antes de cruzar» (3/4 a 54, un compás cada 3,33 s). Cecilia camina despacio con la cabeza gacha. A los 6,67 s se encienden las luces y suena la campana, en La y en cada pulso. Las barreras bajan entre 7,3 y 10,6 s, y ella se detiene a los 10. Espera y mira la nieve. Su aliento se ve a contraluz. A los 19 s ve un faro a su izquierda. El tren nocturno entra despacio y su morro cruza la calzada a los 20,6 s. Las ventanas encendidas pasan detrás de ella hasta los 30,5 s. Las barreras suben entre 34,6 y 37,8 s y ella no se mueve. Mira atrás por encima del hombro, suspira y levanta la vista hacia el reloj. A los 46,67 s echa a andar. Una grúa sube hacia la estación y el fundido final termina a los 60 s.
- Planos: grúa por detrás (0–10 s), teleobjetivo a través de las dos barreras (10–18,6 s), sobre el hombro con la llegada del tren (18,6–27 s), perfil con las ventanas (27–36,7 s), plano frontal de las vías vacías (36,7–46,7 s) y grúa hacia el reloj (46,7–60 s). La mirada de Cecilia se escribe como una lista de claves (`gaze`) y sus exhalaciones en `exhales`.
- Los créditos presentan la obra como ficción con fines lúdicos, la anuncian como una aventura en seis capítulos, invitan a divertirse un ratito y cierran con el título y «Un juego de los Thendones para Thendo». La campana, los pasos, la rodadura estéreo y la música siguen el reloj del plano. La pista se reproduce una sola vez con `music.cue`, que la recoloca si el reloj se detiene. Si se omite la intro, la música se funde. Si no, su último acorde suena bajo el rótulo de las 20:36. Con movimiento reducido, una cámara sigue a Cecilia sin cortes. Sin WebGL se muestran los créditos sobre `anden-zurich.webp`. En F8, «Paso a nivel» reproduce el preludio y «Andén de Zúrich» entra directamente en el plano siguiente.
- [station.js](src/station.js) y la rama `cinema` de main.js acompañan el [prólogo](GUION_JUGABLE.md#esc-intro). Tras el rótulo, la grúa del plano 3 entrega el control al **andén jugable** ([platformWalk.js](src/platformWalk.js)). El jugador lleva a Cecilia en tercera persona por los 200 m del andén, desde el vestíbulo hasta la puerta del coche 01. Se mueve con WASD o flechas, corre con Mayús (4,2 m/s), mira arrastrando y habla con E. En pantalla táctil, la mitad izquierda funciona como joystick. La cámara va sobre el hombro derecho y vuelve sola detrás de ella 1,8 s después de que el jugador deja de mirar. Se aparta de los pilares y no sale del andén. Los pensamientos, los mensajes de Mateo, la nota de voz (automática, con el encuadre del antiguo plano 5), el aviso por megafonía y la duda avanzan por distancia o por tiempo, y esperan durante las conversaciones. Cecilia no puede salir del andén. La línea amarilla, el vestíbulo y la locomotora la detienen, cada uno con su propio pensamiento. Choca con pilares, bancos y pasajeros. Seis pasajeros opcionales tienen conversación con elección y murmullo propio: el señor del paquete, la chica del gorro, la señora del termo, el jefe de andén, el niño del abrigo amarillo y la pareja, a la que solo se mira. Las conversaciones alternan plano y contraplano, y en la segunda visita cada uno dice una sola línea. Los pensamientos de Cecilia, aquí y en toda la partida, se ven como un globo de pensamiento azul pálido con estela de puntos y la etiqueta «Cecilia piensa», para no confundirlos con lo que dice en voz alta. La posición, la etapa y las conversaciones se guardan en `walk` cada 2,5 s. Con «Subir al coche 01» Cecilia camina sola al pie del estribo, se gira, sube el primer peldaño, pone el pie en el segundo y alza la mano hacia la puerta. A los 2,25 s siguen la mano (`mano.webp`, plano 8) y la despedida (plano 9). Sin WebGL, los textos se muestran en tarjetas sobre `anden-zurich.webp`. En F8: «Andén jugable», «Nota de voz» y «Puerta del coche 01».
- [stride.js](src/stride.js) anima el paso procedural del esqueleto de `person()`. El paso alarga la zancada con la velocidad, el talón apoya primero y la rodilla se flexiona al cargar y en el vuelo. Entre 1,9 y 3,3 m/s pasa a carrera: fase de vuelo de unos 6 cm, muslo adelantado que se recoge antes de apoyar, talón alto detrás, torso inclinado y codos doblados. Los brazos con codo son dos `sleeve` con guantes que sustituyen a los brazos rígidos solo en el andén jugable. Al caminar hay contrapeso de cadera, respiración, giro de torso y balanceo. Quieta, Cecilia apoya el peso en una pierna y mira alrededor; tras 7 s se frota las manos por el frío. Las piernas cuelgan del grupo, así que el grupo baja `drop` para que el pie de apoyo toque el suelo. La bufanda ([scarf.js](src/scarf.js), `scarfCloth`) son dos cadenas Verlet de 9 eslabones sujetas al cuello. Tienen gravedad, arrastre, ráfagas y colisión con elipsoides del torso, el bolso y el cuello. Hacen 3 iteraciones de restricción y se remuestrean con Catmull-Rom sobre la cinta existente. También se mueve en los planos cinematográficos.
- [stationCrowd.js](src/stationCrowd.js) usa los personajes articulados de [quayWalkers.js](src/quayWalkers.js). Los viajeros caminan con equipaje, esperan en los bancos, conversan junto al vestíbulo, se abrazan y tiritan. Las familias se dan la mano y señalan el tren. Se agrupan las piezas por geometría y solo se animan los grupos a la vista dentro de 45 m (29 m en calidad reducida).
- Nota de voz (antes plano 5). [stationPhone.js](src/stationPhone.js) articula el brazo derecho de Cecilia y une el móvil a la mano. [events.js](src/events.js) coordina el gesto de sacar el teléfono, tocar la pantalla y escuchar la nota. A los 1,76 s arranca la grabación de diez segundos. La onda y la cuenta atrás siguen el reloj del audio. Cecilia baja el teléfono al terminar y espera la decisión del jugador. «Borrar» o Espacio interrumpe la nota, apaga la pantalla y da tiempo a guardar el móvil antes de la siguiente frase. Acceso directo en F8 → Nota de voz.
- Plano 9. Cecilia está de pie en el pasillo junto al padre. La cámara los encuadra en tercera persona. Ambos viajan con la ventanilla mientras el andén queda atrás. Cecilia mira al padre, sigue al niño y se inclina hacia el cristal al verlo caer. El niño del abrigo amarillo corre desde los 1,85 s, tropieza a los 4,66 s y apoya las manos. Su padre baja el brazo y su madre se inclina para ayudarlo. A los 6,45 s el niño vuelve a saludar. El viento cede al rodar del tren y los pasos se oyen a través del cristal. Sin WebGL, una breve narración acompaña la imagen del andén. Se puede probar con F8 → Despedida en la ventanilla.
- A los 8,3 s comienza la transición. El primer fundido cubre el corte durante 1,1 s y descubre el interior en 1,45 s. El último turno del prólogo tiene otro paso de 0,45 y 0,75 s. Mientras tanto se bloquea la interacción con el relato y el pasillo.

### Arte del viaje en 3D

- En Zúrich, [stationHall.js](src/stationHall.js) modela las dos galerías de piedra en tramos de 20 metros con cinco arcos, pilares, cornisas y faroles. Los cristales se sitúan 43 cm detrás del muro. La textura `rail/hall.webp` conserva el interior iluminado y los adornos. A 30 metros se simplifican las molduras y los arcos conservan la profundidad. [railwayArt.js](src/railwayArt.js) calcula las manchas de luz de los faroles y sus reflejos en el hielo de ambos andenes. El andén de Cecilia mantiene la marquesina de hierro y vidrio, el reloj de las 20:36 y los bancos en 3D. La grúa baja de 10,24 a 3,69 m para mantener a Cecilia en cuadro. El siguiente plano avanza junto a los bogies y sube sobre el borde del andén.
- [railwayArt.js](src/railwayArt.js) agrupa piezas repetidas y reutiliza las texturas. Los reflejos sobre `rail/paving.webp` se calculan con la posición de la cámara y el espaciado de las lámparas. Las ventanas del Nocturno reutilizan detalles de la ilustración de portada. La carrocería recibe el tono azul noche en las escenas 3D.
- La portada desbloqueada prepara las texturas del andén al iniciar un viaje nuevo. La espera al subir al tren tiene un límite de 2,7 segundos. En calidad reducida se acorta la distancia de dibujo del metal ornamental. Los retratos y el cabello recuperan su detalle al acercarse la cámara.
- Los coches tienen bóveda, plafones, tulipas y reflejos de mesa. Los abetos de `rail/fir.webp` forman capas que pasan a distintas velocidades. En el mirador la textura de roca sigue el relieve de las montañas y la aurora conserva su exposición independiente.
- Tras las ventanillas se desplaza la panorámica de `rail/aldeas.webp`. Cada lado encuadra una parte distinta. Las traviesas y los raíles en 3D se ven al mirar hacia delante. El movimiento del paisaje se detiene con el tren. El paso entre coches y el balcón usan la misma cordillera, con encuadres propios.
- En Sainte-Lyre se agrupan las fachadas, los rieles del banco y los cilindros del taller. La caja conserva el giro independiente del cilindro de púas. Para revisar la puesta en escena localmente usa F8 y selecciona el andén, el mirador, el banco o el taller.

### Coches, pasajeros y desplazamientos

| Sistema | Responsabilidad y señal de control |
|---|---|
| [scene.js](src/scene.js), [coach.js](src/coach.js), [materials.js](src/materials.js), [details.js](src/details.js) | Construcción del coche, luces, materiales, objetos y vistas especiales. Los abetos y el terreno se funden con la niebla azul grisácea entre 5 y 41 unidades. En la panorámica nevada, la bruma es más densa a la altura de los pueblos y deja ver mejor las cumbres. En los cristales de las puertas, una segunda capa de niebla sigue la unión de la vía con la panorámica al mover la cámara. Se desactiva al cruzar entre coches y cuando el túnel oculta el paisaje. Las ventanillas laterales conservan su propio material. |
| [passengers.js](src/passengers.js) | Hay siete viajeros de fondo en el primer coche, nueve en el comedor, dos en el coche del túnel y seis en el salón. Comparten seis rostros de `rail/viajeros.webp`. Cada pareja alterna los gestos de hablar y escuchar. Otros beben, leen, miran el móvil, ajustan el equipaje o descansan. Las manos acompañan a cada objeto y las piezas repetidas se dibujan en grupos. En calidad reducida se actualizan las poses hasta 18 veces por segundo y se acorta el alcance. |
| [carriageCast.js](src/carriageCast.js), [blocking.js](src/blocking.js), [people.js](src/people.js) | La revisora inspecciona un billete y la pasajera de la taza levanta la mirada. En el comedor la mamá de Vale habla con Inés y Vale saluda. Mary escribe en el coche 03 e Inés sigue allí hasta su parada. En el salón se ve desde el pasillo a la revisora sentada al piano y, al acercarse, las manos sobre el teclado. Durante el regreso al coche 01 quedan Cecilia, la revisora y Herr Baumann. Los nombres internos guide, singer, child, clerk, author, king y man corresponden a revisora, Inés, Vale, mamá de Vale, Mary, Herr Baumann y estudiante. |
| [portrait.js](src/portrait.js), [hair.js](src/hair.js), [scarf.js](src/scarf.js) | Rostros, gafas, peinados y bufanda. Comparar a Cecilia y la revisora bajo la misma luz. Las gafas, la forma de sonreír y la bufanda sostienen la revelación. |
| [passage.js](src/passage.js) | El cristal de la puerta se empaña durante 0,44 s antes de preparar el siguiente coche y se despeja durante la aproximación. La luz cambia de tono al pasar de un coche a otro. La plataforma comparte los abetos, la bruma y la panorámica de las ventanillas. El bosque compensa el cambio de origen de los coches durante cada cruce de ida y vuelta. Al terminar se despeja el cristal en 0,52 s. Se mantiene el origen hasta llegar. El tiempo depende de la distancia y el sentido. Con movimiento reducido, sin escena 3D o al avanzar al último tramo se entra directamente. |
| [tunnel.js](src/tunnel.js) | El exterior cede el sitio a mampostería repetida y lámparas. La entrada dura 8,1 s. El sonido cambia al pasar 3,15 s y el texto del frenazo entra a los 7 s. |
| [style.css](src/style.css), [winter.css](src/winter.css), [lastLeg.css](src/lastLeg.css) | Capas de interfaz, viñetas, movimiento del teléfono, créditos, recuerdos, transiciones del taller y planos de la silla. Revisar en horizontal y vertical. |

### Carta, comedor y túnel

**Exploración del coche.** [explore.js](src/explore.js) asocia cada acción con un personaje, un punto del coche o un objeto personal. [scene.js](src/scene.js) proyecta los puntos visibles sobre la pantalla al terminar cada fotograma. Los personajes disponibles pueden volver la mirada hacia Cecilia al señalarlos. La barra inferior mantiene todas las acciones del tramo, también sin WebGL. Los atajos Q, E y R siguen el orden de los botones. Tras conocer a Vale, su marcador permite enseñarle la canción. Una acción bloqueada abre las pistas pendientes y una ya completada abre el recuerdo del cuaderno.

**La carta.** Los lugares se reparten en tres tramos. La cámara requiere haber leído el sobre. La ventanilla requiere cámara, revisora, móvil e Inés. La primera foto se guarda bajo la clave del lugar. El reflejo y el anuncio de la aurora preparan las fotos de la segunda mitad. La carta puede releerse en el candado. La sandía personal tiene tres pepitas. Una estrella del cielo o un adorno de interfaz no identifica a la revisora.

**El comedor.** La funda de la cámara muestra `postal.webp`. Vale dibuja en `dibujo.webp`. [vale.js](src/vale.js) usa tres dibujos de `vale/`, una pista por dibujo y una explicación distinta para cada distractor. La respuesta se reconoce por la réplica nula. La tabla de [la servilleta](GUION_JUGABLE.md#esc-trompo) incluye las opciones reales. El primer lanzamiento del trompo mide precisión y el segundo acompaña los diez segundos cantados. En la curva salen dos tazas, un panetón y el trompo. La cantidad rescatada y si se salvó el panetón determinan cinco descripciones. Para abrir el misterio opcional hay que volver al primer tramo tras hablar con la revisora del comedor. Aplazarlo conserva el punto de interacción.

**El túnel.** Tras el frenazo se reduce la marcha a 0,32 y después a 0,16 durante la oscuridad. Al volver la luz se recuperan el tema y una velocidad de 0,55. En las tres primeras rondas el error angular por debajo de 0,25 radianes permite acertar. Hasta 0,6 la pista es «Tibio». La segunda admite escuchar el ronquido del señor de la corona. Tras tres fallos aparece ayuda. En la cuarta, dos fogonazos conducen a una decisión. Cantar permite encontrar a Vale. Gritar y disparar de nuevo dan respuestas distintas. Tras la respuesta de Vale, el plano de 7 s muestra a la revisora agachada a su lado. El foco sigue el cristal del farol mientras ella se levanta y se retira. Solo se distingue el farol. Una silueta negra oculta la cara, la gorra y el uniforme incluso a contraluz. El reflejo frío permanece en Vale. La luz del coche vuelve al pulsar «Acercarme →».

**Mary e Inés.** Leer al menos tres de los cinco papeles habilita la elección de un comienzo. El tercero puede descubrirse incluso al elegir otro. La selección se guarda en `maryLine` y la respuesta en `maryReply`. Inés permanece en su sitio durante el apagón. En [Cuarta parada](GUION_JUGABLE.md#esc-butaca) habla en los momentos 1 y 2. Desde el 3 desaparece del coche y sigue ausente al revisitarlo. Durante el 4 se activa la orden de reloj. Los pensamientos 5 y 6 consumen parte de los 180 s del momento 7. El desenfoque periférico deja libre el centro. Elegir o agotar el tiempo cancela el efecto. En ambas decisiones, `parada` muestra a Inés ajustando el gorro al bebé al aire libre, junto al tren. La breve aparición del farol intermitente prepara la duda sobre la manga.

### Balcón, fotos y regreso

[Valley.js](src/valley.js) lee [valleyStory.js](src/valleyStory.js). [balcony3d.js](src/balcony3d.js) mantiene el movimiento del tren. El estado interno guarda el bloque, el turno, el porcentaje y si ya llamó Abuelita. Los porcentajes en las frases de origen son referencias que el juego sustituye durante la subida.

| Bloque | Acción y continuidad |
|---|---|
| balcon | Comienza al 2 %. Los seis primeros turnos están dentro del coche. Se oye cerrar la puerta. El mapa mantiene desactivadas las luces leídas. |
| papa y comunidad | La ventana azul recuerda al padre y la contraseña. Las casas conectan las luces con personas que ven el directo. |
| pasitos y montana | La cocina pide empujar la puerta. El refugio cambia la perspectiva sobre la montaña. Si se omite la cocina se ajustan las frases de salida sobre la puerta y el gimnasio. |
| llorar | Grito, caída y recogida del teléfono, pañuelo, pérdida de conexión y reintento. El estado fija la subida en 61 %. |
| abuela | Comienza tras tres luces. Un solo retrato de `src/abuelita.webp` se desplaza en el marco del móvil. Un lienzo de 34 × 34 simula la baja señal en los turnos 11 y 12. Desde el 13 se congela hasta el corte. Si Papá no recibió la contraseña, el turno 11 usa «Tu papá sigue delante de tu computadora. Dice que te la está cuidando» y el clip alternativo. |
| nubes | Empieza en el balcón: la niebla sube con cada línea (`fog` en [balcony3d.js](src/balcony3d.js)) y tapa las luces. «Guardar el móvil y mirar» cierra la niebla en 4 s; el mismo banco de niebla abre el paisaje. 34 s de [cloudSea.js](src/cloudSea.js) sin texto, con cortes a los 12,5 y 24,5 s: detrás de las dos, el tren sobre el viaducto y las dos de frente. Después, la ladera entera con el túnel, la vía y la cuarta parada (`back`), y un acercamiento lento a las hermanas y la linterna (`halt`). Cecilia nombra a la señora del termo solo si habló con ella en el andén. Un velo de niebla de 3,6 s devuelve al balcón, donde se despeja antes del mapa de luces. Sin WebGL se ve `valle.webp` y la toma dura 6 s. |
| salida | Después de la llamada se puede esperar o visitar las luces restantes. La estrella, los golpes, Vale en el vidrio y el pestillo conducen al 100 % y a una visualización. La respuesta final de Papá depende de la contraseña. |

Sin WebGL se alternan `interior.webp`, `valle.webp` y `cristal-vale.webp`. El mapa se puede recorrer con los botones. Una partida real vuelve al bloque guardado. F8 entra al inicio del balcón.

[Procession.js](src/procession.js) acompaña los 70 s hacia el [mirador](GUION_JUGABLE.md#esc-mirador). Hay risas a los 4 y 43 s y aire a los 8, 29 y 54 s. La música entra a los 13 s al 23 % del volumen elegido y sale a los 59 s. [lookout.js](src/lookout.js) construye el mirador. Las tres tomas requieren mantener el disparador durante 3 s. La descripción comprueba primero inclinación negativa, luego giro a izquierda o derecha y por último altura. Repetir una descripción cambia el pie. El temporizador de grupo añade la cuarta foto. La figura del fondo se recupera en el banco. En la página tres se puede seguir sin fotografiar. La foto opcional se compone sobre un lienzo de 800 × 500 y se guarda como `photos.tercera`.

En [Volver al tren](GUION_JUGABLE.md#esc-tren) la ráfaga tiene un plano de 3,1 s con avance bloqueado los primeros 2,55 s en 3D con movimiento completo. La revisora sostiene el tren con el farol rojo. La bufanda queda pendiente hasta el banco. El último tramo encadena despedidas, leyenda, hilos y reflejo. Las parejas se pueden consultar en [Atar cabos](GUION_JUGABLE.md#esc-cabos). Las preguntas «¿Por qué?» son observaciones sin pareja.

En [Atar cabos](GUION_JUGABLE.md#esc-cabos) suena [La misma pregunta](public/ost/cabos.mp3) en bucle. Las notas de los emparejamientos se oyen por encima del acompañamiento. La música sigue durante la pregunta de identidad y los reintentos. La respuesta correcta inicia un fundido de 1,15 s al cerrar Cecilia el cuaderno. Al cargar una partida después de ese gesto se conserva el silencio musical hasta el tarareo del reflejo.

### Les Sapins · El último tramo

En [Les Sapins](GUION_JUGABLE.md#esc-despedidas), [sapins.js](src/sapins.js) coloca la cámara dentro del tren. La megafonía acompaña la llegada. Mary se ajusta el abrigo mientras la mamá de Vale baja la maleta. Tras despedirse de Cecilia, Mary levanta el cuaderno en el andén. La madre llama a Vale y la niña cruza el umbral de espaldas, mirando a Cecilia.

En el último diálogo, la puerta termina de cerrarse a los 0,79 s. Vale acerca la cara y las manos al cristal, lo empaña y se aparta para saludar. A los 4,1 s se reanudan el motor y el traqueteo. El andén, las tres viajeras, el equipaje, los faroles y sus sombras se alejan juntos. Si se deja abierto el texto, solo se repiten el bosque y la nieve. Con movimiento reducido se conserva el instante de Vale en el cristal. Se puede continuar en cualquier momento.

### Sainte-Lyre · hoja de continuidad para F8

En F8, «Caminar al banco» inicia el recorrido de Mateo, «El banco» muestra el plano de las dos ya sentadas y «Reconocimiento» abre el giro de la revisora.

[quai.js](src/quai.js) organiza el andén a lo largo del eje X. El banco mira hacia la vía. El balasto, las traviesas, los rieles y el vallado siguen la misma curva. Los abetos del reflejo pertenecen a otro escenario. Las ventanas y los faroles tiñen los vértices de la nieve y las figuras reciben dos luces locales. [bench.js](src/bench.js) controla la cámara, las pisadas en el tramo final, la postura sentada, el billete, el vaho y la bufanda. La cámara se detiene con Cecilia mientras la nieve sigue cayendo.

[railVehicle.js](src/railVehicle.js) comparte el modelo del Nocturno 026 entre la portada y Sainte-Lyre. En el andén, la locomotora y los dos coches que entran en cuadro permanecen estacionados sobre el tramo recto. Las cortinas cubren a los pasajeros de la ilustración de portada y la luz de las ventanillas se refleja en la nieve. Cecilia deja atrás la locomotora antes de llegar al banco. El tren permanece allí durante la conversación y su regreso a Zúrich se anuncia más tarde en el taller.

[quayWalkers.js](src/quayWalkers.js) anima a cinco transeúntes durante el paseo. Una madre y su hijo se dan la mano. Él señala las montañas y ella sigue su mirada. Un viajero pasa con su maleta y, junto a los escaparates, un vecino saluda a una mujer que lleva un regalo. Los pasos siguen la distancia recorrida y los gestos continúan cuando Cecilia se detiene. Las prendas y el equipaje se dibujan por lotes. El encuentro en el banco queda a solas con la revisora.

[finale.js](src/finale.js) elige el fondo de cada momento. [winterScenes.js](src/winterScenes.js) resuelve las inserciones de Les Sapins, cristal, banco, pueblo y espera. [workshop.js](src/workshop.js) dibuja los cilindros y la caja. [epilogue.js](src/epilogue.js) maneja el bloqueo, las señales, el llanto, el móvil, las postales y los créditos. Las imágenes de esta tabla llevan extensión `.webp`.

[snow.js](src/snow.js) dibuja nieve media en `mano`, `llegada` y `sainte-lyre`, y leve en `banco-encuentro`, `banco` y `calle`. En el banco, unos pocos copos cercanos reflejan el farol con un halo irisado. La nieve se atenúa sobre los rostros y sigue su trayectoria al cambiar la expresión de Cecilia. Con movimiento reducido, los copos caen más despacio y se omiten los destellos. La calle mantiene la misma nevada al pasar al plano 3D en el segundo 17.

| Escena y turno | Plano, sonido y comprobación |
|---|---|
| llegada 1–9 | `llegada` hasta el 3, `puerta` del 4 al 6, `cartel` a partir del 7. Aquí se emociona la revisora al ver a Mateo. El rótulo marca 1 086 m. La aproximación dura 6 s. |
| amigo 1–26 | `cartel` y álbum en el 8. Al final, «Avanzar» o flecha arriba alternan andar y detenerse. Los pensamientos cambian a los 13 y 27 s de marcha efectiva. A los 40 s se lee la inscripción y se habilita «Sentarse a su lado». Al pulsarlo, la cámara rodea el banco y Cecilia se sienta en 3,36 s. Con movimiento reducido se pasa al plano sentado. |
| banco 1–4 | La bufanda queda entre ambas. Cecilia exhala vaho. La revisora mira a las vías con la gorra y el billete sobre las rodillas. Sin 3D se ve `sainte-lyre`. |
| banco 5 | La revisora se gira bajo el farol. Si no hay 3D se adelanta la ilustración del encuentro. |
| banco 6–55 | `banco-encuentro`, con la bufanda y el vaho de Cecilia. En 8 y 13 se recoge la decisión de la cuarta parada. Foto de grupo en 22, tres auroras en 36 y billete del asiento 11 en 51. En 55 se recupera el cuento elegido. |
| banco 56–65 | `banco` empieza en `grandmaMemory`, al recordar «cuídemela». Se corta la pista en 58. Tres notas acompañan «Hasta esta noche, no» en 59. Tras la invitación, sobre bajo la placa en 64 y primera frase de la carta en 65. |
| banco 66–67 | Con 3D la revisora coloca la bufanda y se queda quieta en el último turno. Sin 3D se mantiene la ilustración. |
| calle 1 | 40 s. Primero `calle`, luego pueblo 3D desde el segundo 17 si está disponible. La frase «Así que era aquí» se queda en la calle, con el mismo plano hasta el final del recorrido. El último subtítulo se retira a los 39 s. |
| caja 1–27 | `taller` como base. Foto clavada en 3 y 8–11, cuando recuerdan la tarde frente al televisor. Estantería 3D en 4 y 15–17. El cajón muestra la flauta en 5–7 y el trompo en 12–14. |
| caja 28–32 | Caja 3D si está disponible. En 29 gira y suena durante diez segundos. Pausa en 30. |
| caja 33–40 | Vuelta al taller. El intento 38 se interrumpe dos veces. La frase de Mary aparece antes de «Otra vez». |
| caja 41–48 | `junto-al-fuego` con luz roja hasta el 44. En 45, taller borroso durante 3 s. Mateo acerca el teléfono. |
| caja 49–61 | Dieciséis mensajes y lluvia de sandías. Los recuerdos de partidas se cuentan sin cifras. El farol pasa a verde en 56. Entre 59 y 61 se vuelve al cajón para el trompo. |
| caja 62–71 | El lanzamiento inicia el zumbido. La manga se atenúa desde 63. Tras la promesa, Cecilia recuerda el túnel y cierra los ojos. Se eligen el camino y las cuatro notas. |
| caja 72 | Comienza `canto`. Ver la hoja musical. El reloj de Sainte-Lyre marca las doce. |
| caja 72, corte | A los diez segundos la imagen pasa a la ventana de [patio.js](src/patio.js). Se deshiela con «¿Y luego, hijita?» a los 3 s y el botón sale a los 6,4 s. Hay que sostenerlo 4,6 s; soltarlo hace retroceder la luz poco a poco, sin castigo. Al retomar la canción vuelve la nieve y en el cuarto verso regresa `canto`. |
| caja 73–90 | `silla-vacia` durante la pausa y la pregunta inconclusa. Cecilia ve la silla vacía en 75. Tarjeta en 76 y carta en 77. La foto `revelado` vuelve en 86–87 al mencionar la cámara del papá de Mateo. |
| caja 91–101 | Dos notas de silbato. En `gorra` se ve la primera risa. El farol se vuelve verde y Cecilia le recuerda los coros a Mateo. En 99 vuelve el taller. |
| caja 102–107 | Envío de la nota 13. Recibo de 0:35, espera de 4 s y doble marca azul al tercer segundo. Aviso, respuesta grabada de 0:05 y felicitación. |
| caja 108–125 | `despedida` a las 00:20. Se puede saltar a `amanecer`, las 06:00 en Suiza y medianoche en Lima. Mateo duerme con la flauta. En 112 la abuelita canta la nota 13 en la narración. En 113, «Ya llegué, abuelita». |
| caja 115–119 | «Sal al patio, abuelita.» Plano `moon` de [patio.js](src/patio.js): la luna en el teléfono y la misma en la ventana. Sin 3D se mantiene `amanecer`. |
| caja 126–135 | 08:15, [daybreak.js](src/daybreak.js) dirigido por [morning.js](src/morning.js). Huellas de dos, 38 s sin texto con el tren que se aleja y las cuatro notas elegidas desde el segundo 20, primer plano a los 30 s, Mateo con dos tazas y «Quedarse un ratito más», que vuelve a preguntar cada 20 s. Las huellas van solo con viento; «Un ratito más» entra con el amanecer desde su primer compás, sigue en bucle y se apaga en 3 s al llegar las postales. Sin 3D se usa `sainte-lyre` aclarado con la clase `morningLight`. |
| caja 136–137 | El banco permanece 1,6 s sin texto. Fundido a oscuro en 1,6 s y entrada de la primera postal con la música en otros 1,6 s. Seis postales de `recuerdos/0` a `recuerdos/5`, 6 s por imagen o avance manual. La cuarta muestra a Mateo adulto practicando con la flauta. La quinta admite la escena 3D de espera. En la sexta, Cecilia juega en Twitch desde su cuarto en Lima y su papá responde en el chat. Después, nieve, carta y tablón. |
| end | `sainte-lyre`. Volver a escuchar o exportar la canción, abrir «Para un día difícil», descargar fotos o regresar a portada. |

### Música, ritmo y voces

**Montaje del momento 72.** [song.js](src/song.js) organiza ocho frases de cuatro segundos, con tres segundos de resonancia. [sound.js](src/sound.js) obtiene muestras de `ost/timbres.mp3`, genera PCM mono a 22 050 Hz y devuelve un reloj de reproducción. La escena espera a que se resuelva la carga y, cuando no recibe reloj, acumula tiempo de fotogramas. Para comprobar la sincronía, comienza en «Canción y desaparición» y escucha hasta la frase siguiente.

| Tiempo | Qué queda en pantalla |
|---|---|
| 0–2 s | Cecilia canta. El primer verso aparece sin tarjeta. |
| 2, 4, 6 y 8 s | Parada de Inés, dibujo de Vale, foto de Mary y chat. Para Mary se busca primero la página tres, luego la foto de página y finalmente el interior. |
| 10 s | Corte en «tren». Tres segundos con el trompo y sin texto. Aparece «¿Y luego, hijita?». Mantener el botón o Espacio, Intro o ↑ durante 1,8 s. Soltar antes reinicia el gesto. |
| 10, 12 y 14 s | Tras reanudar, las tres auroras en orden y doce campanadas cada 1,9 s. El tiempo de lectura y espera queda fuera de los 35 s. |
| 16–20 s | Vuelve `canto`. Mateo entra una octava por debajo, 60 ms tarde y 20 cents bajo, al 35 % de la voz principal. |
| 20–24 s | `revelado` sobre el lado izquierdo. Odenht sigue visible a la derecha. |
| 24–28 s | Se retira la foto. Mateo baja la cámara y la revisora toma aire con Cecilia. Continúa la voz de Mateo bajo la de Cecilia. |
| 28–32 s | Odenht canta al unísono. Su timbre usa el vibrato y el ruido de `old` en el registro de Cecilia. Imagen y voz comparten la curva `presence` durante los tres últimos segundos del verso. |
| 32–35 s | Silla vacía durante la resonancia. Al acabar se detiene el trompo y empieza una pausa de 3 s. |

Solo `audio.song('finale')` suma las voces de Mateo y Odenht a la de Cecilia. Las pruebas, la repetición de la canción y ambas exportaciones mantienen la mezcla original.

**Pistas.** [ost.js](src/ost.js) gestiona las posiciones de reproducción y el tema de portada. `viaducto` abre el regalo, `anden` acompaña Zúrich y el primer coche, `gira` el comedor, `hielo` el túnel, `martes` a Mary y los mensajes, `foto` el salón, `puente` el mirador, `vuelta` la llegada y Mateo, `llegada` el banco, `ratito` la mañana de las 08:15. El menú ofrece también `zumbayllu` y `para-cantar`. La interpretación personalizada utiliza las notas de la partida. [cylinder.js](src/cylinder.js) contiene la descarga WAV. Los materiales de composición están en [score](score/).

**Mezcla.** El viento del prólogo usa factores 0,45 y 0,12 durante la nota. El balcón usa un factor de 0,70 para el viento. Durante la llamada aplica 0,38 al viento y 0,32 a la música. En la decisión del coche 03 la pista baja 1,5 semitonos mediante velocidad de reproducción y regresa gradualmente. Las tomas incompletas duran 10 s. Los interludios `sapins`, `legend` y `quai` acompañan las despedidas, la leyenda y la caminata al banco. Las postales usan `glass` y los créditos `credits`.

**Voces.** [murmur.js](src/murmur.js) genera hasta cinco gestos vocales por intervención según letras, signos y acotaciones. Un semitono adicional se aplica a la frecuencia fundamental. «Voz desde la puerta» comparte perfil con la revisora y «Chica del cuaderno» con Mary. Los seis pasajeros del andén jugable tienen perfil propio. Cecilia queda libre para la lectura de Thendo. Abuelita utiliza clips de `recuerdos/`, incluido `abuelaAlt` y la respuesta final `abuela8`. El informe de [voces](INFORME_VOCES.md) conserva las referencias de diseño.

**Mensajes.** [thendones.js](src/thendones.js) contiene mensajes del taller, títulos, carta y tablón. Con `real=false` son textos escritos para la ficción. No atribuirlos a espectadores reales. Durante la avalancha los avisos se aceleran y pierden intensidad. Los créditos dejan al menos dos segundos por párrafo y 1,6 s por tarjeta del tablón. «Para un día difícil» evita repetir la última tarjeta cuando hay alternativas.

## Guardado, pruebas y mantenimiento

La clave normal es `sainte-lyre-1`. El estado usa versión 3 y revisión 46. La revisión 46 resta una línea a las partidas del taller guardadas después de los mensajes de Papá. La revisión 45 devuelve al principio de `nubes` las partidas guardadas dentro de esa escena. La revisión 44 recoloca las partidas del taller guardadas después de «Ya llegué, abuelita». La revisión 43 lleva las partidas que estaban en el antiguo andén cinematográfico al andén jugable y corrige los índices del prólogo. La revisión 42 ajusta las partidas del taller tras retirar el plano del cristal empañado. Los bloques de migración anteriores a 35, 38, 39, 41 y 43 reconstruyen posiciones y ajustan índices. `chapter`, `stop`, `active`, `line` y `done` describen el recorrido. `photos`, `aurora`, `notes` y `path` alimentan los recuerdos y la melodía. `stay`, `remaining` y `timedOut` pertenecen al reloj. `valley` y `lights` mantienen el balcón. Los ajustes globales de portada y murmullos tienen sus propias claves.

En [debug.js](src/debug.js) y [debug.css](src/debug.css), F8 permite cambiar de escena y momento. «Explorar los vagones» abre el primer tramo de cualquiera de los cuatro coches antes de elegir una acción. La ruta incluye prólogo, interrupciones, balcón y dedicatoria. Cada salto prepara un estado temporal con los lugares anteriores marcados. Usa datos guardados disponibles y valores de ejemplo. El guardado principal se inhibe durante las pruebas. El selector prepara condiciones generales y no reproduce todas las acciones pasadas. Para revisar una variante concreta, entra antes de la elección y juega hasta su consecuencia.

El navegador no vuelve a pedir un módulo que falló una vez. Si se pierde la petición de una parte 3D, `recovered` en [main.js](src/main.js) recarga la página como mucho dos veces seguidas y conserva la partida. Si el fallo continúa, el juego sigue con las ilustraciones.

En el andén, si dos personas y una pared encierran a Cecilia, tras 0,7 s de intentarlo los viajeros dejan de chocar con ella hasta que sale ([platformWalk.js](src/platformWalk.js), `yielding`).

### Comprobaciones antes de entregar

- [ ] Abrir la URL normal, iniciar el regalo y volver a portada. El sobre reaparece solo al recargar.
- [ ] Escuchar la nota del andén y comprobar la entrada al coche. Mirar por el cristal y cruzar las puertas en ambos sentidos.
- [ ] Ver a Inés al entrar al coche 03. Probar bajar, quedarse y agotar el reloj en recorridos distintos. Tras la despedida no vuelve a su asiento.
- [ ] Completar tres luces en distinto orden. Comprobar la llamada con y sin contraseña, la imagen móvil, la señal y el regreso de Vale.
- [ ] Comparar las fotos reales con el álbum de Mateo, el banco y el montaje. Probar la página opcional y los hilos con y sin panetón.
- [ ] Comparar banco 55 y 56, calle a los 34 s, caja 72 a los 16, 20, 24, 28 y 32 s, carta en 78 y silbato en 92.
- [ ] Escuchar la nota 13, avanzar seis postales y abrir la dedicatoria. Probar la descarga y volver a la portada.
- [ ] Cargar una partida anterior y comprobar los mismos momentos con movimiento reducido y con la alternativa ilustrada.

---

## Archivo artístico anterior

Las dimensiones, propuestas de encargos y descripciones siguientes pertenecen al diseño original. Para el estado actual consulta las tablas superiores y [el guion jugable](GUION_JUGABLE.md).

## 1. La historia en una página

**Premisa.** 24 de diciembre. Cecilia (Ceci) viaja de noche en tren de Zúrich a Sainte-Lyre, un pueblo imaginario de los Alpes suizos con 41 habitantes. La invita Mateo, su amigo de la infancia: hace quince años que no se ven. Él tiene algo que «no se puede mandar por foto».

**Lo que pasa de verdad.** La noche es realista: pasajeros normales, un apagón en un túnel y una tormenta solar que deja ver una aurora en los Alpes. En mayo de 2024 eso pasó de verdad en Suiza. Lo único inexplicable es la **revisora**: es la propia Cecilia, muchos años mayor. Hizo este viaje de joven, se bajó a mitad de camino por miedo y nunca llegó. Ahora el tren pasa por segunda vez y ella viaja de revisora para acompañarse a sí misma sin decirlo.

**El conflicto de Cecilia.** Lleva años con una canción de cuatro notas que nunca termina. Siempre se para en el mismo sitio. Piensa que no está a la altura, que llegar «con cuatro notas y un perdón» no es suficiente. Esa noche está tentada de volverse.

**La enseñanza (lo que se lleva quien juega).**
> **«Los colores estaban ahí todo el rato.»** Lo que piensas de ti cuando tienes miedo no es lo que eres: con miedo te ves gris, como la aurora a simple vista.
> **«No te bajes antes.»** Lo bonito del viaje llega después del punto donde querías rendirte.

Se cuenta con la aurora:
- Desde el tren, a simple vista, la aurora parece «una nube sucia».
- Cecilia tiene que bajar, quedarse quieta tres segundos con la cámara (exposición larga) y entonces aparecen los verdes y rosas que «estaban ahí todo el rato».
- Igual pasa con ella: toda la noche, los demás ven en Cecilia cosas que ella no ve:
  - Inés: su memoria.
  - Vale: su voz.
  - Mary: que se queda a su lado.
  - Los Thendones (su comunidad): que se ríe cuando pierde.
  - Mateo: volvió a abrir el taller de su padre por cuatro notas tuyas.

  A todos les contesta «no es para tanto».

**Final.** En el andén, la revisora se quita la gorra y Cecilia se reconoce. En el taller, Cecilia completa la canción con cuatro notas que toca el jugador, sin prepararlas. La pantalla final muestra las fotos de la aurora y la lista «Lo que vieron en ti esta noche».

**Tono.** Navidad cálida, nieve, madera, latón y luz ámbar. Un misterio suave, nunca de terror. Humor seco. Amistad, no romance: Mateo y Cecilia son amigos, y ninguna imagen debe sugerir pareja.

---

## 2. Ganchos (por qué el jugador quiere seguir)

| Momento | Pregunta que abre | Dónde se responde |
|---|---|---|
| Prólogo | ¿Qué es lo que «no se puede mandar por foto»? | Taller (la caja de música) y mirador (la aurora) |
| Prólogo | El asiento 12 tiene una tarjeta «Reservado · Zúrich → Sainte-Lyre» y nadie viene. ¿Para quién es? | Cap. 4: la revisora quita la tarjeta y se sienta en él |
| Cap. 1, carta | Candado de 5 letras escondido en la carta | Cap. 1, puzzle CANTA |
| Cap. 1, móvil | Mateo: «hay otra cosa que te tengo que contar, en el andén» | Cap. 5: cerró el taller y lo reabrió por cuatro notas |
| Cap. 2, final | Vale corre sola al otro vagón | Cap. 3: apagón, Vale perdida a oscuras |
| Cap. 3, apagón | Un farol rojo junto a Vale. ¿Quién estaba con ella? | Cap. 3: la revisora («Alguien tenía que quedarse quieta a su lado») |
| Cap. 3, cuarta parada | Enfrente espera el último tren a Zúrich. ¿Cecilia se vuelve? (decisión del jugador) | Cap. 5: la revisora sí se volvió, hace años |
| Cap. 3, mensajes | Mateo es quien manda la sandía al final de cada directo. ¿Por qué escribió justo este año? | Cap. 5, andén |
| Cap. 4, mirador | 15 minutos de parada; suena el silbato. ¿Pierde el tren? | La revisora para el tren con el farol rojo |
| Cap. 4, final | Billete viejo en el bolsillo de la revisora: «Asiento 11», con la sandía de tres pepitas | Cap. 5: el banco, la revelación |

---

> **Revisión 4.1 (GUION_V3 §24, aplicada):**
> - Mateo canta con Cecilia desde los 16 s y Odenht se une en el último verso. Estas dos voces adicionales se escuchan solo durante la escena del taller.
> - En `caja`, `direction` identifica por texto los cambios de plano de la foto, el cajón y los cilindros.
> - En el amanecer aparece la nota 13 sonando en Lima, solo como narración, sin voz.

## 3. Pistas de que la revisora es Cecilia (todas deben poder verse)

> **Revisión 4.0 (GUION_V3 §23.2):** la revisora es Odenht, un fantasma de una Navidad que todavía no ha pasado: la Thendo de dentro de muchos años si se bajara. «Odenht» son las letras de Thendo desordenadas. Todas estas pistas siguen valiendo. El nombre está borrado en el billete viejo hasta el banco, donde se lee «ODENHT». Nuevo objeto para el banco: el sobre sin sello ni nombre bajo la placa («Sainte-Lyre · Andén»). El señor de la corona pasa a llamarse Herr Baumann.

Tienen que ser **sutiles**: cada una sola se puede explicar, y juntas apuntan a una única respuesta. En pantalla nunca deben ser tan evidentes como para destripar el final antes del cap. 5.

| # | Capítulo | Pista | Qué tiene que verse (asset) |
|---|---|---|---|
| 1 | 1 | Dibuja una **sandía con tres perforaciones por pepitas**, como Ceci de niña en sus cuadernos | Perforadora + billete con sandía a lápiz |
| 2 | 1 | **Sandía tatuada** en la cara interna de la muñeca | Calcomanía en la muñeca del modelo de la revisora |
| 3 | 1 | Pide guardar el 12 «para alguien que llega cansada» | Tarjeta «Reservado» en el asiento 12 |
| 4 | 1 | Dice «chocolatada» (palabra peruana) antes de que nadie la mencione | — (texto) |
| 5 | 2 | Mira la foto de infancia: «Qué sol el de allá en diciembre» | La foto vieja: dos niños en un banco al sol; la niña con una sandía de tres pepitas pintada en el dorso de la mano |
| 6 | 2 | Sabe qué es un **zumbayllu** y predice que el trompo se irá bajo un asiento | Zumbayllu (ya existe en 3D) |
| 7 | 2 | En su plato, las **frutitas verdes del panetón apartadas**, igual que hace Ceci | Dos platos con panetón: el de Cecilia y el de la revisora, con las frutas verdes en un borde |
| 8 | 2 | El **dibujo de Vale**: «es igual que tú, pero viejita» | Dibujo infantil con las dos mujeres |
| 9 | 3 | Durante el apagón, la revisora sostiene un **farol rojo** junto a Vale | Farol rojo tenue y figura anónima |
| 10 | 3 | **Gafas redondas y finas**, como las de Cecilia | Gafas en el modelo, igual que el retrato |
| 11 | 3 | En la cuarta parada espera a Cecilia con el farol verde | Ilustración del andén |
| 12 | 4 | Al piano solo sabe **las mismas cuatro notas**: «Hace mucho» | Piano (ya existe) |
| 13 | 4 | Se le escapa «**¡Suba, Ceci…!**» | — (texto) |
| 14 | 4 | Se sienta en el **asiento 12** reservado y se duerme | Pose sentada y dormida, con la gorra sobre la cara |
| 15 | 4 | **Billete viejo amarillento**: «Zúrich → Sainte-Lyre · 24.12 · Asiento 11», año borrado, sandía de tres pepitas | Prop del billete viejo |
| 16 | 5 | Revelación: se quita la gorra y tiene la misma sonrisa torcida | Ilustración del banco (ya existe; ver mejoras) |

---

## 4. Personajes (hojas de modelo)

Estilo común: estilizado y cálido, entre libro ilustrado y *low-poly* suave. Nada fotorrealista, nada de anime exagerado. Proporciones realistas.

### Cecilia (protagonista, ~30 años)
- **Referencia obligatoria:** `public/cecilia.webp` (retrato) y la mujer de la izquierda de `public/banco.webp`.
- Pelo castaño oscuro, largo y rizado. Gafas redondas y finas de metal dorado. Pequeños aros dorados.
- Abrigo largo granate, jersey de lana crema y una bufanda roja de punto grueso.
- La cámara instantánea antigua lleva una **correa roja**.
- En el juego es la cámara en primera persona y **no necesita modelo 3D**. Solo aparece en ilustraciones.

### La revisora (Cecilia con ~70 años)
- **Referencia obligatoria:** la mujer de la derecha de `public/banco.webp`.
- Mismo rostro que Cecilia envejecido, con la misma sonrisa torcida. Pelo gris rizado, recogido bajo la gorra. Al final se la quita y el pelo cae.
- Las **mismas gafas redondas doradas** y los mismos aros.
- Uniforme azul petróleo oscuro (`#14344a`) con ribetes dorados (`#e2af65`), botones dorados, camisa crema, corbata granate y gorra de plato del mismo azul con banda dorada.
- Emblema de la gorra: una **locomotora antigua genérica dentro de una corona de laurel**. No usar logos reales de ferrocarriles (SBB/CFF/FFS, etc.).
- **Sandía tatuada** de tres pepitas, en rojo y verde desvaídos, en la **cara interna de la muñeca**.
- Props: farol de mano de latón (ámbar / verde / rojo), perforadora de billetes y bolsillo con un billete viejo asomando.
- Cómo se mueve: cansada pero firme, frases cortas, humor seco. Es protectora sin decirlo.
- Altura ~1,60 m.

### Mateo (~30 años)
- Solo aparece en el andén final (ilustración `sainte-lyre.webp` o una nueva).
- Gorro de lana, bufanda y abrigo de trabajo de relojero o artesano. Levanta un **panetón** como un trofeo.
- Cálido y algo torpe. **Amigo, nunca romántico.**

### Vale (Valentina, 7 años)
- Peruana, con una **flor amarilla en el pelo**. Abrigo rojo (`#ab4237`).
- Lleva un **zumbayllu**: trompo andino de madera con bandas turquesa y amarilla. Ya existe en `src/details.js`.
- Muy expresiva y mandona con cariño.

### Mamá de Vale (~38 años)
- Peruana. Lleva un **termo grande** y un **panetón** en una bolsa. Ropa de invierno sencilla.
- **Todavía no tiene modelo**: hoy solo hay niña e Inés en el comedor.

### Inés (~68 años)
- Señora española con abrigo verde azulado (`#20544d`) y una bolsa de tela.
- Lleva un **gorro de bebé tejido en lana amarilla con un punto mal**, visible a propósito.
- Se baja en la cuarta parada, donde la esperan su hija y su nieto de 4 meses.

### Mary (~22 años)
- Estudiante inglesa. Cuaderno, pluma y bolitas de papel arrugado en la mesa. Ropa morada (`#674869`).
- En el mirador escribe apoyada en la barandilla con la linterna del móvil.

### Los Thendones
- La comunidad del canal de Cecilia. **No se representan con caras ni nombres reales.**
- Solo aparecen como mensajes de texto.

---

## 5. Escenas: qué debe verse en cada momento

El motor es three.js. Los coches miden **3,55 m de ancho × ~2,8 m de alto × 15,84 m de largo** (6 tramos de 2,64 m). El pasillo va por el eje Z; la cámara empieza en z = 6,25 y mira hacia −Z. Los personajes se colocan en (x, z) con el suelo en y = 0.

| Cap. | Escena (sala) | Lo que hay hoy | Lo que falta para la nueva narración |
|---|---|---|---|
| Prólogo/1 | **Coche 01** (`coach`): madera de nogal, butacas verdes, luz ámbar, guirnaldas | Revisora (0,24, 4), Inés (−0,25, 0,2), placa «12 ✦» en (1,074, 1,46, −4,739) | Tarjeta **«Reservado · Zúrich → Sainte-Lyre»** sobre el respaldo del 12; billete con sandía; farol ámbar en la mano de la revisora |
| 2 | **Comedor** (`dining`): mesas con mantel, luz cálida | Inés (−0,24, 4), Vale (−0,24, 0,25), revisora (0,25, −3,9), zumbayllu girando en (0,86, 0,845, 1,32) | Mamá de Vale; termo y tazas; **panetón** en rebanadas; **plato de la revisora con frutas verdes apartadas** junto a su posición; café |
| 2 | Foto vieja | No se muestra | **Ilustración 2D** de la foto (ver §6) |
| 2 | Dibujo de Vale | No se muestra | **Ilustración 2D** del dibujo |
| 3 | **Coche 03** (`night`): luz azulada, ventanas como espejo | Mary (0,25, 4), Inés (−0,25, 0,2), revisora (−0,25, −3,9), mesa de Mary con hoja | Bolitas de papel en la mesa; durante el apagón, un **farol rojo** junto a Vale al fondo del pasillo |
| 3 | **Cuarta parada** | No existe | **Ilustración nueva** del andén (ver §6) |
| 4 | **Salón** (`music`): piano, escarcha por fuera de la ventana | Revisora en el piano (0,27, −3,9), mancha rojiza tras la escarcha | Textura de **escarcha** real con alfa para las ventanas |
| 4 | **Mirador del Col de la Lyre** (`bridge`): plataforma de hierro, 3 faroles (ámbar, verde, rojo), aurora con shader | Solo plataforma, faroles y cielo | **Tren parado** al fondo (exterior de vagón); siluetas de pasajeros mirando el cielo; Vale; Mary con la luz del móvil; la revisora junto al tren con el farol rojo |
| 4 | Vuelta al coche 01 | Coche 01 | Pose de la revisora **sentada en el 12, dormida**, gorra sobre la cara, abrigo granate de Cecilia encima, **billete viejo** asomando del bolsillo |
| 5 | Sainte-Lyre (`sainte-lyre.webp`, 2D) | Escaparate del taller con la caja de música | Opcional: Mateo en el andén con el panetón |
| 5 | Banco (`banco.webp`, 2D) | Cecilia y la revisora en el banco con la bufanda roja | Mejora: que se vea la **sandía tatuada** en la muñeca y el **billete viejo** en el bolsillo |
| Final | Pantalla de fin | Fotos de la aurora + lista | Opcional: una ilustración por final (§6) |

---

## 6. Lista de assets a generar

Prioridad: **P1** = necesario para que las pistas y los ganchos se vean; **P2** = mejora clara; **P3** = adorno.

### 6.1 Modelos 3D (GLB)

| ID | Prio | Archivo | Descripción | Tamaño real | Presupuesto |
|---|---|---|---|---|---|
| M1 | P1 | `models/revisora.glb` | Revisora completa (§4), con rig humanoide. Animaciones: `idle`, `walk`, `punch` (picar el billete), `lamp_up` (alzar el farol), `sit_sleep` (sentada, gorra sobre la cara), `piano` (sentada tocando). Tatuaje como calcomanía en la mano izquierda | 1,60 m | ≤ 15k triángulos, 1 material de 2048² |
| M2 | P1 | `models/farol.glb` | Farol de mano de latón con cristal. Un único material emisivo cuyo color se cambia por código (ámbar `#ffbb60`, verde `#62ffad`, rojo `#ff5252`). Hueso o *empty* `grip` para la mano | 0,32 m de alto | ≤ 1,5k |
| M3 | P1 | `models/billete_nuevo.glb` y `models/billete_viejo.glb` | Cartón de billete con una sandía dibujada a lápiz y tres perforaciones por pepitas. El viejo amarillento y gastado | 0,085 × 0,055 m | ≤ 200 |
| M4 | P1 | `models/tarjeta_reservado.glb` | Tarjeta de reserva que encaja sobre el respaldo de la butaca | 0,24 × 0,10 m | ≤ 200 |
| M5 | P1 | `models/panetton_platos.glb` | Panetón entero en su papel, más **dos platos**: uno con una rebanada y las frutas verdes apartadas en el borde (revisora) y otro igual (Cecilia). Objetos separados dentro del GLB: `panetton`, `plato_revisora`, `plato_cecilia` | Panetón ⌀ 0,18 m | ≤ 3k |
| M6 | P1 | `models/mama_vale.glb` | Mamá de Vale sentada, con un termo | 1,62 m | ≤ 12k |
| M7 | P1 | `models/tren_exterior.glb` | Exterior de un vagón clásico granate y crema, con ventanas iluminadas desde dentro (emisivo) y nieve en el techo. Para el fondo del mirador. Sin logos reales | 3,0 × 4,1 × 16 m | ≤ 20k |
| M8 | P2 | `models/ines.glb` | Inés, con el gorro amarillo con el punto mal en la mano | 1,58 m | ≤ 12k |
| M9 | P2 | `models/mary.glb` | Mary: sentada escribiendo (`write`) y de pie con el móvil iluminado (`phone_light`) | 1,68 m | ≤ 12k |
| M10 | P2 | `models/vale.glb` | Vale, con la flor amarilla, y animación `spin_top` | 1,20 m | ≤ 10k |
| M11 | P2 | `models/pasajeros_silueta.glb` | 4–6 siluetas de pasajeros abrigados mirando el cielo (variantes en un mismo GLB) | 1,55–1,85 m | ≤ 3k cada una |
| M12 | P3 | `models/termo_tazas.glb` | Termo grande y 4 tazas | — | ≤ 1,5k |
| M13 | P3 | `models/papel_arrugado.glb` | 6 bolitas de papel | ⌀ 0,05 m | ≤ 600 |

### 6.2 Texturas (reemplazan las procedurales de `src/materials.js`)

Todas con mosaico sin costuras, en 1024² (o 2048² si se indica), con mapas *baseColor* + *normal* + *ORM* (oclusión, rugosidad, metal):

| ID | Prio | Archivo | Uso | Color de referencia |
|---|---|---|---|---|
| T1 | P1 | `textures/escarcha_*.webp` | Escarcha en la cara **exterior** de la ventana del salón: cristales de hielo en abanico desde los bordes, centro más limpio. Necesita alfa | Blanco azulado `#d3e6f5` |
| T2 | P2 | `textures/nogal_*` | Paneles de madera de las paredes | `#804122` |
| T3 | P2 | `textures/terciopelo_verde_*` | Butacas | `#11443c` |
| T4 | P2 | `textures/alfombra_*` | Alfombra del pasillo, granate con rombos dorados | `#78202b` / `#d9a661` |
| T5 | P2 | `textures/cortina_*` | Cortinas | `#831528` |
| T6 | P2 | `textures/techo_*` | Techo de escayola crema con molduras | `#d1bda0` |
| T7 | P3 | `textures/nieve_*` | Nieve del mirador y de los techos | — |
| T8 | P3 | `textures/hierro_*` | Plataforma del mirador | `#111319` |

### 6.3 Ilustraciones 2D (WebP, 1672 × 941 salvo que se indique)

Mismo estilo que `banco.webp` y `sainte-lyre.webp`: pintura digital cálida, nieve y luz de farol, mucho detalle.

| ID | Prio | Archivo | Contenido |
|---|---|---|---|
| I1 | P1 | `cuarta-parada.webp` | Andén nocturno de una estación alpina pequeña, visto **desde dentro del tren a través de la ventanilla** (marco de madera en primer plano). Detalles: <br>• Una mujer mayor (Inés) abraza a su hija, que lleva un bebé con un **gorro amarillo de lana torcido** agarrado con las manitas. <br>• En la vía de enfrente, otro tren con un letrero luminoso **«Zürich HB · 22:52»**. <br>• En la puerta del vagón, la revisora (de espaldas o de perfil, **sin verle bien la cara**) con el farol **verde**. |
| I2 | P1 | `foto-vieja.webp` (900 × 900) | Foto instantánea antigua, colores lavados por el sol: dos niños peruanos de ~8 años en un banco de barrio, verano, ojos entrecerrados por el sol. <br>• El niño (Mateo) sostiene un **zumbayllu**. <br>• La niña (Cecilia, pelo rizado oscuro) enseña el **dorso de la mano con una sandía de tres pepitas pintada a bolígrafo**. <br>• Marco blanco de foto instantánea. |
| I3 | P1 | `dibujo-vale.webp` (900 × 1200) | Dibujo de una niña de 7 años, con ceras sobre papel. <br>• A la izquierda, una mujer con **gafas redondas**, pelo rizado y la boca muy abierta cantando, con notas musicales alrededor y un trompo girando. <br>• A la derecha, otra mujer **igual pero con pelo gris, gorra y un farol**. <br>• Texto infantil abajo: **«La señora que canta»**. |
| I4 | P2 | `banco.webp` (nueva versión) | La misma composición actual, pero que se vea en la **muñeca de la revisora la sandía tatuada** y un **billete viejo** asomando de su bolsillo. Mantener las caras actuales. |
| I5 | P3 | `final-segunda-parte.webp`, `final-directo.webp`, `final-sala-espera.webp` | Una por final: <br>• **La segunda parte:** el taller con los tres riendo alrededor de la caja de música, panetón y zapatos de la revisora en el suelo. <br>• **En directo:** Cecilia, en el taller, frente a un móvil en un trípode, de espaldas; en la pantalla solo sandías, sin nombres ni caras. <br>• **Para quien espere:** la sala de espera vacía con la caja de música, una foto de la aurora y una nota. |
| I6 | P3 | `mateo-anden.webp` | Mateo en el andén nevado levantando un panetón como un trofeo, con restos de aurora en el cielo. |

---

## 7. Especificaciones técnicas

- **Formato 3D:** glTF binario (`.glb`), PBR metal/rugosidad.
  - Unidades en **metros**, **Y arriba**, frente del personaje hacia **+Z**.
  - Origen en los pies, en el centro.
  - Escala aplicada y transformaciones congeladas.
- **Texturas:** WebP o KTX2. *baseColor* en sRGB; *normal* y ORM en lineal. Potencias de 2.
- **Animaciones:** dentro del GLB con los nombres indicados, en bucle cuando tenga sentido (`idle`, `walk`, `spin_top`), a 30 fps.
- **Rendimiento:** el juego corre en navegador con un *pixel ratio* máximo de 1,4. Total de una sala, sin contar el coche: ≤ 80k triángulos visibles. Sin sombras horneadas que contradigan la luz ámbar.
- **Emisivos:** los faroles y las ventanas del tren exterior usan *emissive*. El juego aplica *ACES tone mapping* con exposición 1,19.
- **Paleta base del juego** (ya en el código):
  - Nogal `#804122`, terciopelo `#11443c`, granate `#78202b` / `#831528`.
  - Latón `#d6a65d`, dorado `#e2af65`, crema `#e2d2aa`.
  - Luz ámbar `#ffda94`, noche `#0a162b`.
- **Carpetas de entrega:** `tren/public/models/`, `tren/public/textures/`, y `tren/public/` para las ilustraciones.
- **Integración:** hoy el motor construye todo por código, sin cargar GLB. Para usar los modelos habrá que añadir `GLTFLoader` en `src/scene.js` y sustituir `person()` de `src/people.js`. Lo hará quien integre. La IA de assets solo entrega archivos que cumplan esta ficha.

---

## 8. Reglas que no se pueden romper

1. **Sin logos ni marcas reales**: ni ferrocarriles reales (SBB/CFF/FFS…) ni marcas de cámaras instantáneas. Todo genérico.
2. **Sin caras ni nombres de espectadores reales.** Los Thendones nunca se dibujan.
3. **Mateo y Cecilia son amigos.** Nada de encuadres románticos.
4. **La revisora no se revela antes de tiempo:** en las escenas de los capítulos 1–4 no debe verse de frente con el mismo parecido que en `banco.webp`. Gorra calada y perfil, o a contraluz del farol. El parecido completo es solo para el banco.
5. **Coherencia texto–imagen:** si el texto dice que algo está apagado, roto o en un sitio, la imagen tiene que mostrarlo así. Los faroles del mirador empiezan apagados; la escarcha está **por fuera** del cristal.
6. **Textos en imágenes:** solo los indicados, exactamente así:
   - «Reservado · Zúrich → Sainte-Lyre»
   - «Zürich HB · 22:52»
   - «La señora que canta»
   - «Zúrich → Sainte-Lyre · 24.12 · Asiento 11»
7. El retrato de Cecilia es estilizado: no hay que buscar ni copiar fotos reales de nadie.

---

## 9. Prompts de partida (en inglés, para generadores)

**Revisora (modelo 3D):**
```
Stylized 3D character, warm storybook style, 70-year-old woman train conductor, curly grey hair tucked under a navy-teal peaked cap with a gold band and a generic vintage locomotive emblem in a laurel wreath, thin round gold wire glasses, small gold hoop earrings, navy-teal uniform jacket with gold piping and gold buttons, cream shirt, burgundy tie, tiny faded blue five-point star tattoo on the back of her left hand, tired but kind lopsided smile, holding a brass hand lantern, 1.60 m, game-ready, PBR, humanoid rig, no real logos
```

**Cuarta parada (ilustración):**
```
Warm digital painting, view from inside a vintage wooden train compartment through a window at night, small snowy alpine station platform, an older woman hugging her daughter who holds a 4-month-old baby wearing a crooked hand-knitted yellow wool hat, on the opposite track another train with an illuminated sign reading "Zürich HB · 22:52", at the open carriage door an elderly female conductor seen from behind holding a green glowing lantern, soft falling snow, amber lamplight, cozy Christmas mood, no logos
```

**Foto vieja (ilustración):**
```
Faded sun-bleached vintage instant photo with white border, two Peruvian children about eight years old sitting on a neighborhood bench in bright summer sun, squinting, the boy holds a wooden Andean spinning top with turquoise and yellow bands, the curly-haired girl shows the back of her hand with a star drawn in ballpoint pen, nostalgic, warm
```

**Dibujo de Vale:**
```
Child's crayon drawing on slightly crumpled paper, a woman with round glasses and curly dark hair singing with her mouth wide open, music notes everywhere, a spinning top next to her, beside her a similar woman with grey hair, a cap and a lantern, handwritten childish caption "La señora que canta"
```

**Escarcha:**
```
Seamless frost texture on window glass, feathery ice crystals growing from the edges, clearer center, white-blue, alpha channel, top-down, 2048x2048
```

---

## 10. Dónde está cada cosa en el código

| Qué | Archivo |
|---|---|
| Diálogos, pistas, decisiones, finales y la lista «Lo que vieron en ti» | `src/story.js` |
| Flujo de juego, cámara de fotos, aurora, apagón, cuaderno, final | `src/main.js` |
| Salas 3D, luces, aurora (shader), personajes colocados | `src/scene.js` |
| Construcción del vagón y del mirador | `src/coach.js` |
| Objetos de detalle (zumbayllu, piano, escarcha, placa del 12) | `src/details.js` |
| Mar de nubes y paisaje compartido | `src/cloudSea.js`, `src/highCountry.js` |
| Patio de Lima y la misma luna | `src/patio.js` |
| Mañana en el banco | `src/daybreak.js`, `src/morning.js` |
| Luz HDR, resplandor y viñeta de esas escenas | `src/lens.js` |
| Personajes procedurales actuales | `src/people.js` |
| Texturas procedurales actuales | `src/materials.js` |
| Música y reparto por escena | `score/ARMONIA.md` |
