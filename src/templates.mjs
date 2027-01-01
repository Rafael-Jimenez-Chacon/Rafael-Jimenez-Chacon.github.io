// Plantillas: convierten el contenido de content.mjs en HTML.
import { site, ui, pages, timeline, home, bio, projects, certificates } from './content.mjs';

/* ───────────── utilidades ───────────── */

export const LANGS = ['en', 'es'];
const T = (v, lang) => (v && typeof v === 'object' && !Array.isArray(v) && ('en' in v || 'es' in v) ? v[lang] : v);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Variante: 'a' es la web publicada; 'b' es la versión de prueba, que vive bajo /b/
let VARIANT = 'b';
export function setVariant(v) { VARIANT = v; }
const isB = () => VARIANT === 'b';
const base = (lang) => (lang === 'es' ? '/es/' : '/');

export function pageUrl(id, lang) {
  const p = pages.find((x) => x.id === id);
  const slug = p.slug[lang];
  return base(lang) + (slug ? slug + '/' : '');
}
// 'bio' · 'projects#histera' · '#contact'
function href(to, lang) {
  if (to.startsWith('#')) return to;
  const [id, hash] = to.split('#');
  return pageUrl(id, lang) + (hash ? '#' + hash : '');
}

const ym = (s) => {
  if (s === 'now') s = timeline.now;
  const [y, m] = s.split('-').map(Number);
  return y + (m - 1) / 12;
};
const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
};
const fmt = (s, lang) => {
  if (s === 'now') return T(ui.now, lang).toLowerCase();
  const [y, m] = s.split('-').map(Number);
  return `${MONTHS[lang][m - 1]} ${y}`;
};

/* ───────────── iconos de línea ───────────── */

const svg = (d, extra = '') =>
  `<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const ICON = {
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  out: svg('<path d="M7 17 17 7M9 7h8v8"/>'),
  down: svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  play: svg('<path d="M8 5.5v13l11-6.5z"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 'data-ico="sun"'),
  moon: svg('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>', 'data-ico="moon"'),
  menu: svg('<path d="M4 8h16M4 16h16"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  copy: svg('<rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M5 15V5.5A1.5 1.5 0 0 1 6.5 4H15"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  zoom: svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5"/>'),
};

/* ───────────── imágenes ───────────── */

const PHOTO_SIZE = {
  'talk-agenda': [5166, 3690], 'talk-closeup': [3624, 5073], 'talk-degree': [3701, 5182], 'talk-stage-bw': [5824, 4160],
  'talk-prototypes': [4160, 5824], 'portrait-bw': [5824, 4160], 'talk-gesture': [5204, 3717], 'talk-hall': [4160, 5824],
  'talk-roundtable': [667, 1000], 'talk-panel': [1000, 667], 'talk-interview': [1280, 720],
  'histera-1': [1920, 1080], 'histera-2': [1920, 1018], 'histera-3': [1920, 1018], 'histera-4': [1920, 1018], 'histera-5': [1920, 1018], 'alter-1': [1920, 1200], 'alter-2': [1920, 1200], 'alter-3': [1920, 1200], 'alter-4': [1920, 1200], 'alter-5': [1920, 960], 'cities-1': [1920, 1080], 'cities-2': [1920, 1080], 'cities-3': [1920, 1080], 'cities-4': [1920, 1080], 'cities-5': [1920, 1080], 'cities-6': [1920, 1080], 'early-1': [1280, 720], 'early-2': [1280, 720], 'early-3': [1280, 720], 'early-4': [1280, 720], 'early-5': [1280, 720], 'early-6': [1280, 720], 'early-7': [1280, 720], 'early-8': [1280, 720],
};
function photo(name, alt, { sizes = '100vw', eager = false, cls = '' } = {}) {
  const [w, h] = PHOTO_SIZE[name];
  const ws = [640, 1100, 1800].filter((x) => x <= w * 0.9).concat(Math.min(w, 1800));
  const set = ws.map((x) => `/assets/photos/${name}-${x}.webp ${x}w`).join(', ');
  const main = ws.filter((x) => x <= 1100).pop() || ws[0];
  return `<img class="${cls}" src="/assets/photos/${name}-${main}.webp" srcset="${set}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

function video(v, lang, { small = false } = {}) {
  const title = T(v.title, lang);
  return `<figure class="video${small ? ' video--small' : ''}" data-yt="${v.id}" data-title="${esc(title)}">
  <button class="video-btn" type="button" aria-label="${esc(T(ui.play, lang))}: ${esc(title)}">
    <img src="/assets/video/${v.id}.webp" width="960" height="540" alt="" loading="lazy" decoding="async">
    <span class="video-play">${ICON.play}</span>
  </button>
  <figcaption><span>${esc(title)}</span><span class="video-note">${esc(T(ui.videoNote, lang))}</span></figcaption>
</figure>`;
}

/* ───────────── línea de tiempo ───────────── */

