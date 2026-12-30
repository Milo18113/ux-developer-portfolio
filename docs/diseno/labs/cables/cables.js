/* Cinco usos del cable con los mismos datos. Fuente de los datos: ../../direcciones/comun.js */
const NOMBRES = ['Diseño', 'Interacción', 'Código', 'Comunicación'];
// proyecto: [prueba de diseño, de interacción, de código, de comunicación]; null = no hay evidencia
const PRUEBAS = {
  'MediBase': ['La forma dice qué es', 'Pensada para teclado', 'Vue, TypeScript y Electron', 'Entrevista y prueba con la doctora'],
  'Interact2Hack': ['Lo vencido se ve primero', null, 'React, TypeScript y Supabase', 'El cliente aprobó el recorrido'],
  'Profesor GO': ['Un mapa que se parece al campus', 'La animación del encuentro', 'Flutter y Supabase', null],
  'Otter Jam': ['La velocidad es un velocímetro', 'Las barras tiemblan cuando te dan', 'Interfaz en Godot', null],
  'Carlitos Co': ['El stock se ve al facturar', null, 'El acceso se corta al instante', null],
  "Paula's Desserts": [null, null, 'Conexión con el catálogo', 'Dos caminos claros para pedir'],
  'TerraQuake': [null, null, 'Capa de datos con BLoC y SQLite', null],
};
const LETRAS = [
  { n: 'Unbounded', l: 'Hanken Grotesk', peso: 500, esp: '-.05em', e: 'Unbounded' },
  { n: 'Unbounded', l: 'Hanken Grotesk', peso: 250, esp: '-.05em', e: 'Unbounded fina' },
  { n: 'Syne', l: 'Familjen Grotesk', peso: 800, esp: '-.03em', e: 'Syne' },
  { n: 'Michroma', l: 'Geist', peso: 400, esp: '-.06em', e: 'Michroma' },
  { n: 'Instrument Serif', l: 'Instrument Sans', peso: 400, esp: '-.03em', e: 'Instrument Serif' },
];
const GROSOR = { fino: 'Fino', medio: 'Medio', grueso: 'Grueso' };
const estado = { l: 0, p: 'agua', f: 'negro', g: { c5: 'fino', c7: 'medio', c8: 'fino', c9: 'fino', c10: 'fino' } };
const TITULOS = { c5: 'Cables', c7: 'La e', c8: 'Cuerdas', c9: 'Conexiones', c10: 'Un hilo' };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const NS = 'http://www.w3.org/2000/svg';
const c = (i) => `--c:var(--c${i + 1})`;
const pon = (n, a) => Object.entries(a).forEach(([k, v]) => n.style.setProperty(k, v));
const g = (id, valores) => valores[estado.g[id]];
const u = (o) => Object.entries(o).map(([k, v]) => `${k}:calc(${v}*var(--u))`).join(';');
const punto = (x, y, i, r = 9, gp = 6) => `<circle class="punto" data-i="${i}" cx="${x}" cy="${y}" r="${r}" style="${c(i)};--gp:${gp}"/>`;

/* Resorte compartido: d vuelve a 0 oscilando y avisa en cada cuadro */
const vivos = new Set(); let corre = false;
const cuadro = () => { vivos.forEach((r) => { if (!r.sujeto) { r.v = (r.v - r.d * r.k) * r.roce; r.d += r.v; if (Math.abs(r.v) + Math.abs(r.d) < .12) { r.v = r.d = 0; vivos.delete(r); } } r.pinta(r.d); }); corre = vivos.size > 0; if (corre) requestAnimationFrame(cuadro); };
const mover = (r) => { if (quieto.matches) return; vivos.add(r); if (!corre) { corre = true; requestAnimationFrame(cuadro); } };
const resorte = (pinta, k = .16, roce = .93) => ({ d: 0, v: 0, k, roce, pinta });

