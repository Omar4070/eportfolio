/* ============================================================================
   APP.JS — builds every page from content.js
   You normally never need to edit this file. All text lives in content.js.
   ========================================================================= */
(function () {
  'use strict';

  var html = document.documentElement;
  var ROOT = html.getAttribute('data-root') || '';          // "" on the home page, "../" in /pages
  var PAGE = html.getAttribute('data-page') || 'home';      // file name of the page, without .html
  var IN_PAGES = ROOT === '../';

  /* --------------------------------------------------------------------------
     SITE STRUCTURE (fixed by the ePortfolio guidelines — do not reorder)
     ------------------------------------------------------------------------ */
  var SITEMAP = [
    { id: 'about', label: 'About', pages: [
      { file: 'about-biography', label: 'Biography', type: 'biography' },
      { file: 'about-linkedin', label: 'LinkedIn', type: 'linkedin' },
      { file: 'about-email', label: 'Email', type: 'email' }
    ] },
    { id: 'cv', label: 'CV', pages: [
      { file: 'cv', label: 'CV', type: 'cv' },
      { file: 'cv-video-resume', label: 'Video Resume', type: 'video' }
    ] },
    { id: 'career', label: 'Career Development', pages: [
      { file: 'career-job-fair', label: 'Job Fair', type: 'events', key: 'jobFair', min: 1, noun: 'job fair' },
      { file: 'career-conferences-seminars', label: 'Conferences & Seminars', type: 'events', key: 'conferences', min: 6, noun: 'conference or seminar' },
      { file: 'career-inspirational-talks', label: 'Inspirational Talks', type: 'events', key: 'inspirationalTalks', min: 3, noun: 'inspirational talk' },
      { file: 'career-community-engagement', label: 'Community Engagement Events', type: 'events', key: 'communityEngagement', min: 3, noun: 'community engagement event' },
      { file: 'career-workshops', label: 'Workshops', type: 'events', key: 'workshops', min: 3, noun: 'workshop' }
    ] },
    { id: 'accomplishments', label: 'Accomplishments', pages: [
      { file: 'accomplishments-extracurricular', label: 'Extracurricular Activities', type: 'events', key: 'extracurricular', noun: 'activity' },
      { file: 'accomplishments-certificates', label: 'Professional Certificates', type: 'events', key: 'certificates', noun: 'certificate', fit: 'contain' },
      { file: 'accomplishments-rewards', label: 'Rewards', type: 'events', key: 'rewards', noun: 'reward', reflection: 'About this recognition' },
      { file: 'accomplishments-competitions', label: 'Competitions', type: 'events', key: 'competitions', noun: 'competition' }
    ] },
    { id: 'testimonials', label: 'Testimonials', pages: [
      { file: 'testimonials-professors', label: 'Professors', type: 'testimonials', key: 'testimonialsProfessors', suggest: 2, noun: 'professor testimonial' },
      { file: 'testimonials-employers', label: 'Employers', type: 'testimonials', key: 'testimonialsEmployers', suggest: 2, noun: 'employer testimonial' }
    ] },
    { id: 'academic', label: 'Academic Journey', pages: [
      { file: 'academic-internships', label: 'Internships', type: 'events', key: 'internships', noun: 'internship', reflection: 'What I did & learned' },
      { file: 'academic-projects', label: 'Projects', type: 'projects', key: 'projects' },
      { file: 'academic-courses', label: 'Interesting Courses', type: 'courses', key: 'courses', noun: 'course' },
      { file: 'academic-company-visits', label: 'Company Visits', type: 'events', key: 'companyVisits', noun: 'company visit' }
    ] }
  ];

  var PROJECT_GROUPS = [
    { category: 'Course', label: 'Course projects', noun: 'course project' },
    { category: 'EOF', label: 'EOF project', noun: 'EOF project' },
    { category: 'SDBB', label: 'SDBB', noun: 'SDBB project' },
    { category: 'Business Game', label: 'Business Game', noun: 'Business Game' },
    { category: 'Consultancy', label: 'Consultancy', noun: 'consultancy project' }
  ];

  // Which sections and page intros feed the "Recent highlights" on the home page
  var HIGHLIGHT_KEYS = ['internships', 'conferences', 'workshops', 'companyVisits', 'inspirationalTalks', 'communityEngagement', 'certificates', 'jobFair', 'competitions'];
  var INTRO_KEYS = {
    jobFair: 'jobFair', conferences: 'conferences', inspirationalTalks: 'inspirationalTalks',
    communityEngagement: 'communityEngagement', workshops: 'workshops', extracurricular: 'extracurricular',
    certificates: 'certificates', rewards: 'rewards', competitions: 'competitions',
    testimonialsProfessors: 'professors', testimonialsEmployers: 'employers', internships: 'internships',
    projects: 'projects', courses: 'courses', companyVisits: 'companyVisits'
  };

  /* --------------------------------------------------------------------------
     ICONS (inline SVG, stroke = currentColor)
     ------------------------------------------------------------------------ */
  function svg(paths, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + '</svg>';
  }
  var ICON = {
    calendar: svg('<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>'),
    org: svg('<path d="M4 21V6.5a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 14 6.5V21M14 10h4.5a1.5 1.5 0 0 1 1.5 1.5V21M2.5 21h19M7.5 9h3M7.5 13h3M7.5 17h3"/>'),
    pin: svg('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>'),
    linkedin: svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.25v.01M12 17v-6.5M12 13.5c0-1.7 1.1-3 2.6-3S17 11.6 17 13.5V17"/>'),
    external: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    up: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'),
    download: svg('<path d="M12 4v11M7 10.5l5 5 5-5M4.5 19.5h15"/>'),
    chevron: svg('<path d="m6 9 6 6 6-6"/>', 'chev'),
    menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    image: svg('<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>'),
    copy: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
    check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
    video: svg('<rect x="2.5" y="5" width="14" height="14" rx="2.5"/><path d="m16.5 10 5-3v10l-5-3"/>'),
    file: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
    quote: '<svg class="icon quote-mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13 9c-4.4 1.2-7 4.6-7 9.4V24h7v-7H9.6c.3-2.6 1.7-4.3 4.1-5.1zm13 0c-4.4 1.2-7 4.6-7 9.4V24h7v-7h-3.4c.3-2.6 1.7-4.3 4.1-5.1z"/></svg>'
  };

  /* --------------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------------ */
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function has(value) { return typeof value === 'string' ? value.trim() !== '' : value != null; }
  function isExternal(url) { return /^(https?:)?\/\//i.test(url); }
  function safeUrl(url) {
    url = String(url || '').trim();
    if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
    if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return '#';            // blocks javascript: and other schemes
    return url;
  }
  function asset(path) {                                         // content paths are written from the site root
    path = String(path || '').trim();
    if (!path) return '';
    if (isExternal(path) || /^data:image\//i.test(path)) return path;
    return ROOT + path.replace(/^\.?\//, '');
  }
  // A full address for a picture used inside CSS (a url() in a CSS variable is read from the stylesheet's folder)
  function absUrl(path) { try { return new URL(asset(path), document.baseURI).href; } catch (e) { return asset(path); } }
  function pageHref(file) { return (IN_PAGES ? '' : 'pages/') + file + '.html'; }
  function homeHref() { return ROOT + 'index.html'; }
  function findPage(file) {
    for (var i = 0; i < SITEMAP.length; i++) {
      for (var j = 0; j < SITEMAP[i].pages.length; j++) {
        if (SITEMAP[i].pages[j].file === file) return { section: SITEMAP[i], page: SITEMAP[i].pages[j] };
      }
    }
    return null;
  }
  function list(key) { var v = C[key]; return Array.isArray(v) ? v.filter(Boolean) : []; }
  function showPh() { return !(C.settings && C.settings.showPlaceholders === false); }

  /* Dates: "2026-11-12", "2026-11" or "2026"; endDate may also be "present" */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function parseDate(s) {
    var m = /^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?$/.exec(String(s || '').trim());
    if (!m) return null;
    return { y: +m[1], m: m[2] ? +m[2] : null, d: m[3] ? +m[3] : null };
  }
  function fmtOne(p, withYear) {
    var out = '';
    if (p.d) out += p.d + ' ';
    if (p.m) out += MONTHS[p.m - 1] + (withYear ? ' ' : '');
    if (withYear || !p.m) out += p.y;
    return out.trim();
  }
  function formatDate(start, end) {
    var a = parseDate(start);
    if (!a) return has(start) ? String(start) : '';
    if (!has(end)) return fmtOne(a, true);
    if (/^present$/i.test(String(end).trim())) return fmtOne(a, true) + ' – Present';
    var b = parseDate(end);
    if (!b) return fmtOne(a, true) + ' – ' + end;
    if (a.y === b.y && a.m && b.m && a.m === b.m && a.d && b.d) return a.d + '–' + b.d + ' ' + MONTHS[a.m - 1] + ' ' + a.y;
    if (a.y === b.y && a.m && b.m) return fmtOne(a, false) + ' – ' + fmtOne(b, true);
    return fmtOne(a, true) + ' – ' + fmtOne(b, true);
  }
  function sortKey(item) { var p = parseDate(item && item.date); return p ? (p.y * 10000 + (p.m || 0) * 100 + (p.d || 0)) : -1; }
  function newestFirst(items) {
    return items.map(function (it, i) { return { it: it, i: i }; })
      .sort(function (x, y) { var d = sortKey(y.it) - sortKey(x.it); return d !== 0 ? d : x.i - y.i; })
      .map(function (o) { return o.it; });
  }

  /* --------------------------------------------------------------------------
     CONTENT CHECK — friendly message if content.js has a typo
     ------------------------------------------------------------------------ */
  var C = window.PORTFOLIO;
  if (!C || typeof C !== 'object') {
    var err = window.__contentError;
    var main0 = document.getElementById('main');
    if (main0) {
      main0.innerHTML = '<div class="container content-error" role="alert"><h1>The content file could not be read</h1>' +
        '<p>There is probably a small typo in <code>content.js</code>' + (err && err.line ? ' near <strong>line ' + esc(err.line) + '</strong>' : '') + '.</p>' +
        '<p>Check for a missing comma <code>,</code> between entries, a missing quote <code>"</code>, or an unclosed bracket <code>}</code> or <code>]</code>. ' +
        'Press <kbd>F12</kbd> and open the <em>Console</em> tab to see the exact line.</p>' +
        (err && err.msg ? '<p class="small">Browser message: ' + esc(err.msg) + '</p>' : '') + '</div>';
    }
    return;
  }

  var P = C.profile || {};
  if (C.settings && has(C.settings.accentColor)) html.style.setProperty('--accent', C.settings.accentColor);

  // Animations: on unless content.js says  animations: false,  and always off when the visitor's
  // system asks for reduced motion (the CSS then shows the finished page straight away).
  var MOTION = !(C.settings && C.settings.animations === false);
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (MOTION) html.classList.add('motion');

  // A heading line that rises from behind its own baseline
  function mask(innerHtml, delayMs) {
    return '<span class="reveal-mask"><span data-line style="--d:' + delayMs + 'ms">' + innerHtml + '</span></span>';
  }

  /* --------------------------------------------------------------------------
     HEADER + NAVIGATION
     ------------------------------------------------------------------------ */
  var current = findPage(PAGE);
  html.setAttribute('data-chapter', current ? current.section.id : (PAGE === 'home' ? 'home' : 'about'));

  function initials(name) {
    if (has(P.initials)) return P.initials;
    return String(name || '').split(/\s+/).filter(Boolean).slice(0, 3)
      .map(function (w) { return w.charAt(0).toUpperCase(); }).join('');
  }

  function renderHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var desktop = '<ul class="menu">';
    var mobile = '';
    SITEMAP.forEach(function (section) {
      var isCur = current && current.section.id === section.id;
      var subId = 'submenu-' + section.id;
      desktop += '<li class="menu-item chapter-' + section.id + (isCur ? ' is-current' : '') + '">' +
        '<button type="button" class="menu-btn" aria-expanded="false" aria-controls="' + subId + '">' +
        '<span>' + esc(section.label) + '</span>' + ICON.chevron +
        (isCur ? '<span class="nav-ink" aria-hidden="true"></span>' : '') + '</button>' +
        '<ul class="submenu" id="' + subId + '">';
      mobile += '<div class="mobile-group chapter-' + section.id + '"><p class="mobile-heading' + (isCur ? ' is-current' : '') + '">' + esc(section.label) + '</p><ul>';
      section.pages.forEach(function (pg) {
        var on = PAGE === pg.file;
        var attrs = 'href="' + pageHref(pg.file) + '"' + (on ? ' aria-current="page"' : '');
        desktop += '<li><a ' + attrs + '>' + esc(pg.label) + '</a></li>';
        mobile += '<li><a ' + attrs + '>' + esc(pg.label) + '</a></li>';
      });
      desktop += '</ul></li>';
      mobile += '</ul></div>';
    });
    desktop += '</ul>';

    header.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand" href="' + homeHref() + '"' + (PAGE === 'home' ? ' aria-current="page"' : '') + '>' +
          '<span class="brand-mark" aria-hidden="true">' + esc(initials(P.name)) + '</span>' +
          '<span class="brand-text"><span class="brand-name">' + esc(P.name) + '</span><span class="brand-sub">ePortfolio</span></span>' +
        '</a>' +
        '<nav class="main-nav" aria-label="Main">' + desktop + '</nav>' +
        '<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="mobile-menu">' +
          '<span class="burger" aria-hidden="true"><span></span></span><span class="visually-hidden">Menu</span></button>' +
      '</div>' +
      '<nav class="mobile-menu" id="mobile-menu" aria-label="Main (mobile)" hidden><div class="container">' +
        '<a class="mobile-home" href="' + homeHref() + '"' + (PAGE === 'home' ? ' aria-current="page"' : '') + '>Home</a>' +
        '<div class="mobile-grid">' + mobile + '</div></div></nav>';

    setupDesktopMenu(header);
    setupMobileMenu(header);
  }

  function setupDesktopMenu(header) {
    var items = Array.prototype.slice.call(header.querySelectorAll('.menu-item'));
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    var timers = new WeakMap();

    function open(item, on) {
      var btn = item.querySelector('.menu-btn');
      item.classList.toggle('is-open', on);
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    }
    function closeAll(except) { items.forEach(function (it) { if (it !== except) open(it, false); }); }

    items.forEach(function (item) {
      var btn = item.querySelector('.menu-btn');
      var links = function () { return Array.prototype.slice.call(item.querySelectorAll('.submenu a')); };

      btn.addEventListener('click', function () {
        // If the mouse just opened it by hovering, a click should keep it open, not close it
        var willOpen = item.getAttribute('data-hover-open') === '1' ? true : !item.classList.contains('is-open');
        item.removeAttribute('data-hover-open');
        closeAll(item);
        open(item, willOpen);
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); closeAll(item); open(item, true); links()[0].focus(); }
      });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && item.classList.contains('is-open')) { open(item, false); btn.focus(); }
        var ls = links(), idx = ls.indexOf(document.activeElement);
        if (idx === -1) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); ls[(idx + 1) % ls.length].focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); if (idx === 0) btn.focus(); else ls[idx - 1].focus(); }
      });
      item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) open(item, false); });

      item.addEventListener('mouseenter', function () {
        if (!canHover.matches) return;
        clearTimeout(timers.get(item));
        if (!item.classList.contains('is-open')) item.setAttribute('data-hover-open', '1');
        closeAll(item); open(item, true);
      });
      item.addEventListener('mouseleave', function () {
        if (!canHover.matches) return;
        timers.set(item, setTimeout(function () {
          if (item.contains(document.activeElement) && document.activeElement !== btn) return; // keyboard user is inside
          item.removeAttribute('data-hover-open');
          open(item, false);
        }, 180));
      });
    });

    document.addEventListener('click', function (e) { if (!header.contains(e.target)) closeAll(); });
  }

  function setupMobileMenu(header) {
    var toggle = header.querySelector('.nav-toggle');
    var panel = header.querySelector('#mobile-menu');
    var mq = window.matchMedia('(min-width: 1080px)');

    function setOpen(on, returnFocus) {
      panel.hidden = !on;
      toggle.setAttribute('aria-expanded', on ? 'true' : 'false');
      document.body.classList.toggle('menu-open', on);
      if (on) { var cur = panel.querySelector('[aria-current="page"]') || panel.querySelector('a'); if (cur) cur.focus(); }
      else if (returnFocus) toggle.focus();
    }
    toggle.addEventListener('click', function () { setOpen(panel.hidden); });
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setOpen(false, true); return; }
      if (e.key !== 'Tab') return;                       // keep focus inside the open menu
      var f = Array.prototype.slice.call(panel.querySelectorAll('a'));
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); toggle.focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); toggle.focus(); }
    });
    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) setOpen(false, true);
      if (e.key === 'Tab' && !e.shiftKey && !panel.hidden) { var f = panel.querySelector('a'); if (f) { e.preventDefault(); f.focus(); } }
    });
    var onChange = function () { if (mq.matches && !panel.hidden) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else mq.addListener(onChange);
  }

  /* --------------------------------------------------------------------------
     FOOTER
     ------------------------------------------------------------------------ */
  // A terminal window's title bar: three dots and a title
  function termBar(title, extra) {
    return '<div class="term-bar" aria-hidden="true"><span class="dot"></span><span class="dot"></span><span class="dot"></span>' +
      '<span class="term-title">' + esc(title) + '</span>' + (extra || '') + '</div>';
  }
  // A shell command line (decoration: screen readers skip it)
  function cmd(text) {
    return '<p class="cmd" aria-hidden="true"><span class="ps1">$</span> <span data-type>' + esc(text) + '</span></p>';
  }

  function renderFooter() {
    var footer = document.getElementById('site-footer');
    if (!footer) return;
    var H = C.home || {};
    var year = new Date().getFullYear();
    footer.innerHTML =
      '<div class="container"><div class="postcard term">' + termBar('contact.sh') +
        '<div class="postcard-body">' +
          '<div class="postcard-message"><h2 class="signoff">' + esc(H.signoff || 'Thanks for reading.') + '</h2>' +
            (has(H.message) ? '<p>' + esc(H.message) + '</p>' : '') + '</div>' +
          '<div class="postcard-address">' +
            (has(P.photo) ? '<div class="stamp"><img src="' + esc(asset(P.photo)) + '" alt="" width="92" height="118" loading="lazy"></div>' : '') +
            '<ul class="address">' +
              (has(P.email) ? '<li><a href="mailto:' + esc(P.email) + '">' + ICON.mail + '<span>' + esc(P.email) + '</span></a></li>' : '') +
              (has(P.linkedin) ? '<li><a href="' + esc(safeUrl(P.linkedin)) + '" target="_blank" rel="noopener noreferrer">' + ICON.linkedin + '<span>LinkedIn</span><span class="visually-hidden"> (opens in a new tab)</span></a></li>' : '') +
              (has(P.location) ? '<li><span>' + ICON.pin + esc(P.location) + '</span></li>' : '') +
              '<li><a href="#top">' + ICON.up + '<span>Back to top</span></a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<p class="imprint">© ' + year + ' ' + esc(P.name) + ' · ePortfolio' +
          (MOTION && !REDUCED && !(C.settings && C.settings.backgroundCode === false)
            ? ' <button type="button" class="bg-toggle" aria-pressed="true">Background animation: on</button>' : '') + '</p>' +
      '</div></div>';
  }

  /* --------------------------------------------------------------------------
     SHARED PIECES
     ------------------------------------------------------------------------ */
  function pageHero(title, intro, extra) {
    var crumbs = '<nav class="breadcrumb" aria-label="Breadcrumb" data-load style="--d:0ms"><ol>' +
      '<li><a href="' + homeHref() + '"><span aria-hidden="true">~</span><span class="visually-hidden">Home</span></a></li>' +
      (current ? '<li><span>' + esc(current.section.label) + '</span></li>' : '') +
      '<li><span aria-current="page">' + esc(title) + '</span></li></ol></nav>';
    // Load sequence (under 1.2 s): the title rises, then the sentence, then the extras
    var text = '<div class="page-hero-text">' + crumbs +
      '<h1>' + mask(esc(title), 80) + '</h1>' +
      (has(intro) ? '<p class="lead" data-load style="--d:320ms">' + esc(intro) + '</p>' : '') +
      (extra ? '<div data-load style="--d:400ms">' + extra + '</div>' : '') + '</div>';
    var pages = sectionPages();
    return '<section class="page-hero"><div class="container' + (pages ? ' page-hero-grid' : '') + '">' + text + pages + '</div></section>';
  }

  // The pages of the current section: a list beside the title (tabs on phones).
  // The paper behind the current page slides to the new one when you change page.
  function sectionPages() {
    if (!current || current.section.pages.length < 2) return '';
    var out = '<nav class="subnav" aria-label="' + esc(current.section.label) + ' pages"><p class="subnav-title">' + esc(current.section.label) + '</p><ul>';
    current.section.pages.forEach(function (pg) {
      var on = pg.file === PAGE;
      var n = pg.key ? list(pg.key).length : 0;
      out += '<li><a href="' + pageHref(pg.file) + '"' + (on ? ' aria-current="page"' : '') + '>' +
        (on ? '<span class="tab-ink" aria-hidden="true"></span>' : '') +
        '<span class="subnav-label">' + esc(pg.label) + '</span>' +
        (n ? '<span class="subnav-n">' + n + '<span class="visually-hidden"> ' + (n === 1 ? 'entry' : 'entries') + '</span></span>' : '') +
        '</a></li>';
    });
    return out + '</ul></nav>';
  }

  function subnav() { return ''; }                     // the page list now lives in the page header

  function placeholderCard(text, kind) {
    return '<article class="card card-placeholder' + (kind ? ' ' + kind : '') + '">' +
      '<span class="ph-icon">' + ICON.plus + '</span><p>' + esc(text) + '</p></article>';
  }

  function phInline(text) { return '<span class="ph-inline">' + esc(text) + '</span>'; }

  function media(item, fit) {
    if (has(item.image)) {
      var alt = has(item.imageAlt) ? item.imageAlt : item.title;
      var cls = 'card-media' + (item.fit === 'cover' ? ' fit-cover' : (fit === 'contain' || item.fit === 'contain' ? ' is-contain' : ''));
      var photos = [{ src: asset(item.image), alt: alt }].concat((Array.isArray(item.gallery) ? item.gallery : [])
        .filter(function (g) { return g && has(g.image); })
        .map(function (g) { return { src: asset(g.image), alt: has(g.alt) ? g.alt : item.title }; }));
      return '<div class="' + cls + '" style="--bg:url(&quot;' + esc(absUrl(item.image)) + '&quot;)"><button type="button" class="media-btn" data-full="' + esc(asset(item.image)) + '" data-caption="' + esc(alt) + '"' +
        (photos.length > 1 ? ' data-gallery="' + esc(JSON.stringify(photos)) + '"' : '') + '>' +
        '<img src="' + esc(asset(item.image)) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">' +
        (photos.length > 1 ? '<span class="media-count" aria-hidden="true">' + ICON.image + photos.length + '</span>' : '') +
        '<span class="visually-hidden">Enlarge image' + (photos.length > 1 ? ' (' + photos.length + ' photos)' : '') + '</span></button></div>';
    }
    if (!showPh()) return '';
    return '<div class="card-media is-missing"><div class="media-missing"><span>[Add photo or certificate]</span></div></div>';
  }

  function eventCard(item, cfg, headingLevel) {
    var h = headingLevel || 3;
    var date = formatDate(item.date, item.endDate);
    var meta = '';
    // Details set small and exact, like print: date, then who, then where
    if (has(date)) meta += '<li class="meta-date"><time datetime="' + esc(item.date) + '">' + esc(date) + '</time></li>';
    else if (showPh()) meta += '<li class="meta-date">' + phInline('[Add date]') + '</li>';
    if (has(item.role)) meta += '<li class="meta-role"><span class="visually-hidden">My role: </span>' + esc(item.role) + '</li>';
    if (has(item.organizer)) meta += '<li>' + esc(item.organizer) + '</li>';
    if (has(item.location)) meta += '<li>' + esc(item.location) + '</li>';

    var label = (cfg && cfg.reflection) || 'What I learned';
    var reflection = has(item.learned) ? '<p>' + esc(item.learned) + '</p>' : (showPh() ? '<p>' + phInline('[Add 2–3 sentences: ' + label.charAt(0).toLowerCase() + label.slice(1) + ']') + '</p>' : '');
    var tags = Array.isArray(item.tags) && item.tags.length ? '<ul class="tags" aria-label="Skills">' + item.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '';
    var link = item.link && has(item.link.url) ? '<a class="card-link" href="' + esc(safeUrl(item.link.url)) + '"' + (isExternal(item.link.url) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
      esc(item.link.label || 'Learn more') + ICON.external + (isExternal(item.link.url) ? '<span class="visually-hidden"> (opens in a new tab)</span>' : '') + '</a>' : '';

    return '<article class="card">' + media(item, cfg && cfg.fit) +
      '<div class="card-body"><h' + h + ' class="card-title">' + esc(item.title || '[Add title]') + '</h' + h + '>' +
      (meta ? '<ul class="card-meta">' + meta + '</ul>' : '') +
      (reflection ? '<div class="card-reflection"><p class="reflection-label">' + esc(label) + '</p>' + reflection + '</div>' : '') +
      tags + link + '</div></article>';
  }

  function progressNote(filled, min) {
    if (!min || filled >= min || !showPh()) return '';
    return '<p class="progress-note"><span class="progress-dot" aria-hidden="true"></span>' + filled + ' of ' + min + ' required added — ' + (min - filled) + ' to add</p>';
  }

  function placeholdersFor(cfg, filled, target) {
    if (!showPh()) return '';
    var out = '';
    for (var n = filled + 1; n <= target; n++) {
      var text = cfg.type === 'testimonials'
        ? '[Add ' + cfg.noun + ' #' + n + ': quote, name, role, organization]'
        : cfg.type === 'courses'
          ? '[Add ' + cfg.noun + ' #' + n + ': course name, code, what you learned]'
          : '[Add ' + cfg.noun + ' #' + n + ': name, date, organizer, photo, reflection]';
      out += placeholderCard(text, cfg.type === 'testimonials' ? 'is-quote' : '');
    }
    return out;
  }

  function introFor(key) {
    var intros = C.pageIntros || {};
    return intros[INTRO_KEYS[key] || key] || '';
  }

  /* --------------------------------------------------------------------------
     PAGE RENDERERS
     ------------------------------------------------------------------------ */
  function renderEventsPage(cfg) {
    var items = newestFirst(list(cfg.key));
    var target = cfg.min || cfg.suggest || 1;
    var cards = items.map(function (it) { return eventCard(it, cfg); }).join('') + placeholdersFor(cfg, items.length, target);
    return pageHero(cfg.label, introFor(cfg.key), progressNote(items.length, cfg.min)) + subnav() +
      '<section class="section container"><h2 class="visually-hidden">' + esc(cfg.label) + ': all entries</h2>' +
      (cards ? '<div class="card-grid">' + cards + '</div>' : '<p class="empty">Nothing here yet.</p>') + '</section>';
  }

  function renderProjectsPage(cfg) {
    var items = list(cfg.key);
    var known = PROJECT_GROUPS.map(function (g) { return g.category.toLowerCase(); });
    var groups = PROJECT_GROUPS.slice();
    var others = items.filter(function (p) { return known.indexOf(String(p.category || '').toLowerCase()) === -1; });
    if (others.length) groups.push({ category: '__other', label: 'Other projects', noun: 'project' });

    var blocks = groups.map(function (g) {
      var mine = g.category === '__other' ? others : items.filter(function (p) { return String(p.category || '').toLowerCase() === g.category.toLowerCase(); });
      mine = newestFirst(mine);
      var cards = mine.map(function (it) { return eventCard(it, { reflection: 'What I built & learned' }); }).join('');
      if (!mine.length && showPh()) cards = placeholderCard('[Add ' + g.noun + ': title, date, course or client, photo, what you built and learned]');
      var id = 'projects-' + g.category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return { n: mine.length, cards: cards, id: id, head: '<div class="group-head"><h2 id="' + id + '">' + esc(g.label) + '</h2>' + (mine.length ? '<span class="count">' + mine.length + '</span>' : '') + '</div>' };
    }).filter(function (b) { return b.cards; });

    var body = '', row = [];
    function flushRow() {
      if (!row.length) return;
      body += '<section class="section container project-row" aria-label="Project types">' +
        row.map(function (b) { return '<div class="project-col" role="group" aria-labelledby="' + b.id + '">' + b.head + b.cards + '</div>'; }).join('') + '</section>';
      row = [];
    }
    blocks.forEach(function (b) {
      if (b.n >= 2) {
        flushRow();
        body += '<section class="section container project-group" aria-labelledby="' + b.id + '">' + b.head + '<div class="card-grid">' + b.cards + '</div></section>';
      } else row.push(b);
    });
    flushRow();
    return pageHero(cfg.label, introFor('projects')) + body;
  }

  function renderCoursesPage(cfg) {
    var items = list(cfg.key);
    var cards = items.map(function (c) {
      var top = [c.code, c.term].filter(has).map(esc).join(' · ');
      var learned = has(c.learned) ? '<p>' + esc(c.learned) + '</p>' : (showPh() ? '<p>' + phInline('[Add 2–3 sentences: what I learned]') + '</p>' : '');
      return '<article class="card course-card"><div class="card-body">' +
        '<h3 class="card-title">' + esc(c.title || '[Add course name]') + '</h3>' +
        (top ? '<p class="course-meta">' + top + '</p>' : '') +
        (learned ? '<div class="card-reflection"><p class="reflection-label">What I learned</p>' + learned + '</div>' : '') +
        '</div></article>';
    }).join('') + placeholdersFor(cfg, items.length, 1);
    return pageHero(cfg.label, introFor('courses')) + subnav() +
      '<section class="section container"><h2 class="visually-hidden">' + esc(cfg.label) + ': all courses</h2><div class="card-grid">' + cards + '</div></section>';
  }

  function renderTestimonialsPage(cfg) {
    var items = list(cfg.key);
    var cards = items.map(function (t) {
      var avatar = has(t.photo) ? '<img class="quote-avatar" src="' + esc(asset(t.photo)) + '" alt="" loading="lazy" width="48" height="48">' : '';
      var role = [t.role, t.organization].filter(has).map(esc).join(', ');
      return '<figure class="card quote-card">' + ICON.quote +
        '<blockquote><p>' + esc(t.quote || '') + '</p></blockquote>' +
        '<figcaption>' + avatar + '<span><span class="quote-name">' + esc(t.name || '') + '</span>' +
        (role ? '<span class="quote-role">' + role + '</span>' : '') +
        (has(t.context) ? '<span class="quote-context">' + esc(t.context) + '</span>' : '') + '</span></figcaption></figure>';
    }).join('') + placeholdersFor(cfg, items.length, cfg.suggest || 1);
    return pageHero(cfg.label, introFor(cfg.key)) + subnav() +
      '<section class="section container"><h2 class="visually-hidden">' + esc(cfg.label) + ': testimonials</h2>' +
      (cards ? '<div class="card-grid quote-grid">' + cards + '</div>' : '<p class="empty">Nothing here yet.</p>') + '</section>';
  }

  function contactButtons() {
    return '<div class="btn-row">' +
      '<a class="btn btn-primary" href="' + pageHref('cv') + '">' + ICON.file + 'View CV</a>' +
      (has(P.linkedin) ? '<a class="btn btn-ghost" href="' + esc(safeUrl(P.linkedin)) + '" target="_blank" rel="noopener noreferrer">' + ICON.linkedin + 'LinkedIn<span class="visually-hidden"> (opens in a new tab)</span></a>' : '') +
      (has(P.email) ? '<a class="btn btn-ghost" href="' + pageHref('about-email') + '">' + ICON.mail + 'Email</a>' : '') +
      '</div>';
  }

  function renderBiography() {
    var B = C.biography || {};
    var paras = (B.paragraphs || []).filter(has).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') ||
      (showPh() ? '<p>' + phInline('[Add your biography: 2–4 short paragraphs]') + '</p>' : '');
    var facts = (B.facts || []).map(function (f) { return '<div><dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd></div>'; }).join('');
    var skills = (B.skills || []).length ? '<h2 class="h-small">Technical toolkit</h2><ul class="tags tags-lg">' + B.skills.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' : '';
    return pageHero('Biography', P.title + (has(P.program) ? ' · ' + P.program + ' at ' + (P.schoolShort || P.school || '') : '')) + subnav() +
      '<section class="section container bio-layout">' +
        '<div class="bio-aside">' +
          (has(P.photo) ? '<img class="bio-photo" src="' + esc(asset(P.photo)) + '" alt="' + esc(P.photoAlt || P.name) + '" width="413" height="531">' : '') +
          (facts ? '<dl class="facts">' + facts + '</dl>' : '') +
        '</div>' +
        '<div class="bio-main prose">' + paras + skills + contactButtons() + '</div>' +
      '</section>';
  }

  function contactCard(kind) {
    var isMail = kind === 'email';
    var intro = isMail ? (C.emailPage || {}).intro : (C.linkedinPage || {}).intro;
    var url = isMail ? 'mailto:' + (P.email || '') : safeUrl(P.linkedin);
    var display = isMail ? P.email : String(P.linkedin || '').replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
    var missing = isMail ? !has(P.email) : !has(P.linkedin);
    var actions = missing ? phInline(isMail ? '[Add your email in content.js → profile.email]' : '[Add your LinkedIn URL in content.js → profile.linkedin]') :
      '<div class="btn-row">' +
        (isMail
          ? '<a class="btn btn-primary" href="' + esc(url) + '?subject=' + encodeURIComponent('Hello from your ePortfolio') + '">' + ICON.mail + 'Send me an email</a>' +
            '<button type="button" class="btn btn-ghost" data-copy="' + esc(P.email) + '">' + ICON.copy + '<span class="copy-label">Copy address</span></button>'
          : '<a class="btn btn-primary" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + ICON.linkedin + 'View my LinkedIn profile<span class="visually-hidden"> (opens in a new tab)</span></a>') +
      '</div><p class="copy-status visually-hidden" role="status" aria-live="polite"></p>';
    return pageHero(isMail ? 'Email' : 'LinkedIn', intro) + subnav() +
      '<section class="section container"><div class="contact-card">' +
        (has(P.photo) ? '<img class="contact-photo" src="' + esc(asset(P.photo)) + '" alt="" width="96" height="96">' : '') +
        '<div class="contact-body"><p class="contact-name">' + esc(P.name) + '</p><p class="contact-role">' + esc(P.title) + '</p>' +
        '<p class="contact-value">' + (isMail ? ICON.mail : ICON.linkedin) + '<span>' + esc(display || '') + '</span></p>' + actions + '</div>' +
      '</div></section>';
  }

  function renderCV() {
    var cv = C.cv || {};
    var dl = (cv.downloads || []).filter(function (d) { return has(d.file); }).map(function (d, i) {
      return '<a class="btn ' + (i === 0 ? 'btn-primary' : 'btn-ghost') + '" href="' + esc(asset(d.file)) + '" download>' + ICON.download + esc(d.label) + '</a>';
    }).join('');
    var view;
    if (has(cv.file)) {
      var pdf = esc(asset(cv.file));
      view = '<div class="cv-frame">' +
        '<object class="cv-embed" data="' + pdf + '#view=FitH" type="application/pdf" aria-label="CV of ' + esc(P.name) + ' (PDF)">' +
          '<p class="cv-fallback">Your browser can\'t show the PDF here. <a href="' + pdf + '">Open the CV</a>.</p></object>' +
        (has(cv.preview) ? '<a class="cv-preview" href="' + pdf + '"><img src="' + esc(asset(cv.preview)) + '" alt="First page of the CV of ' + esc(P.name) + '" loading="lazy"><span>Tap to open the full PDF</span></a>' : '') +
        '</div>';
    } else {
      view = showPh() ? placeholderCard('[Add your CV: put the PDF in assets/cv and write its path in content.js → cv.file]', 'is-wide') : '';
    }
    var extra = has(cv.updated) ? '<p class="meta-line">Last updated ' + esc(cv.updated) + '</p>' : '';
    return pageHero('CV', 'My curriculum vitae. Read it here or download it as a PDF.', extra) + subnav() +
      '<section class="section container">' + (dl ? '<div class="btn-row cv-actions">' + dl + '</div>' : '') + view + '</section>';
  }

  function youtubeId(url) {
    var m = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{6,})/.exec(String(url || ''));
    return m ? m[1] : '';
  }

  function renderVideo() {
    var V = C.videoResume || {};
    var player;
    var id = youtubeId(V.youtube);
    if (id) {
      player = '<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(id) + '?rel=0" title="Video resume of ' + esc(P.name) + '" loading="lazy" ' +
        'allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
        '<p class="meta-line"><a href="' + esc(safeUrl(V.youtube)) + '" target="_blank" rel="noopener noreferrer">Watch on YouTube' + ICON.external + '<span class="visually-hidden"> (opens in a new tab)</span></a></p>';
    } else if (has(V.file)) {
      player = '<div class="video-frame"><video controls preload="metadata" playsinline src="' + esc(asset(V.file)) + '">' +
        '<a href="' + esc(asset(V.file)) + '">Download the video resume</a></video></div>';
    } else {
      player = showPh() ? '<div class="video-placeholder">' + ICON.video +
        '<p>[Add your video resume: upload it to YouTube as <strong>Unlisted</strong>, then paste the link in content.js → videoResume.youtube]</p></div>' : '';
    }
    return pageHero('Video Resume', V.intro) + subnav() + '<section class="section container">' + player + '</section>';
  }

  /* ---- Home page -----------------------------------------------------------
     The badge beside the room, what's inside (a receipt), about me (a letter),
     recent highlights, and the portfolio map.                                   */
  function renderHome() {
    var B = C.biography || {};
    var H = C.home || {};
    var firstPara = (B.paragraphs || []).filter(has)[0] || '';
    var words = String(P.name || '').trim().split(/\s+/);
    var nameLines = words.length > 1 ? [words[0], words.slice(1).join(' ')] : [P.name || ''];

    // 1. The terminal: a whoami session with the photo, name, role and actions
    var sentence = [has(P.program) ? P.program + ' student at ' + (P.schoolShort || P.school) + '.' : '', P.tagline].filter(has).join(' ');
    var user = String(P.name || 'me').split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, '');
    var badge = '<div class="badge term">' + termBar(user + '@medtech: ~') +
      '<div class="badge-body">' +
        cmd('whoami') +
        '<div class="whoami">' +
          (has(P.photo) ? '<img class="badge-photo" src="' + esc(asset(P.photo)) + '" alt="' + esc(P.photoAlt || P.name) + '" width="413" height="531" fetchpriority="high" data-load style="--d:200ms">' : '') +
          '<div><h1 class="hero-name" data-decode>' + nameLines.map(function (l) { return '<span class="name-line">' + esc(l) + '</span>'; }).join(' ') + '</h1>' +
          '<p class="hero-title">' + esc(P.title) + '</p></div>' +
        '</div>' +
        cmd('cat about.txt') +
        (sentence ? '<p class="hero-sentence">' + esc(sentence) + '</p>' : '') +
        '<div class="btn-row" data-load style="--d:700ms">' +
          '<a class="btn btn-primary btn-lg" href="' + pageHref('cv') + '">' + ICON.file + 'View CV</a>' +
          '<a class="btn btn-ghost btn-lg" href="' + pageHref('about-email') + '">' + ICON.mail + 'Contact</a></div>' +
        '<ul class="badge-links" data-load style="--d:760ms">' +
          (has(P.linkedin) ? '<li><a href="' + esc(safeUrl(P.linkedin)) + '" target="_blank" rel="noopener noreferrer">' + ICON.linkedin + 'LinkedIn<span class="visually-hidden"> (opens in a new tab)</span></a></li>' : '') +
          '<li><a href="' + pageHref('about-biography') + '">' + ICON.file + 'Biography</a></li>' +
          (has(P.location) ? '<li>' + ICON.pin + esc(P.location) + '</li>' : '') +
        '</ul>' +
        '<p class="cmd" aria-hidden="true"><span class="ps1">$</span> <span class="cursor"></span></p>' +
      '</div></div>';

    // 2. The monitor: real photographs and a clip from the portfolio, taking turns (see setupStage)
    var photos = (H.heroPhotos || []).filter(function (h) { return h && has(h.image); });
    var capFor = function (h) {
      return has(h.link) ? '<a class="stage-caption" href="' + esc(asset(h.link)) + '">' + esc(h.caption || '') + '</a>'
                         : '<span class="stage-caption">' + esc(h.caption || '') + '</span>';
    };
    var stage = photos.length ? '<div class="stage term" data-open>' + termBar('~/media/highlights') + '<div class="stage-frame">' +
      photos.map(function (h, i) {
        var cls = 'stage-photo' + (i === 0 ? ' is-on is-first' : '');
        var data = ' data-caption="' + esc(h.caption || '') + '" data-link="' + esc(has(h.link) ? asset(h.link) : '') + '"' + (i === 0 ? '' : ' aria-hidden="true"');
        if (has(h.video)) {
          return '<video class="' + cls + '" muted loop playsinline preload="' + (i === 0 ? 'auto' : 'none') + '" poster="' + esc(asset(h.image)) + '"' +
            ' aria-label="' + esc(h.alt || h.caption || '') + '"' + data + '><source src="' + esc(asset(h.video)) + '" type="video/mp4"></video>';
        }
        return '<img class="' + cls + '" src="' + esc(asset(h.image)) + '" alt="' + esc(h.alt || h.caption || '') + '"' +
          (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + data + '>';
      }).join('') + '</div>' +
      '<div class="stage-bar">' + (has(photos[0].caption) ? capFor(photos[0]) : '<span></span>') +
        (photos.length > 1 || photos.some(function (h) { return has(h.video); }) ? '<button type="button" class="stage-pause" hidden>Pause</button>' : '') +
      '</div></div>' : '';

    var hero = '<section class="hero" aria-label="Introduction"><div class="container hero-grid">' + badge + stage + '</div></section>';

    // 3. What's inside: the total, and the portfolio as a directory tree (real counts from content.js)
    var groups = [], total = 0;
    SITEMAP.forEach(function (sec) {
      var rows = sec.pages.filter(function (pg) { return pg.key && list(pg.key).length; }).map(function (pg) {
        var n = list(pg.key).length; total += n;
        return { label: pg.label, n: n, file: pg.file };
      });
      if (rows.length) groups.push({ id: sec.id, label: sec.label, rows: rows });
    });
    var receipt = total ? '<section class="band" aria-labelledby="receipt-h"><div class="container receipt-grid">' +
      '<div class="receipt-total">' +
        '<h2 id="receipt-h" class="section-title">' + esc(H.receiptTitle || "What's inside") + '</h2>' +
        (has(H.receiptNote) ? '<p class="receipt-note">' + esc(H.receiptNote) + '</p>' : '') +
        '<p class="total"><span class="total-num" data-roll>' + total + '</span><span class="total-cap">' + (total === 1 ? 'entry' : 'entries') + ' in this portfolio</span></p>' +
      '</div>' +
      '<div class="slip term">' + termBar('bash: ~/portfolio') + '<div class="slip-paper">' +
        '<div class="slip-head">' + cmd('tree --count ~/portfolio') + '</div>' +
        groups.map(function (g) {
          return '<div class="slip-group chapter-' + g.id + '"><p class="slip-group-name">' + esc(g.label) + '</p><ul>' +
            g.rows.map(function (r) {
              return '<li class="slip-row"><a href="' + pageHref(r.file) + '"><span>' + esc(r.label) + '</span><span class="slip-dots" aria-hidden="true"></span><span>' + r.n + '</span></a></li>';
            }).join('') + '</ul></div>';
        }).join('') +
        '<p class="slip-total"><span>total</span><span>' + total + '</span></p>' +
      '</div></div></div></section>' : '';

    // 4. About me, as a README
    var letter = '<section class="band" aria-labelledby="home-about-h"><div class="container"><article class="letter term">' + termBar('README.md') +
      '<div class="letter-sheet">' +
        '<div class="letter-head">' + (has(P.photo) ? '<img class="letter-portrait" src="' + esc(asset(P.photo)) + '" alt="" width="48" height="48" loading="lazy">' : '') +
        '<h2 id="home-about-h" class="section-title">About me</h2></div>' +
        '<p>' + esc(firstPara) + '</p>' +
        '<p class="letter-sign">' + esc(P.name) + '<span>' + esc(P.title) + '</span></p>' +
      '</div>' +
      '<div class="letter-strip">' +
        (has(P.email) ? '<a class="letter-email" href="mailto:' + esc(P.email) + '">' + ICON.mail + esc(P.email) + '</a>' : '<span></span>') +
        '<a class="btn btn-primary" href="' + pageHref('about-biography') + '">Read my full biography' + ICON.arrow + '</a>' +
      '</div></article></div></section>';

    // 5. Recent highlights: the newest dated entries with a picture (not already on the stage)
    var onStage = photos.map(function (h) { return h.image; });
    var pool = [];
    HIGHLIGHT_KEYS.forEach(function (key) {
      var cfgHit = null;
      SITEMAP.forEach(function (sx) { sx.pages.forEach(function (pg) { if (pg.key === key) cfgHit = pg; }); });
      list(key).forEach(function (it) { if (has(it.image) && sortKey(it) > 0 && onStage.indexOf(it.image) === -1) pool.push({ it: it, cfg: cfgHit }); });
    });
    pool.sort(function (a, c) { return sortKey(c.it) - sortKey(a.it); });
    var highlights = pool.slice(0, 3).map(function (h) {
      var date = formatDate(h.it.date, h.it.endDate);
      return '<a class="highlight" href="' + pageHref(h.cfg.file) + '">' +
        '<span class="highlight-media' + (h.cfg.fit === 'contain' ? ' is-contain' : '') + '" style="--bg:url(&quot;' + esc(absUrl(h.it.image)) + '&quot;)"><img src="' + esc(asset(h.it.image)) + '" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="highlight-body"><h3 class="highlight-title">' + esc(h.it.title) + '</h3>' +
        '<span class="highlight-meta">' + esc(h.cfg.label) + (date ? ' · ' + esc(date) : '') + '</span>' +
        (has(h.it.role) ? '<span class="highlight-role">' + esc(String(h.it.role).split(' · ')[0]) + '</span>' : '') + '</span></a>';
    }).join('');
    var highlightSection = highlights ? '<section class="band" aria-labelledby="home-hl-h"><div class="container">' +
      '<div class="section-head"><h2 id="home-hl-h" class="section-title">Recent highlights</h2></div>' +
      '<div class="highlight-grid">' + highlights + '</div></div></section>' : '';

    // 6. The portfolio map: one giant word, then a bar per section that opens to its pages
    var map = '<section class="band map-section" aria-labelledby="map-h"><div class="container"><div class="map-col">' +
      '<h2 id="map-h" class="map-word">' + esc(H.mapWord || 'Portfolio') + '</h2>' +
      '<div class="map-bars">' + SITEMAP.map(function (sec, i) {
        return '<details class="map-bar chapter-' + sec.id + '"' + (i === 0 ? ' open' : '') + '><summary><span>' + esc(sec.label) + '</span><span class="map-plus" aria-hidden="true"></span></summary>' +
          '<ul class="map-list">' + sec.pages.map(function (pg) {
            var n = pg.key ? list(pg.key).length : 0;
            return '<li><a href="' + pageHref(pg.file) + '"><span>' + esc(pg.label) + '</span><span class="map-n">' +
              (n ? n + (n === 1 ? ' entry' : ' entries') : ICON.arrow) + '</span></a></li>';
          }).join('') + '</ul></details>';
      }).join('') + '</div></div></div></section>';

    return hero + receipt + letter + highlightSection + map;
  }

  /* The photographs beside the badge take turns every 3 s, through a short signal glitch (makeGlitch).
     Paused off screen, in a hidden tab, by the button, and never under reduced motion. */
  function setupStage() {
    var stage = document.querySelector('.stage');
    if (!stage) return;
    var slides = Array.prototype.slice.call(stage.querySelectorAll('.stage-photo'));
    var cap = stage.querySelector('.stage-caption');
    var btn = stage.querySelector('.stage-pause');
    if (!slides.length || !MOTION || REDUCED) return;      // a still picture (a video shows its photo)
    if (btn) btn.hidden = false;
    var glitch = makeGlitch(stage.querySelector('.stage-frame'));
    if (glitch) stage.classList.add('has-glitch');          // the glitch replaces the crossfade
    var i = 0, timer = null, paused = false, onScreen = true;
    function moving() { return !paused && onScreen && !document.hidden; }
    function playIfVideo(el, on) {
      if (el.tagName !== 'VIDEO') return;
      if (on && moving()) { var pr = el.play(); if (pr && pr.catch) pr.catch(function () {}); } else el.pause();
    }
    function show(n) {
      slides[i].classList.remove('is-on'); slides[i].setAttribute('aria-hidden', 'true'); playIfVideo(slides[i], false);
      i = n;
      slides[i].classList.add('is-on'); slides[i].removeAttribute('aria-hidden'); playIfVideo(slides[i], true);
      if (cap) {
        cap.textContent = slides[i].getAttribute('data-caption') || '';
        var link = slides[i].getAttribute('data-link');
        if (cap.tagName === 'A' && link) cap.setAttribute('href', link);
      }
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function run() {
      stop();
      slides.forEach(function (el, k) { playIfVideo(el, k === i); });
      if (moving() && slides.length > 1) timer = setInterval(function () {
        var n = (i + 1) % slides.length;
        if (glitch) glitch(slides[i], slides[n], function () { show(n); glitch.warm(slides[(n + 1) % slides.length]); }); else show(n);
      }, 3000);
      if (glitch && timer) glitch.warm(slides[(i + 1) % slides.length]);
    }
    if (btn) btn.addEventListener('click', function () { paused = !paused; btn.textContent = paused ? 'Play' : 'Pause'; run(); });
    document.addEventListener('visibilitychange', run);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; run(); }).observe(stage);
    run();
  }

  /* A short "signal glitch" between two pictures on the home monitor, like a hacked screen:
     the picture splits into red and cyan, a few horizontal bands slip sideways and a faint green
     scan band flickers, for about half a second; the cut to the next picture happens at the peak.
     Drawn on a canvas above the pictures. Only used when motion is allowed (see setupStage). */
  function makeGlitch(frame) {
    var canvas = document.createElement('canvas');
    if (!frame || !canvas.getContext) return null;
    canvas.className = 'stage-glitch';
    canvas.setAttribute('aria-hidden', 'true');
    frame.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var DURATION = 520, CUT = 0.42, busy = false, posters = {};

    function poster(src) {
      if (!posters[src]) { var im = new Image(); im.src = src; posters[src] = im; }
      return posters[src];
    }
    // what the slide shows right now: the video's current frame, its photo until the clip has loaded, or the image
    function source(el) {
      if (el.tagName === 'VIDEO') {
        if (el.readyState >= 2 && el.videoWidth) return { img: el, w: el.videoWidth, h: el.videoHeight, still: false };
        var p = el.getAttribute('poster');
        if (!p) return null;
        el = poster(p);
      }
      return el.complete && el.naturalWidth ? { img: el, w: el.naturalWidth, h: el.naturalHeight, still: true } : null;
    }
    function layer(W, H) { var c = document.createElement('canvas'); c.width = W; c.height = H; return c; }
    // the picture as it sits in the frame (object-fit: cover), plus its red and its cyan half
    function prepare(el, W, H) {
      var s = source(el);
      if (!s) return null;
      if (s.still && el._glitch && el._glitch.W === W && el._glitch.H === H) return el._glitch;
      var base = layer(W, H), b = base.getContext('2d', { willReadFrequently: true });
      var k = Math.max(W / s.w, H / s.h), w = s.w * k, h = s.h * k;
      b.drawImage(s.img, (W - w) / 2, (H - h) / 2, w, h);
      var pic = { W: W, H: H, base: base };
      try {
        var px = b.getImageData(0, 0, W, H).data, red = b.createImageData(W, H), cyan = b.createImageData(W, H);
        for (var q = 0; q < px.length; q += 4) {
          red.data[q] = px[q]; red.data[q + 3] = 255;
          cyan.data[q + 1] = px[q + 1]; cyan.data[q + 2] = px[q + 2]; cyan.data[q + 3] = 255;
        }
        pic.red = layer(W, H); pic.red.getContext('2d').putImageData(red, 0, 0);
        pic.cyan = layer(W, H); pic.cyan.getContext('2d').putImageData(cyan, 0, 0);
      } catch (e) {}      // a picture the browser won't let a script read (site opened as a file): no colour split
      if (s.still) el._glitch = pic;
      return pic;
    }
    // one frame of the glitch; k (0 → 1 → 0) is how strong it is at this moment
    function draw(pic, k, W, H, D) {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, W, H);
      var split = Math.round(5 * D * k);
      if (pic.red) {
        ctx.drawImage(pic.cyan, -split, 0);
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(pic.red, split, 0);
        ctx.globalCompositeOperation = 'source-over';
      } else ctx.drawImage(pic.base, 0, 0);
      for (var n = 1 + Math.floor(k * 3.5); n > 0; n--) {
        var y = Math.random() * H, h = (3 + Math.random() * 26) * D, x = (Math.random() * 2 - 1) * 24 * D * k;
        ctx.drawImage(pic.base, 0, y, W, h, x, y, W, h);
      }
      if (Math.random() < .35 + k * .4) {
        ctx.fillStyle = 'rgba(63, 185, 80, .15)';
        ctx.fillRect(0, Math.random() * H, W, (6 + Math.random() * 26) * D);
      }
      ctx.fillStyle = 'rgba(212, 255, 221, .25)';
      ctx.fillRect(0, Math.random() * H, W, Math.max(1, Math.round(D)));
    }
    // drawn at CSS-pixel resolution (D = 1): it lasts half a second, and it keeps phones smooth
    function glitch(from, to, swap) {
      var D = 1;
      var W = Math.round(frame.clientWidth), H = Math.round(frame.clientHeight);
      var a = !busy && W && H ? prepare(from, W, H) : null, b = a ? prepare(to, W, H) : null;
      if (!b) { swap(); return; }            // nothing to draw yet: a plain cut
      busy = true;
      canvas.width = W; canvas.height = H;
      canvas.classList.add('is-on');
      var start = performance.now(), last = -1e3, cut = false;
      requestAnimationFrame(function tick(now) {
        var t = (now - start) / DURATION;
        if (!cut && t >= CUT) { cut = true; swap(); }
        if (t >= 1) { canvas.classList.remove('is-on'); ctx.clearRect(0, 0, W, H); busy = false; return; }
        if (now - last >= 45) { last = now; draw(t < CUT ? a : b, Math.sin(Math.PI * Math.max(0, t)), W, H, D); }   // a stepped, "digital" rhythm
        requestAnimationFrame(tick);
      });
    }
    // get a photo ready ahead of time, while the browser is idle (a clip's frame can't be: it moves)
    glitch.warm = function (el) {
      if (!el || el.tagName === 'VIDEO') return;
      var go = function () { var W = Math.round(frame.clientWidth), H = Math.round(frame.clientHeight); if (W && H) prepare(el, W, H); };
      var later = function () { if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 2000 }); else setTimeout(go, 600); };
      if (el.decode) el.decode().then(later, later); else later();     // decode the photo off the main thread first
    };
    return glitch;
  }


  /* --------------------------------------------------------------------------
     LIGHTBOX (click a card image to see it full size)
     ------------------------------------------------------------------------ */
  function setupLightbox() {
    var dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Image viewer');
    dialog.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close">' + ICON.close + '</button>' +
      '<figure><img alt=""><figcaption><span class="lb-caption"></span><span class="lb-count"></span></figcaption></figure>' +
      '<button type="button" class="lightbox-nav lb-prev" aria-label="Previous photo">‹</button>' +
      '<button type="button" class="lightbox-nav lb-next" aria-label="Next photo">›</button>';
    document.body.appendChild(dialog);
    var img = dialog.querySelector('img'), cap = dialog.querySelector('.lb-caption'), count = dialog.querySelector('.lb-count');
    var prev = dialog.querySelector('.lb-prev'), next = dialog.querySelector('.lb-next');
    var photos = [], at = 0;
    function show(n) {
      at = (n + photos.length) % photos.length;
      img.src = photos[at].src; img.alt = photos[at].alt || '';
      cap.textContent = photos[at].alt || '';
      count.textContent = photos.length > 1 ? (at + 1) + ' / ' + photos.length : '';
    }
    prev.addEventListener('click', function () { show(at - 1); });
    next.addEventListener('click', function () { show(at + 1); });
    dialog.addEventListener('keydown', function (e) {
      if (photos.length < 2) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
    });
    dialog.querySelector('.lightbox-close').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', function () { img.removeAttribute('src'); });

    document.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('.media-btn');
      if (!btn) return;
      photos = [{ src: btn.getAttribute('data-full'), alt: btn.getAttribute('data-caption') || '' }];
      try { var g = JSON.parse(btn.getAttribute('data-gallery') || 'null'); if (Array.isArray(g) && g.length) photos = g; } catch (err) {}
      if (typeof dialog.showModal !== 'function') { window.open(photos[0].src, '_blank', 'noopener'); return; }
      prev.hidden = next.hidden = photos.length < 2;
      show(0);
      dialog.showModal();
    });
  }

  /* Copy-to-clipboard button on the Email page */
  function setupCopy() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('[data-copy]');
      if (!btn) return;
      var text = btn.getAttribute('data-copy');
      var label = btn.querySelector('.copy-label');
      var status = document.querySelector('.copy-status');
      function done(ok) {
        if (label) label.textContent = ok ? 'Copied!' : 'Copy failed';
        if (status) status.textContent = ok ? 'Email address copied to the clipboard.' : 'Could not copy. Select the address and copy it manually.';
        setTimeout(function () { if (label) label.textContent = 'Copy address'; }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      else done(false);
    });
  }

  /* Card images: show posters, portraits and documents whole instead of cropping them */
  function setupImageFit() {
    function check(img) {
      var box = img.closest('.card-media, .highlight-media');
      if (!box || !img.naturalWidth || box.classList.contains('fit-cover')) return;
      var r = img.naturalWidth / img.naturalHeight;
      if (r < 1.2 || r > 1.9) box.classList.add('is-contain');
    }
    Array.prototype.forEach.call(document.querySelectorAll('.card-media img, .highlight-media img'), function (img) {
      if (img.complete) check(img); else img.addEventListener('load', function () { check(img); }, { once: true });
    });
  }

  /* --------------------------------------------------------------------------
     MOTION — scroll reveals, rising headings, rolling figures
     Recipes from the design-taste-frontend skill (references/motion.md):
     each thing arrives once, in reading order, and the finished page is what
     visitors with "reduce motion" (or animations: false) see.
     ------------------------------------------------------------------------ */
  function setupMotion() {
    if (!MOTION || REDUCED || !('IntersectionObserver' in window)) return;
    var mainEl = document.getElementById('main');
    if (!mainEl) return;

    // Section headings rise from behind their baseline
    Array.prototype.forEach.call(mainEl.querySelectorAll('.section-title, .group-head h2, .h-small, .map-word'), function (h) {
      if (h.children.length || h.closest('.letter')) return;   // plain-text headings, not inside the letter
      h.innerHTML = '<span class="reveal-mask"><span>' + h.innerHTML + '</span></span>';
      h.setAttribute('data-rise', '');
    });

    // Rolling figures: each digit rolls up to its value; the real number stays for screen readers
    Array.prototype.forEach.call(mainEl.querySelectorAll('[data-roll]'), function (el) {
      var value = el.textContent.trim();
      var shown = '<span class="roll__digits" aria-hidden="true">';
      var c = 0;
      for (var k = 0; k < value.length; k++) {
        var ch = value.charAt(k);
        if (!/\d/.test(ch)) { shown += esc(ch); continue; }
        shown += '<span class="roll__col"><span class="roll__strip" style="--d:' + ch + ';--c:' + (c++) + '"></span></span>';
      }
      el.innerHTML = '<span class="visually-hidden">' + esc(value) + '</span>' + shown + '</span>';
      el.classList.add('roll');
    });

    // Blocks that arrive as they scroll into view (each kind has its own manner in the CSS)
    // …and the parts of the postcard footer as you reach the end of the page
    Array.prototype.forEach.call(document.querySelectorAll('.postcard-message, .stamp, .address li'), function (el) { el.setAttribute('data-reveal', ''); });
    var targets = mainEl.querySelectorAll([
      '.card-grid > *', '.highlight-grid > *', '.facts > div', '.receipt-note', '.total', '.slip', '.letter', '.map-bar',
      '.bio-main > p', '.bio-main > .tags', '.bio-main > .btn-row', '.bio-photo',
      '.contact-photo', '.contact-body > *', '.cv-actions > .btn', '.cv-frame', '.video-frame', '.video-placeholder',
      '.subnav li', '.project-col', '[data-rise]'
    ].join(','));
    Array.prototype.forEach.call(targets, function (el) {
      if (!el.hasAttribute('data-rise')) el.setAttribute('data-reveal', '');
    });

    var start = Date.now();
    var io = new IntersectionObserver(function (entries) {
      // Elements arriving together are staggered in reading order (top to bottom, left to right)
      var arriving = entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
      arriving.sort(function (a, b) {
        var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        return Math.abs(ra.top - rb.top) > 8 ? ra.top - rb.top : ra.left - rb.left;
      });
      var base = Date.now() - start < 400 ? 260 : 0;     // on load: wait for the page title first
      arriving.forEach(function (el, i) {
        io.unobserve(el);
        var delay = base + Math.min(i, 4) * 80;
        el.style.setProperty('--delay', delay + 'ms');
        el.classList.add('is-in');
        // Afterwards give the element back its normal hover transitions
        setTimeout(function () {
          el.removeAttribute('data-reveal');
          el.removeAttribute('data-rise');
          el.classList.remove('is-in');
          el.style.removeProperty('--delay');
        }, delay + 1700);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    Array.prototype.forEach.call(document.querySelectorAll('[data-reveal], [data-rise]'), function (el) { io.observe(el); });
  }

  /* Terminal effects on the home page: each command types itself, and the name decrypts
     from random characters (a monospace font keeps every character the same width, so
     nothing moves). Real text is always in the page; screen readers get the name at once. */
  function setupTerminal() {
    if (!MOTION || REDUCED) return;
    var cmds = Array.prototype.slice.call(document.querySelectorAll('main .badge [data-type]'));
    cmds.forEach(function (el, n) {
      var text = el.textContent;
      el.textContent = '';
      setTimeout(function () {
        var k = 0;
        var t = setInterval(function () { k++; el.textContent = text.slice(0, k); if (k >= text.length) clearInterval(t); }, 32);
      }, n * 420);
    });
    var name = document.querySelector('main [data-decode]');
    if (!name) return;
    var lines = Array.prototype.slice.call(name.querySelectorAll('.name-line'));
    var full = name.textContent;
    name.setAttribute('aria-label', full);
    var glyphs = '01<>/\\{}[]#$%&*+=?!ABCDEFabcdef';
    var start = null, DURATION = 900, DELAY = 220;
    function frame(now) {
      if (start === null) start = now;
      var p = Math.max(0, Math.min(1, (now - start - DELAY) / DURATION));
      lines.forEach(function (line) {
        var text = line.getAttribute('data-text') || line.textContent;
        line.setAttribute('data-text', text);
        var shown = Math.floor(p * text.length);
        var out = '';
        for (var i = 0; i < text.length; i++) out += (i < shown || text[i] === ' ') ? text[i] : glyphs.charAt(Math.floor(Math.random() * glyphs.length));
        line.textContent = out;
      });
      if (p < 1) requestAnimationFrame(frame);
      else { lines.forEach(function (line) { line.textContent = line.getAttribute('data-text'); line.removeAttribute('data-text'); }); name.removeAttribute('aria-label'); }
    }
    requestAnimationFrame(frame);
  }

  /* Background "code rain", like the green character rain of hacker films.
     Two layers give it depth: a far layer of small, blurred, dimmer characters and a near
     layer of larger, sharp ones with bright heads. About 24 frames a second, paused when the
     tab is hidden. Never under reduced motion; the footer switch turns it off (remembered). */
  function setupBackground() {
    if (!MOTION || REDUCED || (C.settings && C.settings.backgroundCode === false)) return;
    var wrap = document.createElement('div');
    wrap.className = 'code-rain';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = '<canvas class="code-rain-far"></canvas><canvas class="code-rain-near"></canvas>';
    document.body.insertBefore(wrap, document.body.firstChild);
    var canvases = wrap.querySelectorAll('canvas');
    if (!canvases[0].getContext) return;

    var GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789' +
                 '0123456789ÀÁÄÉÊÖÑÜßøåæœýçðÞ£€$¥©®«»^~#%&@*+=<>?/{}[]|:;□☒';
    var accent = (getComputedStyle(html).getPropertyValue('--accent') || '').trim() || '#3FB950';
    var DPR = Math.min(window.devicePixelRatio || 1, 2);
    var FPS = 24;
    var small = window.matchMedia('(max-width: 700px)').matches;
    // far: small, many, slow (blurred by CSS) · near: larger, sharp, brighter
    var layers = [
      { canvas: canvases[0], size: 13, col: 15, row: 15, density: small ? 0.9 : 1.25, speed: [0.14, 0.34], trail: 0.7, head: 0.9 },
      { canvas: canvases[1], size: 18, col: 26, row: 22, density: small ? 0.65 : 0.9, speed: [0.22, 0.6], trail: 0.9, head: 1 }
    ];
    var W = 0, H = 0, raf = 0, last = 0, on = true;
    var btn = document.querySelector('.bg-toggle');
    try { if (localStorage.getItem('bg-code') === 'off') on = false; } catch (e) {}

    function glyph() { return GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length)); }
    function makeDrop(L, seeded) {
      var len = 16 + Math.floor(Math.random() * 30);
      var chars = [];
      for (var k = 0; k < len; k++) chars.push(glyph());
      return {
        x: Math.floor(Math.random() * L.cols) * L.col + L.col / 2,
        len: len, chars: chars,
        head: seeded ? Math.random() * (H / L.row + len) : -Math.random() * 20,
        speed: L.speed[0] + Math.random() * (L.speed[1] - L.speed[0])
      };
    }
    function resize() {
      W = wrap.clientWidth; H = wrap.clientHeight;
      layers.forEach(function (L) {
        L.canvas.width = Math.round(W * DPR); L.canvas.height = Math.round(H * DPR);
        L.ctx = L.canvas.getContext('2d');
        L.ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        L.cols = Math.max(1, Math.ceil(W / L.col));
        L.drops = [];
        var count = Math.round(L.cols * L.density);
        for (var i = 0; i < count; i++) L.drops.push(makeDrop(L, true));
      });
    }
    function drawLayer(L) {
      var ctx = L.ctx;
      ctx.clearRect(0, 0, W, H);
      ctx.font = '500 ' + L.size + 'px "JetBrains Mono", ui-monospace, Consolas, monospace';
      ctx.textAlign = 'center';
      for (var i = 0; i < L.drops.length; i++) {
        var d = L.drops[i];
        d.head += d.speed;
        if (Math.random() < 0.08) d.chars[Math.floor(Math.random() * d.len)] = glyph();
        if (Math.random() < 0.04) d.chars[0] = glyph();
        var top = Math.floor(d.head);
        for (var k = 0; k < d.len; k++) {
          var y = (top - k) * L.row;
          if (y < -L.row || y > H + L.row) continue;
          var fade = 1 - k / d.len;
          if (k === 0) { ctx.globalAlpha = L.head; ctx.fillStyle = '#D4FFDD'; }
          else if (k < 3) { ctx.globalAlpha = L.trail; ctx.fillStyle = '#7EE787'; }
          else { ctx.globalAlpha = L.trail * Math.pow(fade, 0.8); ctx.fillStyle = accent; }
          ctx.fillText(d.chars[k], d.x, y);
        }
        if ((top - d.len) * L.row > H) L.drops[i] = makeDrop(L, false);
      }
      ctx.globalAlpha = 1;
    }
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (now - last < 1000 / FPS) return;
      last = now;
      layers.forEach(drawLayer);
    }
    function start() { if (!raf && on && !document.hidden) raf = requestAnimationFrame(loop); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    function apply() {
      wrap.hidden = !on;
      html.classList.toggle('rain-on', on);
      if (btn) { btn.setAttribute('aria-pressed', on ? 'true' : 'false'); btn.textContent = 'Background animation: ' + (on ? 'on' : 'off'); }
      if (on) start(); else { stop(); layers.forEach(function (L) { if (L.ctx) L.ctx.clearRect(0, 0, W, H); }); }
    }
    resize();
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(resize, 150); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    if (btn) btn.addEventListener('click', function () {
      on = !on;
      try { localStorage.setItem('bg-code', on ? 'on' : 'off'); } catch (e) {}
      apply();
    });
    apply();
  }

  // "animations: false" in content.js also turns off the page-to-page transition
  window.addEventListener('pageswap', function (e) { if ((!MOTION || REDUCED) && e.viewTransition) e.viewTransition.skipTransition(); });
  window.addEventListener('pagereveal', function (e) { if ((!MOTION || REDUCED) && e.viewTransition) e.viewTransition.skipTransition(); });

  /* --------------------------------------------------------------------------
     RENDER
     ------------------------------------------------------------------------ */
  renderHeader();
  renderFooter();

  var main = document.getElementById('main');
  var content = '';
  if (PAGE === 'home') content = renderHome();
  else if (current) {
    var cfg = current.page;
    switch (cfg.type) {
      case 'biography': content = renderBiography(); break;
      case 'linkedin': content = contactCard('linkedin'); break;
      case 'email': content = contactCard('email'); break;
      case 'cv': content = renderCV(); break;
      case 'video': content = renderVideo(); break;
      case 'projects': content = renderProjectsPage(cfg); break;
      case 'courses': content = renderCoursesPage(cfg); break;
      case 'testimonials': content = renderTestimonialsPage(cfg); break;
      default: content = renderEventsPage(cfg);
    }
  } else {
    content = pageHero('Page not found', 'This page does not exist. Use the menu above or go back to the home page.') +
      '<section class="section container"><a class="btn btn-primary" href="' + homeHref() + '">Go to the home page</a></section>';
  }
  if (main) main.innerHTML = content;

  document.title = (PAGE === 'home' ? P.name + ' — ePortfolio' : (current ? current.page.label : 'Page not found') + ' · ' + P.name);
  var desc = document.querySelector('meta[name="description"]');
  if (desc && has(P.tagline)) desc.setAttribute('content', P.name + ' — ' + P.title + '. ' + P.tagline);

  setupLightbox();
  setupCopy();
  setupImageFit();
  setupMotion();
  setupStage();
  setupTerminal();
  setupBackground();
})();
