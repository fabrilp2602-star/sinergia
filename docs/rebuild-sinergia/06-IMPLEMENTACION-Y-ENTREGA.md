# SinergIA Tech — Implementación y entrega

## Stack recomendado

Si se trabaja sobre el proyecto actual, conserva Next.js App Router, TypeScript, Tailwind/CSS existente y las integraciones funcionales. No reemplaces Firebase, formularios, pagos, analítica, chatbot o rutas sin comprobar antes qué consumidores dependen de ellos.

Si se construye en un proyecto nuevo, usa una arquitectura equivalente, tipada y modular. No añadas librerías de animación grandes si CSS moderno y componentes pequeños resuelven la necesidad.

## Reglas de código

- Componentes de menos de 500 líneas.
- Separa datos, contenido, tipos, UI y estilos.
- No pongas secretos en el código ni en los MD.
- Usa `next/image` con tamaños y `alt` correctos.
- Evita listeners de scroll innecesarios; prefiere CSS scroll-driven con fallback.
- No uses `dangerouslySetInnerHTML` para contenido editable o no confiable.
- Mantén rutas y enlaces funcionales.

## Proceso de construcción

1. Crear tokens y sistema de marca.
2. Construir header y hero sin imágenes de clientes.
3. Validar el hero en cuatro anchos antes de continuar.
4. Construir secciones de contenido y conversión.
5. Integrar proyectos reales con etiquetas honestas.
6. Revisar formularios, WhatsApp, navegación, SEO y legal.
7. Ejecutar lint, build y comprobación visual.

## Prohibición de publicar sin aprobación

No hagas commit, push, despliegue ni publicación externa como parte de esta reconstrucción salvo autorización explícita del dueño del proyecto.

## Entrega a Pablo

Antes de declarar terminado, entrega:

- resumen de lo construido;
- capturas de desktop y móvil;
- lista de rutas verificadas;
- resultado de lint/build;
- problemas pendientes;
- confirmación explícita de que no se inventaron clientes, métricas ni imágenes de proyectos.
