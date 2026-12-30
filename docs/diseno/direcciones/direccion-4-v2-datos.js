/* Datos de la versión 2. comun.js es compartido con las direcciones 1 a 3 y no se toca: aquí se corrige y se agrega.
   Fuentes: lo que contó Emilio el 2026-12-30, los README de cada repositorio, el informe de Minesweeper y su CV. */
(() => {
  const t = (es, en) => ({ es, en });
  const git = 'https://github.com/Milo18113/';
  const cambia = (id, datos) => Object.assign(P.proyectos.find((p) => p.id === id), datos);

  cambia('medibase', { resultado: t('Probé el prototipo con la doctora. La app sigue en desarrollo.', 'I tested the prototype with the doctor. The app is still in development.') });
  cambia('interact2hack', { estado: 'terminado', resultado: t('Fue un proyecto de clase. El recorrido se aprobó en la demo de diciembre de 2026. El profesor no nos dijo si lo van a usar.', 'It was a class project. The flow was approved in the December 2026 demo. The professor never told us whether they will use it.') });
  cambia('profesor-go', {
    estado: 'terminado',
    problema: t('En una feria universitaria hay que encontrar a cada profesor en persona, escanear su código QR y ganar un minijuego.', 'At a university fair, you find each professor in person, scan their QR code and win a minigame.'),
    credito: t('Diseñé la interfaz. El estilo de arte no es mío.', 'I designed the interface. The art style is not mine.'),
    resultado: t('Lo lanzamos en beta e invitamos a los profesores a participar con su código QR. Se inscribieron cinco. Para mí fue un fracaso.', 'We launched it in beta and invited professors to join with their QR code. Five signed up. I consider it a failure.'),
  });
  cambia('carlitos-co', { resultado: t('Fue el proyecto final de Base de Datos y quedó terminado.', 'It was the final project for a Databases class, and we finished it.') });
  cambia('paulas-desserts', {
    problema: t('Una amiga con un emprendimiento de postres necesitaba mostrar su catálogo y recibir pedidos sin complicarse.', 'A friend with a dessert business needed to show her catalog and take orders without hassle.'),
    resultado: t('Fue un proyecto de clase. Hasta donde sé, hoy no se usa: el emprendimiento no lo necesitaba.', 'It was a class project. As far as I know, it is not in use today: the business did not need it.'),
  });
  cambia('otter-jam', { credito: t('Diseñé la interfaz. El estilo de arte no es mío.', 'I designed the interface. The art style is not mine.'), resultado: t('Ganó el primer lugar en Videojuegos en Interact2Hack.', 'It won first place in Video Games at Interact2Hack.') });
  cambia('terraquake', { credito: t('Interfaz de Paula Caicedo.', 'Interface by Paula Caicedo.'), resultado: t('La app quedó terminada.', 'We finished the app.') });

  P.proyectos.push(
    {
      id: 'unions', nombre: 'Unions', rama: 'web', estado: 'terminado', anio: '2026', forma: 'escritorio',
      para: t('quien tiene su música repartida en varias playlists', 'people whose music is spread across several playlists'),
      problema: t('Si juntas varias playlists de Spotify a mano, la copia queda vieja apenas cambia una.', 'If you merge Spotify playlists by hand, the copy is outdated as soon as one of them changes.'),
      // [SUPUESTO] Todos los commits figuran a nombre de Claude: se dice, y no se usa como prueba de Código
      hice: t('Definí qué hace, cómo se usa y qué pasa cuando algo falla. El código lo escribí con Claude.', 'I defined what it does, how you use it and what happens when something fails. I wrote the code with Claude.'),
      rol: t('Idea, producto y diseño', 'Idea, product and design'), equipo: t('Individual', 'Solo'), stack: 'Vue, Python, GitHub Actions',
      decisiones: [
        { t: t('Sin servidor', 'No server'), d: t('Corre en tu propio repositorio. Tus datos se quedan contigo y no pagas nada.', 'It runs in your own repository. Your data stays with you and there is nothing to pay.') },
        { t: t('Avisa solo si te necesita', 'It only calls when it needs you'), d: t('Si todo va bien, no te escribe.', 'If everything works, it stays quiet.') },
        { t: t('No borra por error', 'It never deletes by mistake'), d: t('Si una playlist desaparece, sus canciones se quedan hasta que decidas.', 'If a playlist disappears, its songs stay until you decide.') },
      ],
      resultado: t('Está publicada y cualquiera puede crear su propia copia. La mía se llama My Unions.', 'It is live and anyone can create their own copy. Mine is called My Unions.'),
      enlaces: { web: 'https://milo18113.github.io/unions/', github: `${git}unions` },
    },
    {
      id: 'minesweeper', nombre: 'Minesweeper MARIE', rama: 'juegos', estado: 'terminado', anio: '2026', forma: 'juego',
      para: t('quien juega buscaminas en una pantalla de 16 por 16 píxeles', 'people playing minesweeper on a 16 by 16 pixel screen'),
      problema: t('MARIE es un lenguaje ensamblador para aprender. No sabe multiplicar, y cada píxel es una dirección de memoria.', 'MARIE is an assembly language for learning. It cannot multiply, and every pixel is a memory address.'),
      hice: t('Programé la parte visual: cómo se dibujan los números, las banderas y el final de la partida.', 'I programmed the visual side: how numbers, flags and the end of the game are drawn.'),
      rol: t('Lógica de pantalla', 'Display logic'), equipo: t('3 personas, con Eduardo Cedeño y Jorge Marcillo', '3 people, with Eduardo Cedeño and Jorge Marcillo'), stack: t('Ensamblador MARIE, Python', 'MARIE assembly, Python').es,
      decisiones: [
        { t: t('Cada píxel es una casilla', 'Every pixel is a square'), d: t('No cabe un número en un píxel, así que el color dice cuántas minas hay cerca.', 'A number does not fit in one pixel, so its color says how many mines are near.') },
        { t: t('El final se ve de golpe', 'You see the ending at once'), d: t('Toda la pantalla se pinta de verde si ganas y de rojo si pierdes.', 'The whole screen turns green if you win and red if you lose.') },
      ],
      resultado: t('Fue un proyecto de clase y se juega completo, desde la primera casilla hasta ganar o perder.', 'It was a class project, and you can play it all the way from the first square to winning or losing.'),
      enlaces: { github: `${git}minesweeper-marie` },
    },
  );

  P.menores = [
    { nombre: 'Cartelera Personal', d: t('Guarda las películas y series que quieres ver y te dice cuáles caben en tu noche. React y Supabase.', 'Keeps the movies and shows you want to watch and tells you which ones fit in your evening. React and Supabase.'), enlaces: { web: 'https://cartelera-personal-brown.vercel.app', github: `${git}cartelera-personal` } },
    { nombre: 'Wordle Solver', d: t('Resuelve Wordle con tres estrategias: fuerza bruta, azar y predicción de palabras. Python.', 'Solves Wordle with three strategies: brute force, random and word prediction. Python.'), enlaces: { github: `${git}wordle-solver` } },
  ];
  P.skills = [
    { nombre: 'Tutor y apoyo directo', d: t('Explica un tema o da pistas por niveles, sin resolverte el ejercicio.', 'Explains a topic or gives hints in levels, without solving the exercise for you.'), enlaces: { github: `${git}tutor-y-apoyo-directo` } },
    { nombre: t('Flujo de diseño', 'Design flow'), d: t('Lleva un proyecto del brief a un sistema de diseño comprobable. Así hice este portafolio.', 'Takes a project from brief to a verifiable design system. I made this portfolio with it.') },
    { nombre: t('Tiempo estimado', 'Time estimate'), d: t('Calcula cuánto tardará una tarea, la cronometra y afina el siguiente cálculo.', 'Estimates how long a task will take, times it and improves the next estimate.') },
    { nombre: 'TickTick', d: t('Convierte lo que digo en tareas con lista, fecha y etiqueta.', 'Turns what I say into tasks with a list, date and tag.') },
    { nombre: 'Beep', d: t('Suena cuando el agente termina.', 'Makes a sound when the agent is done.') },
  ];
  P.redes = { linkedin: 'https://www.linkedin.com/in/emilio-puga-989a2534b/', github: 'https://github.com/Milo18113', correo: 'mailto:milo18113@gmail.com' };
})();
