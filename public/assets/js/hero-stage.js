(() => {
  'use strict';
  var stage = document.getElementById('pix-stage');
  if (!stage) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 1376, H = 768;
  var hero = stage.closest('.home-hero');

  function scaleStage() {
    var cw = document.documentElement.clientWidth;
    var s = Math.min(cw / W, window.innerHeight / H);
    stage.style.transform = 'scale(' + s + ')';
    stage.style.left = ((cw - W * s) / 2) + 'px';
    hero.style.height = (H * s) + 'px';
    document.documentElement.style.setProperty('--s', s);
  }
  scaleStage();
  window.addEventListener('resize', scaleStage);
  window.addEventListener('load', scaleStage);
  if (screen.orientation) screen.orientation.addEventListener('change', function () { setTimeout(scaleStage, 80); });

  var vid = document.getElementById('hero-video');
  if (!vid) return;
  vid.muted = true;
  vid.setAttribute('webkit-playsinline', '');
  function tryPlay() {
    var p = vid.play();
    if (p) p.catch(function () {
      function tap() { vid.play(); document.removeEventListener('pointerdown', tap); }
      document.addEventListener('pointerdown', tap, { once: true });
    });
  }

  if (typeof THREE === 'undefined') { showFallback(); return; }
  var cvs = document.getElementById('hero-webgl');
  if (!cvs) return;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: cvs, alpha: true, antialias: true });
  } catch (e) { showFallback(); return; }
  renderer.setClearColor(0x000000, 0);
  renderer.setSize(442, 319, false);
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  var scene = new THREE.Scene();
  var cam = new THREE.OrthographicCamera(0, 442, 0, -319, -10, 10);

  var topPts = [[914,236],[1026,232],[1156,218],[1196,211],[1236,198],[1266,189],[1286,184],[1297,180]];
  var botPts = [[914,438],[1026,441],[1156,450],[1236,460],[1297,470]];

  function lerpPoly(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      if (x <= pts[i][0]) {
        var t = (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]);
        return pts[i - 1][1] + t * (pts[i][1] - pts[i - 1][1]);
      }
    }
    return pts[pts.length - 1][1];
  }

  var NC = 48, NR = 12;
  var n = (NC + 1) * (NR + 1);
  var pos = new Float32Array(n * 3);
  var uvs = new Float32Array(n * 2);
  var idx = [];
  var pi = 0, ui = 0;

  for (var j = 0; j <= NR; j++) {
    for (var i = 0; i <= NC; i++) {
      var t = i / NC;
      var X = 914 + t * (1300 - 914);
      var clampX = Math.min(X, 1297);
      var topY = lerpPoly(topPts, clampX) - 3;
      var botY = lerpPoly(botPts, clampX) + 3;
      var Y = topY + (botY - topY) * (j / NR);
      pos[pi++] = X - 876;
      pos[pi++] = -(Y - 168);
      pos[pi++] = 0;
      uvs[ui++] = t;
      uvs[ui++] = 1 - j / NR;
    }
  }
  for (j = 0; j < NR; j++)
    for (i = 0; i < NC; i++) {
      var a = j * (NC + 1) + i, b = a + 1, c = a + (NC + 1), d = c + 1;
      idx.push(a, c, b, b, c, d);
    }

  var geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex(idx);

  var vtex = new THREE.VideoTexture(vid);
  vtex.colorSpace = THREE.SRGBColorSpace;
  vtex.minFilter = THREE.LinearFilter;
  vtex.magFilter = THREE.LinearFilter;

  var vmat = new THREE.MeshBasicMaterial({ map: vtex, toneMapped: false, transparent: true, opacity: 0 });
  scene.add(new THREE.Mesh(geom, vmat));

  var bCvs = document.getElementById('beam-particles');
  var bCtx = bCvs ? bCvs.getContext('2d') : null;
  var LENS = { x: 767, y: 400 };
  var SCRN = { x: 914, y: 337 };
  var parts = [];

  function spawn() {
    var t = Math.random();
    var mx = LENS.x + (SCRN.x - LENS.x) * t;
    var my = LENS.y + (SCRN.y - LENS.y) * t;
    var spread = t * 150;
    var ang = Math.atan2(SCRN.y - LENS.y, SCRN.x - LENS.x) + Math.PI / 2;
    parts.push({
      x: mx + Math.cos(ang) * (Math.random() - 0.5) * spread,
      y: my + Math.sin(ang) * (Math.random() - 0.5) * spread,
      vx: (SCRN.x - LENS.x) * 0.0005,
      vy: (SCRN.y - LENS.y) * 0.0005,
      s: 0.3 + Math.random() * 1.2,
      a: 0.12 + Math.random() * 0.3,
      life: 0, max: 70 + Math.random() * 100
    });
  }

  function drawParts() {
    if (!bCtx) return;
    bCtx.clearRect(0, 0, W, H);
    while (parts.length < 25) spawn();
    for (var k = parts.length - 1; k >= 0; k--) {
      var p = parts[k];
      p.x += p.vx; p.y += p.vy; p.life++;
      if (p.life > p.max) { parts.splice(k, 1); continue; }
      var fi = Math.min(p.life / 15, 1);
      var fo = p.life > p.max - 20 ? (p.max - p.life) / 20 : 1;
      bCtx.globalAlpha = p.a * fi * fo;
      bCtx.beginPath();
      bCtx.arc(p.x, p.y, p.s, 0, 6.283);
      bCtx.fillStyle = '#d4b882';
      bCtx.fill();
    }
    bCtx.globalAlpha = 1;
  }

  var beam = stage.querySelector('.hc-beam');
  var t0 = 0, phase = 0;

  if (reduce) {
    if (beam) beam.style.opacity = '1';
    vmat.opacity = 1;
    phase = 2;
  }

  function intro(t) {
    if (!t0) t0 = t;
    var e = (t - t0) / 1000;
    if (phase === 0) {
      var bp = Math.min(e / 0.6, 1);
      if (beam) beam.style.opacity = bp;
      if (bp >= 1) phase = 1;
    }
    if (phase === 1) {
      var vp = Math.min((e - 0.6) / 0.8, 1);
      vmat.opacity = Math.max(vp, 0);
      if (vp >= 1) phase = 2;
    }
  }

  var running = true;
  var flickT = 0;

  function loop(t) {
    if (!running) return;
    requestAnimationFrame(loop);
    if (phase < 2) intro(t);
    if (!reduce && beam && phase === 2) {
      flickT += 16;
      if (flickT > 150) {
        beam.style.opacity = (0.85 + Math.random() * 0.15).toFixed(3);
        flickT = 0;
      }
    }
    if (!reduce) drawParts();
    renderer.render(scene, cam);
  }

  tryPlay();
  requestAnimationFrame(loop);

  if (hero) {
    new IntersectionObserver(function (entries) {
      running = entries[0].isIntersecting;
      if (running) { vid.play().catch(function () {}); requestAnimationFrame(loop); }
      else vid.pause();
    }, { threshold: 0.05 }).observe(hero);
  }

  window.addEventListener('resize', function () {
    var s = Math.min(document.documentElement.clientWidth / W, window.innerHeight / H);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio * s));
    renderer.setSize(442, 319, false);
  });

  function showFallback() {
    if (!vid) return;
    vid.removeAttribute('class');
    vid.style.position = 'absolute';
    vid.style.left = '914px';
    vid.style.top = '180px';
    vid.style.width = '383px';
    vid.style.height = '290px';
    vid.style.objectFit = 'cover';
    vid.style.opacity = '1';
    vid.style.pointerEvents = 'none';
    vid.style.zIndex = '3';
    vid.style.clipPath = 'polygon(0px 56px,112px 52px,242px 38px,282px 31px,322px 18px,352px 9px,372px 4px,383px 0px,383px 290px,322px 280px,242px 270px,112px 261px,0px 258px)';
    tryPlay();
  }
})();
