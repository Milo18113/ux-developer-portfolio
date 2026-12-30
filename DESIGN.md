# DESIGN.md · Portafolio de Emilio Puga

**Versión:** 0.1 · **Fecha:** 2026-12-30 · **Estado:** borrador, falta la aprobación de Emilio

## 1. Cómo se usa este archivo

- **Decide** cómo se ve y se comporta el sitio: color, letra, espacio, movimiento, componentes y accesibilidad.
- **No decide** los textos ni los datos de los proyectos. Los límites sobre qué se puede publicar están en `docs/diseno/restricciones.md` y mandan sobre este archivo.
- **Referencia visual:** `docs/diseno/direcciones/direccion-4-cables-v2.html`. Si no coincide con este archivo, gana este archivo.
- **Para cambiarlo:** se edita aquí y en el archivo de tokens en el mismo cambio, y se anota en la sección 11.
- `[SUPUESTO]` marca lo que Emilio todavía no aprobó. `H-xx` cita `docs/diseno/criticas/04-hallazgos.md`.

## 2. Brief

| Palabra | Cómo se nota |
| --- | --- |
| **Empático** | Cada proyecto abre con quién lo usa y qué problema tenía. Español e inglés, teclado, celular y movimiento reducido desde el inicio. Voz en primera persona. |
| **Elegante** | Mucho aire y una idea por pantalla. Blanco, negro y cuatro colores vecinos, uno por habilidad. La tipografía grande hace el trabajo de la decoración. |
| **Preciso** | Líneas finas que organizan. Rol, equipo, año y estado siempre en el mismo lugar. Cada hover, foco y clic responde de inmediato. |

**Referente:** Krea, como metáfora: consistente, profundo y sin mostrar todo de una. No se toma su aspecto de software.
**Visitantes:** reclutador con un minuto en su laptop, cliente freelance en el celular, líder de diseño antes de una entrevista. El detalle está en `docs/diseno/brief.md`.

## 3. Principios

1. **Todo es el mismo cable.** Títulos, pestañas, lista, campos y errores se hacen con una línea que cambia de forma.
2. **El color es una habilidad.** Si algo no es una habilidad, va en blanco, negro o gris.
3. **La habilidad primero, el proyecto como prueba.** Ninguna habilidad se afirma sin un proyecto que la muestre.
4. **Se cuenta lo que pasó.** También cuando no funcionó o no se sabe.
5. **Nunca solo color.** Cada color va con su nombre o su ícono.
6. **El movimiento muestra una relación.** Dibuja, conecta o responde; no decora.
7. **Nada se mueve sin permiso.** Lo que se anima solo se puede pausar.

## 4. Decisiones

| Decisión | Por qué |
| --- | --- |
| Cuatro cables salen de una raíz, pasan detrás de la foto y terminan en una habilidad | Es la idea que Emilio eligió: una persona, cuatro habilidades conectadas |
| Los íconos se dibujan con el mismo trazo del cable, sin soltarlo | Une el lado técnico y el de diseño en un gesto |
| El nombre grande vive en la portada; al salir de la pantalla aparece chico arriba a la izquierda | Lo pidió Emilio. Evita repetir el nombre y deja siempre un camino al inicio |
| «Sistemas lógicos. Diseño humano.» en la portada | La eligió Emilio (H-01) |
| Las ramas ocupan el 72 % del alto disponible y se apoyan abajo | Lo eligió Emilio con un control de prueba |
| Los ejemplos abren su caso y no se repiten abajo | H-04 |
| Filtros, menú, «Siguiente» y hobbies sin color | H-05 |
| Cada caso tiene «Qué pasó» | H-03 |
| Proyectos pequeños y skills en su propio bloque, con enlace directo y sin caso | Lo pidió Emilio. No compiten con los casos completos |
| Unions no se muestra como prueba de Código `[SUPUESTO]` | Todos sus commits figuran a nombre de Claude |

## 5. Tokens

### Color

| Token | Oscuro (inicial) | Claro | Uso |
| --- | --- | --- | --- |
| `--color-fondo` | `#000000` | `#FFFFFF` | Fondo |
| `--color-texto` | `#FFFFFF` | `#000000` | Texto, acción principal y foco |
| `--color-texto-suave` | `#A8A8AE` | `#5B5B61` | Texto secundario |
| `--color-control` | `#77777E` | `#82828A` | Bordes de control y cables sin habilidad |
| `--color-superficie` | `#36363A` | `#D3D3D7` | Espacio de imagen, botón deshabilitado |
| `--color-accion` | `#FFFFFF` | `#000000` | Relleno del botón principal |
| `--color-sobre-accion` | `#000000` | `#FFFFFF` | Texto sobre la acción |
| `--color-foco` | `#FFFFFF` | `#000000` | Contorno de foco |
| `--color-diseno` | `#968CFF` | `#795FFE` | Cable de Diseño |
| `--color-interaccion` | `#5C9EFF` | `#0979FE` | Cable de Interacción |
| `--color-codigo` | `#05AEDC` | `#098DB2` | Cable de Código |
| `--color-comunicacion` | `#07B89E` | `#039580` | Cable de Comunicación, Contacto y sus campos |

