/* Lab de la dirección 3: la carga en un iframe y le cambia letra y color sin tocar el archivo original. */
const F = Object.fromEntries(FUENTES.map((f) => [f.id, f]));
/* Las tres primeras tienen cinco colores. Sobre negro solo se aclaran los que casi no se veían.
   orden: qué color va en botones, detrás del marco y en detalles; el que sobra queda para rotar. */
const PALETAS = [
  { nombre: 'Portafolio 1', nombres: ['Steel Azure', 'Terracotta Clay', 'Amethyst Smoke', 'Cotton Rose', 'Powder Petal'], claro: ['#134d9c', '#ad6a6c', '#b58db6', '#d0ada7', '#e8d6cb'], oscuro: ['#4e8df0', '#ad6a6c', '#b58db6', '#d0ada7', '#e8d6cb'], orden: { claro: [1, 2, 3], oscuro: [4, 2, 1] } },
  { nombre: 'Portafolio 2', nombres: ['Steel Azure', 'Charcoal Brown', 'Bubblegum Pink', 'Grey Olive', 'Frosted Mint'], claro: ['#134d9c', '#48483a', '#f45b69', '#74776b', '#e4fde1'], oscuro: ['#4e8df0', '#8c8c74', '#f45b69', '#74776b', '#e4fde1'], orden: { claro: [1, 2, 3], oscuro: [2, 4, 3] } },
  { nombre: 'Portafolio 3', nombres: ['Steel Azure', 'Raspberry', 'Tropical Teal', 'Teal', 'Frosted Mint'], claro: ['#134d9c', '#d62246', '#17bebb', '#0e7c7b', '#d4f4dd'], oscuro: ['#4e8df0', '#d62246', '#17bebb', '#0e7c7b', '#d4f4dd'], orden: { claro: [1, 2, 3], oscuro: [1, 2, 4] } },
  ...ARMONIAS.map((p) => ({ ...p, nombre: `${p.base} ${p.armonia}` })),
];
const PRIMERAS = 3;
const N = '#000000', B = '#ffffff';
const ROLES = { portada: 'Portada', titulo: 'Nombre del proyecto', acento: 'Acento y botones', sobre: 'Sobre mí', contacto: 'Contacto', caso: 'Fondo de los casos', marco: 'Detrás del marco', detalle: 'Línea activa y foto' };
const col = (portada, titulo, acento, sobre, contacto, caso, marco = portada, detalle = acento) => ({ portada, titulo, acento, sobre, contacto, caso, marco, detalle });
// El fondo siempre es blanco o negro y los colores de la paleta viven encima
const lista = (k) => PALETAS[k.paleta][k.modo].slice(0, k.tres ? 3 : 5);
const deArmonia = (k) => { const l = lista(k), f = k.modo === 'claro' ? B : N; const [a, m, d] = PALETAS[k.paleta].orden?.[k.modo] || [1, 2, 3]; return col(f, l[0], l[a], f, f, f, l[m], l[d] || l[1]); };
// Cambia de paleta, fondo o cantidad y conserva qué color tenía cada parte
const pasar = (k, nuevo) => { const antes = k.modo ? lista(k) : null, modo = k.modo, sinTocar = antes && JSON.stringify(k.color) === JSON.stringify(deArmonia(k)); Object.assign(k, nuevo); if (!antes || sinTocar) { k.color = deArmonia(k); return; } const l = lista(k); Object.keys(k.color).forEach((r) => { const h = k.color[r], i = antes.indexOf(h); if (i < 0) { if (k.modo !== modo) k.color[r] = h === N ? B : N; } else k.color[r] = l[i] || l[1]; }); };
const PAPELES = { titulo: ['Nombres', 'lo más grande'], frase: ['Frase', 'para quién es'], lectura: ['Lectura', 'textos y formulario'], datos: ['Datos', 'menú, fichas y etiquetas'] };
const combo = (nombre, titulo, frase, lectura, datos, peso, armonia, modo, extra = {}) => { const k = { nombre, titulo, frase, lectura, datos, peso, tam: 100, esp: -2, mayus: false, ital: false, fraseItal: false, paleta: PALETAS.findIndex((p) => p.nombre === armonia), modo, tres: false, ...extra }; return { ...k, color: deArmonia(k) }; };
const COMBOS = [
  combo('Como en las paletas', 'bricolage-grotesque', 'albert-sans', 'albert-sans', 'geist-mono', 700, 'Azul Analogous', 'claro', { esp: -4 }),
  combo('Cartel', 'anton', 'instrument-serif', 'hanken-grotesk', 'hanken-grotesk', 400, 'Frambuesa Analogous', 'oscuro', { mayus: true, esp: -1, fraseItal: true }),
  combo('Revista', 'bodoni-moda', 'bodoni-moda', 'hanken-grotesk', 'hanken-grotesk', 500, 'Petróleo Complementary', 'claro', { esp: -4, fraseItal: true, tres: true }),
  combo('Como tu concepto 1', 'bebas-neue', 'instrument-serif', 'instrument-sans', 'instrument-sans', 400, 'Azul Complementary', 'claro', { mayus: true, esp: -1, tam: 120, tres: true }),
  combo('Como tu concepto 2', 'archivo-ancha', 'archivo-ancha', 'geist', 'geist-mono', 600, 'Verde agua Split complementary', 'oscuro', { esp: -5 }),
  combo('A todo volumen', 'dela-gothic-one', 'familjen-grotesk', 'familjen-grotesk', 'familjen-grotesk', 400, 'Azul Split complementary', 'claro', { esp: -3 }),
  combo('Fraunces cálida', 'fraunces', 'fraunces', 'hanken-grotesk', 'hanken-grotesk', 300, 'Frambuesa Analogous', 'claro', { esp: -5, fraseItal: true }),
  combo('Syne rara', 'syne', 'syne', 'space-grotesk', 'space-grotesk', 800, 'Morado Analogous', 'oscuro', { esp: -4 }),
  combo('Instrumento', 'martian-mono', 'martian-mono', 'geist', 'martian-mono', 300, 'Verde agua Tetradic', 'oscuro', { esp: -8, tam: 85 }),
  combo('Bloque', 'boldonse', 'bricolage-grotesque', 'bricolage-grotesque', 'bricolage-grotesque', 400, 'Morado Tetradic', 'claro', { esp: -2, tam: 72, tres: true }),
  combo('Serif con peso', 'gloock', 'newsreader', 'newsreader', 'instrument-sans', 400, 'Petróleo Split complementary', 'oscuro', { esp: -3 }),
];

