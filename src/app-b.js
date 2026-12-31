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
