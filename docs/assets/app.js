/* Interacciones de la web. Sin dependencias. Todo es mejora progresiva:
   sin JavaScript la web se lee entera igual. */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── tema claro / oscuro ── */
  var themeBtn = $('.js-theme');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ── menú (el índice de la charla) ── */
  var menuBtn = $('.js-menu');
  var agenda = $('#agenda');
  function setMenu(open) {
    if (!menuBtn || !agenda) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    agenda.hidden = !open;
    doc.body.style.overflow = open ? 'hidden' : '';
  }
  if (menuBtn && agenda) {
    menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
    agenda.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    matchMedia('(min-width: 900px)').addEventListener('change', function () { setMenu(false); });
  }

  /* ── correo: se monta aquí para que no esté escrito en el HTML ── */
  $$('.js-mail').forEach(function (a) {
    var addr = a.dataset.u + '@' + a.dataset.d;
    var subject = a.dataset.subject ? '?subject=' + encodeURIComponent(a.dataset.subject) : '';
    a.href = 'mailto:' + addr + subject;
    a.removeAttribute('target');
    var text = $('.js-mail-text', a);
    if (text) text.textContent = addr;
  });
  $$('.js-copy').forEach(function (btn) {
    var a = $('.js-mail', btn.parentNode);
    if (!a || !navigator.clipboard) return;
    btn.hidden = false;
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(a.dataset.u + '@' + a.dataset.d).then(function () {
        var span = $('span', btn);
        var old = span.textContent;
        btn.classList.add('is-done');
        span.textContent = btn.dataset.copied;
        setTimeout(function () { btn.classList.remove('is-done'); span.textContent = old; }, 1800);
      });
    });
  });

  /* ── visor (certificados y vídeos pequeños) ── */
  var box;
  function openBox(node) {
    if (!box) {
      box = doc.createElement('dialog');
      box.className = 'lightbox';
      box.innerHTML = '<div class="lightbox-body"></div><button class="lightbox-close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
      doc.body.appendChild(box);
      box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.lightbox-close')) box.close(); });
      box.addEventListener('close', function () { $('.lightbox-body', box).innerHTML = ''; });
    }
    var body = $('.lightbox-body', box);
    body.innerHTML = '';
    body.appendChild(node);
    if (box.showModal) box.showModal(); else box.setAttribute('open', '');
  }
  function player(id, title) {
    var f = doc.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    f.title = title || 'Video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    return f;
  }
  $$('.js-zoom').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = new Image();
      img.src = btn.dataset.full;
      img.alt = btn.dataset.alt || '';
      openBox(img);
    });
  });
  $$('.video').forEach(function (fig) {
    var btn = $('.video-btn', fig);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var f = player(fig.dataset.yt, fig.dataset.title);
      if (fig.classList.contains('video--small')) openBox(f);
      else btn.replaceWith(f);
    });
  });

  /* ── aparición al bajar ── */
  var reveals = $$('.reveal');
  if (reveals.length && 'IntersectionObserver' in window && !reduced) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ── línea de tiempo: etiqueta flotante ── */
  var tip;
  function showTip(el) {
    if (!tip) { tip = doc.createElement('div'); tip.className = 'tl-tip'; tip.setAttribute('aria-hidden', 'true'); doc.body.appendChild(tip); }
    tip.innerHTML = '';
    var b = doc.createElement('b'); b.textContent = el.dataset.tip;
    var s = doc.createElement('span'); s.textContent = el.dataset.when;
    tip.appendChild(b); tip.appendChild(s);
    var r = el.getBoundingClientRect();
    tip.classList.add('is-on');
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    var y = r.top - h - 8;
    if (y < 8) y = r.bottom + 8;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }
  function hideTip() { if (tip) tip.classList.remove('is-on'); }
  $$('.tl-bar, .tl-ms').forEach(function (el) {
    el.addEventListener('mouseenter', function () { showTip(el); });
    el.addEventListener('focus', function () { showTip(el); });
    el.addEventListener('mouseleave', hideTip);
    el.addEventListener('blur', hideTip);
  });
  window.addEventListener('scroll', hideTip, { passive: true });

  /* ── biografía: el cabezal sigue al capítulo que se está leyendo ── */
  var tl = $('.tl--full');
  var chapters = $$('.chapter');
  if (tl && chapters.length) {
    var from = parseFloat(tl.dataset.from), to = parseFloat(tl.dataset.to);
    var head = $('.tl-playhead', tl);
    var yearEl = $('.tl-readout-year');
    var titleEl = $('.tl-readout-title');
    var marks = $$('.tl-bar, .tl-ms', tl);
    var current = null;
    var setChapter = function (ch) {
      if (ch === current) return;
      current = ch;
      chapters.forEach(function (c) { c.classList.toggle('is-current', c === ch); });
      var ids = (ch.dataset.bars || '').split(' ').filter(Boolean);
      tl.classList.toggle('has-active', ids.length > 0);
      marks.forEach(function (m) { m.classList.toggle('is-active', ids.indexOf(m.dataset.id) !== -1); });
      var at = parseFloat(ch.dataset.at);
      if (head) head.style.setProperty('--x', Math.min(1, Math.max(0, (at - from) / (to - from))).toFixed(4));
      if (yearEl) yearEl.textContent = ch.dataset.years;
      if (titleEl) titleEl.textContent = ch.dataset.title;
    };
    var pick = function () {
      var sticky = $('.tl-sticky');
      var line = (sticky ? sticky.getBoundingClientRect().bottom : 0) + (window.innerHeight - (sticky ? sticky.getBoundingClientRect().bottom : 0)) * 0.3;
      var best = chapters[0];
      for (var i = 0; i < chapters.length; i++) {
        if (chapters[i].getBoundingClientRect().top <= line) best = chapters[i];
      }
      setChapter(best);
    };
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { pick(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', pick);
    pick();
  }

  /* ── un guiño: ↑ ↑ ↓ ↓ ← → ← → B A ── */
  var code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  var pos = 0;
  var toast = $('.toast');
  doc.addEventListener('keydown', function (e) {
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = k === code[pos] ? pos + 1 : (k === code[0] ? 1 : 0);
    if (pos === code.length && toast) {
      pos = 0;
      toast.textContent = toast.dataset.cheat;
      toast.hidden = false;
      setTimeout(function () { toast.hidden = true; }, 4200);
    }
  });
})();
