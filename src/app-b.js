/* Versión B: la línea de tiempo de la portada como mando.
   Al mover el mando (o pasar el ratón por el gráfico) la lectura dice en qué
   andaba en esa fecha. Sin JavaScript se queda fija en «hoy», que ya viene escrito. */
(function () {
  'use strict';
  var scrub = document.querySelector('.scrub');
  if (!scrub) return;
  var tl = scrub.querySelector('.tl--scrub');
  var range = scrub.querySelector('.scrub-range');
  var head = tl && tl.querySelector('.tl-playhead');
  if (!tl || !range || !head) return;

  var from = parseFloat(tl.dataset.from), to = parseFloat(tl.dataset.to), now = parseFloat(tl.dataset.now);
  var months = JSON.parse(scrub.dataset.months);
  var whenEl = scrub.querySelector('.scrub-when');
  var itemsEl = scrub.querySelector('.scrub-items');
  var placeEl = scrub.querySelector('.scrub-place b');
  var track = tl.querySelector('.tl-lane .tl-track');
  var bars = Array.prototype.slice.call(tl.querySelectorAll('.tl-bar'));
  var marks = Array.prototype.slice.call(tl.querySelectorAll('.tl-ms'));
  var places = Array.prototype.slice.call(tl.querySelectorAll('.tl-place'));
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var last = '';

  function label(t) {
    var y = Math.floor(t + 1e-4);
    var m = Math.min(11, Math.max(0, Math.floor((t - y) * 12 + 1e-3)));
    return months[m] + ' ' + y;
  }
  function row(lane, text, kind) {
    var li = document.createElement('li');
    if (lane) li.dataset.lane = lane;
    if (kind === 'ms') li.dataset.ms = '1';
    if (kind === 'none') li.className = 'is-none';
    li.appendChild(document.createElement('i'));
    var s = document.createElement('span');
    s.textContent = text;
    li.appendChild(s);
    return li;
  }
  function render(t) {
    t = Math.max(from, Math.min(now, t));
    head.style.setProperty('--x', ((t - from) / (to - from)).toFixed(4));
    var atNow = t >= now - 0.045;
    var when = atNow ? scrub.dataset.now : label(t);
    whenEl.textContent = when;
    whenEl.classList.toggle('is-now', atNow);

    var on = [], key = when;
    bars.forEach(function (b) {
      var active = parseFloat(b.dataset.a) <= t + 0.02 && parseFloat(b.dataset.b) >= t - 0.02;
      b.classList.toggle('is-active', active);
      if (active) { on.push(row(b.dataset.lane, (b.dataset.role ? b.dataset.role + ' · ' : '') + b.dataset.tip)); key += '|' + b.dataset.id; }
    });
    marks.forEach(function (m) {
      var active = Math.abs(parseFloat(m.dataset.at) - t) < 0.13;
      m.classList.toggle('is-active', active);
      if (active) { on.push(row(m.dataset.lane, m.dataset.tip, 'ms')); key += '|' + m.dataset.id; }
    });
    if (key !== last) {
      last = key;
      itemsEl.textContent = '';
      if (!on.length) on.push(row('', scrub.dataset.between, 'none'));
      on.forEach(function (li) { itemsEl.appendChild(li); });
    }
    for (var i = 0; i < places.length; i++) {
      if (parseFloat(places[i].dataset.a) <= t + 0.02 && parseFloat(places[i].dataset.b) >= t - 0.06) placeEl.textContent = places[i].textContent;
    }
    range.setAttribute('aria-valuetext', when + (on.length ? ': ' + on.map(function (li) { return li.textContent; }).join(', ') : ''));
  }
  function go(t, scrubbing) {
    range.value = t;
    tl.classList.toggle('is-scrubbing', !!scrubbing && t < now - 0.045);
    render(t);
  }

  /* el mando */
  range.addEventListener('input', function () { tl.classList.remove('is-easing'); go(parseFloat(range.value), true); });

  /* el ratón sobre el gráfico */
  var hovering = false;
  tl.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse' || running) return;
    var r = track.getBoundingClientRect();
    if (e.clientX < r.left - 4) return;
    hovering = true;
    tl.classList.remove('is-easing');
    go(from + ((e.clientX - r.left) / r.width) * (to - from), true);
  });
  tl.addEventListener('pointerleave', function (e) {
    if (e.pointerType !== 'mouse' || !hovering) return;
    hovering = false;
    tl.classList.add('is-easing');
    go(now, false);
  });

  /* el único momento animado: al cargar, el cabezal recorre los quince años */
  var running = false;
  function sweep() {
    running = true;
    var t0 = performance.now(), dur = 1300;
    (function frame(ts) {
      var k = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      render(from + (now - from) * e);
      if (k < 1) requestAnimationFrame(frame);
      else { running = false; go(now, false); }
    })(t0);
  }
  if (reduced) go(now, false);
  else sweep();
})();

