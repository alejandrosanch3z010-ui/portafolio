/* Portafolio de David Alejandro Sánchez Vital · prefijo: das
   Todo vive en una función autoejecutable y busca dentro de .das */
(function () {
  'use strict';

  var raiz = document.querySelector('.das');
  if (!raiz) return;

  var html = document.documentElement;
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mouseReal = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Menú móvil ---------- */
  var botonMenu = raiz.querySelector('.das-menu-btn');
  var menu = raiz.querySelector('#das-menu');
  var usoMenu = botonMenu.querySelector('use');

  function cerrarMenu(devolverFoco) {
    menu.classList.remove('das-menu--open');
    botonMenu.setAttribute('aria-expanded', 'false');
    botonMenu.setAttribute('aria-label', 'Abrir menú');
    usoMenu.setAttribute('href', 'assets/icons/iconos.svg#menu');
    if (devolverFoco) botonMenu.focus();
  }

  botonMenu.addEventListener('click', function () {
    var abierto = menu.classList.toggle('das-menu--open');
    botonMenu.setAttribute('aria-expanded', String(abierto));
    botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    usoMenu.setAttribute('href', 'assets/icons/iconos.svg#' + (abierto ? 'cerrar' : 'menu'));
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) cerrarMenu(false);
  });
  raiz.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('das-menu--open')) cerrarMenu(true);
  });

  /* ---------- Resplandor y cuadrícula que siguen al mouse ---------- */
  if (mouseReal && !reducido) {
    var x = window.innerWidth / 2, y = window.innerHeight / 3, tx = x, ty = y, corriendo = false;
    raiz.classList.add('das-mouse');
    function paso() {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      raiz.style.setProperty('--das-mx', x.toFixed(1) + 'px');
      raiz.style.setProperty('--das-my', y.toFixed(1) + 'px');
      if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) requestAnimationFrame(paso);
      else corriendo = false;
    }
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!corriendo) { corriendo = true; requestAnimationFrame(paso); }
    }, { passive: true });
  }

  /* ---------- Fondo del Hotel Nébula: estrellas en canvas y estrellas fugaces ---------- */
  var lienzo = raiz.querySelector('.das-bg__stars');
  var nebulosa = raiz.querySelector('.das-bg__nebula');
  if (lienzo && lienzo.getContext) {
    var ctx = lienzo.getContext('2d');
    var estrellas = [], fugaces = [];
    var ajustar = function () {
      lienzo.width = window.innerWidth;
      lienzo.height = window.innerHeight;
    };
    ajustar();
    for (var k = 0; k < 170; k++) {
      estrellas.push({
        x: Math.random() * lienzo.width, y: Math.random() * lienzo.height,
        r: Math.random() * 1.5 + 0.35, s: Math.random() * 0.045 + 0.018, a: Math.random() * 6,
        vx: (Math.random() - 0.5) * 0.06, vy: (Math.random() - 0.5) * 0.06
      });
    }
    var pintarEstrellas = function (mover) {
      estrellas.forEach(function (st) {
        if (mover) {
          st.a += st.s; st.x += st.vx; st.y += st.vy;
          if (st.x < -5) st.x = lienzo.width + 5; if (st.x > lienzo.width + 5) st.x = -5;
          if (st.y < -5) st.y = lienzo.height + 5; if (st.y > lienzo.height + 5) st.y = -5;
        }
        var op = (Math.sin(st.a) + 1) / 2 * 0.85 + 0.18;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,' + op.toFixed(3) + ')';
        ctx.fill();
      });
    };
    if (reducido) {
      pintarEstrellas(false);
      window.addEventListener('resize', function () { ajustar(); pintarEstrellas(false); });
    } else {
      window.addEventListener('resize', ajustar);
      var cuadroCielo = function () {
        if (!html.classList.contains('das-modal-open')) {
          ctx.clearRect(0, 0, lienzo.width, lienzo.height);
          pintarEstrellas(true);
          if (Math.random() < 0.006 && fugaces.length < 2) {
            fugaces.push({
              x: Math.random() * lienzo.width * 0.7, y: Math.random() * lienzo.height * 0.35,
              len: 90 + Math.random() * 70, speed: 7 + Math.random() * 5,
              angle: Math.PI / 4 + (Math.random() * 0.3 - 0.15), life: 1
            });
          }
          fugaces.forEach(function (f) {
            f.x += Math.cos(f.angle) * f.speed; f.y += Math.sin(f.angle) * f.speed; f.life -= 0.018;
            var cx = f.x - Math.cos(f.angle) * f.len, cy = f.y - Math.sin(f.angle) * f.len;
            var g = ctx.createLinearGradient(f.x, f.y, cx, cy);
            g.addColorStop(0, 'rgba(255,209,102,' + Math.max(f.life, 0) + ')');
            g.addColorStop(1, 'rgba(255,209,102,0)');
            ctx.strokeStyle = g; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(cx, cy); ctx.stroke();
          });
          fugaces = fugaces.filter(function (f) { return f.life > 0 && f.x < lienzo.width + 120 && f.y < lienzo.height + 120; });
        }
        requestAnimationFrame(cuadroCielo);
      };
      requestAnimationFrame(cuadroCielo);
    }
  }
  /* La nebulosa se desplaza un poco con el mouse (paralaje) */
  if (nebulosa && mouseReal && !reducido) {
    window.addEventListener('pointermove', function (e) {
      nebulosa.style.setProperty('--das-nx', ((e.clientX / window.innerWidth - 0.5) * 30).toFixed(1) + 'px');
      nebulosa.style.setProperty('--das-ny', ((e.clientY / window.innerHeight - 0.5) * 30).toFixed(1) + 'px');
    }, { passive: true });
  }

  /* ---------- Ecosistema 3D del hero ----------
     Escena 3D real dibujada en <canvas> con proyección en perspectiva propia (sin librerías):
     núcleo poliédrico con iniciales, anillos orbitales, cuatro estaciones con geometría 3D,
     flujos de energía, partículas, paralaje con el cursor, hover, selección y panel holográfico. */
  var holo = raiz.querySelector('.das-holo');
  if (holo) iniciarHolo(holo);

  function iniciarHolo(holo) {
    var cv = holo.querySelector('.das-holo__canvas');
    var c = cv && cv.getContext ? cv.getContext('2d') : null;
    if (!c) return;
    holo.classList.add('das-holo--activo');

    var botones = Array.prototype.slice.call(holo.querySelectorAll('.das-holo__label'));
    var panel = holo.querySelector('.das-holo__panel');
    var TAU = Math.PI * 2;
    var COLOR = { web: [41, 214, 255], movil: [255, 62, 165], datos: [61, 214, 160], equipo: [255, 177, 66] };
    var CIAN = [41, 214, 255], VIOLETA = [155, 123, 255], DORADO = [255, 209, 102];
    var INFO = {
      web: { t: 'Desarrollo web', d: 'Sistemas completos con backend.', tech: ['PHP', 'JavaScript', 'HTML', 'CSS'], tags: ['API REST', 'Sesiones y roles'], href: '#das-proyectos', l: 'Ver proyectos' },
      movil: { t: 'Apps móviles', d: 'Apps Android conectadas a una API.', tech: ['C#', '.NET MAUI'], tags: ['Android', 'Flask'], href: '#das-proyecto-app', l: 'Ver MiPrimeraApp' },
      datos: { t: 'Bases de datos', d: 'Modelado y consultas seguras.', tech: ['MySQL', 'MariaDB', 'SQL Server'], tags: ['ER y 3FN', 'Transacciones'], href: '#das-hab-datos', l: 'Ver habilidades de datos' },
      equipo: { t: 'Equipo y despliegue', d: 'Control de versiones y publicación.', tech: ['Git', 'GitHub', 'Hostinger'], tags: ['HTTPS', 'Dominio propio'], href: '#das-hab-herramientas', l: 'Ver herramientas' }
    };
    var TOKENS = { web: ['</>', 'HTML', 'CSS', 'JS', 'PHP'], movil: ['C#', 'MAUI', 'Android'], datos: ['SQL', 'MySQL', 'MariaDB'], equipo: ['git', 'HTTPS', 'deploy'] };
    var est = [
      { id: 'web', base: Math.PI + 0.62, bob: 1.1, fase: 0.0 },
      { id: 'movil', base: -0.62, bob: 0.8, fase: 1.7 },
      { id: 'datos', base: Math.PI - 0.62, bob: 0.95, fase: 3.1 },
      { id: 'equipo', base: 0.62, bob: 1.25, fase: 4.4 }
    ];
    est.forEach(function (e) { e.h = 0; e.sel = 0; e.sx = 0; e.sy = 0; e.sr = 0; e.z = 0; e.boton = holo.querySelector('[data-area="' + e.id + '"]'); });

    var W = 0, H = 0, DPR = 1, F = 1, DIST = 7.2, RX = 2.15, RY = 1.6;
    var t = 0, ultimo = 0, entrada = reducido ? 1 : 0;
    var yaw = 0, pitch = 0.22, tYaw = 0, tPitch = 0.22, orbita = 0, velOrbita = 0.05;
    var hover = null, sel = null, enVista = true, pendiente = true;

    /* --- geometría del núcleo: icosaedro subdividido (esfera facetada) --- */
    var nucleo = (function () {
      var p = (1 + Math.sqrt(5)) / 2;
      var v = [[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]];
      var f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
      var norm = function (a) { var l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l]; };
      v = v.map(norm);
      var cache = {}, nf = [];
      var medio = function (a, b) {
        var k = a < b ? a + '_' + b : b + '_' + a;
        if (cache[k] === undefined) { v.push(norm([(v[a][0] + v[b][0]) / 2, (v[a][1] + v[b][1]) / 2, (v[a][2] + v[b][2]) / 2])); cache[k] = v.length - 1; }
        return cache[k];
      };
      f.forEach(function (q) { var a = medio(q[0], q[1]), b = medio(q[1], q[2]), d = medio(q[2], q[0]); nf.push([q[0], a, d], [q[1], b, a], [q[2], d, b], [a, b, d]); });
      return { v: v, f: nf };
    })();

    /* --- partículas: anillos del núcleo y ambiente --- */
    var anillos = [
      { r: 1.22, tx: 1.15, tz: 0.25, vel: 0.35, col: CIAN },
      { r: 1.42, tx: 1.45, tz: -0.55, vel: -0.22, col: VIOLETA },
      { r: 1.05, tx: 0.35, tz: 0.9, vel: 0.5, col: [120, 200, 255] }
    ];
    anillos.forEach(function (a) { a.p = []; for (var i = 0; i < 4; i++) a.p.push({ u: Math.random(), v: 0.04 + Math.random() * 0.05 }); });
    var polvo = [];
    for (var i = 0; i < 70; i++) {
      var th = Math.random() * TAU, ph = Math.acos(2 * Math.random() - 1), rr = 1.6 + Math.random() * 2.2;
      polvo.push({ p: [rr * Math.sin(ph) * Math.cos(th), rr * Math.cos(ph) * 0.7, rr * Math.sin(ph) * Math.sin(th)], f: Math.random() * TAU, s: 0.4 + Math.random() });
    }
    var flujos = est.map(function (e, k) { return [0, 1, 2].map(function (j) { return { u: Math.random(), v: 0.12 + Math.random() * 0.1, ida: (j + k) % 2 === 0 }; }); });

    /* --- utilidades 3D --- */
    function rx(p, a) { var s = Math.sin(a), q = Math.cos(a); return [p[0], p[1] * q - p[2] * s, p[1] * s + p[2] * q]; }
    function ry(p, a) { var s = Math.sin(a), q = Math.cos(a); return [p[0] * q + p[2] * s, p[1], -p[0] * s + p[2] * q]; }
    function rz(p, a) { var s = Math.sin(a), q = Math.cos(a); return [p[0] * q - p[1] * s, p[0] * s + p[1] * q, p[2]]; }
    function suma(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
    function esc(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
    function vista(p) { var v = rx(ry(p, yaw), pitch); v[2] += DIST; return v; }
    function proy(v) { var s = F / Math.max(v[2], 0.5); return { x: W / 2 + v[0] * s, y: H * 0.48 + v[1] * s, s: s, z: v[2] }; }
    function rgba(col, a) { return 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')'; }
    function mezcla(a, b, k) { return [Math.round(a[0] + (b[0] - a[0]) * k), Math.round(a[1] + (b[1] - a[1]) * k), Math.round(a[2] + (b[2] - a[2]) * k)]; }
    function poligono(pts) { c.beginPath(); c.moveTo(pts[0].x, pts[0].y); for (var k = 1; k < pts.length; k++) c.lineTo(pts[k].x, pts[k].y); c.closePath(); }
    function suave(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
    var LUZ = (function () { var l = [-0.45, -0.7, -0.55], n = Math.hypot(l[0], l[1], l[2]); return [l[0] / n, l[1] / n, l[2] / n]; })();

    /* Cara sombreada (material metálico oscuro con luz cian y borde violeta) */
    function cara(pv, col, alfa, borde) {
      var a = pv[0], b = pv[1], d = pv[2];
      var u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
      var n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      var ln = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / ln, n[1] / ln, n[2] / ln];
      var cx = 0, cy = 0, cz = 0; pv.forEach(function (p) { cx += p[0]; cy += p[1]; cz += p[2]; });
      cx /= pv.length; cy /= pv.length; cz /= pv.length;
      var vd = Math.hypot(cx, cy, cz);
      var haciaCam = -(n[0] * cx + n[1] * cy + n[2] * cz) / vd;
      if (haciaCam <= 0) return null;
      var dif = Math.max(0, n[0] * LUZ[0] + n[1] * LUZ[1] + n[2] * LUZ[2]);
      var borde2 = Math.pow(1 - haciaCam, 2.2);
      var base = [14, 20, 42];
      var r = mezcla(base, col, dif * dif * 0.75 + 0.06);
      r = mezcla(r, VIOLETA, borde2 * 0.55);
      if (dif > 0.92) r = mezcla(r, [235, 248, 255], (dif - 0.92) * 6);
      return { z: cz, n: n, color: r, alfa: alfa, borde: borde, pts: pv.map(proy) };
    }
    function pintarCara(q) {
      poligono(q.pts);
      c.fillStyle = rgba(q.color, q.alfa); c.fill();
      if (q.borde) { c.strokeStyle = q.borde; c.lineWidth = 0.6; c.stroke(); }
    }

    /* Caja 3D (servidores, teléfono) */
    function caja(centro, hx, hy, hz, rot, col, alfa, dz, extra) {
      var v = [];
      for (var k = 0; k < 8; k++) v.push([(k & 1 ? hx : -hx), (k & 2 ? hy : -hy), (k & 4 ? hz : -hz)]);
      v = v.map(function (p) { var q = rot(p); var w = vista(suma(centro, q)); w[2] += dz; return w; });
      var caras = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];
      var out = [];
      caras.forEach(function (f, idx) {
        var q = cara([v[f[0]], v[f[1]], v[f[2]], v[f[3]]], col, alfa, rgba(col, 0.35));
        if (q) { q.idx = idx; q.v = f.map(function (k) { return v[k]; }); out.push(q); }
      });
      out.sort(function (a, b) { return b.z - a.z; });
      out.forEach(function (q) { pintarCara(q); if (extra) extra(q); });
    }

    function puntoLocal(e, p) { /* local de la estación -> cámara, con acercamiento por hover */
      var w = vista(suma(e.centro, e.rot(esc(p, e.escala))));
      w[2] -= 0.9 * e.h; return w;
    }

    /* --- dibujo de cada estación --- */
    function dibujarWeb(e, col, a) {
      var esq = [[-0.55, -0.36, 0], [0.55, -0.36, 0], [0.55, 0.36, 0], [-0.55, 0.36, 0]].map(function (p) { return proy(puntoLocal(e, p)); });
      poligono(esq);
      var g = c.createLinearGradient(esq[0].x, esq[0].y, esq[2].x, esq[2].y);
      g.addColorStop(0, rgba([10, 34, 64], 0.78 * a)); g.addColorStop(1, rgba([18, 12, 48], 0.7 * a));
      c.fillStyle = g; c.fill();
      c.strokeStyle = rgba(col, (0.65 + e.h * 0.35) * a); c.lineWidth = 1.2 + e.h; c.stroke();
      var linea = function (y, x0, x1, cc, al, ancho) {
        var p0 = proy(puntoLocal(e, [x0, y, -0.005])), p1 = proy(puntoLocal(e, [x1, y, -0.005]));
        c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y); c.strokeStyle = rgba(cc, al * a); c.lineWidth = ancho; c.stroke();
      };
      linea(-0.25, -0.55, 0.55, col, 0.5, 1);
      for (var k = 0; k < 3; k++) { var pp = proy(puntoLocal(e, [-0.47 + k * 0.06, -0.305, -0.005])); c.beginPath(); c.arc(pp.x, pp.y, Math.max(1, 0.012 * pp.s), 0, TAU); c.fillStyle = rgba(col, 0.6 * a); c.fill(); }
      var filas = [[0, 0.5, CIAN], [0.08, 0.62, [255, 62, 165]], [0.08, 0.38, DORADO], [0.16, 0.5, CIAN], [0.08, 0.7, [155, 123, 255]], [0, 0.3, CIAN]];
      var escribir = (t * 0.6) % 1.4;
      filas.forEach(function (f, k) {
        var largo = f[1] * Math.min(1, Math.max(0, (escribir * 6 - k) * 1.2));
        if (largo > 0.01) linea(-0.17 + k * 0.085, -0.45 + f[0], -0.45 + f[0] + largo, f[2], 0.85, Math.max(1, 0.022 * proy(puntoLocal(e, [0, 0, 0])).s));
      });
    }
    function dibujarMovil(e, col, a) {
      var rot = function (p) { return e.rot(esc(p, e.escala)); };
      caja(e.centro, 0.23, 0.42, 0.035, rot, col, 0.95 * a, -0.9 * e.h, function (q) {
        if (q.idx > 1) return; /* la cara grande que mira a la cámara lleva la pantalla */
        var zp = q.idx === 0 ? -0.036 : 0.036;
        var pant = function (x, y) { return proy(puntoLocal(e, [q.idx === 0 ? x : -x, y, zp])); };
        var r = [pant(-0.2, -0.37), pant(0.2, -0.37), pant(0.2, 0.37), pant(-0.2, 0.37)];
        poligono(r); c.fillStyle = rgba([30, 8, 40], 0.92 * a); c.fill();
        var seg = function (x0, y0, x1, y1, cc, al, w) { var p0 = pant(x0, y0), p1 = pant(x1, y1); c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y); c.strokeStyle = rgba(cc, al * a); c.lineWidth = w; c.stroke(); };
        var w = Math.max(1, 0.03 * r[0].s);
        seg(-0.15, -0.3, 0.15, -0.3, col, 0.9, w);
        for (var k = 0; k < 3; k++) {
          var yy = -0.17 + k * 0.13, cc = pant(-0.12, yy);
          c.beginPath(); c.arc(cc.x, cc.y, Math.max(1.5, 0.035 * cc.s), 0, TAU); c.fillStyle = rgba(k === 1 ? VIOLETA : col, 0.85 * a); c.fill();
          seg(-0.05, yy - 0.02, 0.14 - k * 0.03, yy - 0.02, [238, 243, 255], 0.55, Math.max(1, 0.018 * cc.s));
          seg(-0.05, yy + 0.025, 0.08, yy + 0.025, [163, 180, 214], 0.35, Math.max(1, 0.014 * cc.s));
        }
        var pulso = 0.6 + 0.4 * Math.sin(t * 3 + e.fase);
        seg(-0.1, 0.28, 0.1, 0.28, VIOLETA, pulso, Math.max(2, 0.06 * r[0].s));
      });
    }
    function dibujarDatos(e, col, a) {
      var N = 18;
      [0.2, 0, -0.2].forEach(function (yc, nivel) {
        var arriba = [], abajo = [];
        for (var k = 0; k < N; k++) {
          var an = k / N * TAU;
          arriba.push(puntoLocal(e, [Math.cos(an) * 0.32, yc - 0.075, Math.sin(an) * 0.32]));
          abajo.push(puntoLocal(e, [Math.cos(an) * 0.32, yc + 0.075, Math.sin(an) * 0.32]));
        }
        var lados = [];
        for (k = 0; k < N; k++) {
          var q = cara([abajo[k], abajo[(k + 1) % N], arriba[(k + 1) % N], arriba[k]], col, 0.92 * a, null);
          if (q) lados.push(q);
        }
        lados.sort(function (x, y) { return y.z - x.z; }).forEach(pintarCara);
        var tapa = arriba.map(proy);
        poligono(tapa); c.fillStyle = rgba(mezcla([14, 30, 34], col, 0.25 + 0.25 * e.h), 0.95 * a); c.fill();
        c.strokeStyle = rgba(col, (0.7 + 0.3 * Math.sin(t * 2 + nivel)) * a); c.lineWidth = 1.2; c.stroke();
        if (nivel === 2) { /* tabla en la tapa superior */
          [-0.12, 0.0, 0.12].forEach(function (zz) {
            var p0 = proy(puntoLocal(e, [-0.22, yc - 0.076, zz])), p1 = proy(puntoLocal(e, [0.22, yc - 0.076, zz]));
            c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y); c.strokeStyle = rgba(col, 0.5 * a); c.lineWidth = 1; c.stroke();
          });
        }
      });
      for (var k = 0; k < 5; k++) { /* flujo de datos vertical */
        var u = (t * 0.45 + k / 5) % 1, pp = proy(puntoLocal(e, [Math.cos(k * 2.4) * 0.12, 0.38 - u * 0.95, Math.sin(k * 2.4) * 0.12]));
        c.beginPath(); c.arc(pp.x, pp.y, Math.max(1.2, 0.022 * pp.s), 0, TAU); c.fillStyle = rgba([180, 255, 230], Math.sin(u * Math.PI) * a); c.fill();
      }
    }
    function dibujarEquipo(e, col, a) {
      var rot = function (p) { return e.rot(esc(p, e.escala)); };
      [[-0.32, 0.12, 0.18], [0.3, 0.16, 0.2]].forEach(function (s, k) {
        var centro = suma(e.centro, rot([s[0], s[1], s[2]]));
        caja(centro, 0.11, 0.2, 0.09, rot, [255, 140, 66], 0.92 * a, -0.9 * e.h, function (q) {
          if (q.idx > 1) return;
          var zs = q.idx === 0 ? -0.092 : 0.092;
          for (var j = 0; j < 3; j++) {
            var p0 = proy(puntoLocal({ centro: centro, rot: e.rot, escala: e.escala, h: e.h }, [-0.07, -0.12 + j * 0.11, zs])),
              p1 = proy(puntoLocal({ centro: centro, rot: e.rot, escala: e.escala, h: e.h }, [0.05, -0.12 + j * 0.11, zs]));
            c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y);
            c.strokeStyle = rgba(j === (Math.floor(t * 2 + k) % 3) ? DORADO : [255, 140, 66], 0.9 * a); c.lineWidth = Math.max(1, 0.02 * p0.s); c.stroke();
          }
        });
      });
      /* ramas de Git en un plano frontal */
      var nodos = [[-0.5, -0.22], [-0.2, -0.22], [0.12, -0.22], [0.48, -0.22], [-0.05, -0.46], [0.28, -0.46]];
      var aristas = [[0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [5, 3]];
      var P = nodos.map(function (n) { return proy(puntoLocal(e, [n[0], n[1], -0.12])); });
      aristas.forEach(function (ar, k) {
        c.beginPath(); c.moveTo(P[ar[0]].x, P[ar[0]].y); c.lineTo(P[ar[1]].x, P[ar[1]].y);
        c.strokeStyle = rgba(k > 2 ? [255, 140, 66] : col, 0.8 * a); c.lineWidth = Math.max(1.2, 0.02 * P[0].s); c.stroke();
        var u = (t * 0.5 + k * 0.37) % 1, px = P[ar[0]].x + (P[ar[1]].x - P[ar[0]].x) * u, py = P[ar[0]].y + (P[ar[1]].y - P[ar[0]].y) * u;
        c.beginPath(); c.arc(px, py, Math.max(1.2, 0.016 * P[0].s), 0, TAU); c.fillStyle = rgba(DORADO, 0.9 * a); c.fill();
      });
      P.forEach(function (p) { c.beginPath(); c.arc(p.x, p.y, Math.max(2, 0.04 * p.s), 0, TAU); c.fillStyle = rgba([20, 16, 10], a); c.fill(); c.strokeStyle = rgba(DORADO, a); c.lineWidth = 1.4; c.stroke(); });
    }
    var DIBUJO = { web: dibujarWeb, movil: dibujarMovil, datos: dibujarDatos, equipo: dibujarEquipo };

    function texto(str, x, y, tam, col, alfa, glow) {
      c.save(); c.font = '600 ' + tam.toFixed(1) + 'px "Chakra Petch", "Poppins", sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (glow) { c.shadowColor = rgba(col, alfa); c.shadowBlur = glow; }
      c.fillStyle = rgba(col, alfa); c.fillText(str, x, y); c.restore();
    }

    /* --- cuadro de la escena --- */
    function cuadro() {
      c.setTransform(DPR, 0, 0, DPR, 0, 0);
      c.clearRect(0, 0, W, H);
      var ent = suave(entrada);
      var piezas = [];
      var bob = Math.sin(t * 0.9) * 0.07;
      var centroN = [0, bob - 0.05, 0];
      var vn = vista(centroN), pn = proy(vn);

      /* halo del núcleo */
      var halo = c.createRadialGradient(pn.x, pn.y, 0, pn.x, pn.y, 1.9 * pn.s);
      halo.addColorStop(0, rgba(VIOLETA, 0.22 * ent)); halo.addColorStop(0.45, rgba(CIAN, 0.07 * ent)); halo.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = halo; c.fillRect(0, 0, W, H);

      /* polvo ambiental */
      polvo.forEach(function (d) {
        var p = ry(d.p, t * 0.02), v = vista(p), q = proy(v);
        piezas.push({ z: v[2], f: function () { c.beginPath(); c.arc(q.x, q.y, Math.max(0.6, 0.012 * q.s), 0, TAU); c.fillStyle = rgba([200, 220, 255], (0.25 + 0.35 * Math.sin(t * d.s + d.f)) * ent); c.fill(); } });
      });

      /* núcleo: esfera facetada que gira y flota */
      var escN = 0.82 * (0.6 + 0.4 * ent);
      var rotN = function (p) { return rx(ry(p, t * 0.22), 0.35 + Math.sin(t * 0.3) * 0.12); };
      piezas.push({ z: vn[2], f: function () {
        var vs = nucleo.v.map(function (p) { return vista(suma(centroN, esc(rotN(p), escN))); });
        var caras = [];
        nucleo.f.forEach(function (f) { var q = cara([vs[f[0]], vs[f[1]], vs[f[2]]], CIAN, ent, rgba(CIAN, 0.22 * ent)); if (q) caras.push(q); });
        caras.sort(function (a, b) { return b.z - a.z; }).forEach(pintarCara);
        var brillo = c.createRadialGradient(pn.x - 0.25 * pn.s, pn.y - 0.3 * pn.s, 0, pn.x, pn.y, 0.9 * pn.s);
        brillo.addColorStop(0, 'rgba(255,255,255,' + (0.12 * ent) + ')'); brillo.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = brillo; c.beginPath(); c.arc(pn.x, pn.y, escN * pn.s, 0, TAU); c.fill();
        texto('DS', pn.x, pn.y + 0.02 * pn.s, 0.48 * pn.s * escN, [238, 243, 255], 0.95 * ent, 18);
      } });

      /* anillos orbitales con partículas */
      anillos.forEach(function (an, ia) {
        var M = 72, pts = [];
        for (var k = 0; k <= M; k++) {
          var a0 = k / M * TAU + t * an.vel;
          var p = rx(rz([Math.cos(a0) * an.r, 0, Math.sin(a0) * an.r], an.tz), an.tx);
          pts.push(vista(suma(centroN, p)));
        }
        for (k = 0; k < M; k++) {
          (function (v0, v1, kk) {
            var p0 = proy(v0), p1 = proy(v1), zz = (v0[2] + v1[2]) / 2;
            var prof = 1 - (zz - (DIST - 1.6)) / 3.2;
            piezas.push({ z: zz, f: function () {
              c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y);
              c.strokeStyle = rgba(an.col, (0.12 + 0.45 * prof) * ent * (kk % 6 === 0 ? 1.4 : 1)); c.lineWidth = 1; c.stroke();
            } });
          })(pts[k], pts[k + 1], k);
        }
        an.p.forEach(function (pt) {
          var a0 = pt.u * TAU + t * an.vel;
          var v = vista(suma(centroN, rx(rz([Math.cos(a0) * an.r, 0, Math.sin(a0) * an.r], an.tz), an.tx))), q = proy(v);
          piezas.push({ z: v[2] - 0.01, f: function () { c.save(); c.shadowColor = rgba(an.col, 1); c.shadowBlur = 10; c.beginPath(); c.arc(q.x, q.y, Math.max(1.4, 0.03 * q.s), 0, TAU); c.fillStyle = rgba([235, 250, 255], 0.95 * ent); c.fill(); c.restore(); } });
        });
      });

      /* estaciones, flujos de energía y símbolos */
      est.forEach(function (e, k) {
        var ap = suave((entrada - 0.35 - k * 0.12) * 2.2);
        if (ap <= 0) { e.sr = 0; return; }
        var ang = e.base + orbita;
        /* anillo inclinado hacia la cámara: las estaciones rodean el núcleo sin taparse */
        e.centro = [Math.cos(ang) * RX, Math.sin(ang) * RY + Math.sin(t * e.bob + e.fase) * 0.08, Math.sin(ang * 2 + 0.4) * 0.55];
        e.escala = (0.95 + 0.2 * e.h) * (0.7 + 0.3 * ap);
        var giro = { web: Math.sin(t * 0.55 + e.fase) * 0.5, movil: Math.sin(t * 0.45 + e.fase) * 0.85, datos: t * 0.35, equipo: Math.sin(t * 0.4 + e.fase) * 0.55 }[e.id];
        var incl = Math.sin(t * 0.7 + e.fase) * 0.12;
        e.rot = function (p) { return rx(ry(p, giro), incl); };
        var vc = vista(e.centro); vc[2] -= 0.9 * e.h;
        var pc = proy(vc);
        e.sx = pc.x; e.sy = pc.y; e.sr = 0.62 * pc.s * e.escala; e.z = vc[2]; e.ap = ap;
        var col = COLOR[e.id];
        piezas.push({ z: vc[2], f: function () {
          var a = ap * (e.z > DIST + 0.6 ? 0.75 : 1);
          /* sombra volumétrica y halo de la estación */
          var g = c.createRadialGradient(pc.x, pc.y, 0, pc.x, pc.y, e.sr * 1.6);
          g.addColorStop(0, rgba(col, (0.16 + 0.22 * e.h + 0.2 * e.sel) * a)); g.addColorStop(1, 'rgba(0,0,0,0)');
          c.fillStyle = g; c.beginPath(); c.arc(pc.x, pc.y, e.sr * 1.6, 0, TAU); c.fill();
          var piso = proy((function () { var w = vista(suma(e.centro, [0, 0.62, 0])); w[2] -= 0.9 * e.h; return w; })());
          c.save(); c.translate(piso.x, piso.y); c.scale(1, 0.28);
          var gs = c.createRadialGradient(0, 0, 0, 0, 0, e.sr); gs.addColorStop(0, rgba(col, 0.28 * a)); gs.addColorStop(1, 'rgba(0,0,0,0)');
          c.fillStyle = gs; c.beginPath(); c.arc(0, 0, e.sr, 0, TAU); c.fill(); c.restore();
          DIBUJO[e.id](e, col, a);
          if (e.sel > 0.01) { /* pulso de selección */
            for (var j = 0; j < 2; j++) {
              var u = ((t * 0.7 + j * 0.5) % 1);
              c.beginPath(); c.ellipse(pc.x, pc.y, e.sr * (1 + u * 0.9), e.sr * (1 + u * 0.9) * 0.62, 0, 0, TAU);
              c.strokeStyle = rgba(col, (1 - u) * 0.7 * e.sel); c.lineWidth = 1.5; c.stroke();
            }
          }
        } });
        /* símbolos que aparecen y desaparecen alrededor de la estación */
        TOKENS[e.id].forEach(function (tk, j) {
          var an2 = j / TOKENS[e.id].length * TAU + t * (0.25 + k * 0.04);
          var p = suma(e.centro, [Math.cos(an2) * 0.85, -0.45 + Math.sin(an2 * 2 + k) * 0.12, Math.sin(an2) * 0.85]);
          var v = vista(p); v[2] -= 0.9 * e.h;
          var q = proy(v), al = suave(Math.sin(t * 0.8 + j * 1.9 + k) * 1.4) * ap * (0.55 + 0.45 * e.h);
          if (al > 0.02) piezas.push({ z: v[2], f: function () { texto(tk, q.x, q.y, Math.max(9, 0.13 * q.s), col, al * 0.9, 8); } });
        });
        /* flujo de energía núcleo ↔ estación */
        var ini = suma(centroN, esc([e.centro[0], e.centro[1] - centroN[1], e.centro[2]], 0.34));
        var ctrl = [(ini[0] + e.centro[0]) / 2, Math.min(ini[1], e.centro[1]) - 0.55, (ini[2] + e.centro[2]) / 2];
        var curva = function (u) {
          var a1 = 1 - u;
          return [a1 * a1 * ini[0] + 2 * a1 * u * ctrl[0] + u * u * e.centro[0], a1 * a1 * ini[1] + 2 * a1 * u * ctrl[1] + u * u * e.centro[1], a1 * a1 * ini[2] + 2 * a1 * u * ctrl[2] + u * u * e.centro[2]];
        };
        var S = 26, vs = [];
        for (var s = 0; s <= S; s++) vs.push(vista(curva(s / S)));
        var dibujado = Math.min(1, ap * 1.2);
        for (s = 0; s < S; s++) {
          if (s / S > dibujado) break;
          (function (v0, v1, ss) {
            var p0 = proy(v0), p1 = proy(v1);
            piezas.push({ z: (v0[2] + v1[2]) / 2 + 0.02, f: function () {
              c.beginPath(); c.moveTo(p0.x, p0.y); c.lineTo(p1.x, p1.y);
              c.strokeStyle = rgba(mezcla(CIAN, col, ss / S), (0.18 + 0.5 * e.h + 0.35 * e.sel) * ap); c.lineWidth = 1 + 1.6 * Math.max(e.h, e.sel); c.stroke();
            } });
          })(vs[s], vs[s + 1], s);
        }
        flujos[k].forEach(function (fl) {
          var u = fl.ida ? fl.u : 1 - fl.u, v = vista(curva(u)), q = proy(v);
          piezas.push({ z: v[2] + 0.01, f: function () { c.save(); c.shadowColor = rgba(col, 1); c.shadowBlur = 12; c.beginPath(); c.arc(q.x, q.y, Math.max(1.3, 0.028 * q.s), 0, TAU); c.fillStyle = rgba([245, 250, 255], 0.9 * ap); c.fill(); c.restore(); } });
        });
      });

      piezas.sort(function (a, b) { return b.z - a.z; });
      piezas.forEach(function (p) { p.f(); });
      colocarEtiquetas();
    }

    /* Las etiquetas HTML (botones accesibles) siguen la proyección de su estación */
    function medirEtiquetas() {
      est.forEach(function (e) { if (e.boton) { e.bw = e.boton.offsetWidth; e.bh = e.boton.offsetHeight; } });
    }
    function colocarEtiquetas() {
      est.forEach(function (e) {
        if (!e.boton) return;
        if (!e.sr) { e.boton.style.opacity = '0'; return; }
        var detras = e.z > DIST + 0.6;
        var m = 8, x = Math.max(e.bw / 2 + m, Math.min(W - e.bw / 2 - m, e.sx));
        var y = Math.max(m, Math.min(H - e.bh - 34, e.sy + e.sr * 0.98));
        e.boton.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (0.92 + 0.1 * e.h).toFixed(3) + ')';
        e.boton.style.opacity = (e.ap * (detras ? 0.55 : 1)).toFixed(2);
        e.boton.style.zIndex = detras ? '1' : '2';
        e.boton.classList.toggle('das-holo__label--hover', hover === e.id);
      });
    }

    /* --- interacción --- */
    function tocar(x, y) {
      var mejor = null, dm = Infinity;
      est.forEach(function (e) { var d = Math.hypot(x - e.sx, y - e.sy); if (e.sr && d < e.sr * 1.15 && d < dm) { dm = d; mejor = e.id; } });
      return mejor;
    }
    function ponerHover(id) {
      if (hover === id) return;
      hover = id; holo.classList.toggle('das-holo--hover', !!id); pedir();
    }
    function seleccionar(id) {
      sel = sel === id ? null : id;
      holo.classList.toggle('das-holo--sel', !!sel);
      botones.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-area') === sel)); });
      if (!sel) { panel.hidden = true; pedir(); return; }
      var d = INFO[sel];
      panel.style.setProperty('--das-c', 'rgb(' + COLOR[sel].join(',') + ')');
      panel.querySelector('.das-holo__ptitle').textContent = d.t;
      panel.querySelector('.das-holo__pdesc').textContent = d.d;
      var ul = panel.querySelector('.das-holo__ptech'); ul.textContent = '';
      d.tech.forEach(function (x) { var li = document.createElement('li'); li.textContent = x; ul.appendChild(li); });
      d.tags.forEach(function (x) { var li = document.createElement('li'); li.className = 'das-holo__tag'; li.textContent = x; ul.appendChild(li); });
      var a = panel.querySelector('.das-holo__plink'); a.href = d.href; a.textContent = d.l;
      panel.hidden = false;
      pedir();
    }
    cv.addEventListener('pointermove', function (e) {
      var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (e.pointerType === 'mouse' && !reducido) { tYaw = (x / r.width - 0.5) * 0.55; tPitch = 0.22 + (y / r.height - 0.5) * 0.3; }
      if (e.pointerType === 'mouse') ponerHover(tocar(x, y));
    });
    cv.addEventListener('pointerleave', function () { tYaw = 0; tPitch = 0.22; ponerHover(null); });
    cv.addEventListener('click', function (e) {
      var r = cv.getBoundingClientRect(), id = tocar(e.clientX - r.left, e.clientY - r.top);
      if (id) seleccionar(id);
    });
    botones.forEach(function (b) {
      var id = b.getAttribute('data-area');
      b.addEventListener('mouseenter', function () { ponerHover(id); });
      b.addEventListener('mouseleave', function () { ponerHover(null); });
      b.addEventListener('focus', function () { ponerHover(id); });
      b.addEventListener('blur', function () { ponerHover(null); });
      b.addEventListener('click', function () { seleccionar(id); });
    });
    panel.querySelector('.das-holo__close').addEventListener('click', function () {
      var antes = sel; seleccionar(sel);
      var b = holo.querySelector('[data-area="' + antes + '"]'); if (b) b.focus();
    });

    /* --- tamaño, visibilidad y ciclo de animación --- */
    function ajustar() {
      var r = cv.getBoundingClientRect();
      if (!r.width || !r.height) return;
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
      RX = W < 420 ? 1.65 : 2.15; RY = W < 420 ? 1.6 : 1.75;
      /* la escala se limita para que las estaciones (aun acercadas por hover) quepan siempre en el recuadro */
      var cerca = DIST - 1.1;
      F = Math.min(W * 1.12, (W / 2 - 16) * cerca / (RX + 0.6), (H * 0.48 - 16) * cerca / (RY + 0.6), (H * 0.52 - 44) * cerca / (RY + 0.6));
      medirEtiquetas();
      pedir();
    }
    function pedir() { pendiente = true; if (reducido) requestAnimationFrame(function () { if (pendiente) { pendiente = false; avanzar(0); cuadro(); } }); }
    function avanzar(dt) {
      var k = 1 - Math.pow(0.001, dt);
      yaw += (tYaw + (reducido ? 0 : Math.sin(t * 0.11) * 0.12) - yaw) * Math.min(1, dt * 3.2);
      pitch += (tPitch - pitch) * Math.min(1, dt * 3.2);
      est.forEach(function (e) {
        e.h += ((hover === e.id ? 1 : 0) - e.h) * (reducido ? 1 : Math.min(1, dt * 6));
        e.sel += ((sel === e.id ? 1 : 0) - e.sel) * (reducido ? 1 : Math.min(1, dt * 5));
      });
      if (reducido) { est.forEach(function (e) { e.h = hover === e.id ? 1 : 0; e.sel = sel === e.id ? 1 : 0; }); return; }
      var objetivo = (hover || sel) ? 0 : 0.05;
      velOrbita += (objetivo - velOrbita) * Math.min(1, dt * 2);
      orbita += velOrbita * dt;
      anillos.forEach(function (an) { an.p.forEach(function (p) { p.u = (p.u + p.v * dt) % 1; }); });
      flujos.forEach(function (fs) { fs.forEach(function (f) { f.u = (f.u + f.v * dt * (1 + (hover ? 1.5 : 0))) % 1; }); });
      entrada = Math.min(1, entrada + dt / 2.2);
      void k;
    }
    function bucle(ahora) {
      requestAnimationFrame(bucle);
      var dt = ultimo ? Math.min(0.05, (ahora - ultimo) / 1000) : 0.016; ultimo = ahora;
      if (!enVista || document.hidden || html.classList.contains('das-modal-open')) return;
      t += dt; avanzar(dt); cuadro();
    }
    if ('ResizeObserver' in window) new ResizeObserver(ajustar).observe(cv); else window.addEventListener('resize', ajustar);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { enVista = en[0].isIntersecting; }).observe(holo);
    ajustar();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { medirEtiquetas(); pedir(); });
    if (reducido) { t = 4; pedir(); } else requestAnimationFrame(bucle);
  }


  /* ---------- Aparición al hacer scroll (con retraso entre hermanos) ---------- */
  var revelables = raiz.querySelectorAll('.das-reveal');
  if (reducido || !('IntersectionObserver' in window)) {
    revelables.forEach(function (el) { el.classList.add('das-visible'); });
  } else {
    var obsReveal = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var hermanos = Array.prototype.filter.call(el.parentElement.children, function (h) {
          return h.classList.contains('das-reveal');
        });
        var i = hermanos.indexOf(el);
        el.style.setProperty('--das-delay', (Math.max(i, 0) % 6) * 0.08 + 's');
        el.classList.add('das-visible');
        obsReveal.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revelables.forEach(function (el) { obsReveal.observe(el); });
  }

  /* ---------- Sección activa en el menú ---------- */
  var enlaces = raiz.querySelectorAll('.das-menu__list a');
  if ('IntersectionObserver' in window) {
    var obsNav = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        enlaces.forEach(function (a) {
          var activo = a.getAttribute('href') === '#' + en.target.id;
          a.classList.toggle('das-activo', activo);
          if (activo) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    raiz.querySelectorAll('main section[id]').forEach(function (s) { obsNav.observe(s); });
  }

  /* ---------- Filtros de proyectos ---------- */
  var filtros = raiz.querySelectorAll('.das-filter');
  var tarjetas = raiz.querySelectorAll('.das-card');
  var conteo = raiz.querySelector('#das-conteo');
  filtros.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filtro');
      var visibles = 0;
      filtros.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      tarjetas.forEach(function (t) {
        var ver = f === 'todos' || t.getAttribute('data-tipo') === f;
        t.hidden = !ver;
        if (ver) { visibles++; t.classList.add('das-visible'); }
      });
      conteo.textContent = 'Mostrando ' + visibles + (visibles === 1 ? ' proyecto.' : ' proyectos.');
    });
  });

  /* ---------- Inclinación 3D ligera con brillo ---------- */
  if (mouseReal && !reducido) {
    tarjetas.forEach(function (t) {
      t.addEventListener('pointermove', function (e) {
        var r = t.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        t.style.setProperty('--das-ry', ((px - 0.5) * 8).toFixed(2) + 'deg');   /* máx. 4° */
        t.style.setProperty('--das-rx', ((0.5 - py) * 8).toFixed(2) + 'deg');
        t.style.setProperty('--das-px', (px * 100).toFixed(1) + '%');
        t.style.setProperty('--das-py', (py * 100).toFixed(1) + '%');
      });
      t.addEventListener('pointerleave', function () {
        t.style.setProperty('--das-rx', '0deg');
        t.style.setProperty('--das-ry', '0deg');
      });
    });
  }

  /* ---------- Vistas detalladas (<dialog>) con contadores ---------- */
  function contar(dialogo) {
    dialogo.querySelectorAll('.das-stat[data-count]').forEach(function (el) {
      var fin = parseInt(el.getAttribute('data-count'), 10);
      var pre = el.getAttribute('data-prefijo') || '';
      if (reducido) { el.textContent = pre + fin; return; }
      var inicio = null;
      function cuadro(t) {
        if (!inicio) inicio = t;
        var p = Math.min((t - inicio) / 1100, 1);
        el.textContent = pre + Math.round(fin * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(cuadro);
      }
      requestAnimationFrame(cuadro);
    });
  }

  raiz.querySelectorAll('[data-dialogo]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var d = raiz.querySelector('#' + btn.getAttribute('data-dialogo'));
      if (!d || typeof d.showModal !== 'function') return;
      d.showModal();
      html.classList.add('das-modal-open');
      contar(d);
    });
  });

  raiz.querySelectorAll('.das-dialog').forEach(function (d) {
    d.querySelector('[data-cerrar]').addEventListener('click', function () { d.close(); });
    d.addEventListener('close', function () { html.classList.remove('das-modal-open'); });
    /* Cerrar al tocar fuera donde closedby="any" no existe */
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      d.addEventListener('click', function (e) {
        if (e.target !== d) return;
        var r = d.getBoundingClientRect();
        var dentro = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!dentro) d.close();
      });
    }
  });

  /* ---------- Formulario de contacto (mailto) ---------- */
  var form = raiz.querySelector('.das-form');
  var reglas = {
    nombre: function (v) { return v.trim().length >= 2 ? '' : 'Escribe tu nombre.'; },
    correo: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Escribe un correo válido, por ejemplo nombre@correo.com.'; },
    mensaje: function (v) { var n = v.trim().length; return n >= 20 ? '' : 'El mensaje necesita al menos 20 caracteres (llevas ' + n + ').'; }
  };

  function validar(campo) {
    var msg = reglas[campo.name](campo.value);
    var error = raiz.querySelector('#' + campo.id + '-error');
    campo.setAttribute('aria-invalid', msg ? 'true' : 'false');
    error.textContent = msg;
    return !msg;
  }

  Object.keys(reglas).forEach(function (n) {
    var campo = form.elements[n];
    campo.addEventListener('blur', function () { if (campo.value) validar(campo); });
    campo.addEventListener('input', function () { if (campo.getAttribute('aria-invalid') === 'true') validar(campo); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var primero = null;
    Object.keys(reglas).forEach(function (n) {
      var ok = validar(form.elements[n]);
      if (!ok && !primero) primero = form.elements[n];
    });
    if (primero) { primero.focus(); return; }
    var asunto = 'Contacto desde el portafolio: ' + form.elements.nombre.value.trim();
    var cuerpo = form.elements.mensaje.value.trim() + '\n\n' + form.elements.nombre.value.trim() + '\n' + form.elements.correo.value.trim();
    window.location.href = 'mailto:alejandrosanch3z010@gmail.com?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
  });
})();