/* ---------- Color ---------- */
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const con = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mezcla = (a, b, t) => '#' + rgb(a).map((v, i) => Math.round(v * t + rgb(b)[i] * (1 - t)).toString(16).padStart(2, '0')).join('');
const tinta = (f) => (con(N, f) >= con(B, f) ? N : B);
// Tono más suave de la tinta que todavía cumple el contraste pedido
const hasta = (t, f, min, desde) => { for (let k = desde; k < 1; k += 0.02) if (con(mezcla(t, f, k), f) >= min) return mezcla(t, f, k); return t; };
const bloque = (f, acento) => { const t = tinta(f), a = con(acento, f) >= 3 ? acento : t; const rojo = con('#b3172f', f) >= 4.5 ? '#b3172f' : con('#ff9aa6', f) >= 4.5 ? '#ff9aa6' : t;
  return `--fondo:${f}!important;--texto:${t}!important;--suave:${hasta(t, f, 4.6, 0.6)}!important;--linea:${mezcla(t, f, 0.2)}!important;--control:${hasta(t, f, 3.1, 0.4)}!important;--accion:${a}!important;--sobre-accion:${tinta(a)}!important;--error:${rojo}!important;--hueco:${mezcla(t, f, 0.07)}!important;background:var(--fondo);color:var(--texto);`; };