/* ---------- 5 · Cables ---------- */
function c5() {
  const w = g('c5', { fino: 6, medio: 20, grueso: 54 }), s = $('#c5'), ys = [408, 466, 524, 582], F = [
    (d) => `M-40 408H440C590 408 575 ${117 + d} 800 117`, (d) => `M-40 466H440C620 466 610 ${309 + d} 740 309`,
    (d) => `M-40 524H440C570 524 570 ${501 + d} 700 501`, (d) => `M-40 582H440C600 582 590 ${693 + d} 760 693`];
  const sobre = w < 50, fin = [[800, 117], [740, 309], [700, 501], [760, 693]];
  $('.d1 .cab', s).innerHTML = F.map((f, i) => `<g data-i="${i}"><path class="l" style="${c(i)};--g:${w}" d="${f(0)}"/><path class="golpe" d="${f(0)}"/></g>`).join('');
  $('.d1 .pts', s).innerHTML = fin.map(([x, y], i) => punto(x, y, i, w > 50 ? 15 : 9, w > 50 ? 12 : 6)).join('');
  $$('.d1 .rama', s).forEach((n, i) => pon(n, { top: `calc(${ys[i] - (sobre ? w / 2 + 32 : 13)}*var(--u))` }));
  $$('.d1 .cab g', s).forEach((n, i) => { const r = resorte((d) => n.firstChild.setAttribute('d', F[i](d))); n.addEventListener('pointerenter', (ev) => { r.v += (ev.movementY < 0 ? -1 : 1) * 16; mover(r); }); });
  const wm = g('c5', { fino: 4, medio: 13, grueso: 34 });
  $('.m .cab', s).innerHTML = ['M-20 226H326Q364 226 364 264V880', 'M-20 264H288Q326 264 326 302V682Q326 720 288 720H190', 'M-20 302H250Q288 302 288 340V540Q288 578 250 578H190', 'M-20 340H212Q250 340 250 378V398Q250 436 212 436H190'].map((d, i) => `<path class="l" style="${c(i)};--g:${wm}" d="${d}"/>`).join('');
  $('.m .pts', s).innerHTML = [[186, 720, 1], [186, 578, 2], [186, 436, 3]].map(([x, y, i]) => punto(x, y, i, 8, 5)).join('');
  $$('.m .rama', s).forEach((n, i) => pon(n, { left: 'calc(20*var(--u))', 'font-size': 'calc(17*var(--u))', top: `calc(${226 + 38 * i - (sobre ? wm / 2 + 20 : 8)}*var(--u))` }));
}

/* ---------- 7 · La e: cuatro líneas paralelas a un mismo trazo ---------- */
const guia = document.createElementNS(NS, 'path');
const paralela = (d, off) => { guia.setAttribute('d', d); const L = guia.getTotalLength(), n = Math.ceil(L / 4), p = []; for (let i = 0; i <= n; i++) { const t = (i / n) * L, a = guia.getPointAtLength(Math.max(0, t - .5)), b = guia.getPointAtLength(Math.min(L, t + .5)), q = guia.getPointAtLength(t), h = Math.hypot(b.x - a.x, b.y - a.y) || 1; p.push(`${(q.x - ((b.y - a.y) / h) * off).toFixed(1)} ${(q.y + ((b.x - a.x) / h) * off).toFixed(1)}`); } return `M${p.join('L')}`; };
// El tapado empieza un poco después que el trazo: así no se nota la unión de arriba
const letraE = (w, paso, A, tapa, B, colas) => {
  const off = [-1.5, -.5, .5, 1.5].map((k) => k * paso);
  return off.map((o, i) => `<path class="l" data-i="${i}" style="${c(i)};--g:${w}" d="${paralela(A, o)}"/>`).join('')
    + `<path d="${tapa}" style="stroke:var(--fondo);stroke-width:${paso * 3 + w + 14}"/>`
    + off.map((o, i) => `<path class="l" data-i="${i}" style="${c(i)};--g:${w}" d="${paralela(B, o)}${colas(o, i)}"/>`).join('');
};
function c7() {
  const [w, paso] = g('c7', { fino: [5, 18], medio: [16, 27], grueso: [30, 35] }), s = $('#c7'), Y = [136, 310, 484, 658];
  $('.d1 .cab', s).innerHTML = letraE(w, paso, 'M-60 392H494A62 62 0 0 0 556 330A226 226 0 0 0 314.2 104.6', 'M275.3 110.7A226 226 0 0 0 104 330A226 226 0 0 0 330 556', 'M330 104A226 226 0 0 0 104 330A226 226 0 0 0 330 556H620', (o, i) => `C770 ${556 + o} 710 ${Y[i]} 860 ${Y[i]}`) + Y.map((y, i) => punto(860, y, i, w > 20 ? 14 : 10, w > 20 ? 10 : 6)).join('');
  const k = .5, Ym = [470, 560, 650, 740];
  $('.m .cab', s).innerHTML = letraE(w * k, paso * k, 'M-30 212H266A32 32 0 0 0 298 180A118 118 0 0 0 171.8 62.3', 'M151.5 65.5A118 118 0 0 0 62 180A118 118 0 0 0 180 298', 'M180 62A118 118 0 0 0 62 180A118 118 0 0 0 180 298H290A44 44 0 0 1 334 342V400', (o, i) => { const x = 334 - o, y = Ym[3 - i]; return `V${y - 20}Q${x} ${y} ${x - 20} ${y}H252`; }) + Ym.map((y, i) => punto(250, y, 3 - i, 7, 4)).join('');
}

