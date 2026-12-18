# Lo que estaba ahí

La canción se monta en el navegador con el camino y las notas guardadas en la partida. La voz utiliza vocales sintetizadas por armónicos, formantes y respiración filtrada. La letra se lee en pantalla. No se incluyen grabaciones de personas.

Desde tren, con Python, NumPy, SciPy, libfluidsynth, el banco FluidR3 GM, FFmpeg y Node instalados, se puede reconstruir el audio.

```sh
python3 score/song.py
node score/arrival.mjs
```

El primer comando genera timbres.mp3 en public/ost, con segmentos de cuatro segundos a 22 050 Hz. Los primeros 65 son muestras de FluidR3 GM de Frank Wen. Su licencia se distribuye con el banco. Los siguientes 65 se sintetizan para el juego. El segundo comando genera las dos pistas de muestra del álbum. Los instrumentos y voces comparten el índice de src/song.js. Si se cambia su orden hay que adaptar ambos archivos.

La estrofa de la revisión actual dura 16 segundos. El compás de 3/4 a 90 negras por minuto deja una respiración cada dos compases. La línea vocal se mueve entre La3 y Re5. El bajo desciende por grados bajo las notas comunes de la guitarra. El pulso fuerte lleva el bajo y las voces interiores contestan con pequeños anticipos. Estas decisiones se apoyan en las lecturas de «If I Could» y «Tell Her You Saw Me» del cuaderno musical local.

El reproductor incluye una interpretación de ejemplo de 35 segundos y su acompañamiento, ambos con «Abrir la ventana» y las notas Fa♯, Mi, Re y La. En los créditos las descargas usan el camino y la frase de cada partida.

Las vocales ocupan cinco alturas por timbre, de La3 a Do♯5 en pasos de cuatro semitonos. La melodía y su significado están en ARMONIA.md.
