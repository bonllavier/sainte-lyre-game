# El tren de Sainte-Lyre · partitura

Toda la música cuenta la misma historia: una canción que se corta siempre en el mismo sitio.

## La canción de Cecilia · «Gira, gira»

Re mayor, 3/4 a 90. Se escribe en `src/song.js` y el juego la interpreta en el momento, porque el final lo pone quien juega. El borrador dura 10 segundos.

- Gira como el zumbayllu. Cada «gira» cae al mismo La, el eje, y la voz sube un poco más en cada vuelta: Fa♯, Sol, La.
- «Lleva mi voz por el río» baja hasta el La grave. «Súbela al tren» sube desde Re y salta a Do♯.
- El borrador se corta en «tren», sobre ese Do♯: la sensible, a un semitono y un pulso de la tónica. El oído sabe cuál es la nota siguiente, y no llega.
- En la canción completa sí llega. La nota de después es el Re. En la segunda estrofa, «me bajé del tren» repite el salto y vuelve a resolver.
- La voz liga las notas, abre hacia el centro de cada sílaba y se demora un poco al empezar cada frase.

## El hilo

Las pistas citan la canción y se paran en esa misma nota, y cada una le da otro color al La. «Una silla más» no la cita: ahí lo que se interrumpe es la carta. Solo «Sainte-Lyre» y «Lo que estaba ahí» la terminan.

| N.º | Pieza | Dónde suena | Qué cuenta | El La es |
|---|---|---|---|---|
| 1 | Correo de Zúrich | Andén de Zúrich, coche 1 y la vuelta al asiento después del mirador | Una guitarra sola pregunta; el tren arranca y contesta | novena de Sol |
| 2 | La letra de la nieve | Coche 3, después del apagón | Escondite en canon: la celesta contesta cuatro pulsos después, luego dos, luego nadie. Después cantan juntas | quinta de Re menor |
| 3 | Para que baile | El comedor | Un vals que arranca como un trompo, recuerda, acelera y cae | tónica de La |
| 4 | Papel de plata | El salón, el piano, la escarcha y la llamada | El piano grave y el agudo tocan lo mismo y se paran en el mismo sitio. Un La sostenido siete compases mientras el bajo se mueve: esperar | séptima mayor de Si♭ |
| 5 | Una silla más | Mary, su página y los mensajes | Una carta que se empieza tres veces. El clarinete solo sostiene una nota al lado | tercera de Fa |
| 6 | La ventana en blanco | El paseo y el mirador | Un compás dura 3 segundos, como la exposición. Gris sin terceras, y acordes que se abren por terceras mayores | raíz, sobre un fondo vacío |
| 7 | Sainte-Lyre | Llegada, Mateo y los finales | La melodía de Zúrich vuelve en Re. Quince años en una sola nota que cambia de instrumento, hasta que resuelve | quinta de Re |
| 8 | Lo que estaba ahí | El banco, hasta «Hasta esta noche, no» | Dos guitarras, la misma melodía en dos octavas. Un La quieto atraviesa los acordes de todas las pistas y cada una deja su gesto. Al final, la canción entera | todos los anteriores |
| 9–10 | Gira, gira | Créditos y álbum | La canción de muestra, con y sin voz | el eje |
| 11 | Luz en el viaducto | Portada | La noche entera en pequeño | ver abajo |
| 12 | La misma pregunta | Atar cabos | La revisora y Cecilia tocan la misma frase y se paran en el mismo sitio. Todas las líneas convergen en un solo La | todas las voces a la vez, y luego séptima mayor de Si♭ |
| 13 | Antes de cruzar | Paso a nivel, antes del andén | Cecilia duda si emprender el viaje. La campana suena en La; el tren pasa con su motivo; la flauta dice «súbela al tren» y el Do♯ cambia de color | campana; luego raíz |
| 14 | Un ratito más | La mañana en el banco, 08:15 | El sol baja por la montaña y nadie tiene que irse. Cecilia repite las cuatro notas de Odenht y, a la segunda, llega el Re que faltaba | quinta de Re al amanecer; séptima mayor de Si♭ al recordar |

En «La misma pregunta» cada hilo que se une toca una nota de la canción (Fa♯4, La3, Sol4, La3, Mi4, La4, Fa♯4 y Re4, en `src/lastLeg.js`). La música deja libre lo que puede de ese registro y flota alrededor. Son 32 compases de 3/4 a unas 52 negras por minuto, con rubato (124 s):

