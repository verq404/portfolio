/* ==========================================================================
   Portfolio – Cases, Filter, Detail-Dialog, Einblenden, Navigation
   ========================================================================== */

(function () {
  var cases = window.CASES || [];
  var grid = document.querySelector('[data-cases]');
  var modal = document.querySelector('[data-modal]');
  var modalBody = document.querySelector('[data-modal-body]');
  var canHover = window.matchMedia('(hover: hover)').matches;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* Karten ---------------------------------------------------------------- */
  function card(c) {
    var el = document.createElement(c.soon ? 'div' : 'button');
    el.className = 'case reveal' + (c.soon ? ' case--soon' : '');
    el.dataset.cats = c.cats.join(' ');
    if (!c.soon) {
      el.type = 'button';
      el.dataset.id = c.id;
      el.setAttribute('aria-haspopup', 'dialog');
    }

    var media;
    if (c.soon) {
      media = '<span class="case__soon-label">Beispiele folgen</span>';
    } else {
      media = '<img src="' + c.cover + '" alt="' + esc(c.title) + '" loading="lazy">' +
        (c.video ? '<video src="' + c.video + '" muted loop playsinline preload="none" aria-hidden="true"></video>' : '') +
        (c.badge ? '<span class="case__badge' + (c.video ? ' case__badge--accent' : '') + '">' +
          (c.video ? '<span class="case__play"></span>' : '') + esc(c.badge) + '</span>' : '');
    }

    el.innerHTML =
      '<div class="case__media">' + media + '</div>' +
      '<div class="case__body">' +
        '<div class="case__meta"><span>' + esc(c.label) + '</span><span>' + esc(c.year || 'Bald') + '</span></div>' +
        '<h3 class="case__title">' + esc(c.title) + '</h3>' +
        '<p class="case__teaser">' + esc(c.teaser) + '</p>' +
        '<span class="case__more">' + (c.soon ? 'In Vorbereitung' : 'Case ansehen') + '</span>' +
      '</div>';

    // Video spielt beim Hover stumm als Vorschau
    var video = el.querySelector('video');
    if (video && canHover) {
      el.addEventListener('mouseenter', function () {
        video.play().then(function () { el.classList.add('is-playing'); }).catch(function () {});
      });
      el.addEventListener('mouseleave', function () {
        el.classList.remove('is-playing');
        video.pause();
      });
    }
    if (!c.soon) el.addEventListener('click', function () { open(c); });
    return el;
  }

  cases.forEach(function (c) { grid.appendChild(card(c)); });

  /* Filter ---------------------------------------------------------------- */
  var filters = document.querySelectorAll('[data-filter]');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.dataset.filter;
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on);
      });
      grid.querySelectorAll('.case').forEach(function (el) {
        var show = f === 'alle' || el.dataset.cats.split(' ').indexOf(f) > -1;
        el.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* Detail-Dialog --------------------------------------------------------- */
  function open(c) {
    var html = '<header class="detail__head">' +
      '<p class="eyebrow">' + esc(c.label) + ' · ' + esc(c.year) + '</p>' +
      '<h2 class="detail__title" id="modal-title">' + esc(c.title) + '</h2>' +
      '<p class="detail__lead">' + esc(c.lead) + '</p>' +
      '</header>';

    if (c.facts) {
      html += '<dl class="facts">' + Object.keys(c.facts).map(function (k) {
        return '<div><dt>' + esc(k) + '</dt><dd>' + esc(c.facts[k]) + '</dd></div>';
      }).join('') + '</dl>';
    }

    if (c.video) {
      html += '<video class="detail__video" src="' + c.video + '" poster="' + c.cover + '" controls playsinline preload="metadata"></video>';
    }

    // Texte sind eigene Inhalte aus cases.js und dürfen <strong> enthalten
    if (c.text) html += '<div class="detail__text">' + c.text.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>';

    if (c.versions) {
      html += '<ol class="versions">' + c.versions.map(function (v) {
        return '<li class="version">' +
          '<div class="version__text">' +
            '<span class="version__tag' + (v.accent ? ' version__tag--accent' : '') + '">' + esc(v.tag) + '</span>' +
            '<h4>' + esc(v.title) + '</h4><p>' + esc(v.text) + '</p>' +
          '</div>' +
          '<img src="' + v.img + '" alt="' + esc(v.title) + '" loading="lazy">' +
          '</li>';
      }).join('') + '</ol>';
    }

    if (c.gallery) {
      html += '<div class="gallery">' + c.gallery.map(function (g) {
        return '<figure' + (g.wide ? ' class="is-wide"' : '') + '><img src="' + g.src + '" alt="' + esc(g.caption) + '" loading="lazy">' +
          '<figcaption>' + esc(g.caption) + '</figcaption></figure>';
      }).join('') + '</div>';
    }

    modalBody.innerHTML = html;
    modal.scrollTop = 0;
    modal.showModal();
    document.documentElement.style.overflow = 'hidden';
    history.replaceState(null, '', '#case-' + c.id);
  }

  function close() { modal.close(); }

  modal.addEventListener('close', function () {
    var v = modal.querySelector('video');
    if (v) v.pause();
    modalBody.innerHTML = '';
    document.documentElement.style.overflow = '';
    history.replaceState(null, '', '#cases');
  });
  document.querySelector('[data-modal-close]').addEventListener('click', close);
  // Klick neben den Dialog schließt ihn
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });

  // Direktlink auf einen Case, z. B. #case-breuker
  var deep = location.hash.match(/^#case-(.+)$/);
  if (deep) {
    var hit = cases.filter(function (c) { return c.id === deep[1] && !c.soon; })[0];
    if (hit) open(hit);
  }

  /* Handgezeichneter Strich unter großen Schlüsselwörtern ------------------ */
  // Pinselform (leicht gebogen, steigt nach rechts an, Enden laufen spitz aus);
  // eine Linie in der Maske legt sie beim Einblenden von links nach rechts frei.
  var BRUSH = 'M3 27C130 18 260 12 397 9C401 11 399 16 394 17C260 21 130 28 7 33C2 33 0 29 3 27Z';
  var STROKE = 'M4 30C130 23 260 16 396 13';
  document.querySelectorAll('.kw--draw').forEach(function (el, i) {
    var id = 'draw-' + i;
    el.insertAdjacentHTML('beforeend',
      '<svg class="draw" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true">' +
        '<mask id="' + id + '" maskUnits="userSpaceOnUse"><path class="draw__reveal" d="' + STROKE + '" pathLength="1"/></mask>' +
        '<path class="draw__brush" d="' + BRUSH + '" mask="url(#' + id + ')"/>' +
      '</svg>');
  });

  /* Einblenden beim Scrollen --------------------------------------------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(function (el) {
    // Geschwister nacheinander einblenden
    var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.transitionDelay = Math.min(sib, 6) * 70 + 'ms';
    io.observe(el);
  });

  /* Aktiver Menüpunkt ----------------------------------------------------- */
  var links = document.querySelectorAll('[data-nav]');
  var sections = Array.prototype.map.call(links, function (a) { return document.querySelector(a.getAttribute('href')); });
  function activeNav() {
    var y = window.innerHeight * 0.4, current = -1;
    sections.forEach(function (s, i) { if (s.getBoundingClientRect().top <= y) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === current); });
  }
  window.addEventListener('scroll', activeNav, { passive: true });
  activeNav();

  /* E-Mail ---------------------------------------------------------------- */
  // Die Adresse steht nur in index.html (Link mit data-mail)
  var mail = document.querySelector('[data-mail]');
  var EMAIL = mail.getAttribute('href').replace(/^mailto:/, '');
  var copy = document.querySelector('[data-copy]');
  copy.addEventListener('click', function () {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(EMAIL).then(function () {
      copy.textContent = 'Kopiert ✓';
      copy.classList.add('is-done');
      setTimeout(function () { copy.textContent = 'E-Mail kopieren'; copy.classList.remove('is-done'); }, 2000);
    });
  });

  document.querySelector('[data-year]').textContent = new Date().getFullYear();
})();
