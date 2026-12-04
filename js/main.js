/* ==================================================================
   Tagore Sr. Sec. School — the only script on the page.
   Vanilla, no libraries, no telemetry.
   1. scroll progress + nav
   2. reveal-on-scroll
   3. cursor tilt (facility cards)
   4. gallery overlay — shows every pic in images/, no captions
   5. intro splash (once per session)
   6. admissions popup
   7. English / हिन्दी toggle
================================================================== */

(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- copy: English first, हिन्दी second ---------- */

  var T = {
    introName:   ['Tagore Sr. Sec. School', 'टैगोर सीनियर सेकंडरी स्कूल'],
    introMotoTr: ['Lead us from darkness to light', 'अंधकार से ज्योति की ओर'],
    introHint:   ['tap to skip', 'छोड़ने के लिए टैप कीजिए'],
    if1: ['Recognised by the Govt. of Haryana', 'हरियाणा सरकार द्वारा मान्यता प्राप्त'],
    if2: ['30+ years in the cantt', '30+ साल कैंट में'],
    if3: ['Board merit, year after year', 'हर साल बोर्ड में मेरिट'],
    if4: ['CCTV eyes on the campus', 'कैंपस पर CCTV की नज़र'],

    navSchool: ['The school', 'स्कूल'],
    navFac:    ['Facilities', 'सुविधाएँ'],
    navAlbum:  ['Gallery', 'गैलरी'],
    navPrin:   ['Principal', 'प्रिंसिपल'],
    navVisit:  ['Visit', 'पधारिए'],

    heroKick: ['Satrod Kalan Cantt · Haryana', 'सत्रोद कलां कैंट · हरियाणा'],
    heroT1:   ['Tagore', 'टैगोर'],
    heroT2:   ['Sr. Sec.', 'सीनियर सेकंडरी'],
    heroT3:   ['School', 'स्कूल'],
    heroCta1: ['See gallery', 'गैलरी देखिए'],
    heroCta2: ['WhatsApp the office', 'व्हाट्सएप पर संपर्क'],
    mq:       ['Tagore Sr. Sec. School ✦ Satrod Kalan Cantt ✦ Co-educational ✦ Recognised by the Govt. of Haryana ✦ ',
               'टैगोर सीनियर सेकंडरी स्कूल ✦ सत्रोद कलां कैंट ✦ को-एजुकेशनल ✦ हरियाणा सरकार द्वारा मान्यता प्राप्त ✦ '],

    aboutKick: ['01 — The school', '01 — स्कूल'],
    aboutTitle:['Plainly told.', 'सीधे शब्दों में।'],
    aboutP1:   ['Boys and girls learn together here, in a school the government recognises. Marks matter, sure — but the point is a child who is kind, curious and safe.',
                'यहाँ लड़के और लड़कियाँ साथ पढ़ते हैं — एक ऐसा स्कूल जिसे सरकार मान्यता देती है। नंबर ज़रूरी हैं, यह तय है — पर असल बात यह है कि बच्चा नेक रहे, जिज्ञासु रहे और सुरक्षित रहे।'],
    pull:      ['“A symbol of academic excellence.”', '“अकादमिक उत्कृष्टता का प्रतीक।”'],
    pullSrc:   ['— the school’s own words, on itself', '— स्कूल अपने बारे में, ख़ुद'],
    f1dt: ['Co-educational', 'को-एजुकेशनल'],
    f1dd: ['Boys and girls, one campus', 'लड़के और लड़कियाँ, एक कैंपस'],
    f2dt: ['Recognition', 'मान्यता'],
    f2dd: ['Govt. of Haryana, regd. 06096', 'हरियाणा सरकार, पंजी. 06096'],
    f3dt: ['Located at', 'पता'],
    f3dd: ['Satrod Kalan Cantt, Hisar, Haryana', 'सत्रोद कलां कैंट, हिसार, हरियाणा'],
    f5dt: ['Years', 'साल'],
    f5dd: ['30+ and counting', '30+ साल और चलते हुए'],
    f6dt: ['Board merit', 'बोर्ड मेरिट'],
    f6dd: ['Merit names, year after year', 'हर साल मेरिट के नाम'],
    scat1: ['The audience — function morning', 'हॉल की भीड़ — फ़ंक्शन की सुबह'],
    scat2: ['At the lamp table', 'दीप मेज़ पर'],

    bandKick:  ['The album', 'एल्बम'],
    bandTitle: ['Straight from the camera roll.', 'सीधे कैमरा रोल से।'],
    bandSub:   ['Every pic in the school album, exactly as the phones caught it — no captions, no dressing up.',
                'स्कूल एल्बम की हर तस्वीर, जैसा फ़ोन ने कैद किया — न कैप्शन, न सजावट।'],
    bandBtn:   ['See gallery', 'गैलरी देखिए'],
    galTitle:  ['The album', 'एल्बम'],

    facKick:  ['02 — Facilities', '02 — सुविधाएँ'],
    facTitle: ['The unglamorous list.', 'वो लिस्ट जो स्कूल चलाती है।'],
    facSub:   ['Kept, checked and written down — a school is also its maintenance list.',
               'बनाए रखी, जाँची और लिखी हुई — स्कूल सिर्फ़ कक्षाएँ नहीं होता।'],
    strip1: ['The office', 'ऑफ़िस'],
    strip2: ['The classroom block', 'कक्षा ब्लॉक'],
    strip3: ['The hall', 'हॉल'],
    f1t: ['Transport facility', 'ट्रांसपोर्ट सुविधा'],
    f1p: ['Far home? The school runs transport.', 'दूर घर है? स्कूल में ट्रांसपोर्ट है।'],
    f2t: ['Parent–teacher interaction', 'अभिभावक–शिक्षक संवाद'],
    f2p: ['Parents are welcome in the building, not just on phone.', 'अभिभावक फ़ोन पर नहीं — स्कूल में भी स्वागत हैं।'],
    f3t: ['Fire safety measures', 'अग्नि सुरक्षा उपाय'],
    f3p: ['The safety list is checked, not filed away.', 'सुरक्षा की लिस्ट फ़ाइल में दबी नहीं, जाँची जाती है।'],
    f4t: ['Well-equipped laboratories', 'सुसज्जित प्रयोगशालाएँ'],
    f4p: ['Science here is touched, not just read.', 'विज्ञान यहाँ किताब में नहीं, हाथ में पढ़ा जाता है।'],
    f5t: ['CCTV surveillance', 'सीसीटीवी निगरानी'],
    f5p: ['Cameras watch the campus while teachers watch the class.', 'कैमरे कैंपस पर नज़र रखते हैं, टीचर कक्षा पर।'],
    ctaT: ['Something missing?', 'कुछ छूट रह गया?'],
    ctaP: ['Write to the office. A human reads it.', 'ऑफ़िस को लिखिए — जवाब इंसान देता है।'],
    ctaB: ['Message us', 'संदेश भेजिए'],

    prinKick:  ['03 — The principal', '03 — प्रिंसिपल'],
    prinTitle: ['Know about the principal.', 'प्रिंसिपल को जानिए।'],
    prinSub:   ['Every question that reaches the office lands on the principal’s desk — admissions, meetings and matters of class.',
                'हर सवाल ऑफ़िस से होकर प्रिंसिपल की मेज़ तक आता है — दाख़िले, मुलाक़ात और कक्षा के मामले।'],
    prinP1:    ['Every big matter at Tagore and every small one lands on the principal’s desk — admissions, functions, a parent’s worry. All of it starts here.',
                'तागोर का हर बड़ा मामला और हर छोटा मामला प्रिंसिपल की मेज़ पर ही आता है — दाख़िले, फ़ंक्शन, अभिभावक की चिंता। सब यहीं से शुरू होता है।'],
    prinP2:    ['Rules and the timetable are decided here. Your question can go straight to the office number below.',
                'नियम और टाइम-टेबल — सब यहीं तय होते हैं। आपका सवाल सीधे नीचे दिए ऑफ़िस नंबर पर भेजिए।'],
    chipRole:  ['Role · Principal', 'पद · प्रिंसिपल'],
    chipConn:  ['Connect · Office / WhatsApp', 'कनेक्ट · ऑफ़िस / व्हाट्सएप'],
    prinCta:   ['Ask for a meeting', 'मीटिंग के लिए पूछिए'],
    prinCap:   ['On stage, function day', 'मंच पर, फ़ंक्शन के दिन'],

    visKick:  ['04 — Visit', '04 — पधारिए'],
    visTitle: ['Milte hain campus mein.', 'मिलते हैं कैंपस में।'],
    visSub:   ['One number for both — the office phone and WhatsApp are the same. Call or message, whichever is easier.',
               'दोनों के लिए एक ही नंबर — ऑफ़िस फ़ोन और व्हाट्सएप एक ही हैं। फ़ोन कीजिए या मैसेज, जो आसान हो।'],
    vlab1: ['Office', 'ऑफ़िस'],
    vlab2: ['WhatsApp', 'व्हाट्सएप'],
    vlab3: ['Address', 'पता'],
    vlab4: ['Recognition', 'मान्यता'],
    vaddr: ['Tagore Sr. Sec. School, Satrod Kalan Cantt, Hisar, Haryana',
            'टैगोर सीनियर सेकंडरी स्कूल, सत्रोद कलां कैंट, हिसार, हरियाणा'],
    vrec:  ['Govt. of Haryana — regd. 06096, as on the school banner',
            'हरियाणा सरकार — पंजी. 06096, स्कूल के बैनर के अनुसार'],
    dirRole:['Principal — Tagore Sr. Sec. School', 'प्रिंसिपल — टैगोर सीनियर सेकंडरी स्कूल'],
    mapNote:['The pin: Satrod Kalan, Hisar — the locality the school’s own banner names.',
             'पिन: सत्रोद कलां, हिसार — वही इलाक़ा जो स्कूल के बैनर पर लिखा है।'],

    admTitle: ['Admissions open for 2027–28!', '2027–28 के दाख़िले खुले हैं!'],
    admP:     ['Message us on WhatsApp — a human replies.', 'व्हाट्सएप पर मैसेज कीजिए — जवाब इंसान देता है।'],
    admBtn:   ['Ask about admissions', 'दाख़िले के लिए पूछिए'],
    admStk:   ['Admissions 27–28 open', 'दाख़िले 27–28 खुले'],

    ft1h: ['The school', 'स्कूल'],
    ft2h: ['Walk through', 'घूमिए'],
    ft3h: ['Office', 'ऑफ़िस'],
    ft1p: ['Tagore Sr. Sec. School, Satrod Kalan Cantt, Hisar (Haryana). Co-educational. Recognised by the Govt. of Haryana.',
           'टैगोर सीनियर सेकंडरी स्कूल, सत्रोद कलां कैंट, हिसार (हरियाणा)। को-एजुकेशनल। हरियाणा सरकार द्वारा मान्यता प्राप्त।'],
    ftl1: ['The school', 'स्कूल'],
    ftl2: ['Facilities', 'सुविधाएँ'],
    ftl3: ['Gallery', 'गैलरी'],
    ftl4: ['Principal', 'प्रिंसिपल'],
    ftop: ['Back to top ↑', 'ऊपर लौटिए ↑']
  };

  var lang = 'en';
  try { lang = localStorage.getItem('tssLang') === 'hi' ? 'hi' : 'en'; } catch (e) {}

  var galCountEl = null;
  var galLen = 0;

  function applyLang(next) {
    lang = next;
    try { localStorage.setItem('tssLang', lang); } catch (e) {}
    document.documentElement.lang = lang;
    var i = lang === 'hi' ? 1 : 0;

    $$('[data-i18n]').forEach(function (el) {
      var v = T[el.getAttribute('data-i18n')];
      if (v) el.textContent = v[i];
    });

    var btn = $('#langBtn');
    if (btn) btn.textContent = lang === 'hi' ? 'EN' : 'हिन्दी';

    if (galCountEl && galLen) {
      galCountEl.textContent = galLen + (lang === 'hi' ? ' तस्वीरें' : ' photos');
    }
  }

  var langBtn = $('#langBtn');
  if (langBtn) langBtn.addEventListener('click', function () {
    applyLang(lang === 'hi' ? 'en' : 'hi');
  });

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

  var parallaxEls = $$('[data-par]');
  function parallax(y) {
    if (reduced || !parallaxEls.length) return;
    if (y > window.innerHeight * 1.4) return;
    parallaxEls.forEach(function (el) {
      var sp = parseFloat(el.getAttribute('data-par')) || 0;
      el.style.translate = '0 ' + (y * sp).toFixed(1) + 'px';
    });
  }

  /* ---------- 4. gallery overlay ---------- */

  /* used when the server doesn't list directories */
  var GAL_FALLBACK = [
    'building.jpg', 'all.JPG', 'ground.JPG', 'tech.JPG', 'IMG_2223.JPG',
    'IMG_2415.JPG', 'IMG_2562.JPG', 'IMG_2565.JPG', 'IMG_2584.JPG',
    'IMG_2602.JPG', 'IMG_2351.JPG', 'IMG_2531.JPG', 'IMG_2170.JPG'
  ];

  var gal = $('#gal');
  var galGrid = $('#galGrid');
  var galX = $('#galX');
  galCountEl = $('#galCount');

  var galList = [];
  var liteIdx = 0;

  function galRender(list) {
    /* building first, then whatever the folder holds */
    list = list.slice();
    if (list.indexOf('building.jpg') > 0) {
      list.unshift(list.splice(list.indexOf('building.jpg'), 1)[0]);
    }
    galList = list;
    galLen = list.length;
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
    applyLang(lang);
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
    if (!galLen) galLoad(galRender);
    gal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (galX) galX.focus();
  }
  function galClose() {
    if (!gal) return;
    gal.classList.remove('open');
    document.body.style.overflow = '';
  }

  $$('[data-gal]').forEach(function (b) {
    b.addEventListener('click', galOpen);
  });
  if (galX) galX.addEventListener('click', galClose);

  /* lightbox: click any gallery pic -> full screen */
  var lite = $('#lite');
  var liteImg = $('#liteImg');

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
    document.body.style.overflow = gal && gal.classList.contains('open') ? 'hidden' : '';
  }

  var liteX = $('#liteX');
  var litePrev = $('#litePrev');
  var liteNext = $('#liteNext');
  if (liteX) liteX.addEventListener('click', liteClose);
  if (litePrev) litePrev.addEventListener('click', function () { liteStep(-1); });
  if (liteNext) liteNext.addEventListener('click', function () { liteStep(1); });
  if (lite) lite.addEventListener('click', function (e) { if (e.target === lite) liteClose(); });

  /* ---------- 5. intro splash ---------- */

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
    if (introDone) {
      if (intro.parentNode) intro.parentNode.removeChild(intro);
      scheduleAdm();
    } else {
      intro.addEventListener('click', dismissIntro);
      setTimeout(dismissIntro, 3500);
      /* failsafe: if timers get throttled (background tab / iframe),
         the CSS animation still lifts it — but force-remove anyway */
      setTimeout(dismissIntro, 5300);
    }
  } else {
    scheduleAdm();
  }

  /* ---------- 6. admissions popup ---------- */

  var adm = $('#adm');
  var admShown = false;

  function showAdm() {
    if (!adm || admShown) return;
    admShown = true;
    adm.classList.add('open');
    try { sessionStorage.setItem('tssAdm', '1'); } catch (e) {}
    var x = $('#admX');
    if (x) x.focus();
  }
  function hideAdm() {
    if (!adm) return;
    adm.classList.remove('open');
  }
  function scheduleAdm() {
    var seen = false;
    try { seen = sessionStorage.getItem('tssAdm') === '1'; } catch (e) {}
    if (!seen) setTimeout(showAdm, 700);
  }

  var admX = $('#admX');
  var admSticker = $('#admSticker');
  if (admX) admX.addEventListener('click', hideAdm);
  if (admSticker) admSticker.addEventListener('click', showAdm);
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

  /* ---------- 7. boot ---------- */

  applyLang(lang);
  onScroll();
})();