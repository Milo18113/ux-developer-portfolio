/* Cuerdas de la raíz: solo el tramo de cables entre el borde izquierdo y la foto.
   Con el cursor se estiran y al soltarlas vibran; con el dedo, un toque las hace sonar.
   Uso: cuerdas.poner(hero, [{ y, borde, x1, alcance, pinta(x, desvio) }]) cada vez que se trazan los cables.
   borde: dónde empieza la foto (hasta ahí se puede tocar) · x1: dónde queda fija, ya detrás de la foto */
const crearCuerdas = () => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'), PASO = 1000 / 60;
  let hero, lista = [], pedido = 0, previo = 0, resto = 0, antes = null;

  // La física avanza a 60 pasos por segundo aunque la pantalla vaya a 120 Hz
  const cuadro = (t) => {
    resto = Math.min(100, resto + t - previo); previo = t; pedido = 0;
    for (; resto >= PASO; resto -= PASO) lista.forEach((c) => { if (c.sujeta || !c.viva) return; c.v = (c.v - c.d * .3) * .95; c.d += c.v; if (Math.abs(c.v) + Math.abs(c.d) < .1) { c.v = c.d = 0; c.viva = false; c.pinta(c.x, 0); } });
    lista.forEach((c) => c.viva && c.pinta(c.x, c.d));
    if (lista.some((c) => c.viva && !c.sujeta)) pedido = requestAnimationFrame(cuadro);
  };
  const mover = (c) => { c.viva = true; if (!pedido) { previo = performance.now(); resto = 0; pedido = requestAnimationFrame(cuadro); } };
  // Lejos de los extremos: una cuerda no se dobla justo donde está amarrada
  const apoyo = (c, x) => Math.max(c.x1 * .15, Math.min(c.x1 * .85, x));
  const pulsar = (c, x, v) => { c.x = apoyo(c, x); c.v += v; mover(c); };
  const soltar = (c) => { if (c.sujeta) { c.sujeta = false; c.v = 0; mover(c); } };
  const lugar = (ev) => { const b = hero.getBoundingClientRect(); return { x: ev.clientX - b.left, y: ev.clientY - b.top }; };

  addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch' || quieto.matches || !hero?.isConnected) return;
    const { x, y } = lugar(ev);
    lista.forEach((c) => {
      const d = y - c.y, dentro = x > 0 && x < c.borde;
      if (dentro && Math.abs(d) < c.alcance) { c.sujeta = true; c.x = apoyo(c, x); c.d = d * .85; c.v = 0; mover(c); return; }
      // Un paso rápido puede saltarse la cuerda entre dos lecturas del cursor: también cuenta como rasgueo
      const cruza = dentro && !c.sujeta && antes && (antes.y - c.y) * d < 0;
      soltar(c); if (cruza) pulsar(c, x, Math.max(-8, Math.min(8, (y - antes.y) * .12)));
    });
    antes = { x, y };
  });
  addEventListener('pointerdown', (ev) => {
    if (ev.pointerType === 'mouse' || quieto.matches || !hero?.isConnected || ev.target.closest('a, button')) return;
    const { x, y } = lugar(ev), c = lista.filter((q) => x > 0 && x < q.borde).sort((a, b) => Math.abs(y - a.y) - Math.abs(y - b.y))[0];
    if (c && Math.abs(y - c.y) < 22) pulsar(c, x, 5);
  });
  document.documentElement.addEventListener('pointerleave', () => { lista.forEach(soltar); antes = null; });

  return { poner(h, cs) { hero = h; antes = null; lista = cs.map((c) => ({ ...c, x: c.x1 / 2, d: 0, v: 0, sujeta: false, viva: false })); } };
};