function timelineHtml(lang, { mode }) {
  const from = ym(timeline.from);
  const to = ym(timeline.to);
  const span = to - from;
  const x = (v) => ((v - from) / span).toFixed(4);
  const link = (ch) => (mode === 'mini' ? pageUrl('bio', lang) + '#' + ch : '#' + ch);

  const years = [];
  for (let y = Math.ceil(from); y <= Math.floor(to); y++) years.push(y);
  const nowY = ym('now');
  const ticks = years.filter((y) => y < nowY - 0.2).map((y) => `<span class="tl-tick" style="--x:${x(y)}"><i>${y}</i></span>`).join('');

  const lanes = timeline.lanes
    .map((lane) => {
      const bars = timeline.bars.filter((b) => b.lane === lane.id).map((b) => ({ ...b, a: ym(b.from), b: ym(b.to) }));
      // reparto en filas para que no se pisen
      const rows = [];
      bars.sort((p, q) => p.a - q.a).forEach((bar) => {
        let r = rows.findIndex((end) => end <= bar.a + 0.01);
        if (r === -1) { r = rows.length; rows.push(0); }
        rows[r] = bar.b;
        bar.row = r;
      });
      // los hitos van en la fila de las barras si no pisan ninguna; si pisan, todos bajan a una fila propia
      const ms = timeline.milestones.filter((m) => m.lane === lane.id);
      const clash = ms.some((m) => bars.some((bar) => ym(m.at) > bar.a - 0.3 && ym(m.at) < bar.b + 0.3));
      const msRow = clash ? rows.length : 0;
      const nRows = Math.max(1, rows.length + (clash ? 1 : 0));
      const barHtml = bars
        .map((bar) => {
          const label = T(bar.label, lang);
          const when = `${fmt(bar.from, lang)} — ${fmt(bar.to, lang)}`;
          const long = mode === 'scrub' ? (bar.b - bar.a) * 64 >= 100 : bar.b - bar.a >= 2.4;
          const dataB = isB() ? ` data-a="${bar.a.toFixed(3)}" data-b="${bar.b.toFixed(3)}" data-lane="${lane.id}" data-role="${esc(T(bar.role || '', lang))}"` : '';
          const open = bar.to === 'now';
          return `<a class="tl-bar${long ? ' tl-bar--long' : ''}${open ? ' tl-bar--open' : ''}" href="${link(bar.ch)}" data-id="${bar.id}" data-ch="${bar.ch}" data-tip="${esc(label)}" data-when="${esc(when)}"${dataB} style="--s:${x(bar.a)};--w:${((bar.b - bar.a) / span).toFixed(4)};--r:${bar.row}"><span class="tl-bar-label">${esc(label)}</span><span class="sr"> · ${esc(when)}</span></a>`;
        })
        .join('');
      const msHtml = ms
        .map((m) => {
          const label = T(m.label, lang);
          return `<a class="tl-ms" href="${link(m.ch)}" data-id="${m.id}" data-ch="${m.ch}" data-tip="${esc(label)}" data-when="${esc(fmt(m.at, lang))}"${isB() ? ` data-at="${ym(m.at).toFixed(3)}" data-lane="${lane.id}"` : ''} style="--s:${x(ym(m.at))};--r:${msRow}"><span class="sr">${esc(label)} · ${esc(fmt(m.at, lang))}</span></a>`;
        })
        .join('');
      return `<li class="tl-lane" data-lane="${lane.id}" style="--rows:${nRows}"><span class="tl-lane-name">${esc(T(lane.label, lang))}</span><div class="tl-track">${barHtml}${msHtml}</div></li>`;
    })
    .join('');

  const places = timeline.places
    .map((p) => `<span class="tl-place"${isB() ? ` data-a="${ym(p.from).toFixed(3)}" data-b="${ym(p.to).toFixed(3)}"` : ''} style="--s:${x(ym(p.from))};--w:${((ym(p.to) - ym(p.from)) / span).toFixed(4)}"><i>${esc(T(p.label, lang))}</i></span>`)
    .join('');

  return `<div class="tl tl--${mode}" data-from="${from}" data-to="${to}"${mode === 'scrub' ? ` data-now="${ym('now').toFixed(3)}" style="--nowx:${x(ym('now'))}"` : ''}>
  <div class="tl-gridlines" aria-hidden="true">${years.map((y) => `<span style="--x:${x(y)}"></span>`).join('')}</div>
  <div class="tl-axis" aria-hidden="true"><span class="tl-lane-name"></span><div class="tl-track">${ticks}</div></div>
  <ol class="tl-lanes">${lanes}</ol>
  <div class="tl-placesrow" aria-hidden="true"><span class="tl-lane-name">${lang === 'es' ? 'Dónde' : 'Where'}</span><div class="tl-track">${places}</div></div>
  <div class="tl-overlay" aria-hidden="true">
    <span class="tl-nowline" style="--x:${x(ym('now'))}"><i>${esc(T(ui.now, lang))}</i></span>
    ${mode === 'full' ? `<span class="tl-playhead" style="--x:0"></span>` : ''}${mode === 'scrub' ? `<span class="tl-playhead" style="--x:${x(ym('now'))}"></span>` : ''}
  </div>
</div>`;
}

/* ───────────── marco común ───────────── */

