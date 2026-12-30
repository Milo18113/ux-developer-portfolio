const f = (n) => `'Lab ${n}'`;
const LETRAS = {
  c4: [
    { n: 'Big Shoulders', l: 'Instrument Sans', peso: 900, esp: '-.01em' },
    { n: 'Dela Gothic One', l: 'Familjen Grotesk', peso: 400, esp: '-.03em' },
    { n: 'Bodoni Moda', l: 'Albert Sans', peso: 800, esp: '-.03em' },
  ],
  c5: [
    { n: 'Unbounded', l: 'Hanken Grotesk', peso: 500, esp: '-.05em' },
    { n: 'Syne', l: 'Familjen Grotesk', peso: 800, esp: '-.03em' },
    { n: 'Michroma', l: 'Geist', peso: 400, esp: '-.06em' },
  ],
  c6: [
    { n: 'Fraunces', l: 'Albert Sans', peso: 640, esp: '-.045em', ejes: "'SOFT' 100, 'WONK' 1, 'opsz' 144" },
    { n: 'Young Serif', l: 'Space Grotesk', peso: 400, esp: '-.045em' },
    { n: 'Gloock', l: 'Instrument Sans', peso: 400, esp: '-.03em' },
  ],
};
const estado = { c4: { l: 0, p: 'frambuesa', f: 'negro' }, c5: { l: 0, p: 'agua', f: 'negro' }, c6: { l: 0, p: 'bases', f: 'blanco' } };
const NOMBRES = { c4: 'Milo', c5: 'Cables', c6: 'Toca algo' };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

function mandos(id) {
  const e = estado[id], b = (k, v, dentro) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(e[k]) === String(v)}">${dentro}</button>`;
  $(`#${id} .mandos`).innerHTML = `
    <fieldset><legend>Letra</legend><div>${LETRAS[id].map((x, i) => b('l', i, `<span class="muestra" style="font-family:${f(x.n)};font-weight:${x.peso}">${x.n}</span><span style="font-family:${f(x.l)}">${x.l}</span>`)).join('')}</div></fieldset>
    <fieldset><legend>Color</legend><div>${Object.entries(PALETAS).map(([k, p]) => b('p', k, `<span class="puntos">${p[e.f].map((c) => `<i style="background:${c}"></i>`).join('')}</span>${p.n}`)).join('')}</div></fieldset>
    <fieldset><legend>Fondo</legend><div>${b('f', 'negro', 'Negro')}${b('f', 'blanco', 'Blanco')}</div></fieldset>`;
}

// Las letras de Milo ocupan todo el ancho, sea cual sea la tipografía
const ctx = document.createElement('canvas').getContext('2d');
async function ajustarMilo() {
  const x = LETRAS.c4[estado.c4.l], fuente = `${x.peso} 100px ${f(x.n)}`;
  await document.fonts.load(fuente, 'MILO');
  ctx.font = fuente;
  const an = [...'MILO'].map((c) => ctx.measureText(c).width / 100), alto = ctx.measureText('M').actualBoundingBoxAscent / 100;
  const s = $('#c4');
  s.style.setProperty('--fs', Math.min(1170 / an.reduce((a, b) => a + b), 480 / alto));
  // Con letras anchas sobra alto: ahí entra la presentación en grande
  s.toggleAttribute('data-ancha', s.style.getPropertyValue('--fs') * alto < 400);
  // El trazo se alinea con su leyenda, sin el margen propio de cada letra
  $$('.letra b', s).forEach((b) => { b.style.marginLeft = `${ctx.measureText(b.dataset.l).actualBoundingBoxLeft / 100}em`; });
  s.style.setProperty('--ft', Math.min(230, 1180 / (ctx.measureText('Interacción').width / 100)));
  s.style.setProperty('--fm', Math.min(172 / Math.max(...an), 200 / alto));
}

function aplicar(id) {
  const e = estado[id], x = LETRAS[id][e.l], s = $(`#${id}`);
  s.dataset.fondo = e.f;
  Object.entries({ '--display': f(x.n), '--lectura': f(x.l), '--peso': x.peso, '--esp': x.esp, '--ejes': x.ejes || 'normal' }).forEach(([k, v]) => s.style.setProperty(k, v));
  PALETAS[e.p][e.f].forEach((c, i) => s.style.setProperty(`--c${i + 1}`, c));
  mandos(id);
  if (id === 'c4') ajustarMilo();
  $('#resumen').textContent = resumen();
}
const resumen = () => Object.entries(estado).map(([id, e]) => `${id[1]}. ${NOMBRES[id]}: ${LETRAS[id][e.l].n} con ${LETRAS[id][e.l].l}, ${PALETAS[e.p].n}, fondo ${e.f}`).join('\n');

