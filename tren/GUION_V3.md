# El tren de Sainte-Lyre · Guion v3

## 25. Revisión 4.2 · El mar de nubes, el patio y la mañana que faltaba

**22 de diciembre de 2026 · Implementada.** Esta sección manda sobre las anteriores donde no coincidan. El texto exacto está en `src/story.js` y `src/valleyStory.js`; después de cambiarlo hay que ejecutar `node tools/guion.mjs`.

Las tres escenas comparten una idea: **el momento importante no se explica, se mira**. Tienen pocas palabras, silencio y una luz que cambia sola. No hay ningún objetivo en pantalla mientras duran.

| Escena | Dónde | Qué pasa | Qué recoge |
|---|---|---|---|
| **El mar de nubes** | Balcón, justo después de la llamada de Abuelita (bloque `nubes`) | La niebla sube y tapa el valle. La revisora explica adónde va la vía y Cecilia guarda el móvil para mirar. El tren sale por encima y cruza un viaducto con luna: 34 s sin texto. Cecilia piensa en enseñarle esa luna a su abuelita. Luego, en la ladera por la que han subido, dos personas se abrazan en la cuarta parada junto a una linterna. | El «se ve todo negro» de la llamada, que se resuelve a las 06:00 con «¿La ves?». La señora del termo del andén: su hermana la espera cada año con una linterna aunque ya haya farolas. Si Cecilia habló con ella, la reconoce. |
| **El patio a las seis** | Taller, silencio de los diez segundos en `complete` | La ventana del taller se deshiela con «¿Y luego, hijita?» y deja ver un patio de Lima a las seis de la tarde: ropa tendida, buganvilla, una radio, la cocina encendida y una niña de espaldas mirando bailar un trompo. La luz avanza mientras Cecilia sostiene la nota. | El trompo, el «¿Y luego?» y las seis horas de diferencia. |
| **La misma luna** | Taller, 06:00, después de «Ya llegué, abuelita» | «Sal al patio, abuelita. ¿La ves?» La misma luna en el teléfono y en la ventana. «Yo también.» | La videollamada del balcón. |
| **La mañana que faltaba** | Banco, 08:15, antes de las postales | Huellas de dos en la nieve, 38 s de amanecer sin texto, el tren nocturno que se aleja con una luz verde y las cuatro notas elegidas. Mateo llega con dos tazas. «Quedarse un ratito más» no tiene límite. | «¿Y te hizo bien?», las dos tazas, el farol verde, la placa del banco. |

**Reglas de estas escenas**

1. **El patio está siempre habitado.** Se nota gente en casa (la cocina encendida, el vapor, la radio) y la niña no está sola. No añadir sillas vacías ni nada que se lea como una ausencia.
2. No se dibuja a la abuelita ni al papá en 3D. No se les pone nombre.
3. En la nieve hay huellas de dos. Es la única mención a que Odenht ya no está, y Cecilia la dice sin pena.
4. La mañana tiene música propia, «Un ratito más» ([partitura](score/ARMONIA.md)): sin piano ni guitarra, y las cuatro notas de Odenht por fin llegan al Re. No entra hasta que amanece.
5. Durante los planos sin texto el menú se atenúa y vuelve al acercar el ratón o el foco.

6. **El mar de nubes nunca entra por sorpresa.** Se anuncia, se explica y empieza cuando la jugadora pulsa «Guardar el móvil y mirar». La niebla del balcón es la misma que abre y cierra el paisaje, sin ningún corte.
7. **La cuarta parada está en la ladera, no en una cumbre.** Se ven el túnel, la vía sobre su muro y la montaña a la que llega el viaducto. El tren ha dado la vuelta a esa montaña para subir; por eso la ven otra vez, y desde arriba.

**Un recorte.** En [la leyenda](GUION_JUGABLE.md) desaparece «Es la persona en la que te convertirías», y también su traducción al alemán y la frase del cuaderno. El jugador ya lo sabe; el banco lo confirma mejor.

**La familia no vive nada mágico.** Lo fantástico pertenece a Odenht y termina con ella. Se retiró un mensaje de Papá sobre un trompo que sonaba solo en el patio: repetía el momento de la nota 13 y restaba fuerza a su confesión. Ahora cuelgan la videollamada («Se despiden tres veces antes de colgar») y al minuto llega «Hija, una confesión de Navidad».

**Tratamiento.** Herr Baumann habla siempre de «usted» a Cecilia, también en la leyenda. El cuaderno está siempre en primera persona.

## 24. Revisión 4.1 · Con mimo: quién es Cecilia por dentro

**17 de diciembre de 2026 · Revisión 4.1 implementada.** Esta sección manda sobre la 23 donde no coincidan. Todos los cambios indican la escena, la línea de anclaje que ya existe en `src/story.js` (o en `thendones.js`) y el texto exacto. Después de implementarlos, regenerar [GUION_JUGABLE.md](GUION_JUGABLE.md) con `node tools/guion.mjs`. **No editar GUION_JUGABLE.md a mano**: es una transcripción del código.

### 24.1. Lo que hay que saber de Cecilia para esta revisión

Datos que aportó el creador, que es amigo de Thendo, y su lista pública de juegos. La ficha completa está en la carpeta privada del creador. No copiar aquí datos sensibles: este documento podría publicarse.

- **Introvertida, pero con la gente correcta se abre muchísimo.** En directo puede hablar horas; en persona necesita un rato.
- **Le cuesta un poco cantar en público**, aunque no le disgusta: es falta de costumbre. Le gusta sobre todo **cantar en coro**, más que componer.
- **Se exige demasiado.** Sobrepiensa con algunos juegos (no con todos) y por eso a veces llora. Frase suya: «La paciencia no es mi mayor virtud».
- **Hay un tema sensible**, anotado solo en la ficha privada del creador. Ver 24.6: aquí solo sirve para **dar consuelo**, nunca para asustar.

### 24.2. Tres reglas para usar sus datos reales

1. **Solo si la escena lo pide** y suena a cómo habla Cecilia: humor seco, en el momento justo. Un dato real tiene que poder decirse sin explicar de dónde sale.
2. **La lista de juegos es una referencia menor**, no el eje de la historia. Como mucho, un guiño por escena, y en muchas escenas ninguno.
3. **Celeste aparece una sola vez** (24.4). Repetirlo lo gastaría.

Se descartan a propósito: el guiño a *SEASON: A Letter to the Future* (no hay un sitio natural, y la carta de Odenht ya funciona sola), cualquier nombre del chat, y meter juegos en el banco o en la canción.

### 24.3. Introversión y cantar en público: el arco de «a oscuras es más fácil»

Sostiene el clímax sin cambiar la historia: Cecilia solo puede cantar delante de otros cuando esos otros la acompañan, no cuando la miran.

| # | Escena | Anclaje (línea que ya existe) | Cambio |
|---|---|---|---|
| 1 | Reflejo (`espejo`) | Después de `Cecilia\|Hola, Mateo. No. «¡Mateo!», con abrazo. ¿O sin abrazo? Quince años sin vernos.` | **Añadir:** `Cecilia · Piensa\|En directo hablo horas. En persona necesito diez minutos de calentamiento.` |
| 2 | Mateo (`amigo`) | `Andén\|No hace falta ensayar nada. Se abrazan. El panetón queda un poco aplastado.` | **Sustituir por:** `Andén\|No hace falta ensayar nada. Ni los diez minutos de calentamiento. Se abrazan. El panetón queda un poco aplastado.` |
| 3 | Apagón (`apagon`) | Después de `Cecilia\|Cantando. Bueno, cantamos las dos.` | **Añadir:** `Cecilia · Piensa\|A oscuras es más fácil cantar. Nadie te mira.` |
| 4 | Taller (`caja`) | Antes de `Taller\|Faltan segundos para las doce. Cecilia cierra los ojos…` | **Añadir:** `Cecilia · Piensa\|Cierro los ojos. Como en el túnel: a oscuras es más fácil.` |

### 24.4. El coro del final: no cantar sola

Es la propuesta 3, adaptada: como le cuesta cantar en público, **el coro no es público, es compañía**. Nadie se planta delante a mirarla. Se suman voces a su lado, sin que ella abra los ojos, y la letra se cumple: «y no estaba sola en el frío». **Recurso:** cobro de lo plantado (Chéjov). Mateo avisó en la posdata de su carta: «Sigo desafinando hasta cuando silbo. **No me pidas los coros.**»

**Línea de tiempo dentro de `complete`** (tiempo de la canción; el corte de los 10 s y el «¿Y luego, hijita?» de la §23.4 no cambian):

| Tiempo | Verso | Qué pasa | Texto en pantalla (en el `small` de la canción) |
|---|---|---|---|
| 10–16 s | «…que yo no conozco el frío» | Sigue el montaje de recuerdos, como ahora. | Las citas actuales. |
| 16 s | «Gira, gira, zumbayllu» (2.ª vez) | **Entra Mateo en los coros**: voz grave, una octava por debajo, un pelín desafinada y algo tarde en cada frase. | `Mateo hace los coros. Desafina. No para.` |
| 20 s | «ya llegó mi voz al río» | La foto de Mateo con la silla vacía (§23.4, sin cambios). | Texto actual de la foto. |
| 24 s | «me bajé del tren de nieve» | **Fuera, al otro lado del escaparate**, se suma un murmullo bajito: la vecina de la panadería y Herr Baumann, que esta vez está despierto. No se ven caras, solo siluetas empañadas. | `Al otro lado del escaparate, alguien tararea bajito. Luego otro. Herr Baumann, despierto.` |
| 28 s | «y no estaba sola en el frío» | **Odenht canta este último verso con ella**, con la voz vieja (modo `old` de `song.js`), mientras se desvanece como ya está programado. | `Odenht canta el último verso con ella.` |

**Audio para GPT** (`song.js` / `render`, modo `full`):
- Desde la frase 4: una segunda voz de Mateo, una octava por debajo, amplitud ~0,35, con un retraso de ~60 ms y una desafinación de −15 a −25 cents.
- Desde la frase 6: un coro de «m» (boca cerrada) a dos voces, terceras por debajo, amplitud ~0,2.
- En la frase 7: la voz de Odenht al unísono, con el vibrato y el ruido del modo `old` pero **sin** su bajada de 5 semitonos (`pitch-=5`): mismo tono que Cecilia. Que se apague junto con `seated`.
- Mantener la voz de Cecilia siempre delante. Las descargas «Guardar canción» y «Pista para cantar» no llevan el coro: es solo del momento.

**Después de la canción** (escena `caja`):

| # | Anclaje | Cambio |
|---|---|---|
| 5 | Después de `Cecilia\|(abre los ojos) ¿Oíste? Al final sí me salió el…` y antes de `Taller\|La silla junto a la estufa está vacía…` | **Añadir:** `Taller\|En el escaparate, empañado, quedan las marcas de varias narices. Quien fuera, ya se ha ido. Igual de tímido que ella.` |
| 6 | Después de `Mateo\|Es mi instrumento. No me juzgues.` | **Añadir:** `Cecilia\|Y cantaste los coros.` / `Mateo\|Te dije que no me los pidieras.` / `Cecilia\|No te los pedí.` |

### 24.5. Datos reales solo donde son naturales (propuestas 1, 2, 4, 5 y 6)

Cada uno tiene su razón para estar ahí.

| # | Escena | Anclaje | Cambio | Por qué ahí |
|---|---|---|---|---|
| 7 | Llamada de Mateo (`llamada`) | Entre `Mateo\|Porque la estás mirando con los ojos… Aguanta quieta tres segundos. Después me cuentas.` y `Cecilia\|¿Qué tiene de especial tu cámara?` | **Añadir:** `Cecilia\|Tres segundos. La paciencia no es mi mayor virtud.` / `Mateo\|Ya lo sé. Por eso te mandé una cámara que tarda.` | Es su frase, dicha con su humor, y prepara «Lo especial es esperar». |
| 8 | Misterio del panetón (`paneton`) | Después de `Cecilia\|Tres datos antes de acusar a nadie. Uno a la vez.` | **Añadir:** `Cecilia · Piensa\|Como en Ace Attorney, pero con migas.` | Es un juicio de broma; le encantaron los «chistes malos» de Phoenix Wright. |
| 9 | Leyenda (`leyenda`) | Después de `Coche 01\|Se vuelve a dormir. En dos segundos ronca.` | **Añadir:** `Cecilia · Piensa\|No, el cerdito se durmió de nuevo.` | Su frase de *The Last Campfire*. Humor de agotamiento justo antes de «Atar cabos». |
| 10 | Taller (`caja`) | Después de `Mateo\|Tetera afinada. Hay diferencia.` | **Añadir:** `Mateo\|(señala la foto clavada) Ese verano me ganaste al Mario Kart con Wario. Todavía no lo entiendo.` / `Cecilia\|Wario no se explica. Se respeta.` / `Mateo\|Y encontraste todos los Poes del Zelda. Yo ni uno, y eso que me los señalabas en la pantalla.` / `Cecilia\|Con el dedo. Pegado al vidrio.` | Es la foto del último verano en el barrio: los recuerdos salen de un objeto, no de una lista. Datos reales: Wario es su favorito y de niña encontró todos los Poes de Twilight Princess. |
| 11 | Avalancha de los Thendones (`thendones.js`, `flood`) | `Un Thendon\|Gracias por enseñarme que se puede llorar con un juego y volver al día siguiente a terminarlo.` | **Sustituir por:** `Un Thendon\|Lloraste con GRIS, con Before Your Eyes y hasta con Minecraft. Y al día siguiente volviste.` | Son los Thendones quienes recuerdan, y llega cuando Cecilia acaba de llorar porque no le sale. |
| 12 | Avalancha (`flood`) | Después de la línea anterior | **Añadir:** `Otra Thendon\|De todas las veces que te caíste en Celeste, no nos acordamos de ninguna. Nos acordamos de la cima.` | **El único momento de Celeste.** Es exacto: Cecilia acaba de fallar dos veces en la misma nota y se siente insuficiente. Una montaña que se sube cayéndose miles de veces es lo que necesita oír. Ella no dice nada al respecto; su respuesta ya escrita («Me están usando mi propia frase») sirve igual. |
| 13 | Tablón «Para un día difícil» (`tablon`) | `Siempre le encuentras una salida a todo. Hasta a un jefe final imposible.` | **Sustituir por:** `Todas las estrellas del castillo de Mario «para ser principiante». Eres mejor de lo que te crees.` | El tablón es para los días en que teme no ser suficiente. Cita su propia reseña. |

**Decisión del creador.** Usar los guiños sin cifras de partidas ni nombres del chat.

### 24.6. Lo sensible: consuelo, no miedo (propuesta 7)

**Principio:** que llore por cariño, no por angustia. El juego nunca nombra enfermedades, nunca insinúa que a la abuelita o al papá les pase algo, y en ningún futuro posible falta la abuelita. El tema de la memoria aparece al revés: **se guarda, se canta, no se pierde**.

| # | Escena | Anclaje | Cambio | Por qué |
|---|---|---|---|---|
| 14 | Banco (`grandmaMemory`, línea 1 de `story.js`) | `Revisora\|¿Sabes lo que más me ha gustado? Cuando tu abuelita me dijo «cuídemela». Hacía muchísimos años que no oía su voz.` | **Sustituir por:** `Revisora\|¿Sabes lo que más me ha gustado? Cuando tu abuelita me dijo «cuídemela». Se me había olvidado lo bonito que lo dice.` | La versión actual da a entender que en el futuro la abuelita ya no está, justo su miedo. La nueva dice lo contrario: sigue ahí. **Conservar la variable `grandmaMemory`**: `finale.js` y `debug.js` la usan para cambiar la imagen. |
| 15 | Banco (variante `tale` 1) | `Revisora\|En el salón, cuando contaste lo del patio, por un momento volví a oír a la abuela.` | **Sustituir por:** `Revisora\|En el salón, cuando contaste lo del patio, me acordé de su «¿y luego?». Lo sigue preguntando, ¿sabes? Nunca se cansa.` | En el futuro de Odenht, la abuelita **sigue preguntando**. |
| 16 | Amanecer (`caja`, 06:00) | Después de `Taller · 06:00\|Cecilia contesta… Por encima de todos, su abuelita pregunta si ya llegó.` y **antes** de `Cecilia\|Ya llegué, abuelita.` | **Añadir:** `Taller · 06:00\|Al fondo, alguien ha puesto la nota 13 en el altavoz. Su abuelita la canta por encima, entera, sin equivocarse en el luego.` | La memoria celebrada: la abuelita se sabe la canción entera. Es solo narración: **no** usar audio de su voz ni sintetizarla. |

**Revisado y que se queda igual:**
- «Hasta que un año ya no hubo nadie en el banco» habla del amigo de Odenht, no de la familia, y es ambiguo.
- La llamada del balcón, la nota de voz de la abuelita y el papá no se tocan.
- El balcón sigue terminando en «Llámame cuando llegues».

### 24.7. Lo que no cambia

- El corte en la nota de siempre y el «¿Y luego, hijita?».
- Las campanas.
- El nombre de Odenht en el billete y el anagrama de Thendo.
- Las dos medianoches.
- Los regalos.
- La dedicatoria final.

La lista de juegos no entra en el banco, ni en la canción, ni en la carta de Odenht.

### 24.8. Notas técnicas para GPT

