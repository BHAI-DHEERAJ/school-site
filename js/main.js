/* ==================================================================
   Tagore Sr. Sec. School — the only script on the page.
   Vanilla, no libraries, no telemetry.
   1. scroll progress + nav
   2. reveal-on-scroll
   3. cursor tilt (facility cards)
   4. hero 3D scene + sticker parallax
   5. the album: a draggable 3D ring of photo plates
   6. intro splash (once per session)
   7. admissions popup
   8. English / हिन्दी toggle
================================================================== */

(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- copy: English first, हिन्दी second ---------- */

  var T = {
    introName:     ['Tagore Sr. Sec. School', 'टैगोर सीनियर सेकंडरी स्कूल'],
    introMotoTr:   ['Lead us from darkness to light', 'अंधकार से ज्योति की ओर'],

    navSchool: ['The school', 'स्कूल'],
    navFac:    ['Facilities', 'सुविधाएँ'],
    navAlbum:  ['Album', 'एल्बम'],
    navPrin:   ['Principal', 'प्रिंसिपल'],
    navVisit:  ['Visit', 'पधारिए'],

    heroKick: ['Satrod Kalan Cantt · Haryana', 'सत्रोद कलां कैंट · हरियाणा'],
    heroT1:   ['Tagore', 'टैगोर'],
    heroT2:   ['Sr. Sec.', 'सीनियर सेकंडरी'],
    heroT3:   ['School', 'स्कूल'],
    heroSub:  ['Co-educational, Govt.-recognised — and known around here by its green-and-white.',
               'को-एजुकेशनल स्कूल, हरियाणा सरकार द्वारा मान्यता प्राप्त — इस कस्बे में हरे-सफ़ेद यूनिफ़ॉर्म के नाम से जाना जाता है।'],
    heroCta1: ['Look around', 'घूमकर देखिए'],
    heroCta2: ['WhatsApp the office', 'व्हाट्सएप पर संपर्क'],
    capFront: ['The building — Satrod Kalan Cantt', 'स्कूल भवन — सत्रोद कलां कैंट'],
    capB1:    ['Staff & students', 'स्टाफ़ और छात्र'],
    capB2:    ['Stage, prize day', 'मंच, पुरस्कार दिवस'],
    stk1:     ['Co-ed · Cantt', 'को-एज · कैंट'],
    stk2:     ['Regd. 06096', 'पंजी. 06096'],
    mq:       ['Tagore Sr. Sec. School ✦ Satrod Kalan Cantt ✦ Co-educational ✦ Recognised by the Govt. of Haryana ✦ Green & white, every day ✦ ',
               'टैगोर सीनियर सेकंडरी स्कूल ✦ सत्रोद कलां कैंट ✦ को-एजुकेशनल ✦ हरियाणा सरकार द्वारा मान्यता प्राप्त ✦ हर रोज़ हरा और सफ़ेद ✦ '],

    aboutKick: ['01 — The school', '01 — स्कूल'],
    aboutTitle:['Plainly told.', 'सीधे शब्दों में।'],
    aboutSub:  ['What the school says about itself, trimmed to what matters — plus the facts the banner and the uniform already prove.',
                'स्कूल अपनी बात खुद कहती है, ज़रूरी हिस्सा यहाँ — बाक़ी तथ्य बैनर और यूनिफ़ॉर्म खुद बता देते हैं।'],
    aboutP1:   ['Tagore Sr. Sec. School is a distinguished co-educational institution, renowned for a comprehensive and innovative education. It has become a symbol of academic excellence — emphasising the holistic development of students in a nurturing and safe environment.',
                'टैगोर सीनियर सेकंडरी स्कूल एक को-एजुकेशनल संस्था है, जो व्यापक और नई सोच वाली शिक्षा के लिए जानी जाती है। यह अकादमिक उत्कृष्टता का प्रतीक है — सुरक्षित और पोषक माहौल में छात्रों के समग्र विकास पर ज़ोर देती है।'],
    pull:      ['“A symbol of academic excellence.”', '“अकादमिक उत्कृष्टता का प्रतीक।”'],
    pullSrc:   ['— the school’s own words, on itself', '— स्कूल अपने बारे में, ख़ुद'],
    f1dt: ['Co-educational', 'को-एजुकेशनल'],
    f1dd: ['Boys and girls, one campus', 'लड़के और लड़कियाँ, एक कैंपस'],
    f2dt: ['Recognition', 'मान्यता'],
    f2dd: ['Govt. of Haryana, regd. 06096', 'हरियाणा सरकार, पंजी. 06096'],
    f3dt: ['Located at', 'पता'],
    f3dd: ['Satrod Kalan Cantt, Hisar, Haryana', 'सत्रोद कलां कैंट, हिसार, हरियाणा'],
    f4dt: ['Uniform', 'यूनिफ़ॉर्म'],
    f4dd: ['Deep green and white, every day', 'गहरा हरा और सफ़ेद, हर दिन'],
    scat1: ['The audience — function morning', 'हॉल की भीड़ — फ़ंक्शन की सुबह'],
    scat2: ['At the lamp table', 'दीप मेज़ पर'],

    facKick:  ['02 — Facilities', '02 — सुविधाएँ'],
    facTitle: ['The unglamorous list.', 'वो लिस्ट जो स्कूल चलाती है।'],
    facSub:   ['Kept, checked and written down — a school is also its maintenance list.',
               'बनाए रखी, जाँची और लिखी हुई — स्कूल सिर्फ़ कक्षाएँ नहीं होता।'],
    strip1: ['The office', 'ऑफ़िस'],
    strip2: ['The classroom block', 'कक्षा ब्लॉक'],
    strip3: ['The hall', 'हॉल'],
    f1t: ['Transport facility', 'ट्रांसपोर्ट सुविधा'],
    f1p: ['Every child reaches, every child returns.', 'हर बच्चा पहुँचे, हर बच्चा लौटे।'],
    f2t: ['Parent–teacher interaction', 'अभिभावक–शिक्षक संवाद'],
    f2p: ['Doors open for parents, not only for students.', 'दरवाज़े अभिभावकों के लिए भी खुले रहते हैं।'],
    f3t: ['Fire safety measures', 'अग्नि सुरक्षा उपाय'],
    f3p: ['Safety is the first lesson of the year.', 'सुरक्षा, साल का पहला पाठ है।'],
    f4t: ['Well-equipped laboratories', 'सुसज्जित प्रयोगशालाएँ'],
    f4p: ['Lessons you can touch, not only read.', 'ऐसे पाठ जो छुए जा सकें, सिर्फ़ पढ़े नहीं।'],
    f5t: ['CCTV surveillance', 'सीसीटीवी निगरानी'],
    f5p: ['Eyes on the campus, care in the hands.', 'नज़र कैंपस पर, देखभाल हाथों में।'],
    ctaT: ['Something missing?', 'कुछ छूट गया?'],
    ctaP: ['Ask the office directly — the number below reaches the school.', 'ऑफ़िस से सीधे पूछिए — नीचे का नंबर स्कूल तक पहुँचता है।'],
    ctaB: ['Message us', 'संदेश भेजिए'],

    albKick:  ['03 — The album', '03 — एल्बम'],
    albTitle: ['Twelve plates.', 'बारह तस्वीरें।'],
    albSub:   ['Function days, stages, and the crowd that fills the hall. Drag the ring — or use the arrow keys.',
               'फ़ंक्शन के दिन, मंच, और हॉल भर देने वाली भीड़। रिंग को खींचिए — या ← → दबाइए।'],
    hint:     ['drag · or ← →', 'खींचिए · या ← →'],
    tag1:  ['The hall on function day', 'फ़ंक्शन का दिन'],
    tag2:  ['Folk dance, mid-spin', 'नृत्य, घूमते'],
    tag3:  ['Staff & students', 'स्टाफ़ और छात्र'],
    tag4:  ['Chief guest’s shield', 'अतिथि की ढाल'],
    tag5:  ['Trophy on stage', 'मंच पर ट्रॉफ़ी'],
    tag6:  ['The audience', 'दर्शक'],
    tag7:  ['Lamp-lighting', 'दीप प्रज्वलन'],
    tag8:  ['Class portrait', 'क्लास पोर्ट्रेट'],
    tag9:  ['Certificate, on stage', 'सर्टिफ़िकेट'],
    tag10: ['Against the drapes', 'पर्दियों के सामने'],
    tag11: ['Lamp table, morning', 'दीप मेज़'],
    tag12: ['Office corridor', 'ऑफ़िस गलियारा'],
    cap1:  ['The hall on function day — full to the carpet', 'फ़ंक्शन के दिन हॉल — कालीन तक भरा'],
    cap2:  ['Folk dance, mid-spin', 'लोको नृत्य, घूमते हुए'],
    cap3:  ['Staff and students outside the classroom block', 'कक्षा ब्लॉक के बाहर स्टाफ़ और छात्र'],
    cap4:  ['Chief guest’s shield at the welcome board', 'वेलकम बोर्ड पर मुख्य अतिथि की ढाल'],
    cap5:  ['Trophy on stage at the prize ceremony', 'पुरस्कार समारोह में मंच पर ट्रॉफ़ी'],
    cap6:  ['The audience, seated on the carpet', 'कालीन पर बैठे दर्शक'],
    cap7:  ['Lamp-lighting at the medal table', 'मेडल मेज़ पर दीप प्रज्वलन'],
    cap8:  ['A class portrait on the green mat', 'हरी चटाई पर क्लास पोर्ट्रेट'],
    cap9:  ['A certificate, handed over on stage', 'मंच पर सौंपा गया सर्टिफ़िकेट'],
    cap10: ['Portrait against the function drapes', 'फ़ंक्शन की पर्दियों के सामने पोर्ट्रेट'],
    cap11: ['At the lamp table, function morning', 'दीप मेज़ पर, फ़ंक्शन की सुबह'],
    cap12: ['The office corridor — February 2023', 'ऑफ़िस गलियारा — फ़रवरी 2023'],

    prinKick:  ['04 — The principal', '04 — प्रिंसिपल'],
    prinTitle: ['Know about the principal.', 'प्रिंसिपल को जानिए।'],
    prinSub:   ['Every question that reaches the office lands on the principal’s desk — admissions, meetings and matters of class.',
                'हर सवाल ऑफ़िस से होकर प्रिंसिपल की मेज़ तक आता है — दाख़िले, मुलाक़ात और कक्षा के मामले।'],
    prinP1:    ['The principal’s desk is the school’s desk. Admissions or function preparations, classes or a parent’s concern — responsibility starts here.',
                'प्रिंसिपल की मेज़, स्कूल की मेज़ है। दाख़िले हो या फ़ंक्शन की तैयारी, कक्षा हो या अभिभावकों की शिकायत — ज़िम्मेदारी यहीं से शुरू होती है।'],
    prinP2:    ['Rules, uniform and the timetable are all decided at this desk. Any question can go straight to the office number below.',
                'स्कूल के नियम, यूनिफ़ॉर्म और टाइम-टेबल इसी मेज़ पर तय होते हैं। कोई भी सवाल सीधे नीचे दिए ऑफ़िस नंबर पर पहुँचता है।'],
    chipRole:  ['Role · Principal', 'पद · प्रिंसिपल'],
    chipConn:  ['Connect · Office / WhatsApp', 'कनेक्ट · ऑफ़िस / व्हाट्सएप'],
    prinCta:   ['Ask for a meeting', 'मीटिंग के लिए पूछिए'],
    prinCap:   ['On stage, function day', 'मंच पर, फ़ंक्शन के दिन'],

    visKick:  ['05 — Visit', '05 — पधारिए'],
    visTitle: ['Milte hain campus mein.', 'मिलते हैं कैंपस में।'],
    visSub:   ['Call the office or message WhatsApp — the school publishes the same number for both.',
               'ऑफ़िस फ़ोन या व्हाट्सएप — स्कूल दोनों के लिए एक ही नंबर बताता है।'],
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
    admP:     ['WhatsApp the office — it answers itself.', 'दाख़िले और जानकारी के लिए व्हाट्सएप कीजिए — ऑफ़िस खुद जवाब देता है।'],
    admBtn:   ['Ask about admissions', 'दाख़िले के लिए पूछिए'],
    admStk:   ['Admissions 27–28 open', 'दाख़िले 27–28 खुले'],

    ft1h: ['The school', 'स्कूल'],
    ft2h: ['Walk through', 'घूमिए'],
    ft3h: ['Office', 'ऑफ़िस'],
    ft1p: ['Tagore Sr. Sec. School, Satrod Kalan Cantt, Hisar (Haryana). Co-educational. Recognised by the Govt. of Haryana.',
           'टैगोर सीनियर सेकंडरी स्कूल, सत्रोद कलां कैंट, हिसार (हरियाणा)। को-एजुकेशनल। हरियाणा सरकार द्वारा मान्यता प्राप्त।'],
    ftl1: ['The school', 'स्कूल'],
    ftl2: ['Facilities', 'सुविधाएँ'],
    ftl3: ['The album', 'एल्बम'],
    ftl4: ['Principal', 'प्रिंसिपल'],
    ffine: ['© {y} Tagore Sr. Sec. School · Hand-built page — no templates, no trackers.',
            '© {y} टैगोर सीनियर सेकंडरी स्कूल · हाथ से बना पन्ना — कोई टेम्पलेट नहीं, कोई ट्रैकर नहीं।'],
    ftop: ['Back to top ↑', 'ऊपर लौटिए ↑']
  };

  var lang = 'en';
  try { lang = localStorage.getItem('tssLang') === 'hi' ? 'hi' : 'en'; } catch (e) {}

  function applyLang(next) {
    lang = next;
    try { localStorage.setItem('tssLang', lang); } catch (e) {}
    document.documentElement.lang = lang;
    var i = lang === 'hi' ? 1 : 0;

    $$('[data-i18n]').forEach(function (el) {
      var v = T[el.getAttribute('data-i18n')];
      if (v) el.textContent = v[i];
    });

    /* album captions live in data-cap + the live region */
    var plates = $$('.plate');
    plates.forEach(function (p, k) {
      var v = T['cap' + (k + 1)];
      if (v) p.setAttribute('data-cap', v[i]);
    });
    var cap = $('#carCap');
    if (cap && plates.length) {
      var active = plates.filter(function (p) { return p.classList.contains('active'); })[0] || plates[0];
      cap.textContent = active.getAttribute('data-cap');
    }

    var btn = $('#langBtn');
    if (btn) btn.textContent = lang === 'hi' ? 'EN' : 'हिन्दी';

    var foot = $('#footFine');
    if (foot) foot.textContent = T.ffine[i].replace('{y}', String(new Date().getFullYear()));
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
      sceneTarget.y = px * 6;
      sceneTarget.x = -py * 4;
      if (!sceneRaf) sceneRaf = requestAnimationFrame(sceneLoop);
    });
    scene.addEventListener('pointerleave', function () {
      sceneTarget.x = 0;
      sceneTarget.y = 0;
      if (!sceneRaf) sceneRaf = requestAnimationFrame(sceneLoop);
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
    /* the ring spins one way, the counter the other */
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

  /* ---------- 6. intro splash ---------- */

  var intro = $('#intro');
  var introDone = document.documentElement.classList.contains('seen');

  function dismissIntro() {
    if (introDone) return;
    introDone = true;
    try { sessionStorage.setItem('tssIntro', '1'); } catch (e) {}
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
      setTimeout(dismissIntro, 2200);
      /* failsafe: if timers get throttled (background tab / iframe),
         the CSS animation still lifts it — but force-remove anyway */
      setTimeout(dismissIntro, 4000);
    }
  } else {
    scheduleAdm();
  }

  /* ---------- 7. admissions popup ---------- */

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
    if (e.key !== 'Escape') return;
    if (adm && adm.classList.contains('open')) hideAdm();
    else if (intro && !introDone) dismissIntro();
  });

  /* ---------- 8. boot language + year ---------- */

  applyLang(lang);
  onScroll();
})();