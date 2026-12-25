/* Sorana shared site scripts — extracted from index.html + support.html */

/* ===== Index page block 1 ===== */
(function() {
  'use strict';
  var toggle = document.getElementById('menuToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    var setMenu = function(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      links.classList.toggle('open', open);
      toggle.textContent = open ? '✕' : '☰';
    };
    toggle.addEventListener('click', function() {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    links.querySelectorAll('a').forEach(function(anchor) {
      anchor.addEventListener('click', function() {
        if (toggle.getAttribute('aria-expanded') === 'true') setMenu(false);
      });
    });
    var desktopQuery = window.matchMedia('(min-width: 769px)');
    var onViewportChange = function(event) {
      if (event.matches && toggle.getAttribute('aria-expanded') === 'true') setMenu(false);
    };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onViewportChange);
    else if (desktopQuery.addListener) desktopQuery.addListener(onViewportChange);
  }
  var themeBtn = document.getElementById('themeToggle');
  var stored = localStorage.getItem('theme');
  var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  var theme = stored || (prefersLight ? 'light' : 'dark');
  document.documentElement.setAttribute('data-theme', theme);
  var syncThemeButton = function(current) {
    if (!themeBtn) return;
    themeBtn.textContent = current === 'dark' ? '🌙' : '☀️';
    themeBtn.setAttribute('aria-label', current === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  };
  syncThemeButton(theme);
  if (themeBtn) {
    themeBtn.addEventListener('click', function() {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      syncThemeButton(next);
    });
  }
  var toggleBtn = document.getElementById('toggleFeatures');
  var moreFeatures = document.getElementById('moreFeatures');
  if (toggleBtn && moreFeatures) {
    toggleBtn.addEventListener('click', function() {
      var visible = moreFeatures.style.display !== 'none';
      moreFeatures.style.display = visible ? 'none' : '';
      toggleBtn.textContent = visible ? '13 more features ↓' : 'Show fewer ↑';
      toggleBtn.setAttribute('aria-expanded', String(!visible));
    });
  }

  /* Nav shadow on scroll */
  var nav = document.querySelector('nav');
  if (nav) {
    var onScroll = function() { nav.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Active nav link highlight */
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if (navAnchors.length && 'IntersectionObserver' in window) {
    var sectionMap = {};
    navAnchors.forEach(function(a) { sectionMap[a.getAttribute('href').slice(1)] = a; });
    var activeObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        var link = sectionMap[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          navAnchors.forEach(function(a) { a.classList.remove('active'); a.removeAttribute('aria-current'); });
          link.classList.add('active');
          link.setAttribute('aria-current', 'location');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(sectionMap).forEach(function(id) {
      var el = document.getElementById(id);
      if (el) activeObserver.observe(el);
    });
  }

  /* Section reveal on scroll */
  if ('IntersectionObserver' in window) {
    /* threshold must stay 0, never a fraction. The ratio is measured against
       the observed element's own box, so a section taller than the viewport can
       never exceed viewportHeight / sectionHeight. The fractional 0.08 used
       here until 2026-11-24 therefore left the roughly 8500px tall #features
       section at opacity 0 on any window shorter than about 680px, which
       rendered as a black band where the feature cards belong. */
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });
    document.querySelectorAll('.section, .showcase').forEach(function(el) {
      el.classList.add('reveal');
      io.observe(el);
    });
    /* Safety net: visible content must never depend on one callback firing.
       A restored page or an aborted navigation can skip it, so reveal whatever
       is on screen once the page has loaded. */
    window.addEventListener('load', function() {
      document.querySelectorAll('.reveal:not(.revealed)').forEach(function(el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('revealed');
      });
    });
  }

  /* Back to top */
  var btt = document.getElementById('backToTop');
  if (btt) {
    window.addEventListener('scroll', function() {
      btt.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
    btt.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();

/* ===== Index page block 2 ===== */
(function() {
  'use strict';
  /* Counter animation for stat numbers */
  function animateCount(el, target, suffix) {
    suffix = suffix || '';
    var start = 0;
    var duration = 900;
    var startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(start + (target - start) * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  document.querySelectorAll('.stat-number').forEach(function(el) {
    var text = el.textContent;
    if (text === '∞' || text === '100%') { /* keep as-is */ }
    else if (/^\d+\+$/.test(text)) {
      var num = parseInt(text, 10);
      /* trigger when visible */
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            animateCount(el, num, '+');
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.5 });
      observer.observe(el);
    }
  });
})();

/* ===== Index page block 3 ===== */
(function() {
  'use strict';
  /* Version pills - read VER_Sorana.txt so the version stays in sync automatically */
  var pills = document.querySelectorAll('.version-pill');
  if (!pills.length || !window.fetch) return;
  fetch('VER_Sorana.txt', { cache: 'no-cache' })
    .then(function(r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    })
    .then(function(txt) {
      var m = txt.trim().match(/^(\d+\.\d+\.\d+)/);
      if (!m) return;
      var v = 'v' + m[1];
      pills.forEach(function(p) { p.textContent = v; });
    })
    .catch(function() { /* fetch failed (e.g. file:// or offline) - keep the static fallbacks visible */ });
})();

/* ===== Testimonials band scrolling ===== */
(function() {
  'use strict';
  var band = document.querySelector('.testimonials-grid');
  if (!band) return;
  var prev = document.getElementById('testimonialPrev');
  var next = document.getElementById('testimonialNext');
  if (!prev || !next) return;
  var card = band.querySelector('.testimonial-card');
  var gap = parseFloat(getComputedStyle(band).gap) || 16;
  var step = function() { return (card ? card.offsetWidth : 340) + gap; };
  function updateArrows() {
    var max = band.scrollWidth - band.clientWidth;
    prev.disabled = band.scrollLeft <= 2;
    next.disabled = band.scrollLeft >= max - 2;
  }
  prev.addEventListener('click', function() {
    band.scrollBy({ left: -step(), behavior: 'smooth' });
  });
  next.addEventListener('click', function() {
    band.scrollBy({ left: step(), behavior: 'smooth' });
  });
  band.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  updateArrows();
})();

/* ===== Hero slideshow rotation ===== */
(function() {
  'use strict';
  var slideshow = document.querySelector('.hero-slideshow');
  if (!slideshow) return;
  var slides = slideshow.querySelectorAll('.hero-slide');
  if (slides.length < 2) return;
  var controls = slideshow.querySelector('[data-slideshow-controls]');
  var toggle = slideshow.querySelector('[data-slideshow-toggle]');
  var previous = slideshow.querySelector('[data-slideshow-prev]');
  var next = slideshow.querySelector('[data-slideshow-next]');
  var status = slideshow.querySelector('[data-slideshow-status]');
  var current = 0;
  var timer = null;
  var playing = false;

  function updateStatus() {
    if (status) status.textContent = (current + 1) + ' / ' + slides.length;
    if (status) status.setAttribute('aria-live', playing ? 'off' : 'polite');
  }

  function show(index) {
    var target = (index + slides.length) % slides.length;
    for (var i = 0; i < slides.length; i++) {
      var active = i === target;
      slides[i].classList.toggle('active', active);
      if (active) slides[i].removeAttribute('aria-hidden');
      else slides[i].setAttribute('aria-hidden', 'true');
    }
    current = target;
    updateStatus();
  }

  function setPlaying(value) {
    playing = value;
    if (timer) { window.clearInterval(timer); timer = null; }
    if (playing) {
      timer = window.setInterval(function() {
        show(current + 1);
      }, 5000);
    }
    if (toggle) toggle.textContent = playing ? 'Pause slideshow' : 'Play slideshow';
    updateStatus();
  }

  function step(delta) {
    show(current + delta);
    if (playing) setPlaying(true);
  }

  if (controls) controls.hidden = false;
  if (toggle) toggle.addEventListener('click', function() { setPlaying(!playing); });
  if (previous) previous.addEventListener('click', function() { step(-1); });
  if (next) next.addEventListener('click', function() { step(1); });

  for (var j = 0; j < slides.length; j++) {
    if (slides[j].classList.contains('active')) slides[j].removeAttribute('aria-hidden');
    else slides[j].setAttribute('aria-hidden', 'true');
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  setPlaying(!(reduce && reduce.matches));
  if (reduce && reduce.addEventListener) {
    reduce.addEventListener('change', function(event) {
      if (event.matches) setPlaying(false);
    });
  }
})();

/* ===== Linux download chooser ===== */
(function() {
  'use strict';
  var modal = document.getElementById('linuxDownloadModal');
  if (!modal) return;
  var openers = document.querySelectorAll('[data-linux-download]');
  var lastFocus = null;
  function openModal(event) {
    event.preventDefault();
    lastFocus = event.currentTarget;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    var closeBtn = modal.querySelector('[data-linux-modal-close]');
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  for (var i = 0; i < openers.length; i++) {
    openers[i].addEventListener('click', openModal);
  }
  var close = modal.querySelector('[data-linux-modal-close]');
  if (close) close.addEventListener('click', closeModal);
  modal.addEventListener('click', function(event) {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });
})();

/* ===== Feature and problem card masonry fallback for browsers without Grid Lanes ===== */
(function() {
  'use strict';
  var grids = document.querySelectorAll('#topFeatures, #moreFeatures, #why-sorana .problem-grid');
  if (!grids.length) return;
  if (window.CSS && CSS.supports && CSS.supports('display', 'grid-lanes')) return;
  var pending = false;

  function isCard(el) {
    return el.classList.contains('feature-card') || el.classList.contains('problem-card');
  }

  function layoutGrid(grid) {
    if (grid.getBoundingClientRect().width === 0) return;
    var style = getComputedStyle(grid);
    var gap = parseFloat(style.columnGap) || 16;
    var unit = parseFloat(style.gridAutoRows) || 4;
    var cards = grid.children;
    var measured = [];
    var i, card, height;
    for (i = 0; i < cards.length; i++) {
      card = cards[i];
      if (!isCard(card)) continue;
      height = card.getBoundingClientRect().height;
      if (height > 0) measured.push([card, height]);
    }
    for (i = 0; i < measured.length; i++) {
      card = measured[i][0];
      var span = Math.ceil((measured[i][1] + gap) / unit);
      var value = 'span ' + span;
      if (card.style.gridRowEnd !== value) card.style.gridRowEnd = value;
    }
  }

  function layoutAll() {
    for (var i = 0; i < grids.length; i++) layoutGrid(grids[i]);
  }

  function scheduleLayout() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(function() {
      pending = false;
      layoutAll();
    });
  }

  for (var g = 0; g < grids.length; g++) {
    grids[g].classList.add('masonry-fallback');
  }

  layoutAll();

  if ('ResizeObserver' in window) {
    var observer = new ResizeObserver(scheduleLayout);
    for (var j = 0; j < grids.length; j++) {
      var cards = grids[j].children;
      for (var k = 0; k < cards.length; k++) {
        if (isCard(cards[k])) observer.observe(cards[k]);
      }
    }
  } else {
    window.addEventListener('resize', scheduleLayout);
  }

  var toggleBtn = document.getElementById('toggleFeatures');
  if (toggleBtn) toggleBtn.addEventListener('click', scheduleLayout);
})();

/* ===== Fit fixed AdSense slots to their container ===== */
(function() {
  'use strict';
  var slots = document.querySelectorAll('.ad-container > ins.adsbygoogle');
  if (!slots.length) return;

  function fit(ins) {
    var box = ins.parentElement;
    var boxStyle = window.getComputedStyle(box);
    var available = box.clientWidth
      - parseFloat(boxStyle.paddingLeft)
      - parseFloat(boxStyle.paddingRight);
    var previous = parseFloat(box.style.getPropertyValue('--ad-scale'));
    var current = isFinite(previous) && previous > 0 ? previous : 1;
    var natural = ins.getBoundingClientRect().width / current;
    if (available <= 0 || natural <= 0) return;
    var scale = Math.min(1, available / natural);
    if (!isFinite(previous) || Math.abs(scale - previous) > 0.0001) {
      box.style.setProperty('--ad-scale', String(scale));
    }
  }

  var fitAll = function() {
    slots.forEach(fit);
  };

  slots.forEach(function(ins) {
    fit(ins);
    if ('ResizeObserver' in window) {
      new ResizeObserver(function() { fit(ins); }).observe(ins.parentElement);
    }
    new MutationObserver(function() { fit(ins); }).observe(ins, {
      attributes: true,
      attributeFilter: ['style'],
      childList: true,
      subtree: true
    });
  });

  window.addEventListener('load', fitAll);
  window.addEventListener('resize', fitAll);
})();

/* ===== Show a focus ring around clipped video frames ===== */
(function() {
  'use strict';
  var box = document.querySelector('.overview-video');
  var frame = box && box.querySelector('iframe');
  if (!frame) return;

  function sync() {
    box.classList.toggle('is-focused', document.activeElement === frame);
  }

  window.addEventListener('blur', sync);
  window.addEventListener('focus', sync);
  document.addEventListener('focusin', sync);
  document.addEventListener('focusout', sync);
})();

/* ===== Variant B: Chapter / Pillar Tabs & Expand Toggles ===== */
(function() {
  'use strict';
  document.querySelectorAll('[data-tabs-group]').forEach(function(group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(group.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length || !panels.length) return;

    function activate(tab) {
      var targetId = tab.getAttribute('data-tab-target');
      tabs.forEach(function(t) {
        var isActive = t === tab;
        t.setAttribute('aria-selected', String(isActive));
        t.classList.toggle('active', isActive);
      });
      panels.forEach(function(p) {
        p.hidden = p.id !== targetId;
      });
    }

    tabs.forEach(function(tab, idx) {
      tab.addEventListener('click', function() { activate(tab); });
      tab.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var dir = e.key === 'ArrowRight' ? 1 : -1;
          var next = tabs[(idx + dir + tabs.length) % tabs.length];
          next.focus();
          activate(next);
        }
      });
    });
  });

  var compBtn = document.getElementById('toggleComparison');
  if (compBtn) {
    compBtn.addEventListener('click', function() {
      var extras = document.querySelectorAll('[data-comp-extra]');
      var expanded = compBtn.getAttribute('aria-expanded') === 'true';
      extras.forEach(function(row) {
        row.classList.toggle('is-collapsed-row', expanded);
      });
      compBtn.setAttribute('aria-expanded', String(!expanded));
      var totalComparisons = document.querySelectorAll('#comparison tbody tr').length || 18;
      compBtn.textContent = expanded ? 'Show all ' + totalComparisons + ' comparisons ↓' : 'Show fewer comparisons ↑';
    });
  }

  var faqBtn = document.getElementById('toggleFaq');
  if (faqBtn) {
    faqBtn.addEventListener('click', function() {
      var extras = document.querySelectorAll('[data-faq-extra]');
      var expanded = faqBtn.getAttribute('aria-expanded') === 'true';
      extras.forEach(function(item) {
        item.classList.toggle('is-collapsed-faq', expanded);
      });
      faqBtn.setAttribute('aria-expanded', String(!expanded));
      faqBtn.textContent = expanded ? 'Show ' + extras.length + ' more questions ↓' : 'Show fewer questions ↑';
    });
  }
})();
