/* ==========================================================================
   Punkte-Welle im Hintergrund
   Ein Punkteraster, das nur in einem welligen Band von unten links nach
   oben rechts sichtbar ist. Das Band bewegt sich langsam; die Maus schiebt
   die Punkte weg und färbt sie kurz orange.
   ========================================================================== */

(function () {
  var canvas = document.querySelector('[data-dots]');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');

  // Stellschrauben
  var CFG = {
    gap: 14,          // Abstand der Punkte (px)
    radius: 1.7,      // maximaler Punktradius (px)
    band: 0.055,      // halbe Bandbreite, Anteil der Bildschirmdiagonale
    amp: 0.075,       // Ausschlag der Welle, Anteil der Diagonale
    speed: 0.32,      // Tempo der Welle
    mouseRadius: 130, // Wirkungsbereich der Maus (px)
    push: 2.4,        // Stärke, mit der die Maus die Punkte wegschiebt
    spring: 0.055,    // Rückstellkraft
    damping: 0.84     // Dämpfung
  };

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var css = getComputedStyle(document.documentElement);
  var DOT = css.getPropertyValue('--dot').trim() || '#d4d6da';
  var ACCENT = css.getPropertyValue('--accent').trim() || '#ff5a00';

  var W, H, dpr, L, pts = [];
  var mouse = { x: -9999, y: -9999, active: false };
  var time = 0, last = 0, raf = 0;

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    L = Math.hypot(W, H);
    var gap = W < 720 ? CFG.gap - 3 : CFG.gap;
    // Richtung der Diagonale (unten links → oben rechts) und ihre Normale
    var dx = W / L, dy = -H / L, nx = H / L, ny = W / L;
    var reach = (CFG.band * 1.35 + CFG.amp * 1.1) * L; // maximale Ausdehnung des Bandes

    pts = [];
    var ox = (W % gap) / 2, oy = (H % gap) / 2;
    for (var y = oy; y <= H; y += gap) {
      for (var x = ox; x <= W; x += gap) {
        var rx = x, ry = y - H;
        var s = rx * nx + ry * ny;          // Abstand quer zur Diagonale
        if (Math.abs(s) > reach) continue;
        pts.push({
          x: x, y: y,
          t: (rx * dx + ry * dy) / L,       // Position entlang der Diagonale (0–1)
          s: s,
          ox: 0, oy: 0, vx: 0, vy: 0, heat: 0
        });
      }
    }
  }

  // Mitte und Breite des Bandes an Stelle t
  function wave(t, tm) {
    var c = Math.sin(t * Math.PI * 2.1 - tm) * 0.68 + Math.sin(t * Math.PI * 4.3 + tm * 0.7) * 0.32;
    var w = 0.72 + 0.28 * Math.sin(t * Math.PI * 3.2 + tm * 1.3);
    var taper = 0.55 + 0.45 * Math.sin(Math.PI * Math.min(Math.max(t, 0), 1));
    return { c: c * CFG.amp * L, w: w * taper * CFG.band * L };
  }

  function frame(now) {
    var dt = Math.min((now - last) / 16.67, 3) || 1;
    last = now;
    if (!reduce.matches) time += 0.0105 * CFG.speed * dt;

    ctx.clearRect(0, 0, W, H);

    var R = CFG.mouseRadius, R2 = R * R;
    var hot = [[], [], []];
    ctx.fillStyle = DOT;
    ctx.beginPath();

    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var b = wave(p.t, time);
      var k = 1 - Math.abs(p.s - b.c) / b.w;   // 1 = Bandmitte, 0 = Rand

      // Maus schiebt die Punkte weg
      if (mouse.active) {
        var mx = p.x + p.ox - mouse.x, my = p.y + p.oy - mouse.y;
        var d2 = mx * mx + my * my;
        if (d2 < R2) {
          var d = Math.sqrt(d2) || 1;
          var f = (1 - d / R);
          p.vx += (mx / d) * f * f * CFG.push * dt;
          p.vy += (my / d) * f * f * CFG.push * dt;
          if (k > 0) p.heat = Math.max(p.heat, f);
        }
      }
      if (p.ox || p.oy || p.vx || p.vy) {
        p.vx = (p.vx - p.ox * CFG.spring * dt) * CFG.damping;
        p.vy = (p.vy - p.oy * CFG.spring * dt) * CFG.damping;
        p.ox += p.vx * dt;
        p.oy += p.vy * dt;
        if (Math.abs(p.ox) < 0.01 && Math.abs(p.vx) < 0.01) p.ox = p.vx = 0;
        if (Math.abs(p.oy) < 0.01 && Math.abs(p.vy) < 0.01) p.oy = p.vy = 0;
      }
      if (p.heat > 0.01) p.heat *= Math.pow(0.955, dt); else p.heat = 0;

      if (k <= 0) continue;
      // weicher Rand: Punkte werden zum Rand hin kleiner
      var e = k * k * (3 - 2 * k);
      var r = CFG.radius * (0.35 + 0.65 * e) * (1 + p.heat * 0.9);
      var x = p.x + p.ox, y = p.y + p.oy;

      if (p.heat > 0.12) {
        hot[p.heat > 0.6 ? 2 : p.heat > 0.33 ? 1 : 0].push(x, y, r);
      } else {
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
    }
    ctx.fill();

    // warme Punkte in drei Stufen orange
    for (var h = 0; h < 3; h++) {
      var list = hot[h];
      if (!list.length) continue;
      ctx.globalAlpha = [0.4, 0.7, 1][h];
      ctx.fillStyle = ACCENT;
      ctx.beginPath();
      for (var j = 0; j < list.length; j += 3) {
        ctx.moveTo(list[j] + list[j + 2], list[j + 1]);
        ctx.arc(list[j], list[j + 1], list[j + 2], 0, Math.PI * 2);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    raf = requestAnimationFrame(frame);
  }

  function start() {
    cancelAnimationFrame(raf);
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  window.addEventListener('pointermove', function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  }, { passive: true });
  // Touch: beim Wischen wirkt der Finger wie die Maus
  window.addEventListener('touchmove', function (e) {
    var t = e.touches[0];
    mouse.x = t.clientX;
    mouse.y = t.clientY;
    mouse.active = true;
  }, { passive: true });
  window.addEventListener('touchend', function () { mouse.active = false; });
  document.addEventListener('pointerleave', function () { mouse.active = false; });
  window.addEventListener('blur', function () { mouse.active = false; });

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 120);
  });

  // im Hintergrund-Tab pausieren
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelAnimationFrame(raf); else start();
  });

  build();
  start();
})();
