/* ==================================================================
   Tagore Sr. Sec. School — the only script on the page.
   Vanilla, ~200 lines, no libraries, no jQuery, no telemetry.
   1. scroll progress + nav state
   2. reveal-on-scroll
   3. cursor tilt (facility cards)
   4. hero 3D scene + sticker parallax
   5. the album: a draggable 3D ring of photo plates
================================================================== */

(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- 1. progress bar + nav ---------- */

  var progress = $('#progress');
  var nav = $('#nav');

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var y = window.scrollY || doc.scrollTop;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (nav) nav.classList.toggle('scrolled', y > 12);
    parallax(y);
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () { onScroll(); ticking = false; });
    }
  }, { passive: true });

  var burger = $('#burger');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 2. reveal on scroll ---------- */

  var revealables = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 3. cursor tilt ---------- */

  if (finePointer && !reduced) {
    $$('[data-tilt]').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ry', (px * 9).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-py * 9).toFixed(2) + 'deg');
        el.style.setProperty('--mx', ((px + 0.5) * 100).toFixed(1) + '%');
        el.style.setProperty('--my', ((py + 0.5) * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', function () {
        el.style.setProperty('--ry', '0deg');
        el.style.setProperty('--rx', '0deg');
      });
    });
  }

  /* ---------- 4. hero scene ---------- */

  var scene = $('#heroScene');
  var heroGrid = $('#heroGrid');
  var sceneRaf = null;
  var sceneTarget = { x: 0, y: 0 };
  var sceneNow = { x: 0, y: 0 };

  function sceneLoop() {
    sceneNow.x += (sceneTarget.x - sceneNow.x) * 0.08;
    sceneNow.y += (sceneTarget.y - sceneNow.y) * 0.08;
    if (heroGrid) {
      heroGrid.style.transform =
        'rotateX(' + sceneNow.x.toFixed(3) + 'deg) rotateY(' + sceneNow.y.toFixed(3) + 'deg)';
    }
    if (Math.abs(sceneTarget.x - sceneNow.x) > 0.01 || Math.abs(sceneTarget.y - sceneNow.y) > 0.01) {
      sceneRaf = requestAnimationFrame(sceneLoop);
    } else {
      sceneRaf = null;
    }
  }

  if (scene && heroGrid && finePointer && !reduced) {
    scene.addEventListener('pointermove', function (e) {
      var r = scene.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      sceneTarget.y = px * 6;      // left-right
      sceneTarget.x = -py * 4;     // up-down
      if (!sceneRaf) sceneRaf = requestAnimationFrame(sceneLoop);
    });
    scene.addEventListener('pointerleave', function () {
      sceneTarget.x = 0;
      sceneTarget.y = 0;
      if (!sceneRaf) sceneRaf = requestAnimationFrame(sceneLoop);
    });
  }

  /* sticker / ghost parallax on scroll */
  var parallaxEls = $$('[data-par]');
  function parallax(y) {
    if (reduced || !parallaxEls.length) return;
    if (y > window.innerHeight * 1.4) return;   // only while the hero is near
    parallaxEls.forEach(function (el) {
      var sp = parseFloat(el.getAttribute('data-par')) || 0;
      el.style.translate = '0 ' + (y * sp).toFixed(1) + 'px';
    });
  }

  /* ---------- 5. the album ring ---------- */

  var carousel = $('#carousel');
  if (carousel) {
    var ring = $('.ring', carousel);
    var plates = $$('.plate', ring);
    var capEl = $('#carCap');
    var countEl = $('#carCount');
    var n = plates.length;
    var step = 360 / n;
    var radius = 0;
    var angle = 0;
    var target = 0;
    var current = -1;
    var dragging = false;
    var dragStartX = 0;
    var dragStartTarget = 0;
    var ringRaf = null;

    function pad(x) { return (x < 10 ? '0' : '') + x; }

    function layout() {
      var w = plates[0].offsetWidth || 260;
      radius = (w / 2) / Math.tan(Math.PI / n) + w * 0.55;
      plates.forEach(function (p, i) {
        p.style.transform = 'rotateY(' + (i * step).toFixed(2) + 'deg) translateZ(' + radius.toFixed(1) + 'px)';
      });
    }

    function setActive(i) {
      if (i === current) return;
      current = i;
      plates.forEach(function (p, k) { p.classList.toggle('active', k === i); });
      var cap = plates[i].getAttribute('data-cap') || '';
      if (capEl) capEl.textContent = cap;
      if (countEl) countEl.textContent = pad(i + 1) + ' / ' + pad(n);
    }

    function ringLoop() {
      angle += (target - angle) * 0.12;
      if (Math.abs(target - angle) < 0.002) angle = target;
      ring.style.transform = 'rotateY(' + angle.toFixed(3) + 'deg)';
      var idx = ((Math.round(-angle / step)) % n + n) % n;
      setActive(idx);
      if (dragging || Math.abs(target - angle) > 0.002) {
        ringRaf = requestAnimationFrame(ringLoop);
      } else {
        ringRaf = null;
      }
    }

    function kick() {
      if (!ringRaf) ringRaf = requestAnimationFrame(ringLoop);
    }

    function snap() {
      target = Math.round(target / step) * step;
      kick();
    }

    carousel.addEventListener('pointerdown', function (e) {
      dragging = true;
      dragStartX = e.clientX;
      dragStartTarget = target;
      carousel.classList.add('dragging');
      try { carousel.setPointerCapture(e.pointerId); } catch (err) { /* old browser */ }
    });

    carousel.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      target = dragStartTarget + (e.clientX - dragStartX) * 0.28;
      kick();
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      carousel.classList.remove('dragging');
      snap();
    }
    carousel.addEventListener('pointerup', endDrag);
    carousel.addEventListener('pointercancel', endDrag);

    $$('.plate img', carousel).forEach(function (img) {
      img.addEventListener('dragstart', function (e) { e.preventDefault(); });
      img.setAttribute('draggable', 'false');
    });

    var prev = $('#carPrev');
    var next = $('#carNext');
    /* the ring spins one way, the counter the other: pulling the ring
       toward "next" means rotating it negative, hence the signs below */
    if (prev) prev.addEventListener('click', function () { target += step; snap(); kick(); });
    if (next) next.addEventListener('click', function () { target -= step; snap(); kick(); });

    carousel.setAttribute('tabindex', '0');
    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft')  { target += step; snap(); kick(); e.preventDefault(); }
      if (e.key === 'ArrowRight') { target -= step; snap(); kick(); e.preventDefault(); }
    });

    window.addEventListener('resize', function () { layout(); kick(); });

    layout();
    setActive(0);
    kick();
  }

  /* ---------- footer year ---------- */
  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  onScroll();
})();