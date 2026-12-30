/* Los cuatro colores de cada paleta comparten luminosidad (OKLCH), por eso contrastan poco entre sí.
   Contraste WCAG: sobre negro 6.9 a 8.4; sobre blanco 3.7 a 4.6, así que ahí el texto pequeño va en negro. */
const PALETAS = {
  coral: { n: 'Morado a coral', negro: ['#B17EFF', '#FF3CD7', '#FF5D87', '#FF6745'], blanco: ['#9C44FF', '#D803B5', '#EA0164', '#E43500'] },
  agua: { n: 'Azul a verde agua', negro: ['#968CFF', '#5C9EFF', '#05AEDC', '#07B89E'], blanco: ['#795FFE', '#0979FE', '#098DB2', '#039580'] },
  frambuesa: { n: 'Frambuesa a naranja', negro: ['#FF4FB2', '#FF5F79', '#FE6837', '#FF9327'], blanco: ['#E10195', '#EC0053', '#DB4501', '#C46000'] },
  bases: { n: 'Tus colores base', negro: ['#5C9EFF', '#B77BFF', '#FF5D87', '#07B89E'], blanco: ['#0979FE', '#A33CFE', '#EA0164', '#039580'] },
};