function layout({ lang, pageId, title, description, body, path, altPath, bodyClass = '' }, assets) {
  const other = lang === 'en' ? 'es' : 'en';
  const nav = pages
    .map((p) => `<a href="${pageUrl(p.id, lang)}"${p.id === pageId ? ' aria-current="page"' : ''}><span class="n">${p.n}</span>${esc(T(p.label, lang))}</a>`)
    .join('');
  const agenda = pages
    .map((p) => `<li><a href="${pageUrl(p.id, lang)}"${p.id === pageId ? ' aria-current="page"' : ''}><span class="n">${p.n}</span><span class="agenda-dot" aria-hidden="true">·</span><span>${esc(T(p.label, lang))}</span></a></li>`)
    .join('') + `<li><a href="#contact" data-close-menu><span class="n">05</span><span class="agenda-dot" aria-hidden="true">·</span><span>${esc(T(ui.contact, lang))}</span></a></li>`;
  const mailText = `${site.mailUser} [at] ${site.mailDomain}`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'Person', name: site.name, url: site.url + '/',
    jobTitle: 'IT Project Manager / Scrum Master', worksFor: { '@type': 'Organization', name: 'Raona' },
    address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
    sameAs: [site.linkedin, site.scrumManager, site.youtube], image: site.url + '/assets/og.jpg',
    knowsLanguage: ['es', 'en'],
  };
  return `<!doctype html>
<html lang="${lang}" data-page="${pageId}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(site.name)}">
<link rel="canonical" href="${site.url}${path}">
<link rel="alternate" hreflang="${lang}" href="${site.url}${path}">
<link rel="alternate" hreflang="${other}" href="${site.url}${altPath}">
<link rel="alternate" hreflang="x-default" href="${site.url}${lang === 'en' ? path : altPath}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:image" content="${site.url}/assets/og.jpg">
<meta property="og:locale" content="${lang === 'es' ? 'es_ES' : 'en_GB'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ECEEF2" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E1422" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/mona-sans-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css?v=${assets.css}">
<script>(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){d.dataset.theme='light'}})();</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">${esc(T(ui.skip, lang))}</a>
<header class="top">
  <a class="top-name" href="${base(lang)}"><span class="dot" aria-hidden="true"></span>${esc(site.name)}</a>
  <nav class="top-nav" aria-label="${lang === 'es' ? 'Principal' : 'Main'}">${nav}</nav>
  <div class="top-tools">
    ${cvButton(lang, 'cv-btn--top', ui.cvShort)}
    <a class="top-lang" href="${altPath}" hreflang="${other}" lang="${other}" title="${esc(T(ui.langSwitch, lang))}"><span class="sr">${esc(T(ui.langSwitch, lang))}</span><span aria-hidden="true">${esc(T(ui.langSwitchShort, lang))}</span></a>
    <button class="top-btn js-theme" type="button" aria-label="${esc(T(ui.theme, lang))}" title="${esc(T(ui.theme, lang))}">${ICON.sun}${ICON.moon}</button>
    <button class="top-btn top-menu js-menu" type="button" aria-expanded="false" aria-controls="agenda"><span class="sr">${esc(T(ui.menu, lang))}</span>${ICON.menu}${ICON.close}</button>
  </div>
</header>
<nav class="agenda" id="agenda" aria-label="${esc(T(ui.menu, lang))}" hidden><ol>${agenda}</ol></nav>
<main id="main">
${body}
</main>
<footer class="foot" id="contact">
  <div class="wrap">
    ${isB() ? `<h2 class="foot-lead">${esc(T(ui.contactLead, lang))}</h2>` : `<p class="label"><span class="n">05</span>${esc(T(ui.contact, lang))}</p>
    <p class="foot-lead">${esc(T(ui.contactLead, lang))}</p>`}
    <ul class="contact">
      <li><a href="${site.linkedin}" rel="me noopener" target="_blank"><span class="contact-k">${esc(T(ui.linkedin, lang))}</span><span class="contact-v">in/rafael-jimenez-chacon</span>${ICON.out}</a></li>
      <li class="contact-mail"><a class="js-mail" href="${site.linkedin}" data-u="${site.mailUser}" data-d="${site.mailDomain}"><span class="contact-k">${esc(T(ui.email, lang))}</span><span class="contact-v js-mail-text">${esc(mailText)}</span>${ICON.arrow}</a><button class="copy js-copy" type="button" data-copied="${esc(T(ui.copied, lang))}" hidden>${ICON.copy}${ICON.check}<span>${esc(T(ui.copy, lang))}</span></button></li>
      <li><a href="${site.scrumManager}" rel="noopener" target="_blank"><span class="contact-k">${esc(T(ui.scrum, lang))}</span><span class="contact-v">${esc(T(ui.scrumNote, lang))}</span>${ICON.out}</a></li>
    </ul>
    <p class="foot-cv">${cvButton(lang)}</p>
    <div class="foot-base">
      <p class="foot-sign"><span class="dot" aria-hidden="true"></span>${esc(site.name)} — ${esc(T(ui.roleShort, lang))}</p>
      <p>${esc(T(ui.location, lang))} · © ${site.year}</p>
      <p>${esc(T(ui.photos, lang))}: ${esc(site.photoCredit)} · ${esc(T(ui.colophon, lang))}</p>
    </div>
  </div>
</footer>
<div class="toast" role="status" aria-live="polite" data-cheat="${esc(T(ui.cheat, lang))}" hidden></div>
<script src="/assets/app.js?v=${assets.js}" defer></script>
</body>
</html>
`;
}

const label = (n, text) => (isB() ? '' : `<p class="label"><span class="n">${n}</span>${esc(text)}</p>`);
// en la B el número va dentro del título, en un disco, como en sus diapositivas
const num = (n) => (isB() ? `<span class="num" aria-hidden="true">${n}</span>` : '');
const projectHead = (n, kind, years, name, role) => (isB()
  ? `<h2>${esc(name)}</h2>
    <p class="project-meta"><span>${esc(role)}</span><span>${esc(kind)}</span><span class="project-years">${esc(years)}</span></p>`
  : `<p class="label"><span class="n">${n}</span>${esc(kind)}<span class="label-end">${esc(years)}</span></p>
    <h2>${esc(name)}</h2>
    <p class="project-role">${esc(role)}</p>`);

/* ───────────── portada ───────────── */