/* Ejemplo de sprint review: al pasar por un tramo o por su fila se destaca la pareja y sale su dato. */
(function () {
  'use strict';
  var sr = document.querySelector('.sprint');
  if (!sr) return;
  var tip = document.createElement('div');
  tip.className = 'tl-tip';
  tip.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tip);
  function on(k, seg) {
    sr.classList.add('is-hover');
    Array.prototype.forEach.call(sr.querySelectorAll('[data-k]'), function (el) { el.classList.toggle('is-on', el.dataset.k === k); });
    if (!seg) { tip.classList.remove('is-on'); return; }
    tip.textContent = '';
    var b = document.createElement('b'); b.textContent = seg.dataset.tip;
    var s = document.createElement('span'); s.textContent = seg.dataset.when;
    tip.appendChild(b); tip.appendChild(s);
    tip.classList.add('is-on');
    var r = seg.getBoundingClientRect();
    tip.style.left = Math.min(Math.max(8, r.left + r.width / 2 - tip.offsetWidth / 2), window.innerWidth - tip.offsetWidth - 8) + 'px';
    tip.style.top = (r.top - tip.offsetHeight - 10) + 'px';
  }
  function off() {
    sr.classList.remove('is-hover');
    tip.classList.remove('is-on');
    Array.prototype.forEach.call(sr.querySelectorAll('.is-on'), function (el) { el.classList.remove('is-on'); });
  }
  Array.prototype.forEach.call(sr.querySelectorAll('.sr-seg'), function (seg) {
    seg.addEventListener('pointerenter', function () { on(seg.dataset.k, seg); });
    seg.addEventListener('pointerleave', off);
  });
  Array.prototype.forEach.call(sr.querySelectorAll('.sr-rows li'), function (li) {
    li.addEventListener('pointerenter', function () { on(li.dataset.k, null); });
    li.addEventListener('pointerleave', off);
  });
  window.addEventListener('scroll', off, { passive: true });
})();

/* Las tiras de fotos y vídeos de Proyectos avanzan solas hasta el final y vuelven.
   Se paran con el ratón encima, con el foco dentro, al tocarlas, fuera de pantalla, con un vídeo
   en marcha y con el botón. Con «reducir movimiento» no arrancan solas: se ponen en marcha con el botón. */
(function () {
  'use strict';
  var strips = document.querySelectorAll('.talk-photos, .shelf');
  if (!strips.length || !('IntersectionObserver' in window)) return;
  var es = document.documentElement.lang === 'es';
  var T = es ? { stop: 'Parar', go: 'Mover', stopL: 'Parar el carrusel', goL: 'Poner en marcha el carrusel' }
    : { stop: 'Pause', go: 'Play', stopL: 'Pause the carousel', goL: 'Play the carousel' };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ICO = {
    stop: '<path d="M8 5v14M16 5v14"/>',
    go: '<path d="M8 5.5v13l11-6.5z"/>'
  };
  Array.prototype.forEach.call(strips, function (s) {
    var on = !reduced, seen = false, hover = false, dir = 1, pos = 0, hold = 0, last = 0, raf = 0;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'strip-btn';
    s.insertAdjacentElement('afterend', btn);

    function max() { return s.scrollWidth - s.clientWidth; }
    function paint() {
      btn.innerHTML = '<svg class="ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (on ? ICO.stop : ICO.go) + '</svg><span>' + (on ? T.stop : T.go) + '</span>';
      btn.setAttribute('aria-label', on ? T.stopL : T.goL);
      btn.hidden = max() < 8;
    }
    function busy() { return hover || s.contains(document.activeElement) || !!s.querySelector('iframe'); }
    function frame(ts) {
      raf = 0;
      if (!on || !seen) { s.classList.remove('is-moving'); return; }
      var dt = Math.min(50, ts - last);
      last = ts;
      if (busy()) { hold = Math.max(hold, ts + 600); }
      if (ts < hold) { s.classList.remove('is-moving'); pos = s.scrollLeft; }
      else {
        s.classList.add('is-moving');
        pos += dir * dt * (dir > 0 ? 0.055 : 0.11);
        var m = max();
        if (pos >= m) { pos = m; dir = -1; hold = ts + 1600; }
        else if (pos <= 0) { pos = 0; dir = 1; hold = ts + 1600; }
        s.scrollLeft = pos;
      }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!raf && on && seen) { last = performance.now(); pos = s.scrollLeft; raf = requestAnimationFrame(frame); } }
    function touched() { hold = performance.now() + 5000; }

    s.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
    s.addEventListener('pointerleave', function () { hover = false; });
    ['pointerdown', 'touchstart', 'touchmove', 'wheel'].forEach(function (n) { s.addEventListener(n, touched, { passive: true }); });
    btn.addEventListener('click', function () { on = !on; hold = 0; paint(); if (on) start(); else s.classList.remove('is-moving'); });
    window.addEventListener('resize', paint);
    new IntersectionObserver(function (en) {
      seen = en[en.length - 1].isIntersecting;
      if (seen) { hold = Math.max(hold, performance.now() + 900); paint(); start(); }
    }, { threshold: 0.35 }).observe(s);
    paint();
  });
})();