Object.keys(estado).forEach((id) => {
  aplicar(id);
  $(`#${id} .mandos`).addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    estado[id][b.dataset.k] = b.dataset.k === 'l' ? +b.dataset.v : b.dataset.v;
    aplicar(id);
    $(`#${id} .mandos [data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`).focus();
  });
});
// Los enlaces de los bocetos no llevan a ningún lado
document.addEventListener('click', (ev) => { if (ev.target.closest('.lienzo a')) ev.preventDefault(); });
$('#copiar').addEventListener('click', async (ev) => {
  try { await navigator.clipboard.writeText(resumen()); ev.target.textContent = 'Copiado'; } catch { ev.target.textContent = 'Selecciona el texto y cópialo'; }
  setTimeout(() => { ev.target.textContent = 'Copiar mi elección'; }, 2000);
});

/* Cables: cada curva es un resorte que vibra al pasar el cursor */
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const FORMAS = [
  (d) => `M-40 408H440C590 408 575 ${117 + d} 800 117`,
  (d) => `M-40 466H440C620 466 610 ${309 + d} 740 309`,
  (d) => `M-40 524H440C570 524 570 ${501 + d} 700 501`,
  (d) => `M-40 582H440C600 582 590 ${693 + d} 760 693`,
];
const cables = $$('#c5 .red.vivo .cable').map((n, i) => ({ n, i, d: 0, v: 0, tramo: $('path', n) }));
let corre = false;
const paso = () => {
  let vivo = false;
  cables.forEach((c) => { c.v = (c.v - c.d * .16) * .93; c.d += c.v; if (Math.abs(c.v) + Math.abs(c.d) > .15) vivo = true; else c.d = c.v = 0; c.tramo.setAttribute('d', FORMAS[c.i](c.d)); });
  corre = vivo; if (vivo) requestAnimationFrame(paso);
};
cables.forEach((c) => { c.tramo.setAttribute('d', FORMAS[c.i](0)); c.n.addEventListener('pointerenter', (ev) => { if (quieto.matches) return; c.v += (ev.movementY < 0 ? -1 : 1) * 16; if (!corre) { corre = true; requestAnimationFrame(paso); } }); });

/* Piezas */
$$('.velo').forEach((v) => {
  const i = $('input', v), arco = $('.arco', v), num = $('.num', v);
  const pinta = () => { arco.style.strokeDashoffset = 100 - (i.value / 120) * 100; num.textContent = i.value; i.setAttribute('aria-valuetext', `${i.value} km/h`); };
  i.addEventListener('input', pinta); pinta();
  // El arco también se arrastra
  const svg = $('svg', v), gira = (ev) => { const r = svg.getBoundingClientRect(), k = r.width / 400, a = Math.atan2(r.top + 200 * k - ev.clientY, ev.clientX - r.left - 200 * k); i.value = Math.round((1 - (a < 0 ? (a < -Math.PI / 2 ? Math.PI : 0) : a) / Math.PI) * 120); pinta(); };
  svg.addEventListener('pointerdown', (ev) => { svg.setPointerCapture(ev.pointerId); gira(ev); });
  svg.addEventListener('pointermove', (ev) => { if (svg.hasPointerCapture(ev.pointerId)) gira(ev); });
});
$$('[data-ver]').forEach((b) => b.addEventListener('click', () => { const p = b.closest('.pieza'); $('.hojita', p).dataset.hoja = b.dataset.ver; $('.hojita strong', p).textContent = b.dataset.ver === 'receta' ? 'Receta' : 'Historia clínica'; $$('[data-ver]', p).forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
// La hoja misma también cambia de forma
$$('.hojita').forEach((h) => h.addEventListener('click', () => $(`[data-ver=${h.dataset.hoja === 'receta' ? 'historia' : 'receta'}]`, h.closest('.pieza')).click()));
const PASOS = [['M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2', 'Pendiente'], ['M5 3l8 5-8 5z', 'En ejecución'], ['M2.5 8.5l3.5 3.5 7.5-8', 'Completada']];
$$('[data-tarea]').forEach((b) => { let k = 1; const pinta = () => { b.innerHTML = `<svg viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true"><path d="${PASOS[k][0]}" fill="${k === 1 ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"/></svg>${PASOS[k][1]}`; }; b.addEventListener('click', () => { k = (k + 1) % 3; pinta(); }); pinta(); });
$$('.capturar').forEach((b) => {
  let activa = true;
  const s = $('.sesion', b.closest('.pieza')), pinta = () => { b.textContent = activa ? 'Cerrar acceso' : 'Dar acceso'; s.textContent = activa ? 'Sesión activa' : 'Sesión cerrada'; s.dataset.activa = activa; };
  b.addEventListener('click', () => { activa = !activa; pinta(); }); pinta();
});
