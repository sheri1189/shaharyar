/* eslint-disable */
// @ts-nocheck
export {};
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var G = typeof gsap !== 'undefined';
  var hasST = G && typeof ScrollTrigger !== 'undefined';
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  function ic(n) { return '<svg class="ic" aria-hidden="true" focusable="false"><use href="#i-' + n + '"/></svg>'; }

  /* ---------------------------------------------------------------- basics */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var header = $('.header');
  var progress = $('.progress');
  var toTop = $('.to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle('scrolled', y > 20);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    toTop.classList.toggle('show', y > 900);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  var burger = $('.burger');
  var menu = $('#menu');
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  });

  // active nav link
  var navLinks = $$('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { navObs.observe(s); });
  }

  // typed roles
  var typedEl = $('#typed');
  var roles = ['AI Automation Developer', 'Full-Stack Engineer', 'Agent and RAG Builder', 'Shopify and WordPress Developer'];
  if (typedEl) {
    if (reduce) { typedEl.textContent = roles[0]; }
    else {
      var ri = 0, ci = 0, del = false;
      (function tick() {
        var word = roles[ri];
        typedEl.textContent = word.slice(0, ci);
        var d = del ? 36 : 68;
        if (!del && ci === word.length) { del = true; d = 1700; }
        else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; d = 380; }
        else { ci += del ? -1 : 1; }
        setTimeout(tick, d);
      })();
    }
  }

  // card spotlight
  $$('.card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - r.left + 'px');
      card.style.setProperty('--my', e.clientY - r.top + 'px');
    });
  });

  /* ---------------------------------------------------------------- toast + form */
  var toast = $('.toast');
  var toastT;
  function showToast(msg, icon) {
    toast.innerHTML = ic(icon || 'check') + '<span>' + msg + '</span>';
    toast.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove('show'); }, 4200);
  }
  var form = $('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      $$('input[required],textarea[required]', form).forEach(function (el) {
        var valid = el.value.trim() !== '' && (el.type !== 'email' || /^\S+@\S+\.\S+$/.test(el.value.trim()));
        el.closest('.field').classList.toggle('invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) { showToast('Please fill in your name, a valid email and a short message.', 'bell'); return; }
      var d = new FormData(form);
      var subject = 'Project enquiry from ' + d.get('name') + ' (' + d.get('type') + ')';
      var body = d.get('message') + '\n\nName: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\nProject type: ' + d.get('type') + '\nBudget: ' + d.get('budget');
      showToast('Opening your email app with the message ready to send.', 'send');
      window.location.href = 'mailto:' + form.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
    form.addEventListener('input', function (e) { var f = e.target.closest('.field'); if (f) f.classList.remove('invalid'); });
  }

  /* ---------------------------------------------------------------- case studies */
  var projects = [];
  try { projects = JSON.parse($('#projects-data').textContent); } catch (err) { projects = []; }
  var dlg = $('#case-modal');
  var body = $('#case-body');
  var lastTrigger = null;
  var curIdx = 0;

  function caseHTML(p, idx) {
    var next = projects[(idx + 1) % projects.length];
    var meta = '<span>' + ic('briefcase') + p.type + '</span><span>' + ic('blocks') + p.stack.length + ' core technologies</span>';
    if (p.status) meta = '<span class="case-status">' + p.status + '</span>' + meta;
    return '' +
      '<div class="case-hero">' +
      '<span class="case-kicker">' + p.iconSvg + p.tag + ' &middot; Case study 0' + (idx + 1) + '</span>' +
      '<h2 id="case-title">' + p.title + '</h2>' +
      '<p>' + p.summary + '</p>' +
      '<div class="case-meta">' + meta + '</div>' +
      '</div>' +
      '<div class="case-grid">' +
      '<div class="case-main">' +
      '<section class="case-block"><h4>' + ic('target') + 'The challenge</h4><p>' + p.challenge + '</p></section>' +
      '<section class="case-block"><h4>' + ic('wrench') + 'What was built</h4><div class="sol-grid">' +
      p.solution.map(function (s) { return '<div class="sol">' + s.svg + '<b>' + s.title + '</b><p>' + s.text + '</p></div>'; }).join('') +
      '</div></section>' +
      (p.how.length ? '<section class="case-block"><h4>' + ic('play') + 'How it works</h4><ol class="how-list">' + p.how.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></section>' : '') +
      (p.features.length ? '<section class="case-block"><h4>' + ic('list-checks') + 'Key features</h4><ul class="feat-list">' + p.features.map(function (x) { return '<li>' + ic('check') + x + '</li>'; }).join('') + '</ul></section>' : '') +
      '</div>' +
      '<aside class="case-side">' +
      '<section class="case-block"><h4>' + ic('trending-up') + 'At a glance</h4><div class="outcome-grid">' +
      p.outcomes.map(function (o) { return '<div class="outcome"><b>' + o.big + '</b><span>' + o.label + '</span></div>'; }).join('') +
      '</div><p class="case-note">These are product specifications and design goals, not measured results.</p></section>' +
      '<section class="case-block"><h4>' + ic('blocks') + 'Tech stack</h4><ul class="stack-list" style="margin:0">' +
      p.stack.map(function (s) { return '<li>' + s.svg + s.label + '</li>'; }).join('') +
      '</ul></section>' +
      '<section class="case-block"><h4>' + ic('briefcase') + 'My role</h4><p style="color:#B7BED2;font-size:.92rem;line-height:1.65">' + p.role + '</p>' +
      (p.link ? '<a class="btn btn-ghost case-link" href="' + p.link[0] + '" target="_blank" rel="noopener">' + ic('external-link') + '<span>' + p.link[1] + '</span></a>' : '') +
      '</section></aside></div>' +
      '<div class="case-foot">' +
      '<button type="button" class="btn btn-ghost" data-next="' + ((idx + 1) % projects.length) + '"><span>Next: ' + next.title + '</span>' + ic('arrow-right') + '</button>' +
      '<a href="#contact" class="btn btn-primary" data-close-to="#contact">' + ic('mail') + '<span>Discuss a similar project</span></a>' +
      '</div>';
  }

  function openCase(key, trigger) {
    var idx = projects.findIndex(function (p) { return p.key === key; });
    if (idx < 0 || !dlg || typeof dlg.showModal !== 'function') return;
    curIdx = idx;
    lastTrigger = trigger || null;
    body.innerHTML = caseHTML(projects[idx], idx);
    if (!dlg.open) dlg.showModal();
    document.body.classList.add('modal-open');
    dlg.querySelector('.case-shell').scrollTop = 0;
    if (G && !reduce) {
      gsap.fromTo(dlg.querySelector('.case-shell'), { y: 40, autoAlpha: 0, scale: .97 }, { y: 0, autoAlpha: 1, scale: 1, duration: .55, ease: 'power3.out', clearProps: 'transform' });
      gsap.from($$('.case-hero > *, .case-block, .case-foot', dlg), { y: 24, autoAlpha: 0, duration: .6, stagger: .06, delay: .1, ease: 'power3.out' });
    }
  }

  var grid = $('#work-grid');
  if (grid) {
    grid.addEventListener('click', function (e) {
      var card = e.target.closest('[data-case]');
      if (card) openCase(card.getAttribute('data-case'), card.querySelector('.case-btn'));
    });
  }
  if (dlg) {
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) dlg.close();
      var nx = e.target.closest('[data-next]');
      if (nx) openCase(projects[+nx.getAttribute('data-next')].key, lastTrigger);
      var to = e.target.closest('[data-close-to]');
      if (to) { e.preventDefault(); dlg.close(); var t = $(to.getAttribute('data-close-to')); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
    });
    $('.case-close', dlg).addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', function () {
      document.body.classList.remove('modal-open');
      if (lastTrigger && lastTrigger.focus) lastTrigger.focus({ preventScroll: true });
    });
    document.addEventListener('keydown', function (e) {
      if (!dlg.open) return;
      if (e.key === 'ArrowRight') openCase(projects[(curIdx + 1) % projects.length].key, lastTrigger);
      if (e.key === 'ArrowLeft') openCase(projects[(curIdx + projects.length - 1) % projects.length].key, lastTrigger);
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open-case]');
    if (t) openCase(t.getAttribute('data-open-case'), t);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.auto-card[data-open-case]')) {
      e.preventDefault(); openCase(e.target.getAttribute('data-open-case'), e.target);
    }
  });

  /* ---------------------------------------------------------------- WhatsApp widget */
  var waFab = $('#wa-fab'), waCard = $('#wa-card');
  function waToggle(open) {
    var show = open === undefined ? waCard.hidden : open;
    waCard.hidden = !show;
    waFab.setAttribute('aria-expanded', String(show));
    if (show && G && !reduce) gsap.fromTo(waCard, { autoAlpha: 0, y: 22, scale: .9 }, { autoAlpha: 1, y: 0, scale: 1, duration: .45, ease: 'back.out(1.6)' });
  }
  if (waFab && waCard) {
    waFab.addEventListener('click', function () { waToggle(); });
    $('.wa-x', waCard).addEventListener('click', function () { waToggle(false); waFab.focus(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !waCard.hidden) waToggle(false); });
    document.addEventListener('click', function (e) { if (!waCard.hidden && !e.target.closest('#wa')) waToggle(false); });
  }

  /* ---------------------------------------------------------------- filters */
  var filters = $$('.filter');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) { var on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', String(on)); });
      var show = [];
      $$('.work-item').forEach(function (it) {
        var ok = f === 'all' || it.getAttribute('data-filter') === f;
        it.hidden = !ok;
        if (ok) show.push(it);
      });
      if (G && !reduce) gsap.fromTo(show, { autoAlpha: 0, y: 30, scale: .96 }, { autoAlpha: 1, y: 0, scale: 1, duration: .55, stagger: .07, ease: 'power3.out', clearProps: 'transform' });
      setTimeout(function () { if (hasST) ScrollTrigger.refresh(); if (window.Scene && Scene.measure) Scene.measure(); }, 650);
    });
  });

  /* ---------------------------------------------------------------- 3D scene hookup */
  if (window.Scene && Scene.ready) {
    Scene.setSections($$('[data-scene]'));
    Scene.start();
  }

  /* ---------------------------------------------------------------- loader */
  var loader = $('#loader');
  var ticksG = $('#ld-ticks');
  var nameEl = $('.loader-name');
  var pctEl = $('#loader-pct');
  var ticks = [];
  var TICKS = 72;
  for (var ti = 0; ti < TICKS; ti++) {
    var ang = (ti * 360 / TICKS - 90) * Math.PI / 180;
    var major = ti % 6 === 0;
    var r1 = major ? 88 : 93, r2 = 102;
    var ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    ln.setAttribute('x1', (140 + Math.cos(ang) * r1).toFixed(2)); ln.setAttribute('y1', (140 + Math.sin(ang) * r1).toFixed(2));
    ln.setAttribute('x2', (140 + Math.cos(ang) * r2).toFixed(2)); ln.setAttribute('y2', (140 + Math.sin(ang) * r2).toFixed(2));
    ln.setAttribute('class', 'tick' + (major ? ' major' : ''));
    ticksG.appendChild(ln); ticks.push(ln);
  }
  var litTicks = 0;
  function setP(v) {
    var n = Math.round(TICKS * v / 100);
    if (n !== litTicks) {
      for (var k = 0; k < TICKS; k++) { if ((k < n) !== (k < litTicks)) ticks[k].classList.toggle('on', k < n); }
      litTicks = n;
    }
    nameEl.style.setProperty('--rest', (100 - v) + '%');
    pctEl.textContent = String(Math.round(v));
  }
  setP(0);

  var animsBuilt = false;
  function finishLoader() {
    loader.style.display = 'none';
    document.body.classList.remove('is-loading');
    if (hasST) ScrollTrigger.refresh();
    if (window.Scene && Scene.measure) Scene.measure();
  }

  var ready = { load: document.readyState === 'complete', fonts: !(document.fonts && document.fonts.ready) };
  window.addEventListener('load', function () { ready.load = true; });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ready.fonts = true; });

  function plainFinish() {
    // no GSAP or reduced motion: skip all the choreography
    $$('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || ''); });
    if (window.Scene) Scene.intro.v = 1;
    if (loader) { loader.style.transition = 'opacity .4s'; loader.style.opacity = '0'; setTimeout(finishLoader, 420); }
    if (G) $$('.tl-item').forEach(function (i) { i.classList.add('in'); });
    else $$('.tl-item').forEach(function (i) { i.classList.add('in'); });
    $$('.tl-progress').forEach(function (p) { p.style.transform = 'scaleY(1)'; });
  }

  if (!G || reduce) {
    var wait = setInterval(function () { if (ready.load && ready.fonts) { clearInterval(wait); plainFinish(); } }, 80);
    setTimeout(function () { clearInterval(wait); plainFinish(); }, 3000);
    return;
  }

  /* ---- text splitting ---- */
  function splitWords(el) {
    if (el.getAttribute('data-split-done')) return [];
    el.setAttribute('data-split-done', '1');
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    var words = [];
    (function walk(node, grad) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
            var wi = document.createElement('span'); wi.className = 'wi' + (grad ? ' grad-text' : ''); wi.textContent = p;
            w.appendChild(wi); frag.appendChild(w); words.push(wi);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) {
          var g = n.classList.contains('grad-text');
          walk(n, grad || g);
          if (g) n.classList.remove('grad-text');
        }
      });
    })(el, false);
    return words;
  }

  var heroWords = splitWords($('[data-hero-title]'));
  var sectionWords = $$('[data-split]').map(function (el) { return { el: el, words: splitWords(el) }; });

  /* ---- build every scroll animation (hidden states apply while the loader covers the page) ---- */
  function buildAnimations() {
    if (animsBuilt) return; animsBuilt = true;

    sectionWords.forEach(function (s) {
      gsap.from(s.words, { yPercent: 115, duration: 1, stagger: .045, ease: 'power4.out', scrollTrigger: { trigger: s.el, start: 'top 86%', once: true } });
    });

    $$('[data-reveal]').forEach(function (el) {
      gsap.from(el, { y: 40, autoAlpha: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });

    $$('[data-stagger]').forEach(function (group) {
      gsap.from(group.children, { y: 54, autoAlpha: 0, duration: .85, stagger: .1, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: group, start: 'top 86%', once: true } });
    });

    // project cards
    var items = $$('.work-item');
    gsap.set(items, { autoAlpha: 0, y: 60 });
    ScrollTrigger.batch(items, {
      start: 'top 92%', once: true,
      onEnter: function (b) { gsap.to(b, { autoAlpha: 1, y: 0, duration: .9, stagger: .12, ease: 'power3.out', overwrite: true, clearProps: 'transform' }); }
    });

    // timeline
    $$('[data-reveal-side]').forEach(function (el) {
      gsap.from($('.tl-card', el), { x: 60, autoAlpha: 0, duration: .95, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true, onEnter: function () { el.classList.add('in'); } } });
    });
    var prog = $('.tl-progress');
    if (prog) gsap.to(prog, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 65%', end: 'bottom 70%', scrub: .5 } });

    // counters
    $$('[data-count]').forEach(function (el) {
      var end = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix') || '', o = { v: 0 };
      ScrollTrigger.create({
        trigger: el, start: 'top 92%', once: true,
        onEnter: function () { gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', onUpdate: function () { el.textContent = Math.round(o.v) + suf; } }); }
      });
    });

    // parallax backgrounds
    $$('.section-bg').forEach(function (bg) {
      gsap.fromTo(bg, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: bg.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // AI flow: light the nodes one after another
    var nodes = $$('.ai-visual .node');
    if (nodes.length) {
      var tl = gsap.timeline({ repeat: -1, paused: true });
      nodes.forEach(function (n, i) { tl.call(function () { nodes.forEach(function (x) { x.classList.remove('lit'); }); n.classList.add('lit'); }, null, i * 0.9); });
      tl.to({}, { duration: .9 });
      ScrollTrigger.create({ trigger: '.ai-visual', start: 'top 85%', end: 'bottom 10%', onToggle: function (s) { s.isActive ? tl.play() : tl.pause(); } });
    }

    // featured: visuals slide in, RAG chat plays in sequence
    $$('.spot').forEach(function (sp) {
      var vis = $('.spot-visual', sp), rev = sp.classList.contains('reverse');
      gsap.from(vis, { x: rev ? -70 : 70, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: sp, start: 'top 75%', once: true } });
    });
    var chat = $$('.b-chat > *');
    if (chat.length) {
      gsap.from(chat, { autoAlpha: 0, y: 16, duration: .5, stagger: .85, delay: .5, ease: 'power2.out', scrollTrigger: { trigger: '.browser', start: 'top 70%', once: true } });
      gsap.from($$('.b-src li'), { autoAlpha: 0, x: -16, duration: .5, stagger: .2, delay: .3, scrollTrigger: { trigger: '.browser', start: 'top 70%', once: true } });
    }

    // marquee that speeds up with scroll velocity
    var track = $('.marquee-track');
    if (track) {
      var mt = gsap.to(track, { xPercent: -50, ease: 'none', duration: 38, repeat: -1 });
      var boost = 0;
      ScrollTrigger.create({ onUpdate: function (self) { boost = Math.min(Math.abs(self.getVelocity()) / 260, 9); } });
      gsap.ticker.add(function () { boost *= 0.93; mt.timeScale(1 + boost); });
    }
  }

  /* ---- interaction effects ---- */
  function buildInteractions() {
    if (!canHover) return;
    // tilt
    $$('.tilt').forEach(function (el) {
      var big = el.classList.contains('avatar');
      var amt = big ? 14 : 7;
      gsap.set(el, { transformPerspective: 900 });
      var rx = gsap.quickTo(el, 'rotationX', { duration: .6, ease: 'power3' });
      var ry = gsap.quickTo(el, 'rotationY', { duration: .6, ease: 'power3' });
      var yy = gsap.quickTo(el, 'y', { duration: .5, ease: 'power3' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        ry(px * amt); rx(-py * amt);
      });
      el.addEventListener('pointerenter', function () { if (!big) yy(-8); });
      el.addEventListener('pointerleave', function () { rx(0); ry(0); yy(0); });
    });
    // magnetic buttons
    $$('.magnetic').forEach(function (el) {
      var xt = gsap.quickTo(el, 'x', { duration: .5, ease: 'power3' });
      var yt = gsap.quickTo(el, 'y', { duration: .5, ease: 'power3' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        xt((e.clientX - (r.left + r.width / 2)) * .28);
        yt((e.clientY - (r.top + r.height / 2)) * .35);
      });
      el.addEventListener('pointerleave', function () { xt(0); yt(0); });
    });
    // cursor glow
    var glow = $('.cursor-glow');
    var gx = gsap.quickTo(glow, 'x', { duration: .8, ease: 'power3' });
    var gy = gsap.quickTo(glow, 'y', { duration: .8, ease: 'power3' });
    window.addEventListener('pointermove', function (e) { glow.classList.add('on'); gx(e.clientX); gy(e.clientY); }, { passive: true });
    // hero floating cards
    var fc = $$('.float-card');
    fc.forEach(function (c, i) {
      var depth = [26, -34, 20][i] || 20;
      var xq = gsap.quickTo(c, 'x', { duration: 1.2, ease: 'power3' });
      c._xq = xq; c._depth = depth;
    });
    window.addEventListener('pointermove', function (e) {
      var nx = e.clientX / window.innerWidth - .5;
      fc.forEach(function (c) { c._xq(nx * c._depth); });
    }, { passive: true });
  }

  function floatCards() {
    $$('.float-card').forEach(function (c, i) {
      gsap.to(c, { y: i % 2 ? 14 : -14, duration: 3 + i * .5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * .4 });
    });
  }

  /* ---- hero intro ---- */
  function heroIntro() {
    var tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    if (window.Scene) tl.to(Scene.intro, { v: 1, duration: 2.4, ease: 'power2.out' }, 0);
    tl.from(heroWords, { yPercent: 118, duration: 1.1, stagger: .06 }, .1);
    tl.from('[data-hero]', { y: 34, autoAlpha: 0, duration: .9, stagger: .09, clearProps: 'transform' }, .05);
    tl.from('.float-card', { scale: .82, autoAlpha: 0, y: 40, duration: 1.1, stagger: .15, ease: 'back.out(1.5)' }, .55);
    tl.from('.header .nav > *', { y: -24, autoAlpha: 0, duration: .8, stagger: .08, clearProps: 'transform' }, .2);
    tl.from('.scroll-hint', { autoAlpha: 0, duration: .8 }, 1.4);
    tl.add(floatCards, 1.2);
  }

  buildAnimations();
  buildInteractions();

  /* ---- loader sequence ---- */
  document.body.classList.add('is-loading');
  var P = { v: 0 };
  var exitStarted = false;
  var startT = performance.now();

  function exitLoader() {
    if (exitStarted) return; exitStarted = true;
    var tl = gsap.timeline({ onComplete: finishLoader });
    tl.to('.loader-name,.loader-sub', { autoAlpha: 0, y: -12, duration: .4, stagger: .05, ease: 'power2.in' })
      .to('.loader-stage', { scale: 1.3, autoAlpha: 0, duration: .7, ease: 'power2.in' }, '<.1')
      .to(loader, { clipPath: 'circle(0% at 50% 50%)', duration: 1, ease: 'power3.inOut' }, '-=.35')
      .add(heroIntro, '-=.55');
  }

  var run = gsap.to(P, {
    v: 88, duration: 1.9, ease: 'power1.inOut',
    onUpdate: function () { setP(P.v); },
    onComplete: function () {
      var t = setInterval(function () {
        if ((ready.load && ready.fonts) || performance.now() - startT > 7000) {
          clearInterval(t);
          gsap.to(P, { v: 100, duration: .6, ease: 'power2.out', onUpdate: function () { setP(P.v); }, onComplete: function () { setTimeout(exitLoader, 250); } });
        }
      }, 60);
    }
  });
  // hard safety net
  setTimeout(function () { if (!exitStarted) { setP(100); exitLoader(); } }, 11000);

  // layout can shift once fonts load, so re-measure everything
  window.addEventListener('load', function () { setTimeout(function () { ScrollTrigger.refresh(); if (window.Scene && Scene.measure) Scene.measure(); }, 200); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); if (window.Scene && Scene.measure) Scene.measure(); });
})();
