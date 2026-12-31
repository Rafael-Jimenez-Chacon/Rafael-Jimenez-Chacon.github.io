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

## Versión B (de prueba, 31 dic 2026)

Rafa pidió ver otra versión pasada por las skills de diseño de `IA\8 - Alter Ego 2.0` (impeccable y web-design-guidelines). Vive en <https://rafael-jimenez-chacon.github.io/b/>, sin indexar y sin enlace desde la A. La A no cambia ni un byte: `build.mjs` genera las dos.

- Lo que cambia está en `src/styles-b.css` y `src/app-b.js`, y en las ramas `isB()` de `src/templates.mjs`.
- Qué cambia: sin etiquetas encima de los títulos (el número va dentro, en un disco); monoespaciada solo para fechas; la línea de tiempo de la portada es un mando que se arrastra y dice en qué andaba en cada fecha; una sola animación (la línea de tiempo se dibuja); el contacto como único campo de color; titulares con tope de 6rem.
- El motor de impeccable no se ejecutó (en la sala 2.0 está marcado para preguntar antes): se siguieron sus guías a mano.
- **Si se queda la B:** pasar a `'b'` el valor por defecto de `VARIANT`, quitar el prefijo `/b` de `base()`, juntar los estilos y borrar el bloque 4 de `build.mjs`.
- **Si se queda la A:** borrar el bloque 4 de `build.mjs`, `src/styles-b.css`, `src/app-b.js` y las ramas `isB()`.

## El hueco del currículum

La portada tiene el apartado «PDF version». Mientras `site.cvPdf` sea `null` en `content.mjs`, enseña un botón para pedir el CV por correo. Cuando exista el PDF nuevo: guardarlo en `src/static/assets/cv/` y poner su ruta en `site.cvPdf` (por ejemplo `'/assets/cv/Rafael-Jimenez-Chacon-CV.pdf'`). El botón pasa a ser de descarga.

## Imágenes

- Las fotos de la charla son de Mª Teresa Ivars (XVII Jornadas Audiovisuales, mayo de 2025). Están acreditadas en el pie.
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
- CV en PDF: todavía no; queda el hueco.

## Diseño

Dirección: su vida leída como un plan de producción. La pieza central es la línea de tiempo por carriles; en la biografía el cabezal sigue al capítulo que se lee. Tipografía Mona Sans (ancha en titulares, como sus diapositivas) e IBM Plex Mono para fechas y etiquetas. Tinta azul, un azul para los números y un rojo solo para «hoy». Sin degradados ni tarjetas anidadas. Cumple `IA\0 - Claude Code\guia-diseno.md`.
