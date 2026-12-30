/* Fondos animados para la portada de la dirección 4.
   montar(win) agrega dos lienzos a la portada: uno detrás de los cables y otro justo encima de ellos.
   Las capas se prenden y apagan por separado. No modifica el archivo de la dirección. */
const TAU = Math.PI * 2;
const mezcla = (a, b, t) => a + (b - a) * t;
const azar = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

/* Trazos de interfaz, en unidades propias. Cada uno recuerda la forma de un proyecto, sin sus datos */
const caja = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
const raya = (x, y, w) => [[x, y], [x + w, y]];
const circulo = (x, y, r, a = 0, b = TAU) => Array.from({ length: 33 }, (_, i) => { const t = a + (b - a) * i / 32; return [x + Math.cos(t) * r, y + Math.sin(t) * r]; });
const PLANOS = [
  // Escritorio: barra lateral, lista y ficha
  { x: .30, y: .52, e: 1.15, t: [caja(0, 0, 300, 190), raya(0, 22, 300), [[70, 22], [70, 190]], ...[44, 64, 84, 104].map((y) => raya(14, y, 40)), ...[48, 78, 108, 138].map((y) => caja(86, y, 92, 22)), caja(196, 48, 88, 112), ...[70, 88, 106].map((y) => raya(208, y, 62))] },
  // Celular con mapa y puntos de encuentro
  { x: .60, y: .30, e: 1.2, t: [caja(0, 0, 100, 200), [[0, 70], [40, 90], [100, 60]], [[30, 0], [44, 92], [36, 200]], [[44, 130], [100, 146]], circulo(62, 84, 9), circulo(28, 140, 9), circulo(76, 168, 6)] },
  // Videojuego: barras y velocímetro
  { x: .80, y: .80, e: 1.05, t: [caja(0, 0, 280, 158), caja(16, 16, 92, 12), caja(16, 36, 68, 12), circulo(226, 128, 34, Math.PI, TAU), [[226, 128], [246, 104]], raya(16, 138, 60)] },
  // Catálogo web
  { x: .11, y: .57, e: .95, t: [caja(0, 0, 210, 170), raya(14, 18, 50), raya(150, 18, 46), ...[0, 1, 2].flatMap((i) => [caja(14 + i * 64, 38, 54, 50), raya(14 + i * 64, 98, 36), caja(14 + i * 64, 114, 54, 36)])] },
  // Tareas en el celular
  { x: .93, y: .22, e: 1.1, t: [caja(0, 0, 96, 190), raya(12, 20, 44), ...[40, 74, 108].flatMap((y) => [caja(10, y, 76, 26), circulo(22, y + 13, 5), raya(34, y + 13, 40)]), raya(0, 164, 96)] },
];

