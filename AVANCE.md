## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se reforzó la página de servicios con una propuesta explícita de diseño y desarrollo de aplicaciones web, una portada visual con capturas reales de EnergyEngine y Nexo Talento, y tarjetas de capacidades de rendimiento e IA aplicada.
**Resultado:** La sección comunica mejor los productos y servicios; los enlaces de las capturas se corrigieron a rutas reales o sitios externos confirmados. La prueba local del asistente IA devuelve HTTP 503 porque falta `GEMINI_API_KEY` en este repositorio.
**Skills usadas/modificadas:** modularidad-archivos.
**Próximos pasos:** Configurar una clave de IA en el entorno de SinergIA Tech y verificar una conversación real desde el widget.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/app/servicios/components/ServicesHero.tsx; C:/dev/proyectos/sinergia-tech/src/app/servicios/components/ServicesHeroVisual.tsx; C:/dev/proyectos/sinergia-tech/src/content/brand.ts; C:/dev/proyectos/sinergia-tech/src/content/services.ts; C:/dev/proyectos/sinergia-tech/src/server/ai/gemini-client.ts.

## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se estabilizó por completo el hero principal retirando animaciones automáticas del fondo, texto y núcleo; se convirtió el visual de Servicios en un carrusel de capturas reales con 10 segundos para la primera y 6 para las siguientes; se incorporó el retrato del fundador y una historia editorial del proceso de construcción del año en Nosotros.
**Resultado:** La compilación, el typecheck y la revisión visual local de `/`, `/servicios` y `/nosotros` quedaron correctos.
**Skills usadas/modificadas:** modularidad-archivos.
**Próximos pasos:** Revisar textos finales con Pablo y configurar la clave de IA del entorno de SinergIA Tech para probar respuestas reales.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/Hero/HeroCopy.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/Hero/JarvisBrain.tsx; C:/dev/proyectos/sinergia-tech/src/app/servicios/components/ServicesHeroVisual.tsx; C:/dev/proyectos/sinergia-tech/src/app/nosotros/components/AboutHero.tsx; C:/dev/proyectos/sinergia-tech/public/images/about-pablo.png.

## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se rehízo la experiencia visual completa de Nosotros para abandonar el aspecto de documento: hero tecnológico con interfaz visual, foto integrada, métricas, narrativa del año, principios en tarjetas cromáticas y proceso en una línea de evolución.
**Resultado:** `/nosotros` ahora muestra una página de tecnología desde el primer viewport; typecheck y build siguen correctos y la vista fue comprobada en localhost.
**Skills usadas/modificadas:** modularidad-archivos.
**Próximos pasos:** Aplicar la misma dirección visual a las demás páginas si Pablo aprueba esta nueva base.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/app/nosotros/components/AboutHero.tsx; C:/dev/proyectos/sinergia-tech/src/app/nosotros/components/Principles.tsx; C:/dev/proyectos/sinergia-tech/src/app/nosotros/components/ProcessTimeline.tsx.

## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se sustituyó el visual de Jarvis del hero principal por un panel operativo estático orientado a B2B, con dashboard, indicadores, flujo Web/WhatsApp → Agente IA → CRM y estados de pagos.
**Resultado:** El hero comunica sistemas reales y automatización sin depender de un chatbot flotante. Lint, typecheck, build y revisión visual en localhost pasaron. Vercel responde HTTP 200, pero los cambios locales aún no están publicados porque el repositorio tiene trabajo pendiente sin commit.
**Skills usadas/modificadas:** modularidad-archivos.
**Próximos pasos:** Revisar el cambio con Pablo y después hacer commit, push y despliegue si confirma publicar esta versión.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/Hero/OperationsHeroVisual.tsx.

## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se retiró el botón flotante de contacto de la portada para liberar el hero, se mantuvo el CTA del navbar y se reubicó la tarjeta de lead encima del dashboard. También se reforzaron los acentos de color de Web/WhatsApp, Agente IA, CRM y pagos.
**Resultado:** La primera pantalla quedó más cercana a la referencia visual compartida, sin elementos flotantes compitiendo con el mensaje principal. Lint, build y revisión visual en localhost pasaron.
**Skills usadas/modificadas:** modularidad-archivos.
**Próximos pasos:** Revisar la portada en móvil y después decidir si se publica esta versión en Vercel.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/layout/PageShell.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/Hero/OperationsHeroVisual.tsx.
## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se ajustó el hero para limitar su altura y anclar la ilustración al borde izquierdo de su columna; se retiró el widget flotante de contacto y los dos cuadros secundarios de Servicios. Se liberaron las rutas públicas de pagos, contacto e IA del bloqueo 503 global.
**Resultado:** `/`, `/servicios`, `/pagos` y `/contacto` responden 200; la prueba sintética de transferencia respondió 201 y creó una referencia pendiente de verificación; `npm run lint` y `npm run build` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Migrar almacenamiento local `.data/sinergia-platform.json` a persistencia propia de SinergIA y definir proveedor/certificado para facturación electrónica SRI; auditar y conectar IA con variables propias sin copiar secretos entre proyectos.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/PageShell.tsx; C:/dev/proyectos/sinergia-tech/src/app/servicios/components/ServicesHeroVisual.tsx; C:/dev/proyectos/sinergia-tech/src/proxy.ts.
## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se aumentó de forma deliberada la escala visual del hero dashboard a 1.35 desde la esquina superior izquierda y se desplazó hacia arriba para que domine la columna derecha y se recorte por el borde como la referencia.
**Resultado:** La imagen ahora se ve considerablemente más alta y grande en el viewport local, sin volver a centrarla ni añadir otro asset.
**Skills usadas/modificadas:** modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar este tamaño en móvil antes de publicar y mantener el cambio local hasta aprobación visual final.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx.

## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se reforzó el header compartido para que mantenga fondo, contraste, borde y jerarquía legible desde el primer viewport en modo claro, modo oscuro y todas las rutas públicas; el menú móvil ahora usa la misma superficie sólida de navegación.
**Resultado:** `/`, `/servicios`, `/proyectos`, `/nosotros` y `/contacto` muestran el header completo y consistente. La revisión local confirmó que no hay widgets flotantes de contacto activos fuera del propio header; lint y build pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar con Pablo la dirección visual final antes de tocar otras áreas o publicar.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/layout/SiteHeader/SiteHeader.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/SiteHeader/MobileMenu.tsx; C:/dev/proyectos/sinergia-tech/src/app/globals.css; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se rediseñó la experiencia de pagos con una secuencia de dos pasos, transferencia bancaria destacada, checkout de tarjetas separado por proveedor, estados de disponibilidad más claros y formularios adaptables.
**Resultado:** Se preservaron los endpoints, validaciones y estados existentes. `/pagos` y `/api/payments/status` responden 200; `npm run lint`, `npm run build` y `git diff --check` pasan. No se inventaron integraciones ni se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisión visual final en el navegador y, si se aprueba, continuar con la persistencia real de órdenes y la activación de proveedores.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/app/pagos/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/pagos/components/BankTransferPanel.tsx; C:/dev/proyectos/sinergia-tech/src/app/pagos/components/CardGatewaysPanel.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se incorporó la variante transparente del dashboard entregada para el hero, con altura desktop controlada, alineación a la izquierda del bloque visual y caption fuera de la composición principal. Se reforzó el contraste del header sobre el hero oscuro de `/nosotros`.
**Resultado:** La portada conserva una primera pantalla compacta, la ilustración se muestra completa en el viewport revisado sin deformarse y `/nosotros` mantiene logo y navegación legibles. Lint, build, rutas públicas y `git diff --check` pasan. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar la misma composición en móvil y decidir si la dirección visual se extiende a `/pagos` y al resto de páginas.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/SiteHeader/SiteHeader.tsx; C:/dev/proyectos/sinergia-tech/public/images/hero-dashboard-wide.png; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se reemplazó el asset del hero por la imagen exacta indicada por Pablo, copiándola desde la carpeta de imágenes generadas a `public/images/hero-dashboard-transparent.png` y actualizando el componente para consumir esa ruta.
**Resultado:** El hero usa exactamente la imagen solicitada, sin generar ni aplicar una variante adicional. `npm run lint` y `git diff --check` pasan. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar visualmente la imagen exacta en el navegador y publicar solo cuando Pablo lo confirme.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/public/images/hero-dashboard-transparent.png; C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-04] - SinergIA Tech - Codex
**Qué se hizo:** Se ajustó únicamente la presentación de la imagen exacta del hero: desplazamiento visual hacia abajo para acercarla al inicio del título, reducción horizontal controlada y una interacción hover sutil con barrido de luz y glow.
**Resultado:** La imagen conserva su asset original, el hero no aumenta su altura por el desplazamiento y `npm run lint` junto con `git diff --check` pasan. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar el comportamiento en el viewport específico de producción antes de publicar.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se auditó la primera pantalla del home con foco en la promoción de entrada desde USD 50. Se corrigió la deformación del hero eliminando el alto/ancho forzado que estiraba el asset y lo sacaba del viewport; se mantuvo la imagen exacta, con proporción natural, ancho contenido y margen derecho. La oferta se movió inmediatamente debajo del hero y recibió una jerarquía visual más clara para precio, CTA y alcance.
**Resultado:** La promoción aparece antes del carrusel de marcas y el hero ya no usa `object-fill` ni una caja más ancha que su columna. `npm run lint`, `npm run build` y `git diff --check` pasan. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar visualmente en el viewport final y ajustar solo si aparece una diferencia específica de escala o margen.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/app/page.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/EntryOffer/EntryOffer.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se unificó el carrusel de proyectos con la sección de entrada desde USD 50. El orden ahora es propuesta y precio, carrusel de proyectos del ecosistema y después términos de alcance incluido/excluido. También se ajustó el hero aproximadamente 15 px hacia abajo y 8 px hacia la derecha para centrarlo mejor en su columna.
**Resultado:** Se eliminó el bloque independiente del carrusel en el home, se conservó su interacción y navegación, y se mantiene un solo punto de atención para la oferta. `npm run lint`, `npm run build` y `git diff --check` pasan. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar el bloque unificado en desktop y móvil para validar que el carrusel no compita con la lectura de los términos.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/FeaturedProjects/SmallCarousel.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/EntryOffer/EntryOffer.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx; C:/dev/proyectos/sinergia-tech/src/app/page.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se reemplazó el carrusel conceptual por capturas reales y se dejó únicamente Electroformación, Vermilion, EnergyEngine y Nexo Talento, con variantes desktop/móvil donde existen. Los CTA del carrusel ahora llevan al formulario de contacto y no a WhatsApp. Se redujo la sensación de imagen excesivamente ancha aumentando la altura de las capturas y se ajustó también el visual de Servicios.
**Qué se hizo en IA y CRM:** Se incorporó un pool server-side de claves Gemini (`GEMINI_API_KEYS` y variables por proyecto), con reintento secuencial y sin exponer secretos al navegador. Se mantuvo el registro de conversaciones y leads en el CRM local existente; no se inventó una conexión Supabase porque este checkout no tiene configuración ni credenciales Supabase activas. Se añadió el teléfono oficial como canal directo y se eliminaron mensajes técnicos de configuración para usuarios públicos.
**Resultado:** `npm run lint`, `npm run build` y `git diff --check` pasan. La portada responde 200. La prueba de `/api/ai/chat` devuelve 503 genérico porque no hay ninguna clave IA configurada en este entorno; el formulario y el CRM siguen siendo el respaldo. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance, supabase.
**Próximos pasos:** Configurar las variables del pool en Secrets y probar una conversación real, una captura de lead y su aparición en el CRM; después decidir si se migra la persistencia local a Supabase con un proyecto confirmado.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/FeaturedProjects/SmallCarousel.tsx; C:/dev/proyectos/sinergia-tech/src/app/servicios/components/ServicesHeroVisual.tsx; C:/dev/proyectos/sinergia-tech/src/server/ai/gemini-client.ts; C:/dev/proyectos/sinergia-tech/src/app/api/ai/chat/route.ts; C:/dev/proyectos/sinergia-tech/src/app/api/admin/crm/route.ts; C:/dev/proyectos/sinergia-tech/src/app/contacto/page.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/SiteFooter/SiteFooter.tsx; C:/dev/proyectos/sinergia-tech/src/lib/site-config.ts; C:/dev/proyectos/sinergia-tech/.env.example; C:/dev/proyectos/sinergia-tech/public/images/projects/electro-mobile.png; C:/dev/proyectos/sinergia-tech/public/images/projects/nexo-mobile.jpg; C:/dev/proyectos/sinergia-tech/public/images/projects/vermilion-desktop.png; C:/dev/proyectos/sinergia-tech/public/images/projects/vermilion-mobile.png; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se corrigió el header de `/nosotros` para que el modo claro use la misma tipografía oscura y contraste que el resto del sitio; la variante blanca ahora solo se activa cuando el tema realmente está oscuro. Se verificaron capturas reales de Vermilion en desktop y móvil con el banner de cookies ya cerrado/aceptado.
**Resultado:** `npm run lint` y `git diff --check` pasan. La auditoría de proyectos encontró claves en otros repositorios, pero no se copiaron valores secretos entre aplicaciones ni se imprimieron; el pool de SinergIA queda listo para recibirlas en Secrets de forma controlada. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance, built-in-browser.
**Próximos pasos:** Registrar las claves autorizadas en el entorno de SinergIA y validar una respuesta real de IA; no transferir secretos desde otros proyectos sin una migración explícita y controlada.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/layout/SiteHeader/SiteHeader.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se capturaron nuevamente las vistas de Vermilion en vivo, en desktop y móvil, con el banner de cookies fuera de la pantalla, y se actualizaron las rutas usadas por el carrusel.
**Resultado:** El carrusel ya apunta a `vermilion-live-desktop.png` y `vermilion-live-mobile.png`, sin banner de cookies. Lint y `git diff --check` pasan. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance, built-in-browser.
**Próximos pasos:** Repetir la misma captura limpia para los demás proyectos cuando sus entornos publicados estén disponibles.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/FeaturedProjects/SmallCarousel.tsx; C:/dev/proyectos/sinergia-tech/public/images/projects/vermilion-live-desktop.png; C:/dev/proyectos/sinergia-tech/public/images/projects/vermilion-live-mobile.png; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-05] - SinergIA Tech - Codex
**Qué se hizo:** Se diagnosticó el aviso de hidratación mostrado en desarrollo. Se revisó el código en busca de valores variables durante SSR/hidratación y se comparó el diff visible del overlay.
**Resultado:** El diff reportado corresponde a atributos `fprocessedid` inyectados por una extensión del navegador; no corresponde al hero ni a una diferencia generada por la aplicación. La ruta local vuelve a cargar correctamente y no se modificó código funcional.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Si vuelve a aparecer, repetir en una ventana limpia/incógnito o desactivar temporalmente la extensión que modifica el DOM antes de evaluar otro cambio de código.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se añadió separación visual en el lado derecho del hero desplazando el bloque de imagen ligeramente hacia la izquierda en desktop.
**Resultado:** La imagen conserva asset, alto, ancho e interacción; ya no queda pegada al borde derecho. `npm run lint` y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Revisar el margen en el viewport final antes de publicar.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se incorporó fallback server-side para NVIDIA NIM y xAI/Grok, incluyendo pools de claves (`NVIDIA_API_KEYS`, `XAI_API_KEYS`, `GROK_API_KEYS`), aliases individuales, endpoints y modelos configurables. Gemini sigue siendo el primer proveedor y, si falla, se prueban NVIDIA y Grok por clave y modelo.
**Resultado:** Chatbot, triage del formulario y canal WhatsApp pueden usar los tres proveedores sin exponer claves al navegador. No se copiaron valores secretos desde otros repositorios; el entorno de SinergIA debe recibir las claves autorizadas y modelos en sus propios Secrets. `npm run lint`, `npm run build` y `git diff --check` pasan. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Registrar las claves/modelos autorizados en el entorno de SinergIA y probar una conversación real y una clasificación de lead.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/server/ai/gemini-client.ts; C:/dev/proyectos/sinergia-tech/.env.example; C:/dev/proyectos/sinergia-tech/src/app/api/admin/crm/route.ts; C:/dev/proyectos/sinergia-tech/src/app/admin/components/MediaAuditSection.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se creó únicamente `C:/dev/proyectos/sinergia-tech/.env` y se fusionaron allí las credenciales autorizadas de IA encontradas en los proyectos fuente: Gemini, NVIDIA NIM y xAI/Grok, junto con los pools y modelos NVIDIA.
**Resultado:** SinergIA ya tiene las claves en el archivo que usa este proyecto; no se generó `.env.local` ni otra variante. Los valores secretos no se imprimieron ni se registraron en este avance. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Reiniciar el servidor y probar chatbot, triage del formulario y WhatsApp con las credenciales fusionadas.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/.env; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se verificó:** La prueba real contra `POST /api/ai/chat` devolvió HTTP 502. La revisión protegida de fuentes confirmó que `GROK_API_KEY` y `XAI_API_KEY` de Electroformación están declaradas pero vacías; no existe un secreto Grok real para copiar. NVIDIA sí quedó cargado en los pools del `.env` de SinergIA, pero el proveedor no aceptó la prueba con la configuración copiada.
**Resultado:** No se imprimieron secretos ni se inventaron valores. El bloqueo actual es credencial/modelo NVIDIA no aceptado y ausencia de una clave Grok real en los proyectos fuente. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Corregir o renovar las credenciales/modelos NVIDIA y proporcionar una fuente local que contenga una clave Grok real; después repetir la prueba end-to-end.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/.env; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se auditó `modern-web-guidance@1.0.4`, se ejecutó su `legacy-scan` sobre SinergIA y se instaló globalmente como skill universal en `C:/Users/pablo/.agents/skills/modern-web-guidance`, sin agregarla al proyecto.
**Resultado:** La skill encontró inicialmente un falso positivo por IDs `cc-*` en el formulario de pagos; se corrigieron los IDs y se añadieron valores `autocomplete` apropiados. El segundo escaneo quedó en 0 hallazgos. También se añadió el manual de marca y un kit de wordmarks/símbolo de SinergIA Tech. `npm run lint`, `npm run build` y `git diff --check` pasan. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance, modern-web-guidance.
**Próximos pasos:** Repetir la prueba real de IA cuando haya una credencial NVIDIA válida y realizar una revisión visual final del logo en desktop y móvil.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/app/pagos/components/CardGatewaysPanel.tsx; C:/dev/proyectos/sinergia-tech/docs/BRAND-MANUAL.md; C:/dev/proyectos/sinergia-tech/public/images/brand/sinergia-wordmark-dark.svg; C:/dev/proyectos/sinergia-tech/public/images/brand/sinergia-wordmark-light.svg; C:/dev/proyectos/sinergia-tech/public/images/brand/sinergia-mark-mono.svg; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se verificó:** El pool NVIDIA cargado contiene una clave utilizable en formato, pero las pruebas contra el endpoint devolvieron HTTP 410 tanto con los modelos anteriores como con `openai/gpt-oss-20b`. Los modelos y endpoint redactados como `[SENSITIVE]` fueron descartados y se dejó una configuración NVIDIA válida por defecto.
**Resultado:** El 502 del chatbot no es un error de compilación ni de la ruta local; el proveedor NVIDIA no está aceptando la credencial/configuración actual. La fuente de Electroformación no contiene una clave Grok real. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance, modern-web-guidance.
**Próximos pasos:** Renovar o verificar la clave NVIDIA en su panel y repetir una prueba individual antes de activar el chatbot productivo.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/server/ai/gemini-client.ts; C:/dev/proyectos/sinergia-tech/.env; C:/dev/proyectos/sinergia-tech/.env.example; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se reemplazó el símbolo geométrico provisional por el logo real entregado por Pablo (`sinergia-icono-meta.jpg`). Se limpió técnicamente el fondo blanco a PNG transparente, se generó una versión favicon de 64 px y se conectó el símbolo real al header, favicon, OG, registro de activos y manual de marca.
**Resultado:** No se inventó otro logo ni se alteró la forma del símbolo. Se retiraron los SVG provisionales que no correspondían a la marca. `npm run lint`, `npm run build` y `git diff --check` pasan. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Revisar visualmente el header en claro/oscuro y el favicon en una ventana limpia antes de publicar.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/ui/Logo.tsx; C:/dev/proyectos/sinergia-tech/src/app/layout.tsx; C:/dev/proyectos/sinergia-tech/src/server/db/store.ts; C:/dev/proyectos/sinergia-tech/src/app/admin/components/MediaAuditSection.tsx; C:/dev/proyectos/sinergia-tech/public/images/brand/sinergia-icon.png; C:/dev/proyectos/sinergia-tech/public/images/brand/sinergia-favicon.png; C:/dev/proyectos/sinergia-tech/public/images/og/sinergia-og.svg; C:/dev/proyectos/sinergia-tech/docs/BRAND-MANUAL.md; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se restauró el widget flotante de contacto, la barra inferior móvil y el CTA central de WhatsApp. Los CTAs principales de hero, header y menú móvil ahora abren WhatsApp; el footer conserva el formulario y añade accesos directos para llamar y escribir.
**Resultado:** El widget se oculta mientras el hero o el footer están visibles para no tapar contenido; en móvil queda por encima de la barra inferior. `npm run lint`, `npm run build` y `git diff --check` pasan. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Revisar en un viewport móvil real que la barra inferior y el widget mantengan el espacio seguro del dispositivo.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/lib/site-config.ts; C:/dev/proyectos/sinergia-tech/src/content/brand.ts; C:/dev/proyectos/sinergia-tech/src/components/home/Hero/HeroCopy.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/Hero/Hero.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/HomeContactCta.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/PageShell.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/MobileBottomNav.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/SiteHeader/SiteHeader.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/SiteHeader/MobileMenu.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/SiteFooter/SiteFooter.tsx; C:/dev/proyectos/sinergia-tech/src/components/ai/SinergiaChatbot.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se verificó:** Se probó el endpoint real del chatbot y las claves Gemini configuradas respondieron `API_KEY_INVALID`; la configuración NVIDIA ya había fallado con HTTP 410. Se revisó Vermilion y no contiene token de página, Page ID ni Pixel ID listos para copiar.
**Qué se hizo:** El widget ahora ofrece WhatsApp inmediatamente cuando la IA falla y se documentaron los requisitos de Meta, medición publicitaria y pagos en `docs/ADVERTISING-READINESS.md`. Se compararon PayPhone, Stripe y DEUNA con sus requisitos actuales; no se activó una pasarela sin credenciales de producción.
**Resultado:** `npm run lint`, `npm run build` y `git diff --check` pasan. No se copiaron secretos ni se publicaron contenidos en Meta.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Proveer una credencial IA válida y los identificadores/permisos de Meta; luego probar lead, WhatsApp, Pixel/CAPI y pago sandbox antes de iniciar pauta.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/ai/SinergiaChatbot.tsx; C:/dev/proyectos/sinergia-tech/docs/ADVERTISING-READINESS.md; C:/dev/proyectos/sinergia-tech/AVANCE.md.
## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se retiró el botón de WhatsApp del header y menú móvil, se ocultó el widget flotante en celulares para dejar la barra inferior como único acceso principal, y se eliminó SmileGlow del ecosistema visible.
**Resultado:** El catálogo de proyectos ahora muestra capturas reales de EnergyEngine, Electroformación, Vermilion y Nexo Talento, incluyendo vistas móviles cuando existen. Lint y build pasan correctamente.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Verificar en navegador los breakpoints finales y conectar credenciales reales de IA/Meta por separado.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\layout\SiteHeader\SiteHeader.tsx, C:\dev\proyectos\sinergia-tech\src\components\layout\SiteHeader\MobileMenu.tsx, C:\dev\proyectos\sinergia-tech\src\components\ai\SinergiaChatbot.tsx, C:\dev\proyectos\sinergia-tech\src\components\home\BrandBand.tsx, C:\dev\proyectos\sinergia-tech\src\content\ecosystem.ts, C:\dev\proyectos\sinergia-tech\src\content\projects.ts, C:\dev\proyectos\sinergia-tech\src\app\proyectos\components\ProjectCard.tsx, C:\dev\proyectos\sinergia-tech\src\components\home\FeaturedProjects\FeaturedProjects.tsx.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se eliminaron las variantes móviles de capturas y el carrusel/catalogo usa únicamente las capturas de escritorio que permanecen en `public/images/projects`, preservando la imagen completa con `object-contain`.
**Resultado:** No quedan referencias en código a las capturas móviles eliminadas. Lint, build y diff check pasan.
**Skills usadas/modificadas:** registrar-avance, modularidad-archivos.
**Próximos pasos:** Confirmar visualmente el carrusel en el navegador y continuar con la preparación de publicidad cuando IA, Meta y pagos tengan credenciales operativas.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\home\FeaturedProjects\SmallCarousel.tsx, C:\dev\proyectos\sinergia-tech\src\app\proyectos\components\ProjectCard.tsx.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se validaron los proveedores disponibles sin exponer claves; Gemini `GEMINI_API_KEY` de Vermilion respondió HTTP 200 y quedó conectado en el `.env` local de SinergIA. Se quitó la mención pública de CRM del widget y se añadió Google Tag Manager `GTM-538C29RD` con eventos de WhatsApp, llamadas, formulario y pagos.
**Resultado:** El endpoint local `/api/ai/chat` respondió correctamente con una respuesta real sobre la oferta USD 50. Los leads y conversaciones se almacenan actualmente en `.data/sinergia-platform.json`; el archivo local contiene 1 lead y no es persistencia durable para Vercel.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Migrar leads a una base persistente antes de invertir en publicidad y configurar el mismo secreto válido en el entorno de producción, sin subirlo al repositorio.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\ai\SinergiaChatbot.tsx, C:\dev\proyectos\sinergia-tech\src\components\home\Hero\HeroCopy.tsx, C:\dev\proyectos\sinergia-tech\src\components\analytics\GoogleTagManager.tsx, C:\dev\proyectos\sinergia-tech\src\components\analytics\ConversionTracking.tsx, C:\dev\proyectos\sinergia-tech\src\app\layout.tsx.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se conectó también el flujo directo de GA4 `G-NF720G6B0D` junto al contenedor GTM `GTM-538C29RD`, con eventos `contact_whatsapp`, `contact_call`, `contact_form_start`, `generate_lead` y `begin_checkout`.
**Resultado:** La medición queda separada del CRM: GA4/GTM mide conversiones y el CRM conserva el seguimiento de leads. Lint, build y diff check pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Configurar una base persistente para reemplazar el almacenamiento local `.data` antes de invertir en campañas de conversión.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\analytics\GoogleTagManager.tsx, C:\dev\proyectos\sinergia-tech\src\components\analytics\ConversionTracking.tsx.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se confirmó que el dominio oficial es `https://sinergia.ing/`, se corrigió `APP_URL` local y el checkout de pagos dejó de usar `http://localhost:3000` como fallback.
**Resultado:** Lint, build y diff check pasan; los retornos de pago usan el dominio oficial cuando la variable de entorno no está disponible.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Configurar `APP_URL=https://sinergia.ing` también en las variables de producción y rotar la clave Gemini expuesta en una captura.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\app\api\payments\checkout\route.ts.

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se actualizaron en Vercel Production las variables `GEMINI_API_KEY` y `APP_URL=https://sinergia.ing`, y se redeployó el proyecto.
**Resultado:** El deployment de producción quedó READY y `https://sinergia.ing/api/health` responde correctamente con `ok:true`. NVIDIA no se configuró porque devolvió HTTP 410 y Grok no tenía una clave funcional disponible.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Revocar y rotar cualquier clave Gemini expuesta en capturas; migrar los leads desde `.data` a persistencia durable antes de iniciar campañas publicitarias.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\AVANCE.md; variables de entorno Production en Vercel (sin secretos en Git).

