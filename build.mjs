// Construye la web: lee src/ y escribe docs/ (lo que publica GitHub Pages).
// Uso:  node build.mjs
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './src/content.mjs';
import { LANGS, pageUrl, renderPage, renderNotFound, sitemap } from './src/templates.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'docs');

const hash = (file) => createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8);
const write = (rel, text) => {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text.replace(/\r\n/g, '\n'), 'utf8');
};

if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// 1. Lo estático tal cual: imágenes, tipografías, favicon y las páginas de rclone
cpSync(join(SRC, 'static'), OUT, { recursive: true });

// 2. Estilos y JavaScript
// styles-b.css y app-b.js son la capa de la versión elegida (31 dic 2026): van detrás de la base, en un solo fichero
const css = readFileSync(join(SRC, 'styles.css'), 'utf8') + '\n' + readFileSync(join(SRC, 'styles-b.css'), 'utf8');
const js = readFileSync(join(SRC, 'app.js'), 'utf8') + '\n' + readFileSync(join(SRC, 'app-b.js'), 'utf8');
write(join('assets', 'styles.css'), css);
write(join('assets', 'app.js'), js);
const short = (text) => createHash('sha1').update(text).digest('hex').slice(0, 8);
const assets = { css: short(css), js: short(js) };

// 3. Páginas, en los dos idiomas
let count = 0;
for (const p of pages) {
  for (const lang of LANGS) {
    write(join(pageUrl(p.id, lang), 'index.html'), renderPage(p.id, lang, assets));
    count += 1;
  }
}
write('404.html', renderNotFound(assets));
write('sitemap.xml', sitemap());
write('robots.txt', 'User-agent: *\nAllow: /\nSitemap: https://rafael-jimenez-chacon.github.io/sitemap.xml\n');
write('.nojekyll', '');

console.log(`Hecho: ${count} páginas en docs/`);
