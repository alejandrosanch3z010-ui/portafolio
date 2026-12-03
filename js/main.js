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

  /* ---------- Entrada del esquema del hero ---------- */
  var eco = raiz.querySelector('.das-eco');
  if (eco) requestAnimationFrame(function () { eco.classList.add('das-eco--in'); });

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