## [2026-12-07] - SinergIA Tech - Codex
**Qué se hizo:** Se corrigió `src/proxy.ts`, que devolvía 503 para todas las rutas privadas y hacía inaccesibles `/login`, `/admin` y sus APIs. Se publicó la corrección en producción.
**Resultado:** `/login` y `/admin` cargan; `/api/admin/crm` responde 401 sin sesión, como corresponde. Vercel contiene las variables administrativas, pero sus valores actuales son placeholders vacíos (`""`) y por eso `ADMIN_PASSCODE` todavía no activa el acceso.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Definir una contraseña administrativa real y completar las credenciales/IDs de Meta y TikTok antes de integrar sus eventos y campañas.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\proxy.ts; C:\dev\proyectos\sinergia-tech\AVANCE.md; deployment Production en Vercel.

## [2026-12-08] - SinergIA Tech - Codex
**Qué se hizo:** Se unificó visualmente la oferta inicial de USD 50 con el carrusel de proyectos, eliminando el divisor duplicado y reduciendo los espacios que hacían parecer la sección separada.
**Resultado:** La transición entre la propuesta, “Ejemplos reales” y las capturas queda continua y compacta. Lint, build y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar la sección publicada en escritorio y móvil para validar el resultado final con el viewport real.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\home\EntryOffer\EntryOffer.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\FeaturedProjects\SmallCarousel.tsx; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-08] - SinergIA Tech - Codex
**Qué se hizo:** Se reorganizó el CTA final para que el copy tenga más espacio y los tres botones queden en una columna vertical, con ancho completo en móvil. Se ajustó el reveal global para iniciar con opacidad visible y evitar huecos al hacer scroll rápido, manteniendo la reducción de movimiento del usuario.
**Resultado:** La homepage compila correctamente y la sección final conserva los tres destinos sin apretar el texto. Lint, build y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Resolver los bloqueantes funcionales de la auditoría —formulario real, persistencia de leads, precio único y medición Meta— antes de pagar publicidad.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\home\HomeContactCta.tsx; C:\dev\proyectos\sinergia-tech\src\components\motion\Reveal.tsx; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-08] - SinergIA Tech - Claude
**Qué se hizo:** Preparación para pauta. Formulario de /contacto habilitado y formulario corto (nombre, WhatsApp, necesidad) en el cierre del inicio; `/api/contact` ya no falla si el disco es de solo lectura (Vercel usa `/tmp`), reenvía cada lead a `LEAD_WEBHOOK_URL` y a Meta Conversions API, y devuelve un enlace de WhatsApp para continuar. Eventos `generate_lead`/`Lead` solo tras envío exitoso, `Contact` en WhatsApp y llamada, con `eventID` para deduplicar Pixel y CAPI. Banner de cookies con Consent Mode v2; Meta Pixel se carga solo tras aceptar. CSP ampliada: antes bloqueaba GTM, GA4 y Meta en producción. Hero nuevo con vitrina animada de 4 proyectos reales; /servicios rediseñado (antes/después, visual por servicio, CTA de WhatsApp por servicio, índice fijo). Eliminados del inicio Ecosistema y "Qué resolvemos" duplicado. Textos internos eliminados (pagos, proyectos, contacto, nosotros, 404, pie); fichas de proyecto reescritas como casos; metadatos ajustados a 50–60 / 120–160 caracteres; /pagos con noindex; "Pagos" sale del menú y entra "Precios". Capturas en WebP.
**Resultado:** Ver verificación de build en la conversación. Respaldo previo en `_respaldo_pre_claude/`.
**Próximos pasos:** Definir en Vercel `NEXT_PUBLIC_META_PIXEL_ID`, `META_CAPI_TOKEN` y `LEAD_WEBHOOK_URL`; migrar leads a base persistente; revisar textos de fichas de proyecto y la promesa de respuesta en 24 h.
**Archivos modificados:** src/server/leads/forward.ts (nuevo), src/lib/analytics.ts (nuevo), src/lib/submit-lead.ts (nuevo), src/components/analytics/ConsentBanner.tsx (nuevo), src/components/home/QuickLead/QuickLeadForm.tsx (nuevo), src/components/home/Hero/HeroShowcase.tsx (nuevo), src/app/servicios/components/ServiceVisual.tsx (nuevo), next.config.ts, src/app/api/contact/route.ts, src/server/db/store.ts, contenidos en src/content/*, páginas y componentes de inicio, servicios, proyectos, pagos, contacto, nosotros, privacidad y 404.

## [2026-12-08] - SinergIA Tech - Codex
**Qué se hizo:** Se deshabilitó el alta pública del Owner, se limitó el inicio al correo de Pablo y se eliminó de la pantalla el formulario para crear contraseña. El sidebar mantiene visible el usuario bajo su marca y queda fijo en escritorio; los errores del CRM se fijan arriba.
**Resultado:** TypeScript, build de producción y rechazo local del endpoint de alta pública pasaron. Se prepararon todos los cambios locales pendientes para publicarlos en la rama principal.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance, modern-web-guidance.
**Próximos pasos:** Completar la revisión visual tras el despliegue y configurar contraseña persistente del Owner para producción si aún no existe.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\server\security\auth.ts; C:\dev\proyectos\sinergia-tech\src\app\login\components\LoginView.tsx; C:\dev\proyectos\sinergia-tech\src\app\admin\components\AdminShell.tsx; C:\dev\proyectos\sinergia-tech\src\app\admin\components\CrmLeadsSection.tsx; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-08] - SinergIA Tech - Codex
**Qué se hizo:** Auditoría comercial y corrección del logo del CRM, tarjetas del hero, animaciones de entrada, aviso de cookies interno y confirmación falsa de formularios sin almacenamiento duradero. Retirados localmente el lead, pago y orden marcados `TEST-001`; añadido el informe de auditoría.
**Resultado:** TypeScript y build de producción pasan; las rutas públicas revisadas responden 200 excepto `/blog` (404). El CRM aún usa disco temporal en Vercel. Se confirmó la organización Sinergia, pero la cuenta alcanzó el límite de dos proyectos gratuitos; la pausa autorizada de `legal` falló por estado inconsistente en Supabase. No se programaron reuniones: el calendario conectado corresponde a Modulares.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance, modern-web-guidance, supabase.
**Próximos pasos:** Definir plan para liberar cupo y crear SinergIA Lab; conectar el correo/calendario personal correcto; migrar el CRM a almacenamiento persistente; completar i18n, blog y contenido de confianza con referencias verificables.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\app\admin\components\AdminShell.tsx; C:\dev\proyectos\sinergia-tech\src\app\api\contact\route.ts; C:\dev\proyectos\sinergia-tech\src\app\contacto\components\ContactForm.tsx; C:\dev\proyectos\sinergia-tech\src\components\analytics\ConsentBanner.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\Hero\HeroShowcase.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\QuickLead\QuickLeadForm.tsx; C:\dev\proyectos\sinergia-tech\src\components\motion\Reveal.tsx; C:\dev\proyectos\sinergia-tech\docs\AUDITORIA_COMERCIAL_2026-12-08.md; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-08] - SinergIA Tech - Codex
**Qué se hizo:** Se rediseñó el aviso de cookies como barra inferior adaptable y se hizo que analítica/píxeles y eventos de navegador respeten la aceptación; Meta CAPI omite conversiones sin aceptación. Se corrigió sitemap, datos estructurados y el indicador interno de conectividad CRM, y se documentó auditoría de SEO, visitas, Google Business y demo OCR.
**Resultado:** Lint y build correctos; revisión visual en Playwright desktop y móvil. Antes de aceptar cookies no se observaron solicitudes a Google, Meta o TikTok. No se aceptó consentimiento por el usuario. Las visitas no se pueden confirmar sin Analytics/Search Console; Perfil Google requiere comprobar atención presencial y datos reales.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance, modern-web-guidance.
**Próximos pasos:** Conectar Google correcto, verificar Analytics/Search Console, confirmar elegibilidad/datos para Perfil de Negocio y conectar CRM a un almacenamiento duradero antes de pautar.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\analytics\ConsentBanner.tsx; C:\dev\proyectos\sinergia-tech\src\components\analytics\GoogleTagManager.tsx; C:\dev\proyectos\sinergia-tech\src\lib\analytics.ts; C:\dev\proyectos\sinergia-tech\src\lib\submit-lead.ts; C:\dev\proyectos\sinergia-tech\src\server\leads\forward.ts; C:\dev\proyectos\sinergia-tech\src\app\api\contact\route.ts; C:\dev\proyectos\sinergia-tech\src\app\privacidad\page.tsx; C:\dev\proyectos\sinergia-tech\src\app\sitemap.ts; C:\dev\proyectos\sinergia-tech\src\components\seo\StructuredData.tsx; C:\dev\proyectos\sinergia-tech\src\lib\site-config.ts; C:\dev\proyectos\sinergia-tech\docs\AUDITORIA_SEO_CAPTACION_2026-12-08.md; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-08] - SinergIA Tech - Codex
**Qué se hizo:** Se comprobó en la cuenta Google correcta el flujo GA4 de SinergIA Tech y se prepararon nombre/categoría para su Perfil de Negocio, respetando el paso de aceptación de términos.
**Resultado:** GA4 indica que el flujo no ha recibido datos, incluyendo las últimas 48 horas; no equivale a prueba de cero visitas. Quito, todos los días de 10:00 a 20:00 con cita previa y atención online 24/7 quedaron confirmados. El Perfil Google no se envió porque “Siguiente” implica aceptar sus términos y requiere autorización expresa en ese momento.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance, computer-use, built-in-browser.
**Próximos pasos:** Esperar autorización expresa para aceptar los términos de Google y continuar la ficha; conectar Search Console; revisar datos GA4 después del deploy.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\docs\AUDITORIA_SEO_CAPTACION_2026-12-08.md; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se comparó el estado de autenticación de localhost y producción mediante GET de solo lectura.
**Resultado:** Local tiene credencial Owner almacenada y producción depende de `ADMIN_PASSCODE`; ambas responden 200, pero la credencial local no se sincroniza automáticamente. `SESSION_SECRET` debe ser estable en Vercel para validar tokens entre funciones. No se probó ninguna contraseña ni se alteró configuración externa.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Confirmar que el valor de producción de `ADMIN_PASSCODE` coincida con la contraseña que se intenta usar y que `SESSION_SECRET` esté configurado de forma estable; volver a probar login y acceso a datos.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se eliminó el precio duplicado de la oferta inicial, se redujo el espacio antes de los ejemplos y se reescribieron los textos de alcance y costos adicionales en español claro.
**Resultado:** Se revisó la sección en localhost a resolución amplia; el precio aparece una sola vez y la transición a los proyectos quedó más compacta.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar la página completa antes de publicar; estos cambios son locales.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\content\pricing.ts; C:\dev\proyectos\sinergia-tech\src\components\home\EntryOffer\EntryOffer.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\FeaturedProjects\SmallCarousel.tsx; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se sustituyó el login propio por Firebase Authentication, se añadió autorización por perfil Firestore `user_tech`, verificación del correo, cambio obligatorio de contraseña con política de complejidad y recuperación. Se preparó un script idempotente para el primer perfil y una sección de administración para crear usuarios y roles del proyecto.
**Resultado:** `npm run lint` pasa; `/login` responde 200 y el endpoint informa que falta la configuración pública web de Firebase. No se ejecutó el aprovisionamiento ni se migraron/borraron datos locales porque falta confirmar la rotación de la credencial Admin expuesta anteriormente y completar la configuración web.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Rotar la clave de servicio en Google Cloud y actualizarla directamente en `.env` y Vercel; completar los seis valores `NEXT_PUBLIC_FIREBASE_*`; ejecutar `npm run provision:super`; desplegar y verificar inicio, cambio/recuperación de contraseña y reglas antes de migrar `.data`.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\server\security\firebase-auth.ts; C:\dev\proyectos\sinergia-tech\src\server\security\auth.ts; C:\dev\proyectos\sinergia-tech\src\server\db\firebase-admin.ts; C:\dev\proyectos\sinergia-tech\src\lib\firebase\client.ts; C:\dev\proyectos\sinergia-tech\src\components\admin\AdminAuthContext.tsx; C:\dev\proyectos\sinergia-tech\src\components\admin\ForcePasswordChange.tsx; C:\dev\proyectos\sinergia-tech\src\app\login\components\LoginView.tsx; C:\dev\proyectos\sinergia-tech\src\app\api\admin\auth\route.ts; C:\dev\proyectos\sinergia-tech\src\app\api\admin\crm\route.ts; C:\dev\proyectos\sinergia-tech\src\app\api\admin\users\route.ts; C:\dev\proyectos\sinergia-tech\src\app\admin\usuarios\page.tsx; C:\dev\proyectos\sinergia-tech\src\app\admin\usuarios\UsersRolesManager.tsx; C:\dev\proyectos\sinergia-tech\scripts\provision-super-admin.mjs; C:\dev\proyectos\sinergia-tech\package.json; C:\dev\proyectos\sinergia-tech\src\types\platform.ts; C:\dev\proyectos\sinergia-tech\src\server\security\permissions.ts; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se enfocó el hero en beneficios comerciales y se retiraron promesas no verificadas de atención por WhatsApp y tiempos de respuesta. Se corrigió la confirmación del formulario para no declarar éxito si no llegó a Firestore o al webhook; el sitemap excluye `/pagos` por su `noindex`.
**Resultado:** TypeScript, build de producción y `git diff --check` pasan. Revisión local en móvil sin desbordamiento horizontal; la portada publicada aún conserva la versión anterior. Firestore en producción y la llegada efectiva del lead al CRM siguen sin verificarse; no se envió ningún lead de prueba.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Verificar con un lead sintético autorizado que Firestore/CRM lo persiste en producción y confirmar notificación antes de pautar.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\app\api\contact\route.ts; C:\dev\proyectos\sinergia-tech\src\app\page.tsx; C:\dev\proyectos\sinergia-tech\src\app\sitemap.ts; C:\dev\proyectos\sinergia-tech\src\components\home\Hero\HeroCopy.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\Hero\HeroShowcase.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\HomeContactCta.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\QuickLead\QuickLeadForm.tsx; C:\dev\proyectos\sinergia-tech\src\components\layout\PageShell.tsx; C:\dev\proyectos\sinergia-tech\src\components\ui\WhatsAppFloat.tsx; C:\dev\proyectos\sinergia-tech\src\content\brand.ts; C:\dev\proyectos\sinergia-tech\src\lib\site-config.ts; C:\dev\proyectos\sinergia-tech\src\server\ai\gemini-client.ts; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se revisó la propiedad de GA4 abierta y el código de analítica de SinergIA Tech para entender la ausencia de vistas.
**Resultado:** El informe panorámico muestra 0 usuarios, 0 eventos y ninguna vista en los últimos 28 días. La carga local de GA4 `G-NF720G6B0D` y GTM está condicionada a que `sinergia-consent` sea `granted`; el GTM local es `GTM-54VT4PBS`, distinto de `GTM-538C29RD` compartido por Pablo. No se confirmó el estado en tiempo real ni qué versión está desplegada.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Comparar el contenedor configurado en GTM con `GTM-54VT4PBS`, verificar el consentimiento del navegador y probar una visita aceptada en producción con Tiempo real abierto; revisar por qué no aparecen datos tras la prueba.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se corrigió en el código el ID del contenedor de Google Tag Manager para que coincida con el GTM-538C29RD confirmado en las capturas de Pablo. Se auditó el registro actual de leads y conversiones.
**Resultado:** Los formularios guardan leads mediante el backend Firestore y el CRM; los clics de WhatsApp/llamada y comienzo de formulario actualmente solo se envían a las etiquetas GA4/Meta/TikTok tras aceptar cookies, no quedan registrados como actividad del CRM. No se pudo consultar la configuración de Vercel porque la CLI no está instalada en este entorno. Sin publicación, los cambios no afectan el sitio activo.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Publicar el cambio de GTM tras revisión; verificar que `FIREBASE_SERVICE_ACCOUNT_JSON` esté disponible en producción sin copiar su valor al chat; probar GA4 en tiempo real y comprobar persistencia real de leads. Antes de pagar publicidad, revisar webhooks/Meta CAPI y añadir persistencia en CRM de los clics de contacto.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\analytics\GoogleTagManager.tsx; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se publicó en `main` el conjunto de cambios locales, incluida la corrección del GTM a `GTM-538C29RD`.
**Resultado:** Push exitoso en `cc89fa2`. La verificación previa de GA4 mostró 0 usuarios/eventos/vistas en 28 días; no se verificó el despliegue ni se confirmó la causa en tiempo real. El 500 de `/api/admin/auth` de la captura queda pendiente de revisar en producción.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar el despliegue y errores actuales; comprobar `/api/admin/auth`, el consentimiento de cookies y GA4 Tiempo real. Pablo compartirá los errores que vea.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se añadió el registro de clics de WhatsApp, llamadas, inicio de formulario y pagos al registro operativo que consulta el CRM, limitado a eventos permitidos y a consentimiento aceptado. Se incorporó una tarjeta en CRM y se alineó GTM con el contenedor confirmado por Pablo.
**Resultado:** `npm run lint` y `git diff --check` pasan. El panel muestra los últimos clics que existan en los registros disponibles; su operación en producción requiere publicar el código y que Firestore esté configurado.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Publicar el commit, probar un clic en producción y verificar que aparece en el CRM y en GA4.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\app\api\analytics\events\route.ts; C:\dev\proyectos\sinergia-tech\src\components\analytics\ConversionTracking.tsx; C:\dev\proyectos\sinergia-tech\src\app\admin\components\CrmLeadsSection.tsx; C:\dev\proyectos\sinergia-tech\src\components\analytics\GoogleTagManager.tsx; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se reprodujo el 500 de producción en `GET /api/admin/auth` y se contrastó el CRM/ERP con Vermilion Routes.
**Resultado:** `/login` y `/api/health` responden 200, pero `/api/admin/auth` devuelve 500 sin cuerpo. El GET del código debería responder 200 con indicadores de configuración, incluso si Firebase Admin no inicializa; la causa requiere logs de función de Vercel. Firebase Authentication y Firestore muestran usuario/perfil `super` activo. SinergIA define CRM de leads/contactos, proyectos, tareas, cotizaciones, órdenes, pagos y auditoría; el acceso impide verificar esos flujos en producción. Vermilion cuenta con leads, reservas, métricas comerciales y clics de WhatsApp persistidos en Firestore; su foco es reservas/marketing y no se encontró ERP de proyectos/tareas/cotizaciones equivalente. Los fallos de DNS de Google y React #418 son independientes del login.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar logs de Vercel para la invocación `api/admin/auth`; corregir y probar el acceso antes de comparar flujos autenticados.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se inició el entorno local en el puerto 3000 para probar el acceso CRM/ERP después del 500 de producción.
**Resultado:** `http://localhost:3000/login` responde 200; `GET /api/admin/auth` devuelve `configReady:true` y `adminSdkReady:true`, y `/api/health` devuelve 200. No se envió ninguna credencial ni se completó el inicio de sesión. El DNS de este entorno tampoco resuelve `www.googletagmanager.com`, así que ese error de Analytics no se corrige cambiando el código del sitio. El navegador automatizado ya estaba ocupado y no se pudo reproducir el React #418 localmente.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Pablo debe probar el login en localhost:3000 y comunicar el resultado; luego continuar con el error de autenticación si persiste.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se cambió el script de tema del layout al componente `next/script` con estrategia `beforeInteractive` y se hicieron más claros los errores del inicio Firebase/backend.
**Resultado:** `npm run lint` pasa. En localhost:3000, login y GET de auth responden 200; POST con token inválido responde 403 como corresponde. DNS de Firebase resuelve, pero el DNS de `www.googletagmanager.com` falla en este entorno. El login real queda pendiente de un nuevo intento; no se usaron credenciales.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Recargar localhost:3000/login sin extensiones y probar acceso; el mensaje ahora distingue credenciales, red/configuración Firebase y errores HTTP del backend.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\app\layout.tsx; C:\dev\proyectos\sinergia-tech\src\components\admin\AdminAuthContext.tsx; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se auditó el rastreo público de `https://sinergia.ing/`, sus metadatos, robots, sitemap, `llms.txt` y señales de captación/medición relevantes para publicidad.
**Resultado:** Inicio, robots, sitemap, health y llms.txt respondieron 200; el sitemap lista 11 páginas indexables. La captura de Screaming Frog señala 6 URLs con imágenes sin ALT, 7 con imágenes >100 kB, 14 sin dimensiones, 6 con poco contenido, metadescripciones fuera de longitud en 4, y falta `X-Frame-Options` en 49 respuestas. `/pagos` está intencionalmente `noindex,nofollow` y fuera del sitemap. El endpoint health prueba disponibilidad, no Firebase ni entrega de leads. La pauta debe quedar temporalmente pausada o con presupuesto mínimo hasta confirmar conversiones/leads reales; la última revisión anotada de GA4 reportó cero datos en 28 días y no hay verificación actual de campaña ni de su rentabilidad. No se editaron archivos SEO ni se publicó nada.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar Search Console/Bing Webmaster, corregir ALT/imágenes y reforzar contenido de servicios/casos con evidencia; probar formulario, persistencia, eventos GA4/GTM y conversiones publicitarias en producción antes de reanudar inversión.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-09] - SinergIA Tech - Codex
**Qué se hizo:** Se corrigió el seguimiento de vistas para registrar `page_view` tras aceptar cookies y en cada cambio de ruta del App Router; el rastreo sigue condicionado al consentimiento. Se rehízo la columna de accesos flotantes con WhatsApp, llamada e IA en ese orden y se eliminó la regla que ocultaba el conjunto sobre el hero o el pie.
**Resultado:** `npm run lint` y `git diff --check` pasan. La vista local mostró los tres accesos; no se aceptaron cookies para evitar contaminar GA4 con tráfico de desarrollo. La recepción de datos en producción queda pendiente de publicar y verificar que el ID de medición `G-...` del flujo activo coincide con el configurado en código.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Publicar el cambio, verificar en GA4 Tiempo real con consentimiento aceptado y confirmar el ID de medición del flujo web si sigue sin registrar vistas.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\analytics\GoogleTagManager.tsx; C:\dev\proyectos\sinergia-tech\src\components\ai\SinergiaChatbot.tsx; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-10] - SinergIA Tech - Codex
**Qué se hizo:** Se ajustaron los accesos flotantes de escritorio, ocultándolos sobre el primer bloque y el pie; se ocultaron en móvil. Se rediseñó el hero de proyectos y se añadieron acentos de color a la navegación inferior móvil.
**Resultado:** `npm run lint` y `git diff --check` pasan. Se revisaron visualmente proyectos en escritorio y móvil de 360 px en ambos temas, y la posición del panel de IA en escritorio. La revisión móvil no cubre todas las rutas ni dispositivos.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Completar auditoría móvil del resto de rutas y verificar el despliegue antes de publicar.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\ai\SinergiaChatbot.tsx; C:\dev\proyectos\sinergia-tech\src\components\layout\MobileBottomNav.tsx; C:\dev\proyectos\sinergia-tech\src\app\proyectos\components\ProjectsHero.tsx; C:\dev\proyectos\sinergia-tech\src\app\proyectos\components\ProjectCatalog.tsx; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-10] - SinergIA Tech - Codex
**Qué se hizo:** Se acotó el panel de IA al viewport y se posicionó inmediatamente sobre el botón flotante; se actualizó el hero de Proyectos con un diagrama animado que respeta movimiento reducido y una propuesta de valor más concreta. Se ajustaron el titular principal, el destino de Precios, la composición del bloque de oferta y el hero/formulario de Contacto.
**Resultado:** `npm run lint` y `git diff --check` pasan; `/proyectos` responde 200 en localhost:3001. La revisión visual con navegador quedó bloqueada porque la sesión estaba ocupada; no se publicó.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar la vista en navegador local, incluyendo tamaños bajos de ventana y movimiento reducido; revisar las bifurcaciones de cada proyecto cuando terminen.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\ai\SinergiaChatbot.tsx; C:\dev\proyectos\sinergia-tech\src\app\proyectos\components\ProjectsHero.tsx; C:\dev\proyectos\sinergia-tech\src\app\contacto\components\ContactHero.tsx; C:\dev\proyectos\sinergia-tech\src\app\contacto\page.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\EntryOffer\EntryOffer.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\Hero\HeroCopy.tsx; C:\dev\proyectos\sinergia-tech\src\app\globals.css; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-10] - SinergIA Tech - Codex
**Qué se hizo:** Se refinó el panel de IA para que el saludo quede visible al abrirlo y el panel se ajuste a la ventana; se mejoró el hero de Proyectos con imágenes reales y movimiento sutil, y se pulieron navegación a Precios/Contacto y textos de contacto sin plazos no verificados.
**Resultado:** `npm run lint` (`tsc --noEmit`) y `git diff --check` pasan. Revisado visualmente en localhost:3001 en escritorio y móvil; el chat muestra el saludo y en móvil no se superponen los accesos flotantes con hero o pie. Sin publicación.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Verificar page_view y despliegue en producción tras una publicación autorizada; revisar las bifurcaciones de proyectos cuando terminen.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\ai\SinergiaChatbot.tsx; C:\dev\proyectos\sinergia-tech\src\app\proyectos\components\ProjectsHero.tsx; C:\dev\proyectos\sinergia-tech\src\app\contacto\components\ContactHero.tsx; C:\dev\proyectos\sinergia-tech\src\app\contacto\components\ContactForm.tsx; C:\dev\proyectos\sinergia-tech\src\app\contacto\page.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\EntryOffer\EntryOffer.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\Hero\HeroCopy.tsx; C:\dev\proyectos\sinergia-tech\src\app\globals.css; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-10] - SinergIA Tech - Codex
**Qué se hizo:** Se completó la revisión responsive pendiente: los accesos flotantes aparecen solo fuera del hero, el pie y el formulario; el chat queda compacto y sobre sus botones. Se afinó la navegación a los anclajes de Precios y Contacto, y se revisó el flujo de carga de GA4/GTM tras consentimiento.
**Resultado:** La vista local se revisó en escritorio y móvil (360 × 740): los anclajes quedan visibles bajo la cabecera, el formulario no queda tapado y el chat conserva su campo de entrada. `npx tsc --noEmit` y `git diff --check` pasan. La carga local de las etiquetas tras aceptar cookies fue visible; la recepción de eventos en GA4 de producción queda pendiente de una publicación autorizada y comprobación en Tiempo real.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Cuando Pablo autorice publicar, verificar en GA4 Tiempo real que `G-NF720G6B0D` recibe page_view y revisar los datos de producción.
**Archivos modificados:** C:\dev\proyectos\sinergia-tech\src\components\ai\SinergiaChatbot.tsx; C:\dev\proyectos\sinergia-tech\src\components\analytics\GoogleTagManager.tsx; C:\dev\proyectos\sinergia-tech\src\app\proyectos\components\ProjectsHero.tsx; C:\dev\proyectos\sinergia-tech\src\app\contacto\components\ContactHero.tsx; C:\dev\proyectos\sinergia-tech\src\app\contacto\page.tsx; C:\dev\proyectos\sinergia-tech\src\components\home\EntryOffer\EntryOffer.tsx; C:\dev\proyectos\sinergia-tech\src\components\layout\MobileBottomNav.tsx; C:\dev\proyectos\sinergia-tech\src\components\layout\SiteFooter\SiteFooter.tsx; C:\dev\proyectos\sinergia-tech\src\components\layout\SiteHeader\SiteHeader.tsx; C:\dev\proyectos\sinergia-tech\src\content\brand.ts; C:\dev\proyectos\sinergia-tech\src\content\navigation.ts; C:\dev\proyectos\sinergia-tech\AVANCE.md.

## [2026-12-10] - sinergia-tech - Codex
**Qué se hizo:** Se integró una utilidad local de auditoría SEO que combina Lighthouse y Screaming Frog SEO Spider CLI, con entrada de URL y exportaciones Markdown/CSV.
**Resultado:** Instaladas las dependencias de desarrollo `lighthouse` y `chrome-launcher`; confirmado que la CLI local de Screaming Frog admite los argumentos y filtros configurados. No se ejecutó un rastreo real por falta de URL.
**Skills usadas/modificadas:** modularidad-archivos, registrar-avance.
**Próximos pasos:** Ejecutar `npm run seo:audit -- https://dominio.com` para generar el primer paquete de informes.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/.gitignore, C:/dev/proyectos/sinergia-tech/README.md, C:/dev/proyectos/sinergia-tech/package.json, C:/dev/proyectos/sinergia-tech/package-lock.json, C:/dev/proyectos/sinergia-tech/scripts/seo-audit.mjs, C:/dev/proyectos/sinergia-tech/scripts/seo-audit/lighthouse.mjs, C:/dev/proyectos/sinergia-tech/scripts/seo-audit/screaming-frog.mjs, C:/dev/proyectos/sinergia-tech/scripts/seo-audit/report.mjs, C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-10] - sinergia-tech - Codex
**Qué se hizo:** Se analizaron el resumen de Screaming Frog y la medición Lighthouse; se corrigieron la URL base canónica, estructura de listas, contraste, botones táctiles y se optimizaron cuatro capturas.
**Resultado:** La comprobación TypeScript y la compilación de producción terminaron correctamente. Las incidencias de Frog requieren exportaciones con URLs individuales y una nueva medición tras publicar; la CLI indicó licencia inválida.
**Skills usadas/modificadas:** modularidad-archivos, registrar-avance.
**Próximos pasos:** Comparar rastreo detallado y volver a medir Lighthouse tras el despliegue autorizado.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/lib/site-config.ts, C:/dev/proyectos/sinergia-tech/src/components/home/Process/Process.tsx, C:/dev/proyectos/sinergia-tech/src/components/home/Hero/HeroShowcase.tsx, C:/dev/proyectos/sinergia-tech/src/components/home/BrandBand.tsx, C:/dev/proyectos/sinergia-tech/src/components/home/FeaturedProjects/, C:/dev/proyectos/sinergia-tech/src/app/globals.css, C:/dev/proyectos/sinergia-tech/src/styles/tokens.css, C:/dev/proyectos/sinergia-tech/public/llms.txt, C:/dev/proyectos/sinergia-tech/public/images/projects/, C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-10] - sinergia-tech - Codex
**Qué se hizo:** Se revisó el rastreo interno de Screaming Frog; se añadió H1 a la portada y se corrigió la generación de la imagen social para incluir el logo con una URL nueva.
**Resultado:** Compilación de producción correcta; el HTML generado contiene H1, dominio canónico con www e imagen social nueva. Los detalles de enlaces e imágenes requieren exportaciones adicionales de Screaming Frog.
**Skills usadas/modificadas:** modularidad-archivos, registrar-avance.
**Próximos pasos:** Verificar despliegue y repetir rastreo y Lighthouse en producción.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/Hero/HeroCopy.tsx, C:/dev/proyectos/sinergia-tech/src/lib/site-config.ts, C:/dev/proyectos/sinergia-tech/scripts/generate-og.mjs, C:/dev/proyectos/sinergia-tech/public/images/og/sinergia-og.svg, C:/dev/proyectos/sinergia-tech/public/images/og/sinergia-og-logo.png, C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-10] - sinergia-tech - Codex
**Qué se hizo:** Se actualizó el mensaje principal del sitio y se publicó una presentación en Facebook desde Meta Business Suite. Se creó una tarea diaria para publicaciones y se preparó un catálogo de servicios profesionales en Meta.
**Resultado:** Compilación correcta y publicación de Facebook confirmada. La creación del catálogo queda pendiente de confirmar las condiciones de Meta.
**Skills usadas/modificadas:** publicar-contenido, registrar-avance.
**Próximos pasos:** Finalizar el catálogo tras confirmar las condiciones y comprobar el funcionamiento de las publicaciones diarias.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/content/brand.ts, C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-10] - sinergia-tech - Codex
**Qué se hizo:** Se preparó un publicador local para Facebook basado en la API oficial de Meta y una cola de texto, sin uso continuo de IA.
**Resultado:** La sintaxis se comprobó; el envío y el programador no están configurados ni probados con Meta. La frecuencia se limitó a una publicación cada 24 horas por precaución y el proceso se detiene ante envíos inciertos.
**Skills usadas/modificadas:** registrar-avance.
**Próximos pasos:** Configurar permisos y token de página, preparar contenido, probar publicación y definir métricas antes de activar el programador.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/scripts/social-publisher/publish.mjs, C:/dev/proyectos/sinergia-tech/scripts/social-publisher/README.md, C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-10] - sinergia-tech - Codex
**Qué se hizo:** Se prepararon 14 textos para Facebook y un informe CSV de visualizaciones y clics para las publicaciones registradas por el bot; se revisaron los permisos de Pages API en la app SinergIA.
**Resultado:** Meta muestra los permisos de publicación y estadísticas como listos para prueba, pero la conexión y la programación del bot siguen pendientes de autorización y verificación real; la automatización diaria anterior continúa activa.
**Skills usadas/modificadas:** reglas-seguridad, publicar-contenido, modularidad-archivos, registrar-avance.
**Próximos pasos:** Autorizar el acceso a la página, configurar token seguro, validar la API y cambiar de programador sin duplicar publicaciones.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/scripts/social-publisher/contenido.json, C:/dev/proyectos/sinergia-tech/scripts/social-publisher/metrics.mjs, C:/dev/proyectos/sinergia-tech/scripts/social-publisher/README.md, C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-10] - sinergia-tech - Codex
**Qué se hizo:** Se completó el consentimiento de Meta para la app SinergIA con acceso de publicación y estadísticas, limitado a la página Sinergia Tech.
**Resultado:** Meta confirmó la vinculación de la cuenta. El token de página, su almacenamiento seguro y la ejecución programada del bot siguen pendientes de configurar y verificar.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Obtener y validar un token de página apropiado, configurar el programador y comprobar la medición real antes de sustituir la tarea diaria existente.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-18] - SinergIA Tech - Codex
**Qué se hizo:** Se rehízo la portada con una dirección editorial inspirada en estudios digitales como Cuberto: hero tipográfico de gran escala, tarjetas de proyectos con zoom, lista de servicios con acentos cromáticos, marquee de marcas, bloque de métricas y cierre de contacto integrado.
**Resultado:** Se conservaron el contenido, las rutas de proyectos, el formulario rápido y los enlaces de contacto de SinergIA Tech. `npm run lint` y `npm run build` pasan; la revisión visual desktop y mobile comprobó claro/oscuro y no encontró overflow horizontal en 390 px. La consola local solo mostró fallos DNS de GTM/GA4 externos.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar la aprobación visual de Pablo y, si la confirma, decidir si la misma dirección editorial se extiende a `/servicios`, `/proyectos`, `/nosotros` y `/contacto` antes de publicar.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/CubertoHome/CubertoHome.tsx; C:/dev/proyectos/sinergia-tech/src/app/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/globals.css; C:/dev/proyectos/sinergia-tech/src/components/layout/SiteHeader/SiteHeader.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-18] - SinergIA Tech - Codex
**Qué se hizo:** Se corrigió la dirección visual de la portada para alinearla con el símbolo oficial: se generaron cuatro visuales abstractos nuevos para sistemas, automatización, IA e integración; se reemplazaron las capturas de proyectos usadas como identidad institucional; y se actualizaron los tokens globales, la navegación móvil y los acentos editoriales a navy, azul eléctrico, cyan, aqua y blanco.
**Resultado:** La portada ya no usa coral, violeta, lima, amarillo o naranja como colores de marca. Se actualizó el manual existente a la versión 1.1 con la paleta derivada del logo y reglas explícitas para imágenes institucionales y capturas de proyectos. `npm run lint` y `npm run build` pasan. La comprobación visual en claro/oscuro y móvil (390 px) confirmó contraste, carga de imágenes nuevas y ausencia de overflow horizontal; la consola solo reporta fallos DNS externos de GTM/GA4.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, imagegen, registrar-avance.
**Próximos pasos:** Revisar la aprobación visual de Pablo y decidir si esta paleta se extiende a las páginas internas antes de publicar.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/public/images/brand/sinergia-hero-systems.png; C:/dev/proyectos/sinergia-tech/public/images/brand/sinergia-process-flow.png; C:/dev/proyectos/sinergia-tech/public/images/brand/sinergia-ai-core.png; C:/dev/proyectos/sinergia-tech/public/images/brand/sinergia-data-network.png; C:/dev/proyectos/sinergia-tech/src/components/home/CubertoHome/CubertoHome.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/MobileBottomNav.tsx; C:/dev/proyectos/sinergia-tech/src/app/globals.css; C:/dev/proyectos/sinergia-tech/docs/BRAND-MANUAL.md; C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-18] - SinergIA Tech - Codex
**Qué se hizo:** Se reemplazó la portada visible por una experiencia de scrollytelling inspirada en el ritmo del hero de Alethia: escena fija de casi dos pantallas, imagen propia con zoom por scroll, órbitas, nodos, señales flotantes, salida progresiva del primer mensaje y entrada de una segunda narrativa.
**Resultado:** La home conserva rutas, proyectos, servicios, formulario y canales de contacto, pero abandona la composición anterior. Se comprobó desktop, móvil a 390 px y modo oscuro; el scroll no genera overflow horizontal. `npm run lint` y `npm run build` pasan. La consola local solo reporta errores DNS de GTM/GA4 externos.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, modern-web-guidance, registrar-avance.
**Próximos pasos:** Revisar la aprobación visual de Pablo y, si la confirma, llevar el mismo lenguaje de escenas y transiciones a las páginas internas prioritarias.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/components/home/AlethiaHome/AlethiaHome.tsx; C:/dev/proyectos/sinergia-tech/src/app/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/globals.css; C:/dev/proyectos/sinergia-tech/src/components/layout/SiteHeader/SiteHeader.tsx; C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-18] - SinergIA Tech - Codex
**Qué se hizo:** Ante el rechazo de la dirección visual actual, se preparó un reinicio documentado de la web institucional para compartir con otra IA junto con el logo. Se redactaron ocho MD autocontenidos sobre contexto, marca, negocio, arquitectura, hero, componentes, implementación y criterios de aprobación.
**Resultado:** La nueva especificación prohíbe imágenes abstractas sin relación con los servicios, capturas ficticias, métricas inventadas y copias literales de referencias. Define una web orientada a captar empresas que necesitan software, automatización e IA aplicada, con validación estricta del hero en desktop, móvil, claro, oscuro y movimiento reducido.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Entregar los MD y el logo a la IA elegida, revisar su propuesta de arquitectura antes de implementar y no publicar la nueva versión sin aprobación visual.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/docs/rebuild-sinergia/00-PROMPT-MAESTRO.md; C:/dev/proyectos/sinergia-tech/docs/rebuild-sinergia/01-MARCA-Y-LOGO.md; C:/dev/proyectos/sinergia-tech/docs/rebuild-sinergia/02-NEGOCIO-Y-CONTENIDO.md; C:/dev/proyectos/sinergia-tech/docs/rebuild-sinergia/03-ARQUITECTURA-DE-LA-WEB.md; C:/dev/proyectos/sinergia-tech/docs/rebuild-sinergia/04-HERO-Y-MOVIMIENTO.md; C:/dev/proyectos/sinergia-tech/docs/rebuild-sinergia/05-SISTEMA-DE-COMPONENTES.md; C:/dev/proyectos/sinergia-tech/docs/rebuild-sinergia/06-IMPLEMENTACION-Y-ENTREGA.md; C:/dev/proyectos/sinergia-tech/docs/rebuild-sinergia/07-CRITERIOS-DE-APROBACION.md; C:/dev/proyectos/sinergia-tech/AVANCE.md

## [2026-12-24] - SinergIA Tech - Antigravity
**Qué se hizo:** Se rediseñó integralmente el sistema visual (Blanco Showroom en modo claro y Azul Metálico Carro Nuevo `#020a1c` en modo oscuro con circuitos integrados PCB), se integró el Bot 3D interactivo de Spline en el Hero que en escritorio abre el Chat IA y al hacer scroll se reduce físicamente hasta estacionarse como miniatura viva de cuerpo entero en la esquina inferior derecha, se implementó el carrusel automático infinito de 3 tarjetas en escritorio (1 en móvil sin overflow), se reemplazó `Proyectos` por `Bot IA` en `MobileBottomNav`, se homologaron `/servicios`, `/proyectos`, `/contacto` y `/nosotros`, y se actualizaron metadatos SEO, `robots.ts`, `StructuredData` (Schema.org + `FAQPage` + `OfferCatalog`) y `llms.txt`/`llms-full.txt` para GEO 2026.
**Resultado:** `npx tsc --noEmit` con 0 errores, `npm run build` exitoso (35/35 rutas), verificación visual y funcional completa en escritorio (1440x900) y móvil (360x740), y `git push` ejecutado con aprobación explícita de Pablo.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance, carrusel, emil-design-eng, agency-ui-designer.
**Próximos pasos:** Reemplazar testimonios de referencia por citas textuales verificadas adicionales de clientes conforme se recopilen y configurar `GEMINI_API_KEY` en producción si aún no está activa.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/src/app/globals.css; C:/dev/proyectos/sinergia-tech/src/styles/tokens.css; C:/dev/proyectos/sinergia-tech/next.config.ts; C:/dev/proyectos/sinergia-tech/src/app/layout.tsx; C:/dev/proyectos/sinergia-tech/src/app/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/robots.ts; C:/dev/proyectos/sinergia-tech/public/llms.txt; C:/dev/proyectos/sinergia-tech/public/llms-full.txt; C:/dev/proyectos/sinergia-tech/src/components/seo/StructuredData.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/SinergiaStudioHome.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/flagship/HeroSplineSection.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/flagship/CapturesCarouselSection.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/flagship/VisualBentoSection.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/flagship/DigitalBrainCircuitBg.tsx; C:/dev/proyectos/sinergia-tech/src/components/ai/SinergiaChatbot.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/MobileBottomNav.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/SiteFooter/SiteFooter.tsx; C:/dev/proyectos/sinergia-tech/docs/06_UI_Design_System_GEO.md.

## [2026-12-24] - SinergIA Tech - Antigravity (Ronda Final: Bot 3D, Voz, Sin Imágenes Repetidas y SEO Audit)
**Qué se hizo:** Se eliminaron imágenes repetidas en `/servicios` (`ServicesHeroVisual` usa el dashboard exclusivo de SinergIA y `ServiceVisual` usa visuales propios por servicio) y `/proyectos` (`ProjectsHero` usa matriz de telemetría); se creó `public/images/brand/sinergia-bot-head.png` (solo la cabeza del bot) para móvil y cabecera del chat; se creó `DesktopSplineBot.tsx` (en escritorio: seguimiento global del puntero en toda la pantalla, retorno exacto al slot del Hero vía `getBoundingClientRect()`, dock en miniatura tras scroll, ocultamiento en el Footer y salto en tamaño grande junto a la ventana del chat al abrirlo); se extrajo `useSpeechChat.ts` con lectura por voz (TTS `es-EC`) y micrófono (STT) dejando `SinergiaChatbot.tsx` en 468 líneas (< 500); se auditaron y ajustaron títulos (50–60 chars) y metadescripciones (120–160 chars) en todas las rutas incluyendo corte por palabra en `/proyectos/[slug]`, se añadió `BreadcrumbList` en `StructuredData.tsx` y cápsula semántica GEO en Byte-0 SSR en `SinergiaStudioHome.tsx`; se añadió `.open-next/` y `.wrangler/` a `.gitignore`.
**Resultado:** `npx tsc --noEmit` con 0 errores; `npm run build` exitoso (35/35 rutas); auditoría SEO de metadatos 100% OK en todas las páginas públicas; `npm run cf:build` compila Next.js correctamente pero el empaquetado OpenNext falla en Windows nativo únicamente por `EPERM: operation not permitted, symlink` en `firebase-admin` (requiere WSL o CI Linux de Cloudflare Workers Builds). Se advierte además que `src/proxy.ts` usa middleware Node.js experimental en OpenNext Cloudflare.
**Skills usadas/modificadas:** seo-audit, modularidad-archivos, registrar-avance.
**Próximos pasos:** Desplegar desde Cloudflare Workers Builds / WSL (Linux) para evitar `EPERM` de symlinks de Windows; revisar en vivo Core Web Vitals/Lighthouse sobre `https://www.sinergia.ing` tras el despliegue; confirmar citas textuales reales de clientes.
**Archivos modificados:** C:/dev/proyectos/sinergia-tech/.gitignore; C:/dev/proyectos/sinergia-tech/public/images/brand/sinergia-bot-head.png; C:/dev/proyectos/sinergia-tech/src/components/ui/splite.tsx; C:/dev/proyectos/sinergia-tech/src/components/ai/DesktopSplineBot.tsx; C:/dev/proyectos/sinergia-tech/src/components/ai/useSpeechChat.ts; C:/dev/proyectos/sinergia-tech/src/components/ai/SinergiaChatbot.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/flagship/HeroSplineSection.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/SinergiaStudioHome.tsx; C:/dev/proyectos/sinergia-tech/src/components/home/v2/SocialProofBar.tsx; C:/dev/proyectos/sinergia-tech/src/components/layout/MobileBottomNav.tsx; C:/dev/proyectos/sinergia-tech/src/components/seo/StructuredData.tsx; C:/dev/proyectos/sinergia-tech/src/app/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/servicios/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/servicios/components/ServicesHeroVisual.tsx; C:/dev/proyectos/sinergia-tech/src/app/servicios/components/ServicesGrid.tsx; C:/dev/proyectos/sinergia-tech/src/app/servicios/components/ServiceVisual.tsx; C:/dev/proyectos/sinergia-tech/src/app/proyectos/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/proyectos/components/ProjectsHero.tsx; C:/dev/proyectos/sinergia-tech/src/app/proyectos/[slug]/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/contacto/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/nosotros/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/privacidad/page.tsx; C:/dev/proyectos/sinergia-tech/src/app/terminos/page.tsx.
