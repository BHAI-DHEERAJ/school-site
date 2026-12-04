/* ==================================================================
   Tagore Sr. Sec. School — the only script on the page.
   Vanilla, no libraries, no telemetry, no translations.
   1. scroll progress + nav
   2. reveal-on-scroll
   3. gallery overlay — every pic in images/, no captions
   4. lightbox — click a pic, full screen
   5. intro splash — plays on every visit
   6. admissions popup
================================================================== */

(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. progress bar + nav ---------- */

  var progress = $('#progress');
  var nav = $('#nav');

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var y = window.scrollY || doc.scrollTop;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (nav) nav.classList.toggle('scrolled', y > 12);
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

  /* ---------- 3. gallery overlay ---------- */

  /* used when the server doesn't list directories */
  var GAL_FALLBACK = [
    'building.jpg', 'all.JPG', 'ground.JPG', 'tech.JPG', 'IMG_2223.JPG',
    'IMG_2415.JPG', 'IMG_2562.JPG', 'IMG_2565.JPG', 'IMG_2584.JPG',
    'IMG_2602.JPG', 'IMG_2351.JPG', 'IMG_2531.JPG', 'IMG_2170.JPG'
  ];

  var gal = $('#gal');
  var galGrid = $('#galGrid');
  var galX = $('#galX');
  var galCountEl = $('#galCount');
  var galList = [];

  function galRender(list) {
    /* building first, then whatever the folder holds */
    list = list.slice();
    if (list.indexOf('building.jpg') > 0) {
      list.unshift(list.splice(list.indexOf('building.jpg'), 1)[0]);
    }
    galList = list;
    if (galCountEl) galCountEl.textContent = list.length + ' photos';
    if (galGrid) {
      galGrid.innerHTML = '';
      list.forEach(function (name, i) {
        var fig = document.createElement('figure');
        fig.className = 'gal-item';
        fig.style.setProperty('--i', String(i));
        fig.style.setProperty('--tilt', (Math.random() * 3 - 1.5).toFixed(2) + 'deg');
        var img = document.createElement('img');
        img.src = 'images/' + name;
        img.alt = '';
        img.loading = 'lazy';
        fig.appendChild(img);
        fig.addEventListener('click', function () { openLite(i); });
        galGrid.appendChild(fig);
      });
    }
  }

  function galLoad(cb) {
    fetch('images/')
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var re = /href="([^"?]+)"/g, m, out = [];
        while ((m = re.exec(html)) !== null) {
          if (/\.(jpe?g|png)$/i.test(m[1])) out.push(m[1]);
        }
        cb(out.length > 2 ? out : GAL_FALLBACK);
      })
      .catch(function () { cb(GAL_FALLBACK); });
  }

  function galOpen() {
    if (!gal) return;
    if (!galList.length) galLoad(galRender);
    gal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (galX) galX.focus();
  }
  function galClose() {
    if (!gal) return;
    gal.classList.remove('open');
    if (!lite.classList.contains('open')) document.body.style.overflow = '';
  }

  $$('[data-gal]').forEach(function (b) {
    b.addEventListener('click', galOpen);
  });
  if (galX) galX.addEventListener('click', galClose);

  /* ---------- 4. lightbox ---------- */

  var lite = $('#lite');
  var liteImg = $('#liteImg');
  var liteIdx = 0;

  function openLite(i) {
    if (!lite || !galList.length) return;
    liteIdx = (i + galList.length) % galList.length;
    liteImg.src = 'images/' + galList[liteIdx];
    lite.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function liteStep(d) {
    if (!lite || !galList.length) return;
    openLite(liteIdx + d);
  }
  function liteClose() {
    if (!lite) return;
    lite.classList.remove('open');
    if (!gal.classList.contains('open')) document.body.style.overflow = '';
  }

  var liteX = $('#liteX');
  var litePrev = $('#litePrev');
  var liteNext = $('#liteNext');
  if (liteX) liteX.addEventListener('click', liteClose);
  if (litePrev) litePrev.addEventListener('click', function () { liteStep(-1); });
  if (liteNext) liteNext.addEventListener('click', function () { liteStep(1); });
  if (lite) lite.addEventListener('click', function (e) { if (e.target === lite) liteClose(); });

  /* ---------- 5. intro splash (every visit) ---------- */

  var intro = $('#intro');
  var introDone = false;

  function dismissIntro() {
    if (introDone) return;
    introDone = true;
    if (intro) {
      intro.classList.add('out');
      intro.setAttribute('aria-hidden', 'true');
      setTimeout(function () { if (intro.parentNode) intro.parentNode.removeChild(intro); }, 800);
    }
    scheduleAdm();
  }

  if (intro) {
    intro.addEventListener('click', dismissIntro);
    setTimeout(dismissIntro, 3500);
    /* failsafe: if timers get throttled (background tab / iframe),
       the CSS animation still lifts it — but force-remove anyway */
    setTimeout(dismissIntro, 5300);
  } else {
    scheduleAdm();
  }

  /* ---------- 6. admissions popup ---------- */

  var adm = $('#adm');
  var admShown = false;
  var admLaterTimer = null;

  function openAdm() {
    if (!adm) return;
    adm.classList.add('open');
    try { sessionStorage.setItem('tssAdm', '1'); } catch (e) {}
    var x = $('#admX');
    if (x) x.focus();
    /* the in-card Close button shows up after two seconds */
    clearTimeout(admLaterTimer);
    admLaterTimer = setTimeout(function () { adm.classList.add('show-later'); }, 2000);
  }
  function hideAdm() {
    if (!adm) return;
    adm.classList.remove('open');
    adm.classList.remove('show-later');
    clearTimeout(admLaterTimer);
  }
  function scheduleAdm() {
    var seen = false;
    try { seen = sessionStorage.getItem('tssAdm') === '1'; } catch (e) {}
    if (!seen) setTimeout(openAdm, 700);
  }

  var admX = $('#admX');
  var admSticker = $('#admSticker');
  var admLater = $('#admLater');
  if (admX) admX.addEventListener('click', hideAdm);
  if (admLater) admLater.addEventListener('click', hideAdm);
  if (admSticker) admSticker.addEventListener('click', openAdm);
  if (adm) adm.addEventListener('click', function (e) { if (e.target === adm) hideAdm(); });

  document.addEventListener('keydown', function (e) {
    if (lite && lite.classList.contains('open')) {
      if (e.key === 'Escape') liteClose();
      if (e.key === 'ArrowLeft') liteStep(-1);
      if (e.key === 'ArrowRight') liteStep(1);
      return;
    }
    if (e.key !== 'Escape') return;
    if (gal && gal.classList.contains('open')) galClose();
    else if (adm && adm.classList.contains('open')) hideAdm();
    else if (intro && !introDone) dismissIntro();
  });

  /* ---------- boot ---------- */

  onScroll();
})();