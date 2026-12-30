# Handoff: nuevas direcciones para el portafolio

**Fecha:** 2026-12-29 · **Para:** la sesión que diseñe las próximas direcciones · **Fase:** 2 de `/flujo-diseno-frontend:flujo-diseno-frontend`

## 1. Instrucciones nuevas de Emilio

> _Pendiente: Emilio las pega aquí o en el chat._

Si contradicen algo de este documento, ganan ellas. La única excepción es la sección 5 (contenido y privacidad), que solo cambia si Emilio lo dice de forma expresa. Si no hay instrucciones ni aquí ni en el chat, pídelas antes de diseñar.

## 2. Qué hay que hacer

Direcciones nuevas para el portafolio de Emilio Puga (firma: Emilio P., apodo: Milo), en HTML navegable. Son tres, salvo que las instrucciones digan otro número.

El portafolio debe mostrar su habilidad técnica, de diseño, de interacción y de comunicación. Tiene que ser creativo, elegante, técnico e icónico.

**Orden de trabajo:**

1. Lee [brief.md](brief.md) y [restricciones.md](restricciones.md), y mira las imágenes de `referencias/conceptos/`.
2. **Antes de construir**, muéstrale a Emilio cada concepto en pocas líneas con su propuesta de tipografía y color a la vista, no solo descrita. Espera su respuesta.
3. Construye las que apruebe, con datos reales.
4. Compruébalas (sección 8) y preséntalas. La elección es de Emilio.

El paso 2 existe porque la primera ronda se hizo sin consultarle letras ni colores, y la rechazó.

## 3. Qué pasó con la primera ronda

| # | Dirección | Idea |
| --- | --- | --- |
| 1 | Para quién | El portafolio es una oración, «Diseño y programo para…», y cada persona lleva a un proyecto |
| 2 | Lo que hay detrás | Capturas con puntos numerados que explican cada decisión |
| 3 | Un marco | Un marco central toma la forma de cada producto y se cambia con un riel |

Emilio las rechazó: «están bien feas y genéricas, no me consultaste sobre colores ni tipografías ni nada». Después eligió la 3 como base para un laboratorio de letra y color, pero **no la ha aprobado como dirección final**.

Úsalas para saber qué no repetir. Una dirección nueva debe tener otro concepto, otra composición y otra forma de navegar; cambiar colores o letras sobre una anterior no cuenta.

## 4. Lo que Emilio ya dijo

**Color**

- El fondo es blanco o negro, y los colores aparecen encima.
- Paletas de 4 colores, con versión clara y oscura.
- Quiere más pop y menos contraste entre los colores de la paleta.
- Sus colores base: `#1A50AD`, `#6B23AD`, `#064F6E`, `#D7255E` y `#30A090`. Antes entregó tres paletas, en `referencias/paletas/`.

**Ojo con el brief:** pide «un solo acento que aparece poco». Lo del color es posterior y va en otra dirección, así que manda esta sección. Si importa para tu concepto, confírmalo con él.

**Personalidad:** empático, elegante y preciso. El brief explica qué significa cada una en la interfaz.

**Referente: Krea**, como metáfora. Se toma la consistencia, la profundidad en pocas capas y la fluidez al navegar. No se toma el aspecto de software, lo impersonal ni la estética de IA.

**Visitantes:** reclutadores de empresas grandes de tecnología (tipo Apple) y clientes freelance de fuera de Ecuador. En un minuto deben entender quién es, y poder descargar el CV, escribirle o profundizar en un caso.

**Estructura**

- Ramas principales: Apps, Web y Juegos.
- Fotografía (*Pasajero*) y DJ van en Sobre mí › Hobbies, y se trabajan después.
- Todo en español e inglés.

**Sin decidir:** tipografía, paleta final, composición, navegación, movimiento, monograma y si habrá selector de tema. Vue es la opción prevista para el sitio, pero no afecta esta fase.

## 5. Contenido y privacidad

