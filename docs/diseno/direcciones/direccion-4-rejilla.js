/* Rejilla viva: puntos detrás de la portada que se encienden con la corriente de los cables y con el cursor.
   Valores elegidos por Milo en labs/fondos: puntos a 24 px y luz del fondo al 30 %.
   Uso: rejilla.montar(hero) al pintar la portada y rejilla.medir(cables) cada vez que se trazan los cables.
   rejilla.pausar(true | false) detiene la corriente; los puntos quedan apagados y solo responden al cursor.
   cables: [{ tramos: [{ p: <path>, rev: bool }], fin: [x, y] }], en coordenadas de la portada */
const crearRejilla = ({ paso, luz, colores = ['--c1', '--c2', '--c3', '--c4'] }) => {
  const TAU = Math.PI * 2, RADIO = 170, CICLO = 6.4, SALIDAS = [0, 3.1, 1.5, 4.6], VIAJE = .62;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'), empuje = Math.min(9, paso * .32);
  const raton = { cx: 0, cy: 0, f: 0, dentro: false };
  let hero, lienzo, A, W = 0, H = 0, techo = 0, geo = [], tonos = [], claro = false, tiempo = 0, previo = 0, pedido = 0, visible = false, pausada = false;

  const rgb = (hex) => { const n = parseInt(hex.trim().slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mezcla = (a, b, t) => a + (b - a) * t;
  const caida = (d) => (1 - d) ** 2;

  const leer = ({ p, rev }) => {
    const L = p.getTotalLength(), k = Math.max(2, Math.ceil(L / 5));
    const r = Array.from({ length: k + 1 }, (_, i) => { const q = p.getPointAtLength(L * i / k); return [q.x, q.y + techo]; });
    return rev ? r.reverse() : r;
  };
  const enCable = (g, s) => { let a = 0, b = g.d.length - 1; while (a < b) { const m = (a + b) >> 1; if (g.d[m] < s) a = m + 1; else b = m; } return g.pts[a]; };

  /* El resplandor y los puntos salen de esta misma lista: así comparten posición, radio, color y fuerza */
  const reunirLuces = () => {
    const ls = [];
    if (quieto.matches) return ls;
    if (!pausada) geo.forEach((g, i) => {
      const u = ((tiempo + SALIDAS[i]) % CICLO) / CICLO;
      if (u < VIAJE) { const v = u / VIAJE, p = enCable(g, g.L * (v < .5 ? 2 * v * v : 1 - 2 * (1 - v) ** 2)); ls.push({ x: p[0], y: p[1], c: tonos[i], f: Math.min(1, u / .05) }); }
      else if (u < VIAJE + .16) ls.push({ x: g.fin[0], y: g.fin[1], c: tonos[i], f: 1 - (u - VIAJE) / .16 });
    });
    if (raton.f > .01 && geo.length) {
      const b = lienzo.getBoundingClientRect(), x = raton.cx - b.left, y = raton.cy - b.top;
      // El cursor toma el color de los cables que tiene más cerca
      const peso = geo.map((g) => { let m = Infinity; for (const q of g.pts) m = Math.min(m, (q[0] - x) ** 2 + (q[1] - y) ** 2); return 1 / (m + 200); }), total = peso.reduce((a, v) => a + v, 0);
      ls.push({ x, y, f: raton.f, c: [0, 1, 2].map((k) => tonos.reduce((a, t, i) => a + t[k] * peso[i], 0) / total) });
    }
    return ls;
  };

  const pintar = () => {
    if (!lienzo?.isConnected || !W) return;
    const ls = reunirLuces(), base = claro ? 0 : 255, vivos = [];
    A.clearRect(0, 0, W, H);
    ls.forEach((l) => {
      const a = (claro ? .26 : .38) * luz * l.f, g = A.createRadialGradient(l.x, l.y, 0, l.x, l.y, RADIO), t = l.c.map(Math.round).join();
      [0, .15, .3, .5, .75, 1].forEach((d) => g.addColorStop(d, `rgba(${t},${a * caida(d)})`));
      A.fillStyle = g; A.fillRect(l.x - RADIO, l.y - RADIO, RADIO * 2, RADIO * 2);
    });
    A.fillStyle = `rgba(${base},${base},${base},.17)`; A.beginPath();
    for (let y = paso / 2; y < H; y += paso) for (let x = paso / 2; x < W; x += paso) {
      let f = 0, dx = 0, dy = 0, r = 0, g = 0, b = 0;
      for (const l of ls) {
        const ex = x - l.x, ey = y - l.y, d2 = ex * ex + ey * ey; if (d2 >= RADIO * RADIO) continue;
        const d = Math.sqrt(d2), k = caida(d / RADIO) * l.f; f += k; r += l.c[0] * k; g += l.c[1] * k; b += l.c[2] * k;
        if (d > .01) { dx += ex / d * k; dy += ey / d * k; }
      }
      if (f > .004) vivos.push([x + dx * empuje, y + dy * empuje, Math.min(1, f), r / f, g / f, b / f]); else { A.moveTo(x + 1.1, y); A.arc(x, y, 1.1, 0, TAU); }
    }
    A.fill();
    vivos.forEach(([x, y, f, r, g, b]) => {
      // El color entra poco a poco desde el gris de la rejilla: el borde de la luz no se nota
      const t = Math.min(1, f * 6), m = (v) => Math.round(mezcla(base, v, t));
      A.fillStyle = `rgba(${m(r)},${m(g)},${m(b)},${.17 + .83 * f ** .6})`; A.beginPath(); A.arc(x, y, 1.1 + f * 2.2, 0, TAU); A.fill();
    });
  };

  // Solo hay animación mientras la portada está a la vista
  const cuadro = (t) => {
    pedido = 0; if (!visible || quieto.matches || !lienzo?.isConnected) return;
    if (!pausada) tiempo += Math.min(.05, (t - previo) / 1000); previo = t; raton.f = mezcla(raton.f, raton.dentro ? 1 : 0, .12);
    pintar();
    // En pausa solo se sigue pintando mientras la luz del cursor está encendida
    if (!pausada || raton.dentro || raton.f > .01) pedido = requestAnimationFrame(cuadro);
  };
  const arrancar = () => { if (!pedido && visible && !quieto.matches) { previo = performance.now(); pedido = requestAnimationFrame(cuadro); } };
  const ojo = new IntersectionObserver((es) => { visible = es.at(-1).isIntersecting; arrancar(); });
  quieto.addEventListener('change', () => { pintar(); arrancar(); });

  const salir = () => { raton.dentro = false; };
  addEventListener('pointermove', (ev) => { if (!lienzo?.isConnected) return; const b = lienzo.getBoundingClientRect(); raton.cx = ev.clientX; raton.cy = ev.clientY; raton.dentro = ev.clientY > b.top && ev.clientY < b.bottom; if (raton.dentro) arrancar(); });
  document.documentElement.addEventListener('pointerleave', salir);
  // En pantallas táctiles la luz se apaga al levantar el dedo
  ['pointerup', 'pointercancel'].forEach((t) => addEventListener(t, (ev) => ev.pointerType !== 'mouse' && salir()));

  return {
    pausar(v) { pausada = v; pintar(); arrancar(); },
    montar(h) {
      if (h === hero && lienzo.isConnected) return;
      ojo.disconnect(); hero = h; lienzo = document.createElement('canvas'); lienzo.className = 'puntos'; lienzo.setAttribute('aria-hidden', 'true');
      hero.prepend(lienzo); A = lienzo.getContext('2d'); ojo.observe(lienzo);
    },
    medir(cables) {
      if (!lienzo?.isConnected) return;
      // Los puntos suben hasta cubrir también la barra de navegación
      const d = Math.min(1.5, devicePixelRatio || 1); techo = hero.offsetTop; W = hero.clientWidth; H = hero.clientHeight + techo;
      lienzo.width = Math.round(W * d); lienzo.height = Math.round(H * d); lienzo.style.cssText = `width:${W}px;height:${H}px;top:${-techo}px`; A.setTransform(d, 0, 0, d, 0, 0);
      const p = hero.closest('.product'), css = getComputedStyle(p); claro = p.dataset.tema === 'claro'; tonos = colores.map((k) => rgb(css.getPropertyValue(k)));
      geo = cables.map(({ tramos, fin }) => { const pts = tramos.flatMap(leer), l = [0]; for (let i = 1; i < pts.length; i++) l.push(l[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, d: l, L: l.at(-1), fin: [fin[0], fin[1] + techo] }; });
      pintar(); arrancar();
    },
  };
};