- **`caja` (`finale.js`, `direction`):** los índices fijos `[1,4,7]` (`closeDetail`) y `[3,10,11,12]` (`rack`/`box`) cuentan desde el inicio de la escena. Las cuatro líneas nuevas del 24.5 (#10) van **después** de la línea 6 (`Tetera afinada`): revisar que los planos del cajón y de la estantería siguen cayendo en las líneas correctas. Lo más seguro es buscar por texto, como ya se hace con `launch` y `whistle`.
- **Amanecer:** se localiza por el prefijo `Taller · 06:00|`; añadir líneas no rompe nada.
- **`flood`:** pasa de 15 a 16 mensajes; el ritmo se ajusta solo.
- **Coro:** ver la tabla del 24.4. Si el banco de timbres no da para dos voces más, basta con la de Mateo en los coros y el texto del escaparate.
- **Pruebas:** F8 → «Canción y desaparición» (coro) y «Las doce en Lima» (#16). Luego, `node tools/guion.mjs --check`.

---

## 23. Revisión 4.0 · Para que llore: Odenht, las dos medianoches y el luego

**17 de diciembre de 2026.** Esta revisión ya está aplicada en el código (`src/story.js`, `finale.js`, `sound.js`, `epilogue.js`, `lastLeg.js`, `main.js`, `debug.js`) y en [GUION_JUGABLE.md](GUION_JUGABLE.md), regenerado con `node tools/guion.mjs`. **Manda sobre todo lo anterior**, incluidas la sección 20 y el apartado 22.3: la revisora ya no es literalmente Cecilia.

### 23.1. Qué le faltaba al guion para emocionar

1. En el clímax se explicaba demasiado: la revisora resumía su vida en el banco. Ahora se dice poco y se **muestra** con objetos: una carta sin mandar, una tarjeta, una foto.
2. Las frases de cabecera se repetían hasta gastarse. Se podan (23.7).
3. Cecilia no se rompía en el momento de cantar. Ahora la canción se le para en la nota de siempre, delante de todos (23.4).
4. Faltaba la Navidad de *ella*: Perú, la distancia y la hora de casa (23.5).

### 23.2. La revisora es Odenht: un fantasma de una Navidad que todavía no ha pasado

Decisiones del creador. La revisora es una **entidad fantasmal de Navidad** que guía a Cecilia. Debe **seguir coincidiendo con una Thendo/Cecilia del futuro**. No tiene móvil, no tiene ningún vínculo real con el Mateo de hoy y **no se cuenta su vida personal**. En su momento tuvo a alguien muy parecido a Mateo, sin nombre. Se llama **Odenht**.

- **Qué es.** El Fantasma de las Navidades Futuras de Dickens, con la cara de Cecilia: la Thendo de dentro de muchos años si esta noche se bajara en la cuarta parada. Viene «de una Navidad que todavía no ha pasado». Si Cecilia llega, esa Navidad no pasa nunca, y por eso desaparece contenta («Ya no hago falta»).
- **El nombre.** «Odenht» tiene las letras de **Thendo** desordenadas: Thendo con todo fuera de sitio. Es la firma secreta del personaje.
- **Lo único que cuenta de su pasado.** Alguien muy parecido a Mateo la esperó en ese banco hasta el último tren («El nombre da igual: el banco es el mismo»). Se bajó «por si llegaba y no era suficiente». Él la esperó muchas Navidades y ella decía «el año que viene», «hasta que un año ya no hubo nadie en el banco». Un día dejó de encender la cámara «para descansar», pensando que nadie lo notaría. Escribió que «hubo un problema con los trenes» y deja bajo la placa la carta que nunca mandó (sin sello ni nombre).
- **La leyenda de Herr Baumann** (antes Odermatt; se cambió para que no sonara como Odenht): en Nochebuena viaja una revisora de más, «de una Navidad que todavía no ha pasado», con «su misma cara, con más años».

**Cómo sale su nombre, sin forzarlo (tres tiempos).**
1. *Siembra.* En el coche 01 asoma de su bolsillo un billete viejo del asiento 11. «El año y el nombre están borrados por el roce.» En el mirador se le escapa «¡Suba, Ceci…!» y, cuando Cecilia pregunta cómo sabe su nombre, contesta: «Lo pone en su billete».
2. *Revelación.* En el banco le regala ese billete. Con la luz del andén por fin se lee «ODENHT». Cecilia le devuelve el chiste: «Odenht. Lo pone en tu billete». Ella se ríe: «Eso te lo dije yo en el mirador. Hacía muchísimos años que nadie lo decía en voz alta». El nombre llega como respuesta a una broma ya plantada, no como una pregunta de ficha.
3. *Comprensión.* En el taller, tras leer la carta firmada «Odenht, asiento 12», Cecilia lee la firma letra por letra: «O, D, E, N, H, T… Son las letras de Thendo. Desordenadas. La que sería yo si me bajaba antes de tiempo». Es el último reconocimiento (Aristóteles) y llega cuando ella ya se ha ido. Después: «Buen viaje, Odenht».

**Rasgos de Thendo que Odenht conserva** (comprobados con la ficha privada del creador):

| Rasgo de Thendo | Dónde lo lleva Odenht |
|---|---|
| Gafas redondas y finas, lunares | El reflejo, el reconocimiento («Las gafas. Los lunares…») |
| Peruana; la chocolatada; Navidad en verano | Dice «chocolatada»; «Qué sol hacía ese verano» al ver la foto |
| Sandía, símbolo de los Thendones | Tatuaje descolorido; sandía de tres pepitas en el billete |
| Muy buena memoria | «Me sé este viaje de memoria. Cada luz / cada curva» |
| Sobreanaliza | Balcón: «Lo pensaba todo tres veces… una cuarta» |
| Canta y compone; la canción a medias | Toca la canción en el piano y se para en el mismo sitio; la tararea con voz vieja |
| Su abuelita y el «¿y luego?» | «Todas las tardes. En el patio»; «Hacía muchísimos años que no oía su voz» |
| El papá y la computadora | «A mí también me "cuidaba" la computadora» |
| Encender la cámara cada día | «Un día dejé de encender la cámara "para descansar"» |
| «En este canal siempre terminamos los juegos», «pasitos pequeños» | En la carta: «Pasitos pequeños. Y termina los juegos» |
| Humor seco en el momento justo | Las frutitas verdes («eso no se quita con los años»), «¿Con este uniforme?» |
| Teme no ser suficiente | «Por si llegaba y no era suficiente» |
| Su letra | «Reconoce la letra… es la suya, con más años» |

### 23.3. Cambios por escena

| Escena | Cambio |
|---|---|
| Prólogo | El móvil de Cecilia tiene dos relojes: «Zúrich 20:36 · Lima 14:36». |
| Leyenda | Baumann: «Siempre una revisora con farol. Nunca la misma cara». Viene «de una Navidad que todavía no ha pasado», tiene «su misma cara, con más años» y nunca baja en Sainte-Lyre. |
| Atar cabos | Respuesta correcta: «Yo, dentro de muchos años. La que sería si me bajo». |
| Reflejo | Baumann, dormido: «Este año bájese». |
| Llegada | «Es que yo nunca llegué a ver esto: alguien esperando en ese banco.» |
| Mateo | «¿Ves? Te lo dije. Lo especial es esperar.» (sustituye la frase de la cámara, que se reserva para el final). |
| Banco | Reescrito: quién la esperaba («alguien muy parecido a tu Mateo»), la cámara que dejó de encender, «una Navidad que todavía no ha pasado», el nombre en el billete, el regalo de la foto, el «Sí es para tanto», el billete que «llegue con el tuyo» y la carta sin mandar bajo la placa. |
| Taller | Carta firmada «Odenht, asiento 12», con la letra de Cecilia «con más años». Cecilia descubre que «Odenht» son las letras de Thendo. PD: se lleva la foto verde. «Buen viaje, Odenht» sustituye a «Todavía no te he dado las gracias». Se revela la foto de Mateo con la silla vacía. |
| Amanecer (nuevo) | 06:00 en Sainte-Lyre, 00:00 en Lima: videollamada, «Ya llegué, abuelita», el nacimiento, el panetón con «Ceci», la confesión del papá y el cierre «Sí. Me hizo bien». |
| Postal 5 | «Debajo de la placa del banco ya no está la carta de Odenht.» |
| Créditos | «Mateo, Vale, Inés, Mary, Herr Baumann y Odenht son inventados.» |

### 23.4. El clímax: la nota de siempre

**Recurso:** caída antes de la catarsis, y la voz de alguien querido que vuelve en el momento clave (*Moana*, *El rey león*, *Coco*).

1. «Faltan segundos para las doce. Cecilia cierra los ojos.» Componer el luego y empezar la canción entera.
2. **A los 10 s, en «tren»**, la canción se corta sola: es exactamente donde se cortaban las doce notas de voz. Se borran los recuerdos. Solo queda el zumbido del trompo.
3. Silencio de 3 s. Aparece, solo como texto: **«¿Y luego, hijita?»**. No se usa ninguna voz.
4. Botón **«Mantén pulsado para seguir cantando»** (1,8 s). Si se suelta antes, la barra vuelve a cero, sin castigo. Con teclado sirven Espacio, Intro o ↑.
5. La canción sigue desde ese punto y suenan **doce campanadas de medianoche**, una cada 1,9 s, por debajo de la voz.
6. Desde «ya llegó mi voz al río» (20 s): **Mateo levanta la cámara de su papá y dispara**. En el revelado, la silla junto a la estufa ya está vacía, mientras Odenht sigue marcando el compás detrás. La jugadora lo sabe antes que Cecilia, que tiene los ojos cerrados. Es suspense en el sentido de Hitchcock y el cobro de la frase plantada en la carta: «la cámara ve lo que uno todavía no ve».
7. A los 28 s la silla se vacía de verdad. Después, Mateo dice la frase de su papá: «Nunca le creí».

### 23.5. Las dos medianoches

**Recurso:** objeto que lleva el sentimiento (el reloj doble) y la Navidad de quien vive lejos («I'll Be Home for Christmas»).

- El encabezado muestra siempre la hora de Lima (seis horas menos), por ejemplo «00:00 · Sainte-Lyre · Lima 18:00».
- La nota de voz 13 sale con el texto «Abuelita: aquí está el luego.».
- Tras la despedida de las 00:20, la escena del amanecer. En Lima dan las doce. Su abuelita pregunta, por encima del ruido, si ya llegó, y Cecilia responde **«Ya llegué, abuelita»**. Es el cobro del «Llámame cuando llegues» del balcón.
- **Regla de voz:** las líneas de la abuelita con audio grabado no se tocan. En el amanecer ella no tiene diálogo nuevo: lo que dice se cuenta en la narración. No se dibujan caras de la familia; el teléfono se ve de espaldas.

### 23.6. Regalos y cobros

- **El regalo.** Cecilia le regala a Odenht la foto más verde de la aurora («Gracias por todo»). Odenht responde «No es para tanto», la frase de Cecilia; Cecilia le devuelve la de Inés: «Sí es para tanto». Las dos se oyen desde fuera y se ríen. Al final, Odenht se lleva la foto. **Recurso:** *El regalo de los Reyes Magos*, de O. Henry, y que un personaje se reconozca a sí mismo en otro (Aristóteles).
- **El papá.** Lo de la contraseña era un chiste; aquí se vuelve ternura. «Nunca necesité la contraseña: tus directos se ven sin ella. Solo quería sentarme un rato en tu silla. Desde ahí se te escucha más cerca.» Cecilia: «"Para cuidártela". Me estaba cuidando a mí.»
- **Cerrar el círculo.** En el banco, Odenht pregunta «¿Y te hizo bien?» y Cecilia contesta «Todavía no lo sé». En la última línea antes de las postales: «Sí. Me hizo bien.»
- **«Te guardo sitio».** El motivo se repite: Mateo en el banco, Cecilia con el asiento 12 y la familia con el trozo de panetón que pone «Ceci».

### 23.7. Frases repetidas, que ya no se gastan

- «No es para tanto»: se quitan la del apagón y la de la página de Mary, y la discusión del banco. Queda en Inés, en Mateo («deja de decir…»), en el regalo y en «No es para… Gracias».
- «La cámara ve lo que uno todavía no ve»: queda en la carta, en la nota de la funda y en el cobro final. En el montaje, la cita de Mateo pasa a ser «Lo especial es esperar».
- «En este canal siempre terminamos los juegos»: se quita del banco.
- Se quitan del banco las líneas del «cuento de pueblo», que ya dijo Baumann.

### 23.8. Ya estaba hecho o queda pendiente

- **Ya estaba hecho:** la música de cada borrador ya se corta en la misma nota (comentario en `song.js`). Es lo que hace funcionar el corte del clímax.
- **Para el creador (validar):** son detalles inventados sobre la familia real de Thendo. Cámbialos si no le suenan verdaderos: la confesión del papá, el nacimiento con el Niño a las doce y el panetón con «Ceci».
- **Para el creador (opcional):** si se reúnen con permiso mensajes reales de Thendones, `real=true` en `thendones.js` añade la línea de que son de verdad. Claude no recopila nombres del chat.
- **Para GPT (arte, opcional):**
  - El sobre sin sello bajo la placa del banco.
  - Una imagen del taller al amanecer: estufa casi apagada, Mateo dormido con la flauta, el plato con las frutitas verdes en fila, el móvil de espaldas. Ahora mismo se usa `taller.webp`.
  - Que la foto revelada de Mateo muestre a Cecilia y el trompo además de la silla. Ahora se usa `silla-vacia.webp`.
- **Pruebas:** en el panel F8 (`?debug=1`) hay un acceso nuevo, «Las doce en Lima». La canción y el amanecer se probaron en Chrome sin ventana: sin errores en consola.

---

## 22. Versión jugable y continuidad vigente

**Corte del 16 de diciembre de 2026 · Revisión de guardado 39.** Este apartado recoge la puesta en escena posterior a la revisión 3.9. Las secciones 1 a 21 conservan la evolución del proyecto. Si una indicación antigua contradice una escena actual, toma como referencia el recorrido que sigue.

- [Guion jugable completo](GUION_JUGABLE.md). Transcripción por escena, variantes, cartas, pistas, soluciones, cuaderno, postales y dedicatoria. Hay spoilers.
- [Guía de dirección y recursos](HISTORIA_Y_ASSETS.md). Cámara, sonido, modelos, tiempos, código y pruebas de continuidad.
- [Panel de pruebas local](http://127.0.0.1:8261/?debug=1). Los turnos de esta revisión se cuentan desde 1, como en F8. Para localizar el mismo turno en `s.line`, resta uno.

### 22.1. La pregunta que atraviesa el viaje

En el andén de Zúrich, Cecilia ensaya una disculpa antes de que alguien le pida explicaciones. Le preocupa que, después de quince años, media canción sea muy poco para llevarle a Mateo. Al llegar descubre que él tampoco terminó lo que había empezado. De niño quería tocar con ella. Guardó la flauta al emigrar y lleva treinta cilindros intentando dar con un final que suene a Cecilia.

El viaje le ofrece ocasiones de hacer por otras personas lo que le cuesta aceptar para sí. Recuerda algo que Inés necesita. Ayuda a Vale a salir de su escondite cantando lo poco que tiene. Se queda junto a Mary mientras esta intenta escribir. Cada gesto recibe su respuesta en el taller y, un año después, en las postales. Conviene dejar que el jugador recuerde esas escenas antes de que un personaje le explique su sentido.

### 22.2. Recorrido y consecuencias

| Momento | Qué pone en juego | Dónde vuelve |
|---|---|---|
| [20:36 · Zúrich](GUION_JUGABLE.md#esc-intro) | Cecilia borra la toma de diez segundos. La mano de la puerta lleva una sandía. | La canción llega entera a Abuelita como nota 13. El tatuaje reaparece en el cuaderno. |
| [20:40 · La carta](GUION_JUGABLE.md#esc-sobre) | Mateo manda la cámara y esconde CANTA en la carta. Inés se fía de la memoria de Cecilia. Se puede enviar la disculpa o escribir «Ya voy». | El gorro vuelve a la cuarta parada. La revisora recuerda el mensaje elegido en el banco. |
| [Papá](GUION_JUGABLE.md#esc-papa) | Interrumpe tras completar dos lugares del primer coche. Las tres respuestas sobre la contraseña tienen réplicas distintas. | Ventana azul, llamada y primera visualización del vídeo. |
| [21:30 · Comedor](GUION_JUGABLE.md#esc-nina) | Vale aprende la letra con dibujos. El trompo acompaña el canto. En la curva hay cosas que Cecilia puede sujetar y una que siempre se le escapa. | La cuarta ronda del escondite, el trompo de Mateo y el impulso para cantar. Investigar el panetón añade una pareja a «Atar cabos». |
| [22:15 · El túnel](GUION_JUGABLE.md#esc-apagon) | El escondite cambia de sentido al apagarse la luz. Mary deja ver un comienzo que le avergüenza. | «Mala vale. En blanco, no.» sostiene el segundo intento de Cecilia. Mary vuelve a escribir en la postal. |
| [Cuarta parada](GUION_JUGABLE.md#esc-butaca) | Cecilia puede bajar, quedarse o dejar correr el tiempo. Si baja vuelve a subir. Inés sí termina su viaje. | La revisora describe el futuro en que Cecilia tomó el tren de vuelta. La respuesta de Cecilia depende de su decisión. |
| [22:55 · Balcón](GUION_JUGABLE.md#esc-balcon) | Cecilia intenta subir el vídeo del día. Escoge tres luces entre cinco. Abuelita pide que la cuiden. Vale abre el pestillo. | La frase «cuídemela» vuelve en el banco. La pregunta «¿Y luego?» da nombre a la composición. |
| [23:05 · Salón y mirador](GUION_JUGABLE.md#esc-aviso) | El piano se detiene en la misma nota. Para fotografiar la aurora hay que esperar. La revisora aparece a medias en la foto de grupo. | La manga deja pasar las luces. La bufanda perdida vuelve al banco. Si se contó un cuento, se reconoce en la conversación final. |
| [23:30 · Último tramo](GUION_JUGABLE.md#esc-despedidas) | Mary y Vale se despiden. Herr Baumann cuenta la leyenda. Los hilos entre «Ella» y «Yo» dibujan una silueta. | Cecilia llega al banco con una sospecha propia. El jugador ya ha podido formularla. |
| [23:58 · Sainte-Lyre](GUION_JUGABLE.md#esc-llegada) | Mateo espera con la sandía del chat. El jugador decide cuándo acercarse y cuándo sentarse. | La invitación de Cecilia permite que la revisora vea por primera vez el taller. |
| [Medianoche · Taller](GUION_JUGABLE.md#esc-caja) | Cecilia acepta compañía, escoge cuatro notas y termina la canción. | La silla, la carta, la gorra y la respuesta de Abuelita cierran la noche. |
| [00:20 · Despedida y regalo](GUION_JUGABLE.md#esc-end) | El epílogo muestra seis estampas de un año después. Los créditos se dirigen a Thendo. | La dedicatoria da acceso a la canción, la pista para cantar, las fotos y «Para un día difícil». |

### 22.3. La revisora y la lógica del desenlace

> **Sustituido por la sección 23.2.** La revisora ya no es la Cecilia de una vida posible: es Odenht, un fantasma de Navidad de otra época, que se parece cada año a quien acompaña. Lo que sigue queda como archivo.

Hay un desenlace compartido. Las decisiones modifican la memoria de la noche, las fotos, las réplicas y la música. La revisora es la Cecilia de una vida posible, cuarenta años después de regresar a Zúrich. En esa vida Mateo esperó hasta el último tren, acabó cerrando el taller y el contacto quedó reducido a una sandía por Navidad. La visita de esta noche le permite ver lo que se perdió. Cuando ofrece la mano en el estribo recuerda lo que dolió no encontrarla.

1. **Reconocimiento.** En [el banco](GUION_JUGABLE.md#esc-banco), primero habla mirando las vías. Al girarse, la misma sonrisa y las gafas sostienen el «Eres yo». Deja que Cecilia haga la identificación.
2. **Sospecha.** En la foto se ven las luces a través de la manga. Cecilia conecta la imagen con el parpadeo en la cuarta parada. La revisora le cuenta cuándo recibió el billete. Se guarda el destino de ese viaje.
3. **Intimidad.** Al mirar la aurora, la revisora relaciona la espera de la cámara con lo que otros ya han visto en Cecilia. El billete del 11 pasa de una a otra. El recuerdo de la voz de Abuelita abre el momento de las lágrimas. Después llega la invitación al taller y vuelve la bufanda.
4. **Promesa.** En el taller, Cecilia ve el dibujo de la silla a través del abrigo. Pregunta si se quedará a escuchar la canción entera. La respuesta exacta es «Hasta la última nota. Te lo prometo». No anunciar antes la desaparición ni introducir una opción para sacrificarla.
5. **Comprensión tardía.** La revisora escucha hasta el final. Cecilia abre los ojos, empieza «¿Oíste? Al final sí me salió el…» y encuentra la silla vacía. Lee el reverso de la tarjeta del 12. «Yo creía que después íbamos a aplaudir las dos». Solo entonces intenta darle las gracias.
6. **Después del silencio.** Mateo acerca un taburete. El silbato permite soltar el plano de la silla. La primera risa llega cuando a Cecilia le queda grande la gorra. La nota 13 ya tiene final. «Ese es el luego, hijita. Feliz Navidad.»

La identificación y la desaparición son dos revelaciones distintas. La primera sucede en el banco. La segunda, en casa de Mateo. Las indicaciones antiguas sobre una despedida explícita, huellas de salida o finales alternativos quedan archivadas.

### 22.4. Cómo mantener estos documentos

Desde la carpeta `tren`, ejecuta `node tools/guion.mjs` para reconstruir [GUION_JUGABLE.md](GUION_JUGABLE.md) y `node tools/guion.mjs --check` para comparar la copia con las fuentes. El exportador lee los datos del juego sin abrir el navegador. Una rama sin describir o una acción desconocida requiere actualizar [el generador](tools/guion.mjs). Los tiempos de los efectos, la lógica condicional del balcón y las instrucciones de cámara se revisan a mano cuando cambia la implementación.

Antes de modificar una escena, comprueba la entrada, el último turno y el primero de la escena siguiente. Anota aquí los cambios de intención y en [HISTORIA_Y_ASSETS.md](HISTORIA_Y_ASSETS.md) los cambios técnicos. Conserva los índices de las partidas existentes o crea una migración en `main.js`. La revisión documental no cambia la versión de guardado.

---

## Archivo de diseño · Revisiones 3.0 a 3.9

Las instrucciones que siguen pertenecen a sus respectivas revisiones. La [sección 22](#22-versión-jugable-y-continuidad-vigente) y la transcripción jugable recogen las decisiones posteriores.

**Revisión 3.1 (lee esto primero si ya empezaste a implementar la 3.0)**
- La enseñanza central ya no usa la escarcha, sino la aurora: «Los colores estaban ahí todo el rato» (secciones 1, 2 y el banco). *Ya aplicado en el código.*
- Nuevo: **camino al mirador** con todos los acompañantes, en cinemática (sección 10).
- Cambia: la canción de Cecilia pasa a ser **voz y acordes**, no cuatro notas; incluye el minijuego final «El luego» y cómo aproximar una voz humana (sección 11).
- Cambia: **el capítulo 5 entero**, con llegada cinematográfica, clímax y la silla vacía (sección 12), y su música (sección 13).
- Assets de esta revisión: sección 14.

**Revisión 3.9 (16 de diciembre)** · sección 21: revisión de coherencia de todo el guion, con 31 correcciones ya aplicadas en el código. Si dos secciones no coinciden, manda la más nueva (21.6).

**Revisión 3.8 (16 de diciembre)** · sección 20. La revisora ya no es «Cecilia de mayor, que se bajó»: es **la Cecilia que sería si se bajara esta noche**, un futuro posible que se borra cada vez que Cecilia sigue. Resuelve la contradicción con Mateo. Además, decisión irreversible antes de la canción («Cuando la termines, yo ya no voy a estar») y carta de agradecimiento en la tarjeta del asiento 12.

**Revisión 3.7 (16 de diciembre)** · sección 19. Nuevo capítulo «El último tramo», entre el mirador y Sainte-Lyre, para preparar el banco:
- despedidas de Mary y Vale (Vale revela que la revisora se sabe la canción);
- Herr Baumann cuenta la leyenda del revisor de Nochebuena;
- minijuego «Atar cabos»;
- la revisora tararea la canción en el reflejo de la ventanilla: «Aquí no puedo. En el andén.»

En Sainte-Lyre se añade el paseo hasta el banco y la revelación pasa a nacer de la escena; el banco ya no tiene acertijo.

**Revisión 3.6 (16 de diciembre)** · sección 18:
- Mary tiene una regla clara: «Una página al día. Mala vale. En blanco, no.» En el mirador, un momento propio le lee a Cecilia su página tres y le pregunta por sus doce notas de voz borradas.
- El señor de la corona, Herr Baumann, se presenta en el capítulo 1 y tiene su momento en el mirador: «Duermo en todo lo que no importa».

**Revisión 3.5 (16 de diciembre)** · sección 17. Mateo también era músico de niño: era «la orquesta» de Cecilia con el zumbayllu de su abuelo y una flauta. Dejó la música el día del taxi, y en el clímax vuelve a tocar.

**Revisión 3.4 (16 de diciembre)** · sección 15.6 reescrita. El balcón deja de ser un monólogo de reflexiones. Cecilia sale para subir su video del día, se queda encerrada con la revisora y las reflexiones salen conversando, con humor.

**Revisión 3.3 (16 de diciembre)** · sección 16. Nuevo final:
- Cecilia se bloquea en la misma nota.
- Llegan los mensajes de los Thendones; ella dice «gracias» en vez de «no es para tanto».
- Compone el luego y le envía la canción a su abuelita.
- Epílogo en postales y créditos con el agradecimiento de toda la comunidad.

Esta revisión sustituye el menú de los tres finales y la carta de 15.9.

**Revisión 3.2 (16 de diciembre)** · sección 15
- **El balcón del coche 03**: escena reflexiva con las luces del valle y la videollamada de la abuelita.
- **Interrupciones**: el mensaje del papá, Vale en el cristal y la llamada final.
- **Escenas opcionales**: el misterio del panetón y los cuentos del salón.
- **Una moraleja por sección** y la guía de voz de Cecilia.
- **Desenlace como regalo**: el tablón de los Thendones, la carta y el botón «Para un día difícil».

**Convenciones**
- Diálogo: `Quién|Texto`, igual que en `story.js`. `Cecilia · Piensa` es monólogo interior: se muestra en cursiva y sin retrato.
- `[CÁMARA]`, `[ACCIÓN]`, `[SONIDO]`, `[MÚSICA]` y `[MECÁNICA]` son instrucciones de puesta en escena. No se muestran al jugador.
- Las pistas `[MÚSICA]` usan los nombres de `src/ost.js`: `anden`, `gira`, `hielo`, `martes`, `foto`, `puente`, `vuelta`.
- Duración objetivo: 35–40 minutos. La v2 dura unos 30; las escenas nuevas suman unos 8.

---

## 1. Columna vertebral: qué le pasa a Cecilia por dentro

Una historia madura no es una lista de escenas bonitas: es una persona que cambia. Esta es la estructura del cambio de Cecilia, siguiendo el método de John Truby (*Anatomía del guion*): herida, debilidad, necesidad, deseo, revelación.

| Pieza | En esta historia |
|---|---|
| **Herida (lo que pasó antes)** | El último verano en el barrio, Cecilia le cantaba a Mateo su canción en un banco. La mamá de Mateo lo llamó desde el taxi que se lo llevaba a Suiza y la canción se cortó en la cuarta nota. Desde entonces Cecilia siempre se para ahí. Ella «no se acuerda»; en realidad no quiere acordarse. |
| **Debilidad** | Se esconde y se hace pequeña. Borra las notas de voz antes de que alguien las oiga, contesta «no es para tanto» a todo lo bueno y deja las cosas a medias por miedo a que lo siguiente sea peor que el principio. Además siempre da y casi nunca se deja dar. |
| **Deseo (lo que persigue)** | Llegar a Sainte-Lyre con la canción terminada y descubrir qué es eso que Mateo «no puede mandar por foto». |
| **Necesidad (lo que de verdad le falta)** | Dejarse encontrar: que la vean incompleta e imperfecta y aun así quedarse. Y aprender a recibir («Esta vez invito yo»). |
| **Oponente** | Su propio miedo, que toma forma de objeto: el tren de vuelta a Zúrich en la cuarta parada. |
| **Mentora** | La revisora: la Cecilia que sería si esta noche se bajara antes de tiempo. Existe mientras Cecilia pueda rendirse y se borra cada vez que sigue (ver §20). |
| **Revelación final** | «No vine a traer una canción terminada. Vine a que me encontraran.» |
| **Nuevo equilibrio** | Termina la canción sin prepararla, con una nota rara y acompañada. Y sale en una foto. |

**Tema en una frase:** lo que piensas de ti cuando tienes miedo no es lo que eres. Dicho con las imágenes del juego: *a simple vista, con miedo, todo se ve gris; los colores estaban ahí todo el rato*. La imagen es la aurora, porque es lo que el jugador **hace**: a simple vista ve una nube gris y, si aguanta quieta tres segundos con la cámara, aparecen los colores. (En la v3.0 la imagen era la escarcha; se descartó porque el jugador no la vivía y porque en el Perú «escarcha» también es la purpurina de las manualidades.)

**Imagen inicial e imagen final (espejo).** Blake Snyder (*¡Salva al gato!*) pide que la primera y la última imagen se respondan para que el cambio se vea sin explicarlo:
- **Primera imagen:** Cecilia sola en una tormenta de nieve, pequeña frente a un tren inmenso, mirando desde fuera las ventanillas iluminadas donde otros celebran.
- **Última imagen:** la cámara sale del taller de Mateo hacia la nieve. Ahora la ventana iluminada es la de Cecilia: dentro hay tres personas y una caja de música. Ya no nieva con viento; cae nieve mansa.

---

## 2. Las enseñanzas (y quién las trae)

Regla de escritura: **ninguna enseñanza se explica con un discurso.** Cada personaje la *hace* delante de Cecilia, y solo al final, en el banco, la revisora dice una frase que las une. El jugador las descubre antes que Cecilia.

| # | Enseñanza | La trae | Cómo se muestra (no se dice) | Frase que queda |
|---|---|---|---|---|
| 1 | Lo difícil es el primer escalón | La mano de la revisora (prólogo) | Cecilia duda con un pie en el estribo y una mano le ayuda a subir | «Lo difícil era el primer escalón.» |
| 2 | Lo imperfecto hecho con cariño abriga igual | Inés | El gorro con un punto mal le queda torcido al bebé y nadie lo busca | «Nadie busca el punto mal.» |
| 3 | Lo que dejaste a medias puede seguir | Vale (comedor) | Vale exige el «luego» de la canción | «Todas las canciones tienen luego.» |
| 4 | **Lo bonito de esconderse es que te encuentren** | **Vale (túnel)** | El escondite deja de ser un juego cuando nadie la encuentra; sale gracias a una canción a medias | «Si no te encuentra nadie, ya no es un juego. Es estar sola.» |
| 5 | Lo hecho vale más que lo perfecto, y acompañar ya es ayudar | Mary | «Una página al día. Mala vale. En blanco, no.» Cecilia «solo sujetó el papel»; Mary le cuenta sus doce notas borradas | «Mala vale. En blanco, no.» (ver §18) |
| 6 | Hay belleza que solo aparece si esperas quieta | La aurora y Mateo | A simple vista, una nube sucia; con tres segundos de exposición, verdes y rosas | «Lo especial es esperar.» |
| 7 | No te bajes antes | La revisora y la cuarta parada | La revisora se bajó y se perdió el final; Cecilia elige | «Tú no te bajes antes.» |
| 8 | Dejarse dar | Mateo | «No prepares nada. Esta vez invito yo.» | «Le faltabas tú.» |
| — | **Síntesis** | La revisora, en el banco | Une todo con la imagen de la aurora y le devuelve a Cecilia su propia frase del mirador | «Tú lo dijiste en el mirador: estaba ahí todo el rato.» |

La 4 es la que pediste: la trae Vale y es el centro de la novedad de esta versión. Se apoya en una idea muy citada del psicoanalista infantil D. W. Winnicott: esconderse es un placer, pero que no te encuentren es un desastre. No se cita su nombre en el juego: lo dice una niña de siete años, con sus palabras.

---

## 3. Referencias investigadas y qué tomamos de cada una

No copiamos ninguna obra: tomamos estructuras e ideas y las contamos con nuestros personajes.

| Obra | Qué tomamos | Dónde aparece |
|---|---|---|
| **Jorge Luis Borges, «El otro»** (*El libro de arena*) | Un Borges anciano se encuentra con su yo joven en un banco frente a un río. Los dos dudan de qué es real. | La escena del banco. La revisora no explica cómo es posible: «Hay trenes que pasan dos veces.» |
| **Charles Dickens, *Canción de Navidad*** | Un fantasma del futuro que enseña lo que pasará si no cambias. Aquí es amable: viene a acompañar, no a asustar. | La revisora como «fantasma de la Navidad futura» con farol. |
| **Rainer Maria Rilke, *Cartas a un joven poeta*** | Ten paciencia con lo que no está resuelto y vive las preguntas sin exigir respuestas ya. | El monólogo del andén está hecho de preguntas sin respuesta. En el banco, la revisora contesta: «A veces una sube para averiguarlo.» |
| **Constantino Cavafis, «Ítaca»** | Pide que el camino sea largo: el viaje te transforma más que la llegada. | La revisora en el capítulo 1: «Mucha gente se baja antes, justo cuando el viaje se pone bonito.» |
| **Antoine de Saint-Exupéry, *El principito* (el guardagujas)** | Los adultos viajan en trenes sin saber qué buscan; solo los niños lo saben y pegan la cara al cristal. | Vale es la única que sabe lo que busca: el trompo, el «luego», que la encuentren. En el salón es la primera en pegar la nariz a la ventana. |
| **José María Arguedas, *Los ríos profundos* (cap. VI, «Zumbayllu»)** | El trompo andino cuyo zumbido calma el miedo y lleva mensajes lejos. | El zumbayllu de Vale; el verso «lleva mi voz por el río»; en el túnel, el zumbido que guía en la oscuridad. |
| **Kenji Miyazawa, *Noche en el tren de la Vía Láctea*** | Un tren nocturno bajo las estrellas como viaje interior, con la amistad y la pregunta por la felicidad verdadera. | El tono nocturno; el mirador con la aurora como «parada» fuera del mundo. |
| **Haruki Murakami, *Los años de peregrinación del chico sin color*** | Reencontrar a un amigo de la infancia para entender una herida antigua. | Mateo y Cecilia: quince años, una canción cortada, la estación como lugar de reencuentro. |
| **Mary Shelley** | La autora que escribió su obra más famosa muy joven, sin saber si estaba a la altura. | Mary y su página tres. |
| **D. W. Winnicott (psicoanálisis infantil)** | Esconderse es un placer; que no te encuentren, un desastre. | El escondite de Vale y su frase. |
| **Blake Snyder, *¡Salva al gato!*** | Imagen inicial y final en espejo; el tema se enuncia pronto, en boca de otro personaje. | Prólogo y plano final; «Lo difícil era el primer escalón». |
| **John Truby, *Anatomía del guion*** | Herida, debilidad, necesidad, deseo y revelación. | Sección 1. |
| **Cine de trenes (*Asesinato en el Orient Express*, *Alarma en el expreso*)** | El tren detenido en la nieve como espacio cerrado de misterio; una señora mayor de la que nadie sabe quién es. | El prólogo en la nieve; la revisora. Solo es una referencia de tono: no se reproduce ninguna escena. |

---

## 4. Mapa de ritmo

| Min. | Escena | Tipo | Gancho que deja abierto |
|---|---|---|---|
| 0–3 | **Prólogo: el andén en la tormenta** | NUEVO · cinemática | ¿Por qué viaja? ¿De quién es esa mano? |
| 3–9 | Cap. 1 · La carta | IGUAL + retoques | Asiento 12 reservado. «Te lo cuento en el andén.» |
| 9–17 | Cap. 2 · El comedor | + 2 minijuegos | La revisora sabe cosas que no debería. Vale se escapa. |
| 17–26 | Cap. 3 · El túnel | **Escondite** (NUEVO) + papeles de Mary + cuenta atrás | ¿Quién lleva el farol rojo? ¿Se vuelve a Zúrich? |
| 26–33 | Cap. 4 · La aurora | + foto de grupo | «¡Suba, Ceci…!». El billete del asiento 11. |
| 33–40 | Cap. 5 · Sainte-Lyre | CAMBIA | Revelación y final. |

**Momentos divertidos (uno por capítulo como mínimo):**
1. El candado CANTA (ya existe).
2. **¡La curva!** Salvar las tazas de chocolate (NUEVO).
3. **Hacer bailar el zumbayllu** (NUEVO).
4. **El escondite a oscuras**, con «frío, frío / caliente» (NUEVO, sustituye a la caza actual).
5. **Las bolitas de papel de Mary** (NUEVO).
6. **El tren de vuelta sale en 3:00**: decisión con reloj (CAMBIA).
7. Fotos de la aurora (ya existe) y **foto de grupo con temporizador** (NUEVO).
8. Componer las cuatro notas (ya existe).

---

## 5. Prólogo · «El andén» (NUEVO, sustituye a `prologue`)

**Objetivo dramático:** que el jugador sienta el tamaño del viaje antes de subir, conozca la duda de Cecilia por dentro y vea la primera pista de la revisora sin saber que lo es.

**Puesta en escena general**
- **Formato:** pantalla con bandas negras de cine (2.35:1). Los textos aparecen como subtítulos abajo, sin caja, con el botón «Siguiente →» discreto. Espacio avanza.
- **Tiempo:** tormenta de nieve **moderada**. Viento de unos 30 km/h, copos en diagonal y ráfagas cada 8–10 s que difuminan las farolas. Visibilidad de unos 150 m: la cola del tren se pierde en la nieve. Así se ve que el tren es inmenso.
- **Lugar:** andén exterior de una gran estación genérica de Zúrich, de noche. Marquesina metálica, farolas con halo, panel de salidas. **Sin logotipos reales** (ni SBB ni ningún otro).
- **El tren, Nocturno 026:** locomotora más 9 coches, unos 230 m. Azul noche `#14344a` con una franja dorada `#e2af65`, ventanillas cálidas encendidas y el foco de la locomotora atravesando la nieve. Números de coche visibles: del 09 (al fondo del andén) al 01 (detrás de la locomotora).
- **Cecilia:** abrigo burdeos, bufanda roja, gorro o capucha, mochila y la funda de cuero de la cámara al hombro. Gafas redondas doradas. Camina; no corre hasta el plano 6.
- **Detalle importante:** su billete es del **Coche 01** y entra por el final del andén. **Tiene que recorrer el tren entero.** Ese paseo es la cinemática.
- **Sonido:** viento, crujido de pasos en la nieve, zumbido eléctrico del tren parado, una megafonía lejana que no se entiende.
- **Música:** silencio hasta el plano 3; entonces entra `anden` muy bajo y crece hasta la puerta.

### Plano 1 · Gran plano general, grúa que baja (8 s, sin texto del jugador)
`[CÁMARA]` Empieza a 25 m de altura, detrás del final del andén, mirando a lo largo del tren. Baja despacio hasta 6 m. El tren ocupa la diagonal del encuadre y desaparece en la nieve.
`[ACCIÓN]` Al fondo, diminuta, una figura con bufanda roja entra en el andén.
Rótulo: `Zúrich · 24 de diciembre · 20:36`

### Plano 2 · Travelling bajo junto a las ruedas (10 s)
`[CÁMARA]` A 0,6 m del suelo, entre el borde del andén y los bogies, avanzando hacia la locomotora. Los coches se ven enormes; la nieve se acumula en los ejes y pasan ventanillas cálidas por arriba.
`[ACCIÓN]` Cecilia entra en cuadro caminando en la misma dirección. Levanta la vista hacia el tren.
```
Cecilia · Piensa|¿Qué hago aquí?
```

### Plano 3 · Seguimiento por la espalda (cámara a 2 m detrás, a 1,6 m de altura)
`[ACCIÓN]` Camina. A su izquierda pasan los números de coche: 09, 08, 07… Por las ventanillas se ve la vida de dentro, sin sonido: una familia que brinda, un señor dormido con una corona de papel, dos estudiantes repartiendo galletas. Ella va por fuera, en la nieve.
`[MÚSICA]` Entra `anden`, muy baja.
```
Cecilia · Piensa|Quince años sin ver a Mateo. Me escribe una carta, en papel y con sello, y yo cruzo medio mundo en Nochebuena.
Cecilia · Piensa|¿Quién hace eso? ¿Quién deja su casa, su gente y su silla de directos para ir a un pueblo de cuarenta y un habitantes?
Cecilia · Piensa|Hasta avisé en el canal: «Esta Nochebuena no hay directo». Los Thendones me llenaron el chat de corazones. Como si no pasara nada.
Cecilia · Piensa|Pensé que me haría bien. Salir. Mirar algo que no tenga botón de pausa.
Cecilia · Piensa|¿Y si no me hace bien? ¿Y si llego, lo veo y no sé qué decirle?
```

### Plano 4 · Frontal, la cámara retrocede delante de ella
`[ACCIÓN]` Vibra el móvil. Inserto de la pantalla con copos sobre el cristal.
```
Mateo · Mensaje|¿Ya subiste? Yo ya estoy en la estación de Sainte-Lyre. Llegué tres horas antes. No me juzgues.
Cecilia|Quince años sin vernos y me citas en un pueblo de 41 habitantes en plena Nochebuena. Muy tú.
Cecilia|¿Me vas a decir qué es eso que no me puedes mandar por foto?
Mateo · Mensaje|Si te lo mando por foto, lo miras dos segundos y me pones «qué lindo». Esto hay que verlo y oírlo en persona.
```

### Plano 5 · Bajo una farola, plano medio
`[ACCIÓN]` Se para bajo el halo de una farola; la nieve gira alrededor. Pulsa grabar en el móvil y canta bajito las cuatro notas. Se calla. Mira la pantalla.
`[MECÁNICA]` Aparece la nota de voz con su forma de onda: 0:04. **Solo hay un botón: «Borrar».** El jugador lo pulsa: es cómplice del miedo de Cecilia desde el primer minuto. Después se ve un contador: «Notas de voz borradas: 12».
`[SONIDO]` Suena el motivo (`{type:'motif'}`) más bajo y con más eco que en el resto del juego.
```
Cecilia|Doce intentos. Y en todos me paro en el mismo sitio.
```

### Plano 6 · El panel de salidas y la carrera
`[CÁMARA]` Contrapicado hacia el panel: `NOCTURNO 026 · SAINTE-LYRE · 20:40 · VÍA 7`, con un punto que parpadea: «Salida inminente».
`[ACCIÓN]` Al fondo, en la puerta del Coche 01, un farol **ámbar** se balancea: alguien espera. Cecilia echa a correr. Una ráfaga levanta nieve.
```
Megafonía|Nocturno 026 con destino Sainte-Lyre. Cierre de puertas en dos minutos.
Cecilia · Piensa|Coche 01. El primero, claro. Me voy al otro lado del mundo y me toca el otro lado del tren.
```

### Plano 7 · La puerta del Coche 01
`[CÁMARA]` Contrapicado desde el andén. La puerta abierta derrama luz cálida sobre la nieve; tres escalones metálicos con escarcha.
`[ACCIÓN]` Cecilia pone un pie en el primer escalón y se queda quieta. Mira atrás: el andén vacío, las luces de la ciudad y sus huellas, que la nieve nueva va borrando.
```
Cecilia · Piensa|Si me doy la vuelta ahora, nadie se entera.
Cecilia · Piensa|Le digo a Mateo que hubo un problema con los trenes. Él no preguntaría.
```
*(Esta idea vuelve en la cuarta parada y en el banco: es exactamente lo que hizo la revisora de joven.)*

### Plano 8 · Inserto: la mano
`[CÁMARA]` Primer plano. La revisora ofrece una sola mano abierta, con la palma hacia arriba. El farol ámbar cuelga de un gancho en el marco de la puerta. Solo se ven la mano y la manga con la franja dorada. La cara queda fuera de cuadro.
`[ACCIÓN]` Durante un segundo, con la luz del farol, se ve en la cara interna de la muñeca una **sandía tatuada y descolorida, con tres pepitas**. **El texto no la menciona.** Es una pista solo para quien mire.
```
Voz desde la puerta|Cuidado, que el estribo resbala.
```
`[ACCIÓN]` Cecilia toma la mano y sube.
```
Voz desde la puerta|¿Ve? Lo difícil era el primer escalón.
```

### Plano 9 · Las puertas se cierran
`[ACCIÓN]` Silbido neumático. Por la ventanilla de la puerta se ve el andén vacío. El tren arranca. Fundido a la vista en primera persona del Coche 01 (escena actual).
`[MÚSICA]` `anden` sigue sin corte.
```
Coche 01|El tren arranca y Zúrich se queda atrás, llena de luces. Cecilia se sienta en el 11, junto a la ventanilla.
Coche 01|En el asiento de al lado, el 12, hay una tarjeta: «Reservado · Zúrich → Sainte-Lyre». Las puertas se cerraron hace rato y no ha venido nadie.
```

**Si el navegador no puede con el 3D:** el prólogo se muestra con la ilustración I7 (sección 8) y los mismos textos.

---

## 6. Capítulos

Solo se escriben completas las escenas **NUEVAS** o que **CAMBIAN**. Las marcadas **IGUAL** se quedan como en `src/story.js` (el id va entre paréntesis).

### Capítulo 1 · La carta (20:40 · Coche 01 · `anden`)

- **Carta de Mateo** (`sobre`): IGUAL.
- **Revisora** (`revisora`): CAMBIA. Se añaden dos líneas tras «Billete, por favor»:
```
Revisora|Buenas noches. Billete, por favor.
Cecilia|¿Usted me ayudó a subir? Gracias por lo del estribo.
Revisora|Es mi trabajo. Que nadie se quede en el andén.
Coche 01|Es una mujer mayor, con el pelo gris recogido bajo la gorra y un farol de luz ámbar colgado del brazo.
… (sigue IGUAL: «¿Va hasta el final?», la sandía dibujada alrededor de tres perforaciones, el asiento 12)
```
- **Señora del abrigo** (`viajera`): IGUAL.
- **Cámara** (`camara`): IGUAL.
- **Mi móvil** (`asiento`): CAMBIA la primera línea:
```
Asiento 11|Cecilia abre la papelera del móvil. Doce notas de voz. Ninguna dura más de cuatro segundos. La última es de hace diez minutos, en el andén.
```
- **Ventanilla** (`cristal`): IGUAL.

### Capítulo 2 · El comedor (21:30 · `gira`)

- **Chocolate caliente** (`tazas`): IGUAL.
- **Foto vieja** (`postal`): CAMBIA. Se planta la herida sin explicarla:
```
Funda de la cámara|En un bolsillo de la funda hay una foto vieja. Dos niños en un banco, con los ojos entrecerrados por el sol.
Cecilia|Mateo y yo. Él con el zumbayllu que le hizo su abuelo. Yo con una sandía de tres pepitas dibujada en el dorso de la mano.
Al dorso|Con la letra de Mateo: «Navidad. Último verano en el barrio». Al año siguiente él ya vivía en Suiza.
Cecilia|Esa tarde le estaba cantando algo. No me acuerdo de qué.
Cecilia · Piensa|Sí me acuerdo.
Comedor|La revisora pasa junto a la mesa, mira la foto un segundo y sigue andando.
Revisora|Qué sol hacía ese verano.
Cecilia|¿Perdón?
Revisora|La foto. Se nota el sol. Siga, siga.
```

- **Niña del trompo** (`nina`): CAMBIA. Entra el minijuego **Hacer bailar el zumbayllu** (reglas en 7.2).
```
Comedor|Una niña de unos siete años intenta hacer girar un trompo de madera en el pasillo. Se le cae de lado. Lleva una flor amarilla en el pelo.
Vale|No me sale. Mi abuelo lo tira y baila un montón.
Cecilia|¿Eso es un zumbayllu?
Vale|¿Cómo sabes? Aquí nadie sabe cómo se llama.
Cecilia|Yo tenía un amigo con uno igual. A ver, préstamelo.
[MECÁNICA: zumbayllu · intento 1, sin canción]
Vale|¡Bailó! Pero mi abuelo dice que si le cantas, baila más rato.
Cecilia|Eso es un cuento de abuelo.
Vale|Pruébalo.
[MECÁNICA: zumbayllu · intento 2; mientras gira suena el motivo y el giro dura el doble]
Vale|¡¿Viste?! ¡Récord del tren! ¿Qué canción era esa?
Cecilia|Una que inventé de niña. «Gira, gira, zumbayllu, lleva mi voz por el río, súbela al tren de la nieve, que yo no conozco el frío.»
Vale|¿Y luego?
Cecilia|No tiene luego. Nunca la terminé.
Vale|Todas las canciones tienen luego.
choose('Vale te mira muy seria: «¿Tú eres cantante?»', …) ← IGUAL
```

- **Enseñar la canción** (`trompo`): Vale dibuja tres pistas en una servilleta. Cecilia identifica un verso por dibujo con ayuda de las adivinanzas de Vale. Cada error recibe una respuesta propia y conserva los aciertos. Al final Cecilia tapa la servilleta y Vale canta de memoria.
- **Revisora** (`ventano`): CAMBIA. Entra el minijuego **¡La curva!** (reglas en 7.1). La revisora predice exactamente lo que va a pasar: es una pista.
```
Comedor|La revisora se ha sentado un momento al final del comedor. Tiene delante un trozo de panetón y un café.
Revisora|Sujeten las tazas. En la próxima curva el chocolate se va de paseo. Y ese zumbayllu se va a ir debajo de un asiento.
Cecilia|¿Cómo sabe que viene una curva?
Revisora|Me sé este viaje de memoria.
[MECÁNICA: ¡La curva!]
Comedor|(Resultado según el jugador: «Salvaste las dos tazas y el panetón» / «Una taza menos; la mamá de Vale se ríe y sirve otra».) El zumbayllu rueda y se mete debajo de un asiento, tal como dijo. Vale se ríe.
Cecilia|¿Usted sabe lo que es un zumbayllu?
Revisora|En este trabajo se aprenden muchas palabras.
Comedor|En el plato de la revisora, las frutitas verdes del panetón están apartadas en un borde. Una por una.
Comedor|Se levanta y cambia la luz de su farol. Ahora es verde.
Revisora|Ámbar para avisar, verde para seguir, rojo para parar. Con este farol paro un tren entero.
```
- **Dibujo de Vale** (`dibujo`): IGUAL, incluida la salida de Vale corriendo detrás del zumbayllu.

### Capítulo 3 · El túnel (22:15 · Coche 03 · `hielo`)

#### Apagón en el túnel · «El escondite a oscuras» (`apagon`): REESCRITA

Reglas de la mecánica en 7.3. Aquí está la historia, ronda por ronda.

**Entrada (con luz)**
```
Coche 03|Cecilia cruza al coche siguiente detrás de Vale. Las luces son azuladas y casi no hay nadie: una chica que escribe en un cuaderno cerca de la puerta y la señora del abrigo, que dormita.
[ACCIÓN] Vale, al fondo del pasillo, recoge el zumbayllu del suelo y se lo mete en el bolsillo.
Cecilia|Vale, tu mamá te está llamando.
Túnel|El tren entra en un túnel largo. De pronto, frena de golpe.
fx({dark:true,shake:1,brake:true,track:null})
Coche 03|Se va la luz. Solo quedan las luces de emergencia, rojas y débiles, junto al suelo.
[ACCIÓN, VISIBLE] En la luz roja, una silueta pequeña con una flor amarilla cruza el pasillo corriendo y se mete entre dos asientos. Hay que verlo: así sabe el jugador que Vale se esconde, no que se pierde.
Vale|(entre risas) ¡Escondidas! ¡Cuenta hasta diez!
Cecilia|Vale, no es momento de…
Vale|¡Diez! ¡No vale mirar!
```

**Cuenta (minijuego 0)**
`[MECÁNICA]` Dos botones: «Contar con los ojos cerrados» y «Contar… mirando un poquito».
- **Ojos cerrados:** la pantalla se va a negro y se oyen pasitos (`steps`) y una risa. Vale se esconde en el sitio 1.
- **Mirando:** se ve a Vale correr al sitio 1, pero a mitad de camino se para en seco: «¡Tramposa! ¡Te vi mirando!». Se ríe y cambia al sitio 1 por otra ruta. No hay castigo: solo una broma.
```
Cecilia|… ocho, nueve, diez. ¡Voy!
Cecilia|No veo nada. El flash de la cámara se puede disparar sin sacar foto. Algo es algo.
```

**Ronda 1 · Entre los asientos (derecha, delante)**
`[MECÁNICA]` Girar la vista y disparar el flash. Vale contesta cada vez que la cámara se mueve: «¡Frío!», «¡Tibio!», «¡Caliente, caliente!».
- **Al encontrarla:** el flash la muestra agachada entre los asientos, con la flor asomando por encima del reposabrazos.
```
Vale|¡Ay! ¡Me encontraste! Otra vez, otra vez. ¡Cuenta!
```
- **Si falla:** el flash muestra asientos vacíos.
```
Vale|¡Frío! ¡Congelado!
```

**Ronda 2 · Debajo de la mesa (izquierda, cerca)**
- **Pista extra:** el zumbayllu se le cae del bolsillo y zumba en el suelo junto a ella (`hum`, con el sonido situado en su lado).
- **Al encontrarla:**
```
Vale|¡No vale! ¡Me delató el trompo!
```

**Ronda 3 · Detrás de ti**
`[MECÁNICA]` Vale está a la espalda de la cámara, agachada detrás de las piernas de la chica del cuaderno (Mary, a la que todavía no conocemos). Mientras Cecilia mira hacia delante, Vale grita: «¡Frío! ¡No mires atrás!», y así se delata. Aparece el botón «↻ Mirar atrás».
- **Al encontrarla:** el flash muestra a Mary, muy seria, tapando a Vale con su abrigo. Le asoman los zapatos.
```
Chica del cuaderno|I see nothing. Nothing.  ·  No veo nada. Nada.
Vale|¡Ella es mi equipo!
```
Es un momento de humor y deja presentada a Mary antes de su escena.

**Ronda 4 · Silencio (ya no es un juego)**
```
fx({shake:1.2,brake:true})
Coche 03|El tren da otro tirón. Chirría el metal. Las luces de emergencia parpadean y se apagan del todo.
Coche 03|Desde el comedor, lejos, la voz de la mamá: «¡Vale! ¡Valentina!». Ya no suena a juego.
Cecilia|Vale, ya está. Ganaste. Sal.
Coche 03|Nadie contesta. Ni «frío» ni «caliente». Nada.
```
`[MECÁNICA]` Mirar y disparar ya no sirve: el flash solo muestra asientos vacíos y Vale no contesta. A los dos intentos aparece la elección, como en la v2:
```
puzzle/elección: 'Vale está escondida y tiene miedo. Si gritas o la deslumbras, se va a esconder más.'
  ['Llamarla más fuerte', 'Cantar la canción del zumbayllu', 'Disparar el flash a todos lados']  → correcta: cantar
  Llamarla:  «Vale no contesta. Se oye un sollozo ahogado.»
  Flash:     «El flash la deslumbra. Se oye un llanto, pero no sabes de dónde viene.»
  Cantar:    (suena el motivo) Cecilia canta bajito: «Gira, gira, zumbayllu…». Desde el fondo, una vocecita sigue: «…lleva mi voz por el río».
```
`[ACCIÓN, VISIBLE]` Al fondo del coche, Vale se abraza las rodillas. Un farol rojo le ilumina la cara. Quien lo sostiene queda en sombra, sin rasgos reconocibles ni gorra que lo delate. Al acercarse Cecilia, el farol se alza y se aleja hacia la puerta. Vale levanta la mirada.

**Después (vuelve la luz)**
```
fx({dark:false,track:'hielo'})
Coche 03|Las luces vuelven una por una. El tren sigue despacio.
Vale|Al principio era un juego.
Cecilia|¿Y después?
Vale|Después me escondí tan bien que me dio miedo. Pensé que ya nadie me estaba buscando.
Cecilia|¿Y por qué no saliste?
Vale|Porque si sales sola, pierdes.
Cecilia|Eso no es perder, Vale.
Vale|En el escondite, sí.
Vale|Lo bonito de esconderse es que te encuentren. Si no te encuentra nadie, ya no es un juego. Es estar sola.
Cecilia · Piensa|Doce notas de voz borradas. Yo también me escondo muy bien.
Mamá de Vale|¡Vale! Gracias, de verdad. ¿Cómo la encontró con todo apagado?
Cecilia|Cantando. Bueno, cantamos las dos.
Vale|(bajito) La próxima vez te escondes tú y yo te encuentro.
```
*Entrada del cuaderno:* «Apagón en el túnel. Vale lo convirtió en un escondite. Al final dejó de contestar y la encontré cantando. Dice que lo bonito de esconderse es que te encuentren. No estaba sola. Vi un farol rojo a su lado. ¿Quién lo llevaba?»

- **Reflejo** (`espejo`): IGUAL.
- **La escritora** (`mary`): CAMBIA. Entra el minijuego **Las bolitas de papel** (7.4). Va después de «It has no ending» y antes de presentarse.
```
Mary|Sorry. The blackout made me lose my page. And thanks for not telling the kid I'm a terrible liar.  ·  Perdona. Con el apagón perdí la página. Y gracias por no decirle a la niña que miento fatal.
Cecilia|It was a long tunnel. What are you writing?  ·  Fue un túnel largo. ¿Qué escribes?
Mary|A story. I have to read it on Monday at a writing workshop in Geneva. It has no ending.  ·  Un cuento. Tengo que leerlo el lunes en un taller de escritura en Ginebra. No tiene final.
Asiento del fondo|La mesa está llena de bolitas de papel. Cecilia desarruga una.
[MECÁNICA: Las bolitas de papel]
Mary|That one? It's the worst one.  ·  ¿Esa? Es la peor.
Cecilia|Es la única que suena a ti.
Mary|I'm Mary. Yes, like Shelley. My mum's idea. No pressure.  ·  Me llamo Mary. Sí, como Shelley. Idea de mi mamá. Cero presión.
choose('¿Qué le dices a Mary?', …) ← IGUAL
```
- **Página de Mary** (`pagina`): IGUAL. Si existe `s.maryLine`, la primera línea de la página fotografiada es la frase que eligió el jugador.
- **Cuarta parada** (`butaca`): CAMBIA. Hay reloj (7.5) y la idea del andén vuelve como un eco.
```
Butaca|El tren frena: cuarta parada. Inés se pone el abrigo y saca el gorro de la bolsa.
Inés|Me bajo aquí. Gracias, ¿eh? Sin tu memoria inútil yo terminaba en Italia.
Andén|En la vía de enfrente espera otro tren con el letrero encendido: «Zürich HB · 22:52». El último de la noche.
[MECÁNICA: aparece el reloj 3:00 y empieza a bajar]
Cecilia · Piensa|Otra vez la idea del andén de Zúrich. Bajo, vuelvo y le digo a Mateo que hubo un problema con los trenes. Él no preguntaría.
Cecilia · Piensa|Quince años después, llegar con cuatro notas y un «perdón». Seguro que él se imagina otra cosa.
choose('El tren de vuelta sale en tres minutos.',['Bajar al andén','Quedarme en mi asiento'],'stay')
   (Si el reloj llega a 0:00 sin elegir, cuenta como «Quedarme»: Cecilia no decide, y el tren de Zúrich se va solo.)
   Línea extra solo en ese caso: «Cecilia · Piensa|No decidí nada. Y aun así seguí aquí.»
… (el resto, IGUAL que la v2: el gorro torcido y «Nadie busca el punto mal»)
```
- **Revisora** (`rojo`): CAMBIA, con dos líneas nuevas al final del intercambio sobre el farol:
```
Cecilia|Era usted la que estaba con Vale, ¿no? Reconocí el farol.
Revisora|Alguien tenía que quedarse quieta a su lado. Encontrarla le tocaba a usted.
Cecilia|¿Por qué a mí?
Revisora|Porque usted sabía la canción.
```
- **Mensajes** (`mensajes`). La sandía es la firma de Mateo en las despedidas del chat. En el andén, el mismo gesto sirve para recibir a Cecilia. Las tres pepitas unen la foto de Cecilia, el tatuaje de la revisora y las perforaciones de ambos billetes.
```
Mateo · Mensaje|Hace dos años que veo tus directos. Casi nunca escribo. Pero cuando te despides, siempre te mando esto. 🍉
Cecilia|¿Tú eres el de la sandía?
Mateo · Mensaje|Culpable. Lo de por qué te escribí justo este año sí te lo cuento en persona. Y mira el cielo. Ya empezó.
Cecilia · Piensa|Dos años escondido detrás de una sandía. Y yo pensando que la que se escondía era yo.
```

### Capítulo 4 · La aurora (23:05 · Salón y mirador · `foto` → `puente`)

- **Aviso** (`aviso`): CAMBIA una línea, por el guardagujas de *El principito*:
```
Salón|Todo el mundo se pega a las ventanillas. Vale es la primera: aplasta la nariz contra el cristal.
```
- **Piano** (`piano`): IGUAL.
- **Ventana con escarcha** (`ventana`): CAMBIA. La escarcha queda solo como obstáculo físico, sin lección. Entrada del cuaderno: «La ventana del salón estaba escarchada por fuera. Desde dentro, la aurora era una mancha gris. Para verla de verdad había que salir.» La línea de Cecilia pasa a ser «Así no se ve nada. Habrá que salir.» *(Ya aplicado en `story.js`.)*
- **Cámara** (`camara`, cap. 1): CAMBIA la nota de Mateo: «Era de mi papá. De noche la luz tarda en llegar: aguanta quieta tres segundos sin soltar el botón. Mi papá decía que la cámara ve lo que uno todavía no ve». *(Ya aplicado.)*
- **Llamada de Mateo** (`llamada`): IGUAL.
- **Camino al mirador**: NUEVO, cinemática al principio de `mirador` (sección 10).
- **Bajar al mirador** (`mirador`): CAMBIA. Después de las fotos de la aurora y antes de Mary entra **Foto de grupo** (7.6).
```
Vale|¡Ahora una contigo! Tú nunca sales en tus fotos.
Cecilia|Yo soy la que hace las fotos.
Vale|Por eso.
[MECÁNICA: Foto de grupo con temporizador]
Mirador|En el papel salen Vale haciendo cuernitos, su mamá con los ojos cerrados, Mary despeinada y Cecilia a medio llegar, riéndose. Detrás, al borde de la foto, una figura con un farol, movida, como si se hubiera apartado justo a tiempo.
Cecilia|Por primera vez esta noche, salgo en una foto.
Mirador|Un poco más allá, Mary escribe apoyada en la barandilla… (sigue IGUAL: «Page three. It's bad.» / «But it exists.» / «Exactly.»)
```
*Entrada del cuaderno:* se añade «Y una foto de grupo. Salgo yo. Detrás hay alguien que no quiso salir.»
- **Volver al tren** (`tren`): IGUAL. Incluye «¡Suba, Ceci…!», la revisora dormida en el 12 y el billete del asiento 11.

### Capítulo 5 · Sainte-Lyre (23:58 · `vuelta`)

> **Revisión 3.1:** el capítulo 5 completo, con la llegada, el taller, la canción, la silla vacía y los finales nuevos, está en la **sección 12**. Lo que sigue aquí es la base de diálogo de la v3.0 que la sección 12 amplía; donde no coincidan, manda la sección 12.

#### Mateo (`amigo`): CAMBIA. Se revela la herida
```
Sainte-Lyre · 41 habitantes|El tren se detiene. Sobre las montañas todavía queda un poco de aurora. En el andén, un hombre con gorro de lana levanta un panetón como si fuera un trofeo.
Mateo|¡Ceci!
Cecilia|Llegaste tres horas antes.
Mateo|Tres horas y cuarto. ¿Sacaste fotos?
Cecilia|Cuatro. Mira. Desde el tren la aurora parecía una nube sucia.
Mateo|Mi papá decía que la cámara ve lo que uno todavía no ve.
Andén|No hace falta ensayar nada. Se abrazan. El panetón queda un poco aplastado.
Mateo|Te prometí contarte algo aquí, en el andén. Hace un mes estaba cerrando el taller de mi papá. Para siempre. Ya había vendido las herramientas.
Mateo|Tenía tu directo puesto. Se te colgó el juego y, mientras cargaba, tarareaste cuatro notas sin darte cuenta.
Mateo|Eran las del banco del barrio. La última tarde. Me las estabas cantando cuando mi mamá me llamó desde el taxi.
Mateo|Te cortaste ahí, en la cuarta. Y yo me pasé quince años preguntándome cómo seguía.
Cecilia|Ahí me paro siempre.
Mateo|Ya lo sé. Esa noche me quedé en el taller e hice un cilindro con esas cuatro notas. Al día siguiente volví a abrir.
Cecilia|¿Por cuatro notas?
Mateo|Por cuatro notas tuyas. Y deja de decir «no es para tanto», que te veo venir.
Mateo|Ven a ver la caja. Bueno… creo que antes alguien te está guardando sitio en el banco.
```

#### El banco (`banco`): CAMBIA. La revisora completa su arco
La revisora también tiene que cambiar: ella **nunca llegó** a Sainte-Lyre. Esta noche llega.
```
Banco|La revisora está sentada en el banco del andén. A su lado, una bufanda roja guarda un sitio.
puzzle(¿Quién es la revisora?) ← IGUAL
{type:'reveal'}
Cecilia|Eres yo.
Revisora|Más arrugada. Pero sí.
Cecilia|¿Cómo…?
Revisora|No lo sé. Hay trenes que pasan dos veces. Este es el mío.
Cecilia|¿Por qué no me dijiste nada en todo el viaje?
Revisora|¿Me habrías creído?
Cecilia|No.
Revisora|Yo hice este viaje hace muchos años. En la cuarta parada me bajé. Tomé el tren de vuelta y le escribí a Mateo que había habido un problema con los trenes.
Cecilia|Lo mismo que pensé yo en Zúrich, con un pie en el estribo.
Revisora|Por eso te di la mano.
Cecilia|¿Y él?
Revisora|Esperó en el andén hasta el último tren, con un panetón. Me lo contó muchos años después, como si fuera una anécdota graciosa.
s.stay: (IGUAL que la v2: «Tú también te bajaste en la cuarta. Pero volviste a subir…» / «Tú miraste ese tren de vuelta…»)
Revisora|En el andén de Zúrich te preguntaste por qué subías. ¿Ya lo sabes?
Cecilia|Pensé que me haría bien. Salir un poco.
Revisora|¿Y te hizo bien?
Cecilia|No sé si bien. Me encontraron. Vale en el túnel. Inés. Mary. Mateo… Tú.
Cecilia|No vine a traer una canción terminada. Vine a que me encontraran.
Revisora|No hacía falta saber por qué subías. A veces una sube para averiguarlo.
Revisora|Enséñame tus fotos.
Banco|Cecilia le da las fotos. La mujer las mira despacio, una por una. En la foto de grupo se reconoce al fondo, movida, y sonríe.
Revisora|Desde el tren era una nube sucia. Hubo que bajar, quedarse quieta y esperar. Y mira todo lo que había.
Revisora|Contigo pasa igual. Esta noche Inés vio tu memoria. Vale, tu voz. Mary, que te quedaste a su lado. Y Mateo volvió a abrir un taller por cuatro notas tuyas.
Revisora|Y a todos les contestaste lo mismo: «No es para tanto».
Cecilia|Es que no es para tanto.
Revisora|Porque te miras a simple vista, con miedo. Y con miedo todo se ve gris.
Revisora|Ellos te miraron con calma, como tu cámara. Y vieron los colores.
Revisora|Tú lo dijiste en el mirador: estaba ahí todo el rato.
s.caption: (IGUAL que la v2)
Cecilia|¿Y en el asiento 12? ¿De verdad estabas dormida?
Revisora|Había ensayado un discurso para ti. Se me olvidó entero y me hice la dormida.
Cecilia|Te escondiste.
Revisora|Toda la vida. Lo que dijo Vale es verdad: lo bonito de esconderse es que te encuentren.
Banco|La revisora saca del bolsillo el billete viejo del asiento 11 y se lo da.
Revisora|Guárdalo. Yo ya llegué. Tú no te bajes antes.
Cecilia|¿Ya llegaste? Si nunca llegaste a Sainte-Lyre.
Revisora|Hasta esta noche, no.
Cecilia|Entonces ven al taller. Mateo hizo panetón para tres. Bueno, lo compró.
Revisora|¿Yo? ¿Con este uniforme?
Cecilia|Esta vez invita él. Hay que dejarse invitar.
Banco|A las dos se les escapa la misma sonrisa torcida. La revisora recoge la bufanda roja del banco y se la pone a Cecilia.
```
*Entrada del cuaderno:* «La revisora era yo, muchos años después. Se bajó en la cuarta parada y nunca llegó. Esta noche llegamos las dos. Me dijo que me miro con miedo y por eso me veo gris. Los colores estaban ahí todo el rato.»

#### La caja de música (`caja`): CAMBIA
Se añade una línea antes de `compose` y se reescribe el plano final.
```
… (IGUAL hasta «Si suena rara, la dejamos rara.»)
Mateo|Por eso no te la podía mandar en video. La caja también se para en la cuarta. Le faltabas tú.
Taller|Cecilia mira el reloj de la pared. Son las doce. Ya es Navidad.
{type:'compose'} · {type:'complete'} · choose(final) ← IGUAL
```

**Plano final (después de elegir el final, antes de la pantalla de cierre)**
`[CÁMARA]` Desde dentro del taller, la cámara sale despacio por el escaparate hasta la calle nevada. Ahora nieva sin viento. Desde fuera se ve una ventana ámbar, igual que las del tren en el prólogo. Dentro: Cecilia con la bufanda roja, Mateo con el panetón aplastado, la revisora sin zapatos y la caja de música abierta.
`[MÚSICA]` La canción completa del jugador (`[...motif, ...s.notes]`) suena una vez desde dentro, con el filtro de un cristal; después entra `vuelta`.
Rótulo: `Sainte-Lyre · 25 de diciembre · 00:20`

**Los tres finales** (`endings`): IGUAL. En «La segunda parte» la revisora ya se ha quitado los zapatos, así que encaja con su llegada.

**«Lo que vieron en ti esta noche»** (`seen`): IGUAL, con un cambio: Vale pasa a decir «Lo bonito de esconderse es que te encuentren.» y su frase anterior («Todas las canciones tienen luego.») queda solo en el diálogo.

---

## 7. Minijuegos: reglas para programar

**Reglas comunes:**
- **Nunca hay derrota.** Siempre se puede seguir: el fallo da una broma o una pista, nunca un castigo.
- Cada minijuego dura entre 30 y 90 segundos y tiene un botón «Saltar» que aparece a los 3 fallos (por accesibilidad).
- Controles: **teclado** (flechas, espacio), **ratón** y **táctil**. Ninguno exige rapidez extrema.
- El resultado se guarda en `s` (localStorage `sainte-lyre-1`) cuando aparece en un diálogo posterior.
- Los nombres `type:` que siguen son una propuesta para `story.js`; se pueden cambiar si se cambian en todos los sitios.

### 7.1 ¡La curva! (`{type:'curve'}`, comedor, escena `ventano`)
- **Vista:** plano cenital de la mesa del comedor (nueva vista en `src/details.js`).
- **Juego:** el tren se inclina. Dos tazas, el plato del panetón y el zumbayllu se deslizan hacia el borde, uno detrás de otro, en 6 segundos. El jugador toca o hace clic en cada objeto antes de que caiga. Con teclado: ← y → eligen el objeto y espacio lo sujeta.
- **El zumbayllu es imposible de atrapar a propósito.** Se escapa siempre, porque la revisora lo había predicho.
- **Resultado:** `s.cups` = número de objetos salvados (0–3). Se usa en la línea siguiente.
- **Sonido:** chirrido de curva, porcelana tintineando; si cae una taza, un «¡ay!» de la mamá entre risas.

### 7.2 Hacer bailar el zumbayllu (`{type:'spin',sing:false|true}`, comedor, escena `nina`)
- **Juego:** una barra horizontal con una aguja que va y viene. Hay que pulsar (espacio, clic o toque) cuando la aguja está en la franja verde. La precisión decide cuánto gira el trompo: de 4 a 12 s.
- **Intento 1 (`sing:false`):** el giro normal.
- **Intento 2 (`sing:true`):** mientras gira suena el motivo, y el tiempo se multiplica por 2. El contador de Vale cuenta en voz alta: «…diecinueve, veinte, ¡veintiuno!».
- **Vista:** el trompo 3D ya existe en `details.js` (`spin`), pero su giro es infinito. Hay que poder lanzarlo, que gire durante un tiempo y que se caiga de lado al final.
- **Resultado:** `s.spinRecord` (segundos). Opcional: aparece en el cuaderno.

### 7.3 El escondite a oscuras (`{type:'seek',rounds:[…]}`, Coche 03, escena `apagon`): **la más importante**
**Sustituye a** `hunt` en `src/main.js`. Los sonidos `hum` y `steps` de `src/sound.js` se reutilizan; `scrape` deja de hacer falta.

**Lo que se tiene que VER**
- Vale es un modelo 3D visible (tipo `child` de `src/people.js` o el GLB de Vale).
- Necesita **flor amarilla** en el pelo y estas poses:
  - correr;
  - agacharse (rodillas al pecho);
  - asomarse (solo cabeza y flor);
  - sentada abrazándose las rodillas (ronda 4).
- **En la luz roja de emergencia** se tiene que ver su silueta corriendo de un escondite a otro **entre rondas**. Esto es lo que faltaba en la v2.
- **El flash** dura unos 0,4 s y alcanza **todo el coche**. Hoy `scene.flash` es un PointLight con 3,9 m de alcance; hace falta unos 14 m, o un SpotLight en la dirección de la cámara.
- **Mientras busca, la cámara se coloca en el centro del coche** (z ≈ 2,2, en el pasillo) y puede girar 360°. Hay un botón «↻ Mirar atrás» (gira 180°).
- **La revisora no se ve en su sitio habitual durante el apagón.** En la ronda 4, después de la canción, solo se distingue el farol rojo en su mano. La figura permanece anónima hasta el cambio de plano.

**Escondites (coordenadas aproximadas del coche, en metros)**

| Ronda | Sitio | x, z | Pose | Qué la delata |
|---|---|---|---|---|
| 1 | Entre los asientos de la derecha, delante | 0,6 · −1,3 | Agachada | La flor asoma por encima del reposabrazos |
| 2 | Debajo de la mesa de la izquierda (la de los papeles) | −1,1 · 1,3 | Agachada | El zumbayllu zumba a su lado (sonido situado a la izquierda) |
| 3 | Detrás de Mary, a la espalda de la cámara | 0,35 · 4,7 | Agachada tapada con un abrigo | Le asoman los zapatos; ella misma grita «¡No mires atrás!» |
| 4 | Al fondo del coche, junto a la puerta | −0,41 · −6,9 | Sentada abrazándose las rodillas | Nada; solo la canción la encuentra |

Referencias del coche (`src/coach.js`): 15,84 m de largo, las bahías cada 2,64 m con centros en ±1,32, ±3,96 y ±6,6, los asientos en x = ±1,074 y el pasillo en x = 0.

**Bucle de una ronda (1–3)**
1. Vale, ya escondida, dice «¡Ya!».
2. El jugador gira la vista (◀ ▶ o arrastrar; con teclado, ← →, a pasos de unos 0,2 rad).
3. Después de cada giro, Vale contesta según el ángulo entre la vista y su escondite:
   - **«¡Caliente, caliente!»** si es menor de 0,25 rad;
   - **«¡Tibio!»** si es menor de 0,6;
   - **«¡Frío!»** si es mayor.

   Se muestra como subtítulo pequeño y con una risita. Si la voz es sintetizada, que suene situada a su lado.
4. **«⚡ Flash»**:
   - **Acierto:** se ve Vale (pose de la tabla), dice su línea, se ríe y en la luz roja **corre a su siguiente escondite**.
   - **Fallo:** el flash ilumina asientos vacíos y Vale contesta «¡Frío! ¡Congelado!». Las variantes están en el guion.
5. **Ayuda:** al tercer fallo, Vale da una pista graciosa («¡Estoy cerca de la mesa! Ups.»).

**Ronda 4:** el «frío / caliente» se apaga y el flash ya no encuentra a nadie. Tras 2 flashes aparece la elección de tres botones. Al cantar, Vale responde. En un plano de 7 s la cámara avanza hasta z ≈ −4,82 y el farol se aleja hacia la puerta. «Acercarme →» devuelve la luz.

**Datos propuestos**
```js
{type:'seek',count:true,rounds:[
 {spot:[.6,-1.3],pose:'crouch',tell:'flower',hit:'¡Ay! ¡Me encontraste! Otra vez, otra vez. ¡Cuenta!'},
 {spot:[-1.1,1.3],pose:'crouch',tell:'hum',hit:'¡No vale! ¡Me delató el trompo!'},
 {spot:[.35,4.7],pose:'coat',tell:'behind',hit:'¡Ella es mi equipo!'},
 {spot:[-.55,-6.9],pose:'hug',silent:true}
]}
```

### 7.4 Las bolitas de papel (`{type:'papers'}`, Coche 03, escena `mary`)
- **Juego:** cinco bolitas de papel en la mesa. Al tocar una, se desarruga con una animación de papel y se lee una primera frase tachada. Hay que leer al menos tres y elegir una.
- **Frases** (Mary escribe en inglés; se muestra la traducción debajo):
  1. «It was a dark and stormy night.» · «Era una noche oscura y tormentosa.»: Mary: «Stolen. Badly.» · «Robada. Y mal.»
  2. «The monster was misunderstood.» · «El monstruo era un incomprendido.»: «My mum would love it. That's the problem.» · «A mi madre le encantaría. Ese es el problema.»
  3. «Nobody on this train knows I'm scared.» · «Nadie en este tren sabe que tengo miedo.» ← **la que suena a ella**
  4. «Chapter one, in which nothing happens.» · «Capítulo uno, en el que no pasa nada.»: «Honest, at least.» · «Por lo menos es sincero.»
  5. Una lista de la compra. Mary: «Ignore that.» · «Ignora eso.»
- Cualquier elección vale. Si se elige la 3, Mary dice «That one? It's the worst one.» y Cecilia contesta «Es la única que suena a ti». Si se elige otra, Mary se ríe y Cecilia le dice lo mismo de la 3, que estaba debajo.
- **Resultado:** `s.maryLine` (índice), que se usa en la foto de la página (`pagina`).

### 7.5 El reloj de la cuarta parada (`choose` con `timer:180`, escena `butaca`)
- Encima de la elección se ve un reloj de andén `2:59 → 0:00` que baja **en tiempo real**.
- Se oye el tictac del andén, y el tren de enfrente con el motor en marcha.
- A los 0:30 suena el pitido del tren de Zúrich. A los 0:00 ese tren se va solo y la elección se resuelve como «Quedarme» (`s.stay = 1`), con la línea extra del guion.
- **No se pausa al abrir el menú** salvo si el menú es el de pausa; en ese caso, sí.

### 7.6 Foto de grupo con temporizador (`{type:'selfie'}`, mirador, escena `mirador`)
- **Vista:** desde la cámara apoyada en la barandilla. Se ven Vale, su mamá y Mary posando en el mirador, con la aurora de fondo y un hueco libre.
- **Juego:**
  1. «◎ Poner temporizador (10 s)».
  2. La vista se vuelve un plano general donde Cecilia tiene que llegar al hueco: hay que **pulsar repetidamente** («Correr», espacio o toques) y el suelo helado resbala.
  3. A los 10 s salta la foto, llegue como llegue.
- **Resultados posibles** (siempre buenos):
  - **Llega a tiempo:** sale entera y riéndose.
  - **Llega a medias:** sale movida, «a medio llegar».
  - **Resbala:** sale en el suelo y todos se ríen.

  En todas aparece al fondo la revisora, movida, con el farol.
- **Resultado:** se guarda como una foto más de `s.aurora` con el pie «La foto de grupo. Salgo yo.» Así entra en el álbum y en «Guardar fotos». Si no hay 3D, se usa la ilustración I8.

### 7.7 Nota de voz del prólogo (`{type:'voicenote'}`)
- La pantalla de grabación del móvil: forma de onda 0:04, el motivo con eco y **un único botón: «Borrar»**.
- Después: «Notas de voz borradas: 12». No guarda nada.

### 7.8 Cinemática (`fx({view:'station',shot:N})`)
- Nueva vista `station` en `src/scene.js`, con 9 planos.
- Cada `fx` de `shot` cambia de plano con una transición de cámara (dolly o grúa) de 6 a 10 s, con aceleración y frenada suaves.
- El plano espera, ya quieto, a que el jugador avance el texto.
- Cecilia camina por el andén con su propia línea de tiempo: no se para entre plano y plano, salvo en los planos 5 y 7.
- Al recargar la partida, `cues()` tiene que restaurar el plano (añadir `shot` a las claves que repasa).
- **Nieve:** unas 4000 partículas con deriva lateral y ráfagas; también se ve desde la ventanilla del Coche 01 al arrancar.
- **Bandas de cine:** clase CSS `cinema` en `#ride` mientras dure el prólogo.

---

## 8. Assets nuevos que pide este guion

Son adicionales a la lista de [HISTORIA_Y_ASSETS.md §6](HISTORIA_Y_ASSETS.md), con las mismas especificaciones técnicas (§7) y las mismas reglas (§8).

| Id | Asset | Prioridad | Notas |
|---|---|---|---|
| M14 | `estacion_zurich.glb`: andén exterior con marquesina, farolas, panel de salidas, vías y bancos | P1 | Genérico: sin logotipos reales. Panel con el texto exacto `NOCTURNO 026 · SAINTE-LYRE · 20:40 · VÍA 7`. Unos 250 m de andén; la cola puede perderse en la niebla. |
| M7+ | `tren_exterior.glb` (sube a **P1**): locomotora + 9 coches | P1 | Ventanillas emisivas cálidas, puertas abiertas con escalones y nieve en techos y bogies. Números de coche 01–09. Visto de cerca en el travelling bajo: los bogies necesitan detalle. |
| M15 | Interiores vistos por las ventanillas: familia brindando, señor dormido con corona de papel, estudiantes con galletas | P2 | Pueden ser *billboards* animados. |
| M16 | Cecilia de cuerpo entero con rig: caminar, correr, resbalar, detenerse, mirar atrás, subir escalones | P1 | Abrigo burdeos, bufanda roja, mochila, funda de cámara. |
| M17 | Mano de la revisora: palma hacia arriba, manga con franja dorada y sandía tatuada en la muñeca | P1 | Para el primer plano 8 del prólogo. |
| M10+ | Vale con poses: correr, agacharse, asomarse, abrazar rodillas, cuernitos | P1 | Con flor amarilla en el pelo, también en el comedor. |
| M18 | Objetos de la curva: 2 tazas de chocolate, plato con panetón (con las frutitas verdes apartadas en el de la revisora) | P2 | Con física simple o animación de deslizamiento. |
| M19 | Bolitas de papel (5) con animación de desarrugarse y hoja con texto tachado | P2 | Texto de 7.4. |
| M20 | Reloj de andén para la cuarta parada | P2 | Esfera blanca y aguja roja de segundos. |
| T9 | Textura de nieve que cae: *sprite* de copo y nieve acumulada en andén y escalones | P1 | Con huellas que se van rellenando. |
| I7 | `anden-zurich.webp`: ilustración del prólogo para el modo sin 3D | P1 | Cecilia de espaldas, pequeña, frente al tren que se pierde en la nieve. |
| I8 | `foto-grupo.webp`: la foto de grupo del mirador, para el modo sin 3D | P2 | Vale con cuernitos, mamá con ojos cerrados, Mary despeinada, Cecilia a medio llegar y la revisora movida al fondo. |
| I9 | `taller-ventana.webp`: el plano final desde la calle nevada | P1 | Ventana ámbar con tres siluetas y la caja de música. |

**Prompts de partida (en inglés, para generadores de imagen)**
- *I7:* `Cinematic wide shot, night, moderate snowstorm at a large generic European railway station platform, an immensely long dark-navy night train with a thin gold stripe and warm amber lit windows fading into the snow, a small young woman seen from behind with a red scarf, burgundy coat, backpack and a leather camera case, walking along the train, lamp halos, diagonal snow, no logos, no text except "026" on the coaches, painterly realism, warm vs cold palette`
- *I9:* `Night, gentle snowfall without wind, small Alpine village street, a wooden clockmaker's workshop window glowing warm amber, through the glass three silhouettes around an open walnut music box: a young woman with a red scarf, a man holding a slightly squashed panettone, an elderly woman in a conductor's uniform without shoes, cozy, no logos, painterly realism`

---

## 9. Lo que no se puede romper (resumen)

- **Amistad, no romance**, entre Cecilia y Mateo, en todos los diálogos e imágenes.
- **La revisora no enseña la cara de cerca hasta el banco.** En el prólogo, solo la mano.
- **Ningún espectador real aparece** con nombre ni cara: los Thendones son «Un Thendon» y «Otra Thendon».
- **Español natural**, sin imitar acentos y sin llenar las frases de jerga.
- **Ningún personaje habla de teoría musical.**
- **Cada enseñanza se hace antes de decirse.** Si una escena nueva explica su moraleja en voz alta, sobra esa línea.
- **Coherencia texto–imagen:** si el texto dice que algo se ve (la flor, el farol, la mano), tiene que verse; si el texto no lo dice (el tatuaje en el prólogo), tiene que verse sin subrayarse.

---

## 10. Camino al mirador (NUEVO · cinemática, unos 70 s)

**Dónde va:** al principio de `mirador`, antes de `fx({view:'bridge',…})`. Sustituye a la línea «Cecilia baja del tren. Hace un frío seco…».

**Objetivo dramático:** es el espejo del prólogo. En Zúrich, Cecilia caminaba sola por fuera del tren mirando por las ventanillas cómo celebraban otros. Ahora camina **con** esa gente hacia la aurora. No se dice; se ve. Solo hay un pensamiento que lo apunta.

**Puesta en escena**
- **Lugar:** de la puerta del salón al mirador hay un sendero de unos 80 m, nieve hasta el tobillo, barandilla de madera al final y el valle abierto. Las luces del mirador están apagadas.
- **Cielo:** el velo gris-rojizo de la aurora a simple vista. Nada de verdes todavía: los colores se guardan para la cámara.
- **Quién va:**
  - delante, **la revisora**, abriendo camino con el farol **ámbar**;
  - Vale, de la mano de su mamá y tirando de ella;
  - Mary, escribiendo mientras camina, con la linterna del móvil;
  - pasajeros que se vieron por las ventanillas en el prólogo: la familia que brindaba, el señor de la corona de papel y los dos estudiantes de las galletas;
  - Cecilia, con la cámara colgada.
- **Sonido:** pasos en la nieve, respiraciones, risas sueltas y viento suave.
- **Música:** `puente` entra muy baja en el plano 2.

**Plano 1 · La puerta del salón (frontal, desde fuera)**
`[ACCIÓN]` Se abre la puerta y sale vaho. Vale salta la primera y se hunde en la nieve hasta las rodillas.
```
Vale|¡Está blandita! ¡La nieve está blandita!
Mamá de Vale|Vale, los guantes. ¡Los guantes!
```

**Plano 2 · La fila (lateral, plano general, la cámara acompaña)**
`[CÁMARA]` Desde un lado y algo bajo: la fila de siluetas sube por el sendero contra el cielo pálido, con el farol ámbar delante. Tiene que parecer una pequeña procesión de Nochebuena.
```
Revisora|Por aquí. Pisen donde piso yo, que debajo hay hielo.
Mary|Writing while walking. Very romantic. Very stupid.  ·  Escribir caminando. Muy romántico. Muy tonto.
```

**Plano 3 · Entre ellos (travelling frontal, la cámara retrocede delante del grupo)**
`[ACCIÓN]` El señor de la corona de papel le pone a Cecilia una manta de tren sobre los hombros sin decir nada y sigue andando. Un estudiante le ofrece una galleta de jengibre partida en dos.
```
Señor de la corona|Gegen die Kälte.  ·  Para el frío.
Estudiante|¿Galleta? Están rotas, pero saben igual.
Cecilia · Piensa|En Zúrich los miraba desde el andén, por la ventanilla. Ahora camino con ellos.
```

**Plano 4 · La barandilla (contrapicado a las caras)**
`[ACCIÓN]` Llegan. Alguien apaga la última farola del mirador. Silencio. Todos levantan la cara al mismo tiempo, iluminados solo por el farol ámbar. Vale aprieta la mano de su mamá.
`[SONIDO]` Tres segundos sin diálogo: solo viento.
→ Sigue `mirador` como está («Encima de las montañas hay un resplandor pálido…»).

**Assets:** el sendero y la barandilla amplían la escena `bridge`. Personajes: los pasajeros del prólogo (M15) pasan de *billboards* a figuras simples que caminan, sin caras detalladas. La manta de tren es una tela a cuadros burdeos.

---

## 11. La canción de Cecilia: voz y acordes (CAMBIA el concepto de las «cuatro notas»)

### 11.1 Qué es
Cecilia canta y compone con un instrumento. Su idea a medias no es un silbido de cuatro notas: es **una canción con voz y acordes** que tiene la primera estrofa entera y se queda sin final.

**Cómo suena:**
- Bella y melancólica.
- Lenta, en compás de tres, como un vals lento o un yaraví, la canción triste de los Andes del sur del Perú.
- Va en voz suave y cercana.

**Instrumento:** por defecto, **guitarra de cuerdas de nylon**. Encaja con la canción peruana y con la referencia de Pat Metheny de la banda sonora (`score/ARMONIA.md`). Si el creador sabe que Cecilia compone con otro instrumento, se cambia: con piano funciona igual.

**Dónde se para:** al final de la estrofa, en un acorde que **pregunta** y se queda en el aire. Nunca llega al acorde que contesta. La música hace lo mismo que Cecilia en el estribo de Zúrich: queda con un pie dentro y otro fuera.

**Regla del guion:** los personajes **no** hablan de acordes ni de teoría.
- Dicen «se queda en el aire», «le falta el final», «no sé cómo volver».
- La parte técnica de esta sección es solo para quien componga y programe.

### 11.2 Estructura y acordes (para el compositor)

**Revisión de la canción**. Vals en Re mayor y Si menor, 3/4 a 90 negras por minuto. Cada verso tiene dos compases con una respiración al final. El borrador se corta a los 10 segundos en «súbela al tren…». La estrofa completa dura 16 segundos y la canción con el «luego» y la resonancia final dura 35 segundos.

| Compases | Letra | Acordes | Melodía |
|---|---|---|---|
| 1–2 | Gira, gira, zumbayllu, | Re maj9 · Re add9/Do♯ | Fa♯ · Mi · Fa♯ · La · Fa♯ · Mi · Re |
| 3–4 | lleva mi voz por el río, | Si m11 · La 9sus4 | Mi · Re · Mi · Fa♯ · Mi · Re · Si · La |
| 5–6 | súbela al tren de la nieve, | Sol maj9 · Re add9/Fa♯ | Fa♯ · Mi · Fa♯ · La · Sol · Fa♯ · Mi · Re |
| 7–8 | que yo no conozco el frío… | Mi m9 · Fa♯ 7sus4 · Fa♯ 7 | Mi · Re · Do♯ · Si · Do♯ · Si · La♯ · Do♯ |
| 9–16 | El «luego» | El jugador elige el camino | Reaparece el motivo y el jugador canta las cuatro notas de la última frase. |

### 11.3 Letra
**Primera estrofa** (existe desde el principio y es la que se oye a lo largo del juego):
> Gira, gira, zumbayllu,
> lleva mi voz por el río,
> súbela al tren de la nieve,
> que yo no conozco el frío…

**El «luego»** (solo se canta al final, en el taller; cada verso cobra algo de la noche):
> Gira, gira, zumbayllu,
> ya llegó mi voz al río;
> me bajé del tren de nieve
> y no estaba sola en el frío.

En el último verso, las sílabas se reparten en cuatro grupos, uno por nota elegida por el jugador: *y no · estaba · sola en el · frío*.

### 11.4 Cómo evoluciona a lo largo del juego («la voz se abre»)
La canción cuenta la historia por sí sola. Al principio Cecilia **tararea con la boca cerrada**: está escondida. Al final canta **con la voz abierta**, con letra, acompañada. El jugador lo nota sin que nadie lo diga.

| Momento | Quién | Cómo suena | Dónde se corta |
|---|---|---|---|
| Prólogo, andén (nota de voz) | Cecilia | Tarareo con la boca cerrada («mmm»), sin instrumento, con viento de fondo. 0:10 | En el Sol. Borrar. |
| Cap. 1, asiento (papelera) | Cecilia (grabación) | Igual, desde el altavoz del móvil, filtrado | En el Sol |
| Cap. 2, Vale | Cecilia | Primera vez con letra, a media voz, sin instrumento | En el Sol; Vale: «¿Y luego?» |
| Cap. 3, túnel | Cecilia y Vale | Cecilia muy bajito; Vale le contesta el segundo verso con voz de niña | La canción la encuentra |
| Cap. 4, piano | La revisora | Toca los acordes al piano, lentos, y tararea una octava abajo con la voz gastada | En el Sol. «Yo también.» |
| Cap. 5, caja | La caja de música | La estrofa en el cilindro, metálica | En el Fa♯. **3 s de silencio.** |
| Cap. 5, el «luego» | Cecilia + guitarra + caja + cuerdas | Voz abierta, con letra, la estrofa entera y el final elegido | No se corta |

### 11.5 Cambios de texto: de «cuatro notas» a «media canción»
**Pendientes:** se aplican en `story.js` **a la vez** que la nueva canción con voz. Si se cambia antes el texto, Mateo diría «la canción se acaba ahí» mientras la caja toca solo cuatro notas.

| Escena (id) | Antes | Ahora |
|---|---|---|
| Prólogo, plano 5 | «canta bajito las cuatro notas»; nota de 0:04 | «tararea con la boca cerrada el principio de su canción; se calla donde siempre»; nota de 0:10 |
| `asiento` (cuaderno) | «Doce notas de voz borradas, todas de cuatro segundos.» | «Doce notas de voz borradas, todas cortadas en el mismo sitio.» |
| `asiento` (1.ª línea) | «Ninguna dura más de cuatro segundos.» | «Todas se cortan en el mismo sitio, a los diez segundos.» |
| `butaca` | «llegar con cuatro notas y un «perdón»» | «llegar con media canción y un «perdón»» |
| `piano` (cuaderno) | «La revisora tocó mis cuatro notas en el piano.» | «La revisora tocó mi canción en el piano, hasta donde yo llego.» |
| `piano` | «Me sé cuatro notas.» | «Me sé el principio de una.» |
| `amigo` (cuaderno) | «Mateo oyó cuatro notas en mi directo» | «Mateo oyó media canción en mi directo» |
| `amigo` | «tarareaste cuatro notas sin darte cuenta» | «tarareaste el principio de una canción sin darte cuenta» |
| `amigo` | «Eran las del banco del barrio… Me las estabas cantando…» | «Era la del banco del barrio… Me la estabas cantando…» |
| `amigo` | «Te cortaste ahí, en la cuarta.» | «Te cortaste justo antes del final.» |
| `amigo` | «hice un cilindro con esas cuatro notas» / «¿Por cuatro notas?» / «Por cuatro notas tuyas.» | «hice un cilindro con ese principio» / «¿Por media canción?» / «Por media canción tuya.» |
| `banco` (acertijo) | «Las cuatro notas.» | «La misma canción a medias.» |
| `banco` | «por cuatro notas tuyas» | «por media canción tuya» |
| `caja` | «Es que solo tiene cuatro notas. Las demás no existen todavía.» | «Es que la canción se acaba ahí. El final no existe todavía.» |
| `caja` | «Cuatro notas, las primeras que te salgan.» | «Elige hacia dónde va y canta lo primero que te salga.» |
| `caja` | «La caja también se para en la cuarta.» | «La caja también se para ahí.» |
| `endings[0]` | «no se para a los cuatro segundos» | «no se para donde siempre» |
| `seen` (Mateo) | «Por cuatro notas tuyas.» | «Por media canción tuya.» |

### 11.6 El minijuego final rediseñado: «El luego» (`{type:'compose'}`, nueva versión)
1. **«¿Hacia dónde va?»** Tres tarjetas con nombres poéticos, sin nombres de acordes. Al tocar una se oye el final de la estrofa seguido de ese camino:
   - **«Volver a casa»**: Fa♯ → Si m. Cierra en penumbra: melancólico y en paz.
   - **«Abrir la ventana»**: Fa♯ → Sol → Re. Se ilumina y termina en mayor.
   - **«Dejar la puerta abierta»**: Fa♯ → Sol maj7 → Mi m9. No cierra del todo: suena a «hay luego».

   Se guarda en `s.path` (0–2).
2. **«La última frase».** Es el mecánico de las cuatro notas que ya existe (`s.notes`, compatible con las partidas guardadas). Solo se ofrecen las notas que suenan bien sobre el camino elegido, entre 5 y 6 teclas, así que **ninguna combinación suena mal**. La voz canta «y no · estaba · sola en el · frío» sobre las cuatro notas.
3. **«♫ Probar»**: suena todo, la estrofa y el luego, con voz. **«Grabar en la caja»**: continúa.
4. **Descarga:** la WAV de «Guardar canción» incluye guitarra, voz y caja.

### 11.7 Cómo aproximar una voz humana
Hay tres caminos. Se pueden combinar.

**A. Grabación real (lo mejor y lo más emocionante).**
- Una cantante graba la estrofa en tres versiones: tarareo con boca cerrada, media voz con letra y voz abierta con letra.
- Además graba vocales sueltas («uh», «ah») en las 7 notas de la escala, para que la frase final del jugador se pueda tocar como un *sampler*.
- Hace falta su consentimiento por escrito.
- **No puede ser Cecilia**, porque el juego es una sorpresa.
- **Prohibido clonar con IA la voz de Cecilia sacada de sus directos**, o la de cualquier persona real, sin su permiso.

**B. Síntesis de canto, generada antes y guardada como audio.**
- Con un motor de síntesis de canto se producen las partes fijas en MP3: los tarareos, la voz de la revisora y la estrofa.
- Para la frase del jugador, las vocales en las 7 notas.
- Antes de usar cualquier motor, comprobar que su licencia permite usarlo en un proyecto publicado.

**C. Síntesis en el navegador (Web Audio): plan de respaldo y frase interactiva.**
- Suena a «coro sintético» más que a una cantante, pero es cálido y funciona muy bien para **tarareos y vocales**.
- No intentar pronunciar palabras: la letra se muestra como subtítulo y la voz canta solo las **vocales de cada sílaba** («gi-ra» → i, a), pasando suavemente de una vocal a otra. El oído completa el resto.
- Receta:
  - **Fuente:** oscilador `sawtooth`, o una `PeriodicWave` con armónicos que caen como 1/n^1,2, con filtro paso bajo a 4 kHz.
  - **Formantes:** 3 filtros `bandpass` en paralelo por vocal. Valores de voz femenina, en Hz:

    | Vocal | F1 | F2 | F3 |
    |---|---|---|---|
    | a | 850 | 1220 | 2810 |
    | e | 500 | 2100 | 2900 |
    | i | 310 | 2790 | 3310 |
    | o | 530 | 950 | 2700 |
    | u | 350 | 850 | 2700 |
    | **m** (tarareo) | 250 | — | — |

    El tarareo usa solo F1 y un paso bajo a 900 Hz. Anchos de banda de unos 80, 100 y 130 Hz. Para cambiar de vocal, rampa de 120 ms.
  - **Vida:**
    - *Vibrato:* 5,5 Hz y ±25 cents; empieza a los 250 ms de cada nota.
    - *Entrada de nota:* desde 40 cents por debajo, en 80 ms.
    - *Ligado:* 60 ms entre notas.
    - *Micro-desafinación:* ±5 cents aleatorios.
    - *Respiración:* ruido blanco filtrado de 2 a 6 kHz, unos −28 dB, más fuerte al empezar cada frase.
    - *Envolvente:* ataque de 80 ms, salida de 250 ms.
  - **Espacio:** `ConvolverNode` con una reverberación corta de habitación; en el taller, madera.
  - **Variantes por personaje:**
    - *Vale:* formantes × 1,18, una octava arriba y vibrato casi nulo.
    - *Revisora:* formantes × 0,94, vibrato más lento (4,5 Hz) y más ancho (±40 cents), el doble de respiración y un leve temblor de volumen.

**Guitarra de nylon en el navegador:** síntesis de cuerda pulsada (*Karplus–Strong*) con el bucle filtrado a unos 3 kHz y un pequeño desfase entre cuerdas para que el rasgueo no suene a máquina. Lo mejor son muestras grabadas, si las hay.

**Recomendación:**
- **A o B** para todo lo que siempre suena igual.
- **C** solo para la frase que elige el jugador, y como respaldo si no cargan los audios.
- Si se hace con A, la vocal de esa frase viene del *sampler* grabado y suena casi natural.

### Estado de la implementación
Ya aplicada en código: la opción B de la enseñanza (la aurora en lugar de la escarcha), en `src/story.js` y la línea final de `src/main.js`. Pendiente, todo junto: la canción con voz y acordes, el minijuego «El luego», los rótulos de `compose` en `src/main.js` («El cilindro · 4 notas libres») y los cambios de texto de 11.5.

---

## 12. La llegada y el clímax (CAMBIA el capítulo 5 entero)

### 12.1 Por qué cambia y principios
Hoy, al bajar del tren se salta de golpe a una ilustración con tres botones. Rompe la emoción justo donde más importa. El capítulo 5 tiene que **construirse despacio** hasta una escena que haga llorar.

**Principios para escribir y programar el final:**
1. **Capítulo 5 lineal.** Sin elegir puntos en un mapa: llegada → andén → banco → camino al taller → taller → canción → silla vacía → final. Las escenas se encadenan solas.
2. **Ritmo lento.**
   - En este capítulo el texto aparece letra a letra a la mitad de velocidad y el botón «Siguiente» tarda 1,5 s en aparecer.
   - Hay **pausas mudas** (`{type:'pause',seconds:N}`): solo imagen, música y silencio.
   - Las lágrimas necesitan tiempo para llegar.
3. **Cada golpe emocional es mayor que el anterior, y antes de cada uno hay una risa.** El humor afloja la guardia.
4. **Ironía dramática.** El jugador entiende antes que Cecilia lo que siente la revisora. Eso duele más que cualquier explicación.
5. **Las lágrimas vienen de cobrar lo sembrado, no de una tragedia.**
   - el estribo;
   - las huellas en la nieve;
   - «llega cansada»;
   - el asiento 12;
   - el panetón;
   - la sandía del chat;
   - la canción cortada.

   Nadie muere.

### 12.2 Escaleta emocional
| # | Golpe | Qué cobra | Intensidad |
|---|---|---|---|
| 1 | La revisora llora mirando a Mateo desde la ventanilla | Ella nunca vio a nadie esperándola (cap. 5 de la v2) | ●○○○○ |
| 2 | El cartel de Mateo: solo una sandía dibujada | La sandía del chat (cap. 3) | ●●○○○ (risa y nudo) |
| 3 | Cecilia baja del estribo sin dudar | El estribo de Zúrich (prólogo) | ●●○○○ |
| 4 | Mateo: la canción cortada por el taxi | La foto vieja (cap. 2) | ●●●○○ |
| 5 | El banco: «Hasta esta noche, no» | La cuarta parada | ●●●●○ |
| 6 | El taller: treinta cilindros con la misma media canción | Las doce notas de voz borradas | ●●●●○ |
| 7 | La caja se para en el mismo sitio. Silencio. | Todo el juego | ●●●●○ |
| 8 | Cecilia canta con la voz abierta; montaje de lo que vieron en ella | «Lo que vieron en ti» | ●●●●● |
| 9 | La silla vacía: la gorra y el farol en verde | «Llega cansada», «Yo ya llegué», «verde para seguir» | ●●●●● |
| 10 | Plano final desde la nieve | El prólogo | Calma |

### 12.3 Guion

#### La llegada (nueva escena `arrive` del capítulo 5 · Coche 01 y exterior · unos 2 min)
**L1 · Interior, Coche 01, por la ventanilla**
`[ACCIÓN]` El tren baja por el valle. Ya no nieva con viento: caen copos lentos. Abajo aparecen las luces de Sainte-Lyre, un puñado de brasas. En el cristal, el reflejo de Cecilia sobre el pueblo, como en la foto de prueba del capítulo 1. En el 12, la revisora duerme bajo el abrigo de Cecilia.
`[MÚSICA]` Nueva pista «Lo que estaba ahí» (sección 13): guitarra sola, la estrofa muy lenta.
```
Megafonía|Próxima y última parada: Sainte-Lyre.
Cecilia · Piensa|Ya no quedan paradas donde bajarse antes.
```

**L2 · Exterior, gran plano general**
`[CÁMARA]` El tren inmenso del prólogo ahora es pequeño, cruzando un viaducto en un valle blanco enorme hacia un pueblo de 41 habitantes. En las calles la gente sigue envuelta en mantas, mirando el cielo; queda un hilo verde de aurora.
`{type:'pause',seconds:4}`

**L3 · Interior: la revisora despierta**
`[ACCIÓN]` Cecilia recoge la cámara y las fotos. Mira a la revisora: no quiere despertarla. Pero la revisora tiene los ojos abiertos y mira por la ventanilla. En el andén, cada vez más cerca, un hombre solo bajo una farola con un panetón en brazos. A la revisora le cae una lágrima. No se la limpia.
```
Cecilia|¿Está bien?
Revisora|Sí. Es que hacía mucho que no veía a alguien esperando en un andén.
```
*(El jugador sabe por qué; Cecilia todavía no.)*

**L4 · El andén pasa despacio**
`[ACCIÓN]` Frenada suave, nada que ver con la del túnel. Pasa el letrero `SAINTE-LYRE · 1 086 m`. Mateo levanta un cartel de cartón. No pone ningún nombre: solo tiene **una tajada de sandía dibujada a rotulador, igual que el emote de Thendo**.
```
Cecilia|La sandía… Será tonto.
Cecilia · Piensa|A veces tardaba un poquito más en cerrar el directo, esperando a que apareciera esa sandía.
```
`[ACCIÓN]` Cecilia se ríe y se tapa la boca. Se le humedecen los ojos.

**L5 · El estribo**
`[CÁMARA]` El mismo encuadre que el plano 7 del prólogo, desde el andén hacia la puerta, pero con nieve mansa.
`[ACCIÓN]` Cecilia sale al estribo y esta vez **no se para**: baja los tres escalones seguidos. Detrás, en la puerta, la revisora la mira bajar y se queda dentro un momento más.
`[MÚSICA]` Al pisar el andén entran las cuerdas graves.

#### El andén con Mateo (`amigo`)
Se mantiene el texto de la v3 con los cambios de 11.5 y estos añadidos:
- Tras «¡Ceci!», `{type:'pause',seconds:2}`: se miran sin decir nada.
- Antes del abrazo:
  ```
  Cecilia|Oye, esa sandía es para despedirse.
  Mateo|Hoy es para darte la bienvenida.
  ```
- Después de «Te cortaste justo antes del final…», `{type:'pause',seconds:3}` y luego «Ahí me paro siempre.»

#### El banco (`banco`)
Texto de la v3 con la opción B. Al llegar a «Hasta esta noche, no.» la música se para **en el mismo acorde que la canción**, y hay 2 s de silencio antes de que Cecilia la invite al taller.

#### Camino al taller (NUEVO · cinemática corta, 40 s)
`[ACCIÓN]` Los tres cruzan la calle principal nevada. La gente del pueblo, envuelta en mantas, saluda a Mateo («¡Mateo! ¿Es ella?»). La revisora camina un poco detrás, despacio, mirándolo todo como quien ve un sitio por primera vez: el campanario, los balcones, el escaparate del taller iluminado.
```
Vecina|¡Mateo! ¿Es ella? ¿La de la canción?
Mateo|Es ella.
Cecilia|¿«La de la canción»? ¿Qué les contaste?
Mateo|Nada. Que venía alguien. Este pueblo tiene cuarenta y un habitantes: no hace falta contar nada.
Revisora|(sin que la oigan, mirando el escaparate) Así que era aquí.
```

#### El taller (`caja`, ampliada · presentar los detalles despacio)
`[CÁMARA]` Recorrido lento. Cada detalle tiene un plano propio y un texto corto de narrador; se avanza con el jugador.
```
Taller|Huele a madera y a aceite. Una estufa de leña, una mesa de trabajo, un reloj de pared.
Taller|En la pared, las siluetas pintadas de herramientas que ya no están. Las vendió. Solo han vuelto unas pocas, colgadas en su sitio.
Taller|Clavada encima de la mesa, la misma foto que estaba en la funda de la cámara: dos niños en un banco, con los ojos entrecerrados por el sol.
Taller|En una estantería, una fila de cilindros de latón. Cecilia cuenta: treinta.
Cecilia|¿Y estos?
Mateo|Intenté terminarla yo. Treinta veces.
Mateo|Ninguna sonaba a ti.
{type:'pause',seconds:3}
Cecilia · Piensa|Doce notas de voz borradas. Treinta cilindros. Llevábamos quince años parados en el mismo sitio, cada uno en un país.
Taller|En el escaparate, una caja de nogal con un cilindro de latón. Mateo le da cuerda.
```
`[MÚSICA]` Se apaga. Solo se oye el reloj y la estufa.
```
{type:'motif'} → la caja toca la estrofa entera (11.4) y se para en el Fa♯.
{type:'pause',seconds:3}  ← silencio completo; solo el reloj
Mateo|Y aquí se traba. Bueno, no se traba. Es que la canción se acaba ahí. El final no existe todavía.
Mateo|Por eso no te la podía mandar en video. La caja también se para ahí. Le faltabas tú.
Taller|Mateo descuelga una guitarra vieja de la pared y se la da.
Mateo|La afiné ayer. Por si acaso.
Cecilia|Una niña me dijo hoy que todas las canciones tienen luego.
Mateo|Pues no lo pienses. Elige hacia dónde va y canta lo primero que te salga. Si suena rara, la dejamos rara.
Taller|Cecilia mira el reloj de la pared. Son las doce. Ya es Navidad.
{type:'compose'}  ← «El luego» (11.6)
```

#### La canción entera (NUEVO · el clímax, unos 35 s, sin texto del jugador)
`[ACCIÓN]` Cecilia cierra los ojos y empieza a tararear con la boca cerrada, como en el andén de Zúrich. A la mitad del primer verso **abre la voz** y canta con letra. La guitarra la acompaña; la caja suena con ella.
`[CÁMARA]` Mientras canta, montaje lento, como fotos que se revelan a su ritmo; cada imagen aparece en un tiempo fuerte y se funde:
1. Inés en el andén de la cuarta parada, con el bebé y el gorro torcido.
2. El dibujo de Vale: «La señora que canta».
3. La página tres de Mary, «mal, pero existe».
4. Los mensajes de los Thendones en el móvil.
5. Las fotos de la aurora, verdes y rosas.
6. La foto de grupo: Cecilia a medio llegar, riéndose.

Debajo de cada imagen, su frase de «Lo que vieron en ti esta noche».
`[ACCIÓN]` En la segunda estrofa (el «luego»), la revisora, sentada en una silla junto a la estufa, mueve los labios con la letra, como quien por fin se la aprende. Le caen lágrimas. Sonríe.
`[MÚSICA]` Al llegar a «y no estaba sola en el frío», todo se retira menos la voz y la caja. El acorde final, el que eligió el jugador, se queda sonando largo.

#### La silla vacía (NUEVO)
```
{type:'pause',seconds:3}
Taller|Cecilia abre los ojos.
Taller|La silla junto a la estufa está vacía. Encima, doblada, la gorra de revisora. Y el farol, encendido en verde.
Taller|Por el escaparate se ven unas huellas en la nieve que van hacia la estación. La nieve nueva ya las va tapando.
Mateo|¿Y la señora del farol?
{type:'pause',seconds:2}
Cecilia|Se fue a descansar. Llegó cansada.
Mateo|¿La conocías?
Cecilia|Un poco. Bueno: mejor que a nadie.
Taller|A lo lejos suena el silbato del último tren. Cecilia se pone la gorra, que le queda grande, y se ríe con los ojos mojados.
Cecilia|Verde para seguir.
```
→ `choose('¿Dónde quieres que suene esta noche?', …)` (IGUAL).

#### Plano final (sustituye al de la sección 6)
`[CÁMARA]` Desde dentro del taller, la cámara sale despacio por el escaparate a la calle nevada y se eleva. La ventana ámbar se hace pequeña, como las del tren en el prólogo. Dentro se ven Cecilia con la bufanda roja y la gorra grande, Mateo con el panetón aplastado y, en la silla de al lado, el farol verde.
`[MÚSICA]` La caja toca la canción completa del jugador una vez más, sola y más lenta, filtrada por el cristal. Después, créditos con la versión entera.
Rótulo: `Sainte-Lyre · 25 de diciembre · 00:20`

#### Los tres finales (CAMBIAN: la revisora ya no está)
```
['La segunda parte','Mateo deja el panetón en la mesa, al lado de la gorra. Ponen la caja otra vez. A la tercera vuelta, Cecilia canta encima y no se para donde siempre. Le sale una nota rara. Se ríen y la vuelven a poner. En la silla de al lado, el farol sigue en verde.']
['En directo','Cecilia abre un directo desde el taller con un 3 % de batería. No prepara nada. Enseña las fotos de la aurora, deja la gorra de revisora en la mesa y canta la canción entera. Durante un rato nadie escribe nada. Aparece una sandía. Cecilia mira a Mateo. Tiene las dos manos en el panetón. Cuando vuelve a mirar el chat, hay cien más. Alguien escribe: «Al final sí hubo directo». Esta vez no mira el contador.']
['Para quien espere','Dejan la caja en la sala de espera de la estación, con el farol verde, la foto de grupo y una nota: «Para quien viaje con una duda. 🍉». Un año después, una chica que ha perdido el último tren le da cuerda. Cuando acaba la canción, ya no está sola en el banco.']
```
**Pantalla final:** «Lo que vieron en ti esta noche» ya se vio en el montaje; aquí se repite en pequeño. Después: «Feliz Navidad, Thendo.» · «Los colores estaban ahí todo el rato. Te guardamos sitio. 🍉».

---

## 13. Música del final y del mirador

### 13.1 Nueva pista: «Lo que estaba ahí» (`llegada`)
Se escribe **desde la canción de Cecilia** (11.2), para que la música del final sea su canción creciendo. Sigue el criterio de `score/ARMONIA.md`.

| Tramo | Momento | Instrumentación | Indicación |
|---|---|---|---|
| A | L1–L3: el tren baja al valle | Guitarra de nylon sola, la estrofa muy lenta | Íntima; el traqueteo del tren queda debajo |
| B | L4–L5: el cartel y el estribo | + violonchelo largo | Crece al pisar el andén |
| C | Andén con Mateo | Guitarra + chelo + piano suave | Pausas: la música respira con los silencios |
| D | Banco | Piano y chelo | **Se para en el Fa♯** en «Hasta esta noche, no» |
| — | Camino al taller | Campanas lejanas del pueblo, sin melodía | |
| — | Taller hasta la caja | **Silencio**: reloj y estufa | La caja tiene que sonar sola |
| E | La canción entera | Voz + guitarra + caja; en el «luego» entran cuerdas y una segunda voz muy baja (la revisora) | En la última frase todo se retira menos voz y caja; el acorde final queda largo con reverberación |
| F | La silla vacía | Silencio 3 s; luego, la caja sola | |
| G | Plano final y créditos | La canción completa instrumental, con el final elegido por el jugador | |

`vuelta` (Sainte-Lyre) se queda para la portada y la pantalla final. Hace falta un render por cada camino de 11.6 (tres variantes del tramo E y del G), o hacer el final en el navegador.

### 13.2 Camino al mirador
`puente` empieza muy baja en el plano 2 de la sección 10, bajo el viento. Ningún cambio de pista.

### 13.3 Regla de silencios
Los momentos más fuertes son **sin música**:
- la caja que se para;
- la silla vacía;
- los 3 s en la barandilla del mirador.

La música vuelve **después**, nunca encima de esos momentos.

---

## 14. Assets nuevos de esta revisión

| Id | Asset | Prioridad | Notas |
|---|---|---|---|
| M21 | Sendero nevado al mirador con barandilla de madera y farolas que se apagan | P1 | Amplía `bridge` |
| M22 | Exterior del valle de Sainte-Lyre con viaducto, pueblo, campanario y estación | P1 | Para L2 y el plano final |
| M23 | Calle del pueblo con vecinos envueltos en mantas | P2 | Figuras simples |
| M24 | Interior del taller: estufa, mesa, reloj de pared, pared con siluetas de herramientas, estantería con 30 cilindros, la foto clavada, guitarra vieja, caja de nogal | P1 | Es la escena del clímax: máxima calidad |
| M25 | Cartel de cartón con una tajada de sandía a rotulador | P1 | Sin texto |
| M26 | Silla con la gorra de revisora doblada y el farol encendido en verde | P1 | Luz verde emisiva |
| M27 | Manta de tren a cuadros burdeos | P3 | Sobre los hombros de Cecilia |
| A1 | Audio: estrofa en tres versiones de voz, vocales de *sampler* en 7 notas, voz de niña (Vale) y voz mayor (revisora) | P1 | Ver 11.7: consentimiento y licencias |
| A2 | Audio: pista «Lo que estaba ahí» (13.1), con 3 variantes de final | P1 | |
| I10 | `silla-vacia.webp`: ilustración de la silla vacía para el modo sin 3D | P1 | Gorra doblada, farol verde, ventana con huellas en la nieve |
| I11 | `llegada.webp`: el tren pequeño cruzando el viaducto hacia el pueblo | P2 | |

---

## 15. Revisión 3.2 · El balcón, las interrupciones y el regalo

**Qué añade esta revisión:**
- una escena reflexiva en el balcón del coche 03;
- dos interrupciones que llegan sin que el jugador las elija;
- dos escenas opcionales;
- una moraleja en cada sección;
- un desenlace pensado como regalo de los Thendones para Thendo.

Todo es guion. Las escenas, modelos y mecánicas los programa GPT.

**Nota de cuidado.** Algunos detalles de esta sección vienen de lo que el creador cuenta de Thendo: su abuelita, su papá, sus frases del canal, el gimnasio, la cocina. Por eso:
- Se usan **con cariño y sin exagerar**.
- **No se dibuja la cara de la abuelita ni del papá**: son personas reales. El papá solo aparece en mensajes de texto. La abuelita, en una videollamada cuya imagen se congela y queda a contraluz.
- No se les pone nombre ni se inventan detalles de salud ni de su vida.
- Nada de lo sensible se usa para hacer gracia. El humor siempre lo pone Cecilia sobre sí misma.

### 15.1 Cómo habla Cecilia (guía de voz)
- **Piensa rápido y ordena.** Enumera, compara y saca la conclusión antes que los demás: «Tres datos. Uno…». Pero escucha a todos antes de hablar.
- **Humor seco, poco y bien colocado.** No hace chistes seguidos; suelta uno en el momento justo, o se acuerda de algo gracioso que pasó.
- **Conversa bien con todos**, de cualquier edad, y se nota que podría quedarse horas en un tema complicado.
- **Es sensible.** Le duele que le alcen la voz y llora cuando algo no le sale. El guion no lo esconde y nunca lo trata como debilidad.
- **Frases suyas** (las aporta el creador; cada una se usa pocas veces y en el sitio justo):
  - «En este canal siempre terminamos los juegos.»
  - «Pasitos pequeños.»
- **Lo que hay que evitar:** imitar su acento, llenar las frases de jerga y ponerle palabras técnicas de música.

### 15.2 Una moraleja por sección
Ninguna se dice en forma de sermón. La frase aparece **después** de que el jugador la haya visto pasar y queda anotada en el cuaderno.

| Sección | Moraleja | Frase que queda |
|---|---|---|
| Prólogo | Lo difícil es empezar | «Lo difícil era el primer escalón.» |
| Cap. 1 · Coche 01 | Lo que amas casi siempre lo aprendiste mirando a alguien | «Lo que amo lo aprendí mirando a alguien que lo amaba primero.» |
| Cap. 2 · Comedor | Lo imperfecto hecho con cariño abriga igual; y pensar rápido es mirar lo que otros pasan por alto | «Nadie busca el punto mal.» |
| Cap. 3 · Túnel | Lo bonito de esconderse es que te encuentren | «Si no te encuentra nadie, ya no es un juego. Es estar sola.» |
| **Cap. 3 · Balcón** | **Pocos no es poco; pasitos pequeños; llorar no es rendirse; hay voces que no se dejan para después** | **«En este canal siempre terminamos los juegos.»** |
| Cap. 4 · Aurora | Con miedo todo se ve gris; los colores estaban ahí | «Estaba ahí todo el rato.» |
| Cap. 5 · Sainte-Lyre | No te bajes antes; déjate encontrar | «Tú no te bajes antes.» |
| Final | No estás sola; te guardamos sitio | «Juego terminado. Como siempre.» |

### 15.3 Cómo se rompe la linealidad
El juego tiene tres recursos para que no se sienta como una fila de escenas:

1. **Interrupciones.** Eventos que llegan solos, a mitad de otra cosa, como pasa en la vida:
   - el mensaje del papá (15.4);
   - la videollamada de la abuelita en el balcón (15.6);
   - Vale golpeando el cristal (15.6);
   - la llamada final (15.8).
2. **Escenas opcionales.** Ningún `needs` las exige, así que cada partida es distinta:
   - el misterio del panetón (15.5);
   - los cuentos del salón (15.7).
3. **Orden libre y memoria.**
   - En el balcón, el jugador decide qué luces mira y en qué orden.
   - Lo elegido se recuerda más tarde: la respuesta al papá, las luces vistas y el cuento contado vuelven en el banco y en los finales, con frases distintas.

### 15.4 Interrupción · Mensaje del papá (cap. 1)
**Cuándo:** cuando el jugador termina su **segundo** punto del coche 01, sea cual sea. Vibra el móvil por encima de la vista del coche, sin pedir permiso.
**Datos:** `{type:'interrupt',id:'papa'}` y elección guardada en `s.dad`.
```
Móvil|Vibra el móvil. En la pantalla: «Papá».
Papá · Mensaje|Hija, ¿ya estás en el tren? Abrígate.
Papá · Mensaje|Otra cosa. Tu computadora me pide una contraseña para actualizar un juego. Es solo para cuidártela.
Cecilia|¿Para cuidármela o para jugar?
Papá · Mensaje|Para cuidártela. Y de paso ver si funciona bien.
choose('¿Qué le contestas?',['Darle la contraseña','Darle una pista y que la adivine','«Ni hablar. Abrígate tú.»'],'dad')
 0 → Papá · Mensaje|Gracias, hija. Te dejo la partida guardada.
     Cecilia · Piensa|Me va a cambiar todos los atajos del teclado.
 1 → Cecilia|Es el nombre del primer juego en el que me ganaste.
     Papá · Mensaje|… Dame una hora.
     Cecilia · Piensa|Le va a tomar tres. Y la va a adivinar.
 2 → Papá · Mensaje|Ya me abrigué. Ahora la contraseña.
     Cecilia · Piensa|De alguien tenía que sacar lo terca.
Cecilia · Piensa|Quizá de ahí me viene todo esto de los videojuegos. De verlo jugar de noche, con el volumen bajito para no despertar a nadie.
```
**Cuaderno:** «Mi papá quiere la contraseña de mi computadora, "para cuidármela". Quizá de él me viene todo esto.»

### 15.5 Escena opcional · El misterio del último trozo de panetón (cap. 2)
**Referencia:** las novelas de Agatha Christie en un tren: nadie sale del vagón hasta saber quién fue. Es una parodia cariñosa y no reproduce ninguna escena.
**Cuándo:** al volver al tramo 1 del comedor después de `ventano`. Es una interrupción que el jugador puede **resolver o ignorar**.
**Lo que aporta:** muestra la mente analítica de Cecilia, da risa y deja otra pista de la revisora.
```
Comedor|La mamá de Vale levanta el plato del panetón. Vacío. Quedan migas y, en el borde, las frutitas verdes apartadas una por una.
Mamá de Vale|¡Alguien se comió el último trozo!
Estudiante|Como en las novelas de detectives: nadie sale de este vagón.
Vale|(señalando a Cecilia) ¡Ella aparta las verdes! ¡La vi!
Cecilia|Tres datos antes de acusar a nadie. Uno a la vez.
[MECÁNICA: tres tarjetas de pista que se giran en cualquier orden]
 Pista 1 · El plato|Las frutitas verdes están apartadas una por una, en fila. Quien se lo comió las separa igual que Cecilia.
 Pista 2 · Las migas de Vale|Vale tiene migas en la ropa, pero son de galleta de jengibre. Las del estudiante.
 Pista 3 · El señor de la corona|Lleva dormido desde Zúrich. La corona de papel no se le ha movido ni un milímetro.
puzzle('¿Quién se comió el último trozo?',['Vale','El estudiante','Cecilia','La revisora'],3, 'Durante la curva tenías las dos manos en las tazas. ¿Quién más aparta las frutitas verdes?')
 (Si eligen Vale) Vale|¡Son de galleta! ¡Mira, mira!
 (Si eligen el estudiante) Estudiante|Yo traje galletas. Tengo coartada y tengo galletas.
 (Si eligen Cecilia) Cecilia|Yo estaba sujetando dos tazas en una curva. Me acuso de muchas cosas, pero no de esa.
Cecilia|Solo hay otra persona en este tren que separa las verdes así.
Comedor|Al fondo del vagón, la revisora se limpia una miga de la manga con mucha dignidad.
Revisora|Culpable. Pero las verdes se las dejé.
Vale|¡Caso cerrado!
```
**Cuaderno:** «Resolví el misterio del último trozo de panetón. Fue la revisora. Aparta las frutitas verdes igual que yo.»
**Moraleja (sin decirla):** pensar rápido es mirar lo que otros pasan por alto, y además sirve para reírse.

### 15.6 El balcón del coche 03 (NUEVO · la escena reflexiva, unos 5 minutos)
**Referencias que la sostienen:**
- **Saint-Exupéry, *Tierra de hombres*:** en su primer vuelo de noche, el piloto ve luces sueltas en la llanura y entiende que detrás de cada una hay una persona. Aquí son las luces del valle.
- **Antón Chéjov, «El estudiante»:** de noche, al aire libre, un joven siente que el pasado y el presente están unidos por una cadena y que, al tocar un extremo, tiembla el otro. Aquí, una canción de niña y una llamada de hoy.
- **Marcel Proust, *En busca del tiempo perdido*:** el narrador oye por teléfono la voz de su abuela, separada de su cara, y la descubre más frágil y más tierna que nunca.
- **J. R. R. Tolkien, *El retorno del rey*:** en la tierra más oscura, Sam ve una estrella entre las nubes y comprende que la sombra es pequeña y pasajera, y que hay una luz que nunca alcanzará.
- **Julio Ramón Ribeyro, *Prosas apátridas* y su diario:** un peruano lejos de su tierra que escribió con constancia, para pocos lectores, sin renunciar a ser él mismo.
- **Antonio Machado («se hace camino al andar») y Albert Camus (*El mito de Sísifo*):** volver a empezar cada día también puede ser feliz.

**Revisión 3.4 · Cómo se escribe para que no suene forzado.** La primera versión era un monólogo de reflexiones: Cecilia miraba una luz y pensaba una lección. Esta versión sigue cuatro reglas:
1. **Cecilia no sale «a reflexionar».** Sale por algo muy concreto: dentro del tren no hay señal y quiere subir su video del día. Al salir se queda encerrada, y las ganas de hablar nacen de tener que esperar. Es el recurso de *El club de los cinco* (John Hughes, 1985): gente encerrada en un sitio pequeño que acaba hablando de verdad.
2. **Conversación, no monólogo.** La revisora conoce el valle y cuenta chismes de los vecinos. Cecilia se reconoce en ellos casi sin querer. Eso es lo que mejor se le da a Thendo: conversar.
3. **Risa, verdad, risa.** Cada luz tiene como mucho **una** frase seria, y siempre va entre dos bromas o seguida de un silencio. Ninguna termina en sermón. La frase del cuaderno la anota el juego, no hace falta que la diga nadie.
4. **El tema se ve en cosas, no se explica.** Se suele atribuir a Chéjov el consejo de no decir que la luna brilla, sino mostrar su reflejo en un vidrio roto. Aquí la constancia es una barra de subida que avanza a trompicones; la fuerza es una puerta que se mueve un dedo; llorar es reintentar.

**Dónde y cuándo:** se dispara **al terminar `butaca`** (la cuarta parada). `mensajes` pasa a exigir `balcon`, así que los mensajes de los Thendones llegan justo después, cuando hay señal dentro. El coche 03 es un coche antiguo con una **plataforma abierta en un extremo**: barandilla de hierro, farol de cola, la vía que se aleja y el valle a un lado.

**Puesta en escena**
- **Noche.** Nieve fina, nubes rotas y una cresta de montañas.
- **Abajo, el valle oscuro** con **cinco luces** que se pueden mirar: una ventana azul, luces sueltas, una cocina con vapor, un refugio en lo alto y una luz que parpadea.
- **Cámara.** Primera persona desde la barandilla. Al elegir una luz, la cámara gira despacio hacia ella.
- **El móvil**, en una esquina de la pantalla, muestra **la barra de subida del video** con una rayita de señal. Es el chiste que recorre toda la escena y también su reloj.
- **Sonido.** Traqueteo, viento y crujido de hierro.
- **Música.** Al principio no hay. Después de la tercera luz entra una guitarra sola, muy baja. Se apaga durante la llamada. Al final, la primera frase de la canción de Cecilia suena lejos.

**Entrada**
```
Coche 03|El tren deja atrás la cuarta parada. Cecilia lleva diez minutos mirando el móvil con el brazo levantado.
Móvil|Subiendo «Video de hoy»… 2 %. Sin conexión.
Cecilia · Piensa|Un video cada día, todo el año. No voy a romper la racha en un tren suizo.
Revisora|(sin levantar la vista) Al fondo hay un balcón. Es el único sitio del tren con señal. Una rayita.
Cecilia|¿Se puede salir con el tren en marcha?
Revisora|Agarrada a la barandilla, sí. Salgo con usted, que tengo que mirar el farol de cola.
[ACCIÓN] Salen. El hierro está helado. La vía se aleja hacia atrás y a un lado se abre el valle. A su espalda, la puerta se cierra: clac.
[ACCIÓN] La revisora prueba el picaporte. No se mueve. Lo prueba otra vez.
Revisora|Ah.
Cecilia|¿«Ah» qué?
Revisora|«Ah» de que alguien vendrá.
Cecilia|¿Cuándo?
Revisora|En este tren, alguien siempre viene. Tarde o temprano.
Móvil|Una rayita. Subiendo… 3 %.
Cecilia|Perfecto. Al 3 %, encerrada en un balcón, a cuatro bajo cero. Lo normal de mi año.
```

**Mecánica: «Las luces del valle»**
- Cinco luces marcadas con ✦. El jugador elige **al menos tres, en el orden que quiera**.
- Con cada luz, la barra del móvil sube un poco (la luz E la hace caer; ver más abajo).
- Al terminar la **tercera** luz, la abuelita llama. Después de la llamada, las luces que falten se pueden mirar o no, y aparece «Esperar a que alguien venga», que lleva al cierre.
- Datos: `{type:'lights'}`, guardado en `s.lights` (lista de ids).
- Si nadie elige la luz E, la barra sube sin el error.

**Luz A · La ventana azul** (`papa`)
```
Valle|En una casa cerca de la vía, una ventana parpadea en azul.
Revisora|El señor Brunner. Setenta y cuatro años. Juega al fútbol en la consola hasta las tres de la mañana. Su mujer le apaga el router.
Cecilia|(se ríe) ¿Y él qué hace?
Revisora|Lo vuelve a encender. Llevan así desde 1998.
Cecilia|Mi papá es igual. Ahora mismo está en mi computadora, en Perú.
s.dad: 0 → Cecilia|Le di la contraseña. Ya lo veo jugando con mis partidas guardadas.
       1 → Cecilia|Intentando adivinar la contraseña. Le di una pista. Error: ahora no va a dormir.
       2 → Cecilia|Sin contraseña. Estará mirando el fondo de pantalla, ofendido.
Revisora|¿Y usted de quién sacó lo de los videojuegos?
Cecilia|… (lo piensa de verdad) De él, supongo. Lo veía jugar de noche, con el volumen bajito para no despertar a nadie. Nunca lo había pensado así.
Revisora|Entonces la culpa es de él.
Cecilia|La culpa y el mérito. Pero no se lo diga, que se lo cree.
Móvil|Subiendo… 24 %.
```
Frase: **«Lo que amo lo aprendí mirando a alguien que lo amaba primero.»**

**Luz B · Las luces sueltas** (`comunidad`)
```
Valle|Abajo, luces sueltas. Una casa aquí, otra mucho más allá.
Cecilia|(mira la barra) Y cuando por fin suba, mañana tendrá cuarenta visitas. Treinta y ocho, de gente que lo abrió sin querer.
Revisora|¿Y las otras dos?
Cecilia|Mi papá. Y alguien que siempre está. No sé quién es, pero siempre está.
Revisora|(señala el valle con la barbilla) ¿Cuántas luces hay ahí abajo?
Cecilia|(al instante) Catorce. No: quince. Hay una detrás del árbol.
Revisora|¿Le parecen pocas?
[PAUSA]
Cecilia|… Desde aquí no. Desde aquí parece que en cada una hay alguien despierto.
Revisora|Un tren no deja de salir porque lleve tres pasajeros.
Cecilia|¿Porque les pagan igual?
Revisora|Porque los tres van a algún sitio.
Móvil|Subiendo… 39 %.
```
Frase: **«Las luces no se cuentan. Cada una es alguien.»**

**Luz C · La cocina con vapor** (`pasitos`)
```
Valle|En una cocina sale vapor por la ventana. Alguien mueve una olla.
Cecilia|Huele a sopa desde aquí. O tengo hambre. O las dos cosas.
Revisora|¿Usted cocina?
Cecilia|Estoy aprendiendo. Mi primer arroz tenía la textura de una mala decisión.
Revisora|¿Y el segundo?
Cecilia|De una decisión regular. El quinto ya se lo serví a otra persona. Sobrevivió y todo.
Revisora|(vuelve a probar el picaporte. Nada.) Ya que está aprendiendo cosas, ¿sabe abrir puertas?
Cecilia|Déjeme. Voy al gimnasio.
```
`[MECÁNICA]` Aparece el botón «Empujar». Por más veces que se pulse, la puerta cruje y se abre **apenas una rendija**. Ni un milímetro más.
```
Cecilia|(sin aliento) … Voy al gimnasio desde hace poco.
Revisora|Se abrió una rendija.
Cecilia|En enero, cuando empecé, no la habría movido nada. Créame.
Revisora|Le creo. Una rendija más que en enero.
Cecilia · Piensa|Nadie aplaude un arroz que no se pegó, ni una rendija de puerta. Pero ahí están.
Móvil|Subiendo… 52 %.
```
Frase: **«Pasitos pequeños. Pero todos los días.»**

**Luz D · El refugio en lo alto** (`montana`)
```
Valle|Muy arriba, casi en la cresta, brilla la luz de un refugio.
Revisora|A ese lo subieron a mano. Piedra por piedra. Once veranos.
Cecilia|¿Once? Yo me desespero si un video tarda una hora en subir.
Móvil|Subiendo… 53 %.
Cecilia|¿Ve?
[PAUSA. Cecilia deja de bromear.]
Cecilia|¿Y si no alcanza? Hay gente que sube todos los días y nunca llega a ningún refugio. Querer mucho algo no paga las cuentas.
Revisora|No. No las paga.
Cecilia|Se supone que ahora usted me dice algo bonito.
Revisora|Yo a su edad lo pensaba todo tres veces.
Cecilia|¿Y qué hacía?
Revisora|Lo pensaba una cuarta. (mira la vía que se aleja) Y una vez me bajé de un tren antes de tiempo. No se lo recomiendo.
Cecilia|Anotado: no bajarse antes. Y no pensarlo la cuarta vez.
Revisora|Con tres ya era demasiado.
Móvil|Subiendo… 61 %.
```
Frase: **«No sé qué hay arriba. Pero no me bajo antes.»** *(Pista de la revisora, y deja preparado «Tú no te bajes antes» del capítulo 5.)*

**Luz E · La luz que parpadea** (`llorar`)
```
Valle|Una luz del valle parpadea y se apaga.
[SONIDO] Desde dentro del coche, alguien grita algo en alemán, fuerte y de golpe.
[ACCIÓN] Cecilia se encoge sin querer y se le cae el móvil al suelo del balcón.
Revisora|(sin alzar la voz, más bajito que antes) Es el señor de la corona. Grita dormido.
Cecilia|Ah. (respira) No me gustan los gritos. Aunque no sean para mí.
Revisora|A mí tampoco. Por eso me gustan los trenes de noche.
[ACCIÓN] Cecilia recoge el móvil.
Móvil|Error de subida. Se perdió la conexión. ¿Reintentar?
Cecilia|No. No, no, no. Iba por el sesenta.
[ACCIÓN] Se le llenan los ojos de lágrimas. Se ríe a la vez, enfadada consigo misma.
Cecilia|No es por el video. Bueno, un poco sí es por el video.
[ACCIÓN] La revisora le da un pañuelo de tela enorme, de los de antes. No le dice que no llore.
Cecilia|Lloro con todo. Con jefes finales, en directo… El chat ya lo sabe: si me callo de golpe, me dan un minuto.
Revisora|¿Y después?
Cecilia|Después lo vuelvo a intentar. A veces lloro otra vez. Y al final lo termino.
[ACCIÓN] Abajo, la luz del valle se vuelve a encender.
Cecilia|(se suena con mucha dignidad) Llorar no es abandonar la partida. Es la pantalla de carga.
Revisora|Esa es buena.
Cecilia|Me la acabo de inventar. Mañana la digo en directo como si la tuviera pensada.
```
`[MECÁNICA]` Botón «Reintentar». La barra vuelve a empezar desde el 61 %, no desde cero. Nadie lo comenta.
Frase: **«Llorar no es abandonar la partida. Es la pantalla de carga.»**

**Interrupción · La videollamada de la abuelita** (después de la tercera luz)
`[MECÁNICA]` La subida se pausa y el móvil vibra: «Abuelita ❤️ · videollamada». **Solo hay un botón: «Contestar».** Es el espejo del «Borrar» del prólogo. Si el jugador no lo pulsa en 6 s, aparece debajo, en pequeño: *Ella siempre contesta.*
`[IMAGEN]` La videollamada empieza borrosa y a contraluz, con la ventana de una casa con sol detrás. Al cortarse la señal **se congela** y no se distingue la cara. Solo queda la voz.
`[SONIDO]` Voz de mujer mayor, cálida, con la compresión de una llamada. Si se graba, que la lea una actriz o una voz sintética de anciana. **Nunca la voz real de la abuelita.**
```
Cecilia|¡Abuelita!
Abuelita|¡Hijita! ¿Dónde estás, que se ve todo negro?
Cecilia|En un tren, abuelita. En las montañas. Afuera, en un balcón.
Abuelita|¿Afuera? ¡Con el frío que debe hacer! Métete. ¿Ya comiste?
Cecilia|No puedo meterme. Nos hemos quedado encerradas.
Abuelita|¿Encerradas? ¿Con quién?
[ACCIÓN] Cecilia gira el móvil. La revisora, pillada, saluda a la cámara con la mano y con el farol.
Abuelita|Ay, buenas noches, señora. Cuídemela, por favor.
Revisora|(un segundo más de lo normal; luego se da la vuelta hacia el valle, con la voz un poco rara) Buenas noches, señora. Se la cuido.
Abuelita|Tu papá está otra vez en tu computadora. Dice que te la está cuidando.
s.dad: 0 → Cecilia|Ya sé. Le di la contraseña. Error mío.
       1 → Cecilia|¿Ya la adivinó? No me digas.
       2 → Cecilia|¿Sin contraseña? Entonces está mirando el fondo de pantalla.
[ACCIÓN] Se corta la señal. La imagen se congela. La voz llega a trozos.
Abuelita|…¿me escuchas? …hijita… ¿y esa canción que cantabas de chiquita en el patio? La del trompo. Siempre la dejabas a la mitad y yo te decía: «¿Y luego, hijita?».
Cecilia|¿Te acuerdas de eso?
Abuelita|¿Cómo no me voy a acordar? A ver si un día me la cantas entera.
Cecilia|Te la canto. Te lo prometo. Entera.
Abuelita|…cuídate. Abrígate. Te quiero mucho, mi amor. Llámame cuando llegues.
Cecilia|Yo también te quiero, abuelita. Te llamo.
[ACCIÓN] Se corta la llamada. Cecilia se queda con el móvil contra el pecho. Un rato. La revisora tampoco dice nada.
Revisora|¿Siempre contesta?
Cecilia|Siempre. Aunque esté en directo. El chat ya la saluda: «¡Hola, abuelita!». Ella no los ve, pero yo le paso los saludos.
Cecilia · Piensa|Hay voces que no se dejan para después.
```
*Por qué funciona: la revisora es Cecilia de mayor, así que, sin saberlo, la abuelita le está hablando a su nieta. Por eso a la revisora se le quiebra la voz. No se explica: quien rejuegue lo verá. «¿Y luego, hijita?» une a la abuelita con Vale sin decirlo.*
Frase: **«Hay voces que no se dejan para después.»**

**Cierre del balcón** (al pulsar «Esperar a que alguien venga»)
```
[ACCIÓN] Las nubes se abren sobre la cresta. Aparece una sola estrella, muy blanca, por encima de todo.
Móvil|Subiendo… 97 %.
Revisora|Bueno. ¿Y cómo sale el año?
Cecilia|¿El balance? (cuenta con los dedos, rapidísimo) Menos público del que quería. Más gente de verdad. Un arroz decente. Una puerta que se abrió una rendija. Una abuela que siempre llama. Un papá que me roba la computadora.
Cecilia|… Y una canción a medias.
Móvil|«Video de hoy» · Subido ✓
Cecilia|Pero en este canal siempre terminamos los juegos.
[ACCIÓN] Toc, toc en el cristal. Vale tiene la cara aplastada contra el vidrio, con la nariz de cerdito.
Vale|(a través del cristal) ¿Qué hacen ahí fuera?
Cecilia|¡Estamos encerradas!
[ACCIÓN] Vale levanta un pestillo pequeñito por dentro, con un dedo. La puerta se abre sola.
Vale|Lo puso mi mamá. Para que no saliera yo.
[PAUSA. Cecilia y la revisora se miran.]
Revisora|Y yo que me sabía este tren de memoria.
Cecilia|Y yo yendo al gimnasio.
Vale|¡Mi mamá dice que entres, que te estás congelando!
Cecilia|Ya voy.
s.caption: 1 → Cecilia · Piensa|«Ya voy.» Lo mismo que le escribí a Mateo.
           0 → Cecilia · Piensa|Esta vez lo digo sin pedir perdón: ya voy.
Móvil|«Video de hoy» · 1 visualización.
s.dad: 0 → Papá · Mensaje|Ya lo vi. Desde tu computadora. Buen video, hija.
       1 → Papá · Mensaje|Ya lo vi. Buen video, hija. Sigo con la contraseña.
       2 → Papá · Mensaje|Ya lo vi desde el celular. Buen video, hija. Ahora la contraseña.
Revisora|(bajito, al cerrar la puerta) ¿Le sirvió el aire?
Cecilia|Salgo en positivo. Por poco, pero en positivo.
Revisora|Por poco también cuenta.
```
**Cuaderno:** «Me quedé encerrada en el balcón del coche 03 con la revisora, intentando subir el video de hoy. Subió. Llamó mi abuelita y le prometí cantarle la canción entera. Mi papá fue el primero en verlo. En este canal siempre terminamos los juegos.» Debajo, las frases de las luces que vio.

#### Mensajes (`mensajes`): CAMBIA, más voz de los Thendones
Va justo después del balcón, cuando vuelve la señal. Se mantienen las líneas actuales y se añaden estas, antes de los mensajes de Mateo:
```
Otro Thendon|Vi tu video de hoy. El de siempre, a la hora de siempre. No sé cómo lo haces todos los días, pero ahí estás.
Otra Thendon|Un día que me fue fatal puse tu directo de fondo y me sentí acompañada. Nunca te lo dije. Te lo digo ahora.
Un Thendon|Somos pocos, pero no nos vamos a ir. Tú vas a pasitos pequeños. Nosotros también.
Un Thendon|PD: ¿cómo va el gimnasio? Queremos ver ese disco de más.
```
Los Thendones nunca llevan nombres reales. El creador puede sustituir estas líneas por mensajes reales de la comunidad, con permiso (15.9).

### 15.7 Escena opcional · Cuentos en el salón parado (cap. 4)
**Referencias:** Boccaccio, *Decamerón*, y Chaucer, *Cuentos de Canterbury*: un grupo de desconocidos que espera cuenta historias por turnos para pasar el rato.
**Cuándo:** en el salón, mientras el tren espera 15 minutos en el Col de la Lyre. Es un tercer punto en el tramo 1 que ningún `needs` exige.
```
Salón|Mientras esperan, el estudiante propone un juego: un cuento cada uno, de menos de un minuto. El que se pase, paga el chocolate.
Señor de la corona|(en alemán, subtitulado) Había una vez un hombre que se durmió en un tren con una corona de papel. Fin. (Se vuelve a dormir.)
Mary|Once there was a girl who wrote the ending first. Then she was free to be scared of the middle.  ·  Había una vez una chica que escribió primero el final. Así ya podía tener miedo del medio.
Vale|¡Había una vez un trompo que no sabía bailar hasta que le cantaron! Fin. ¡Te toca!
choose('¿Qué cuento cuentas?',['El juego que no podía terminar','El patio de mi abuelita','Mi papá y la contraseña'],'tale')
 0 → Cecilia|Había una vez un juego que me tuvo una semana en la misma pantalla. Lloré, me reí, lo apagué, lo volví a encender. El día que lo terminé, el chat se volvió loco.
     Estudiante|¿Y la moraleja?
     Cecilia|En este canal siempre terminamos los juegos. Aunque cueste una semana y dos paquetes de pañuelos.
 1 → Cecilia|Había una vez una niña que cantaba en el patio de su abuela una canción que nunca terminaba. Y la abuela le preguntaba siempre: «¿Y luego?».
     Vale|¡Como yo!
     Cecilia|Como tú. Ustedes dos se llevarían bien.
 2 → Cecilia|Había una vez un papá que quería «cuidar» la computadora de su hija. Fin. Bueno, no tiene fin. Sigue cuidándola.
     Salón|Se ríen todos. Hasta el señor de la corona, que dormía.
Revisora|(desde el piano, sin girarse) Buen cuento. Corto, como deben ser.
```
**Cuaderno:** «En el salón contamos un cuento cada uno. Conté [el título elegido].»
**Moraleja (sin decirla):** contar tu historia también es dejarse encontrar.

### 15.8 Capítulo 5: lo que se cobra de todo esto
**En el banco** (`banco`), después de «Guárdalo. Yo ya llegué. Tú no te bajes antes.»:
```
Revisora|Tú lo dices en tu canal: aquí siempre terminamos los juegos.
Revisora|Yo dejé este juego a medias: el viaje y la canción. Termínalo por las dos.
```
Si el jugador vio la luz D en el balcón (`s.lights` incluye `montana`), añadir:
```
Revisora|Yo nunca salí a ese balcón. Me pasé el viaje mirando el móvil. Tú sí saliste.
```

**La llamada que se debía** (NUEVO). Va después de «Verde para seguir» y antes de elegir dónde suena la canción.
```
Cecilia|Antes, tengo que hacer una llamada.
Móvil|«Abuelita ❤️». En el Perú son las seis de la tarde.
Abuelita|¿Ya llegaste, hijita?
Cecilia|Ya llegué. Y te debía algo. Escucha.
[ACCIÓN] Mateo sujeta el móvil. Cecilia toma la guitarra y canta solo la parte que faltaba, la segunda estrofa, con las cuatro notas que eligió el jugador.
{type:'pause',seconds:3}
Abuelita|… Ese es el luego.
Abuelita|Ahora sí, a cenar. Feliz Navidad, mi amor.
Cecilia|Feliz Navidad, abuelita.
```
`[IMAGEN]` Ni cara de la abuelita ni pantalla visible: solo Cecilia de perfil, con los ojos cerrados, y Mateo sujetando el móvil.

**Final «En directo» (`endings[1]`)**: añadir al final, si existe `s.dad`:
> «Entre los primeros mensajes aparece un usuario nuevo, todo en mayúsculas: "HIJA SE ESCUCHA BIEN". Cecilia se tapa la cara.»

**Última línea de la pantalla final**, debajo de «Feliz Navidad, Thendo.»:
> **«Juego terminado. Como siempre.»**

### 15.9 El desenlace como regalo: el tablón, la carta y «Para un día difícil»
El juego termina con algo que Thendo pueda guardar y abrir otra vez.

**1. El tablón de la sala de espera** (después de los créditos)
- **Qué es:** un tablón de corcho en la estación de Sainte-Lyre, con notas sujetas con chinchetas, letras recortadas, corazones y sandías. Las notas aparecen una a una, como fotos que se revelan.
- **Origen de las notas.** Hay dos opciones:
  - **A, por defecto:** las que escribe el creador (borrador abajo).
  - **B, la más bonita:** notas reales de Thendones, que el creador pide en privado. Que cada persona decida si firma con su alias o queda anónima. Máximo 280 caracteres cada una.
- **Datos:** `src/tablon.js` exporta una lista `[{texto, firma}]`. `firma` vacía significa «Un Thendon».

**Borrador de notas (opción A)**
1. «Un video cada día, aunque lo vean pocos. Eso tiene nombre, y no es "poco": es constancia.»
2. «Te frustras, lloras, te ríes y lo vuelves a intentar. Eso es lo que venimos a ver.»
3. «Siempre le encuentras una salida a todo. Hasta a un jefe final imposible.»
4. «Eres auténtica. En internet, eso es lo más raro que hay.»
5. «Pasitos pequeños. Nosotros vamos a tu mismo paso.»
6. «Queremos ver ese disco de más en la barra. Y probar ese arroz.»
7. «Que nunca te falte la llamada de tu abuelita. Y que nunca la dejes de contestar.»
8. «En este canal siempre terminamos los juegos. Este también.»

**2. La carta final** (última pantalla, sobre la nieve)
Borrador para que el creador la firme o la cambie a su gusto:
> Thendo:
>
> Este juego es una manera de darte las gracias.
>
> Por los directos de cada día, aunque a veces seamos pocos. Por contestarle a cada uno como si fuera el único. Por enseñarnos que se puede llorar con un juego difícil y al día siguiente volver a terminarlo.
>
> Si algún día piensas que no eres suficiente, mira desde aquí: eres auténtica, constante, terca para lo bueno, y siempre encuentras una salida.
>
> Sabemos que extrañas tu casa, a tu familia y a tu abuelita. Ojalá esta canción llegue hasta allá.
>
> No tienes que subir la montaña de un salto. Pasitos pequeños. Te acompañamos en cada uno.
>
> Y cuando un día se vea gris, acuérdate de la aurora: los colores estaban ahí todo el rato.
>
> Feliz Navidad.
> [firma del creador] y los Thendones 🍉

**3. «🍉 Para un día difícil»** (botón en la portada, solo después de terminar el juego)
- Abre una pantalla tranquila con una nota del tablón al azar, una de sus fotos de la aurora y su canción completa (la que terminó).
- Cada vez que se abre, cambia la nota.
- Es lo que queda en su navegador para los días grises.

### 15.10 Mapa de ritmo actualizado
| Min. | Escena | Tipo |
|---|---|---|
| 0–3 | Prólogo | Cinemática |
| 3–10 | Cap. 1 + **mensaje del papá** | Interrupción |
| 10–19 | Cap. 2 + **misterio del panetón** | Opcional |
| 19–27 | Cap. 3: escondite, Mary, cuarta parada | |
| 27–32 | **Balcón del coche 03** + videollamada | Escena reflexiva |
| 32–33 | Mensajes de los Thendones | |
| 33–41 | Cap. 4 + **cuentos del salón** | Opcional |
| 41–50 | Cap. 5, **llamada a la abuelita**, final, tablón y carta | |

Con las opcionales, de 45 a 50 minutos; sin ellas, unos 42. Si hay que recortar, se quita antes un minijuego del comedor que el balcón.

### 15.11 Para GPT: escenas, assets y mecánicas nuevas
| Id | Qué | Prioridad | Notas |
|---|---|---|---|
| M28 | Plataforma abierta del coche 03: barandilla de hierro, farol de cola, puerta con cristal y un pestillo pequeño por dentro | P1 | Vista en primera persona hacia el valle. La puerta tiene que poder ceder «un dedo» |
| UI5 | Barra de subida del video en una esquina del móvil: rayita de señal, porcentaje, error con botón «Reintentar», «Subido ✓» y contador de visualizaciones | P1 | Es el reloj y el chiste de la escena del balcón |
| M29 | Valle nocturno con 5 luces seleccionables, cresta, nubes rotas y una estrella que aparece | P1 | Cada luz con su silueta: ventana azul, casas sueltas, cocina con vapor, refugio alto y luz que parpadea, se apaga y vuelve |
| UI1 | Mensajes del móvil (papá, Thendones) e interrupción que aparece encima de la escena | P1 | Sin foto de perfil del papá: solo el texto «Papá» |
| UI2 | Videollamada: imagen borrosa a contraluz que se congela y botón único «Contestar» | P1 | **Sin cara de la abuelita** |
| UI3 | Tres tarjetas de pista que se giran (misterio del panetón) | P2 | |
| UI4 | Tablón de corcho con notas que se revelan; carta final; botón «Para un día difícil» | P1 | Datos en `src/tablon.js` |
| A3 | Voz de la abuelita (actriz o síntesis de voz mayor) con filtro de llamada | P1 | Nunca la voz real ni clonada |
| A4 | Pista del balcón: guitarra sola con armónicos | P2 | Ver `score/ARMONIA.md` |

**Guardado nuevo:**
- `s.dad` (0–2)
- `s.lights` (lista de ids de luces vistas)
- `s.tale` (0–2)
- `s.panetonSolved` (opcional)

---

## 16. Revisión 3.3 · Un final que conmueva

Esta sección **sustituye** el final de las secciones 12 y 15.8–15.9 donde no coincidan. Todo lo anterior a la llegada a Sainte-Lyre se queda igual.

### 16.1 Por qué el final de ahora se siente flojo
1. **No hay prueba final.** Desde que Cecilia baja del tren, todo le sale bien. El clímax no le cuesta nada, y sin riesgo no hay emoción.
2. **La lección se explica antes del clímax.** En el banco, la revisora ya lo dice todo: el gris, los colores, «vine a que me encontraran». Cuando suena la canción ya no queda nada por descubrir.
3. **La última decisión es un menú.** «¿Dónde quieres que suene?», en el punto más alto, obliga a comparar opciones y enfría. Además, los tres finales se *cuentan* en un párrafo; no se *ven*.
4. **La pantalla final es una lista de botones** con una frase abstracta («Los colores estaban ahí todo el rato. Te guardamos sitio.»), que solo se entiende si uno recuerda dos detalles de hace media hora.
5. **Falta quien más importa.** La que juega es Thendo, no la Cecilia de ficción. Lo que de verdad la va a conmover es descubrir que detrás del juego están los Thendones.

### 16.2 Qué hacen las grandes historias en el clímax
| Principio | De dónde viene | Cómo lo aplicamos |
|---|---|---|
| **El reconocimiento más fuerte llega a la vez que el giro y nace de la propia trama** | Aristóteles, *Poética* (anagnórisis y peripecia; *Edipo rey*) | Dos reconocimientos. En la ficción, la revisora es Cecilia. Fuera de ella, este juego lo hicieron los Thendones para Thendo. |
| **Justo antes del final, el héroe vuelve a caer en su vieja debilidad y tiene que sacar fuerza de dentro** | Blake Snyder, *¡Salva al gato!*: el final en cinco pasos («la sorpresa en la torre», «cavar hondo») | Cecilia vuelve a pararse en la misma nota, delante de todos. |
| **El clímax es la decisión más difícil, bajo la máxima presión, y la toma el protagonista** | Robert McKee, *El guion* | Nadie canta por ella: el jugador compone el «luego». |
| **En el peor momento llega la comunidad** | Frank Capra, *¡Qué bello es vivir!* (1946). En Nochebuena, George Bailey cree que su vida no vale nada; llega todo el pueblo y el ángel le deja escrito que nadie es un fracasado si tiene amigos. | En el taller llegan los mensajes de los Thendones. |
| **Cantar a la abuela la canción que importa** | Pixar, *Coco* (2017) | Cecilia le manda a su abuelita la canción terminada. |
| **Un montaje preparado por quien te quiere** | Giuseppe Tornatore, *Cinema Paradiso* (1988): al final, el protagonista ve la película que su viejo amigo montó para él | La canción con recuerdos, y luego los créditos: «este juego lo hicimos para ti». |
| **Dejar de pelear con la parte de ti que tiene miedo** | *Celeste* (Maddy Makes Games, 2018): la protagonista acepta a su otra yo y suben la montaña juntas | La revisora no es una enemiga: es la que se bajó. Cecilia termina por las dos. |
| **El cambio se demuestra con un acto, no con una explicación** | Dickens, *Canción de Navidad* | Cecilia empieza a decir «no es para…», se corta y dice «gracias». |
| **Todo lo que se plantó se cobra** | Chéjov (el «arma» que aparece en el primer acto tiene que dispararse) | Tabla de 16.3. |
| **En el pico, menos palabras** | Cine en general | Silencios medidos, imágenes y casi nada de narrador. |

### 16.3 Lo que se cobra en el final
| Se plantó en… | Se cobra en… |
|---|---|
| El prólogo: la única opción es «Borrar» | La nota de voz 13: la única opción es «Enviar» |
| El balcón: la única opción es «Contestar» | (es el paso intermedio: Borrar → Contestar → Enviar) |
| El balcón: «Te la canto entera, abuelita» | La nota de voz a la abuelita: «Ese es el luego» |
| «Esa sandía es para despedirse» | Llega una avalancha de sandías **de bienvenida** |
| «No es para tanto», dicho a todos | «No es para… Gracias.» |
| El farol: ámbar avisa, verde sigue, rojo para | La revisora pasa el farol de rojo a verde cuando Cecilia vuelve a empezar |
| La cuarta parada: la revisora se bajó | «Aquí me bajé yo», en la nota exacta de la canción |
| «En este canal siempre terminamos los juegos» | Los Thendones se la devuelven; la última pantalla: «Este lo terminaste tú» |
| «Lo bonito de esconderse es que te encuentren» | «No vine a traer una canción terminada. Vine a que me encontraran.» |
| Los pasajeros del viaje | Las postales del epílogo, un año después |

### 16.4 Escaleta nueva del final
| # | Escena | Intensidad | Cambio |
|---|---|---|---|
| 1 | Llegada | ●○○○○ | IGUAL |
| 2 | Andén con Mateo | ●●○○○ | IGUAL |
| 3 | El banco: la revisora es Cecilia | ●●●○○ | **Se recorta** (no explica la lección) |
| 4 | Camino al taller | ●●○○○ | IGUAL |
| 5 | El taller y la caja que se para | ●●●○○ | IGUAL |
| 6 | **La nota de siempre**: Cecilia se bloquea | ●●●●○ (caída) | **NUEVO** |
| 7 | **Las sandías**: llegan los Thendones | ●●●●● | **NUEVO** |
| 8 | **El luego**: el jugador compone | ●●●●● | Se mueve aquí |
| 9 | La canción entera con montaje | ●●●●● | + mensajes en el montaje |
| 10 | La silla vacía | ●●●●○ | Sin el menú de finales |
| 11 | **Nota de voz 13 → Enviar** a la abuelita | ●●●●● | **NUEVO** (sustituye la llamada de 15.8) |
| 12 | Plano final desde la nieve | Calma | IGUAL |
| 13 | **Epílogo en postales**, un año después | Calma y sonrisa | **NUEVO** (sustituye los tres finales) |
| 14 | **Créditos: el agradecimiento de los Thendones** | ●●●●● (fuera de la ficción) | **NUEVO** |
| 15 | Pantalla final | Calma | **CAMBIA** (texto ya aplicado) |

### 16.5 Guion

#### 3 · El banco: recortes
El banco tiene que dejar **preguntas abiertas** para el taller.
- **Se quita:** «Porque te miras a simple vista…», «Ellos te miraron con calma…» y «Tú lo dijiste en el mirador…». Las fotos de la aurora en sus manos ya lo dicen.
- **Cambia:**
  ```
  Revisora|¿Y te hizo bien?
  Cecilia|Todavía no lo sé.
  ```
  (Antes: «No sé si bien. Me encontraron…». La frase «Vine a que me encontraran» se guarda para el taller.)
- **Cambia** el cierre de «no es para tanto»:
  ```
  Revisora|Y a todos les contestaste lo mismo: «No es para tanto».
  Cecilia|Es que no es para tanto.
  Revisora|(sonríe, sin discutir) Ya veremos.
  ```
- El resto queda IGUAL: la revelación, la cuarta parada, el panetón, el billete y la invitación al taller.

#### 5 · El taller: IGUAL hasta la guitarra
Hasta «La afiné ayer. Por si acaso.» no cambia nada. Se quitan de aquí «Una niña me dijo hoy…» y «Pues no lo pienses…»: pasan a la escena 8.

#### 6 · La nota de siempre (NUEVO · la caída)
`[MECÁNICA]` `{type:'block'}`. Suena la estrofa con guitarra y voz y **se corta en el mismo sitio**. El narrador no dice nada: silencio de 2 s. Aparece un único botón: «Otra vez».
`[MECÁNICA]` Segunda vez: se corta **antes**, a mitad del último verso. A Cecilia le tiembla la mano sobre las cuerdas.
```
Cecilia|No puedo. Siempre aquí. Siempre en el mismo sitio.
Cecilia|Mejor otro día. Total, no es para…
[ACCIÓN] La revisora, sentada junto a la estufa con el farol en las rodillas, lo enciende en rojo.
Revisora|Aquí me rendí yo.
{type:'pause',seconds:3}
Revisora|No en la cuarta parada: aquí, en esta nota. Bajarme del tren vino después.
[ACCIÓN] Cecilia se tapa la cara. Llora. Nadie le dice que no llore.
{type:'pause',seconds:3}
```
`[MÚSICA]` Nada. Solo el reloj de pared y la estufa.

#### 7 · Las sandías (NUEVO · llega la comunidad)
```
[ACCIÓN] Mateo no dice nada durante un rato. Después deja su móvil encima de la mesa, boca arriba, delante de ella.
Mateo|No te enojes.
Mateo|Hace una hora escribí en el grupo de los Thendones que esta noche llegabas. Y que a lo mejor cantabas.
```
`[MECÁNICA]` `{type:'flood'}`. La pantalla del móvil, en primer plano, se va llenando:
- primero un mensaje cada 2 s, luego cada vez más rápido;
- cada uno con un pequeño sonido de notificación, cada vez más suave para que no moleste;
- al final, una lluvia de 🍉 que se sale de la pantalla del móvil y cae sobre la mesa como nieve.

Mensajes (en orden; ver 16.6 para cambiarlos por mensajes reales):
```
Un Thendon|🍉
Otra Thendon|Aquí estamos.
Un Thendon|Sin prisa, Thendo. Te esperamos.
Otra Thendon|Gracias por cada directo. Hasta los de tres personas. Sobre todo esos.
Un Thendon|Gracias por acordarte de mi nombre desde el segundo día.
Otra Thendon|Me acompañaste en el peor año de mi vida y ni lo sabías.
Un Thendon|Gracias por enseñarme que se puede llorar con un juego y volver al día siguiente a terminarlo.
Otra Thendon|Tu video de hoy ya lo vi. El de mañana también lo voy a ver.
Un Thendon|Eres igual en directo que fuera. Eso no se encuentra en cualquier parte.
Otra Thendon|Gracias por parar el directo cada vez que te llama tu abuelita. Nos enseñaste algo con eso.
Un Thendon|¿Cómo va el gimnasio? Primero canta y luego nos cuentas.
Otra Thendon|Pasitos pequeños. Vamos contigo.
Un Thendon|En este canal siempre terminamos los juegos.
Otra Thendon|En este canal siempre terminamos los juegos.
Un Thendon|En este canal siempre terminamos los juegos.
(lluvia de 🍉)
```
```
Cecilia|(riendo y llorando a la vez) Me están usando mi propia frase.
Mateo|Es que es buena.
Cecilia|No es para…
{type:'pause',seconds:2}
Cecilia|… Gracias.
Cecilia|No vine a traer una canción terminada. Vine a que me encontraran.
[ACCIÓN] La revisora gira el farol de rojo a verde. Lo levanta despacio, como quien le da la salida a un tren. No dice nada.
Cecilia|Una niña me dijo hoy que todas las canciones tienen luego.
Mateo|Pues no lo pienses. Si suena rara, la dejamos rara.
```

#### 8 · El luego (se mueve aquí)
`{type:'compose'}`, como en 11.6: elegir hacia dónde va y las cuatro notas de la última frase. **Es la acción del jugador en el clímax.** Nadie la hace por ella.

#### 9 · La canción entera: IGUAL, con un añadido
En el montaje de recuerdos, entre la foto de Mary y las de la aurora, entra un recuerdo más: el móvil con la lluvia de sandías. Su pie: «Los Thendones · "Aquí estamos."».

#### 10 · La silla vacía
IGUAL hasta «Verde para seguir.». **Se quita** `choose('¿Dónde quieres que suene esta noche?'…)`: los finales pasan a ser el epílogo.

#### 11 · Nota de voz 13 (NUEVO · sustituye «La llamada que se debía» de 15.8)
```
[ACCIÓN] El móvil de Cecilia, en la mesa, muestra una grabación que nadie le pidió hacer: Mateo la dejó grabando mientras cantaba.
Móvil|Nota de voz 13 · 1:12. No se corta.
```
`[MECÁNICA]` `{type:'sendnote'}`. Pantalla de nota de voz, como en el prólogo, pero **entera**. Solo hay un botón: **«Enviar»**, con el destinatario ya puesto: «Abuelita ❤️». Es el final del trío Borrar → Contestar → Enviar.
```
Cecilia · Piensa|En el Perú son las seis de la tarde. Estará poniendo la mesa.
{type:'pause',seconds:4}   ← dos palomitas grises; luego, azules
Móvil|Nota de voz de Abuelita ❤️ · 0:09
Abuelita|(voz de llamada, con ruido de cocina detrás) … Ese es el luego, hijita. Feliz Navidad.
Cecilia|Feliz Navidad, abuelita.
```
`[IMAGEN]` Ni cara ni foto de la abuelita: solo el globo de la nota de voz con su forma de onda.

#### 12 · Plano final: IGUAL
La cámara sale del taller a la nieve.

#### 13 · Epílogo: «Un año después» (NUEVO · sustituye los tres finales)
Son seis postales (la de Mateo está en 17.3). Cada una tiene una imagen y una o dos líneas, y pasan solas cada 6 s; se pueden adelantar. Suena la caja de música con la canción que compuso el jugador.
1. **Inés.** Foto del nieto, que ya camina, con el gorro torcido que ya le queda chico. «Le estoy tejiendo otro. Con dos puntos mal, para que haga juego. — Inés»
2. **Vale.** Un dibujo: una señora con gafas que canta, un trompo y una niña con flor amarilla. «Ya me sé la canción entera. Ahora inventa otra. ¿Y luego? — Vale (7 años y medio)»
3. **Mary.** Una revista pequeña de Ginebra, abierta por su cuento. Primera línea: «Nadie en este tren sabe que tengo miedo.» Dedicatoria: «To C., who held the paper. · Para C., que sujetó el papel.»
4. **La estación de Sainte-Lyre.** En la sala de espera, la caja de música junto a un farol verde y una nota: «Para quien viaje con una duda. 🍉». Una chica que perdió el último tren le está dando cuerda.
5. **Cecilia.** Su directo de Nochebuena, un año después. En la pared, detrás de ella, cuelga una gorra de revisora que le queda grande. En el chat: una sandía, cien más, y un usuario nuevo que escribe en mayúsculas: «HIJA SE ESCUCHA BIEN». Título del directo: «Al final sí hubo directo».

#### 14 · Créditos: el agradecimiento de los Thendones (NUEVO · fuera de la ficción)
`[IMAGEN]` Fondo negro con nieve muy lenta. El texto aparece línea a línea, sin botones, hasta el final.
`[MÚSICA]` Versión instrumental de su canción completa, con su final.

```
Esta parte ya no es ficción.
Mateo, Vale, Inés, Mary y la revisora son inventados.
Lo que sienten por ti, no.
```
*(Solo si se usan mensajes reales, 16.6:)*
```
Los mensajes que llegaron al móvil del taller los escribieron Thendones de verdad.
```
Después, la **carta de la comunidad** (sustituye a la carta de 15.9; firma toda la comunidad, no una persona):

> **Thendo:**
>
> Este juego lo hicimos para decirte algo que en el chat no cabe: gracias.
>
> Gracias por encender la cámara cada día, aunque a veces fuéramos pocos. Para nosotros nunca fue poco.
>
> Gracias por saludarnos por nuestro nombre, por acordarte de lo que te contamos y por quedarte horas conversando de lo que fuera.
>
> Gracias por ser la misma dentro y fuera del directo. Por no doblarte. Por encontrarle una salida a todo.
>
> Te hemos visto frustrarte, llorar con un juego y volver al día siguiente para terminarlo. Te hemos visto parar un directo para contestarle a tu abuelita. También aprendimos de eso.
>
> Si algún día sientes que lo que haces no alcanza, que sepas esto: nos ha acompañado en días que ni te imaginas. Eso es muchísimo.
>
> Sigue a tu paso. Pasitos pequeños: el gimnasio, la cocina, los juegos difíciles, la montaña que quieras subir. Ojalá llegues tan lejos como mereces. Ahí vamos a estar, mandando sandías.
>
> Feliz Navidad.
>
> **Los Thendones** 🍉

Después de la carta, el **tablón** de 15.9 con los mensajes, reales o del borrador, que se revelan uno a uno.

#### 15 · Pantalla final (texto ya aplicado en el juego)
```
Feliz Navidad, Thendo.
Gracias por cada directo, por cada video y por cada vez que no te rendiste.
En este canal siempre terminamos los juegos: este lo terminaste tú.
— Los Thendones 🍉
```
Debajo, solo tres botones:
- «♫ Mi canción»
- «🍉 Para un día difícil» (15.9)
- «Portada»

Las descargas (canción, pista para cantar y fotos de la aurora) pasan a un menú «Guardar recuerdos ↓». **Se quita «Otro destino»**: ya no hay finales que elegir.

### 16.6 Recomendación: usar mensajes reales
Es lo que más puede conmover a Thendo: descubrir en los créditos que las frases del taller las escribió su comunidad de verdad.
- **Cómo pedirlos:**
  - en privado y sin que ella se entere;
  - una o dos frases por persona, empezando por «Gracias por…»;
  - cada persona elige si firma con su alias o queda como «Un Thendon» u «Otra Thendon»;
  - fecha límite antes de entregar el regalo.
- **Cuidado con los datos:**
  - nada de nombres reales ni datos personales de nadie;
  - no publicar los mensajes fuera del juego sin el permiso de quien los escribió;
  - si alguien manda algo que no encaja con el tono (por ejemplo, romántico), no se usa.
- **Dónde va cada mensaje:**
  - hasta 15 caben en la escena del taller, donde importa el ritmo;
  - el resto va al tablón de los créditos.
- **Si no hay mensajes reales,** el juego funciona igual con el borrador de 16.5, y la línea «Los mensajes… los escribieron Thendones de verdad» no se muestra.

### 16.7 Para GPT: cambios en el código
| Qué | Detalle |
|---|---|
| `{type:'block'}` | La estrofa se corta dos veces, con un único botón «Otra vez». La segunda vez se corta antes. |
| `{type:'flood'}` | Móvil en primer plano que se llena de mensajes que van acelerando; al final, una lluvia de 🍉 sobre la mesa. Los datos salen de `src/thendones.js`. |
| `{type:'sendnote'}` | Nota de voz entera, un único botón «Enviar» a «Abuelita ❤️», palomitas que pasan a azules y la nota de voz de respuesta. |
| `{type:'postcards'}` | Epílogo de cinco postales; sustituye a `endings` y a la elección `ending`. |
| `{type:'thanks'}` | Créditos sin botones: «Esta parte ya no es ficción», la carta y el tablón. |
| `src/thendones.js` | `export const flood=[…]`, `export const tablon=[{texto,firma}]`, `export const carta='…'`, `export const real=false` (en `true` muestra la línea de mensajes reales). |
| Guardado | `s.ending` deja de usarse; si existe en partidas viejas, se ignora. |
| Pantalla final | Quitar «Otro destino». Agrupar las descargas en «Guardar recuerdos ↓». |
| Imágenes nuevas | El móvil sobre la mesa del taller con la lluvia de sandías; las 5 postales del epílogo, como ilustraciones o escenas; el globo de la nota de voz (UI). |
| Voz de la abuelita | Grabada por una actriz o sintetizada: nunca la real ni clonada (15.6). |

---

## 17. Revisión 3.5 · Mateo también era músico

### 17.1 La idea
De niños, Cecilia cantaba y Mateo hacía de «orquesta». No sabía cantar: desafinaba hasta silbando. Lo que hacía era **bailar el zumbayllu que le hizo su abuelo** mientras ella cantaba, y el zumbido sonaba por debajo de su voz. También tenía una flauta dulce del colegio que sonaba como una tetera.

**Lo nuevo:** la canción «Gira, gira, zumbayllu» habla **del trompo de Mateo**. Se la escribió a él, y por eso la cantaba en aquel banco. Es amistad de infancia, **no** romance.

**Su herida, en espejo con la de Cecilia:** Mateo **dejó la música el mismo día que se cortó la canción**, en el taxi. En Suiza no conocía a nadie y guardó la flauta. Su papá, que arreglaba cajas de música, le dijo: «Si no te sale cantar, haz que las cosas canten». Por eso hace cajas. Cecilia se paró en una nota; Mateo, en un taxi. Llevaban quince años parados en el mismo sitio, cada uno en un país.

**Qué aporta:**
- Mateo deja de ser solo el que espera y tiene su propio pequeño arco.
- En el clímax la canción se termina **entre los dos, como de niños**. Cecilia elige el luego y Mateo pone el zumbido.
- El zumbayllu une a cuatro personajes: el abuelo de Mateo, Vale, Cecilia y Arguedas (*Los ríos profundos*: el trompo que lleva mensajes lejos).

**Regla:** Mateo no habla de música con palabras técnicas. Su humor es de autocrítica: «desafino hasta silbando», «es mi instrumento, no me juzgues».

### 17.2 Dónde se planta y dónde se cobra
| Escena | Qué se añade | Se cobra en… |
|---|---|---|
| Cap. 1 · Carta (`sobre`) | La posdata: «Sigo desafinando hasta cuando silbo» | La flauta del taller |
| Cap. 2 · Foto vieja (`postal`) | Mateo era «la orquesta»: el zumbayllu sonaba debajo de su voz | El clímax |
| Cap. 2 · Niña del trompo (`nina`) | «Un amigo tenía uno igual» | Mateo saca su zumbayllu |
| Cap. 5 · Taller (`caja`) | La flauta-tetera, «haz que las cosas canten», «¿y tú dónde te paraste?» → «En el taxi» | El clímax y el epílogo |
| Clímax | Mateo hace bailar el zumbayllu del abuelo mientras Cecilia canta | — |
| Después de la canción | «Hace quince años que no tocaba nada.» / «Tocaste un trompo.» | — |
| Epílogo | Postal de Mateo: le enseña flauta a un niño del pueblo | — |

### 17.3 Guion

#### Cap. 1 · Carta de Mateo (`sobre`): se añade una posdata
Va **después de la firma**, para no estropear la clave del candado (CANTA sale de las primeras letras de las líneas del cuerpo).
```
(al final de la carta)
PD: Sí, sigo desafinando hasta cuando silbo. No me pidas los coros.
```
Y después de «Lo escribió porque me conoce», se añade:
```
Cecilia|«Sigo desafinando hasta cuando silbo.» Quince años en Suiza y no aprendió ni a cantar a la tirolesa.
Cecilia · Piensa|De chico decía que él era la orquesta. Una orquesta de un trompo y una flauta que sonaba a tetera.
```

#### Cap. 2 · Foto vieja (`postal`): se amplía después de «Sí me acuerdo.»
```
Cecilia · Piensa|Yo cantaba y él hacía bailar el zumbayllu en el banco. Zumbaba por debajo de mi voz, siempre en la misma nota, como si me sostuviera.
Cecilia · Piensa|Él no sabía cantar. Pero sin ese zumbido, la canción sonaba sola.
```
(Sigue igual: la revisora pasa y dice «Qué sol hacía ese verano».)

#### Cap. 2 · Niña del trompo (`nina`): una línea
Después de «¿Eso es un zumbayllu?»:
```
Cecilia|Un amigo mío tenía uno igual. Se lo hizo su abuelo. Lo hacía bailar mientras yo cantaba.
Vale|¿Y bailaba bien?
Cecilia|El trompo, sí. Mi amigo, no.
```

#### Cap. 5 · El taller (`caja`): se amplía el recorrido
Va entre «Cecilia cuenta: treinta.» y «¿Y estos?»:
```
Taller|En un cajón entreabierto, una flauta dulce de colegio. En un trozo de cinta adhesiva, con letra de niño: «MATEO · 4.º B».
Cecilia|¡La tetera!
Mateo|Tetera afinada. Hay diferencia.
Taller|Al lado, envuelto en un pañuelo, un zumbayllu viejo con la pintura gastada.
Cecilia|¿Es el de tu abuelo?
Mateo|El mismo. No lo hago bailar desde el banco.
```
Después de «Ninguna sonaba a ti.» y antes de la pausa:
```
Mateo|De chico quería ser músico. ¿Te acuerdas? Yo iba a tocar y tú ibas a cantar.
Mateo|Luego llegué aquí. No entendía a nadie. Guardé la flauta en el cajón y no la volví a sacar.
Mateo|Mi papá arreglaba cajas de música. Un día me sentó en esta mesa y me dijo: «Si no te sale cantar, haz que las cosas canten».
Mateo|Así que me quedé con eso.
Cecilia|¿Y dónde te paraste tú?
{type:'pause',seconds:2}
Mateo|En el taxi.
Mateo|(con una media sonrisa) Bueno. Tú en una nota y yo en un taxi. Cada uno se para donde puede.
```
(Sigue `{type:'pause',seconds:3}` y el pensamiento de Cecilia, que ahora cambia y encaja mejor:)
```
Cecilia · Piensa|Doce notas de voz borradas. Treinta cilindros. Una flauta en un cajón. Llevábamos quince años parados en el mismo sitio, cada uno en un país.
```
Más tarde, cuando Cecilia ya tiene la guitarra:
```
Mateo|¿Sabes que nunca me dijiste que la canción era de mi trompo?
Cecilia|Se llama «Gira, gira, zumbayllu». Era bastante obvio.
Mateo|Tenía once años. Pensé que tenías buen gusto para los trompos.
```

#### Clímax: el zumbayllu del abuelo (entre la escena 7 y la 8 de §16.5)
Justo después de «Pues no lo pienses. Si suena rara, la dejamos rara.» y antes de `{type:'compose'}`:
```
[ACCIÓN] Mateo desenvuelve el zumbayllu del abuelo. Le enrolla la cuerda despacio, como si se acordara con las manos.
Mateo|¿Como antes?
Cecilia|Como antes.
[ACCIÓN] Mateo lanza el trompo sobre la mesa de trabajo. Baila. Zumba.
```
`[MÚSICA]` El zumbido del trompo suena durante el `compose` y toda la canción: una nota grave y continua, con un temblor lento. Es la compañía que la canción no tenía en el andén de Zúrich.

#### La canción entera: un detalle de puesta en escena
A mitad de la segunda estrofa, el trompo se cansa y se cae de lado. **Mateo lo vuelve a lanzar sin decir nada**, y Cecilia no deja de cantar. Si se ve, mejor: no se para, se vuelve a lanzar. Nadie lo comenta.

#### Después de la canción (tras la silla vacía y «Verde para seguir.»)
```
Mateo|(mira el trompo, ya quieto en la mesa) Hace quince años que no tocaba nada.
Cecilia|Tocaste un trompo.
Mateo|Es mi instrumento. No me juzgues.
```
(«No me juzgues» repite su primer mensaje del prólogo: «Llegué tres horas antes. No me juzgues.»)

#### Epílogo: una postal más (pasan a ser **seis**; va entre la de Mary y la de la estación)
**Mateo.** El escaparate del taller con un cartel nuevo pintado a mano: «Se arreglan cosas que cantan». Dentro, un niño del pueblo con una flauta dulce que lleva su nombre en cinta adhesiva. Al dorso: «Le estoy enseñando flauta. Ya suena mejor que yo. No era difícil. — Mateo 🍉»

### 17.4 Para GPT
| Qué | Detalle |
|---|---|
| Carta (`letter` en `story.js`) | Añadir la línea de la PD **después** de `Mateo · Sainte-Lyre`. La clave CANTA no cambia. |
| Sonido «zumbayllu del abuelo» | Puede usar el mismo zumbido que el de Vale (`hum`), pero más grave y con un temblor lento. Suena durante `compose` y la canción. A mitad, se corta medio segundo (el trompo cae) y vuelve. |
| Para quien componga | El zumbido va en **Re**, la nota «de casa» de la canción. Así suena bien debajo de toda la estrofa y del luego, elija lo que elija el jugador. Ningún personaje dice «Re» ni nada técnico. |
| Objetos nuevos en el taller | Flauta dulce con cinta adhesiva «MATEO · 4.º B»; zumbayllu viejo envuelto en un pañuelo, con la pintura gastada. |
| Postal nueva | Escaparate con el cartel «Se arreglan cosas que cantan» y un niño con flauta dulce (ilustración, sin cara reconocible). |
| Cuaderno (`caja`) | Añadir: «Mateo también dejó la música el día del taxi. Esta noche hizo bailar el trompo de su abuelo mientras yo cantaba. Como antes.» |

---

## 18. Revisión 3.6 · Mary, que se entienda; el señor de la corona, que tenga sitio

### 18.1 Qué fallaba
- **Mary** cuenta páginas («Página dos», «Página tres. Está mal», «Exacto») siguiendo una regla que **nunca se explica**. El jugador no sabe que para ella escribir una página, aunque sea mala, es una victoria, ni por qué Cecilia «ayuda» solo con sujetar el papel. Además, cada frase en inglés y en español separados por «·» se hace pesada de leer.
- **El señor de la corona** sale en seis sitios (ventanillas del prólogo, misterio del panetón, cuentos, camino al mirador, balcón…), pero nadie lo presenta. Cuando hace algo, nadie sabe quién es.

### 18.2 Mary: la regla, dicha una vez y bien
**Su regla:** «**Una página al día. Mala vale. En blanco, no.**» Se la dio su profesora del taller de escritura.
- Es un consejo real de oficio. A la novelista Nora Roberts se le atribuye «puedo arreglar una página mala, no una en blanco». Anne Lamott, en *Pájaro a pájaro* (1994), defiende escribir primeros borradores malos y avanzar poco a poco: «pájaro a pájaro».
- **Es el espejo de Thendo:** un video cada día, aunque lo vean pocos. Y el de Cecilia, que tiene **doce notas de voz borradas: doce páginas en blanco**.

**Su truco**, que también se dice una vez: si alguien la mira mientras escribe, no se atreve a arrancar la hoja. Por eso Cecilia la ayuda «solo sujetando el papel».

**Formato del texto (para GPT):** en todas las líneas de Mary, **el español grande** y el inglés debajo, pequeño y en cursiva. Se quita el «·».

#### Cap. 3 · La escritora (`mary`): CAMBIA
```
Asiento del fondo|Una chica escribe en un cuaderno, tacha y arranca la hoja. Tiene la mesa llena de bolitas de papel.
Mary|Perdona. Con el apagón perdí la página. Y perdona por esconder a la niña debajo de mi abrigo. Miento fatal.  [Sorry. I lost my page in the blackout. And sorry for hiding the kid under my coat. I'm a terrible liar.]
Cecilia|Fue un túnel largo. ¿Qué escribes?
Mary|Un cuento. El lunes lo tengo que leer en un taller de escritura en Ginebra. No tiene final.  [A story. I read it on Monday at a writing workshop in Geneva. It has no ending.]
Cecilia|(mira las bolitas de papel) ¿Y todo esto?
Mary|Mi profesora tiene una regla: una página al día. Mala vale. En blanco, no.  [My teacher's rule: one page a day. Bad is allowed. Blank isn't.]
Mary|Llevo toda la noche escribiendo páginas malas y arrancándolas. Así que voy por la página cero.  [I've been writing bad pages all night and tearing them out. So I'm on page zero.]
Asiento del fondo|Cecilia desarruga una.
{type:'papers'}  ← IGUAL
(IGUAL: «¿Esa? Es la peor.» / «Es la única que suena a ti.» / «Me llamo Mary. Sí, como Shelley…» / choose maryReply y sus respuestas)
Mary|¿Te quedas mientras escribo una página? Si alguien me mira, no me atrevo a arrancarla.  [Stay while I write one page? If someone's watching, I can't tear it out.]
```

#### Cap. 3 · Página de Mary (`pagina`): CAMBIA
```
Mesa|El tren se mueve. Cecilia sujeta la hoja con la correa roja de su cámara. Mary escribe hasta el borde y no arranca nada.
Mary|Página uno. Entera. Y sigue aquí.  [Page one. Whole. And it's still here.]
Cecilia|¿Está bien?
Mary|Está mala. Mala vale.  [It's bad. Bad is allowed.]
Mary|Ahora tengo un problema nuevo: la página dos.  [Now I have a new problem: page two.]
Cecilia|Como en los juegos. Pasas un nivel y te dan otro.
Mary|¿Le sacas una foto? Para que mañana no pueda decir que no escribí nada.  [Take a picture? So tomorrow I can't say I wrote nothing.]
snap(…)  ← IGUAL
Mary|Quédatela. Tú ayudaste.  [Keep it. You helped.]
Cecilia|Solo sujeté el papel.
Mary|Exacto. Eso era lo que me faltaba: alguien que se quedara.  [Exactly. That's what I was missing: someone who stayed.]
```
Cuaderno: «Mary escribe una página al día: mala vale, en blanco no. Esta noche no arrancó la suya porque yo le sujetaba el papel. Dice que eso es ayudar.»

#### Camino al mirador (plano 2): CAMBIA una línea
```
Mary|Página dos, caminando por la nieve. Muy romántico. Muy tonto.  [Page two, walking in the snow. Very romantic. Very stupid.]
```

#### Cuentos del salón (`tales`): CAMBIA el cuento de Mary
```
Mary|Había una vez una chica que arrancaba todas sus páginas. Una noche, en un tren, alguien le sujetó el papel. Fin. Bueno: página uno.  [Once there was a girl who tore out every page. One night, on a train, someone held the paper. The end. Well: page one.]
```

#### Cap. 4 · El mirador: el momento de Mary (CAMBIA el final de la escena, unos 60 s)
Sustituye a «Page three. It's bad.» / «But it exists.» / «Exactly.».
`[PUESTA EN ESCENA]` Después de la foto de grupo. El grupo se dispersa. Mary, apoyada en la barandilla con la linterna del móvil, abre el cuaderno por la página tres y, en vez de arrancarla, se lo tiende a Cecilia.
`[MÚSICA]` `puente` baja casi a nada.
```
Mary|Página tres. Te la quiero leer. Si la leo en voz alta, ya no la puedo arrancar.  [Page three. I want to read it to you. If I read it out loud, I can't tear it out.]
[ACCIÓN] Cecilia sujeta el cuaderno abierto con la correa de la cámara, como en el tren. Mary lee. Su voz no se oye: solo se ve el texto, línea a línea, encima de la aurora.
Página tres|«Esta noche, en un tren, una chica que no conozco sujetó mi papel con la correa de su cámara.»
Página tres|«No me dijo nada bonito. Se quedó y ya está.»
Página tres|«En la página uno escribí: "Nadie en este tren sabe que tengo miedo".»
Página tres|«Mentira. Ella lo sabía. Y se quedó igual.»
{type:'pause',seconds:2}
Mary|Está mala.  [It's bad.]
Cecilia|(con los ojos brillantes, riéndose) Malísima.
Mary|Mala vale.  [Bad is allowed.]
Cecilia|En blanco, no.
Mary|Te toca. ¿Cuántas notas de voz has borrado?  [Your turn. How many voice notes have you deleted?]
Cecilia|… ¿Cómo sabes eso?
Mary|Cuando me sujetabas el papel, se te encendió el móvil: «Notas de voz borradas: 12». Perdona. Soy escritora: leo todo lo que tengo delante.  [When you held my paper, your phone lit up: «Deleted voice notes: 12». Sorry. I'm a writer: I read everything in front of me.]
Cecilia|Doce.
Mary|Doce páginas en blanco.  [Twelve blank pages.]
Cecilia|No es lo mismo.
Mary|Es exactamente lo mismo.  [It's exactly the same.]
Mary|La próxima no la borres. Aunque salga mala.  [Don't delete the next one. Even if it's bad.]
```
`[FOTO]` Opcional: «¿Le sacas una foto?». Es la página tres sujeta con la correa roja y la aurora detrás, y entra en el montaje del final.
Cuaderno: «Mary me leyó su página tres. Sabía que yo tenía miedo y me lo escribió. Me preguntó cuántas notas de voz había borrado: doce. "Doce páginas en blanco." La próxima no la borro.»

**Por qué funciona:**
- La frase que Mary creía «la peor» («Nadie en este tren sabe que tengo miedo») se convierte en el centro de su cuento, ahora con la verdad al lado.
- El chiste de las páginas ya se entiende, y desemboca en Cecilia.
- Deja preparado el final: la nota de voz 13 es la primera que Cecilia no borra.

#### Pagos de Mary en el capítulo 5
- **«La nota de siempre» (§16.5, escena 6):** tras el primer corte, antes de «Otra vez»:
  ```
  Cecilia · Piensa|Mala vale. En blanco, no.
  ```
- **Nota de voz 13 (§16.5, escena 11):** antes del botón «Enviar»:
  ```
  Cecilia · Piensa|La número 13. La primera que no borro. Mary estaría orgullosísima. E insoportable.
  ```
- **Montaje (`seen`):** la cita de Mary pasa a ser «Mala vale. En blanco, no.».
- **Postal del epílogo:** la revista abierta muestra la **primera** línea («Nadie en este tren sabe que tengo miedo.») y la **última** («Mentira. Ella lo sabía. Y se quedó igual.»). Dedicatoria: «Para C., que sujetó el papel.».
- **Tabla de enseñanzas (§2, fila 5):** la frase pasa a ser «Mala vale. En blanco, no.».

### 18.3 El señor de la corona: Herr Baumann
**Quién es:** un señor mayor de Sainte-Lyre, uno de sus cuarenta y un habitantes. Vuelve a casa en Nochebuena después de visitar a su hermana en Zúrich. La corona de papel dorado se la hizo **su nieta** por la mañana, antes de que se fuera: «Rey de la Nochebuena. No te la quites hasta volver». Por eso no se le mueve «ni un milímetro» en todo el viaje.
**Su manía:** duerme todo el viaje, pase lo que pase. Solo se despierta para lo que importa.
**Lo que aporta:**
- Un chiste que se repite y crece: el apagón, el panetón, los gritos en sueños.
- Una sorpresa: en el mirador está despierto.
- Una enseñanza que a Thendo le sienta bien, porque lo piensa todo y no para nunca: **«Duermo en todo lo que no importa. Para lo que importa, me despierto.»** Es decir: descansar también es avanzar, y hay que guardar las fuerzas para lo que vale la pena.
- Un espejo silencioso: él cumple la promesa a su nieta, y Cecilia cumplirá la suya a su abuela.

**Peso:** secundario y cómico, unos 2 minutos en total repartidos en 7 apariciones. Habla poco y en alemán, con subtítulos. Su cara puede verse: es un personaje inventado.

| # | Dónde | Qué pasa | Tipo |
|---|---|---|---|
| 1 | Prólogo · ventanillas | Se le ve dormido con la corona (ya existe) | Imagen |
| 2 | Cap. 1 · Revisora (`revisora`) | **Presentación** (ver abajo) | Obligatoria, 3 líneas |
| 3 | Cap. 2 · Misterio del panetón | Pista 3: «lleva dormido desde Zúrich» (ya existe; ahora se entiende) | Opcional |
| 4 | Cap. 3 · Escondite de Vale | **Pista falsa**: se oye respirar a alguien detrás de un asiento… y es él, roncando | Humor |
| 5 | Cap. 3 · Balcón | Grita en sueños (ya existe) + **traducción** | Humor |
| 6 | Cap. 4 · Camino al mirador | **Despierto**. Le da la manta a Cecilia y dice su frase | El momento suyo |
| 7 | Cap. 5 · La calle | Su nieta le revisa la corona | Cierre |
| + | Epílogo | Postal de la estación: dormido en la sala de espera, con una corona nueva | Guiño |

#### 2 · Presentación (cap. 1, al final de `revisora`)
```
Coche 01|Al pasar, la revisora le sube la manta a un señor mayor que duerme con una corona de papel dorado. Él ni se mueve.
Revisora|Herr Baumann. Va hasta el final de la línea, a Sainte-Lyre. Se durmió antes de que saliera el tren.
Cecilia|¿Y la corona?
Revisora|Se la hizo su nieta. Me lo contó al subir, antes de dormirse: le prometió no quitársela hasta llegar a casa.
Señor de la corona|(dormido, en alemán) … Ni un milímetro.  [… Keinen Millimeter.]
Cecilia|(bajito) Está dormido y aun así cumple.
```

#### 4 · Pista falsa en el escondite (cap. 3, ronda 2)
Antes de encontrar a Vale debajo de la mesa, se oye detrás de un asiento una respiración lenta, como de alguien escondido. Si el jugador va hacia allí:
```
Coche|Detrás del asiento no está Vale. Está Herr Baumann, roncando con la corona en su sitio.
Vale|(desde algún lado) ¡Frío! ¡Ese es el rey!
```
Solo pasa una vez y no cuenta como fallo.

#### 5 · Balcón (§15.6, luz E): se añade la traducción
Después de «A mí tampoco. Por eso trabajo de noche.»:
```
Revisora|Es la tercera vez que lo grita esta noche: «¡Ya voy, cinco minutos más!».
Cecilia|(sonríe, sin querer) Hasta dormido dice «ya voy».
```

#### 6 · Camino al mirador: su momento (plano 3, CAMBIA)
```
[ACCIÓN] El señor de la corona va en la fila, despierto, con la corona torcida por el gorro de lana. Le pone a Cecilia una manta de tren sobre los hombros.
Vale|¡El rey está despierto!
Señor de la corona|Para la aurora, sí.  [Für das Polarlicht, ja.]
Cecilia|¿No dormía?
Señor de la corona|Duermo en todo lo que no importa. Para lo que importa, me despierto.  [Ich schlafe bei allem, was nicht wichtig ist. Für das Wichtige wache ich auf.]
Señor de la corona|Para el frío.  [Gegen die Kälte.]
Estudiante|¿Galleta? Están rotas, pero saben igual.
Cecilia · Piensa|Yo estoy despierta para todo. Hasta para lo que no importa.
Cecilia · Piensa|En Zúrich los miraba desde el andén, por la ventanilla. Ahora camino con ellos.
```
De vuelta al tren (`tren`), una línea:
```
Coche|Herr Baumann ya está dormido otra vez antes de que el tren arranque. La corona, en su sitio.
```

#### 7 · La calle de Sainte-Lyre (cinemática de §12, «Camino al taller»): se añade al fondo
Sin cortar el diálogo con Mateo: al otro lado de la calle, una niña de unos seis años en pijama y botas de nieve corre hacia Herr Baumann y le mira la corona muy seria.
```
Nieta|(en alemán, subtitulado) ¿Te la quitaste?
Señor de la corona|Ni un milímetro.  [Keinen Millimeter.]
[ACCIÓN] La niña le da la mano. Se van calle arriba. Cecilia los mira un segundo.
Cecilia · Piensa|Ni un milímetro. Yo también tengo una promesa pendiente: cantarle a mi abuelita la canción entera.
```
(Prepara la nota de voz a la abuelita sin decirlo más.)

#### Epílogo · postal de la estación: un añadido
En la sala de espera, junto a la caja de música y el farol verde, Herr Baumann duerme en un banco con una corona nueva, un poco más torcida: «hecha por la nieta, un año mayor».

### 18.4 Para GPT
| Qué | Detalle |
|---|---|
| Formato de Mary | Línea principal en español; inglés debajo, pequeño y en cursiva. Quitar el «·». Ídem para Herr Baumann (alemán debajo). |
| `mary`, `pagina`, `tales`, `mirador` | Textos de 18.2. `mirador`: nueva lectura de la página tres, línea a línea, sobre la aurora, y foto opcional. |
| `seen` | Cita de Mary: «Mala vale. En blanco, no.» |
| `revisora` (cap. 1) | 6 líneas de presentación de Herr Baumann. |
| Escondite, ronda 2 | Pista falsa: respiración/ronquido detrás de un asiento → Herr Baumann. No cuenta como fallo. |
| Balcón | 2 líneas de traducción del grito (18.3, n.º 5). |
| `walkFilm` | Cambia las líneas del plano 3 (18.3, n.º 6). |
| Calle de Sainte-Lyre | La nieta y Herr Baumann al fondo, 3 líneas. |
| Modelo | Señor mayor con abrigo, manta de tren y **corona de papel dorado**, que no se cae nunca, ni con gorro. Nieta: niña de 6 años, pijama y botas de nieve. |
| Guardado | No hace falta nada nuevo. |

---

## 19. Revisión 3.7 · El camino hasta el banco

### 19.1 Qué falla ahora
1. **Del tren al banco no pasa nada.** En el capítulo 4 la revisora se duerme en el 12. Luego el tren llega, Mateo abraza a Cecilia y, de pronto, la revisora está en un banco y hay un acertijo para adivinar quién es. Al jugador no le da tiempo a sospechar, ni a temer, ni a desear que llegue ese momento.
2. **El reconocimiento es un examen.** Aristóteles (*Poética*, cap. 16) ordena los reconocimientos de peor a mejor:
   - el más pobre es el que se hace **por señales** (la cicatriz de Odiseo);
   - son mejores el que nace **del recuerdo** (Odiseo llora al oír al músico cantar su historia) y el que sale **del razonamiento**;
   - el mejor es el que **nace de los propios hechos**.

   Ahora mismo el juego usa solo señales (el tatuaje, el billete, las gafas) y las convierte en un test de tres opciones.
3. **No se explica por qué pasa.** «Hay trenes que pasan dos veces» suena bonito, pero no tiene reglas. El jugador no sabe por qué la revisora calla todo el viaje, ni por qué habla justo en ese banco, ni qué estaba en juego.
4. **Es sorpresa, no suspense.** Hitchcock se lo explicó a Truffaut con su famoso ejemplo. Si una bomba explota bajo la mesa sin aviso, el público se sobresalta quince segundos. Si el público sabe que la bomba está ahí, sufre quince minutos. Aquí el jugador debería **llegar al banco sabiéndolo, o casi**, y desear que Cecilia se siente.

### 19.2 La solución en una frase
Se añade un tramo nuevo, **«El último tramo»**, en el tren casi vacío entre el mirador y Sainte-Lyre. En él:
- **se cuenta la leyenda** del revisor de Nochebuena, que da las reglas;
- **el jugador ata cabos**: razonamiento;
- **la revisora tararea la canción y se para en la misma nota**: recuerdo.

Después, en Sainte-Lyre, el reconocimiento **nace de los hechos**. La revisora se sienta en el banco donde Mateo la esperó a ella en vano, y solo puede hablar porque el tren ya llegó.

### 19.3 La leyenda: las reglas del mundo
Nadie las recita de golpe. Se cuentan entre Herr Baumann (19.5 b) y la revisora (19.6 d), pero el guion tiene que respetarlas siempre.
1. **En Sainte-Lyre lo cuentan así:** el último tren de Nochebuena lo lleva cada año un revisor al que nadie ha visto antes. Es alguien que una vez **se bajó antes de tiempo** de un viaje que importaba.
2. **Le dejan volver una sola noche**, con un farol, para que otra persona **no se baje** en el mismo sitio. Su lema: «**Que nadie se quede en el andén.**» (La revisora ya lo dice en el capítulo 1.)
3. **No puede decir quién es.** En el tren solo puede dar la mano para subir, avisar de las curvas y quedarse cerca. **Se habla al llegar.**
4. **Si el otro llega, él también llega**, aunque sea tarde. Pasa la Nochebuena y se va con el primer tren de la mañana. Por eso, más tarde, queda la silla vacía.
5. **Si el otro se baja**, algún día será él quien lleve el farol.

### 19.4 Siembra: lo que se planta antes
| Dónde | Qué | ¿Obligatoria? |
|---|---|---|
| Cap. 1 · Revisora | «Es mi trabajo. Que nadie se quede en el andén.» (ya existe) | Sí |
| Cap. 1 · Inés (`viajera`) | El uniforme es antiguo (ver abajo) | Sí |
| Cap. 1 · Herr Baumann (§18.3) | «Va hasta el final. Todos los años.» Él será quien cuente la leyenda | Sí |
| Cap. 2 · Dibujo de Vale | «Es igual que tú, pero viejita» (ya existe) | Sí |
| Cap. 3 · Revisora (`rojo`) | Las gafas redondas en el reflejo (ya existe) | Sí |
| Cap. 4 · Volver al tren | Se le escapa «Ceci», el billete del asiento 11 (ya existe) | Sí |
| **Nuevo cap. «El último tramo»** | La leyenda, atar cabos y el tarareo | Sí |

**Cap. 1 · Inés (`viajera`): se añade, cuando pasa la revisora:**
```
Inés|(mirándola alejarse) Qué uniforme tan bonito. Así vestían los revisores cuando yo era joven. Ya no los hacen.
Cecilia|A lo mejor es de una línea antigua.
Inés|A lo mejor. O a lo mejor ella también es de una línea antigua, como yo.
```

### 19.5 Capítulo nuevo · «El último tramo» (23:30 · tren casi vacío · unos 6 minutos)
Va entre el capítulo 4 (`tren`) y el capítulo 5 (`llegada`). Son tres paradas en orden fijo, porque es la cuesta que sube hacia el clímax.
- **Ambiente:** el tren se va vaciando. Luces más bajas en cada escena. Fuera ya no hay aurora: solo nieve y pinos.
- **Música:** `anden` casi sin notas, cada vez más escasa. En la escena c), silencio total.

#### a) Despedidas (`despedidas`) · Les Sapins, penúltima parada
```
Megafonía|Les Sapins. Correspondencia para Ginebra.
Coche 01|El tren frena. Mary se pone el abrigo. La mamá de Vale baja la maleta.
Mary|El lunes leo la página tres en el taller. Si me tiembla la voz, pienso en tu correa.  [On Monday I read page three at the workshop. If my voice shakes, I'll think of your strap.]
Cecilia|Mala vale.
Mary|En blanco, no.  [Blank isn't.]
[ACCIÓN] Mary baja. Desde el andén levanta el cuaderno, como un brindis.
Vale|(tirando de la manga de Cecilia) ¿Me la cantas entera algún día?
Cecilia|Te la canto entera. Prometido.
Vale|(se acerca y baja la voz, muy seria) Te digo un secreto. En el túnel, la señora del farol me abrazaba y me cantaba tu canción bajito.
Cecilia|Ya. Me la tocó en el piano. Se la aprendió de ti, en el comedor.
Vale|No es eso. Me dijo que su abuelita le preguntaba siempre: «¿Y luego?». Como yo.
Cecilia · Piensa|«¿Y luego, hijita?». Eso me decía la mía.
Mamá de Vale|¡Vale, que se va el tren!
Vale|(ya en la puerta) ¡Y luego qué! ¡Nunca dice el luego!
[ACCIÓN] Las puertas se cierran. Vale pega la nariz al cristal desde el andén. El tren arranca.
```
`[MÚSICA]` Baja un escalón. Cuaderno: «Mary y Vale se bajaron en Les Sapins. Vale me dijo un secreto: la revisora se sabe mi canción. Y se para donde yo.»

#### b) Herr Baumann y la leyenda (`leyenda`)
```
Coche 01|Solo quedan tres personas en el tren: Cecilia; la revisora, dormida en el 12 con la gorra sobre la cara; y Herr Baumann, en el asiento de enfrente, con su corona.
[ACCIÓN] Herr Baumann abre un ojo. Luego el otro. Mira a Cecilia, mira a la revisora dormida y se incorpora.
Cecilia · Piensa|«Para lo que importa, me despierto.» Lo dijo en el mirador.
Señor de la corona|(en alemán, subtitulado) Usted quiere preguntarme algo.
Cecilia|¿Conoce a la revisora?
Señor de la corona|Cuarenta Nochebuenas en este tren. El revisor del último tren nunca es el mismo. Y a ninguno lo había visto antes.
Señor de la corona|En Sainte-Lyre decimos que lo lleva alguien que una vez se bajó antes de tiempo. Le dejan volver una noche, con un farol, para que otro no se baje.
Cecilia|¿Y luego?
Señor de la corona|Luego no puede decir quién es. Solo puede dar la mano para subir. Se habla al llegar.
Cecilia|Es un cuento de pueblo.
Señor de la corona|(se acomoda la corona) Claro. Los cuentos de pueblo también pasan.
[ACCIÓN] Se vuelve a dormir. En dos segundos ronca.
Cecilia · Piensa|«Que nadie se quede en el andén.» Fue lo primero que me dijo.
```

#### c) Atar cabos (`cabos`) · minijuego en el cuaderno
**Idea:** Cecilia abre el cuaderno y el jugador hace de detective, como con el panetón (§15.5), pero ahora en serio. **Es el razonamiento de Aristóteles: el jugador descubre la verdad antes de que nadie la diga.**
`[MECÁNICA]` `{type:'threads'}`. Dos columnas de tarjetas sobre el corcho del cuaderno: **«Ella»** a la izquierda y **«Yo»** a la derecha. El jugador une cada tarjeta de «Ella» con su pareja de «Yo». Cada acierto tensa un hilo rojo y suena una nota de la canción. Los fallos no penalizan: la tarjeta tiembla y vuelve.

| Ella (lo que vi) | Yo |
|---|---|
| Una sandía de tres pepitas tatuada en la muñeca | Así marcaba mis cuadernos de niña |
| Un billete viejo: «Zúrich → Sainte-Lyre · 24.12 · Asiento 11» | Mi asiento es el 11 |
| Gafas redondas y finas en el reflejo | Las mías |
| «Qué sol hacía ese verano», al ver la foto | La foto del último verano en el barrio |
| Se le escapó «Ceci» | Así me llama Mateo |
| Se sabe mi canción y se para en el mismo sitio (Vale) | Yo también me paro ahí |
| *Opcional:* aparta las frutitas verdes del panetón | Yo también |
| *Opcional:* se le quebró la voz al saludar a mi abuelita | — (va sola: «¿Por qué?») |

- Solo salen las tarjetas opcionales si el jugador vio esas escenas (`s.panetonSolved`, `s.lights`).
- Al unir la última pareja, los hilos se juntan en el centro y forman la silueta de una mujer con gorra y farol.
```
puzzle('¿Quién es la revisora?',['La mamá de Mateo','Yo, dentro de muchos años','Inés, que volvió al tren'],1,'Mira los hilos. Todos van al mismo sitio.')
Cecilia|(cierra el cuaderno de golpe) No.
Cecilia|No puede ser.
Cecilia · Piensa|Lo pienso una vez. Dos. Tres. Y los hilos siguen yendo al mismo sitio.
Cecilia · Piensa|Me va a tocar preguntárselo a ella.
```
(«La cuarta no» viene del balcón: «La tercera ya era mucho».)
Cuaderno: «Até cabos. No lo voy a escribir porque es imposible. Pero los hilos van todos al mismo sitio.»

#### d) El reflejo (`reflejo`) · el tarareo
**Es el reconocimiento por recuerdo:** la canción, como el músico que hace llorar a Odiseo.
`[PUESTA EN ESCENA]` Coche en penumbra. Cecilia mira por la ventanilla. En el cristal negro se refleja el asiento 12, detrás de ella. Lo vemos **solo en el reflejo**, igual que en la escena del ensayo de saludo con Vale (cap. 3).
`[MÚSICA]` Silencio. Solo el traqueteo.
```
Coche 01|En el reflejo, la revisora se despierta. No sabe que la miran. Se quita la gorra y se alisa el pelo: blanco, con la misma raya al lado.
Coche 01|Mira por la ventanilla y, muy bajito, tararea.
{type:'motif',voice:'old'}  ← la estrofa de Cecilia en tarareo, con una voz mayor y cansada. Se corta en el mismo sitio de siempre.
{type:'pause',seconds:3}
[ACCIÓN] En el cristal, las miradas se cruzan. La revisora se da cuenta de que la han oído.
Cecilia|(sin girarse, al reflejo) ¿Su abuelita también le preguntaba «¿y luego?»?
{type:'pause',seconds:2}
Revisora|Todas las tardes. En el patio.
Cecilia|¿Y el final?
Revisora|Nunca me lo supe.
[ACCIÓN] La revisora se pone la gorra y se levanta. Coge el farol.
Cecilia|(se gira) Espere. Usted es…
Revisora|(sin mirarla, la voz rota) Aquí no puedo.
Revisora|En el andén.
[ACCIÓN] Se va hacia la cabina, por el pasillo. El farol, en ámbar, se aleja.
Megafonía|Próxima y última parada: Sainte-Lyre.
[ACCIÓN] Herr Baumann, sin abrir los ojos, murmura algo en alemán.
Señor de la corona|(dormido, hacia el pasillo por donde se fue la revisora) Este año le tocó a usted.  [Dieses Jahr sind Sie es.]
```
`[CORTE]` A negro. Entra la llegada.
Cuaderno: «La revisora tararea mi canción. Se para donde yo. Dijo: "Aquí no puedo. En el andén."»

**Por qué funciona:** el jugador llega a Sainte-Lyre con una pregunta concreta y una cita: «En el andén». Ya no es una sorpresa. Es algo que se espera y se teme a la vez.

### 19.6 Sainte-Lyre: cambios hasta el banco

#### a) Llegada (`llegada`): IGUAL, con un matiz
Las lágrimas de la revisora mirando a Mateo desde la ventanilla **ahora se entienden**: está viendo al hombre que la esperó a ella en vano. **No se añade texto.** El jugador ya lo sabe, y explicarlo lo estropearía.
Al bajar, Cecilia busca a la revisora con la mirada. Ya no está en la puerta.

#### b) Mateo (`amigo`): dos cambios
- Después de «Tres horas y cuarto.», Mateo señala el banco del andén:
  ```
  Mateo|En ese banco. Me sé de memoria cuántas tablas tiene.
  ```
- Al final, en lugar de «Bueno… creo que antes alguien te está guardando sitio en el banco»:
  ```
  Mateo|Oye. La señora del farol bajó antes que tú. Se sentó en mi banco, dejó una bufanda roja al lado y me pidió que te dijera que te guardaba sitio.
  Mateo|¿La conoces?
  Cecilia|(mirando el banco) Creo que sí.
  Mateo|Ve. Yo caliento el panetón. Bueno, lo desaplasto.
  ```

#### c) El andén (NUEVO · paseo interactivo, unos 40 s)
`[MECÁNICA]` `{type:'steps'}`. Cecilia camina sola por el andén hacia el banco, unos 30 m, con nieve mansa. **La cámara no corta.** El banco se acerca poco a poco. La revisora está sentada de espaldas, sin gorra, con el farol apagado a los pies.
`[MÚSICA]` Entra muy baja la primera frase de `llegada` (§13.1), solo con guitarra.
Tres pensamientos, uno cada pocos pasos:
```
Cecilia · Piensa|Si es lo que creo, ¿qué se le dice a una misma?
Cecilia · Piensa|Si no lo es, voy a quedar fatal.
Cecilia · Piensa|Pasitos pequeños.
```
`[IMAGEN]` Ya cerca, una placa de latón en el respaldo del banco: «Que personne ne reste sur le quai.» Debajo, más pequeño: «Que nadie se quede en el andén.»
`[MECÁNICA]` Un solo botón: **«Sentarse a su lado»**. Sigue la serie de botones únicos del juego: Borrar, Contestar, Sentarse, Enviar.

#### d) El banco (`banco`): CAMBIA el principio y **se quita el acertijo**
El acertijo ya se hizo en «Atar cabos». Aquí la revelación **la dice la propia escena**.
```
Banco|Cecilia se sienta. La bufanda roja queda entre las dos. La revisora tiene el billete viejo del asiento 11 en las dos manos.
{type:'pause',seconds:3}
Revisora|(sin mirarla, a las vías) Aquí me esperó. En este banco. Hasta el último tren.
Revisora|Yo no llegué.
{type:'reveal'}  ← la revisora se gira. Con la luz del andén se le ve por fin la cara entera: las gafas, la raya del pelo, la misma sonrisa torcida.
Cecilia|Eres yo.
Revisora|Más arrugada. Pero sí.
Cecilia|Herr Baumann me contó lo del tren de Nochebuena. Pensé que era un cuento de pueblo.
Revisora|Lo es. Los cuentos de pueblo también pasan.
Cecilia|¿Por qué no me dijiste nada en todo el viaje?
Revisora|En el tren no se puede. Solo se puede dar la mano para subir y quedarse cerca. Se habla al llegar.
Revisora|(mira las vías) Si es que se llega.
Cecilia|¿Y si me hubiera bajado en la cuarta?
{type:'pause',seconds:2}
Revisora|Entonces, dentro de muchos años, el farol lo habrías llevado tú.
Revisora|Yo hice este viaje cuando tenía tu edad. En la cuarta parada me bajé. Tomé el tren de vuelta y le escribí a Mateo que había habido un problema con los trenes.
Cecilia|Lo mismo que pensé yo en Zúrich, con un pie en el estribo.
Revisora|Por eso te di la mano.
Cecilia|¿Y él?
Revisora|Con un panetón, hasta el último tren. Me lo contó muchos años después, como si fuera una anécdota graciosa.
```
A partir de aquí sigue el banco **tal como está**, con los recortes de §16.5 (escena 3): desde «Tú también te bajaste en la cuarta…» hasta el final.
**Se quitan:** el `puzzle` del principio, «¿Cómo…?» / «No lo sé. Hay trenes que pasan dos veces. Este es el mío.» y «¿Me habrías creído?» / «No.». Las reglas de la leyenda los sustituyen.

### 19.7 Nueva curva de intensidad hasta el banco
| Escena | Qué siente el jugador | Intensidad |
|---|---|---|
| Volver al tren (cap. 4) | Calor, la revisora dormida en el 12 | ●●○○○ |
| a) Despedidas | Ternura y un secreto inquietante de Vale | ●●○○○ |
| b) La leyenda | Misterio: «¿y si…?» | ●●●○○ |
| c) Atar cabos | Lo descubre él mismo; Cecilia lo niega | ●●●●○ |
| d) El reflejo | Escalofrío: la canción en otra voz. «En el andén.» | ●●●●○ |
| Llegada y Mateo | Alivio, pero con la cita pendiente | ●●●○○ |
| c) El andén | Suspense: 30 m que pesan | ●●●●○ |
| d) El banco | Revelación y verdad | ●●●●● |

Añade unos 7 minutos. Las partidas pasan a durar 50–58 minutos, que sigue siendo razonable para un regalo.

### 19.8 Para GPT
| Qué | Detalle |
|---|---|
| Capítulo nuevo | `{title:'El último tramo',time:'23:30',room:'coach',…}` entre el capítulo 4 y Sainte-Lyre. Paradas en orden: `despedidas` → `leyenda` → `cabos` → `reflejo`. `despedidas` exige `tren`. |
| Luz del coche | Baja en cada parada. En `reflejo`, solo luces de pasillo y la nieve fuera. |
| Estación «Les Sapins» | Andén pequeño con pinos y nieve. Puede reutilizar el andén de la cuarta parada con otro cartel. |
| `{type:'threads'}` | Corcho del cuaderno: tarjetas «Ella» / «Yo», unir con hilo rojo, nota musical por acierto y silueta final. Las opcionales dependen de `s.panetonSolved` y `s.lights`. |
| `{type:'motif',voice:'old'}` | La estrofa en tarareo con una voz mayor: más grave, con un leve temblor y más aire. Se corta en el sitio de siempre. Nunca es una voz real ni clonada. |
| Reflejo en la ventanilla | La escena d) se ve **solo** en el reflejo del cristal, como la escena del ensayo de saludo. |
| `amigo` | 5 líneas nuevas (19.6 b). |
| Andén | `{type:'steps'}` de unos 30 m sin cortes, placa de latón en el banco y botón único «Sentarse a su lado». |
| `banco` | Nuevo principio (19.6 d). Quitar el `puzzle`. |
| `viajera` | 3 líneas de Inés sobre el uniforme. |
| Cuaderno y `seen` | Añadir las entradas de 19.5. En el montaje puede entrar la cita «En el andén.». |
| Guardado | `s.threads` (opcional: cuántas parejas acertó a la primera). No cambia nada más. |

---

## 20. Revisión 3.8 · La revisora: la que serías

Esta sección **sustituye** lo que no coincida en §19.3 (reglas de la leyenda), §19.5 b) (lo que cuenta Herr Baumann) y §19.6 d) (el banco). También cambia la fila «Mentora» de §1.

### 20.1 El problema
Hasta ahora, la revisora era «Cecilia de mayor, que se bajó en la cuarta parada y nunca llegó». Pero eso choca con lo que ve el jugador. Si esa Cecilia ya se bajó y Mateo la esperó en vano, ¿cómo es que esta noche Mateo está ahí, con su taller abierto, esperando a una Cecilia que sí llega? Las dos historias no pueden ser ciertas a la vez, y el jugador lo nota.

### 20.2 La idea nueva
**La revisora no viene del pasado de Cecilia. Viene de un futuro posible:** es la Cecilia que *sería* si esta noche se bajara antes de tiempo.
- **Mientras exista la posibilidad de que Cecilia se rinda, ella existe.**
- **Cada vez que Cecilia sigue, ella se borra un poco.** Lo sabe desde el principio y la ayuda igual: su trabajo es **dejar de hacer falta**.
- Lo que recuerda de Mateo esperando en vano es **una noche que no va a pasar nunca**. Por eso no hay contradicción: llora en la ventanilla porque en su memoria él esperó solo, y ahora lo ve esperando a alguien que sí llega.
- Al final desaparece y **le deja las gracias**. No se va como una tragedia: para ella es la mejor noticia de su vida.

**Obras de referencia:**
| Obra | Qué tomamos |
|---|---|
| Dickens, *Canción de Navidad* (1843), el Fantasma de las Navidades Futuras | Scrooge le pregunta si lo que ve son sombras de lo que *será* o solo de lo que *puede ser*. La respuesta del libro: si cambias el camino, cambia el final. La revisora es una sombra de lo que puede ser, pero amable. |
| Matt Haig, *La biblioteca de la medianoche* (2020) | La guía es la señora Elm, una persona querida de la infancia de Nora. Cuando Nora decide vivir, la biblioteca se derrumba y la señora Elm desaparece: se lee como una parte de la propia Nora. |
| Kenji Miyazawa, *Noche en el tren de la Vía Láctea* (h. 1927) | Un tren de noche, un revisor y un compañero de viaje que acompaña al protagonista y al final ya no está en su asiento. |
| Frank Capra, *¡Qué bello es vivir!* (1946) | Clarence, el guía que enseña a George cómo sería el mundo sin él, y que se va cuando George elige vivir. |
| El realismo mágico latinoamericano | Lo extraordinario se cuenta como si fuera normal. La revisora come panetón, pica billetes y todos la ven. Lo mágico solo se nota en detalles pequeños. |

### 20.3 Las reglas nuevas (sustituyen a §19.3)
1. **En Sainte-Lyre lo cuentan así:** en el último tren de Nochebuena viaja a veces alguien de más: **la persona en la que te convertirías si te bajas antes de tiempo**. No viene a asustarte. Viene a darte la mano.
2. **No puede decir quién es.** Si lo dijera, llegarías por miedo a ser ella, y por miedo no se llega: solo se deja de bajar. Tienes que querer llegar tú. Por eso **se habla al llegar**.
3. **Cada vez que sigues, se borra un poco.** Lo que más le cuesta es lo que más quiere: no hacer falta.
4. **Si llegas, se va contenta.** Primero se queda a oír el final de lo que dejaste a medias.
5. **Si te bajas, ella pasa a ser real.** Dentro de cuarenta años te darán a ti el farol para darle la mano a una chica de bufanda roja en Zúrich.

### 20.4 Las señales de que se está borrando
Son discretas: solo se ven en **reflejos, fotos y el frío**. A simple vista es una persona normal; la cámara sí lo ve («la cámara ve lo que uno todavía no ve», como decía el papá de Mateo).
| Dónde | Señal | ¿Existe ya? |
|---|---|---|
| Cap. 1 · Billete | El tatuaje de la sandía está «ya descolorido» | Sí: ahora se entiende |
| Cap. 1 · Billete viejo | «El año está borrado» | Sí: ahora se entiende |
| Cap. 3 · Cuarta parada | Si Cecilia se queda en el tren, o vuelve a subir, el farol de la revisora parpadea y ella se agarra a un asiento: «Las curvas». | **Nuevo** (1 línea) |
| Cap. 3 · Balcón | Al decir Cecilia «Ya voy», en el cristal de la puerta el reflejo de la revisora es más tenue que ella. Nadie lo comenta. | **Nuevo** (solo imagen) |
| Cap. 4 · Foto de grupo | Sale «movida, como si se hubiera apartado justo a tiempo» | Sí: en realidad sale **medio transparente** |
| Último tramo · Atar cabos | Tarjeta nueva sin pareja: «Sale borrosa en todas mis fotos» → «¿Por qué?» | **Nuevo** |
| Último tramo · Reflejo | Su reflejo en la ventanilla es más pálido que el de Cecilia | **Nuevo** (solo imagen) |
| Banco | Cecilia echa vaho al respirar en el frío. La revisora, no. | **Nuevo** (partículas) |
| Taller | Junto a la estufa se le transparentan un poco las manos | **Nuevo** (shader) |

**Cuarta parada (`butaca`), se añade:**
```
s.stay 1 (se queda)  → Coche 03|El tren arranca. Al fondo del pasillo, el farol de la revisora parpadea. Ella se agarra a un respaldo, como si se mareara.
s.stay 0 (vuelve)    → Coche 03|Cecilia sube de un salto. Detrás de ella, el farol de la revisora parpadea. Ella se agarra a la puerta, como si se mareara.
Revisora|(a nadie) Las curvas.
```

### 20.5 Herr Baumann cuenta la leyenda (sustituye sus líneas de §19.5 b)
```
Señor de la corona|Cuarenta Nochebuenas en este tren. Casi siempre viene uno de más. Nunca el mismo.
Señor de la corona|En Sainte-Lyre decimos que es la persona en la que te convertirías si te bajas antes de tiempo. No viene a asustarte. Viene a darte la mano.
Cecilia|¿Y si llegas?
Señor de la corona|Entonces ya no hace falta. Y se va contenta.
Cecilia|¿Contenta?
Señor de la corona|Es lo único que quería.
Cecilia|Es un cuento de pueblo.
Señor de la corona|(se acomoda la corona) Claro. Los cuentos de pueblo también pasan.
```
(Lo demás de §19.5 queda igual, también «Dieses Jahr sind Sie es» al final del reflejo.)
**«Atar cabos»:** la opción correcta del acertijo pasa a ser «**Yo. La que sería si me bajo.**», y se añade la tarjeta sin pareja de 20.4.

### 20.6 El banco: nuevo principio (sustituye a §19.6 d)
```
Banco|Cecilia se sienta. La bufanda roja queda entre las dos. Hace un frío que corta: Cecilia echa vaho al respirar. La revisora, no.
{type:'pause',seconds:3}
Revisora|(sin mirarla, a las vías) La Nochebuena que yo viví, él esperó aquí. En este banco. Hasta el último tren.
Revisora|Yo no llegué.
{type:'reveal'}
Cecilia|Eres yo.
Revisora|La que serías. Si te hubieras bajado en la cuarta.
Cecilia|Pero no me bajé.
Revisora|(sonríe) Por eso me estoy yendo.
{type:'pause',seconds:3}
Cecilia|Herr Baumann me lo contó. Pensé que era un cuento de pueblo.
Revisora|Lo es. Los cuentos de pueblo también pasan.
Cecilia|¿Cómo es? Tu vida. La que viene si me bajo.
Revisora|No es mala. Eso es lo peor. Es tranquila. Nunca te equivocas, porque nunca lo intentas.
Revisora|Le escribí a Mateo que había habido un problema con los trenes. Él esperó con un panetón y en enero cerró el taller. Cada Navidad nos mandamos una sandía por el móvil. Nada más. Cuarenta años de sandías.
Revisora|La canción se quedó en la misma nota para siempre.
Cecilia|¿Y el canal?
Revisora|Un día lo dejé «para descansar». No volví. Pensé que nadie lo iba a notar.
Revisora|Me equivoqué. Pero eso lo supe tarde.
Cecilia|¿Por qué no me lo dijiste en el tren?
Revisora|Si te lo decía, ibas a llegar por miedo a ser yo. Y el miedo te puede hacer quedarte en el tren, pero no te hace querer llegar.
Revisora|Tenías que querer llegar tú.
Cecilia|¿Y si me hubiera bajado?
Revisora|Entonces yo sería de verdad: tú serías yo. Y dentro de cuarenta años me tocaría ponerme esta gorra y venir a Zúrich a darte la mano en el estribo. Como hoy.
Cecilia|(saca la foto de grupo: la figura del fondo, medio transparente) Por eso sales así en todas las fotos.
Revisora|La cámara ve lo que uno todavía no ve. ¿No lo decía el papá de Mateo?
Revisora|Cada vez que seguías, yo me borraba un poquito. En la cuarta parada. En el balcón, cuando dijiste «ya voy». En el mirador, cuando volviste al tren.
Cecilia|¿Y aun así me ayudaste?
Revisora|Es el mejor trabajo que he tenido.
```
Después sigue el banco **como está**, con los recortes de §16: desde «Tú también te bajaste en la cuarta…» o «Tú miraste ese tren de vuelta…» hasta el final.
**Se quitan:** «Yo hice este viaje cuando tenía tu edad…», «Lo mismo que pensé yo en Zúrich…», «Por eso te di la mano», «¿Y él?», «Con un panetón, hasta el último tren…» y «Esperó en el andén… como si fuera una anécdota graciosa». La nueva versión ya lo cuenta.
**Cambia** «Guárdalo. Yo ya llegué. Tú no te bajes antes.» por:
```
Revisora|Guárdalo. Es el billete de mi viaje. Ya no lo voy a necesitar. Tú no te bajes antes.
```
*(La frase de la canción del canal, «Termínalo por las dos», sigue igual: ahora significa que, si Cecilia termina la canción, la otra deja de existir. Por eso pesa más.)*

**Nota de tono:** la línea del canal («Un día lo dejé para descansar…») es la más dura del juego. Toca un miedo real de Thendo, el de no ser suficiente, y por eso funciona, sobre todo porque justo después llega la lluvia de mensajes de los Thendones. Si el creador la ve demasiado fuerte, se cambia por: «Lo fui dejando. Un video menos cada mes.»

### 20.7 Taller: la decisión que pesa (nuevo, justo antes del `compose`)
Ahora el clímax tiene lo que pide McKee: **una decisión irreversible**. Terminar la canción significa perder a la revisora.
Va después de «Mateo lanza el trompo sobre la mesa. Baila. Zumba.» y antes de «Cecilia mira el reloj de la pared»:
```
[ACCIÓN] Mientras el trompo zumba, la revisora se acerca a Cecilia y le habla bajito, para que solo la oiga ella. A la luz de la estufa, se le transparentan un poco las manos.
Revisora|Cuando la termines, yo ya no voy a estar.
Cecilia|Entonces no la termino.
Revisora|Ceci. (sonríe) En este canal siempre terminamos los juegos.
{type:'pause',seconds:2}
Cecilia|(asiente, con los ojos mojados) Quédate hasta el final.
Revisora|Hasta el final. Prometido.
[ACCIÓN] La revisora se sienta en la silla junto a la estufa, con el farol verde en las rodillas.
```
`[MÚSICA]` Durante el `compose` y la canción entera, la revisora mueve los labios con la letra. **Por primera vez oye el luego.** Es lo que ya decía §12 («como quien por fin se la aprende»). Ahora el jugador sabe por qué llora y sonríe a la vez.
`[IMAGEN]` En la última frase de la canción, un plano corto de ella. Dice «Gracias» sin voz, solo con los labios, y se va volviendo luz de estufa. **El jugador ve cómo empieza a irse, pero no el final**: la cámara vuelve a Cecilia, que tiene los ojos cerrados.

### 20.8 La silla vacía y su carta (CAMBIA)
```
Taller|Cecilia abre los ojos.
Taller|La silla junto a la estufa está vacía. Encima, doblada, la gorra de revisora. El farol, encendido en verde. Y, apoyada en el farol, una tarjeta: la de «Reservado» del asiento 12.
Taller|Por detrás, con la misma letra de los cuadernos de Cecilia y una sandía de tres pepitas:
```
`{type:'paper'}`, la carta de la revisora:

> Ceci:
>
> Gracias por fiarte de una desconocida con farol, sin saber quién era.
> Y gracias por fiarte de ti, que era más difícil.
>
> Yo era lo que pasaba si te rendías. Ya no hago falta.
> Es la mejor noticia de mi vida.
>
> No me eches de menos: no te vas a parecer a mí.
> Pasitos pequeños. Y termina los juegos.
>
> — C., asiento 12 🍉

```
{type:'pause',seconds:4}
Taller|Por el escaparate se ven unas huellas en la nieve que van hacia la estación. La nieve nueva ya las va tapando.
Mateo|¿Y la señora del farol?
{type:'pause',seconds:2}
Cecilia|Se fue a descansar. Llegó cansada.
Mateo|¿La conocías?
Cecilia|Un poco. Bueno: mejor que a nadie.
Mateo|Me cayó bien. Sonreía igual que tú: torcido.
Taller|A lo lejos suena el silbato del último tren. Cecilia se pone la gorra, que le queda grande, y se ríe con los ojos mojados.
Cecilia|Verde para seguir.
```
(Después sigue igual: Mateo y el trompo, la nota de voz 13…)
**Cuaderno:** «La revisora era la que yo sería si me bajaba. Cada vez que seguía, se borraba un poco. Me ayudó igual. Me dejó una carta en la tarjeta del asiento 12: "Ya no hago falta. Es la mejor noticia de mi vida."»
**Montaje (`seen`):** entra su cita: «Es el mejor trabajo que he tenido.»

### 20.9 Por qué ahora encaja todo
- **El tatuaje descolorido, el año borrado del billete y la figura movida en la foto** dejan de ser detalles sueltos: son señales de que se está borrando. El jugador que repita la partida las verá con otros ojos.
- **Mateo no se contradice.** Lo que ella cuenta es una noche que no pasará.
- **Cada decisión del jugador** (quedarse en la cuarta parada, decir «ya voy», correr al tren) la borraba un poco sin que él lo supiera. En el banco se le dice, y eso pesa.
- **La frase del canal** («En este canal siempre terminamos los juegos») la usa la revisora para dejarse ir. Es el uso más fuerte que tiene en todo el juego.
- **Las gracias que pidió el creador** llegan en el momento más alto, en su propia letra y firmadas desde el asiento 12, el que Cecilia le guardó al principio sin saber para quién.

### 20.10 Para GPT
| Qué | Detalle |
|---|---|
| Fila «Mentora» (§1) | «La revisora: la Cecilia que sería si esta noche se bajara antes. Existe mientras Cecilia pueda rendirse y se borra cada vez que sigue.» |
| `butaca` | Línea del parpadeo del farol y «Las curvas» (20.4). |
| Balcón | Reflejo de la revisora más tenue en el cristal de la puerta al decir «Ya voy» (solo imagen). |
| Foto de grupo | La revisora sale medio transparente, no solo movida. |
| `leyenda`, `cabos` | Textos de 20.5; nueva opción correcta y tarjeta sin pareja. |
| `reflejo` | Su reflejo en la ventanilla, más pálido que el de Cecilia. |
| `banco` | Nuevo principio (20.6). Vaho en Cecilia y no en la revisora (partículas). |
| `caja` | Escena de 20.7 antes del `compose`. Manos un poco transparentes junto a la estufa (opacidad 0,85 → 0,6). En la canción, labios con la letra, «Gracias» sin voz y fundido a luz cálida. |
| Silla vacía | Tarjeta «Reservado» apoyada en el farol; `{type:'paper'}` con la carta. |
| Regla visual | **Nunca un fantasma de película de miedo.** Ni brillo azul, ni flotar, ni efectos de sonido raros. Solo reflejos, fotos, vaho y, al final, luz de estufa. |
| Guardado | Nada nuevo; se usan `s.stay`, `s.caption` y `s.rest` ya existentes. |

---

## 21. Revisión 3.9 · Revisión de coherencia (fe de erratas)

He revisado el guion entero tal como está en el juego: `story.js`, `valleyStory.js`, `epilogue.js`, `thendones.js` y `lastLeg.js`. Lo que sigue son los fallos de lógica, de continuidad y de diálogo que encontré. **Todas las correcciones de texto ya están aplicadas en el código** y en las secciones anteriores de este documento. Lo que queda para GPT está en 21.4.

**Datos reales que fijan la cronología:** Thendo tiene 26 años y es peruana; vive y estudia en España; su familia está en el Perú.

### 21.1 Contradicciones de la historia
| # | Problema | Corrección |
|---|---|---|
| 1 | La revisora contaba cosas «de siempre» («Todos los años», «Hay noches que este tren lleva tres pasajeros», «Toda una vida en este tren», «Grita lo mismo todos los años»). Pero ahora es un futuro posible que viaja **una sola noche** (§20). | Todo pasa a ser de esta noche: «Se durmió antes de que saliera el tren», «Un tren no deja de salir porque lleve tres pasajeros», «Y yo que me sabía este tren de memoria», «Es la tercera vez que lo grita esta noche». |
| 2 | No se explicaba **cómo** sabe tantas cosas: las curvas, los vecinos del valle, la historia de la corona. | La leyenda lo dice: «Nunca ha llegado al final del viaje, pero se lo sabe de memoria. Cada curva». En el balcón: «¿Cómo sabe todo eso?» / «Me sé este viaje de memoria. Cada luz». La historia de la corona se la contó el propio Herr Baumann al subir. |
| 3 | Inés decía que el uniforme era «como los de cuando yo era joven», pero la revisora viene **del futuro**. | Lo antiguo es el **farol**, que es una tradición de la leyenda: «Qué farol tan antiguo. Ya ningún revisor lleva farol». |
| 4 | **La canción se descubría dos veces.** La revisora la toca en el piano (cap. 4) y luego Vale la «revelaba» como secreto, y en el reflejo Cecilia volvía a preguntar dónde la aprendió. | El secreto de Vale pasa a ser **nuevo**: la revisora le dijo que su abuelita le preguntaba siempre «¿Y luego?», como la de Cecilia. En el reflejo, Cecilia pregunta justo eso: «¿Su abuelita también le preguntaba "¿y luego?"?» / «Todas las tardes. En el patio.» La tensión sube en vez de repetirse. |
| 5 | En el banco, la revisora decía «Yo nunca salí a ese balcón», pero **estuvo encerrada en él con Cecilia**. | «A tu edad me bajé antes de llegar a ese balcón. Hoy salí por primera vez. Gracias por quedarte encerrada conmigo.» Ya no depende de qué luces vio el jugador. |
| 6 | «Y a todos les contestaste lo mismo: "No es para tanto"», pero Cecilia **nunca lo decía** durante el viaje. | Se planta tres veces: con Inés («No es para tanto. Es una pantalla.» / «Sí es para tanto»), con la mamá de Vale («Le debo una.» / «No es para tanto.») y con Mary («No es para tanto. Solo sujeté el papel»). |
| 7 | **La bufanda roja** aparecía de la nada en el banco. | En el mirador, una ráfaga se la lleva («No hay tiempo de ir a buscarla»). En el banco, la revisora la ha recogido y le guarda el sitio con ella: «Se te voló en el mirador. Alguien tenía que recogerla». |
| 8 | Las huellas de la revisora iban a la estación, pero ella **se desvanece** en el taller. | «Unas huellas que salen del taller hacia la estación. A mitad de la calle, se acaban.» |
| 9 | «Suena el silbato del último tren»: Sainte-Lyre es el final de la línea. | «A lo lejos pita el tren, que vuelve vacío a Zúrich.» |
| 10 | La nota de voz 13 la grababa «el móvil de Mateo», pero se envía desde el de Cecilia. | «En la mesa, el móvil de Cecilia sigue grabando. Mateo le dio a grabar cuando ella empezó a cantar.» |
| 11 | Mary sabía que Cecilia había borrado doce notas «porque ponía cara al grabar», pero Cecilia no graba en el tren: las borró en Zúrich. | «Cuando me sujetabas el papel, se te encendió el móvil: "Notas de voz borradas: 12". Perdona. Soy escritora: leo todo lo que tengo delante.» |
| 12 | Mary decía «Si la leo en voz alta, ya no la puedo arrancar» después de **haber arrancado** la hoja. | Mary abre el cuaderno por la página tres y se lo tiende sin arrancarla. |
| 13 | La regla de Mary contradecía lo que hace: si una página mala vale, ¿por qué las arranca? Y escribe tres páginas en una noche con una regla de «una al día». | «Una página al día, **como mínimo**.» y «La regla es fácil. Lo difícil es no arrancarlas.» |
| 14 | Mary lee su cuento «el lunes» en Ginebra, pero al despedirse dice «**mañana** leo». Mañana es Navidad. | «El lunes leo la página tres en el taller.» |

### 21.2 Fechas, edades y lugares
| # | Problema | Corrección |
|---|---|---|
| 15 | Cecilia «cruza **medio mundo**» y «se va **al otro lado del mundo**» para ir a Zúrich, pero vive en España. | «Cruzo media Europa.» (La carta ya decía «Me hiciste cruzar media Europa».) |
| 16 | «Tenía **nueve** años» y «quince años sin vernos» dan 24 años, pero Thendo tiene 26. | Mateo: «Tenía **once** años». La revisora, «dentro de cuarenta años», tendría unos 66: pelo gris, casi blanco. |
| 17 | La foto decía «Al año siguiente él ya vivía en Suiza», pero Mateo se fue en un taxi **esa misma tarde**. | «Esa misma tarde se fue a Suiza.» |
| 18 | El pelo de la revisora era «gris» en el cap. 1 y «blanco» en el reflejo. | «Gris, casi blanco», en los dos sitios. |
| 19 | La cuarta parada decía «llegar con media canción y un "perdón"», aunque el jugador hubiera escrito «Ya voy». | «Llegar con media canción y las manos vacías.» |
| 20 | La postal del epílogo decía «Al final sí hubo directo» **un año después**, cuando esa frase solo tenía sentido la misma noche. | «Nochebuena, un año después · "Esta Nochebuena sí hay directo"». Responde al aviso del prólogo: «Esta Nochebuena no hay directo». |
| 21 | Sonaba dos veces seguidas «Próxima y última parada» (al final del reflejo y al empezar la llegada). | Llegada: «Sainte-Lyre. Fin de trayecto. Feliz Navidad.» |

### 21.3 Diálogo y claridad
| # | Problema | Corrección |
|---|---|---|
| 22 | En la llegada, «¿Está bien?» no decía a quién: la revisora acababa de irse hacia la cabina. | Acotación nueva: «La revisora ha vuelto. Está junto a la puerta, mirando el andén. Le caen lágrimas». Su respuesta pasa a ser «Es que nunca lo había visto esperando»: una pista más para quien ya sospecha. |
| 23 | El cartel de la sandía se veía en la llegada, pero en el andén Mateo solo llevaba un panetón. | Lleva las dos cosas: el cartón en una mano y el panetón en la otra. |
| 24 | En el banco, Cecilia enseñaba la foto de grupo y, tres frases después, volvía a dárselas todas con la misma descripción. | La segunda vez son solo las de la aurora: «Enséñame las de la aurora». |
| 25 | «Pero volví a subir» (Cecilia) y, enseguida, «Tú también te bajaste… pero volviste a subir» (revisora): la misma idea dos veces. | Se quita la segunda. |
| 26 | «La mía duró quince años», sobre la pantalla del juego que no podía terminar, no se entendía. | «Pensé en mí. Yo me quedé cuarenta años en la misma.» |
| 27 | «No lo hago bailar desde el banco»: se confundía con el banco de la estación, que acababa de salir. | «Desde aquel banco del barrio.» |
| 28 | «Se enojaba igual que tú: sin levantar la voz»: la revisora no se enoja en ningún momento. | «Sonreía igual que tú: torcido.» Es la sonrisa compartida del banco. |
| 29 | Algunas frases de Mary seguían en el formato viejo, con el inglés delante y «·». | Todas en el formato nuevo: el español primero y el inglés entre corchetes. Las opciones de respuesta a Mary, solo en español. |
| 30 | Los créditos no nombraban a Herr Baumann entre los personajes inventados. | «Mateo, Vale, Inés, Mary, Herr Baumann y la revisora son inventados.» |
| 31 | En «Atar cabos», la tarjeta «Se sabe mi canción (Vale)» ya no cuadraba con el nuevo secreto. | Dos tarjetas: «Toca mi canción en el piano y se para en el mismo sitio» y «Su abuelita le preguntaba siempre "¿Y luego?" (Vale)» ↔ «La mía también». |

### 21.4 Pendiente para GPT (no es texto)
| Qué | Detalle |
|---|---|
| Bufanda roja | Cecilia tiene que **llevarla visible desde el prólogo**. En el mirador (`tren`), la ráfaga se la lleva (animación corta). En el banco aparece entre las dos y al final la revisora se la pone. |
| Huellas | En el plano por el escaparate, las huellas se cortan a mitad de la calle. |
| Llegada | Plano de la revisora junto a la puerta, llorando, antes de «¿Está bien?». |
| Andén | Mateo, con el cartel de la sandía y el panetón a la vez. |
| `dist` | Hay que volver a compilar para que los cambios se vean en XAMPP. **Ojo:** `npm run build` borra de `dist/` la OST en ZIP y dos imágenes copiadas a mano. Hay que guardarlas antes y volver a copiarlas después. |

### 21.5 Lo que revisé y está bien
- **Horas.** 20:40 Zúrich → 22:52 cuarta parada → 23:05 mirador → 23:30 Les Sapins → 23:58 Sainte-Lyre. «Llegué tres horas antes» y «Tres horas y cuarto» cuadran. A las 00:20 en Suiza son las 18:20 del 24 en el Perú, así que «En el Perú son las seis de la tarde» es correcto.
- **Las decisiones del jugador** (`dad`, `caption`, `stay`, `rest`, `tale`) tienen variante en todas las líneas que dependen de ellas. Si una escena opcional no se jugó (los cuentos o el panetón), su línea se salta sola.
- **El trío de botones únicos** Borrar → Contestar → Sentarse → Enviar, y la carta de la revisora firmada desde el asiento 12, el que Cecilia le guardó al principio.
- **La frase «En este canal siempre terminamos los juegos».** La dice Cecilia en el balcón, la revisora para despedirse y los Thendones en el taller. Aparece tres veces y cada una significa más que la anterior.

### 21.7 Frases que se podían entender mal (aclaradas)
Ya están cambiadas en el juego y en las secciones anteriores.
| Dónde | Antes | Ahora | Por qué |
|---|---|---|---|
| Balcón · la puerta | «Se ha movido un dedo» / «En enero no se movía» / «Un dedo más que en enero» | Acotación nueva: «La puerta cruje y se abre apenas una rendija». Luego: «Se abrió una rendija» / «En enero, cuando empecé, no la habría movido nada» / «Una rendija más que en enero» | «Un dedo» como medida no se entendía, y «en enero no se movía» parecía decir que la puerta ya existía en enero. El chiste es que lleva poco en el gimnasio y aun así ha progresado: pasitos pequeños. |
| Balcón · balance | «Una puerta que se movió un dedo» | «Una puerta que se abrió una rendija» | Lo mismo. Se actualizó también `valley.js`, que quita esa frase si no se vio la luz de la cocina. |
| Balcón · el refugio | «¿Ve?» | «¿Ve? Un uno por ciento. Y yo desesperada.» | No quedaba claro a qué se refería. |
| Balcón · el refugio | «La tercera ya era mucho.» | «Con tres ya era demasiado.» | Más directo. |
| Prólogo | «su casa, su silla y su gente» | «su casa, su gente y su silla de directos» | «Su silla» sola no se entendía. |
| Mary | «Gracias por no decirle a la niña que miento fatal» | «Perdona por esconder a la niña debajo de mi abrigo. Miento fatal.» | No se sabía de qué mentira hablaba. |
| Atar cabos | «Lo pienso una vez. Dos. Tres.» / «La cuarta no.» | «… Y los hilos siguen yendo al mismo sitio.» / «Me va a tocar preguntárselo a ella.» | «La cuarta no» solo se entendía si se había visto una luz opcional del balcón. |
| Herr Baumann | Algunas frases con el alemán delante | El español primero y el alemán entre corchetes. «Dieses Jahr sind Sie es» pasa a «(dormido, hacia el pasillo por donde se fue la revisora) Este año le tocó a usted.» | No se sabía a quién hablaba. |
| Llegada | «para darle tiempo a aparecer» | «esperando a que apareciera esa sandía» | No quedaba claro qué tenía que aparecer. |
| Mateo | «Te debo lo del andén.» | «Te prometí contarte algo aquí, en el andén.» | «Te debo» sonaba a deuda. |
| Banco | «En mi Nochebuena él esperó aquí» | «La Nochebuena que yo viví, él esperó aquí» | Más claro antes de la revelación. |
| Banco | «Por miedo no se llega a ningún sitio: solo se deja de bajar.» | «El miedo te puede hacer quedarte en el tren, pero no te hace querer llegar.» | La frase anterior era un acertijo. |
| Banco | «…darle la mano a una chica con bufanda roja» | «Entonces yo sería de verdad: tú serías yo. Y dentro de cuarenta años me tocaría ponerme esta gorra y venir a Zúrich a darte la mano en el estribo. Como hoy.» | Deja claro el círculo: si Cecilia se rinde, ella acabará siendo la revisora. |
| Banco | «Lo de la niña es verdad» | «Lo que dijo Vale es verdad: lo bonito de esconderse es que te encuentren.» | Nombra a Vale. |
| Banco | «Yo dejé este a medias.» | «Yo dejé este juego a medias: el viaje y la canción.» | No se sabía a qué se refería «este». |
| Banco | «Hay que dejarse.» | «Hay que dejarse invitar.» | Frase incompleta. |
| Calle | «Yo también tengo una promesa pendiente.» | «… : cantarle a mi abuelita la canción entera.» | Une con el balcón y con la nota de voz. |
| Taller | «Aquí me bajé yo… Todo lo demás vino después.» | «Aquí me rendí yo. No en la cuarta parada: aquí, en esta nota. Bajarme del tren vino después.» | «Bajarse» en una nota de la canción no se entendía. |
| Taller | «Un poco. Más que a nadie.» | «Un poco. Bueno: mejor que a nadie.» | Sonaba a contradicción. |
| Taller | «Mary estaría insoportable.» | «Mary estaría orgullosísima. E insoportable.» | Que no parezca una crítica a Mary. |
| Epílogo · Inés | «para que haga juego» | «para que haga juego con el primero» | Recuerda el punto mal del primer gorro. |

### 21.6 Cómo leer este documento
Las secciones se fueron sumando. Cuando dos no coinciden, **manda la más nueva**: 24 > 23 > 22 > 21 > 20 > 19 > 18 > 17 > 16 > 15 > 12 > 11 > 1–10. La versión más fiel de la historia completa es el propio `src/story.js`, que ya incluye todas las revisiones.

---

## Fuentes consultadas

- [Rowan Simpson · «It's a joy to be hidden, but a disaster not to be found»](https://rowansimpson.com/quotes/joy-to-be-hidden/) y [Jane Godwin · «The best hiding place»](https://www.janegodwin.com.au/the-best-hiding-place). La frase se suele atribuir a *Playing and Reality* (1971) de Winnicott, aunque las fuentes no coinciden en el pasaje exacto. Por eso en el juego no se cita literal.
- [El principito, Kiddle (escena del guardagujas)](https://ninos.kiddle.co/El_principito) y [edición de la Biblioteca del Congreso argentino](https://bcn.gob.ar/uploads/El-Principito.pdf)
- [«The Other» (Borges), Wikipedia](https://en.wikipedia.org/wiki/The_Other_(short_story)) y [«El otro», Hispanopedia](https://es.hispanopedia.com/wiki/El_otro_(Borges))
- [Rilke, *Cartas a un joven poeta* (PDF, Cundinamarca)](https://aprende.cundinamarca.gov.co/contenidos/biblioteca/literatura/cartas-a-un-joven-poeta.pdf) y [primer capítulo, Alianza Editorial](https://www.alianzaeditorial.es:443/primer_capitulo/cartas-a-un-joven-poeta.pdf)
- [*Los ríos profundos*, Wikipedia (Deep Rivers)](https://en.wikipedia.org/wiki/Deep_Rivers) y [estudio sobre el capítulo «Zumbayllu», Redalyc](https://www.redalyc.org/pdf/4418/441846107002.pdf)
- [*Night on the Galactic Railroad*, Wikipedia](https://en.wikipedia.org/wiki/Night_on_the_Galactic_Railroad) y [reseña en The Japan Times](https://www.japantimes.co.jp/culture/2017/06/10/books/book-reviews/milky-way-railroad-beautiful-unfinished-inquiry-meaning-happiness)
- [*Colorless Tsukuru Tazaki*, Wikipedia](https://en.wikipedia.org/wiki/Colorless_Tsukuru_Tazaki_and_His_Years_of_Pilgrimage) y [NPR](https://www.npr.org/2014/08/18/340182830/haruki-murakami-paints-a-colorless-character-in-a-vividly-imagined-world)
- [«Ítaca» de Cavafis, Cultura Genial](https://www.culturagenial.com/es/itaca-poema/) y [Onassis Cavafy Archive](https://www.onassis.org/initiatives/cavafy-archive/the-canon/ithaka)
- [Save the Cat, beat sheet (StudioBinder)](https://www.studiobinder.com/blog/save-the-cat-beat-sheet/) y [savethecat.com](https://savethecat.com/get-started)
- [Truby, *The Anatomy of Story*, notas de lectura (Goodreads)](https://www.goodreads.com/work/quotes/1373171) y [ghost vs. wound vs. weakness](https://www.goodreads.com/author_blog_posts/23810054-what-s-the-difference-your-character-s-ghost-vs-wound-vs-lie-vs-weak?tab=book)
- [Proust, *Le côté de Guermantes*: la llamada a la abuela (Gutenberg, trad. inglesa)](https://www.gutenberg.org/cache/epub/73425/pg73425-images.html) y [estudio sobre el «téléphonage» a la abuela (Universidad de Lieja)](https://orbi.uliege.be/bitstream/2268/329207/1/Proust%20t%c3%a9l%c3%a9phonage.pdf)
- [Saint-Exupéry, el poeta en el desierto (Correo del Sur): las luces en la llanura de *Tierra de hombres*](https://correodelsur.com/punoyletra/20180806_saint-exupery-el-poeta-en-el-desierto.html)
- [Chéjov, *El beso y otros cuentos* (Alianza, incluye «El estudiante»)](https://alianzaeditorial.es/primer_capitulo/el-beso-y-otros-cuentos.pdf)
- [Julio Ramón Ribeyro, Wikipedia](https://es.wikipedia.org/wiki/Julio_Ram%C3%B3n_Ribeyro) y [«La tentación del fracaso», El Espectador](https://www.elespectador.com/el-magazin-cultural/la-tentacion-del-fracaso-tenerse-a-si-mismo-como-interlocutor-ensayo-article/)
- [Aristóteles: peripecia y anagnórisis en el cine (Universidad Complutense)](https://revistas.ucm.es/index.php/CDMU/en/article/view/59343)
- [Save the Cat: el final en cinco pasos](https://savethecat.com/tips-and-tactics/the-five-step-finale) y [la sorpresa en la torre](https://savethecat.com/tips-and-tactics/high-tower-surprise)
- [*It's a Wonderful Life*: «No man is a failure who has friends» (/Film)](https://www.slashfilm.com/1147190/its-a-wonderful-life-ending-explained-no-man-is-a-failure-who-has-friends)
- [Quote Investigator: «I can fix a bad page. I can't fix a blank one» (atribuida a Nora Roberts)](https://quoteinvestigator.com/2022/07/21/blank-page/)
- [The Marginalian: Anne Lamott, *Bird by Bird*](https://www.themarginalian.org/2013/11/22/bird-by-bird-anne-lamott/)
- [Aristóteles, *Poética*, cap. 16: tipos de reconocimiento](https://monadnock.net/aristotle/poetics-16.html)
- [Hitchcock y Truffaut: sorpresa frente a suspense (USC)](https://scalar.usc.edu/works/hitchcocktruffaut/suspensesurprise)
- [David Bordwell: Hitchcock, Lessing y la bomba bajo la mesa](https://davidbordwell.net/blog/2013/11/29/hitchcock-lessing-and-the-bomb-under-the-table/)
- [Dickens, *A Christmas Carol*, estrofa IV: «shadows of things that May be» (Project Gutenberg)](https://gutenberg.org/files/24022/24022-h/24022-h.htm)
- [Matt Haig, *The Midnight Library* (Wikipedia)](https://en.wikipedia.org/wiki/The_Midnight_Library) y [análisis del final (SparkNotes)](https://www.sparknotes.com/lit/the-midnight-library/plot-analysis)
- [Kenji Miyazawa, *Night on the Galactic Railroad* (Wikipedia)](https://en.wikipedia.org/wiki/Night_on_the_Galactic_Railroad)
