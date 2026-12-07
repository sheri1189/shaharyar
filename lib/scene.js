/* eslint-disable */
// @ts-nocheck
export {};
/* Scroll-driven Three.js background: a particle field that morphs between shapes per section,
   plus a wireframe "core" that lives in the hero. */
(function () {
  var Scene = (window.Scene = { ready: false, intro: { v: 0 } });
  var canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return;
  }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.innerWidth < 760;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = 9;

  var N = small ? 2600 : 5600;
  var rnd = Math.random;

  /* ---------- shape generators (return Float32Array of N*3) ---------- */
  function make(fn) {
    var a = new Float32Array(N * 3);
    for (var i = 0; i < N; i++) {
      var p = fn(i, N);
      a[i * 3] = p[0]; a[i * 3 + 1] = p[1]; a[i * 3 + 2] = p[2];
    }
    return a;
  }
  var GA = Math.PI * (3 - Math.sqrt(5));
  function fib(i, n, R) {
    var y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), t = GA * i;
    return [Math.cos(t) * r * R, y * R, Math.sin(t) * r * R];
  }
  var shapes = {
    sphere: make(function (i, n) {
      var p = fib(i, n, 2.7 + (rnd() - 0.5) * 0.18);
      return p;
    }),
    wave: make(function () {
      var x = (rnd() - 0.5) * 17, z = (rnd() - 0.5) * 9;
      return [x, Math.sin(x * 0.55) * Math.cos(z * 0.6) * 0.9 - 1.2, z];
    }),
    torus: make(function () {
      var u = rnd() * Math.PI * 2, v = rnd() * Math.PI * 2, R = 3.1, r = 1.0 + rnd() * 0.12;
      return [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)];
    }),
    cluster: (function () {
      var centers = [];
      for (var c = 0; c < 9; c++) centers.push([(rnd() - 0.5) * 8, (rnd() - 0.5) * 4.4, (rnd() - 0.5) * 4]);
      return make(function (i) {
        var c = centers[i % centers.length];
        var g = function () { return (rnd() + rnd() + rnd() - 1.5) * 0.9; };
        return [c[0] + g(), c[1] + g(), c[2] + g()];
      });
    })(),
    helix: make(function (i, n) {
      var t = (i / n) * Math.PI * 9, strand = i % 2 ? 0 : Math.PI;
      var r = 1.7 + (rnd() - 0.5) * 0.35;
      return [Math.cos(t + strand) * r, (i / n - 0.5) * 11, Math.sin(t + strand) * r];
    }),
    lattice: make(function () {
      var s = 2.6, ax = (rnd() * 3) | 0, a = (rnd() * 2 - 1) * s, b = (rnd() * 2 - 1) * s, c = rnd() < 0.5 ? -s : s;
      var p = ax === 0 ? [c, a, b] : ax === 1 ? [a, c, b] : [a, b, c];
      var k = rnd() < 0.5 ? 1 : 0.5; // an inner cube too
      return [p[0] * k, p[1] * k, p[2] * k];
    }),
    planet: make(function (i, n) {
      if (rnd() < 0.62) return fib(i, n, 2.2);
      var a = rnd() * Math.PI * 2, r = 3.2 + rnd() * 1.5;
      var x = Math.cos(a) * r, z = Math.sin(a) * r;
      var tilt = 0.4; // ring tilt
      return [x, z * Math.sin(tilt) * 0.5, z * Math.cos(tilt)];
    }),
    rings: make(function () {
      var ring = 1 + ((rnd() * 5) | 0), a = rnd() * Math.PI * 2, r = ring * 0.85;
      return [Math.cos(a) * r, (rnd() - 0.5) * 0.18, Math.sin(a) * r];
    })
  };

  /* order matches the [data-scene] sections: hero, services, work, featured, ai, experience, stack, about, process, contact */
  var plan = [
    { s: 'sphere',  x: 3.0,  y: 0.1,  sc: 0.92, a: 1,    spin: 0.12 },
    { s: 'wave',    x: 0,    y: -0.4, sc: 1.1,  a: 0.5,  spin: 0.02 },
    { s: 'torus',   x: 0,    y: 0,    sc: 1.5,  a: 0.34, spin: 0.08 },
    { s: 'planet',  x: 0,    y: 0,    sc: 1.35, a: 0.3,  spin: 0.1 },
    { s: 'cluster', x: 0,    y: 0,    sc: 1.2,  a: 0.42, spin: 0.04 },
    { s: 'helix',   x: 5.0,  y: 0,    sc: 0.9,  a: 0.5,  spin: 0.2 },
    { s: 'lattice', x: -5.0, y: 0,    sc: 0.85, a: 0.45, spin: 0.14 },
    { s: 'planet',  x: -4.2, y: 0.2,  sc: 0.95, a: 0.6,  spin: 0.1 },
    { s: 'rings',   x: 0,    y: -0.5, sc: 1.5,  a: 0.38, spin: 0.1 },
    { s: 'sphere',  x: 0,    y: 0,    sc: 1.6,  a: 0.4,  spin: 0.1 }
  ];

  /* ---------- particle system ---------- */
  var geo = new THREE.BufferGeometry();
  var from = new Float32Array(shapes[plan[0].s]);
  var to = new Float32Array(shapes[plan[1].s]);
  var rand = new Float32Array(N);
  for (var i = 0; i < N; i++) rand[i] = rnd();
  geo.setAttribute('position', new THREE.BufferAttribute(from, 3));
  geo.setAttribute('aTo', new THREE.BufferAttribute(to, 3));
  geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));

  var uni = {
    uMix: { value: 0 },
    uTime: { value: 0 },
    uSize: { value: small ? 1.15 : 1.0 },
    uPx: { value: dpr },
    uAlpha: { value: 0 }
  };
  var mat = new THREE.ShaderMaterial({
    uniforms: uni,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: [
      'attribute vec3 aTo; attribute float aRand;',
      'uniform float uMix, uTime, uSize, uPx;',
      'varying float vR; varying float vD;',
      'void main(){',
      '  float m = uMix * uMix * (3.0 - 2.0 * uMix);',
      '  vec3 p = mix(position, aTo, m);',
      '  float k = sin(m * 3.14159265);',
      '  p += vec3(sin(aRand * 41.0 + uTime * 0.7), cos(aRand * 29.0 + uTime * 0.6), sin(aRand * 17.0 + uTime * 0.5)) * k * 1.6;',
      '  p += 0.06 * vec3(sin(uTime * 0.6 + aRand * 30.0), cos(uTime * 0.5 + aRand * 20.0), sin(uTime * 0.4 + aRand * 10.0));',
      '  vec4 mv = modelViewMatrix * vec4(p, 1.0);',
      '  vR = aRand; vD = clamp((-mv.z - 5.0) / 9.0, 0.0, 1.0);',
      '  gl_PointSize = uSize * uPx * (0.6 + aRand * 1.2) * (34.0 / -mv.z);',
      '  gl_Position = projectionMatrix * mv;',
      '}'
    ].join('\n'),
    fragmentShader: [
      'precision mediump float;',
      'uniform float uAlpha; varying float vR; varying float vD;',
      'void main(){',
      '  float d = length(gl_PointCoord - 0.5);',
      '  if (d > 0.5) discard;',
      '  float a = smoothstep(0.5, 0.0, d);',
      '  vec3 col = mix(vec3(0.424, 0.486, 1.0), vec3(0.133, 0.827, 0.933), vR);',
      '  gl_FragColor = vec4(col, a * uAlpha * (0.45 + 0.55 * (1.0 - vD)));',
      '}'
    ].join('\n')
  });
  var points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  var group = new THREE.Group();
  group.add(points);
  scene.add(group);

  /* ---------- hero wireframe core ---------- */
  var core = new THREE.Group();
  var knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.0, 0.3, 180, 18, 2, 3),
    new THREE.MeshBasicMaterial({ color: 0x6c7cff, wireframe: true, transparent: true, opacity: 0.55 }));
  var ico = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 1),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.7 }));
  var ringA = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.008, 6, 160), new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.55 }));
  var ringB = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.006, 6, 180), new THREE.MeshBasicMaterial({ color: 0x6c7cff, transparent: true, opacity: 0.5 }));
  ringA.rotation.x = Math.PI / 2.3;
  ringB.rotation.x = Math.PI / 2.1; ringB.rotation.y = Math.PI / 5;
  var sat = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), new THREE.MeshBasicMaterial({ color: 0x9aa8ff }));
  var sat2 = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
  core.add(knot, ico, ringA, ringB, sat, sat2);
  scene.add(core);
  var coreMats = [knot.material, ico.material, ringA.material, ringB.material, sat.material, sat2.material];
  var coreBase = coreMats.map(function (m) { return m.opacity; });

  /* ---------- section tracking ---------- */
  var centers = [];
  var secs = [];
  var seg = -1;
  function measure() {
    centers = secs.map(function (el) {
      var r = el.getBoundingClientRect();
      return r.top + window.scrollY + r.height / 2;
    });
  }
  Scene.setSections = function (els) { secs = els; measure(); };
  Scene.measure = measure;

  function setSegment(i) {
    seg = i;
    var a = shapes[plan[i].s], b = shapes[plan[Math.min(i + 1, plan.length - 1)].s];
    from.set(a); to.set(b);
    geo.attributes.position.needsUpdate = true;
    geo.attributes.aTo.needsUpdate = true;
  }
  setSegment(0);

  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', function (e) {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  var W = 1, H = 1, aspect = 1;
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    renderer.setSize(W, H, false);
    aspect = W / H;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    measure();
  }
  resize();
  window.addEventListener('resize', resize);

  function smooth(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  var clock = new THREE.Clock();
  var cur = { x: 0, y: 0, sc: 1, a: 1, spin: 0.1 };
  var running = true;

  function frame() {
    var t = clock.getElapsedTime();
    var sy = window.scrollY || 0;
    var mid = sy + H * 0.5;

    // which segment are we in?
    var i = 0;
    for (var k = 0; k < centers.length - 1; k++) { if (mid >= centers[k]) i = k; }
    if (centers.length === 0) i = 0;
    if (i >= plan.length - 1) i = plan.length - 2;
    if (i !== seg) setSegment(i);

    var f = 0;
    if (centers.length > i + 1) f = (mid - centers[i]) / (centers[i + 1] - centers[i]);
    f = Math.max(0, Math.min(1, f));
    var m = smooth((f - 0.22) / 0.56); // hold shape in the middle of a section, morph near the edges
    uni.uMix.value = m;
    uni.uTime.value = t;

    var A = plan[i], B = plan[i + 1];
    var sm = m * m * (3 - 2 * m);
    var tx = lerp(A.x, B.x, sm), ty = lerp(A.y, B.y, sm), tsc = lerp(A.sc, B.sc, sm), ta = lerp(A.a, B.a, sm), tsp = lerp(A.spin, B.spin, sm);

    // responsive placement
    var wide = Math.min(aspect / 1.6, 1.15);
    if (aspect < 1) { tx = 0; ty += (i === 0 ? 2.1 : 0); tsc *= 0.62; ta *= (i === 0 ? 0.42 : 0.5); }
    else if (aspect < 1.3) { tx *= 0.65; tsc *= 0.85; }
    else { tx *= wide; }

    cur.x += (tx - cur.x) * 0.1; cur.y += (ty - cur.y) * 0.1;
    cur.sc += (tsc - cur.sc) * 0.1; cur.a += (ta - cur.a) * 0.1; cur.spin += (tsp - cur.spin) * 0.1;

    mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;

    group.position.set(cur.x, cur.y, 0);
    group.scale.setScalar(cur.sc * (0.85 + 0.15 * Scene.intro.v));
    group.rotation.y = t * cur.spin + mouse.x * 0.35;
    group.rotation.x = mouse.y * 0.22 + Math.sin(t * 0.2) * 0.06;
    uni.uAlpha.value = cur.a * Scene.intro.v;

    // wireframe core: only visible in the hero, fades while scrolling away
    var heroFade = 1 - smooth(sy / (H * 0.85));
    core.visible = heroFade > 0.01;
    if (core.visible) {
      var cx = plan[0].x * (aspect < 1 ? 0 : aspect < 1.3 ? 0.65 : wide);
      var cy = aspect < 1 ? 2.1 : plan[0].y;
      var csc = (aspect < 1 ? 0.62 : aspect < 1.3 ? 0.85 : 1) * (0.7 + 0.3 * heroFade) * (0.6 + 0.4 * Scene.intro.v);
      core.position.set(cx, cy + sy * 0.0016, 0);
      core.scale.setScalar(csc);
      core.rotation.y = t * 0.25 + mouse.x * 0.6;
      core.rotation.x = t * 0.12 + mouse.y * 0.4;
      knot.rotation.z = t * 0.2;
      ico.rotation.y = -t * 0.5; ico.rotation.x = t * 0.3;
      ico.scale.setScalar(1 + Math.sin(t * 2) * 0.07);
      ringA.rotation.z = t * 0.3; ringB.rotation.z = -t * 0.22;
      sat.position.set(Math.cos(t * 0.9) * 1.95, Math.sin(t * 0.9) * 1.95, 0).applyEuler(ringA.rotation);
      sat2.position.set(Math.cos(t * 0.6 + 2) * 2.25, Math.sin(t * 0.6 + 2) * 2.25, 0).applyEuler(ringB.rotation);
      for (var q = 0; q < coreMats.length; q++) coreMats[q].opacity = coreBase[q] * heroFade * Scene.intro.v * (aspect < 1 ? 0.5 : 1);
    }

    camera.position.y = Math.sin(t * 0.15) * 0.15;
    renderer.render(scene, camera);
  }

  function loop() {
    if (!running) return;
    if (!document.hidden) frame();
    requestAnimationFrame(loop);
  }

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && !running) { running = true; loop(); }
  });

  Scene.ready = true;
  Scene.start = function () {
    if (reduce) { Scene.intro.v = 1; frame(); window.addEventListener('scroll', frame, { passive: true }); return; }
    loop();
  };
  frame();
})();