function homeBody(lang) {
  if (isB()) return homeBodyB(lang);
  const facts = home.facts.map((f) => `<div><dt>${esc(T(f.k, lang))}</dt><dd>${esc(T(f.v, lang))}</dd></div>`).join('');
  const links = home.heroLinks.map((l) => `<a class="go" href="${href(l.to, lang)}">${esc(T(l.label, lang))}${l.to.startsWith('#') ? ICON.down : ICON.arrow}</a>`).join('') + cvButton(lang);
  const rows = home.work.rows
    .map(
      (r, i) => `<li class="work-row reveal">
      <span class="work-n">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(T(r.name, lang))}</h3>
      <p>${esc(T(r.text, lang))}</p>
      <p class="work-meta"><span class="tags">${r.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</span><a class="go go--small" href="${href(r.proof.to, lang)}">${esc(T(r.proof.label, lang))}${ICON.arrow}</a></p>
    </li>`
    )
    .join('');
  const R = home.resume;
  const cvRow = (e) => `<li><span class="cv-when">${esc(T(e.when, lang))}</span><span class="cv-what"><strong>${esc(T(e.role, lang))}</strong><span>${esc(T(e.org, lang))}</span>${e.note ? `<em>${esc(T(e.note, lang))}</em>` : ''}</span></li>`;
  const toolbox = R.toolbox.map((t) => `<div><dt>${esc(T(t.k, lang))}</dt><dd>${esc(T(t.v, lang))}</dd></div>`).join('');
  const pdf = site.cvPdf
    ? `<p>${esc(T(R.pdfReady, lang))}</p>${cvButton(lang, 'cv-btn--invert')}`
    : `<p>${esc(T(R.pdfPending, lang))}</p><a class="go js-mail" href="${site.linkedin}" data-u="${site.mailUser}" data-d="${site.mailDomain}" data-subject="${esc(T(R.mailSubject, lang))}">${esc(T(R.pdfAsk, lang))}${ICON.arrow}</a>`;

  return `<section class="hero wrap">
  <p class="hero-role"><span class="dot" aria-hidden="true"></span>${esc(T(ui.role, lang))}</p>
  <div class="hero-grid">
    <div class="hero-text">
      <h1 class="hero-name" aria-label="${esc(site.name)}"><span aria-hidden="true">Rafael</span><span aria-hidden="true">Jiménez</span><span aria-hidden="true">Chacón</span></h1>
      <p class="hero-statement">${esc(T(home.statement, lang))}</p>
    </div>
    <figure class="hero-photo">
      ${photo('talk-agenda', T(home.photoAlt, lang), { sizes: '(min-width: 900px) 50vw, 100vw', eager: true })}
      <figcaption>${esc(T(home.photoCaption, lang))}</figcaption>
    </figure>
  </div>
  <dl class="facts">${facts}</dl>
  <p class="hero-links">${links}</p>
</section>

<section class="section wrap" id="roadmap">
  <div class="section-head">
    ${label('02', T(home.roadmap.label, lang))}
    <h2>${esc(T(home.roadmap.title, lang))}</h2>
    <p class="section-lead">${esc(T(home.roadmap.text, lang))}</p>
  </div>
  ${timelineHtml(lang, { mode: 'mini' })}
  <p class="section-foot"><a class="go" href="${pageUrl('bio', lang)}">${esc(T(home.roadmap.link, lang))}${ICON.arrow}</a></p>
</section>

<section class="section wrap" id="work">
  <div class="section-head">
    ${label('03', T(home.work.label, lang))}
    <h2>${esc(T(home.work.title, lang))}</h2>
  </div>
  <ol class="work">${rows}</ol>
</section>

<section class="section wrap" id="resume">
  <div class="section-head">
    ${label('04', T(R.label, lang))}
    <h2>${esc(T(R.title, lang))}</h2>
  </div>
  <div class="cv">
    <div class="cv-main">
      <h3 class="cv-h">${esc(T(R.experienceTitle, lang))}</h3>
      <ol class="cv-list">${R.experience.map(cvRow).join('')}</ol>
      <h3 class="cv-h">${esc(T(R.educationTitle, lang))}</h3>
      <ol class="cv-list">${R.education.map(cvRow).join('')}</ol>
    </div>
    <div class="cv-side">
      <h3 class="cv-h">${esc(T(R.certsTitle, lang))}</h3>
      <p>${esc(T(R.certs, lang))}</p>
      <p><a class="go go--small" href="${pageUrl('certificates', lang)}">${esc(T(R.certsLink, lang))}${ICON.arrow}</a></p>
      <h3 class="cv-h">${esc(T(R.toolboxTitle, lang))}</h3>
      <dl class="toolbox">${toolbox}</dl>
      <div class="cv-pdf">
        <h3 class="cv-h">${esc(T(R.pdfTitle, lang))}</h3>
        ${pdf}
      </div>
    </div>
  </div>
</section>`;
}

/* ───────────── portada, versión B ─────────────
   La línea de tiempo sube a la primera pantalla y se convierte en un mando:
   al moverlo, la lectura dice en qué andaba en esa fecha. Sustituye a la franja
   de datos y a la sección aparte del plan. */

