# Auditoría · Dirección 4, Cables

**Fecha:** 2026-12-29 · **Sobre:** `direcciones/direccion-4-cables.html`

| Área | 0–4 | Lo principal |
| --- | --- | --- |
| Accesibilidad | 3 | Contraste y teclado bien; el foco se pierde al enviar |
| Rendimiento | 3 | Animación fluida; la portada salta al cargar |
| Colores y temas | 3 | Dos temas completos; los colores se llaman por número y no por su papel |
| Pantallas | 3 | Sin desbordes; en celular, el orden del teclado no coincide con el visual |
| Integridad | 3 | Datos coherentes; el detector no encontró nada |
| **Total** | **15/20** | Bien |

## Hallazgos

| Id | P | Qué pasa | Medida o norma | Arreglo |
| --- | --- | --- | --- | --- |
| A-01 | P2 | La portada se mueve mientras cargan las letras y se trazan los cables | Salto acumulado (CLS) 0.22; lo bueno es 0.1 o menos | Precargar las dos fuentes y reservar el espacio de la foto y los botones |
| A-02 | P2 | Al enviar el formulario, el foco vuelve al inicio de la página | WCAG 2.4.3 | Llevar el foco al mensaje de confirmación |
| A-03 | P2 | En celular, «Escríbeme» se ve antes que «Habilidades», pero con teclado llega después | WCAG 2.4.3 | Que el orden del código sea el visual |
| A-04 | P2 | El idioma y el fondo elegidos se pierden al recargar, y no se mira el idioma del navegador | Se revisó en el código | Recordarlos; la primera vez, usar el idioma del navegador |
| A-05 | P2 | La pestaña del navegador dice lo mismo en todos los casos | WCAG 2.4.2 | «MediBase · Emilio Puga» |
| A-06 | P2 | Los colores se llaman `--c1` a `--c4` | Fase 6: tokens por papel | `--color-diseno`, `--color-interaccion`… |
| A-07 | P3 | No hay enlace para saltar al contenido y la cabecera está dentro de `main` | 7 paradas de Tab antes del contenido | Enlace «Ir al contenido» y sacar la cabecera |
| A-08 | P3 | El retrato de Sobre mí (171 KB) se carga desde el inicio | `loading` sin definir | Carga diferida y tamaños por pantalla |
| A-09 | P3 | Los tamaños de letra están en px | Ignoran el tamaño de letra que la persona configuró; el zoom sí funciona | Pasarlos a rem |

**Resuelto antes de la auditoría:** la rejilla tiene botón de pausa (WCAG 2.2.2). En pausa solo responde al cursor, y la elección se recuerda. Con movimiento reducido queda quieta y el botón se oculta.

**Observación sin confirmar:** una vez, el enlace a Sobre mí dejó la página en Proyectos. No se repitió en unos 12 intentos. Volver a probarlo en la página real.

## Contraste

| Par | Sobre negro | Sobre blanco | Mínimo |
| --- | --- | --- | --- |
| Texto | 21.00 | 21.00 | 4.5 |
| Texto suave | 8.88 | 6.74 | 4.5 |
| Texto sobre bloque gris | 12.03 | 14.07 | 4.5 |
| Línea gris y borde de botón | 4.72 | 3.81 | 3 |
| Cable de Diseño | 7.49 | 4.30 | 3 |
| Cable de Interacción | 7.79 | 4.06 | 3 |
| Cable de Código | 8.09 | 3.84 | 3 |
| Cable de Comunicación | 8.36 | 3.74 | 3 |
| Foco | 21.00 | 21.00 | 3 |

Todo pasa. Sobre blanco, los cuatro colores sirven para líneas e íconos, **no para texto normal**. Entre sí casi no contrastan (1.03 a 1.06), por eso cada cable siempre va con nombre o ícono.

## Qué se probó

- Anchos de 320 a 1920 px, en español e inglés: sin scroll horizontal ni textos cortados.
- Recorrido completo con Tab en computadora: 35 paradas en orden, sin trampas.
- Animación en computadora, a 120 Hz: 8.3 ms por cuadro, sin caídas.
- Detector de `impeccable` sobre el HTML: 0 hallazgos.

**Sin probar:** celular real, lector de pantalla, equipos lentos y conexión lenta.