/* ---------- 8 · Cuerdas ---------- */
let audio, suena = false;
const nota = (i) => { if (!suena) return; const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime; o.type = 'triangle'; o.frequency.value = [110, 164.8, 220, 329.6][i]; v.gain.setValueAtTime(.22, t); v.gain.exponentialRampToValueAtTime(.001, t + 1.6); o.connect(v).connect(audio.destination); o.start(t); o.stop(t + 1.6); };
function cuerdas(raiz, ancho, ys, pesos) {
  const svg = $('.cab', raiz), F = (y, x, d) => `M-20 ${y}Q${x} ${y + 2 * d} ${ancho + 20} ${y}`;
  svg.innerHTML = ys.map((y, i) => `<path class="l" data-i="${i}" style="${c(i)};--g:${pesos[i]}" d="${F(y, ancho / 2, 0)}"/>`).join('');
  const rs = ys.map((y, i) => { const n = $$('path', svg)[i], et = $$('.hab-n', raiz)[i], r = resorte((d) => { n.setAttribute('d', F(y, r.x, d)); et.style.translate = `0 calc(${(d * .45).toFixed(1)}*var(--u))`; }, .3, .955); r.x = ancho / 2; return r; });
  raiz.onpointermove = (ev) => { const b = raiz.getBoundingClientRect(), k = ancho / b.width, x = (ev.clientX - b.left) * k, y = (ev.clientY - b.top) * k; rs.forEach((r, i) => { const d = y - ys[i]; if (Math.abs(d) < 34) { r.sujeto = true; r.x = Math.min(ancho * .85, Math.max(ancho * .15, x)); r.d = d * .9; mover(r); } else if (r.sujeto) { r.sujeto = false; r.v = 0; nota(i); mover(r); } }); };
  raiz.onpointerleave = () => rs.forEach((r, i) => { if (r.sujeto) { r.sujeto = false; nota(i); mover(r); } });
}
function c8() {
  const k = g('c8', { fino: 1, medio: 2.6, grueso: 6 }), p = [6, 4.5, 3.2, 2].map((x) => x * k);
  cuerdas($('#c8 .d1'), 1280, [262, 418, 574, 730], p); cuerdas($('#c8 .m'), 390, [270, 420, 570, 720], p.map((x) => x * .6));
}
$('#sonido').addEventListener('click', (ev) => { audio ??= new AudioContext(); suena = !suena; ev.currentTarget.setAttribute('aria-pressed', suena); ev.currentTarget.textContent = suena ? 'Silenciar cuerdas' : 'Activar sonido'; if (suena) [0, 1, 2, 3].forEach((i) => setTimeout(() => nota(i), i * 140)); });