function homeBodyB(lang) {
  const links = home.heroLinks.map((l) => `<a class="go" href="${href(l.to, lang)}">${esc(T(l.label, lang))}${l.to.startsWith('#') ? ICON.down : ICON.arrow}</a>`).join('') + cvButton(lang);
  const rows = home.work.rows
    .map(
      (r) => `<li class="work-row">
      <h3>${esc(T(r.name, lang))}</h3>
      <p>${esc(T(r.text, lang))}</p>
      <p class="work-meta"><span class="tags">${r.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</span><a class="go go--small" href="${href(r.proof.to, lang)}">${esc(T(r.proof.label, lang))}${ICON.arrow}</a></p>
    </li>`
    )
    .join('');
  const R = home.resume;
  const S = home.scrub;
  const cvRow = (e) => `<li><span class="cv-when">${esc(T(e.when, lang))}</span><span class="cv-what"><strong>${esc(T(e.role, lang))}</strong><span>${esc(T(e.org, lang))}</span>${e.note ? `<em>${esc(T(e.note, lang))}</em>` : ''}</span></li>`;
  const toolbox = R.toolbox.map((t) => `<div><dt>${esc(T(t.k, lang))}</dt><dd>${esc(T(t.v, lang))}</dd></div>`).join('');
  const pdf = site.cvPdf
    ? `<p>${esc(T(R.pdfReady, lang))}</p>${cvButton(lang, 'cv-btn--invert')}`
    : `<p>${esc(T(R.pdfPending, lang))}</p><a class="go js-mail" href="${site.linkedin}" data-u="${site.mailUser}" data-d="${site.mailDomain}" data-subject="${esc(T(R.mailSubject, lang))}">${esc(T(R.pdfAsk, lang))}${ICON.arrow}</a>`;
  const now = ym('now');
  const tFrom = ym(timeline.from);
  const active = timeline.bars.filter((b) => ym(b.from) <= now && ym(b.to) >= now - 0.001);
  const items = active.map((b) => `<li data-lane="${b.lane}"><i></i><span>${b.role ? esc(T(b.role, lang)) + ' · ' : ''}${esc(T(b.label, lang))}</span></li>`).join('');
  const place = T(timeline.places[timeline.places.length - 1].label, lang);

  return `<section class="hero wrap">
  <div class="hero-grid">
    <div class="hero-text">
      <h1 class="hero-name" aria-label="${esc(site.name)}"><span aria-hidden="true">Rafael</span><span aria-hidden="true">Jiménez</span><span aria-hidden="true">Chacón</span></h1>
      <div class="hero-say">
        <p class="hero-role">${esc(T(ui.role, lang))}</p>
        <p class="hero-statement">${esc(T(home.statement, lang))}</p>
        <p class="hero-links">${links}</p>
      </div>
    </div>
    <figure class="hero-photo">
      ${photo('talk-agenda', T(home.photoAlt, lang), { sizes: '(min-width: 900px) 50vw, 100vw', eager: true })}
      <figcaption>${esc(T(home.photoCaption, lang))}</figcaption>
    </figure>
  </div>
</section>

<section class="scrub wrap" id="roadmap" style="--nowx:${((now - tFrom) / (ym(timeline.to) - tFrom)).toFixed(4)}" data-months="${esc(JSON.stringify(S.months[lang]))}" data-now="${esc(T(ui.now, lang))}" data-between="${esc(T(S.between, lang))}">
  <div class="scrub-head">
    <div class="scrub-intro">
      <h2>${esc(T(home.roadmap.title, lang))}</h2>
      <p>${esc(T(S.hint, lang))}</p>
    </div>
    <div class="scrub-readout">
      <p class="scrub-when is-now">${esc(T(ui.now, lang))}</p>
      <ul class="scrub-items">${items}</ul>
      <p class="scrub-place"><span>${esc(T(S.where, lang))}</span><b>${esc(place)}</b></p>
    </div>
  </div>
  ${timelineHtml(lang, { mode: 'scrub' })}
  <div class="scrub-rail"><span class="tl-lane-name"></span><div class="scrub-railtrack"><input class="scrub-range" type="range" min="${tFrom.toFixed(3)}" max="${now.toFixed(3)}" step="0.0833" value="${now.toFixed(3)}" aria-label="${esc(T(S.aria, lang))}"></div></div>
  <p class="section-foot"><a class="go" href="${pageUrl('bio', lang)}">${esc(T(home.roadmap.link, lang))}${ICON.arrow}</a></p>
</section>

<section class="section wrap" id="work">
  <div class="section-head">
    <h2>${esc(T(home.work.title, lang))}</h2>
  </div>
  <ol class="work">${rows}</ol>
</section>

<section class="section wrap" id="resume">
  <div class="section-head">
    <h2>${esc(T(R.title, lang))}</h2>
  </div>
  <div class="cv">
    <div class="cv-main">
      <h3 class="cv-h">${esc(T(R.experienceTitle, lang))}</h3>
      <ol class="cv-list">${R.experience.map(cvRow).join('')}</ol>
      <h3 class="cv-h">${esc(T(R.educationTitle, lang))}</h3>
      <ol class="cv-list">${R.education.map(cvRow).join('')}</ol>
    </div>
    <div class="cv-side">
      <h3 class="cv-h">${esc(T(R.certsTitle, lang))}</h3>
      <p>${esc(T(R.certs, lang))}</p>
      <p><a class="go go--small" href="${pageUrl('certificates', lang)}">${esc(T(R.certsLink, lang))}${ICON.arrow}</a></p>
      <h3 class="cv-h">${esc(T(R.toolboxTitle, lang))}</h3>
      <dl class="toolbox">${toolbox}</dl>
      <div class="cv-pdf">
        <h3 class="cv-h">${esc(T(R.pdfTitle, lang))}</h3>
        ${pdf}
      </div>
    </div>
  </div>
</section>`;
}

/* ───────────── biografía ───────────── */

