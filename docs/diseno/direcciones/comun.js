/* Contenido y comportamiento compartidos por las tres direcciones.
   Así se comparan los conceptos con los mismos datos. Es código de prototipo, no del sitio final. */
(() => {
  const t = (es, en) => ({ es, en });

  // Fuente: READMEs, DESIGN.md e historial de cada repositorio. Ver restricciones.md
  const proyectos = [
    {
      id: 'medibase', nombre: 'MediBase', rama: 'apps', estado: 'progreso', anio: '2026', forma: 'escritorio',
      img: 'medibase', alt: t('Historia clínica de una paciente ficticia en MediBase, con una alerta de alergia al lado de la hoja', 'Medical record of a fictional patient in MediBase, with an allergy alert beside the sheet'),
      para: t('una doctora que prefiere el teclado al mouse', 'a doctor who prefers the keyboard to the mouse'),
      problema: t('Sus historias clínicas viven en archivos de Word sueltos y cada receta nueva borra la anterior.', 'Her medical records live in loose Word files, and every new prescription overwrites the last one.'),
      hice: t('La entrevisté, diseñé la app, probé el prototipo con ella y lo estoy programando.', 'I interviewed her, designed the app, tested the prototype with her, and I am building it.'),
      rol: t('Investigación, diseño y desarrollo', 'Research, design and development'), equipo: t('Individual', 'Solo'), stack: 'Vue, TypeScript, Electron',
      decisiones: [
        { x: 44, y: 19, t: t('La forma dice qué es', 'The shape says what it is'), d: t('La historia es vertical y lleva un clip, como en el consultorio. La receta es horizontal.', 'The record is vertical and has a clip, like in her office. The prescription is horizontal.') },
        { x: 94, y: 11, t: t('Un solo botón destaca', 'Only one button stands out'), d: t('El blanco sobre la barra queda para el paso que sigue: la vista previa.', 'White on the bar is reserved for the next step: the preview.') },
        { x: 95, y: 91, t: t('Los avisos rodean la hoja', 'Alerts stay around the sheet'), d: t('Lo que no se imprime nunca entra en la hoja. La alergia está siempre a la vista, al costado.', 'What is not printed never enters the sheet. The allergy is always visible, on the side.') },
      ],
      aviso: t('Proyecto en progreso. Los pacientes de las capturas son ficticios.', 'Work in progress. The patients in these screens are fictional.'),
    },
    {
      id: 'interact2hack', nombre: 'Interact2Hack', rama: 'web', estado: 'progreso', anio: '2026', forma: 'movil',
      img: 'interact2hack', imgMovil: 'interact2hack-movil', alt: t('Tablero de tareas del staff, con las tareas vencidas primero', 'Staff task board, with overdue tasks first'),
      para: t('el staff de un hackathon que no deja de moverse', 'a hackathon staff that never stops moving'),
      problema: t('Durante tres días, cada persona tiene que saber qué hacer, dónde y hasta cuándo.', 'For three days, everyone needs to know what to do, where, and by when.'),
      hice: t('Diseñé el sistema visual y programé el frontend. Presenté la demo y el cliente aprobó el recorrido.', 'I designed the visual system and built the frontend. I presented the demo and the client approved the flow.'),
      rol: t('Diseño de interfaz y frontend', 'Interface design and frontend'), equipo: t('2 personas, con Juan Burgos', '2 people, with Juan Burgos'), stack: 'React, TypeScript, Supabase',
      decisiones: [
        { x: 31, y: 17, t: t('Lo vencido va primero', 'Overdue comes first'), d: t('Es el único bloque rojo del tablero. Se ve desde lejos.', 'It is the only red block on the board. You can see it from afar.') },
        { x: 33.5, y: 37, t: t('Nunca solo color', 'Never color alone'), d: t('Cada estado lleva texto e icono. El color refuerza, no informa por sí solo.', 'Every status has text and an icon. Color supports it, but never carries it alone.') },
        { x: 13, y: 13, t: t('La navegación cambia de lugar', 'Navigation changes place'), d: t('Al costado en la computadora. Abajo en el celular, al alcance del pulgar.', 'On the side on a computer. At the bottom on a phone, within thumb reach.') },
      ],
    },
    {
      id: 'profesor-go', nombre: 'Profesor GO', rama: 'juegos', estado: 'progreso', anio: '2026', forma: 'movil',
      img: 'profesor-go', alt: t('Mapa del campus en pixel art con el botón Capturar', 'Pixel art campus map with the Capture button'),
      para: t('estudiantes que buscan a sus profesores por el campus', 'students hunting for their professors across campus'),
      problema: t('En una feria universitaria hay que encontrar a cada profesor en persona, leer su tarjeta y ganar un minijuego.', 'At a university fair, you find each professor in person, scan their card and win a minigame.'),
      hice: t('Diseñé y programé la interfaz: mapa, íconos, botones y la animación del encuentro.', 'I designed and built the interface: map, icons, buttons and the encounter animation.'),
      rol: t('Diseño y desarrollo de UI/UX', 'UI/UX design and development'), equipo: t('2 personas, con Daniela Castellanos', '2 people, with Daniela Castellanos'), stack: 'Flutter, Supabase',
      decisiones: [
        { x: 51, y: 37, t: t('Un mapa que se parece al campus', 'A map that looks like campus'), d: t('Cambié el mapa genérico por uno más realista.', 'I replaced the generic map with a more realistic one.') },
        { x: 86, y: 84, t: t('Íconos en pixel art', 'Pixel art icons'), d: t('Todos, salvo los del sistema: «volver» se tiene que reconocer al instante.', 'All of them except system ones: "back" has to be recognized instantly.') },
      ],
    },
    {
      id: 'carlitos-co', nombre: 'Carlitos Co', rama: 'web', estado: 'terminado', anio: '2026', forma: 'escritorio',
      img: 'carlitos', alt: t('Inicio de sesión del panel de Carlitosco Importaciones', 'Sign-in screen of the Carlitosco Importaciones panel'),
      para: t('quien vende y factura repuestos de auto', 'people who sell and invoice car parts'),
      problema: t('Inventario, clientes, facturas y empleados tienen que cuadrar en un solo panel.', 'Inventory, clients, invoices and employees have to add up in a single panel.'),
      hice: t('Diseñé y programé el panel, y lo conecté con el API.', 'I designed and built the panel, and connected it to the API.'),
      rol: t('Diseño, frontend y conexión con el API', 'Design, frontend and API integration'), equipo: t('2 personas, con Andrés Lanchimba', '2 people, with Andrés Lanchimba'), stack: 'Vue, Express, MySQL',
      decisiones: [
        { t: t('El stock se ve al facturar', 'Stock is visible while invoicing'), d: t('La información aparece en el mismo formulario donde se decide la venta.', 'The information appears in the same form where the sale is decided.') },
        { t: t('El acceso se corta al instante', 'Access ends instantly'), d: t('Apenas se da de baja a un empleado, su sesión se cierra.', 'As soon as an employee is deactivated, their session closes.') },
      ],
    },
    {
      id: 'paulas-desserts', nombre: "Paula's Desserts", rama: 'web', estado: 'terminado', anio: '2026', forma: 'escritorio',
      img: 'paulas', alt: t("Portada de Paula's Desserts con una torre de galletas", "Paula's Desserts home page with a stack of cookies"),
      para: t('quien quiere un postre y no perderse en el menú', 'people who want dessert without getting lost in the menu'),
      problema: t('Una pastelería real necesitaba mostrar su catálogo y recibir pedidos sin complicarse.', 'A real bakery needed to show its catalog and take orders without hassle.'),
      hice: t('Conecté el catálogo de productos y refiné la interfaz: navegación clara y páginas consistentes.', 'I connected the product catalog and refined the interface: clear navigation and consistent pages.'),
      rol: t('Catálogo, UI y UX', 'Catalog, UI and UX'), equipo: t('3 personas', '3 people'), stack: 'HTML, CSS, JavaScript',
      decisiones: [
        { t: t('Dos caminos, no uno confuso', 'Two paths, not a confusing one'), d: t('Separé los productos normales de los personalizados.', 'I separated regular products from custom ones.') },
        { t: t('El pedido se ve antes de pedirlo', 'See the order before you place it'), d: t('La personalización tiene una vista previa completa.', 'Customization has a full preview.') },
      ],
    },
    {
      id: 'otter-jam', nombre: 'Otter Jam', rama: 'juegos', estado: 'terminado', anio: '2026', forma: 'juego',
      img: 'otter-jam', alt: t('Interfaz de Otter Jam: vida a la izquierda y velocímetro a la derecha', 'Otter Jam interface: health on the left and speedometer on the right'),
      para: t('quien esquiva balas y no tiene tiempo de leer', 'players dodging bullets with no time to read'),
      problema: t('En pleno combate, la vida, la velocidad y el combo se tienen que entender de reojo.', 'In the middle of a fight, health, speed and combo must be understood at a glance.'),
      hice: t('Diseñé y programé la interfaz del juego: barras, velocímetro, pausa, dificultad y título.', 'I designed and built the game interface: bars, speedometer, pause, difficulty and title screens.'),
      rol: t('Diseño y desarrollo de UI/UX', 'UI/UX design and development'), equipo: t('4 personas', '4 people'), stack: 'Godot',
      decisiones: [
        { t: t('El golpe se siente en la interfaz', 'The interface feels the hit'), d: t('Las barras tiemblan cuando te dan.', 'The bars shake when you get hit.') },
        { t: t('La velocidad es un velocímetro', 'Speed is a speedometer'), d: t('Se lee por la posición y el color, sin mirar el número.', 'You read it by position and color, without looking at the number.') },
      ],
    },
    {
      id: 'terraquake', nombre: 'TerraQuake', rama: 'apps', estado: 'terminado', anio: '2026', forma: 'movil',
      img: null, alt: t('', ''),
      para: t('quien sintió un temblor y quiere saber dónde fue', 'people who felt a tremor and want to know where'),
      problema: t('Los datos sísmicos son públicos, pero cuesta leerlos en el celular.', 'Seismic data is public, but hard to read on a phone.'),
      hice: t('Construí la capa de datos y el manejo de estado. La interfaz la hizo Paula Caicedo.', 'I built the data layer and state management. Paula Caicedo made the interface.'),
      rol: t('Datos y estado de la app', 'Data and app state'), equipo: t('2 personas, con Paula Caicedo', '2 people, with Paula Caicedo'), stack: 'Flutter, BLoC, SQLite',
      decisiones: [
        { t: t('Alertas por magnitud', 'Alerts by magnitude'), d: t('Cada persona elige desde qué intensidad quiere enterarse.', 'Each person chooses the magnitude they want to hear about.') },
      ],
    },
  ];

  const textos = {
    proyectos: t('Proyectos', 'Work'), sobre: t('Sobre mí', 'About'), escribeme: t('Escríbeme', 'Contact me'), cv: t('Descargar CV', 'Download CV'),
    todas: t('Todo', 'All'), apps: t('Apps', 'Apps'), web: t('Web', 'Web'), juegos: t('Juegos', 'Games'),
    progreso: t('En progreso', 'In progress'), terminado: t('Terminado', 'Finished'),
    problema: t('El problema', 'The problem'), hice: t('Lo que hice', 'What I did'), decisiones: t('Decisiones', 'Decisions'),
    rol: t('Rol', 'Role'), equipo: t('Equipo', 'Team'), anio: t('Año', 'Year'), estado: t('Estado', 'Status'), stack: t('Hecho con', 'Built with'), rama: t('Rama', 'Field'),
    ver: t('Ver el caso', 'View case'), volver: t('Todos los proyectos', 'All work'), siguiente: t('Siguiente', 'Next'), para: t('Para', 'For'),
    sinCaptura: t('Todavía no hay capturas de este proyecto.', 'No screenshots of this project yet.'),
    bio1: t('Estudio Ingeniería en Ciencias de la Computación en la USFQ, en Ecuador. Programo porque me gusta construir cosas. Diseño porque no basta con que un sistema funcione: también importa cómo se siente usarlo.', 'I study Computer Science at USFQ, in Ecuador. I code because I like building things. I design because it is not enough for a system to work: how it feels to use it matters too.'),
    bio2: t('Yo defino el problema, el diseño y las decisiones. Uso IA para construir más rápido.', 'I define the problem, the design and the decisions. I use AI to build faster.'),
    hobbies: t('Hobbies', 'Hobbies'), foto: t('Fotografía', 'Photography'), dj: t('DJ', 'DJ'),
    fotoVacio: t('Pronto: Pasajero, mi serie sobre carreteras.', 'Coming soon: Pasajero, my series about roads.'),
    djVacio: t('Todavía no hay sets publicados.', 'No sets published yet.'),
    contactoT: t('Cuéntame qué necesitas', 'Tell me what you need'), contactoS: t('Busco un equipo donde diseñar y programar. También tomo proyectos freelance.', 'I am looking for a team where I can design and code. I also take freelance projects.'),
    nombre: t('Tu nombre', 'Your name'), correo: t('Tu correo', 'Your email'), mensaje: t('Tu mensaje', 'Your message'),
    enviar: t('Enviar mensaje', 'Send message'), enviando: t('Enviando…', 'Sending…'),
    eNombre: t('Escribe tu nombre para saber cómo llamarte.', 'Write your name so I know what to call you.'), eCorreo: t('Revisa el correo: le falta algo, como en ana@empresa.com.', 'Check the email: something is missing, as in ana@company.com.'), eMensaje: t('Cuéntame algo, aunque sea una línea.', 'Tell me something, even one line.'),
    okT: t('Mensaje enviado', 'Message sent'), okS: t('Gracias por escribir. Te respondo a ese correo.', 'Thanks for writing. I will reply to that email.'), otro: t('Escribir otro', 'Write another'),
    falloT: t('No se pudo enviar', 'It could not be sent'), falloS: t('Tu mensaje sigue aquí. Inténtalo otra vez o escríbeme por correo.', 'Your message is still here. Try again or email me.'), reintentar: t('Reintentar', 'Try again'),
    cvAviso: t('Aquí se descargará el CV. Falta el archivo.', 'The CV will download here. The file is missing.'),
    claro: t('Usar tema claro', 'Use light theme'), oscuro: t('Usar tema oscuro', 'Use dark theme'), idioma: t('Switch to English', 'Cambiar a español'), otroIdioma: t('EN', 'ES'),
  };

  const params = new URLSearchParams(location.search);
  if (params.has('solo')) document.documentElement.classList.add('solo');
  const estado = { lang: params.get('lang') || 'es', tema: params.get('tema') || '', rama: 'todas', activo: 'medibase' };
  const L = (o) => o[estado.lang];
  const T = (k) => L(textos[k]);
  const ruta = () => { const m = location.hash.match(/^#\/(\w+)\/?([\w-]*)/); return m ? { vista: m[1], id: m[2] } : { vista: 'inicio' }; };
  const visibles = () => proyectos.filter((p) => estado.rama === 'todas' || p.rama === estado.rama);

  const imagen = (p, { movil = false, clase = '' } = {}) => {
    const src = movil && p.imgMovil ? p.imgMovil : p.img;
    return src
      ? `<img class="${clase}" src="img/${src}.webp" alt="${L(p.alt).replace(/"/g, '&quot;')}">`
      : `<div class="sin-captura ${clase}"><p>${T('sinCaptura')}</p></div>`;
  };
  const etiqueta = (p) => `<span class="estado estado-${p.estado}"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">${p.estado === 'progreso' ? '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 2a6 6 0 0 1 0 12z" fill="currentColor"/>' : '<path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2"/>'}</svg>${T(p.estado)}</span>`;
  const ficha = (p, claves = ['rol', 'equipo', 'anio', 'estado', 'stack']) => `<dl class="ficha">${claves.map((k) => `<div><dt>${T(k)}</dt><dd>${k === 'estado' ? etiqueta(p) : k === 'rama' ? T(p.rama) : k === 'anio' || k === 'stack' ? p[k] : L(p[k])}</dd></div>`).join('')}</dl>`;
  const filtros = () => `<div class="filtros" role="group" aria-label="${T('rama')}">${['todas', 'apps', 'web', 'juegos'].map((r) => `<button type="button" id="f-${r}" data-rama="${r}" aria-pressed="${estado.rama === r}">${T(r)}</button>`).join('')}</div>`;
  const controles = (conTema) => `<div class="controles"><button type="button" id="b-idioma" data-accion="idioma" aria-label="${T('idioma')}">${T('otroIdioma')}</button>${conTema ? `<button type="button" id="b-tema" data-accion="tema" aria-label="${T(estado.tema === 'oscuro' ? 'claro' : 'oscuro')}"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor"/></svg></button>` : ''}</div>`;
  const cv = (clase = 'boton') => `<button type="button" class="${clase}" data-accion="cv">${T('cv')}</button>`;

  // e: reposo | errores | enviando | enviado | fallo
  const formulario = (e = 'reposo', sufijo = '') => {
    if (e === 'enviado') return `<div class="mensaje ok" role="status"><h3>${T('okT')}</h3><p>${T('okS')}</p><button type="button" class="boton secundario" data-accion="otro">${T('otro')}</button></div>`;
    const err = e === 'errores';
    const lleno = e === 'enviando' || e === 'fallo';
    const campo = (k, tipo, valor, auto) => {
      const id = `${k}${sufijo}`, malo = err && k !== 'nombre';
      const attrs = `id="${id}" name="${k}" ${malo ? `aria-invalid="true" aria-describedby="${id}-e"` : ''} ${e === 'enviando' ? 'disabled' : ''}`;
      const val = lleno || (err && k !== 'mensaje') ? (err && k === 'correo' ? 'ana@' : valor) : '';
      return `<div class="campo"><label for="${id}">${T(k)}</label>${tipo === 'area' ? `<textarea rows="4" ${attrs}>${val}</textarea>` : `<input type="${tipo}" autocomplete="${auto}" value="${val}" ${attrs}>`}<p class="error" id="${id}-e" ${malo ? '' : 'hidden'}>${T('e' + k[0].toUpperCase() + k.slice(1))}</p></div>`;
    };
    return `<form class="formulario" novalidate>${e === 'fallo' ? `<div class="mensaje fallo" role="alert"><h3>${T('falloT')}</h3><p>${T('falloS')} <a href="mailto:milo18113@gmail.com">milo18113@gmail.com</a></p></div>` : ''}
      ${campo('nombre', 'text', 'Ana Torres', 'name')}${campo('correo', 'email', 'ana@empresa.com', 'email')}${campo('mensaje', 'area', L(t('Hola, Emilio. Buscamos a alguien para rediseñar nuestra app.', 'Hi Emilio. We are looking for someone to redesign our app.')))}
      <button type="submit" class="boton" ${e === 'enviando' ? 'disabled' : ''}>${T(e === 'enviando' ? 'enviando' : e === 'fallo' ? 'reintentar' : 'enviar')}</button></form>`;
  };

  const decisiones = (p) => `<ol class="decisiones">${p.decisiones.map((d, i) => `<li data-punto="${i}"><h3>${L(d.t)}</h3><p>${L(d.d)}</p></li>`).join('')}</ol>`;
  const siguiente = (p) => proyectos[(proyectos.indexOf(p) + 1) % proyectos.length];
  const caso = (p, figura) => `<article class="caso">
      <a class="volver" href="#/proyectos">← ${T('volver')}</a>
      <header><h1 tabindex="-1">${p.nombre}</h1><p class="para">${T('para')} ${L(p.para)}.</p></header>
      ${ficha(p)}
      ${p.aviso ? `<p class="aviso">${L(p.aviso)}</p>` : ''}
      <div class="figura">${figura || imagen(p)}</div>
      <section><h2>${T('problema')}</h2><p>${L(p.problema)}</p></section>
      <section><h2>${T('hice')}</h2><p>${L(p.hice)}</p></section>
      <section class="ancha"><h2>${T('decisiones')}</h2>${decisiones(p)}</section>
      <a class="siguiente" href="#/proyecto/${siguiente(p).id}"><span>${T('siguiente')}</span><strong>${siguiente(p).nombre}</strong></a>
    </article>`;

  let toast;
  const avisar = (texto) => { toast?.remove(); toast = document.createElement('p'); toast.className = 'toast'; toast.setAttribute('role', 'status'); document.querySelector('#producto').append(toast); toast.textContent = texto; setTimeout(() => toast?.remove(), 3500); };

  const iniciar = ({ inicio, casoDe, tema, despues, muestraEstados = true }) => {
    const raiz = document.querySelector('#producto');
    if (!estado.tema) estado.tema = tema || 'claro';
    const pintar = (motivo) => {
      const foco = document.activeElement?.id;
      const r = ruta();
      const p = r.vista === 'proyecto' && proyectos.find((x) => x.id === r.id);
      document.documentElement.lang = estado.lang;
      document.querySelectorAll('.product').forEach((n) => { n.dataset.tema = estado.tema; });
      raiz.innerHTML = p ? casoDe(p) : inicio();
      if (muestraEstados && motivo !== 'filtro') document.querySelectorAll('[data-form]').forEach((n, i) => { n.innerHTML = formulario(n.dataset.form, `-m${i}`); });
      despues?.(p);
      if (motivo === 'ruta') {
        // Dentro del marco de teléfono, scrollIntoView movería también la página que lo contiene
        const ir = (n) => scrollTo(0, n.getBoundingClientRect().top + scrollY);
        if (p) { ir(raiz); raiz.querySelector('h1')?.focus({ preventScroll: true }); }
        else ir(raiz.querySelector(`#s-${r.vista}`) || raiz);
      } else if (foco) document.getElementById(foco)?.focus({ preventScroll: true });
    };
    addEventListener('hashchange', () => pintar('ruta'));
    raiz.addEventListener('click', (ev) => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.rama) { estado.rama = b.dataset.rama; const v = visibles(); if (!v.some((p) => p.id === estado.activo)) estado.activo = v[0].id; pintar('filtro'); }
      if (b.dataset.accion === 'idioma') { estado.lang = estado.lang === 'es' ? 'en' : 'es'; pintar(); }
      if (b.dataset.accion === 'tema') { estado.tema = estado.tema === 'oscuro' ? 'claro' : 'oscuro'; pintar(); }
      if (b.dataset.accion === 'cv') avisar(T('cvAviso'));
      if (b.dataset.accion === 'otro') { b.closest('[data-contacto]').innerHTML = formulario(); raiz.querySelector('#nombre').focus(); }
    });
    raiz.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const f = ev.target, malo = { nombre: !f.nombre.value.trim(), correo: !/^\S+@\S+\.\S+$/.test(f.correo.value), mensaje: !f.mensaje.value.trim() };
      Object.entries(malo).forEach(([k, v]) => { const c = f.elements[k], e = f.querySelector(`#${k}-e`); e.hidden = !v; if (v) { c.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-describedby', e.id); } else { c.removeAttribute('aria-invalid'); c.removeAttribute('aria-describedby'); } });
      const primero = Object.keys(malo).find((k) => malo[k]);
      if (primero) return f.elements[primero].focus();
      const b = f.querySelector('[type=submit]'); b.disabled = true; b.textContent = T('enviando');
      // El prototipo no envía nada: solo muestra la secuencia
      setTimeout(() => { const c = f.closest('[data-contacto]'); if (c) c.innerHTML = formulario('enviado'); }, 900);
    });
    pintar(location.hash ? 'ruta' : '');
    window.repintar = pintar;
  };

  window.P = { proyectos, estado, L, T, visibles, imagen, etiqueta, ficha, filtros, controles, cv, formulario, decisiones, caso, siguiente, iniciar };
})();