| Compases | Momento | Qué pasa |
|---|---|---|
| 1–8 | Cuaderno | Niebla sobre un pedal de Re y la orquesta de cuerdas, lejos. El piano agudo deja, bajito, notas sueltas de la canción, como recuerdos clavados en el corcho |
| 9–16 | Ella y yo | La revisora toca la frase dos octavas abajo; Cecilia contesta con las mismas notas en el nylon, sobre otros acordes. Las dos se paran en «tren», sobre Do♯: «Yo también me paro ahí» |
| 17–24 | Los hilos | Las cuerdas se acercan con cada hilo. El bajo sube Mi, Fa♯, Sol, La; los acordes pierden notas y la guitarra eléctrica llega a un La que se queda solo, en todas las octavas: todos los hilos van al mismo sitio |
| 25–26 | La respuesta | Bajo el La entra un Si♭ grave: la misma nota se vuelve séptima mayor. Los violines dejan el La y suben, Do, Re, Mi: la alegría de entender |
| 27–30 | ¿Y luego? | La guitarra repite «súbela al tren» y se queda en Do♯ sobre Sol lidio. La revisora contesta bajito, cuatro notas que bajan: «Nunca me lo supe» |
| 31–32 | Niebla | Vuelve el pedal de Re y el bucle empieza otra vez |

El ánimo es de reflexión que se va iluminando. La tónica solo vuelve como niebla, al cerrar el bucle. El pad ambiental es `Song.haze` en `orquesta.py`: ataques lentos, un filtro que respira cada diez o veinte segundos, cuatro voces desafinadas que derivan por el estéreo, un brillo una octava arriba y una cola larga propia, circular como el resto de la mezcla. Los pads y la orquesta mandan: el piano y las guitarras quedan por debajo de ellos, de 6 a 9 dB en lo habitual. La mezcla usa una ganancia final fija (`gain` en `finish`) para que bajar a los solistas no suba el fondo. Queda en unos −21 LUFS, por debajo de las demás pistas, para que las notas de los hilos se oigan encima.

Silencio a propósito: el frenazo y el apagón del túnel, la caja de música antes de componer y la línea «Hasta esta noche, no», donde solo suenan Re, La y Re. El viento, el zumbido y los pasos se generan en `src/sound.js`.

### 13 · Antes de cruzar

La película del paso a nivel está montada sobre esta pista: 3/4 a 54 negras, un compás cada 3,33 s, tempo fijo hasta el compás 16 y ritardando al final. Empieza con una anacrusa muda de dos pulsos que `src/opening.js` salta. Dura 60 s y luego tiene una cola larga que suena bajo el rótulo de las 20:36. Los pads y la orquesta mandan, como en «La misma pregunta». Es la primera pieza del juego, corta y lenta: Cecilia todavía no sabe si quiere ir.

| Compases | Película | Qué pasa |
|---|---|---|
| 1–2 | Camina hacia el cruce | Niebla sobre un La solo y luego Sol maj9. La celesta, lejos, recuerda «gira, gira» |
| 3–6 | La campana, las barreras, la espera | La campana del paso a nivel suena en La5, en cada pulso. Debajo, Si♭maj7♯11, Solm9 y Mi♭maj7♯11: el La es séptima mayor, novena y oncena aumentada. El violonchelo sube Re–Mi–Fa y baja Do–Si♭–La: se para donde se para todo. Mi♭ salta a La9sus por tritono: llega un faro |
| 7–10 | Pasa el tren | Re maj9: los violines y la trompa cantan el motivo de la portada (Fa♯, Mi, Re, La) y un segundo intento (Si, La, Sol, La) sobre Si m11, Sol maj9 y Fa maj9. El arpa ondula como las ventanas encendidas |
| 11–14 | Las vías vacías | Las voces sostienen el La solo mientras el bajo se aleja: raíz, tercera de Fa♯m11 (mira atrás), séptima mayor de Si♭ (suspira), raíz de La9sus (levanta la vista). El violonchelo repite su pregunta y esta vez no baja: se queda en Mi |
| 15–18 | Echa a andar | La flauta dice «súbela al tren» (Re, Mi, Fa♯, Do♯) y se para en Do♯. Esta vez el Do♯ cambia de color bajo ella: séptima mayor de Re, oncena aumentada de Sol, tercera de La. La trompa contesta bajito Si, La, Fa♯ y Mi, la frase de la revisora. La canción no termina: el viaje empieza en La |

Se regenera con `python3 score/pistas.py cruce`.

### 14 · Un ratito más

