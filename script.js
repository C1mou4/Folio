/* =========================================================
   Portfolio — interactions
   1. Année du footer
   2. Thème clair / sombre
   3. En-tête au défilement
   4. Menu mobile
   5. Lien de navigation actif
   6. Apparition au défilement
   ========================================================= */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  /* ---------- 1. Année du footer ---------- */
  var yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 2. Thème clair / sombre ---------- */
  var themeToggle = doc.getElementById('theme-toggle');
  var themeColor = doc.querySelector('meta[name="theme-color"]');
  var systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (themeToggle) {
      var label = theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre';
      themeToggle.setAttribute('aria-label', label);
      themeToggle.setAttribute('title', label);
    }

    if (themeColor) {
      themeColor.setAttribute('content', theme === 'dark' ? '#0b0e17' : '#f7f8fb');
    }
  }

  applyTheme(currentTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (err) {
        /* stockage indisponible : le thème reste actif pour la session */
      }
    });
  }

  // Suit le thème du système si l'utilisateur n'a rien choisi
  if (systemDark.addEventListener) {
    systemDark.addEventListener('change', function (event) {
      var saved = null;
      try {
        saved = localStorage.getItem('theme');
      } catch (err) {}
      if (!saved) applyTheme(event.matches ? 'dark' : 'light');
    });
  }

  /* ---------- 3. En-tête au défilement ---------- */
  var header = doc.getElementById('site-header');

  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- 4. Menu mobile ---------- */
  var menuToggle = doc.getElementById('menu-toggle');
  var nav = doc.getElementById('nav');

  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
    doc.body.classList.remove('nav-open');
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuToggle.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      doc.body.classList.toggle('nav-open', open);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 780) closeMenu();
    });
  }

  /* ---------- 5. Lien de navigation actif ---------- */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks
    .map(function (link) {
      return doc.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (sections.length && 'IntersectionObserver' in window) {
    var visibleSections = new Map();

    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visibleSections.set(entry.target.id, entry.isIntersecting);
        });
        var current = sections.find(function (section) {
          return visibleSections.get(section.id);
        });
        if (current) setActive(current.id);
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------- 6. Apparition au défilement ---------- */
  var revealEls = doc.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) {
      el.classList.add('visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }
})();
