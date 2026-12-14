# Miraflores Locks VR

Simulador interactivo 3D de las esclusas de Miraflores, Canal de Panamá.

**Jugar y descargar:** [https://sbarria1209-droid.github.io/Miraflores-Locks/](https://sbarria1209-droid.github.io/Miraflores-Locks/)

## Computadora

Abre la web y selecciona **Abrir simulador**. Funciona con Chrome o Edge actualizado,
teclado, ratón y WebGL 2. No requiere instalar el juego.

## Meta Quest

La sección Meta Quest incluye el APK original, el instalador para Windows y la guía final.
El visor requiere modo desarrollador, ADB y conexión USB de datos para instalar.
Después de instalar, el recorrido puede ejecutarse dentro del visor sin depender de la PC.
La compatibilidad y fluidez física deben verificarse en cada equipo de destino.

## Publicación

GitHub Pages publica la rama `main`, carpeta `/ (root)`. El archivo `.nojekyll`
permite servir los archivos estáticos directamente. No se necesita compilación,
base de datos, servidor de aplicaciones ni servicios de chatgpt.site.

Los recursos grandes están divididos en archivos `.bin`. El navegador verifica SHA-256
y reconstruye el juego, el ZIP y el PDF. Conserva los nombres y la estructura de carpetas.
Todos los enlaces locales funcionan bajo la ruta `/Miraflores-Locks/`.

## Archivos

- `index.html`: web con texto, secciones y botones HTML.
- `jugar.html`: simulador en línea.
- `guia.html`: descarga opcional de la guía final.
- `assets/`: estilos, código y recursos del juego.
- `descargas/`: paquete de Quest y PDF.

Juego original de Saúl Barría. Versión incluida: 1.8 VR.
Demostración visual independiente de los sistemas reales del Canal.