Vals en Re mayor, 3/4 a 54 negras: el pulso de «Antes de cruzar». Son los mismos pasos, ahora en paz. 44 compases, 154 s, en bucle sin costura. No hay piano ni guitarra. Las cuerdas van con sordina y muy atrás; mandan las voces sin palabras y los pads, y un arpa muy baja camina por debajo: el bajo en el 1 y terceras en el 2 y el 3. Ese gesto y el paso de mayor a menor paralelo vienen de los valses lentos de Metheny («Tell Her You Saw Me», estudio 1101 del cuaderno). La melodía y la progresión son propias.

En la nieve hay huellas de dos. La melodía es Cecilia: voces y violas, con los violines como un reflejo lejano una octava arriba. El violonchelo es Odenht, por debajo, como en «La misma pregunta». Su frase, Si, La, Fa♯ y Mi, siempre se paraba ahí: «Nunca me lo supe».

| Compases | Tiempo | Escena | Qué pasa |
|---|---|---|---|
| 1–6 | 0:00 | El sol toca el pico | Niebla sobre Re, un La5 lejano en los violines. El violonchelo dice Si, La, Fa♯ y Mi, y se para |
| 7–8 | 0:20 | El tren se aleja | Sol lidio y espacio. Aquí suenan las cuatro notas que eligió la jugadora, una por pulso: cualquier nota de la escala cabe |
| 9–16 | 0:27 | La luz le llega a la cara (0:30) | Entra la melodía. Baja de Fa♯ a Si, vuelve a subir y se queda en Mi |
| 17–24 | 0:54 | | La melodía sube al Do♯, la nota de «tren», y resuelve en Re en el pulso siguiente. Cecilia repite las cuatro notas de Odenht sobre Sol y Sol menor, y se para también en Mi |
| 25–30 | 1:23 | | Los colores del túnel: Si♭, Fa/La, Solm9, Mi♭ lidio. El La es séptima mayor de Si♭. Cecilia y Odenht van juntas por el recuerdo |
| 31–32 | 1:42 | | Vuelve el Si natural y todo se abre, hasta el Mi5 |
| 33–40 | 1:50 | | La melodía entera, con el violonchelo al unísono. Si, La, Fa♯, Mi… y esta vez el Re |
| 41–44 | 2:20 | | El violonchelo, solo, termina también su frase en Re. La celesta recuerda «gira, gira» y vuelve la niebla |

Los compases 1 a 10 van a tempo fijo porque la escena depende de ellos (`noteAt` y `beat` en `src/morning.js`). Si cambia el tempo, hay que cambiar esas dos cifras. Se regenera con `python3 score/pistas.py ratito`.

Hay tres grados de oscuridad en `ratito(strings=…)`: 1, la melodía en los violines con sordina; 2, una octava más grave, en las violas; 3, terciopelo, con las voces y los pads delante. El juego usa el 3: la imagen ya brilla, y la música no compite con ella.

## Cómo se hace

Desde `tren`, con Python (NumPy y SciPy), FluidSynth, FFmpeg y Node:

```sh
python3 score/song.py                # banco de timbres de la canción
node score/arrival.mjs               # zumbayllu.mp3 y para-cantar.mp3
python3 score/pistas.py              # pistas 1 a 8 y 12 a 14
python3 score/pistas.py cabos        # solo La misma pregunta
python3 score/viaducto.py            # portada
```

`pistas.py` contiene las partituras: forma, melodías y capas. `orquesta.py` es el motor: elige las voces de cada acorde con el menor movimiento posible y lejos de la melodía, interpreta con las reglas KTH del cuaderno, equilibra cada capa y mezcla de forma circular para que el bucle no tenga costura. Al terminar imprime el nivel de cada sección y los semitonos que coinciden más de 0,6 s. `--stems carpeta` guarda las capas por separado.

Los timbres vienen de `guitarra.py`, de síntesis propia, de FluidR3 GM (Frank Wen) y de MuseScore_General (S. Christian Collins y otros). Las dos licencias están en `public/ost`. El generador anterior está en `score/anterior/3.1`.

### 11 · Luz en el viaducto

Portada en Re mayor, 55 compases de 4/4 a 84 bpm con rubato. Un ciclo dura 172,8 s. Es la misma noche contada en pequeño. El motivo del tren son cuatro notas que bajan: Fa♯, Mi, Re y La. No es la canción de Cecilia; la canción aparece escondida en los compases 37–44 y sola en los 47–51.

La idea central viene de la aurora. Cada vez que la frase se detiene en La, la armonía cambia por debajo. El mismo La es quinta de Re, novena de Sol, séptima mayor de Si♭, oncena aumentada de Mi♭ y raíz del Sol/La. La nota no se mueve; cambia su color. Es el recurso de Metheny de «una nota quieta que cambia de función» (estudio 502 del cuaderno).