function bioBody(lang) {
  const chapters = bio.chapters
    .map((c, i) => {
      const paras = c.body[lang].map((p) => `<p>${esc(p)}</p>`).join('');
      const lesson = c.lesson ? `<aside class="lesson"><p class="lesson-k">${esc(T(bio.lessonLabel, lang))}</p><p class="lesson-v">${esc(T(c.lesson, lang))}</p></aside>` : '';
      const more = c.more ? `<p><a class="go go--small" href="${href(c.more.to, lang)}">${esc(T(c.more.label, lang))}${ICON.arrow}</a></p>` : '';
      const fig = c.photo ? `<figure class="chapter-photo">${photo(c.photo, T(c.photoAlt, lang), { sizes: '(min-width: 900px) 30vw, 100vw' })}</figure>` : '';
      return `<article class="chapter${c.photo ? ' chapter--photo' : ''}" id="${c.id}" data-at="${ym(c.at).toFixed(3)}" data-bars="${c.bars.join(' ')}" data-years="${esc(c.years)}" data-title="${esc(T(c.title, lang))}">
    <header class="chapter-head">
      ${isB() ? '' : `<p class="chapter-n">${String(i + 1).padStart(2, '0')}</p>`}
      <p class="chapter-years">${esc(c.years)}</p>
      <p class="chapter-place">${esc(T(c.place, lang))}</p>
    </header>
    <div class="chapter-body">
      <h2>${esc(T(c.title, lang))}</h2>
      ${paras}
      ${lesson}
      ${more}
    </div>
    ${fig}
  </article>`;
    })
    .join('\n');
  const off = bio.off.items.map((o) => `<div><dt>${esc(T(o.k, lang))}</dt><dd>${esc(T(o.v, lang))}</dd></div>`).join('');
  return `<section class="page-head page-head--bio wrap">
  <div>
    ${label('02', 'Bio')}
    <h1>${num('02')}${esc(T(bio.heading, lang))}</h1>
    <p class="page-lead">${esc(T(bio.lead, lang))}</p>
  </div>
  <figure class="page-portrait">${photo('portrait-bw', T(bio.portraitAlt, lang), { sizes: '(min-width: 900px) 34vw, 100vw', eager: true })}</figure>
</section>

<div class="tl-sticky">
  <div class="wrap">
    <p class="tl-readout"><span class="tl-readout-year">${esc(bio.chapters[0].years)}</span><span class="tl-readout-title">${esc(T(bio.chapters[0].title, lang))}</span><span class="tl-readout-hint">${esc(T(bio.timelineHint, lang))}</span></p>
    ${timelineHtml(lang, { mode: 'full' })}
  </div>
</div>

<div class="chapters wrap">
${chapters}
</div>

<section class="section wrap" id="off">
  <div class="section-head">
    ${label('+', T(bio.off.label, lang))}
    <h2>${esc(T(isB() ? bio.off.label : bio.off.title, lang))}</h2>
  </div>
  <dl class="off">${off}</dl>
</section>`;
}

/* ───────────── proyectos ───────────── */

function diagram(kind, lang) {
  const d = projects.diagrams[kind];
  const steps = d.steps
    .map((s, i) => `<li${kind === 'sprint' && i === 2 ? ' class="is-key"' : ''}${kind === 'alter' && i === 2 ? ' class="is-key"' : ''}><span class="flow-n">${i + 1}</span><strong>${esc(T(s.k, lang))}</strong><span>${esc(T(s.v, lang))}</span></li>`)
    .join('');
  let example = '';
  if (d.example) {
    const E = d.example;
    const total = E.parts.reduce((a, p) => a + p.n, 0);
    const pct = (n) => Math.round((n / total) * 100) + (lang === 'es' ? ' %' : '%');
    const unit = T(E.unit, lang);
    const segs = E.parts.map((p) => `<span class="sr-seg" data-k="${p.id}" style="--w:${p.n}" data-tip="${esc(T(p.name, lang))}" data-when="${p.n} ${esc(unit)} · ${pct(p.n)}"></span>`).join('');
    const rows = E.parts.map((p) => `<li data-k="${p.id}"><i></i><span class="sr-name">${esc(T(p.name, lang))}</span><span class="sr-n">${p.n} ${esc(unit)}</span><span class="sr-p">${pct(p.n)}</span></li>`).join('');
    const aria = E.parts.map((p) => `${T(p.name, lang)}: ${p.n} ${unit}, ${pct(p.n)}`).join('. ');
    example = `
<div class="sprint">
  <p class="sr-tag">${esc(T(E.tag, lang))}</p>
  <p class="sr-title">${esc(T(E.title, lang))}</p>
  <p class="sr-sub">${esc(T(E.sub, lang))}</p>
  <div class="sr-bar" role="img" aria-label="${esc(aria)}">${segs}</div>
  <ul class="sr-rows">${rows}</ul>
  <p class="sr-notes-title">${esc(T(E.notesTitle, lang))}</p>
  <ul class="ticks sr-notes">${E.notes[lang].map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
  <p class="sr-check">${ICON.check}${esc(T(E.check, lang))}</p>
</div>`;
  }
  return `<ol class="flow">${steps}</ol>${example}`;
}

const cvButton = (lang, cls = '', text = ui.cv) =>
  site.cvPdf ? `<a class="cv-btn ${cls}" href="${site.cvPdf}" download aria-label="${esc(T(ui.cv, lang))} (PDF)">${ICON.down}<span>${esc(T(text, lang))}</span></a>` : '';