- Solo datos reales: nada de métricas, logos ni testimonios inventados.
- **MediBase:** nunca datos de pacientes, y la doctora no se nombra sin su permiso. No abras `historias-clinicas/privado/`. Las capturas actuales usan pacientes ficticios.
- **Profesor GO:** los retratos son de profesores reales. Publicarlos requiere su permiso.
- **Profesor GO y Otter Jam:** Emilio hizo UI/UX y programación, no el estilo de arte.
- **TerraQuake:** la interfaz la hizo Paula Caicedo; Emilio hizo datos y estado.
- En los proyectos de equipo, di qué hizo Emilio y da crédito a los demás.
- La IA se menciona en una frase dentro del proceso, no como titular.

La tabla completa de proyectos y roles está en [restricciones.md](restricciones.md). La lista final todavía no está confirmada.

## 6. Qué puedes reutilizar

| Recurso | Dónde | Nota |
| --- | --- | --- |
| Textos de los 7 proyectos, ES y EN | `direcciones/comun.js` | Emilio aún no valida la redacción |
| Capturas y retratos | `direcciones/img/` | No hay capturas de TerraQuake |
| Fotos originales | `fotos/` | En todas lleva lentes oscuros |
| Reset y marco de presentación | `direcciones/base.css` | `.tile-frame` presenta la dirección; `.product` es el sitio |
| 27 tipografías con licencia libre | `labs/tipografia-color/fonts/` y `fuentes.css` | Las familias se llaman `Lab <Nombre>` |
| 20 paletas en claro y oscuro | `labs/tipografia-color/paletas.js` | Salen de sus cinco colores base |

El laboratorio sirve para probar letras y paletas, pero siempre sobre la dirección 3. Tómalo como catálogo, no como punto de partida del diseño.

`comun.js` expone `window.P`. `P.iniciar({ inicio, casoDe, tema, despues, muestraEstados })` pinta la página y maneja rutas (`#/proyecto/medibase`, `#/sobre`), idioma, tema y formulario. Si tu concepto pide otra estructura, usa solo `P.proyectos` y escribe lo demás. Con `?solo=1` se ve el producto sin el marco de presentación.

## 7. Qué entregar

- Un archivo por dirección en `direcciones/`, desde `direccion-4-<slug>.html`.
- Cada una navegable: inicio, un caso completo, Sobre mí y contacto, en computadora y celular.
- Los estados del formulario (con errores, enviando, fallido y enviado) y un estado vacío.
- Fuentes autoalojadas con su licencia, sin CDN.
- Lo que no venga de Emilio va marcado como `[SUPUESTO]`, con su razón.

**No modifiques** las direcciones 1 a 3, el laboratorio, `base.css` ni `comun.js`: las direcciones anteriores y el laboratorio dependen de ellos. Si necesitas otra versión, crea un archivo nuevo.

## 8. Cómo verlas y comprobarlas

El panel no carga scripts ni fuentes desde `file://`. Usa la configuración `direcciones` de `.claude/launch.json`, que sirve `docs/diseno` en el puerto 4630. Por ejemplo: `http://localhost:4630/direcciones/direccion-3-un-marco.html`.

Antes de presentarlas, comprueba:

- 320, 360, 390 y 1280 px, sin scroll horizontal;
- contraste WCAG: 4.5:1 en texto; 3:1 en texto grande, iconos, bordes de control y foco;
- recorrido completo con teclado y foco visible;
- áreas táctiles de 44 px o más;
- movimiento reducido;
- español e inglés, con los nombres largos («Interact2Hack», «Paula's Desserts»).

Míralas también en capturas. La primera ronda pasó las comprobaciones técnicas y aun así a Emilio le pareció fea: pasar las pruebas no significa que el diseño esté bien.

## 9. Cómo trabajar con Emilio

- En español, breve y directo.
- No hagas commits ni push, ni los sugieras. Los hace él.
- Brief, elección y triage los decide él.
- Consúltale letra y color con opciones que pueda ver.

## 10. Falta de su parte

CV, capturas de TerraQuake y del panel de Carlitos Co, una foto con los ojos visibles, el estado real de Interact2Hack y Profesor GO, y su visto bueno a los textos. Nada de esto impide empezar.