function montar(win) {
  const doc = win.document, capas = { corriente: false, haz: false, rejilla: false, planos: false, luz: false };
  // paso: píxeles entre puntos. luz y foto: 1 es la intensidad original.
  // luz es el resplandor del fondo (nunca apaga el pulso de la rejilla); foto es el contorno de la persona
  const ajustes = { paso: 28, luz: 1, foto: 1 };
  let quieto = win.matchMedia('(prefers-reduced-motion: reduce)').matches, pausa = false, vivo = true;
  let hero, atras, frente, A, B, W, H, geo = null, firma = '', tiempo = 0, previo = 0, coste = 0;
  const raton = { cx: 0, cy: 0, x: 0, y: 0, f: 0, dentro: false, px: 0, py: 0 };
  const estilo = doc.createElement('style');
  estilo.textContent = `.fondo-c { position: absolute; z-index: 0; left: 0; pointer-events: none; } #producto .cab { position: relative; z-index: 1; }`;
  doc.head.append(estilo);

  const colores = () => { const c = win.getComputedStyle(doc.getElementById('producto')); return { c: [1, 2, 3, 4].map((i) => c.getPropertyValue(`--c${i}`).trim()), claro: doc.getElementById('producto').dataset.tema === 'claro' }; };
  const alfa = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.min(1, a)})`; };

  const preparar = () => {
    const h = doc.querySelector('#producto .hero'); if (!h) return false;
    if (h !== hero || !atras.isConnected) {
      hero = h; atras = doc.createElement('canvas'); frente = doc.createElement('canvas');
      atras.className = frente.className = 'fondo-c'; [atras, frente].forEach((n) => n.setAttribute('aria-hidden', 'true'));
      hero.prepend(atras); hero.append(frente); A = atras.getContext('2d'); B = frente.getContext('2d'); firma = '';
    }
    // El fondo sube hasta cubrir la barra de navegación
    const techo = hero.offsetTop, w = hero.clientWidth, a = hero.clientHeight + techo, d = Math.min(1.5, win.devicePixelRatio || 1);
    if (atras.width !== Math.round(w * d) || atras.height !== Math.round(a * d)) [atras, frente].forEach((c) => { c.width = Math.round(w * d); c.height = Math.round(a * d); c.style.cssText = `width:${w}px;height:${a}px;top:${-techo}px`; });
    W = w; H = a; A.setTransform(d, 0, 0, d, 0, 0); B.setTransform(d, 0, 0, d, 0, 0);
    // Los cables se leen del SVG ya trazado; solo se vuelven a medir si cambiaron
    const gs = [...hero.querySelectorAll(':scope > .red g[data-g]')], f = gs.map((g) => g.children[1]?.getAttribute('d')).join() + techo + w;
    if (gs.length === 4 && f !== firma) {
      firma = f; const m = win.matchMedia('(max-width: 1000px)').matches;
      geo = gs.map((g) => {
        const leer = (n, rev) => { const p = g.children[n], L = p.getTotalLength(), k = Math.max(2, Math.ceil(L / 5)), r = Array.from({ length: k + 1 }, (_, i) => { const q = p.getPointAtLength(L * i / k); return [q.x, q.y + techo]; }); return rev ? r.reverse() : r; };
        const pts = m ? [...leer(0), ...leer(1), ...leer(3, true), ...leer(2, true)] : [...leer(0), ...leer(1), ...leer(2), ...leer(3)], t = g.querySelector('.toma');
        const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
        return { pts, d, L: d.at(-1), toma: [+t.getAttribute('cx'), +t.getAttribute('cy') + techo] };
      });
    }
    return !!geo;
  };
  const enCable = (g, s) => { let a = 0, b = g.d.length - 1; while (a < b) { const m = (a + b) >> 1; if (g.d[m] < s) a = m + 1; else b = m; } return g.pts[a]; };

  /* Pulsos: cada cable lleva uno, con salidas alternadas y un respiro entre vueltas */
  const CICLO = 6.4, pulsos = () => geo.map((g, i) => { const u = ((tiempo + [0, 3.1, 1.5, 4.6][i]) % CICLO) / CICLO, v = Math.min(1, u / .62), s = g.L * (v < .5 ? 2 * v * v : 1 - 2 * (1 - v) ** 2); return { g, i, s, u, viaja: u < .62, golpe: u >= .62 ? (u - .62) / .16 : 2, p: enCable(g, s) }; });

  /* Una sola lista de luces: el resplandor de la pared y los puntos de la rejilla salen de aquí,
     así comparten posición, radio, color y fuerza */
  const RADIO = 170, rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const caida = (d) => (1 - d) ** 2;
  const reunirLuces = (c, ps) => {
    const tonos = c.map(rgb), ls = [];
    ps.forEach(({ g, i, viaja, golpe, p, u }) => {
      if (viaja) ls.push({ x: p[0], y: p[1], c: tonos[i], f: Math.min(1, u / .05) });
      else if (golpe <= 1) ls.push({ x: g.toma[0], y: g.toma[1], c: tonos[i], f: 1 - golpe });
    });
    if (raton.f > .01) {
      const b = atras.getBoundingClientRect(); raton.x = raton.cx - b.left; raton.y = raton.cy - b.top;
      // El cursor toma el color de los cables que tiene más cerca
      const peso = geo.map((g) => { let m = Infinity; for (const q of g.pts) m = Math.min(m, (q[0] - raton.x) ** 2 + (q[1] - raton.y) ** 2); return 1 / (m + 200); }), total = peso.reduce((a, v) => a + v, 0);
      ls.push({ x: raton.x, y: raton.y, f: raton.f, c: [0, 1, 2].map((k) => tonos.reduce((a, t, i) => a + t[k] * peso[i], 0) / total) });
    }
    return ls;
  };
  const resplandor = (ls, claro) => ls.forEach((l) => {
    const a = (claro ? .26 : .38) * ajustes.luz * l.f; if (a <= 0) return;
    const g = A.createRadialGradient(l.x, l.y, 0, l.x, l.y, RADIO), t = l.c.map(Math.round).join();
    [0, .15, .3, .5, .75, 1].forEach((d) => g.addColorStop(d, `rgba(${t},${Math.min(1, a * caida(d))})`));
    A.fillStyle = g; A.fillRect(l.x - RADIO, l.y - RADIO, RADIO * 2, RADIO * 2);
  });

  const LAYERS = {
    luz(c, claro) {
      const f = (claro ? .20 : .30) * ajustes.luz, im = hero.querySelector('.persona').getBoundingClientRect(), R = hero.getBoundingClientRect(), t = H - hero.clientHeight;
      const cx = im.left - R.left + im.width / 2, cy = im.top - R.top + t + im.height * .45, r = Math.max(W * .3, 260);
      const manchas = [[cx - r * .75, cy + r * .2, 0], [cx + r * .55, cy - r * .55, 1], [W * .92, H * .72, 3], [cx + r * .3, H * 1.02, 2]];
      manchas.forEach(([x, y, i], n) => { const q = tiempo * .22 + n * 1.7, X = x + Math.cos(q) * r * .16, Y = y + Math.sin(q * 1.3) * r * .13, k = r * (1 + Math.sin(q * .9) * .12), g = A.createRadialGradient(X, Y, 0, X, Y, k); [[0, 1], [.35, .55], [.7, .14], [1, 0]].forEach(([o, a]) => g.addColorStop(o, alfa(c[i], f * a))); A.fillStyle = g; A.fillRect(0, 0, W, H); });
      if (grano.p === undefined) grano();
      A.globalAlpha = claro ? .07 : .10; A.fillStyle = grano.p; A.fillRect(0, 0, W, H); A.globalAlpha = 1;
    },
    haz(c, claro) {
      const alto = H - 20;
      HILOS.forEach((h) => {
        const par = h.z * 26, dx = -raton.px * par, dy = -raton.py * par * .6, o = Math.sin(tiempo * h.v + h.f) * 16 * h.z + Math.sin(tiempo * h.v * .47 + h.f * 2) * 10;
        const y0 = h.a * alto + dy + o * .3, y1 = h.b * alto + dy - o * .4, x0 = -40, x1 = W + 40, m = W * h.m + dx;
        const tono = h.color >= 0 ? alfa(c[h.color], claro ? .16 : .22) : (claro ? `rgba(20,20,40,${.05 + h.z * .05})` : `rgba(190,190,225,${.07 + h.z * .06})`);
        A.beginPath(); A.moveTo(x0, y0); A.bezierCurveTo(m, y0 + o, m - W * .12, y1 + o, x1, y1);
        A.lineCap = 'round'; A.strokeStyle = tono; A.lineWidth = h.g; A.stroke();
        // Los más cercanos quedan fuera de foco
        if (h.z > .75) { A.globalAlpha = .4; A.lineWidth = h.g * 2; A.stroke(); A.lineWidth = h.g * 3.2; A.globalAlpha = .22; A.stroke(); A.globalAlpha = 1; }
      });
    },
    rejilla(c, claro, ps, ls) {
      const paso = ajustes.paso, empuje = Math.min(9, paso * .32), base = claro ? 0 : 255, vivos = [];
      A.fillStyle = `rgba(${base},${base},${base},.17)`;
      A.beginPath();
      for (let y = paso / 2; y < H; y += paso) for (let x = paso / 2; x < W; x += paso) {
        let f = 0, dx = 0, dy = 0, R = 0, G = 0, Z = 0;
        for (const l of ls) {
          const ex = x - l.x, ey = y - l.y, d2 = ex * ex + ey * ey; if (d2 >= RADIO * RADIO) continue;
          const d = Math.sqrt(d2), k = caida(d / RADIO) * l.f; f += k; R += l.c[0] * k; G += l.c[1] * k; Z += l.c[2] * k;
          if (d > .01) { dx += ex / d * k; dy += ey / d * k; }
        }
        if (f > .004) vivos.push([x + dx * empuje, y + dy * empuje, Math.min(1, f), R / f, G / f, Z / f]); else { A.moveTo(x + 1.1, y); A.arc(x, y, 1.1, 0, TAU); }
      }
      A.fill();
      vivos.forEach(([x, y, f, R, G, Z]) => {
        // El color entra poco a poco desde el gris de la rejilla: el borde de la luz no se nota
        const t = Math.min(1, f * 6), m = (v) => Math.round(mezcla(base, v, t));
        A.fillStyle = `rgba(${m(R)},${m(G)},${m(Z)},${.17 + .83 * f ** .6})`; A.beginPath(); A.arc(x, y, 1.1 + f * 2.2, 0, TAU); A.fill();
      });
    },
    planos(c, claro) {
      const e = Math.max(.7, Math.min(1.25, W / 1200));
      PLANOS.forEach((p, n) => {
        const ciclo = 16, u = ((tiempo + 5 + n * 3.4) % ciclo) / ciclo, dibujo = Math.min(1, u / .34), v = u > .8 ? 1 - (u - .8) / .2 : 1, k = p.e * e, z = .5 + (n % 3) * .3;
        const ancho = Math.max(...p.t.flat().map((q) => q[0])) * k, alto = Math.max(...p.t.flat().map((q) => q[1])) * k, x = p.x * W - ancho / 2 - raton.px * 22 * z, y = p.y * H - alto / 2 - raton.py * 14 * z + Math.sin(tiempo * .3 + n) * 5;
        A.lineWidth = 1.4; A.lineJoin = 'round'; A.strokeStyle = claro ? `rgba(20,20,50,${.20 * v})` : `rgba(205,205,240,${.27 * v})`;
        let punta = null; const total = p.t.length;
        p.t.forEach((l, i) => {
          const q = Math.max(0, Math.min(1, dibujo * (total + 2) / 3 - i / 3)); if (!q) return;
          const largo = l.slice(1).map((b, j) => Math.hypot(b[0] - l[j][0], b[1] - l[j][1])), L = largo.reduce((s, b) => s + b, 0); let falta = L * q;
          A.beginPath(); A.moveTo(x + l[0][0] * k, y + l[0][1] * k);
          for (let j = 0; j < largo.length && falta > 0; j++) { const f = Math.min(1, falta / largo[j]), X = x + mezcla(l[j][0], l[j + 1][0], f) * k, Y = y + mezcla(l[j][1], l[j + 1][1], f) * k; A.lineTo(X, Y); falta -= largo[j]; if (q < 1) punta = [X, Y]; }
          A.stroke();
        });
        if (punta) { A.fillStyle = c[n % 4]; A.beginPath(); A.arc(punta[0], punta[1], 3, 0, TAU); A.fill(); }
      });
    },
    corriente(c, claro, ps) {
      ps.forEach(({ g, i, s, viaja, golpe, p }) => {
        if (viaja) {
          const cola = 130, N = 26; B.lineCap = 'butt';
          for (let n = 0; n < N; n++) { const a = s - cola * (1 - n / N), b = s - cola * (1 - (n + 1) / N); if (b < 0) continue; const f = (n + 1) / N; B.beginPath(); let u = Math.max(0, a), q = enCable(g, u); B.moveTo(q[0], q[1]); while (u < b) { u = Math.min(b, u + 4); q = enCable(g, u); B.lineTo(q[0], q[1]); } B.strokeStyle = `rgba(255,255,255,${f * f * .95})`; B.lineWidth = 1 + f * 2; B.stroke(); }
        } else if (golpe <= 1) { const [x, y] = g.toma; B.strokeStyle = alfa(c[i], 1 - golpe); B.lineWidth = 3 * (1 - golpe) + .5; B.beginPath(); B.arc(x, y, 9 + golpe * 26, 0, TAU); B.stroke(); }
      });
    },
  };
  const grano = () => { const t = doc.createElement('canvas'); t.width = t.height = 160; const x = t.getContext('2d'), d = x.createImageData(160, 160); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 90; } x.putImageData(d, 0, 0); grano.p = A.createPattern(t, 'repeat'); };
  const HILOS = (() => { const z = azar(77); return Array.from({ length: 34 }, (_, i) => { const p = i / 33, prof = p ** 1.5; return { z: prof, a: .74 + (z() - .5) * .34, b: .52 + (z() - .5) * 1.1, m: .52 + z() * .16, g: 1 + prof * 5, v: .16 + z() * .22, f: z() * TAU, color: i % 8 === 2 ? (i >> 3) % 4 : -1 }; }); })();

  const pintar = () => {
    if (!preparar()) return;
    A.clearRect(0, 0, W, H); B.clearRect(0, 0, W, H);
    if (quieto) raton.f = raton.dentro ? 1 : 0;
    const { c, claro } = colores(), ps = pulsos(), ls = reunirLuces(c, ps);
    ['luz', 'haz', 'planos'].forEach((k) => capas[k] && LAYERS[k](c, claro));
    if (capas.corriente || capas.rejilla) resplandor(ls, claro);
    ['rejilla', 'corriente'].forEach((k) => capas[k] && LAYERS[k](c, claro, ps, ls));
    const im = hero.querySelector('.persona'), v = Object.values(capas).some(Boolean) ? ajustes.foto : 0, h = .6 + .4 * v, f = v ? `drop-shadow(-1px 0 ${3 * h}px ${alfa(c[0], (claro ? .3 : .55) * v)}) drop-shadow(2px -1px ${9 * h}px ${alfa(c[1], (claro ? .18 : .28) * v)})` : '';
    if (im.dataset.f !== f) { im.dataset.f = f; im.style.filter = f; }
  };
  const cuadro = (t) => {
    if (!vivo) return; const dt = Math.min(.05, (t - previo) / 1000); previo = t;
    // Si la portada se volvió a dibujar (idioma, tema, tamaño), hay que entrar a preparar() para reponer los lienzos
    const visible = !hero?.isConnected || hero.getBoundingClientRect().bottom > 0;
    if (!pausa && visible) { tiempo += dt; raton.f = mezcla(raton.f, raton.dentro ? 1 : 0, .12); raton.px = mezcla(raton.px, raton.tx || 0, .06); raton.py = mezcla(raton.py, raton.ty || 0, .06); const i = performance.now(); pintar(); coste = mezcla(coste, performance.now() - i, .05); }
    if (!quieto) win.requestAnimationFrame(cuadro);
  };
  win.addEventListener('pointermove', (ev) => {
    if (!atras) return; const b = atras.getBoundingClientRect();
    raton.cx = ev.clientX; raton.cy = ev.clientY; raton.dentro = ev.clientY < b.bottom;
    raton.tx = (ev.clientX - b.left) / W * 2 - 1; raton.ty = (ev.clientY - b.top) / H * 2 - 1;
  });
  const salir = () => { raton.dentro = false; raton.tx = raton.ty = 0; };
  doc.documentElement.addEventListener('pointerleave', salir);
  // En pantallas táctiles la luz se apaga al levantar el dedo
  ['pointerup', 'pointercancel'].forEach((t) => win.addEventListener(t, (ev) => ev.pointerType !== 'mouse' && salir()));
  if (quieto) { tiempo = 9; setInterval(pintar, 400); } else win.requestAnimationFrame(cuadro);
  return { capas, ajustes, pintar, pausar: (v) => { pausa = v; }, coste: () => coste, quieto };
}