| Compases | Momento | Qué pasa |
|---|---|---|
| 1–4 | Andén | La caja de música dice el motivo y el La llega tarde. Debajo, Re 6/9 pasa a Sol maj9/Re. La guitarra de nailon lo repite una octava abajo. Su La se oye como séptima mayor de Si♭ y luego como raíz de Sol/La |
| 5–12 | El tren arranca | El bajo en corcheas repetidas y las escobillas en semicorcheas recuerdan «Last Train Home». La doce cuerdas toca un ostinato 3+3+2. La guitarra eléctrica canta el motivo, y cada intento llega un poco más arriba (Fa♯5, La5) |
| 13–20 | Los demás lo ven | El bajo baja por grados (Re, Do♯, Si, La, Sol, Fa♯, Mi). Mientras ella sostiene el La, el piano le devuelve su frase. En el 17 el motivo exacto suena sobre Sol maj9 con otros colores. Las voces sin palabras doblan la melodía y la frase sube hasta Si5 |
| 21–24 | Túnel | El motivo se vuelve gris: Fa natural, Mi, Re y La sobre Si♭maj9, Solm11 y Mi♭maj9, colores prestados de Re menor. En el 24 la caja de música deja oír Re, Mi y Fa♯, el «súbela al…» de la canción. La nota que falta no llega |
| 25–28 | No te bajes antes | El guitar synth al estilo del GR-300 sube por secuencias (Fa–Sol–La, Sol–La–Si) y el coro crece. El 28 es la exposición larga: el tempo se ensancha y el La5 se sostiene unos cuatro segundos sobre Sol/La, con platillo en crescendo |
| 29–36 | Los colores | Vuelve el Fa♯. Desde aquí el La ya no se detiene y la frase sigue sin pausa. El bajo sube por grados (Re, Mi, Fa♯, Sol, La, Si) bajo la melodía, que llega al Re6. Es «crecer sin acelerar» (estudio 802) |
| 37–44 | Todo estaba ahí | El La sostenido abre Fa mayor: el Fa gris del túnel ahora es la casa. Los mismos ocho acordes suben una tercera menor. Debajo de la melodía, voces, violines y chelos cantan la primera estrofa de «Gira, gira», y aquí «tren» sí resuelve (Mi–Fa, compás 42) |
| 45–46 | Vuelta a casa | De Si♭/Do a Re maj9. El La se queda solo, agudo, mientras todo se apaga |
| 47–52 | La caja | La caja de música toca la canción sobre acordes abiertos y se para en Do♯, en «tren». Silencio |
| 53–55 | La nota que faltaba | El nylon entra con el Re y baja Si, La, Fa♯. Sol/La vuelve al principio |

Interpretación:
- La dinámica sigue las reglas KTH del cuaderno ([fraseo_humano.md](../../../musical_theory_program/docs/fraseo_humano.md)). El acento depende del pulso. La frase crece hacia su nota más aguda, lo breve suena más corto y suave, y el final de la frase se cierra sin empujar.
- La melodía va unos 6–11 ms detrás del pulso, con una variación de unos 4 ms. Las frases entran deslizando desde dos trastes más abajo. Las corcheas en pareja se ligan, y el vibrato llega tarde, a unos 5 Hz y con una velocidad algo irregular.
- El tempo respira. La introducción va libre, los finales de frase se ensanchan, el compás 28 se detiene y la coda se retarda. Un movimiento de fader general lleva la pieza de unos −28 dB en la intro a unos −15 dB en el último estribillo.

Sonido:
- Guitarras: `score/guitarra.py` porta a Python el modelo físico del cuaderno de guitarra (`public/guitarra-sintesis.js`): Karplus-Strong extendido con dos polarizaciones, afinación exacta y cuerpo sintético. La eléctrica tiene un tono oscuro de caja hueca, chorus lento y dos ecos.
- Síntesis aditiva: el pad de detuning lento y el guitar synth, una sierra que sigue la altura de la guitarra con brillo de filtro.
- FluidR3 GM: piano, voces «Ooh» y «Aah», caja de música, bajo de dedos y kit de escobillas.
- La reverberación, los ecos y el chorus se calculan de forma circular, así que la pieza se repite sin costura.
- MuseScore_General: violines, violas y chelos.
- Las melodías evitan el semitono (y los 13 semitonos) con las voces del acorde; quedan roces de paso de menos de medio segundo.

Para regenerar el MP3, ejecuta `python3 score/viaducto.py` desde `tren` (unos 75 s). No necesita mido. `--wav archivo.wav` guarda también el máster y `--stems carpeta` guarda cada instrumento por separado. La versión anterior, de 39 compases, está en `.local/respaldo-ost-antes-de-fable/`.