const strip = (g, lang) => `
  <div class="talk-photos strip">${g.shots.map((s) => `<figure class="talk-photo">${photo(s.name, T(s.alt, lang), { sizes: '(min-width: 900px) 48vw, 86vw' })}</figure>`).join('')}</div>
  <p class="credit">${esc(T(g.credit, lang))}</p>`;

function projectHtml(p, n, lang) {
  const F = projects.factLabels;
  const facts = p.facts.map(([k, v]) => `<div><dt>${esc(T(F[k], lang))}</dt><dd>${esc(T(v, lang))}</dd></div>`).join('');
  const media = p.video
    ? video(p.video, lang)
    : p.diagram
      ? `<figure class="diagram">${diagram(p.diagram, lang)}<figcaption>${esc(T(p.diagramCaption, lang))}</figcaption></figure>`
      : '';
  const bullets = `<h3 class="project-h">${esc(T(p.listLabel === 'do' ? projects.doLabel : projects.didLabel, lang))}</h3><ul class="ticks">${p.bullets[lang].map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`;
  const note = p.note ? `<p class="project-note">${esc(T(p.note, lang))}</p>` : '';
  const lesson = p.lesson ? `<aside class="lesson"><p class="lesson-k">${esc(T(projects.lessonLabel, lang))}</p><p class="lesson-v">${esc(T(p.lesson, lang))}</p></aside>` : '';
  const links = p.links ? `<p class="project-links">${p.links.map((l) => `<a class="go go--small" href="${l.href}" target="_blank" rel="noopener">${esc(T(l.label, lang))}${ICON.out}</a>`).join('')}</p>` : '';
  return `<article class="project${media ? '' : ' project--text'}" id="${p.id}">
  <header class="project-head">
    ${projectHead(n, T(p.kind, lang), T(p.years, lang), T(p.name, lang), T(p.role, lang))}
  </header>
  <div class="project-grid">
    <div class="project-main">
      ${media}
      <p class="project-summary">${esc(T(p.summary, lang))}</p>
      ${bullets}
      ${note}
    </div>
    <div class="project-side">
      <dl class="sheet">${facts}</dl>
      ${links}
      ${lesson}
    </div>
  </div>${p.gallery ? `
  <div class="talk-photos strip">${p.gallery.shots.map((g) => `<figure class="talk-photo">${photo(g.name, T(g.alt, lang), { sizes: '(min-width: 900px) 48vw, 86vw' })}</figure>`).join('')}</div>
  <p class="credit">${esc(T(p.gallery.credit, lang))}</p>` : ''}
</article>`;
}

function projectsBody(lang) {
  const E = projects.early;
  const K = projects.talks;
  const all = [...projects.list, E, K];
  const slate = all
    .map((p, i) => `<li><a href="#${p.id}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="slate-name">${esc(T(p.name, lang))}</span><span class="slate-role">${esc(T(p.role, lang))}</span><span class="slate-kind">${esc(T(p.kind, lang))}</span><span class="slate-years">${esc(T(p.years, lang))}</span></a></li>`)
    .join('');
  const list = projects.list.map((p, i) => projectHtml(p, String(i + 1).padStart(2, '0'), lang)).join('\n');
  const nE = String(projects.list.length + 1).padStart(2, '0');
  const nK = String(projects.list.length + 2).padStart(2, '0');
  const press = K.press.map((l) => `<li><a class="go go--small" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)}${ICON.out}</a></li>`).join('');
  const topics = K.topics[lang].map((t) => `<li>${esc(t)}</li>`).join('');
  const kPhotos = K.photos.map((ph) => `<figure class="talk-photo talk-photo--${ph.name}">${photo(ph.name, T(ph.alt, lang), { sizes: '(min-width: 900px) 40vw, 80vw' })}<figcaption>${esc(T(ph.cap, lang))}</figcaption></figure>`).join('');

  return `<section class="page-head wrap">
  <div>
    ${label('03', T(projects.heading, lang))}
    <h1>${num('03')}${esc(T(projects.heading, lang))}</h1>
    <p class="page-lead">${esc(T(projects.lead, lang))}</p>
  </div>
</section>

<nav class="slate wrap" aria-label="${esc(T(projects.heading, lang))}"><ol>${slate}</ol></nav>

<div class="projects wrap">
${list}

<article class="project project--early" id="${E.id}">
  <header class="project-head">
    ${projectHead(nE, T(E.kind, lang), E.years, T(E.name, lang), T(E.role, lang))}
  </header>
  <div class="early-grid">
    <div class="early-lead">${video(E.lead, lang)}</div>
    <div class="early-text">
      <p class="project-summary">${esc(T(E.summary, lang))}</p>
      <p><a class="go go--small" href="${site.youtube}" target="_blank" rel="noopener">${esc(T(E.channel, lang))}${ICON.out}</a></p>
    </div>
  </div>
  <div class="shelf">${E.videos.map((v) => video(v, lang, { small: true })).join('')}</div>${E.gallery ? strip(E.gallery, lang) : ''}
</article>

<article class="project project--talks" id="${K.id}">
  <header class="project-head">
    ${projectHead(nK, T(K.kind, lang), K.years, T(K.name, lang), T(K.role, lang))}
  </header>
  <div class="project-grid">
    <div class="project-main">
      <p class="project-summary">${esc(T(K.summary, lang))}</p>
      <ol class="events">${K.events.map((e) => `<li class="featured">
        <p class="featured-when">${esc(T(e.when, lang))}</p>
        <p class="featured-name">${esc(T(e.name, lang))}</p>
        <p class="featured-where">${esc(T(e.where, lang))}</p>${e.link ? `
        <p><a class="go go--small" href="${e.link.href}" target="_blank" rel="noopener">${esc(T(e.link.label, lang))}${ICON.out}</a></p>` : ''}
      </li>`).join('')}</ol>
      <h3 class="project-h">${esc(T(K.topicsLabel, lang))}</h3>
      <ul class="ticks">${topics}</ul>
    </div>
    <div class="project-side">
      <h3 class="project-h">${esc(T(K.pressLabel, lang))}</h3>
      <ul class="press">${press}</ul>
    </div>
  </div>
  <div class="talk-photos">${kPhotos}</div>
  <p class="credit">${esc(T(K.credits, lang))}</p>
</article>
</div>`;
}