/* ---------- 9 · Conexiones: todas las pruebas a la vez ---------- */
function conexiones(raiz, m) {
  const w = g('c9', { fino: 3.5, medio: 8, grueso: 16 }) * m.k, ps = Object.keys(PRUEBAS), yh = (i) => m.h0 + i * m.hp, yp = (j) => m.p0 + j * m.pp;
  const F = (i, j, d) => { const a = yh(i), b = yp(j), cuelga = m.cae + Math.abs(b - a) * .1 + d; return `M${m.x1} ${a}C${m.x1 + m.ctl} ${a + cuelga} ${m.x2 - m.ctl} ${b + cuelga} ${m.x2} ${b}`; };
  const lista = ps.flatMap((p, j) => PRUEBAS[p].map((t, i) => t && { i, j }).filter(Boolean));
  const svg = $('.cab', raiz), html = $('.lista', raiz);
  svg.innerHTML = lista.map(({ i, j }) => `<path class="l" data-i="${i}" data-j="${j}" style="${c(i)};--g:${w}" d="${F(i, j, 0)}"/>`).join('') + NOMBRES.map((_, i) => punto(m.x1, yh(i), i, m.r, m.r * .7)).join('')
    + ps.map((_, j) => `<circle class="punto" data-j="${j}" cx="${m.x2}" cy="${yp(j)}" r="${m.r * .8}" style="--c:var(--texto);--gp:${m.r * .45}"/>`).join('');
  html.innerHTML = NOMBRES.map((n, i) => `<button type="button" class="con-h d" data-i="${i}" ${m.fit ? `data-fit="${m.fit}" data-max="${m.max}" data-ref="Comunicación"` : ''} style="${u({ left: m.xh, top: yh(i) - m.dh })}">${n}</button>`).join('')
    + ps.map((p, j) => `<button type="button" class="con-p" data-j="${j}" style="${u({ left: m.x2 + m.r + 14, top: yp(j) - m.dp, right: 10 })}"><b>${p}</b><span></span></button>`).join('');
  const hilos = $$('path', svg).map((n) => { const i = +n.dataset.i, j = +n.dataset.j, r = resorte((d) => n.setAttribute('d', F(i, j, d)), .05, .94); return { n, i, j, r }; });
  let fijo = null;
  const ver = (sel) => {
    hilos.forEach(({ n, i, j }) => n.classList.toggle('apagado', !!sel && !(sel.i === i || sel.j === j)));
    $$('.punto[data-j], .con-p', raiz).forEach((n) => n.classList.toggle('apagado', !!sel && (sel.j !== undefined ? sel.j !== +n.dataset.j : !PRUEBAS[ps[n.dataset.j]][sel.i])));
    $$('.punto[data-i], .con-h', raiz).forEach((n) => n.classList.toggle('apagado', !!sel && (sel.i !== undefined ? sel.i !== +n.dataset.i : !PRUEBAS[ps[sel.j]][n.dataset.i])));
    $$('.con-p', raiz).forEach((n) => { const p = PRUEBAS[ps[n.dataset.j]]; $('span', n).textContent = (sel?.i !== undefined ? p[sel.i] : sel?.j === +n.dataset.j ? `${p.filter(Boolean).length} de 4 habilidades` : '') || ''; });
  };
  $$('button', html).forEach((b) => {
    const sel = b.dataset.i !== undefined ? { i: +b.dataset.i } : { j: +b.dataset.j };
    const entra = () => { ver(sel); hilos.filter((h) => h.i === sel.i || h.j === sel.j).forEach((h) => { h.r.v += 6 + Math.random() * 4; mover(h.r); }); };
    b.addEventListener('pointerenter', entra); b.addEventListener('focus', () => ver(sel));
    b.addEventListener('pointerleave', () => ver(fijo)); b.addEventListener('blur', () => ver(fijo));
    b.addEventListener('click', () => { fijo = JSON.stringify(fijo) === JSON.stringify(sel) ? null : sel; ver(fijo); });
  });
  ver(null);
}
function c9() {
  conexiones($('#c9 .d1'), { x1: 520, x2: 850, h0: 300, hp: 118, p0: 138, pp: 96, cae: 60, ctl: 120, r: 11, k: 1, xh: 40, dh: 34, dp: 18, fit: 440, max: 66 });
  conexiones($('#c9 .m'), { x1: 146, x2: 246, h0: 330, hp: 105, p0: 262, pp: 78, cae: 24, ctl: 40, r: 7, k: .7, xh: 16, dh: 12, dp: 22, fit: 116, max: 20 });
}

/* ---------- 10 · Un hilo: cada dibujo empieza y termina en la misma línea ---------- */
const DIBUJOS = [
  'M0 600H92V372Q92 356 108 356H152V336Q152 326 162 326H210Q220 326 220 336V376H152V356H264Q280 356 280 372V600H330',
  'M330 600H375A130 130 0 0 1 635 600H505L574 498L505 600H660',
  'M660 600H810Q760 600 760 556V520Q760 482 726 482Q760 482 760 444V408Q760 364 810 364H870Q920 364 920 408V444Q920 482 954 482Q920 482 920 520V556Q920 600 870 600H990',
  'M990 600H1070V556H1046Q1026 556 1026 536V386Q1026 366 1046 366H1212Q1232 366 1232 386V536Q1232 556 1212 556H1114L1070 600H1300',
];
const CENTRO = [186, 505, 840, 1129];
function c10() {
  const w = g('c10', { fino: 4, medio: 9, grueso: 18 }), d = $('#c10 .d1 .cab'), m = $('#c10 .m .cab');
  d.innerHTML = DIBUJOS.map((p, i) => `<path class="l" pathLength="1" data-i="${i}" style="${c(i)};--g:${w};--i:${i}" d="${p}"/>`).join('');
  // En el celular el mismo hilo baja en zigzag, un dibujo por fila
  m.innerHTML = DIBUJOS.map((p, i) => { const y = 330 + i * 150, k = .43, tx = 278 - CENTRO[i] * k, der = i % 2 === 0; return `<g style="${c(i)}"><path class="l" pathLength="1" style="--g:${w * .7 / k};--i:${i}" transform="translate(${tx} ${y - 600 * k}) scale(${k})" d="${p}"/><path class="l" pathLength="1" style="--g:${w * .7};--i:${i}" d="M${i ? 12 : -10} ${y}H378"/>${i < 3 ? `<path class="l" pathLength="1" style="--g:${w * .7};--i:${i}" d="${der ? `M378 ${y}V${y + 150}` : `M12 ${y}V${y + 150}`}"/>` : ''}</g>`; }).join('');
  dibujar();
}
const dibujar = () => $$('.hilo').forEach((h) => { h.classList.remove('dibuja'); void h.getBoundingClientRect(); h.classList.add('dibuja'); });
$('#redibujar').addEventListener('click', dibujar);
new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { dibujar(); o.disconnect(); } }), { threshold: .4 }).observe($('#c10 .d1'));

