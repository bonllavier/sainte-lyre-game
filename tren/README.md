# El tren de Sainte-Lyre

Aventura de Nochebuena para Thendo. Cecilia viaja a Sainte-Lyre porque Mateo, su amigo de la infancia, tiene algo que no le puede mandar por foto. Cuatro vagones en 3D, un apagón en el túnel, una parada nocturna para fotografiar una aurora y un paseo en 3D por el andén. Mateo, los pasajeros y los recuerdos son ficción. Algunos encuentros evocan a Andersen, Dickens, Borges, Arguedas, Thomas Mann y Mary Shelley. El pueblo es imaginario.

## Guion y continuidad

- [Historia y decisiones vigentes](GUION_V3.md)
- [Guion jugable por escena y turno de F8](GUION_JUGABLE.md)
- [Cámara, sonido, recursos y pruebas](HISTORIA_Y_ASSETS.md)

Desde `tren`, usa `node tools/guion.mjs` para actualizar la transcripción y `node tools/guion.mjs --check` para detectar diferencias. Los documentos y el generador quedan fuera de la carpeta pública.

## Revisión 3.9

La bufanda roja de Cecilia aparece desde Zúrich, se pierde en el mirador y se recupera en el banco. La parada en Les Sapins enlaza el piano con el recuerdo de la abuela. «Atar cabos» tiene siete parejas, u ocho si resolviste el misterio del panetón. Las notas con «¿Por qué?» son observaciones, sin pareja.

La despedida usa `public/junto-al-fuego.webp` y `public/silla-vacia.webp`. La animación de la bufanda está en `src/scarf.js`. Las partidas 3.8 conservan las elecciones y se ajustan los índices de las escenas editadas.

## Panel de pruebas

