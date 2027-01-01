# Web personal de Rafael Jiménez Chacón

Publicada en <https://rafael-jimenez-chacon.github.io/> (inglés) y <https://rafael-jimenez-chacon.github.io/es/> (español). GitHub Pages sirve la carpeta `docs/` de la rama `main`. El repo es público: aquí no entra nada privado.

## Cómo está montada

| Dónde | Qué es |
|---|---|
| `src/content.mjs` | **Todo el texto y los datos**, en inglés y en español. Casi cualquier cambio se hace aquí |
| `src/templates.mjs` | Las plantillas: convierten el contenido en HTML |
| `src/styles.css`, `src/app.js` | Estilos y comportamiento (tema, menú, vídeos, visor, línea de tiempo) |
| `src/static/` | Lo que se copia tal cual: imágenes, tipografías, favicon y `rclone/` |
| `tools/assets.py` | Genera las imágenes a partir de los originales de `D:\Alter Ego` |
| `build.mjs` | Construye `docs/` |
| `docs/` | La web generada. No se edita a mano: se regenera |

`src/static/rclone/` son las dos páginas que usa la sincronización con Drive. No se tocan ni se cambian de dirección.

## Cambiar algo

1. Editar `src/content.mjs` (o los estilos).
2. `node build.mjs`
3. Verla: doble clic en `ver-en-local.cmd` (abre <http://localhost:4173>).
4. Publicar: commit y `git push`. En un minuto está en la dirección pública.

## La versión que quedó (31 dic 2026)

Hubo dos. Rafa eligió la segunda, la que salió de pasar la web por las skills de diseño de `IA\8 - Alter Ego 2.0` (impeccable y web-design-guidelines), y es la que está publicada. La primera queda en la etiqueta de git `version-a`.

- La base está en `src/styles.css` y `src/app.js`; la capa de la versión elegida, en `src/styles-b.css` y `src/app-b.js`. `build.mjs` las junta en un solo fichero de cada.
- En `src/templates.mjs` quedan ramas `isB()` con el marcado de la primera versión: no se usan y se pueden limpiar.
- Lo que la define: sin etiquetas encima de los títulos (el número va dentro, en un disco); monoespaciada solo para fechas; la línea de tiempo de la portada es un mando que se arrastra y dice qué hacía en cada fecha; una sola animación; el contacto como único campo de color.
- El motor de impeccable no se ejecutó (en la sala 2.0 está marcado para preguntar antes): se siguieron sus guías a mano.

## Textos

Rafa los quiere contados, con frases completas y en su voz, no en frases cortas de titular. La biografía sigue su texto original (el de la web antigua, en `datos/17-carrera-profesional/web-personal.md` del plugin).

## Enfoque de IA (Rafa, 1 ene 2027)

La web, el CV y LinkedIn tienen que dejar claro que maneja la IA a alto nivel (Claude y Claude Code, ChatGPT y Codex, Gemini, NotebookLM) y que sabe preparar a un equipo para trabajar con ella y hacer el seguimiento. En la web va en la frase de portada, primero en «lo que hago», en Herramientas, en la bio y, sobre todo, en Elkio Studio. El detalle para CV y LinkedIn está en `datos/17-carrera-profesional/contexto-carrera.md` del plugin.

## La línea de tiempo avanza sola

«Hoy» es el mes en que se construye la web. `.github/workflows/linea-de-tiempo.yml` la reconstruye y publica el día 2 de cada mes (también a mano, desde Actions). Antes de trabajar en local, `git pull`. El PDF del currículum no cambia solo: se regenera con `IA\4 - Proyectos\cv\build.py`.

## Fotos de Proyectos

- Las tiras de fotos y vídeos se mueven solas hasta el final y vuelven (final de `src/app-b.js`, 1 ene 2027). Se paran con el ratón encima, al tocarlas, con un vídeo en marcha, fuera de pantalla y con su botón; con «reducir movimiento» no arrancan solas.

- Histera lleva cinco capturas oficiales de su ficha de Steam (`python tools/assets.py steam`), acreditadas a StickyLock Studios.
- Raona · Linde no lleva foto ni figura: Rafa quitó el ejemplo de sprint review (1 ene 2027) porque no aportaba nada.
- En `Pictures\7 - Curro\Sticky` hay fotos del equipo de Mallorca y una captura de los créditos de la web de Histera. Rafa decidió no usarlas (1 ene 2027): Histera se queda con las capturas oficiales.

## Pendiente, cuando haya algo que enseñar

- Alter Ego ya lleva cinco capturas del diseño 2.0 con datos de ejemplo (1 ene 2027). Se sacan con el banco de paneles sobre una copia del repo; el guion y los datos de ejemplo están en `IA\6 - Herramientas de paneles\capturas-web`. Las tareas y la rutina del gimnasio son inventadas y en el Inventario se cambian los textos de salud; nunca se capturan Finanzas, Nutrición ni Bioimpedancia.
- Una imagen de Elkio Studio, cuando haya algo nuevo que enseñar.

## El hueco del currículum

La portada tiene el apartado «PDF version». Mientras `site.cvPdf` sea `null` en `content.mjs`, enseña un botón para pedir el CV por correo. Cuando exista el PDF nuevo: guardarlo en `src/static/assets/cv/` y poner su ruta en `site.cvPdf` (por ejemplo `'/assets/cv/Rafael-Jimenez-Chacon-CV.pdf'`). El botón pasa a ser de descarga.

## Imágenes

- Las fotos de la charla son de Mª Teresa Ivars (XVII Jornadas Audiovisuales, mayo de 2025). Rafa tiene su permiso para usarlas.
- Las de la mesa redonda de 2019 son del fotógrafo de la Universidad Europea (`Fotos 2019`, «OPENDAYS_SANTIAGO_BERNABEU») y la de la entrevista de 2020 es un fotograma del vídeo de GacelaRT. Las tres ya estaban en su web antigua. Todas van acreditadas en el pie de Charlas.
- Los certificados se publican **como imagen, nunca como PDF**, y salen de las versiones «sin DNI». Así no queda nada debajo del recuadro negro.
- `python tools/assets.py` las regenera todas, sin metadatos. Necesita `pillow` y `pymupdf`.
- Los vídeos no se suben: se reproducen desde YouTube al pulsar (hasta entonces no se carga nada de YouTube).

## Decisiones de Rafa (31 dic 2026)

- Inglés y español. Abre en inglés.
- Contacto: LinkedIn, el correo del CV y el perfil de Scrum Manager. Sin teléfono.
- Ubicación: Madrid. Fechas: las publicadas en CV y LinkedIn.
- Sin cifra de años de experiencia.
- El grado de la Universidad Europea figura como terminado.
- Alter Ego aparece como caso práctico, sin datos privados.
- CV en PDF (1 ene 2027): publicada la copia de una página sin teléfono. Se genera con `IA\4 - Proyectos\cv\build.py` (carpeta `web`).

## Diseño

Dirección: su vida leída como un plan de producción. La pieza central es la línea de tiempo por carriles; en la biografía el cabezal sigue al capítulo que se lee. Tipografía Mona Sans (ancha en titulares, como sus diapositivas) e IBM Plex Mono para fechas y etiquetas. Tinta azul, un azul para los números y un rojo solo para «hoy». Sin degradados ni tarjetas anidadas. Cumple `IA\0 - Claude Code\guia-diseno.md`.
