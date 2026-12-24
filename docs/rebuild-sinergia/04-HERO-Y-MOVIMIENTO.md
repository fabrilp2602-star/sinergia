# SinergIA Tech — Especificación del hero

## Objetivo

Crear un hero memorable que explique el negocio y que, al hacer scroll, revele cómo una idea se convierte en un sistema. El efecto debe reforzar el mensaje, no competir con él.

## Imagen o escena correcta

La escena debe representar una empresa que construye sistemas digitales: módulos de interfaz, flujos de datos, capas de producto, conexiones, automatización y señales de operación.

No uses rocas, paisajes, plantas, astronautas, cerebros humanos, ciudades futuristas, blobs abstractos ni objetos 3D sin relación con software o procesos.

No uses screenshots de clientes como hero institucional. Si se muestra una interfaz real, debe estar identificada y pertenecer a un caso concreto.

## Composición inicial

- El hero debe ser completamente visible al cargar.
- El texto principal debe tener contraste alto y no quedar sobre una zona ilegible.
- La imagen debe apoyar el titular y no ocultarlo.
- La siguiente sección no debe asomarse por debajo del hero durante la carga.
- En desktop y móvil debe existir una lectura clara antes de cualquier scroll.

## Secuencia de scroll

Implementa una escena de scrollytelling con fases explícitas:

1. **Presentación:** titular, subtítulo y CTA visibles.
2. **Profundidad:** la escena visual hace zoom/parallax suave y los elementos secundarios cambian de posición.
3. **Explicación:** el primer mensaje se retira y aparece una frase que explica cómo conectamos estrategia, diseño y tecnología.
4. **Transición:** la escena termina limpiamente y deja paso a la sección de problemas/capacidades.

El usuario debe poder entender el estado actual de la escena. No mezcles dos titulares completos con la misma opacidad.

## Reglas de movimiento

- Prioriza `transform` y `opacity`.
- Usa animaciones CSS scroll-driven cuando exista soporte y una degradación estática cuando no exista.
- Respeta `prefers-reduced-motion`.
- No uses flashes, rebotes infinitos ni partículas que distraigan.
- El scroll no debe bloquearse ni convertirse en un carrusel obligatorio.
- No escondas información importante únicamente detrás del movimiento.

## Validación obligatoria del hero

Prueba como mínimo en 390, 768, 1280 y 1440 px de ancho. Revisa carga inicial, scroll lento, scroll rápido, teclado, zoom del navegador, modo oscuro, modo claro y movimiento reducido.