**Estados del producto.** Ninguno usa color propio: se distinguen por texto e ícono.

| Token | Valor | Texto e ícono |
| --- | --- | --- |
| `--color-estado-progreso` | igual a texto | «En progreso», círculo medio lleno |
| `--color-estado-terminado` | igual a texto | «Terminado», visto |
| `--color-error` | igual a texto | Mensaje que dice cómo arreglarlo, signo de exclamación y línea doblada |

### Tipografía

- **Títulos:** Syne 700, espacio entre letras −0.035em, alto de línea 1. Respaldo: `system-ui, sans-serif`.
- **Lectura:** Familjen Grotesk 400 a 700. Respaldo: `system-ui, sans-serif`. `[SUPUESTO]` Comparte los remates planos de Syne y se lee bien en tamaños chicos.
- Autoalojadas en `woff2`, precargadas. Todo en `rem`, para respetar el tamaño de letra de cada persona (H-21).

| Token | Tamaño | Uso |
| --- | --- | --- |
| `--texto-portada` | 9.24vw, máximo 8.3125rem; en celular llena el ancho | Nombre en la portada |
| `--texto-caso` | clamp(2.875rem, 9.9vw, 9rem) | Título de un caso |
| `--texto-seccion` | clamp(2.625rem, 6vw, 5rem) | Títulos de sección, «Siguiente» |
| `--texto-proyecto` | 2.25rem | Nombre en la lista |
| `--texto-rama` | clamp(1.5rem, 2.64vw, 2.3125rem) | Ramas de la portada, habilidades de un caso |
| `--texto-marca` | 1.6875rem; 1.375rem en celular | Nombre chico de la cabecera |
| `--texto-pestana` | clamp(1.25rem, 1.76vw, 1.5625rem); 1.1875rem en celular | Selector |
| `--texto-tarjeta` | 1.4375rem | Tarjetas, proyectos pequeños |
| `--texto-subtitulo` | 1.5rem, peso 650 | Subtítulos dentro de una sección |
| `--texto-lectura` | clamp(1.25rem, 1.75vw, 1.5625rem), alto 1.45 | Párrafos principales |
| `--texto-destacado` | 1.25rem | Frase de portada, campos, decisiones |
| `--texto-base` | 1.125rem, alto 1.5 | Texto general, menú, botones |
| `--texto-nota` | 1rem | Datos, notas y nombres de los botones de ícono. Es el mínimo de lectura |

### Espacio, forma y movimiento

| Token | Valor |
| --- | --- |
| `--espacio-1` … `--espacio-8` | 4, 8, 16, 24, 32, 48, 72 y 104 px `[SUPUESTO]`: el prototipo aún usa valores intermedios; la página real se ajusta a esta escala |
| `--margen` | clamp(20px, 3.4vw, 52px); contenido hasta 1440 px |
| `--radio-imagen` | 10px |
| `--radio-boton` | 99px (cápsula) |
| `--radio-redondo` | 50% |
| `--cable` | 4.5px; 4px en celular; 3.5px en la lista; 2.5px en campos y 5.5px con foco |
| `--dur-respuesta` | 250ms (hover, foco) |
| `--dur-entrada` | 450ms (nombre de la cabecera) |
| `--dur-dibujo` | 900ms (trazo de un cable) |
| `--curva-dibujo` | cubic-bezier(.55, 0, .3, 1) |

No hay sombras. La única luz sale de los cables, del cursor y del contorno de la foto, al 30 %.

**Movimiento reducido:** los cables aparecen dibujados, la rejilla y las cuerdas quedan quietas, el botón de pausa se oculta y volver al inicio es instantáneo.

## 6. Layout

| Ancho | Qué cambia |
| --- | --- |
| Más de 1000 px | Portada en una pantalla: nombre arriba, foto al centro, ramas a la derecha. Habilidades 7/5. Lista con columnas por habilidad |
| 1000 px o menos | Una columna. Los cables rodean la foto y bajan por la derecha. El selector pasa a dos filas. La lista lleva leyenda |
| 345 px o menos | Cabecera más compacta |