/* ───────────── certificados ───────────── */

function certificatesBody(lang) {
  let n = 0;
  const groups = certificates.groups
    .map((g) => {
      const items = g.items
        .map((c) => {
          n += 1;
          const name = T(c.name, lang);
          const thumb = c.img
            ? `<button class="cert-thumb js-zoom" type="button" data-full="/assets/certs/${c.img}.webp" data-alt="${esc(name)}" aria-label="${esc(T(ui.view, lang))}: ${esc(name)}"><img src="/assets/certs/${c.img}-thumb.webp" alt="" loading="lazy" decoding="async" width="520" height="368">${ICON.zoom}</button>`
            : `<span class="cert-thumb cert-thumb--none" aria-hidden="true"><span class="dot"></span></span>`;
          const actions = [
            c.img ? `<button class="go go--small js-zoom" type="button" data-full="/assets/certs/${c.img}.webp" data-alt="${esc(name)}">${esc(T(ui.view, lang))}${ICON.zoom}</button>` : '',
            c.verify ? `<a class="go go--small" href="${c.verify}" target="_blank" rel="noopener">${esc(T(ui.verify, lang))}${ICON.out}</a>` : '',
          ].join('');
          return `<li class="cert reveal">
        ${thumb}
        <div class="cert-main"><h3>${esc(name)}</h3><p>${esc(T(c.issuer, lang))}</p></div>
        <p class="cert-meta"><span>${esc(T(c.kind, lang))}</span><span>${esc(T(c.date, lang))}</span></p>
        <p class="cert-actions">${actions}</p>
      </li>`;
        })
        .join('');
      return `<section class="cert-group${g.main ? ' cert-group--main' : ''}" id="${g.id}"><h2>${esc(T(g.name, lang))}</h2><ol class="certs">${items}</ol></section>`;
    })
    .join('\n');
  const edu = home.resume.education
    .map((e) => `<li><span class="cv-when">${esc(T(e.when, lang))}</span><span class="cv-what"><strong>${esc(T(e.role, lang))}</strong><span>${esc(T(e.org, lang))}</span></span></li>`)
    .join('');
  return `<section class="page-head wrap">
  <div>
    ${label('04', T(certificates.heading, lang))}
    <h1>${num('04')}${esc(T(certificates.heading, lang))}</h1>
    <p class="page-lead">${esc(T(certificates.lead, lang))}</p>
  </div>
</section>

<div class="wrap cert-layout">
  <div class="cert-groups">
${groups}
  </div>
  <aside class="cert-aside">
    <section>
      <h2>${esc(T(certificates.educationLabel, lang))}</h2>
      <ol class="cv-list cv-list--stack">${edu}</ol>
    </section>
    <section class="register">
      <h2>${esc(T(certificates.registerLabel, lang))}</h2>
      <p>${esc(T(certificates.registerText, lang))}</p>
      <p><a class="go go--small" href="${site.scrumManager}" target="_blank" rel="noopener">${esc(T(certificates.registerLink, lang))}${ICON.out}</a></p>
    </section>
  </aside>
</div>`;
}

/* ───────────── páginas ───────────── */

const BODIES = { home: homeBody, bio: bioBody, projects: projectsBody, certificates: certificatesBody };
const META = { home, bio, projects, certificates };

export function renderPage(id, lang, assets) {
  const other = lang === 'en' ? 'es' : 'en';
  return layout(
    {
      lang, pageId: id,
      title: T(META[id].title, lang),
      description: T(META[id].description, lang),
      path: pageUrl(id, lang),
      altPath: pageUrl(id, other),
      body: BODIES[id](lang),
    },
    assets
  );
}

export function renderNotFound(assets) {
  const body = `<section class="page-head wrap notfound">
  <div>
    <p class="label"><span class="n">404</span>Not found · No encontrada</p>
    <h1>${esc(ui.notFoundTitle.en)}</h1>
    <p class="page-lead">${esc(ui.notFoundText.en)} <span lang="es">${esc(ui.notFoundText.es)}</span></p>
    <p class="hero-links"><a class="go" href="/">${esc(ui.notFoundBack.en)}${ICON.arrow}</a><a class="go" href="/es/" lang="es">${esc(ui.notFoundBack.es)}${ICON.arrow}</a></p>
  </div>
</section>`;
  return layout({ lang: 'en', pageId: 'notfound', title: `404 · ${site.name}`, description: ui.notFoundText.en, path: '/404.html', altPath: '/es/', body }, assets)
    .replace('<meta name="author"', '<meta name="robots" content="noindex">\n<meta name="author"');
}

export function sitemap() {
  const urls = [];
  for (const p of pages) for (const lang of LANGS) urls.push(site.url + pageUrl(p.id, lang));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
}