Abre [el panel local](http://127.0.0.1:8261/?debug=1) o añade `?debug=1` a la dirección del juego. Pulsa F8 o «Pruebas» para volver a elegir un momento. Cada salto prepara una partida temporal con decisiones de ejemplo y aprovecha las fotos y la melodía guardadas si están disponibles. «Salir de pruebas» vuelve al juego normal.

Para comprobar los cambios de vagón, inicia `npm run dev`, abre la dirección de Vite con `?debug=1` y ejecuta en la consola del navegador `await (await import('/tools/probar-cruces.js')).probarCruces()`. Deja la pestaña activa con las animaciones habilitadas. La prueba pasa por la introducción, comprueba que el lienzo 3D siga visible durante los seis cruces y verifica el vagón y el tramo de llegada. Dura alrededor de un minuto y medio.

## Recorrido

El camino al mirador se reproduce al salir del salón. Al volver al tren comienza «El último tramo». En el cuaderno se emparejan recuerdos de «Ella» y «Yo» con dos toques. Tras la llegada, pulsa «Avanzar» para caminar hasta el banco. Puedes detenerte y reanudar el paseo. El menú pausa las escenas. En Sainte-Lyre, tocar el texto completa la frase. El botón de avance aparece al cabo de un segundo y medio.

Las partidas 3.0 conservan fotos y decisiones. Si se guardaron en medio del antiguo capítulo 5, vuelven a la llegada para que coincidan los diálogos nuevos. Las partidas ya terminadas conservan el final. Las partidas 3.5 que ya estaban en Sainte-Lyre continúan allí. Las escenas reescritas se retoman desde su primera línea.

- src/procession.js anima la subida y la bajada del estribo. src/workshop.js dibuja los cilindros y el mecanismo de la caja.
- src/finale.js sincroniza las imágenes, los silencios y el montaje final. Las ilustraciones de esta revisión se generaron con ImageGen.
- src/song.js interpreta las versiones de la canción. score/README-3.1.md explica cómo reconstruir los timbres.

## Jugar

Abre [el tren en XAMPP](http://127.0.0.1:8261/). Toca a un personaje marcado para hablar o elige una acción en la barra inferior. Con el teclado, usa Q, E o R según la acción, o Tab y Enter. El candado indica que faltan pistas y la marca ✓ permite releer un recuerdo. Usa Avanzar o Volver para recorrer el pasillo por tramos. Las flechas hacen lo mismo. Elige 1, 2 o 3 en pantalla para ir directamente al tramo del coche. Las pistas pendientes permiten ir al tramo donde buscarlas. Espacio avanza los diálogos. N abre el cuaderno y Escape abre el menú. En el apagón juega al escondite con Vale. En el mirador del Col de la Lyre se apunta con las flechas (en pantalla o del teclado) y se mantiene pulsado el disparador, o Espacio, durante tres segundos: a simple vista la aurora es un velo gris, pero la exposición larga la revela verde y rosa. No hay derrotas: fallar solo repite el intento.

El progreso, las fotos del viaje, las tres exposiciones de la aurora, la foto de grupo, las decisiones y las notas se guardan en localStorage bajo sainte-lyre-1. Al abrir una partida de la versión anterior se guarda una copia en sainte-lyre-1-v2 y se inicia la nueva historia conservando los ajustes. «Empezar de cero», en la portada, borra la partida. Las fotos de la aurora se ven en el cuaderno y al final se pueden descargar en JPG, junto con la melodía en WAV. El directo del relato es ficticio. No hay transmisión, cámara del dispositivo ni micrófono.

## Desarrollo

Usa Node 24 desde tren. Instala con `npm ci` y ejecuta `npm run dev`. Tras editar, `npm run build` vuelve a generar la carpeta dist servida por XAMPP. Si Apache está detenido, desde tren ejecuta lo siguiente.

```sh
/opt/lampp/bin/httpd -f "$PWD/.local/httpd.conf" -k start
```

El flujo de Pages compila tren y publica únicamente tren/dist. Las rutas son relativas. Ningún archivo de desarrollo local es necesario para jugar.

- HISTORIA_Y_ASSETS.md explica la historia, los ganchos, las pistas de la revisora, la enseñanza y el encargo de modelos, texturas e ilustraciones.
- GUION_V3.md es el guion de la versión 3: prólogo en el andén, escondite con Vale, minijuegos nuevos y las enseñanzas, con las referencias literarias.
- src/story.js reúne textos, requisitos, orden de pistas y finales. Las postales están en el lugar llamado mensajes.
- src/main.js controla el viaje, el visor, las decisiones y el guardado. Mantén los identificadores al revisar los contenidos.
- src/scene.js, coach.js, people.js y details.js controlan cámaras, actores, objetos y escenarios. Si WebGL no está disponible se usa una vista ilustrada con los mismos puntos de interacción.
- src/ost.js gestiona las pistas y transiciones. src/cylinder.js genera los pulsos de prueba y codifica la descarga WAV. El álbum se puede reproducir desde la portada.
- score/pistas.py y score/viaducto.py generan los MP3 con Python, NumPy, SciPy, FluidSynth, FluidR3 GM de Frank Wen, MuseScore_General y FFmpeg. Los audios ya están incluidos. Ver score/ARMONIA.md.
- Las ilustraciones de la estación y del encuentro en el banco se generaron con ImageGen para esta aventura. El retrato, la postal, la mano, el banco, la foto de grupo y la ventana del taller comparten la referencia de color revisada de Cecilia.

### Portada con música en XAMPP

Con XAMPP sirviendo el juego en `http://127.0.0.1:8261/`, ejecuta `./abrir-sainte-lyre.sh` desde la raíz del proyecto en Linux. Se abre una ventana de Chrome con reproducción automática y perfil propio en `$XDG_DATA_HOME/sainte-lyre/chrome` (por defecto, `~/.local/share/sainte-lyre/chrome`). La música, las preferencias y la partida se conservan entre aperturas de esa ventana. La partida del navegador habitual permanece separada.

En una pestaña normal, la portada intenta reproducir la música al cargar. Si el navegador lo impide, toca el paisaje o pulsa una tecla. El botón del pie permite silenciar la portada y recuerda la preferencia.