**Orden:** Portada, Mis habilidades, Proyectos, Proyectos más pequeños y skills, Sobre mí, Contacto.
**Rutas:** cada habilidad y cada caso tienen su propia dirección y su propio título de página: «MediBase · Emilio Puga» (H-17).

## 7. Componentes

### Cabecera
- **Anatomía:** nombre chico, secciones, idioma y fondo. Se queda fija arriba.
- **Nombre:** está oculto mientras el grande se ve. Entra con fade cuando el grande sale de la pantalla y guarda su lugar para que nada se mueva. Lleva al inicio y pasa el foco al título. En un caso se ve siempre.
- **Sección actual:** subrayada, con `aria-current="true"`.
- **Celular:** nombre, Escríbeme y controles en la primera fila. Las secciones van en la segunda, que se esconde al bajar y vuelve al subir o al recibir el foco.
- **Orden:** el código sigue el orden que se ve en cada ancho (H-15). Lo primero es «Ir al contenido» (H-19).

### Portada
- Capas, de atrás hacia adelante: rejilla, cables, nombre, foto, botones.
- Aparece cuando ya cargaron las letras y está medida (H-13).
- A la izquierda de la foto, los cables son cuerdas: se tensan con el cursor o el dedo.
- **Pausa:** botón de 48 px junto a Descargar CV. En pausa, los puntos solo responden al cursor. Se recuerda.

### Selector
- Un solo cable dividido en tramos. El elegido dibuja su ícono.
- **Pestañas** (habilidades): con color, `role="tab"`, flechas, Inicio y Fin.
- **Filtros** (proyectos): en `--color-texto`, con `aria-pressed`.

### Ejemplo y tarjeta de proyecto
- Todo el bloque es un enlace al caso: imagen, nombre y una frase de evidencia.
- «También la usé en» muestra solo lo que no está en los ejemplos. Con más de cuatro, un botón muestra el resto y pasa el foco al primero nuevo.

### Fila de proyecto
- Nombre, para quién, y un cable que dibuja solo los íconos de las habilidades usadas. Los nombres de las habilidades van también como texto para lectores de pantalla.
- **Leyenda** en celular, porque no hay títulos de columna (H-06).

### Proyectos más pequeños
- Nombre, una frase y sus botones de ícono. Sin página propia.

### Botón
- **Principal:** relleno. **Secundario:** borde de 1.5px, que engrosa a 2.5px al pasar.
- Alto mínimo 48 px. Deshabilitado: `--color-superficie`, y el texto dice qué pasa («Enviando…»).

### Botón de ícono
- Círculo de 60 px en Contacto y de 48 px en proyectos. LinkedIn, GitHub, Gmail y «Ver en vivo».
- Al pasar o enfocar: se rellena, el ícono se dibuja y su nombre aparece debajo.
- `aria-label` con el destino. Si abre otra pestaña, lo dice.

### Campo
- La línea de abajo es un cable: engrosa y toma `--color-comunicacion` con el foco. Si hay error, se dobla.
- Etiqueta siempre visible. El error se asocia con `aria-describedby`.

### Caso
- Título, para quién, habilidades con su evidencia, imágenes, crédito, datos, problema, lo que hice, decisiones, qué pasó y siguiente.
- **Crédito:** obligatorio cuando el arte o la interfaz es de otra persona (H-10).
- **Atrás** devuelve al lugar y al enlace de donde se salió (H-07).

### Estados de pantalla

| Estado | Qué se ve |
| --- | --- |
| Proyecto que no existe | «Este proyecto no existe», una explicación y «Ver los proyectos» |
| Proyecto sin imágenes | No se publica hasta tenerlas. Los bloques grises son solo del prototipo |
| Filtro sin resultados | No ocurre: cada rama tiene al menos dos proyectos. Si llegara a pasar, se oculta la rama |
| Cargando | Los datos vienen con la página, sin indicador. La imagen reserva su espacio en `--color-superficie` |
| Imagen que no carga | Queda su espacio con el texto alternativo |
| Formulario con error | Foco al primer campo con error |
| Enviando | Botón deshabilitado y corriente por el cable |
| No se pudo enviar o sin conexión | «No se pudo enviar», el mensaje se conserva, se puede reintentar o escribir al correo |
| Enviado | «Mensaje enviado», con el foco en ese título (H-14) |

## 8. Accesibilidad

Contraste con la fórmula de WCAG 2.x.

