/* ---------------------------------------------------------------
   rila.js  —  the Seven Rila Lakes, drawn in pixels.

   The lakes are hand-authored polygons in a 140 x 100 design grid,
   scaled up to the render grid at load. Shapes follow the real
   lakes, because the names describe the shapes and the shapes are
   the reason the names mean anything.

   Dark is the default. Dark is not an inverted interface, it is
   the same cirque at last light, so every palette has a dusk twin.
   --------------------------------------------------------------- */

(function () {
  'use strict';

  var DESIGN_W = 140, DESIGN_H = 100;
  var GRID_W = 180, GRID_H = 128;
  var SX = GRID_W / DESIGN_W, SY = GRID_H / DESIGN_H;

  /* ----- the seven lakes, highest to lowest ----- */

  var LAKES = [
    { id: 'salzata', bg: '\u0421\u044A\u043B\u0437\u0430\u0442\u0430', en: 'The Tear', alt: 2535,
      poly: [[78,6],[81,10],[82,14],[80,17],[76,17],[73,14],[74,10]] },

    { id: 'okoto', bg: '\u041E\u043A\u043E\u0442\u043E', en: 'The Eye', alt: 2440,
      poly: [[80,27],[79.2,29.7],[77.1,31.9],[73.8,33.5],[70,34],[66.2,33.5],
             [62.9,31.9],[60.8,29.7],[60,27],[60.8,24.3],[62.9,22.1],
             [66.2,20.5],[70,20],[73.8,20.5],[77.1,22.1],[79.2,24.3]] },

    { id: 'babreka', bg: '\u0411\u044A\u0431\u0440\u0435\u043A\u044A\u0442', en: 'The Kidney', alt: 2282,
      poly: [[28,38],[30,34],[34,32],[39,33],[42,36],[45,33],[50,32],[54,34],
             [56,38],[54,42],[49,44],[43,44],[37,44],[32,42]] },

    { id: 'bliznaka', bg: '\u0411\u043B\u0438\u0437\u043D\u0430\u043A\u0430', en: 'The Twin', alt: 2243,
      poly: [[78,45],[80,40],[85,38],[91,39],[95,42],[99,40],[104,40],[110,43],
             [113,48],[110,53],[104,55],[98,53],[94,50],[89,52],[83,51],[79,49]] },

    { id: 'trilistnika', bg: '\u0422\u0440\u0438\u043B\u0438\u0441\u0442\u043D\u0438\u043A\u0430', en: 'The Trefoil', alt: 2216,
      poly: [[46,60],[48,55],[52,52],[56,54],[58,57],[61,53],[66,52],[70,55],
             [71,60],[68,64],[64,65],[60,63],[57,66],[52,66],[48,64]] },

    { id: 'ribnoto', bg: '\u0420\u0438\u0431\u043D\u043E\u0442\u043E', en: 'The Fish', alt: 2184,
      poly: [[116,71],[114.4,73.5],[110,75.3],[104,76],[98,75.3],[93.6,73.5],
             [92,71],[93.6,68.5],[98,66.7],[104,66],[110,66.7],[114.4,68.5]] },

    { id: 'dolnoto', bg: '\u0414\u043E\u043B\u043D\u043E\u0442\u043E', en: 'The Lower', alt: 2095,
      poly: [[85,87],[83.4,90.5],[78.6,93.2],[70,94],[61.4,93.2],[56.6,90.5],
             [55,87],[56.6,83.5],[61.4,80.8],[70,80],[78.6,80.8],[83.4,83.5]] }
  ];

  var STREAMS = [
    [78,17,72,20], [76,32,84,40], [54,42,56,53],
    [88,54,70,58], [62,65,68,80], [94,74,82,84]
  ];

  /* ----- palettes ----- */

  var LINES = {
    summer: { snow: 0.82, rock: 0.52 }, autumn: { snow: 0.78, rock: 0.48 },
    winter: { snow: 0.42, rock: 0.30 }, spring: { snow: 0.64, rock: 0.46 }
  };

  var PALETTES = {
    light: {
      summer: { deep:['#1F4650','#234F5A','#1A3F49'], mid:['#2E6971','#33757C'], shallow:['#5D9A97','#6EA8A2'],
                land:['#5E7350','#697E58','#54684A'], rock:['#8B8679','#7D796D','#989286'],
                scree:['#AFA99B','#BCB6A8'], snow:['#E7EAE5','#EFF1ED'] },
      autumn: { deep:['#1D424B','#204955','#193C46'], mid:['#2B626A','#307076'], shallow:['#57918F','#67A09A'],
                land:['#8A7A4B','#7C6E44','#93844F'], rock:['#8B8175','#7D746A','#968C80'],
                scree:['#B2AA99','#BEB6A5'], snow:['#E7EAE5','#EFF1ED'] },
      winter: { deep:['#78909A','#7F98A1','#718A94'], mid:['#8FA5AC','#98ADB3'], shallow:['#AEBEC1','#B8C6C8'],
                land:['#E2E5E1','#DADEDA','#EAEDE9'], rock:['#A8A69C','#9A988F','#B2B0A6'],
                scree:['#C9C6BC','#D3D0C6'], snow:['#F0F2EE','#F6F7F4'] },
      spring: { deep:['#22505A','#265863','#1D4852'], mid:['#317079','#377E84'], shallow:['#63A29E','#74B0A9'],
                land:['#6C8253','#778C5C','#61764C'], rock:['#8B8679','#989286','#7E7A6E'],
                scree:['#B4AE9F','#C0BAAB'], snow:['#EAEDE9','#F1F3EF'] }
    },
    dark: {
      summer: { deep:['#0E2A31','#123138','#0B252B'], mid:['#17454C','#1B4F56'], shallow:['#2A6A68','#347874'],
                land:['#2E3D2A','#354530','#283626'], rock:['#43423B','#4C4B43','#3B3A34'],
                scree:['#5A574E','#656156'], snow:['#8E948B','#99A096'] },
      autumn: { deep:['#0D272E','#103036','#0A222A'], mid:['#164249','#1A4C53'], shallow:['#286663','#317370'],
                land:['#4A422A','#413A25','#524A2F'], rock:['#45403A','#4E4942','#3D3933'],
                scree:['#5E594E','#686358'], snow:['#8E948B','#99A096'] },
      winter: { deep:['#33414A','#39484F','#2E3B43'], mid:['#42515A','#4A5A62'], shallow:['#556570','#5F6F79'],
                land:['#5E6660','#565E58','#666E68'], rock:['#42403A','#4A4842','#3A3832'],
                scree:['#565349','#605D53'], snow:['#6E756E','#78807A'] },
      spring: { deep:['#102E36','#14353C','#0D2830'], mid:['#194C54','#1D565E'], shallow:['#2D7370','#37817C'],
                land:['#35452E','#3C4D34','#2F3E29'], rock:['#43423B','#4C4B43','#3B3A34'],
                scree:['#5A574E','#656156'], snow:['#8E948B','#99A096'] }
    }
  };

  var PAPER = { light: '#F7F6F2', dark: '#121410' };
  var GLOW  = { light: '#DCEFE9', dark: '#8FD4C2' };

  function seasonNow() {
    var m = new Date().getMonth();
    if (m === 11 || m <= 2) return 'winter';
    if (m <= 4) return 'spring';
    if (m <= 7) return 'summer';
    return 'autumn';
  }

  var SEASON = seasonNow();

  /* ----- small maths ----- */

  function hash(x, y) { var s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }

  function noise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
  }

  function inPoly(px, py, poly) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  function distSeg(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    var t = l2 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    var qx = ax + t * dx - px, qy = ay + t * dy - py;
    return Math.sqrt(qx * qx + qy * qy);
  }

  function distPoly(px, py, poly) {
    var m = 1e9;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var d = distSeg(px, py, poly[j][0], poly[j][1], poly[i][0], poly[i][1]);
      if (d < m) m = d;
    }
    return m;
  }

  function pick(arr, n) { return arr[Math.floor(n * arr.length) % arr.length]; }

  var cache = {};
  function rgb(h) {
    if (cache[h]) return cache[h];
    var c = [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)];
    cache[h] = c; return c;
  }

  /* ----- geometry, computed once ----- */

  LAKES.forEach(function (l) {
    l.scaled = l.poly.map(function (p) { return [p[0] * SX, p[1] * SY]; });
    l.px = []; l.maxDepth = 0;
  });

  var N = GRID_W * GRID_H;
  var lakeAt = new Int8Array(N).fill(-1);
  var depthOf = new Float32Array(N);
  var shoreOf = new Float32Array(N);
  var streamAt = new Uint8Array(N);

  for (var y = 0; y < GRID_H; y++) {
    for (var x = 0; x < GRID_W; x++) {
      var i = y * GRID_W + x;
      var jitter = (noise(x / 4, y / 4) - 0.5) * 1.6;
      var nearest = 1e9;
      for (var k = 0; k < LAKES.length; k++) {
        var d = distPoly(x, y, LAKES[k].scaled);
        if (d < nearest) nearest = d;
        if (inPoly(x, y, LAKES[k].scaled) && d + jitter > 0.4) {
          lakeAt[i] = k; depthOf[i] = d + jitter;
          if (depthOf[i] > LAKES[k].maxDepth) LAKES[k].maxDepth = depthOf[i];
        }
      }
      shoreOf[i] = nearest + jitter;
      if (lakeAt[i] >= 0) LAKES[lakeAt[i]].px.push(x, y);
    }
  }

  STREAMS.forEach(function (s) {
    for (var t = 0; t <= 1; t += 0.008) {
      var sx = Math.round((s[0] + (s[2] - s[0]) * t) * SX + Math.sin(t * 7) * 2.4);
      var sy = Math.round((s[1] + (s[3] - s[1]) * t) * SY);
      if (sx < 1 || sy < 0 || sx >= GRID_W - 1 || sy >= GRID_H) continue;
      var si = sy * GRID_W + sx;
      if (lakeAt[si] < 0) { streamAt[si] = 1; if (lakeAt[si + 1] < 0) streamAt[si + 1] = 2; }
    }
  });

  /* ----- colour, rebuilt whenever the theme changes ----- */

  var source = new Uint8ClampedArray(N * 4);

  function buildSource(mode) {
    var P = PALETTES[mode][SEASON], L = LINES[SEASON];
    for (var y = 0; y < GRID_H; y++) {
      for (var x = 0; x < GRID_W; x++) {
        var i = y * GRID_W + x, g = hash(x * 3.3, y * 7.7), hex;
        if (lakeAt[i] >= 0) {
          var t = depthOf[i] / (LAKES[lakeAt[i]].maxDepth || 1);
          hex = t > 0.58 ? pick(P.deep, g) : t > 0.26 ? pick(P.mid, g) : pick(P.shallow, g);
        } else if (streamAt[i]) {
          hex = streamAt[i] === 1 ? pick(P.mid, g) : pick(P.shallow, g);
        } else {
          var e = 1 - y / GRID_H;
          var rim = e + Math.abs(x / GRID_W - 0.5) * 0.44 * e;
          var n = noise(x / 15, y / 15), f = noise(x / 6.5, y / 6.5);
          if (shoreOf[i] < 2.0) hex = pick(P.scree, g);
          else if (rim > L.snow + n * 0.16) hex = pick(P.snow, g);
          else if (rim > L.rock + n * 0.20) hex = f > 0.58 ? pick(P.scree, g) : pick(P.rock, g);
          else hex = f > 0.80 ? pick(P.rock, g) : pick(P.land, g);
        }
        var c = rgb(hex), kk = i * 4;
        source[kk] = c[0]; source[kk + 1] = c[1]; source[kk + 2] = c[2]; source[kk + 3] = 255;
      }
    }
  }

  /* ----- canvas ----- */

  var root = document.documentElement;
  var cv = document.getElementById('rila');
  cv.width = GRID_W; cv.height = GRID_H;
  var ctx = cv.getContext('2d');
  var frame = ctx.createImageData(GRID_W, GRID_H);

  function mode() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  function paintAll() { frame.data.set(source); ctx.putImageData(frame, 0, 0); }

  function fillPaper() {
    var p = rgb(PAPER[mode()]);
    for (var q = 0; q < N; q++) {
      frame.data[q * 4] = p[0]; frame.data[q * 4 + 1] = p[1];
      frame.data[q * 4 + 2] = p[2]; frame.data[q * 4 + 3] = 255;
    }
  }

  var order = new Uint32Array(N);
  for (var p2 = 0; p2 < N; p2++) order[p2] = p2;
  for (p2 = N - 1; p2 > 0; p2--) {
    var q2 = Math.floor(hash(p2, p2 * 1.7) * (p2 + 1));
    var tmp = order[p2]; order[p2] = order[q2]; order[q2] = tmp;
  }

  buildSource(mode());
  cv.classList.add('ready');

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced) {
    paintAll();
  } else {
    fillPaper();
    var done = 0, batch = Math.ceil(N / 80);
    (function step() {
      var end = Math.min(done + batch, N);
      for (; done < end; done++) {
        var idx = order[done] * 4;
        frame.data[idx] = source[idx]; frame.data[idx + 1] = source[idx + 1];
        frame.data[idx + 2] = source[idx + 2]; frame.data[idx + 3] = 255;
      }
      ctx.putImageData(frame, 0, 0);
      if (done < N) requestAnimationFrame(step);
      else { paintAll(); startAmbient(); }
    })();
  }

  /* ----- interaction ----- */

  var readout = document.getElementById('readout');
  var cfg = (window.SITE && window.SITE.LAKES) || {};
  var stripByLake = {};
  var activeK = -1;
  var messageUntil = 0;
  var messageTimer = null;
  var overPainting = false;
  var glowFrame = null;
  var starTimer = null;
  var starFrame = null;
  var liveLakeIndexes = LAKES.map(function (lake, i) {
    return cfg[lake.id] && cfg[lake.id].live ? i : -1;
  }).filter(function (i) { return i >= 0; });

  function drawLakeGlow(k, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = GLOW[mode()];
    var px = LAKES[k].px;
    for (var i = 0; i < px.length; i += 2) ctx.fillRect(px[i], px[i + 1], 1, 1);
    ctx.restore();
  }

  var starStart = 0;

  function drawStar(ts) {
    var progress = (ts - starStart) / 900;
    var x = 18 + progress * 118;
    var y = 9 + progress * 15;
    ctx.save();
    ctx.fillStyle = '#E7E4DA';
    for (var i = 0; i < 6; i++) {
      ctx.globalAlpha = (1 - i / 6) * (1 - progress) * 0.8;
      ctx.fillRect(Math.round(x - i * 2), Math.round(y - i), 1, 1);
    }
    ctx.restore();
  }

  function drawInteractiveFrame(ts, withPulse) {
    paintAll();
    if (withPulse) {
      var alpha = 0.035 + (Math.sin(ts / 850) + 1) * 0.018;
      liveLakeIndexes.forEach(function (k) { drawLakeGlow(k, alpha); });
    }
    if (activeK >= 0) drawLakeGlow(activeK, mode() === 'dark' ? 0.28 : 0.42);
  }

  function startGlow() {
    if (reduced || glowFrame || starFrame || !overPainting) return;

    function glow(ts) {
      drawInteractiveFrame(ts, true);
      if (overPainting) glowFrame = requestAnimationFrame(glow);
      else glowFrame = null;
    }

    glowFrame = requestAnimationFrame(glow);
  }

  function stopGlow() {
    if (glowFrame) cancelAnimationFrame(glowFrame);
    glowFrame = null;
    drawInteractiveFrame(performance.now(), false);
  }

  function scheduleStar() {
    if (reduced || starTimer || starFrame || document.hidden) return;
    starTimer = setTimeout(function () {
      starTimer = null;
      if (mode() !== 'dark' || document.hidden || overPainting) {
        scheduleStar();
        return;
      }

      starStart = performance.now();
      function star(ts) {
        var progress = (ts - starStart) / 900;
        if (progress >= 1) {
          starFrame = null;
          starStart = 0;
          drawInteractiveFrame(ts, overPainting);
          if (overPainting) startGlow();
          scheduleStar();
          return;
        }

        drawInteractiveFrame(ts, overPainting);
        drawStar(ts);
        starFrame = requestAnimationFrame(star);
      }
      starFrame = requestAnimationFrame(star);
    }, 90000 + Math.random() * 60000);
  }

  function startAmbient() {
    scheduleStar();
  }

  function highlight(k) {
    if (glowFrame || starFrame) return;
    drawInteractiveFrame(performance.now(), false);
  }

  function show(k) {
    activeK = k;
    highlight(k);
    Object.keys(stripByLake).forEach(function (id) {
      stripByLake[id].classList.toggle('lit', k >= 0 && id === LAKES[k].id);
    });
    strip.classList.toggle('user-active', k >= 0);
    if (Date.now() < messageUntil) return;
    if (k < 0) { readout.textContent = ''; return; }
    var l = LAKES[k], c = cfg[l.id] || {};
    readout.innerHTML = '<span class="live" lang="bg">' + l.bg + '</span>  \u00b7  ' + l.en +
      '  \u00b7  ' + l.alt.toLocaleString('en-US') + ' m  \u00b7  ' + (c.use || '');
  }

  function feedback(message) {
    messageUntil = Date.now() + 2000;
    readout.textContent = message;
    if (messageTimer) clearTimeout(messageTimer);
    messageTimer = setTimeout(function () {
      messageUntil = 0;
      show(activeK);
    }, 2000);
  }

  function fallbackCopy(value) {
    var input = document.createElement('textarea');
    input.value = value;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    var copied = false;
    try { copied = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(input);
    feedback(copied ? value + ' copied' : 'Copy failed \u2014 ' + value);
  }

  function copyContact(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(function () {
        feedback(value + ' copied');
      }, function () {
        fallbackCopy(value);
      });
    } else {
      fallbackCopy(value);
    }
  }

  function activate(k) {
    var c = cfg[LAKES[k].id] || {};
    if (!c.live) return;
    if (c.action === 'copy') {
      copyContact(c.value);
    } else if (c.url) {
      if (c.target === '_blank') window.open(c.url, '_blank', 'noopener,noreferrer');
      else window.location.href = c.url;
    }
  }

  function cellFrom(ev) {
    var r = cv.getBoundingClientRect();
    var x = Math.floor((ev.clientX - r.left) / (r.width / GRID_W));
    var y = Math.floor((ev.clientY - r.top) / (r.height / GRID_H));
    if (x < 0 || y < 0 || x >= GRID_W || y >= GRID_H) return -1;
    return lakeAt[y * GRID_W + x];
  }

  cv.addEventListener('mouseenter', function () {
    overPainting = true;
    startGlow();
  });
  cv.addEventListener('mousemove', function (e) { show(cellFrom(e)); });
  cv.addEventListener('mouseleave', function () {
    overPainting = false;
    show(-1);
    stopGlow();
  });
  cv.addEventListener('click', function (e) {
    var k = cellFrom(e);
    if (k < 0) return;
    activate(k);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (glowFrame) cancelAnimationFrame(glowFrame);
      if (starFrame) cancelAnimationFrame(starFrame);
      if (starTimer) clearTimeout(starTimer);
      glowFrame = null;
      starFrame = null;
      starTimer = null;
      starStart = 0;
      return;
    }

    drawInteractiveFrame(performance.now(), false);
    if (overPainting) startGlow();
    scheduleStar();
  });

  /* ----- the strip ----- */

  var strip = document.getElementById('strip');
  var STRIP_ORDER = ['okoto', 'babreka', 'bliznaka', 'salzata', 'trilistnika', 'ribnoto', 'dolnoto'];

  function silhouette(lake) {
    var NS = 'http://www.w3.org/2000/svg';
    var W = 34, H = 24, PAD = 1.5;
    var xs = lake.poly.map(function (p) { return p[0]; });
    var ys = lake.poly.map(function (p) { return p[1]; });
    var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
    var minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
    var scale = Math.min((W - PAD * 2) / (maxX - minX), (H - PAD * 2) / (maxY - minY));
    var usedW = (maxX - minX) * scale, usedH = (maxY - minY) * scale;
    var offsetX = (W - usedW) / 2, offsetY = (H - usedH) / 2;

    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'lake-mark');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('aria-hidden', 'true');

    var polygon = document.createElementNS(NS, 'polygon');
    polygon.setAttribute('points', lake.poly.map(function (p) {
      return ((p[0] - minX) * scale + offsetX).toFixed(2) + ',' +
        ((p[1] - minY) * scale + offsetY).toFixed(2);
    }).join(' '));
    svg.appendChild(polygon);
    return svg;
  }

  STRIP_ORDER.forEach(function (id) {
    var i = LAKES.findIndex(function (lake) { return lake.id === id; });
    var l = LAKES[i];
    var c = cfg[l.id] || {};
    var tag = !c.live ? 'span' : c.action === 'copy' ? 'button' : 'a';
    var item = document.createElement(tag);
    item.className = 'strip-item';
    item.setAttribute('aria-label', l.bg + ', ' + l.en + ', ' + (c.use || ''));

    if (c.action === 'copy') {
      item.type = 'button';
      item.addEventListener('click', function () { activate(i); });
    } else if (c.live) {
      item.href = c.url || '#';
      if (c.target === '_blank') {
        item.target = '_blank';
        item.rel = 'noopener noreferrer';
      }
    } else {
      item.classList.add('dim');
      item.tabIndex = 0;
    }

    item.appendChild(silhouette(l));

    var use = document.createElement('span');
    use.className = 'use';
    use.textContent = c.use || '';
    item.appendChild(use);

    if (!c.live) {
      var soon = document.createElement('span');
      soon.className = 'soon';
      soon.textContent = 'soon';
      item.appendChild(soon);
    }

    item.addEventListener('mouseenter', function () { show(i); });
    item.addEventListener('mouseleave', function () { show(-1); });
    item.addEventListener('focus', function () { show(i); });
    item.addEventListener('blur', function () { show(-1); });
    strip.appendChild(item);
    stripByLake[l.id] = item;
  });

  /* ----- the bird: a guide to the strip navigation ----- */

  function startStripBird() {
    if (reduced) return;

    var liveItems = STRIP_ORDER.filter(function (id) {
      return cfg[id] && cfg[id].live;
    }).map(function (id) {
      return stripByLake[id];
    });
    if (!liveItems.length) return;

    var bird = document.createElement('span');
    bird.className = 'strip-bird';
    bird.setAttribute('aria-hidden', 'true');
    bird.innerHTML =
      '<svg viewBox="0 0 20 14" focusable="false">' +
        '<g class="bird-rest">' +
          '<rect x="6" y="4" width="8" height="5"/>' +
          '<rect x="13" y="3" width="4" height="4"/>' +
          '<rect x="17" y="5" width="2" height="1"/>' +
          '<rect x="3" y="5" width="3" height="2"/>' +
          '<rect x="8" y="9" width="1" height="3"/>' +
          '<rect x="12" y="9" width="1" height="3"/>' +
        '</g>' +
        '<g class="bird-flight">' +
          '<rect x="7" y="6" width="7" height="4"/>' +
          '<rect x="13" y="4" width="4" height="4"/>' +
          '<rect x="17" y="6" width="2" height="1"/>' +
          '<rect x="4" y="7" width="3" height="2"/>' +
          '<rect class="bird-wing bird-wing-left" x="2" y="2" width="7" height="3"/>' +
          '<rect class="bird-wing bird-wing-right" x="12" y="1" width="6" height="3"/>' +
        '</g>' +
      '</svg>';
    strip.appendChild(bird);

    var current = liveItems[0];
    var previous = null;
    var recent = [current];
    var restTimer = null;
    var flightFrame = null;
    var visitorActive = false;
    var BIRD_W = 20, BIRD_H = 14;

    function perch(item) {
      var stripRect = strip.getBoundingClientRect();
      var iconRect = item.querySelector('.lake-mark').getBoundingClientRect();
      return {
        x: Math.max(0, Math.min(stripRect.width - BIRD_W,
          iconRect.left - stripRect.left + iconRect.width / 2 - BIRD_W / 2)),
        y: Math.max(-12, Math.min(stripRect.height - BIRD_H,
          iconRect.top - stripRect.top - BIRD_H + 3))
      };
    }

    function position(point) {
      bird.style.transform =
        'translate(' + point.x.toFixed(1) + 'px,' + point.y.toFixed(1) + 'px)';
    }

    function chooseNext() {
      if (liveItems.length < 2) return current;

      var width = strip.getBoundingClientRect().width;
      var origin = perch(current);
      var available = liveItems.filter(function (item) {
        return item !== current && item !== previous;
      });
      if (!available.length) {
        available = liveItems.filter(function (item) { return item !== current; });
      }

      var roll = Math.random();
      var candidates = available.filter(function (item) {
        var point = perch(item);
        var distance = Math.sqrt(
          Math.pow(point.x - origin.x, 2) + Math.pow(point.y - origin.y, 2)
        );
        if (roll < 0.65) return distance <= width * 0.25;
        if (roll < 0.9) return distance > width * 0.25 && distance <= width * 0.55;
        return distance > width * 0.55;
      });
      if (!candidates.length) candidates = available;

      var unvisited = candidates.filter(function (item) {
        return recent.indexOf(item) < 0;
      });
      if (unvisited.length) candidates = unvisited;

      return candidates[Math.floor(Math.random() * candidates.length)];
    }

    function scheduleFlight() {
      if (visitorActive) return;

      var roll = Math.random();
      var delay;
      if (roll < 0.3) delay = 3000 + Math.random() * 1000;
      else if (roll < 0.85) delay = 4000 + Math.random() * 2000;
      else delay = 6000 + Math.random() * 2000;

      restTimer = setTimeout(function () {
        restTimer = null;
        flyTo(chooseNext());
      }, delay);
    }

    function land(item) {
      previous = current;
      current = item;
      recent.push(item);
      if (recent.length > 3) recent.shift();
      bird.classList.remove('is-flying', 'wing-up');
      current.classList.add('bird-perch');
      position(perch(current));
      scheduleFlight();
    }

    function flyTo(next) {
      if (next === current) { scheduleFlight(); return; }

      current.classList.remove('bird-perch');
      bird.classList.add('is-flying');

      var start = perch(current);
      var end = perch(next);
      var stripRect = strip.getBoundingClientRect();
      var distance = Math.sqrt(
        Math.pow(end.x - start.x, 2) + Math.pow(end.y - start.y, 2)
      );
      var arcHeight = Math.min(42, 24 + distance * 0.08);
      var control = {
        x: Math.max(0, Math.min(stripRect.width - BIRD_W, (start.x + end.x) / 2)),
        y: Math.max(-32, Math.min(start.y, end.y) - arcHeight)
      };
      var began = performance.now();
      var pathLength =
        Math.sqrt(Math.pow(control.x - start.x, 2) + Math.pow(control.y - start.y, 2)) +
        Math.sqrt(Math.pow(end.x - control.x, 2) + Math.pow(end.y - control.y, 2));
      var speed = 120 * (0.95 + Math.random() * 0.1);
      var duration = Math.max(1200, pathLength / speed * 1000);

      function frame(ts) {
        var t = Math.min((ts - began) / duration, 1);
        var inv = 1 - t;
        var point = {
          x: inv * inv * start.x + 2 * inv * t * control.x + t * t * end.x,
          y: inv * inv * start.y + 2 * inv * t * control.y + t * t * end.y
        };
        point.x = Math.max(0, Math.min(stripRect.width - BIRD_W, point.x));
        point.y = Math.max(-32, Math.min(stripRect.height - BIRD_H, point.y));
        position(point);
        bird.classList.toggle('wing-up', Math.floor((ts - began) / 120) % 2 === 0);

        if (t < 1) flightFrame = requestAnimationFrame(frame);
        else {
          flightFrame = null;
          land(next);
        }
      }

      flightFrame = requestAnimationFrame(frame);
    }

    function pauseForVisitor() {
      visitorActive = true;
      if (restTimer) clearTimeout(restTimer);
      restTimer = null;
    }

    function resumeAfterVisitor() {
      if (!visitorActive) return;
      visitorActive = false;
      if (!flightFrame && !restTimer) scheduleFlight();
    }

    strip.addEventListener('mouseenter', pauseForVisitor);
    strip.addEventListener('mouseleave', resumeAfterVisitor);
    strip.addEventListener('focusin', pauseForVisitor);
    strip.addEventListener('focusout', function (event) {
      if (!strip.contains(event.relatedTarget)) resumeAfterVisitor();
    });
    cv.addEventListener('mouseenter', pauseForVisitor);
    cv.addEventListener('mouseleave', resumeAfterVisitor);

    requestAnimationFrame(function () {
      position(perch(current));
      current.classList.add('bird-perch');
      scheduleFlight();
    });

    window.addEventListener('resize', function () {
      if (restTimer) clearTimeout(restTimer);
      if (flightFrame) cancelAnimationFrame(flightFrame);
      flightFrame = null;
      bird.classList.remove('is-flying', 'wing-up');
      liveItems.forEach(function (item) { item.classList.remove('bird-perch'); });
      current.classList.add('bird-perch');
      position(perch(current));
      scheduleFlight();
    });
  }

  startStripBird();

  /* ----- latest drop: the newest marginalia entry ----- */

  var marginalia = (window.SITE && window.SITE.MARGINALIA) || [];
  var drop = marginalia[0] || null;
  if (drop) {
    var body = document.getElementById('drop-body');
    body.textContent = drop.text;
    body.classList.add('quote');
    document.getElementById('drop-source').textContent = drop.source;
  }

  /* ----- name, season, theme ----- */

  var LATIN = 'Christian Gougov', CYR = '\u0425\u0440\u0438\u0441\u0442\u0438\u0430\u043D \u0413\u0443\u0433\u043E\u0432';
  var nameBtn = document.getElementById('name-toggle');
  nameBtn.addEventListener('click', function () {
    nameBtn.textContent = nameBtn.textContent.trim() === LATIN ? CYR : LATIN;
  });

  root.addEventListener('site:themechange', function () {
    buildSource(mode());
    paintAll();
  });

})();
