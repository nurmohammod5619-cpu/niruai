/*!
 * Niru Classroom — Character Engine v0.2 (Phase 2, image rig)
 * Animates the real anime artwork of Nira and Niro using stacked image layers:
 *   base (mouth closed) + mouth1 (half open) + mouth2 (open) + blink (eyes closed)
 * plus breathing, sway, head tilt and small effects (?, !!, sparkles).
 * No libraries, no network calls, no API keys.
 *
 * Usage:
 *   const t = NiruCharacter.create(el, { character: 'nira', assets: 'teachers/' });
 *   t.setExpression('happy');     // neutral happy explaining thinking confused surprised serious listening
 *   t.setTalking(true);           // mouth moves on its own
 *   t.attachAudio(audioElement);  // mouth follows loudness of real audio (approximate, not true lip-sync)
 *   t.setCharacter('niro'); t.setLowPerformance(true);
 *
 * To upgrade the art later, replace the PNGs in teachers/ (same names) and update SIZES below.
 */
(function (global) {
  'use strict';

  var TEACHERS = {
    nira: { name: 'Nira', role: 'Female teacher', traits: ['Friendly', 'Intelligent', 'Caring', 'Supportive'],
      w: 247, h: 350, mouth: [93, 129, 130, 166], blink: [63, 97, 145, 136], fx: [30, 15], focusY: 0.08 },
    niro: { name: 'Niro', role: 'Male teacher', traits: ['Smart', 'Kind', 'Confident', 'Helpful'],
      w: 265, h: 360, mouth: [146, 134, 181, 159], blink: [131, 93, 208, 129], fx: [80, 21], focusY: 0.06 }
  };

  // m: resting mouth (0 closed, 1 half, 2 open). Motion values are in degrees / fractions.
  var EXPR = {
    neutral:    { m: 0, tilt: 0,    zoom: 1,    sway: 1,   nod: 0, fx: '' },
    happy:      { m: 2, tilt: -1.2, zoom: 1,    sway: 1.2, nod: 0, fx: 'sparkle', bounce: 1 },
    explaining: { m: 0, tilt: 0.8,  zoom: 1,    sway: 1.6, nod: 0, fx: '' },
    thinking:   { m: 0, tilt: 1.6,  zoom: 1,    sway: 0.6, nod: 0, fx: 'dots' },
    confused:   { m: 0, tilt: -1.6, zoom: 1,    sway: 0.6, nod: 0, fx: 'question' },
    surprised:  { m: 1, tilt: 0,    zoom: 1.03, sway: 0.4, nod: 0, fx: 'exclaim', pop: 1 },
    serious:    { m: 0, tilt: 0,    zoom: 1.035, sway: 0.3, nod: 0, fx: '' },
    listening:  { m: 0, tilt: 1.2,  zoom: 1,    sway: 0.8, nod: 1, fx: '' }
  };

  var FX_HTML = {
    question: '<span class="ncx-q">?</span><svg class="ncx-drop" viewBox="-10 -16 20 26"><path d="M0 -14 C6 -4 9 2 9 6 A9 9 0 0 1 -9 6 C-9 2 -6 -4 0 -14 Z" fill="#c7e6ff" stroke="#24152f" stroke-width="1.5"/></svg>',
    exclaim: '<span class="ncx-q">!!</span>',
    sparkle: '<span class="ncx-s ncx-s1">✦</span><span class="ncx-s ncx-s2">✦</span><span class="ncx-s ncx-s3">✦</span>',
    dots: '<span class="ncx-d"></span><span class="ncx-d"></span><span class="ncx-d"></span>'
  };

  var CSS = '' +
    '.ncx{position:absolute;inset:0;overflow:hidden}' +
    '.ncx-stack{position:absolute;transform-origin:50% 100%;will-change:transform}' +
    '.ncx-stack img{position:absolute;display:block;user-select:none;-webkit-user-drag:none;pointer-events:none}' +
    '.ncx-fx{position:absolute;width:0;height:0;transition:opacity .25s}' +
    '.ncx-q{position:absolute;left:0;top:0;transform:translate(-50%,-50%);font:800 44px/1 Arial,sans-serif;color:#c4b5fd;-webkit-text-stroke:2px #24152f;text-shadow:0 0 12px rgba(167,139,250,.7)}' +
    '.ncx-drop{position:absolute;left:-46px;top:26px;width:18px;height:24px}' +
    '.ncx-s{position:absolute;color:#f5d0fe;text-shadow:0 0 10px #e879f9;font-size:26px;line-height:1}' +
    '.ncx-s1{left:-6px;top:-10px}.ncx-s2{left:22px;top:30px;font-size:16px}.ncx-s3{left:-40px;top:50px;font-size:20px}' +
    '.ncx-d{position:absolute;border-radius:50%;background:#c4b5fd;box-shadow:0 0 8px rgba(167,139,250,.8)}' +
    '.ncx-d:nth-child(1){left:-18px;top:30px;width:8px;height:8px}.ncx-d:nth-child(2){left:-4px;top:12px;width:11px;height:11px}.ncx-d:nth-child(3){left:14px;top:-10px;width:15px;height:15px}' +
    '.nc-low .ncx-q,.nc-low .ncx-s,.nc-low .ncx-d{text-shadow:none;box-shadow:none}';

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function pct(v, total) { return (v / total * 100) + '%'; }

  var cssAdded = false, AC = null, srcMap = (typeof WeakMap !== 'undefined') ? new WeakMap() : null;

  function create(container, opts) {
    opts = opts || {};
    if (!cssAdded) { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssAdded = true; }
    var assets = opts.assets || 'teachers/';
    var st = {
      kind: TEACHERS[opts.character] ? opts.character : 'nira', expr: 'neutral',
      cur: { tilt: 0, zoom: 1, sway: 1, nod: 0 }, tgt: EXPR.neutral,
      talk: 'off', level: 0, talkGoal: 0, talkNext: 0, manual: null,
      blinkStart: -1, blinkNext: 1.2 + Math.random() * 2, doubleBlink: false,
      pop: 0, audioEl: null, analyser: null, buf: null,
      ignoreRM: !!opts.ignoreReduceMotion, lowPerf: !!opts.lowPerf, raf: 0, last: 0, t: 0, fps: 60, mouth: -1, blinkOn: null,
      onFrame: typeof opts.onFrame === 'function' ? opts.onFrame : null, failed: false
    };
    var reduceMQ = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var E = {};

    function layer(src, box, T) {
      var img = new Image(); img.alt = ''; img.decoding = 'async'; img.src = src;
      img.style.left = pct(box[0], T.w); img.style.top = pct(box[1], T.h);
      img.style.width = pct(box[2] - box[0], T.w); img.style.height = pct(box[3] - box[1], T.h);
      return img;
    }

    function mount() {
      var T = TEACHERS[st.kind], p = assets + st.kind;
      container.innerHTML = '';
      var root = document.createElement('div'); root.className = 'ncx';
      root.setAttribute('role', 'img'); root.setAttribute('aria-label', T.name + ', ' + T.role);
      var stack = document.createElement('div'); stack.className = 'ncx-stack';
      E.base = layer(p + '-base.png', [0, 0, T.w, T.h], T);
      E.m1 = layer(p + '-mouth1.png', T.mouth, T);
      E.m2 = layer(p + '-mouth2.png', T.mouth, T);
      E.blink = layer(p + '-blink.png', T.blink, T);
      [E.m1, E.m2, E.blink].forEach(function (i) { i.style.opacity = 0; });
      E.base.onerror = function () {
        st.failed = true;
        root.innerHTML = '<p style="position:absolute;inset:auto 16px 40% 16px;text-align:center;color:#c4b5fd;font:15px system-ui">Teacher images did not load. Check that the "teachers" folder is next to this page.</p>';
      };
      E.fx = document.createElement('div'); E.fx.className = 'ncx-fx';
      E.fx.style.left = T.fx[0] + '%'; E.fx.style.top = T.fx[1] + '%';
      stack.appendChild(E.base); stack.appendChild(E.m1); stack.appendChild(E.m2); stack.appendChild(E.blink); stack.appendChild(E.fx);
      root.appendChild(stack); container.appendChild(root);
      E.root = root; E.stack = stack; st.mouth = -1; st.blinkOn = null; st.fxShown = null;
      container.classList.toggle('nc-low', st.lowPerf);
      layout();
    }

    function layout() {
      var T = TEACHERS[st.kind], cw = container.clientWidth, ch = container.clientHeight;
      if (!cw || !ch || !E.stack) return;
      var sc = Math.max(cw / T.w, ch / T.h) * 1.06, w = T.w * sc, h = T.h * sc;
      E.stack.style.width = w + 'px'; E.stack.style.height = h + 'px';
      E.stack.style.left = ((cw - w) / 2) + 'px';
      E.stack.style.top = ((ch - h) * (1 - T.focusY) + (h - ch) * 0) + 'px';
      if (h > ch) E.stack.style.top = (-(h - ch) * T.focusY) + 'px';
    }
    var ro = global.ResizeObserver ? new global.ResizeObserver(layout) : null;
    if (ro) ro.observe(container); else global.addEventListener('resize', layout);

    function audioLevel() {
      var a = st.audioEl;
      if (!st.analyser || !a || a.paused || a.ended) return 0;
      st.analyser.getByteTimeDomainData(st.buf);
      var s = 0, b = st.buf;
      for (var i = 0; i < b.length; i++) { var v = (b[i] - 128) / 128; s += v * v; }
      return clamp((Math.sqrt(s / b.length) - 0.015) * 7, 0, 1);
    }

    function update(dt) {
      var k = 1 - Math.exp(-dt * 6), c = st.cur, tg = st.tgt;
      ['tilt', 'zoom', 'sway', 'nod'].forEach(function (key) { c[key] += (tg[key] - c[key]) * k; });
      st.pop = Math.max(0, st.pop - dt * 3);

      var goal = 0;
      if (st.manual !== null) goal = st.manual;
      else if (st.talk === 'auto') {
        if (st.t >= st.talkNext) {
          st.talkGoal = Math.random() < 0.2 ? 0 : 0.3 + Math.random() * 0.7;
          st.talkNext = st.t + 0.08 + Math.random() * 0.1;
        }
        goal = st.talkGoal;
      } else if (st.talk === 'audio') goal = audioLevel();
      st.level += (goal - st.level) * (1 - Math.exp(-dt * (goal > st.level ? 30 : 14)));

      var blink = false;
      if (st.blinkStart < 0 && st.t >= st.blinkNext) st.blinkStart = st.t;
      if (st.blinkStart >= 0) {
        if (st.t - st.blinkStart >= 0.13) {
          st.blinkStart = -1;
          if (!st.doubleBlink && Math.random() < 0.2) { st.doubleBlink = true; st.blinkNext = st.t + 0.12; }
          else { st.doubleBlink = false; st.blinkNext = st.t + 2.2 + Math.random() * 3.5; }
        } else blink = true;
      }
      st.blinkV = blink;
    }

    function draw() {
      if (!E.stack) return;
      var c = st.cur, t = st.t, L = st.level, tg = st.tgt;
      var calm = st.lowPerf || (!st.ignoreRM && reduceMQ && reduceMQ.matches);
      var breath = calm ? 0 : Math.sin(t * 1.7);
      var sway = calm ? 0 : (Math.sin(t * 0.65) * 0.5 + Math.sin(t * 1.3) * 0.15) * c.sway;
      var nod = calm ? 0 : c.nod * Math.max(0, Math.sin(t * 2.4)) * 4;
      var bounce = (!calm && tg.bounce) ? Math.abs(Math.sin(t * 3.2)) * 3 : 0;
      var talkBob = calm ? 0 : L * 2;
      var rot = c.tilt + sway + (calm ? 0 : L * 0.35 * Math.sin(t * 5));
      var zoom = c.zoom + st.pop * 0.03 + (calm ? 0 : breath * 0.004);
      E.stack.style.transform = 'translateY(' + (breath * 1.5 + nod - bounce - talkBob).toFixed(2) + 'px) rotate(' + rot.toFixed(3) + 'deg) scale(' + zoom.toFixed(4) + ')';

      var m = tg.m;
      if (st.talk !== 'off' || st.manual !== null) m = L < 0.15 ? 0 : (L < 0.5 ? 1 : 2);
      if (m !== st.mouth) { E.m1.style.opacity = m === 1 ? 1 : 0; E.m2.style.opacity = m === 2 ? 1 : 0; st.mouth = m; }
      if (st.blinkV !== st.blinkOn) { E.blink.style.opacity = st.blinkV ? 1 : 0; st.blinkOn = st.blinkV; }

      if (st.fxShown !== tg.fx) { E.fx.innerHTML = FX_HTML[tg.fx] || ''; st.fxShown = tg.fx; }
      if (tg.fx && !calm) E.fx.style.transform = 'translateY(' + (Math.sin(t * 3) * 4).toFixed(2) + 'px)';
    }

    function frame(now) {
      st.raf = global.requestAnimationFrame(frame);
      var sec = now / 1000;
      if (!st.last) st.last = sec;
      var dt = sec - st.last;
      if (dt < (st.lowPerf ? 1 / 24 : 0)) return;
      st.last = sec; dt = Math.min(0.1, dt); st.t += dt;
      if (dt > 0) st.fps = st.fps * 0.92 + (1 / dt) * 0.08;
      update(dt); draw();
      if (st.onFrame) st.onFrame(api);
    }

    var api = {
      expressions: Object.keys(EXPR),
      setExpression: function (name) {
        if (!EXPR[name]) name = 'neutral';
        st.expr = name; st.tgt = EXPR[name]; if (EXPR[name].pop) st.pop = 1; return api;
      },
      setTalking: function (on) { st.talk = on ? 'auto' : 'off'; st.talkGoal = 0; return api; },
      attachAudio: function (el) {
        try {
          var Ctx = global.AudioContext || global.webkitAudioContext;
          if (!Ctx || !srcMap) throw new Error('Web Audio not supported');
          AC = AC || new Ctx();
          var src = srcMap.get(el);
          if (!src) { src = AC.createMediaElementSource(el); srcMap.set(el, src); src.connect(AC.destination); }
          if (!st.analyser) { st.analyser = AC.createAnalyser(); st.analyser.fftSize = 512; st.buf = new Uint8Array(512); }
          src.connect(st.analyser);
          if (AC.state === 'suspended') AC.resume();
          st.audioEl = el; st.talk = 'audio'; return true;
        } catch (e) { st.talk = 'auto'; return false; }
      },
      detachAudio: function () { st.audioEl = null; if (st.talk === 'audio') st.talk = 'off'; return api; },
      setMouthLevel: function (v) { st.manual = (v === null || v === undefined) ? null : clamp(+v || 0, 0, 1); return api; },
      gesture: function () { return api; }, // needs gesture artwork; kept so lesson code can call it already
      blink: function () { st.blinkStart = -1; st.blinkNext = st.t; return api; },
      setCharacter: function (kind) { if (!TEACHERS[kind] || kind === st.kind) return api; st.kind = kind; mount(); return api; },
      setLowPerformance: function (on) { st.lowPerf = !!on; container.classList.toggle('nc-low', st.lowPerf); return api; },
      destroy: function () { global.cancelAnimationFrame(st.raf); if (ro) ro.disconnect(); container.innerHTML = ''; }
    };
    Object.defineProperty(api, 'expression', { get: function () { return st.expr; } });
    Object.defineProperty(api, 'character', { get: function () { return st.kind; } });
    Object.defineProperty(api, 'fps', { get: function () { return Math.round(st.fps); } });
    Object.defineProperty(api, 'talking', { get: function () { return st.talk !== 'off' || st.manual !== null; } });

    mount();
    st.raf = global.requestAnimationFrame(frame);
    return api;
  }

  global.NiruCharacter = {
    version: '0.2.0',
    create: create,
    EXPRESSIONS: Object.keys(EXPR),
    CHARACTERS: Object.keys(TEACHERS).map(function (k) { var T = TEACHERS[k]; return { id: k, name: T.name, role: T.role, traits: T.traits.slice() }; })
  };
})(window);