/* ---------- Mandos ---------- */
const PINTAR = { c5, c7, c8, c9, c10 };
const ctx = document.createElement('canvas').getContext('2d');
async function ajustar() {
  const x = LETRAS[estado.l], fuente = `${x.peso} 100px 'Lab ${x.n}'`, e = parseFloat(x.esp);
  await document.fonts.load(fuente, 'Emilio');
  ctx.font = fuente;
  $$('[data-fit]').forEach((n) => { const t = n.dataset.ref || n.textContent.trim(), an = ctx.measureText(t).width / 100 + e * t.length; n.style.setProperty('--f', Math.min(+n.dataset.max, n.dataset.fit / an).toFixed(1)); });
}
const resumen = () => `Letra: ${LETRAS[estado.l].e} con ${LETRAS[estado.l].l}. Color: ${PALETAS[estado.p].n}, fondo ${estado.f}.\nGrosor: ${Object.entries(estado.g).map(([k, v]) => `${TITULOS[k]} ${GROSOR[v].toLowerCase()}`).join(', ')}.`;
function aplicar(ids = Object.keys(PINTAR)) {
  const x = LETRAS[estado.l], m = $('main');
  m.dataset.fondo = estado.f;
  pon(m, { '--display': `'Lab ${x.n}'`, '--lectura': `'Lab ${x.l}'`, '--peso': x.peso, '--esp': x.esp });
  PALETAS[estado.p][estado.f].forEach((v, i) => m.style.setProperty(`--c${i + 1}`, v));
  const b = (k, v, dentro, on) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${on}">${dentro}</button>`;
  $('.fijo .mandos').innerHTML = `<fieldset><legend>Letra</legend><div>${LETRAS.map((y, i) => b('l', i, `<span class="muestra" style="font-family:'Lab ${y.n}';font-weight:${y.peso}">${y.e}</span>`, estado.l === i)).join('')}</div></fieldset><fieldset><legend>Color</legend><div>${Object.entries(PALETAS).map(([k, p]) => `<button type="button" data-k="p" data-v="${k}" aria-pressed="${estado.p === k}" aria-label="${p.n}" title="${p.n}"><span class="puntos">${p[estado.f].map((y) => `<i style="background:${y}"></i>`).join('')}</span></button>`).join('')}</div></fieldset><fieldset><legend>Fondo</legend><div>${b('f', 'negro', 'Negro', estado.f === 'negro')}${b('f', 'blanco', 'Blanco', estado.f === 'blanco')}</div></fieldset>`;
  ids.forEach((id) => {
    $(`#${id}`).dataset.g = estado.g[id];
    $(`#${id} .grosor`).innerHTML = `<fieldset><legend>Grosor del cable</legend><div>${Object.entries(GROSOR).map(([k, n]) => b('g', k, n, estado.g[id] === k)).join('')}</div></fieldset>`;
    PINTAR[id]();
  });
  ajustar(); $('#resumen').textContent = resumen();
}
document.addEventListener('click', (ev) => {
  if (ev.target.closest('.lienzo a')) return ev.preventDefault();
  const b = ev.target.closest('.mandos [data-k]'); if (!b) return;
  const { k, v } = b.dataset, id = b.closest('.concepto')?.id;
  if (k === 'g') { estado.g[id] = v; aplicar([id]); } else { estado[k] = k === 'l' ? +v : v; aplicar(); }
  $(`${id ? `#${id}` : '.fijo'} [data-k="${k}"][data-v="${v}"]`).focus();
});
$('#copiar').addEventListener('click', async (ev) => { const b = ev.target; try { await navigator.clipboard.writeText(resumen()); b.textContent = 'Copiado'; } catch { b.textContent = 'Selecciona el texto y cópialo'; } setTimeout(() => { b.textContent = 'Copiar mi elección'; }, 2000); });
aplicar();