const css = (c) => {
  const t = F[c.titulo], fam = (id) => `'${F[id].fam}', sans-serif`;
  const tit = `font-family:${fam(c.titulo)};font-weight:${c.peso};letter-spacing:${c.esp / 100}em;text-transform:${c.mayus ? 'uppercase' : 'none'};font-style:${c.ital && t.ital ? 'italic' : 'normal'};font-stretch:${t.ancho || 'normal'};line-height:${t.alto};`;
  const lleno = 'box-shadow:0 0 0 100vmax var(--fondo);clip-path:inset(0 -100vmax);';
  // Botones, marco, línea y foto usan el color tal cual: el texto de encima se adapta
  const armonia = c.modo ? `
  .boton:not(.secundario):not(:hover):not(:disabled){background:${c.color.acento};color:${tinta(c.color.acento)}}
  ${['sobre', 'contacto'].map((r) => (con(c.color.titulo, c.color[r]) >= 3 ? `#s-${r} h2{color:${c.color.titulo}}` : '')).join('')}
  .riel button{border-top-width:5px} .riel [aria-pressed=true]{border-color:${c.color.detalle};font-weight:600}
  .sobre img{border:18px solid ${c.color.detalle}}` : '';
  const tapete = (sel, fondo) => (c.color.marco === fondo ? '' : `
  ${sel}{background:${c.color.marco};border-radius:24px;padding:28px;place-items:center} ${sel} .marco{outline:0}
  @media (max-width:960px){${sel}{height:auto;min-height:0;padding:22px;border-radius:18px}}`);
  const titCaso = con(c.color.titulo, c.color.caso) >= 3 ? c.color.titulo : tinta(c.color.caso);
  return `
  .product{${bloque(c.color.caso, c.color.acento)}font-family:${fam(c.lectura)}!important}
  .product:not(:has(.caso)) .cab,.escena{${bloque(c.color.portada, c.color.acento)}${lleno}}
  #s-sobre{${bloque(c.color.sobre, c.color.acento)}${lleno}} #s-contacto{${bloque(c.color.contacto, c.color.acento)}${lleno}} .sec{border-top:0}
  .nombre,.caso h1,.siguiente strong,.sec h2,.caso section h2,.caso .ancha h2,.mensaje h3,.marca{${tit}}
  .marca{letter-spacing:0;font-size:20px} .caso section h2{letter-spacing:0}
  .nombre,.caso h1{font-size:calc(clamp(52px,10.6vw,168px)*${c.tam / 100})} .sec h2,.caso .ancha h2{font-size:calc(clamp(38px,5vw,72px)*${c.tam / 100})}
  .nombre{color:${c.color.titulo}} .caso h1{color:${titCaso}}
  .lado p,.caso .para{font-family:${fam(c.frase)};font-style:${c.fraseItal && F[c.frase].ital ? 'italic' : 'normal'};font-stretch:${F[c.frase].ancho ? '110%' : 'normal'}} .lado p{font-size:22px}
  .cab nav,.controles,.ficha,.riel,.escena h1,.estado,.volver{font-family:${fam(c.datos)}}
  .boton{background:var(--accion);color:var(--sobre-accion)} .boton:hover{background:var(--texto);color:var(--fondo)} .boton.secundario{background:none;color:var(--texto)} .boton:disabled{background:var(--hueco);color:var(--suave)}
  .aviso{color:var(--texto)!important} #b-tema{display:none}
  .cab nav a,.riel button{white-space:nowrap}
  @media (min-width:961px){.tabla{grid-template-columns:minmax(200px,1fr) minmax(0,3.2fr) minmax(190px,1fr);padding-top:28px} .riel button{white-space:normal}
    .tabla .centro{height:auto;min-height:360px;align-self:stretch;container-type:size;place-items:end center}
    .tabla .marco{--r:1.6;width:min(100cqw,calc(100cqh*var(--r)));height:min(100cqh,calc(100cqw/var(--r)))} .tabla .marco[data-forma=juego]{--r:1.78} .tabla .marco[data-forma=movil]{--r:.467}}
  @media (max-width:960px){.riel ul{flex-wrap:wrap} .riel li{flex:1 0 auto} .cab nav{gap:12px;font-size:16px}}${armonia}${tapete('.tabla .centro', c.color.portada)}${tapete('.caso .figura', c.color.caso)}`;
};

/* ---------- Estado ---------- */
const copia = (o) => JSON.parse(JSON.stringify(o));
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
// Lo guardado antes de las armonías no tenía estas dos partes
const completar = (k) => { k.color.marco ??= k.color.portada; k.color.detalle ??= k.color.acento; return k; };
let c = completar(leer('lab-actual', null) || copia(COMBOS[0]));
let guardadas = leer('lab-guardadas', []).map(completar), historial = [], papel = 'titulo', disp = 'escritorio', tab = 'color', base = PALETAS[c.paleta].base || 'Azul';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const marco = $('iframe');
const doc = () => marco.contentDocument;

// Los nombres largos se achican solo lo necesario para caber
const ajustar = () => $$('.nombre, .caso h1', doc()).forEach((n) => { n.style.fontSize = ''; const pad = marco.contentWindow.getComputedStyle(n.parentElement); const w = n.parentElement.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight); const r = doc().createRange(); r.selectNodeContents(n); const real = r.getBoundingClientRect().width; if (real > w) n.style.fontSize = `${parseFloat(marco.contentWindow.getComputedStyle(n).fontSize) * (w / real) * 0.98}px`; });
const aplicar = () => { const d = doc(); if (!d?.querySelector('#producto')?.children.length) return; let s = d.querySelector('#lab-css'); if (!s) { const l = d.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('fuentes.css', location.href); d.head.append(l); s = d.createElement('style'); s.id = 'lab-css'; d.head.append(s); new MutationObserver(ajustar).observe(d.querySelector('#producto'), { childList: true, subtree: true }); d.fonts.addEventListener('loadingdone', ajustar); } s.textContent = css(c); ajustar(); localStorage.setItem('lab-actual', JSON.stringify(c)); };
const cambiar = (f, agrupar) => { if (!agrupar || historial.at(-1)?.grupo !== agrupar) historial.push({ c: copia(c), grupo: agrupar }); if (historial.length > 60) historial.shift(); f(); aplicar(); if (!agrupar) pintar(); $('#deshacer').disabled = false; };

/* ---------- Panel ---------- */
const est = (id, extra = '') => `font-family:'${F[id].fam}',sans-serif;font-stretch:${F[id].ancho || 'normal'};${extra}`;
const mini = (k) => `<div class="mini" style="background:${k.color.portada};color:${tinta(k.color.portada)}"><b style="${est(k.titulo, `color:${k.color.titulo};font-weight:${k.peso};letter-spacing:${k.esp / 100}em;line-height:${F[k.titulo].alto};text-transform:${k.mayus ? 'uppercase' : 'none'};font-style:${k.ital ? 'italic' : 'normal'}`)};font-size:34px">MediBase</b><span style="${est(k.frase, `font-style:${k.fraseItal ? 'italic' : 'normal'}`)}">Para una doctora…</span></div><div class="franja">${(k.modo ? ['titulo', 'acento', 'marco', 'detalle'] : ['acento', 'sobre', 'contacto', 'caso']).map((r) => `<i style="background:${k.color[r]}"></i>`).join('')}</div>`;
const igual = (a, b) => { const k = (x) => JSON.stringify([x.titulo, x.frase, x.lectura, x.datos, x.peso, x.tam, x.esp, x.mayus, x.ital, x.fraseItal, x.color]); return k(a) === k(b); };
const tarjetas = (l, borrar) => `<div class="tarjetas">${l.map((k, i) => `<div class="tarjeta"><button data-combo="${i}" aria-pressed="${igual(k, c)}" aria-label="Usar ${k.nombre}">${mini(k)}</button><p>${k.nombre}</p>${borrar ? `<button class="quitar" data-quitar="${i}" aria-label="Quitar ${k.nombre}">Quitar</button>` : ''}</div>`).join('')}</div>`;
const colores = (k = c) => { const p = PALETAS[k.paleta], m = k.modo || 'claro'; const nombre = (h, i) => (p.nombres ? p.nombres[i] + (h === p.claro[i] ? '' : ' aclarado') : ['Base', 'Segundo', 'Tercero', 'Cuarto'][i]); return { [N]: 'Negro', [B]: 'Blanco', ...Object.fromEntries((k.modo ? lista(k) : p[m]).map((h, i) => [h, nombre(h, i)])) }; };
const nota = (r) => { if (r === 'marco' || r === 'detalle' || (c.modo && r === 'acento')) return c.color[r] === c.color.portada ? 'sin color' : r === 'acento' ? `texto ${tinta(c.color.acento) === N ? 'negro' : 'blanco'}` : 'solo forma'; const base = { titulo: c.color.portada, acento: c.color.portada }[r]; if (!base) return `texto ${tinta(c.color[r]) === N ? 'negro' : 'blanco'}`; const v = con(c.color[r], base); return v < 3 ? `<span class="mal">${v.toFixed(1)}:1, casi no se ve</span>` : `${v.toFixed(1)}:1 sobre la portada`; };

// En las tarjetas, las letras muy anchas se reducen para mostrar el nombre completo
const caber = () => $$('.mini b').forEach((b) => { b.style.transform = ''; const w = b.parentElement.clientWidth - 24; if (b.offsetWidth > w) b.style.transform = `scale(${w / b.offsetWidth})`; });
document.fonts.addEventListener('loadingdone', caber); addEventListener('resize', caber);

// Una letra de un solo peso no dice qué peso prefieres: al salir de ella se parte de negrita
const pesoPara = (id) => { const p = F[id].pesos, q = F[c.titulo].pesos.length > 1 ? c.peso : 700; return Math.max(p[0], Math.min(p[1] || p[0], q)); };

const pintar = () => {
  $$('[role=tab]').forEach((b) => { const s = b.id === `t-${tab}`; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; $(`#${b.getAttribute('aria-controls')}`).hidden = !s; });
  $$('[data-disp]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.disp === disp));
  const foco = document.activeElement?.dataset, hoja = $(`#h-${tab}`), y = hoja.scrollTop;
  if (tab === 'inicio') hoja.innerHTML = `<p class="nota" style="margin-bottom:12px">Son puntos de partida. Elige uno y cámbialo en Letra y Color.</p>${tarjetas(COMBOS)}<h2>Al azar</h2><div class="pie" style="border:0;padding:0;grid-template-columns:1fr 1fr 1fr"><button class="b" data-azar="letra">Letra</button><button class="b" data-azar="color">Color</button><button class="b" data-azar="todo">Todo</button></div>`;
  if (tab === 'letra') { const f = F[c[papel]], var_ = F[c.titulo].pesos;
    hoja.innerHTML = `<h2>¿Qué cambias?</h2><div class="papeles">${Object.entries(PAPELES).map(([k, [n, d]]) => `<button data-papel="${k}" aria-pressed="${k === papel}"><b style="font-weight:600">${n}</b><small>${F[c[k]].nombre}</small><span class="nota" style="font-size:13px">${d}</span></button>`).join('')}</div>
    ${papel === 'titulo' ? `<h2>Ajustes</h2>${var_.length > 1 ? `<label class="control">Peso<input type="range" data-r="peso" min="${var_[0]}" max="${var_[1]}" step="50" value="${c.peso}"><output>${c.peso}</output></label>` : ''}<label class="control">Tamaño<input type="range" data-r="tam" min="50" max="160" step="5" value="${c.tam}"><output>${c.tam}%</output></label><label class="control">Espacio<input type="range" data-r="esp" min="-10" max="10" step="1" value="${c.esp}"><output>${c.esp}</output></label><div class="checks"><label><input type="checkbox" data-k="mayus" ${c.mayus ? 'checked' : ''}>Mayúsculas</label>${f.ital ? `<label><input type="checkbox" data-k="ital" ${c.ital ? 'checked' : ''}>Itálica</label>` : ''}</div>` : papel === 'frase' && f.ital ? `<div class="checks"><label><input type="checkbox" data-k="fraseItal" ${c.fraseItal ? 'checked' : ''}>Itálica</label></div>` : ''}
    <h2>Letra para ${PAPELES[papel][0].toLowerCase()}</h2><div class="fuentes">${[...new Set(FUENTES.map((x) => x.grupo))].map((g) => `<h3>${g}</h3>${FUENTES.filter((x) => x.grupo === g).map((x) => `<button data-fuente="${x.id}" aria-pressed="${x.id === c[papel]}" style="${est(x.id, papel === 'titulo' ? `font-weight:${pesoPara(x.id)}` : '')}">${x.nombre}</button>`).join('')}`).join('')}</div>`; }
  const fila = (p, i, colores_) => `<button data-paleta="${i}" aria-pressed="${i === c.paleta}"><span class="nom">${p.armonia || p.nombre}</span><span class="franja">${colores_.map((h) => `<i style="background:${h}"></i>`).join('')}</span></button>`;
  if (tab === 'color') hoja.innerHTML = `<h2>Fondo</h2><div class="dos" role="group" aria-label="Fondo"><button data-modo="claro" aria-pressed="${c.modo === 'claro'}">Blanco</button><button data-modo="oscuro" aria-pressed="${c.modo === 'oscuro'}">Negro</button></div>
    <h2>Color base</h2><div class="bases" role="group" aria-label="Color base">${[...new Set(ARMONIAS.map((p) => p.base))].map((n) => `<button data-base="${n}" aria-pressed="${n === base}"><i style="background:${ARMONIAS.find((p) => p.base === n).claro[0]}"></i>${n}</button>`).join('')}</div>
    <div class="paletas">${PALETAS.map((p, i) => (p.base === base ? fila(p, i, p[c.modo || 'claro']) : '')).join('')}</div>
    ${c.modo ? `<div class="extra">${PALETAS[c.paleta].mejorCon3 ? `<label><input type="checkbox" data-tres ${c.tres ? 'checked' : ''}>Usar 3 colores (te la recomiendo así)</label>` : ''}<button class="b" data-rotar="1">Rotar colores</button></div>` : ''}
    <h2>Tus tres primeras</h2><div class="paletas">${PALETAS.slice(0, PRIMERAS).map((p, i) => fila(p, i, p[c.modo || 'claro'])).join('')}</div>
    <h2>Color por color</h2>${Object.entries(ROLES).map(([r, n]) => `<div class="rol"><div><b style="font-weight:600">${n}</b><span>${nota(r)}</span></div><div class="muestras">${Object.entries(colores()).map(([h, x]) => `<button data-rol="${r}" data-hex="${h}" title="${x} ${h}" aria-label="${n}: ${x}" aria-pressed="${c.color[r] === h}" style="background:${h};color:${tinta(h)}"></button>`).join('')}</div></div>`).join('')}`;
  if (tab === 'guardadas') hoja.innerHTML = guardadas.length ? tarjetas(guardadas, true) : '<p>Todavía no guardas ninguna.</p><p class="nota">Cuando una combinación te guste, presiona Guardar. Aquí las comparas lado a lado.</p>';
  hoja.scrollTop = y; caber();
  const k = foco && Object.keys(foco)[0]; if (k) { const s = Object.entries(foco).map(([a, v]) => `[data-${a}="${CSS.escape(v)}"]`).join(''); $(s, hoja)?.focus({ preventScroll: true }); }
};
const medir = () => { const l = $('.lienzo').getBoundingClientRect(), w = disp === 'movil' ? 390 : 1280, k = Math.min(1, l.width / w, disp === 'movil' ? l.height / 760 : 9), h = l.height / k; Object.assign(marco.style, { width: `${w}px`, height: `${h}px`, transform: `scale(${k})`, left: `${(l.width - w * k) / 2}px` }); if (doc()?.querySelector('#lab-css')) requestAnimationFrame(ajustar); };
const texto = (k) => `Combinación del lab (dirección 3)${k.nombre ? `, a partir de «${k.nombre}»` : ''}
Nombres: ${F[k.titulo].nombre}, peso ${k.peso}, tamaño ${k.tam}%, espacio ${k.esp / 100}em${k.mayus ? ', mayúsculas' : ''}${k.ital && F[k.titulo].ital ? ', itálica' : ''}
Frase: ${F[k.frase].nombre}${k.fraseItal && F[k.frase].ital ? ', itálica' : ''}
Lectura: ${F[k.lectura].nombre}
Datos: ${F[k.datos].nombre}
Paleta: ${PALETAS[k.paleta].nombre}${k.modo ? `, fondo ${k.modo === 'claro' ? 'blanco' : 'negro'}, ${lista(k).length} colores` : ''}
${Object.entries(ROLES).map(([r, n]) => `${n}: ${k.color[r]} (${colores(k)[k.color[r]]})`).join('\n')}`;

/* ---------- Eventos ---------- */
const uno = (l) => l[Math.floor(Math.random() * l.length)];
const azarLetra = () => { const t = uno(FUENTES), p = t.pesos; const lect = uno(FUENTES.filter((f) => f.grupo === 'Neutras' || ['familjen-grotesk', 'bricolage-grotesque', 'newsreader'].includes(f.id))); Object.assign(c, { titulo: t.id, peso: p[1] ? Math.round((p[0] + Math.random() * (p[1] - p[0])) / 50) * 50 : p[0], tam: 100, esp: uno([-6, -4, -2, 0]), mayus: t.grupo === 'Condensadas' || Math.random() < 0.15, ital: t.ital && Math.random() < 0.25, frase: uno([t.id, lect.id, uno(FUENTES.filter((f) => f.grupo === 'Con serifa')).id]), fraseItal: Math.random() < 0.4, lectura: lect.id, datos: uno([lect.id, uno(FUENTES.filter((f) => f.grupo === 'Monoespaciadas')).id]) }); };
// Cada parte pasa al siguiente color de la paleta; el nombre conserva el base
const rotar = () => { const l = lista(c).slice(1); ['acento', 'marco', 'detalle'].forEach((r) => { const i = l.indexOf(c.color[r]); if (i >= 0) c.color[r] = l[(i + 1) % l.length]; }); };
const azarColor = () => { Object.assign(c, { paleta: Math.floor(Math.random() * PALETAS.length), modo: uno(['claro', 'oscuro']), tres: false }); c.tres = !!PALETAS[c.paleta].mejorCon3; c.color = deArmonia(c); for (let i = uno([0, 1, 2]); i > 0; i--) rotar(); base = PALETAS[c.paleta].base || base; };
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
  if (b.role === 'tab' || b.getAttribute('role') === 'tab') { tab = b.id.slice(2); pintar(); }
  if (d.combo) { const k = copia((tab === 'guardadas' ? guardadas : COMBOS)[d.combo]); cambiar(() => { c = k; base = PALETAS[k.paleta].base || base; }); }
  if (d.quitar) { guardadas.splice(d.quitar, 1); localStorage.setItem('lab-guardadas', JSON.stringify(guardadas)); pintar(); }
  if (d.azar) cambiar(() => { if (d.azar !== 'color') azarLetra(); if (d.azar !== 'letra') azarColor(); c.nombre = 'Al azar'; });
  if (d.papel) { papel = d.papel; pintar(); }
  if (d.fuente) cambiar(() => { if (papel === 'titulo') c.peso = pesoPara(d.fuente); c[papel] = d.fuente; });
  if (d.base) { base = d.base; pintar(); }
  if (d.modo) cambiar(() => pasar(c, { modo: d.modo }));
  if (d.rotar) cambiar(rotar);
  if (d.paleta) cambiar(() => pasar(c, { paleta: +d.paleta, modo: c.modo || 'claro', tres: false }));
  if (d.rol) cambiar(() => { c.color[d.rol] = d.hex; });
  if (d.disp) { disp = d.disp; medir(); pintar(); }
  if (d.ir) { const w = marco.contentWindow; if (w.location.hash === d.ir) w.dispatchEvent(new Event('hashchange')); else w.location.hash = d.ir; }
  if (b.id === 'ocultar') { const s = document.body.classList.toggle('sin-panel'); b.textContent = s ? 'Mostrar controles' : 'Ocultar controles'; b.setAttribute('aria-pressed', s); medir(); }
  if (b.id === 'deshacer') { c = historial.pop().c; base = PALETAS[c.paleta].base || base; b.disabled = !historial.length; aplicar(); pintar(); }
  if (b.id === 'guardar') { if (!guardadas.some((k) => igual(k, c))) guardadas.push({ ...copia(c), nombre: `${guardadas.reduce((m, k) => Math.max(m, parseInt(k.nombre) || 0), 0) + 1}. ${F[c.titulo].nombre}` }); localStorage.setItem('lab-guardadas', JSON.stringify(guardadas)); tab = 'guardadas'; pintar(); }
  if (b.id === 'copiar') { const s = texto(c), dl = $('#d-copiar'); $('textarea').value = s; dl.showModal(); $('textarea').select(); const ok = (v) => { $('#d-nota').textContent = v ? 'Copiado. Pégalo en el chat.' : 'Copia este texto y pégalo en el chat.'; }; ok(false); navigator.clipboard?.writeText(s).then(() => ok(true), () => ok(false)); }
});
document.addEventListener('input', (ev) => { const { r, k } = ev.target.dataset; if (r) { cambiar(() => { c[r] = +ev.target.value; }, r); ev.target.nextElementSibling.textContent = r === 'tam' ? `${c.tam}%` : c[r]; } if (k) cambiar(() => { c[k] = ev.target.checked; }); if ('tres' in ev.target.dataset) cambiar(() => { c.tres = ev.target.checked; c.color = deArmonia(c); }); });
$('.tabs').addEventListener('keydown', (ev) => { const i = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (!i) return; const l = $$('[role=tab]'), n = l[(l.indexOf(document.activeElement) + i + l.length) % l.length]; tab = n.id.slice(2); pintar(); n.focus(); });
marco.addEventListener('load', () => { aplicar(); medir(); });
new ResizeObserver(medir).observe($('.lienzo'));
pintar(); medir(); if (doc()?.readyState === 'complete') aplicar();