| Par | Oscuro | Claro | Mínimo |
| --- | --- | --- | --- |
| Texto sobre fondo | 21.00 | 21.00 | 4.5 |
| Texto suave sobre fondo | 8.88 | 6.74 | 4.5 |
| Texto sobre superficie | 12.03 | 14.07 | 4.5 |
| Texto suave sobre superficie | 5.09 | 4.52 | 4.5 |
| Texto sobre acción | 21.00 | 21.00 | 4.5 |
| Control sobre fondo | 4.72 | 3.81 | 3 |
| Foco sobre fondo | 21.00 | 21.00 | 3 |
| Diseño sobre fondo | 7.49 | 4.30 | 3 |
| Interacción sobre fondo | 7.79 | 4.06 | 3 |
| Código sobre fondo | 8.09 | 3.84 | 3 |
| Comunicación sobre fondo | 8.36 | 3.74 | 3 |

**Pares prohibidos**
- Un color de habilidad como texto normal sobre blanco: no llega a 4.5.
- Un color de habilidad junto a otro sin nombre ni ícono: entre sí contrastan 1.03 a 1.06.
- `--color-control` como texto sobre blanco: 3.81.

**Foco:** contorno de 3 px en `--color-foco`, separado 4 px. En los campos lo reemplaza el cable engrosado. Los títulos que reciben foco al llegar no muestran contorno, porque no son controles.
**Áreas táctiles:** 44 px o más.
**Idioma y fondo:** se recuerdan. La primera vez, el idioma sale del navegador y el fondo es negro (H-16).

**Puntos abiertos**
- Falta probar en un celular real, con lector de pantalla y con el movimiento reducido del sistema.
- Las dos fotos llevan lentes oscuros. Se cambia una si aparece otra que le guste a Emilio (H-11).

## 9. Reglas para el agente

**DEBE**
- Usar los tokens y componentes por su nombre.
- Tomar textos y datos de sus archivos, en español e inglés.
- Decir qué hizo Emilio y dar crédito al equipo.
- Implementar todos los estados de la sección 7.
- Respetar el movimiento reducido en cada animación nueva.

**NO DEBE**
- Usar un color de habilidad para algo que no sea esa habilidad.
- Inventar métricas, testimonios, clientes o resultados.
- Publicar datos de pacientes, el nombre de la doctora ni los retratos de profesores sin permiso.
- Agregar sombras, degradados decorativos o imágenes generadas.
- Cargar fuentes o librerías desde un CDN.
- Mezclar librerías de estilos.

## 10. Criterios verificables

Las rutas suponen una página en Vue con `src/styles/tokens.css` `[SUPUESTO]`.

| Id | Criterio | Cómo se verifica |
| --- | --- | --- |
| D-01 | No hay colores literales fuera de los tokens | `check-design` (comando abajo) |
| D-02 | No hay familias tipográficas fuera de los tokens | `check-design` |
| D-03 | No hay radios ni sombras fuera de los tokens | `check-design` |
| D-04 | Todo estado tiene texto e ícono | Ver la página en escala de grises: se distinguen «En progreso», «Terminado» y los errores |
| D-05 | Sin scroll horizontal | `document.documentElement.scrollWidth` igual al ancho en 320, 360, 390 y 1280 px, en ambos idiomas |
| D-06 | Foco visible en todo control | Recorrer con Tab en ambos fondos |
| D-07 | Áreas táctiles de 44 px o más | Medir `a` y `button` en 390 px. La rama de la portada se mide completa |
| D-08 | Movimiento reducido | Activarlo en el sistema: nada se mueve solo y no hay botón de pausa |
| D-09 | Todos los estados de la sección 7 existen | Abrir `#/proyecto/no-existe`; enviar vacío, con error del servidor y sin conexión |
| D-10 | El color solo significa habilidad | `grep -rnE "color-(diseno\|interaccion\|codigo\|comunicacion)" src`: solo aparece en cables, íconos, contorno de la foto, Contacto y tokens |
| D-11 | La portada no salta al cargar | Salto acumulado (CLS) de 0.1 o menos en 390 y 1280 px |
| D-12 | El nombre chico aparece solo cuando el grande no se ve | Bajar y subir en 390 y 1280 px. Al tocarlo, la página queda arriba y el foco en el título |
| D-13 | Atrás recupera el lugar | Abrir el sexto proyecto y volver: misma posición, foco en su fila |
| D-14 | Ningún texto por debajo de 1rem | Revisar los tokens. Única excepción: el signo dentro del círculo de error |

```bash
# D-01
grep -rnE "#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\(" src --exclude=tokens.css
# D-02
grep -rn "font-family" src --exclude=tokens.css | grep -v "var(--"
# D-03
grep -rnE "border-radius|box-shadow" src --exclude=tokens.css | grep -vE "var\(--(radio|sombra)"
```

## 11. Registro de cambios

| Fecha | Versión | Cambio | Por qué |
| --- | --- | --- | --- |
| 2026-12-30 | 0.1 | Primera versión | Sale del brief, la elección de la dirección 4 y los 21 hallazgos aceptados |
