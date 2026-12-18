# Hotel Santa Cecilia

Aventura 3D de misterio para navegador. Cecilia llega a un hotel costero en Nochebuena y descubre una llave para una habitación que no figura en el plano.

## Jugar en local

Con Node.js 22.12 o superior, ejecuta:

```sh
npm ci
npm run dev
```

Abre la dirección que imprime Vite. Usa el ratón o la pantalla táctil para seleccionar los objetos. Con teclado, WASD o las flechas para moverte, E para acercarte al objeto más próximo y N para consultar el cuaderno. Puedes jugar con el sonido desactivado. La lista lateral también permite examinar todos los objetos de la habitación.

El hotel guarda automáticamente las pistas y el avance en el navegador. Si vuelves desde el mismo perfil del navegador y la misma dirección, puedes continuar tu estancia.

## Publicar en GitHub Pages

1. Sube el proyecto, incluida la carpeta `.github`, a la rama `main` de tu repositorio.
2. En *Settings → Pages → Build and deployment*, elige *GitHub Actions* como origen.
3. Ejecuta el flujo **GitHub Pages** desde *Actions* o haz un push a `main`. El flujo compila el proyecto y publica `dist/`.

La compilación usa rutas relativas, por lo que admite la ruta de proyecto `/<repositorio>/`. El sitio es estático y no requiere cuentas, API ni backend.

Para revisar una compilación local, ejecuta `npm run build` y luego `npm run preview`.

[Documentación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Ilustraciones

La portada y el retrato se generaron con ImageGen. Las capturas de referencia no forman parte del sitio.

- `public/portada.webp` · Portada panorámica de misterio noventero. Cecilia, con gafas redondas y chaqueta burdeos, contempla un hotel costero aislado en Nochebuena. Ventanas ámbar, nieve y pinos. Ilustración a lápiz y tinta, espacio oscuro a la izquierda para el título.
- `public/cecilia.webp` · Retrato cuadrado de diálogo basado en las capturas compartidas. Cabello oscuro ondulado suelto, ojos marrones, gafas redondas finas, chaqueta burdeos y expresión ligeramente divertida. Grafito y tinta sobre papel verde pálido.

## Vista local con XAMPP en este equipo

La instancia de Apache configurada para este proyecto sirve únicamente `dist/` en [127.0.0.1:8260](http://127.0.0.1:8260/). Para arrancarla después de reiniciar el equipo, ejecuta desde esta carpeta:

```sh
/opt/lampp/bin/httpd -f "$PWD/.local/httpd.conf" -k start
```

Para detenerla, cambia `start` por `stop`. La configuración local se excluye de Git. Cuando funciona el Apache principal de XAMPP, el enlace de `htdocs/hotel-santa-cecilia` apunta a la misma compilación. Usa siempre la misma dirección para conservar la partida en ese origen.

Tras modificar el código, ejecuta `npm run build` con Node 24 y recarga la página. Para ver el modelo 3D de cerca, elige **Ver a Cecilia** en el cuaderno y arrastra la imagen para girarla.
