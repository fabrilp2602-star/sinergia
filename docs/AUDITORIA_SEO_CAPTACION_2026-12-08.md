# Auditoría de captación, cookies y visibilidad — 8 de diciembre de 2026

## Resumen

La homepage se sirve y tiene metadatos básicos, pero no hay datos suficientes para afirmar cuántas visitas recibe: falta acceso a la propiedad correcta de Analytics y Search Console. Encontré un problema concreto de consentimiento: Google Analytics y Tag Manager se descargaban antes de la decisión, y los eventos se añadían a `dataLayer` incluso tras rechazar. Eso ya quedó corregido localmente. La captura comercial sigue bloqueada por falta de destino duradero del CRM en producción.

## Hallazgos y cambios aplicados

- **Cookies / medición — corregido localmente:** banner de borde a borde, pegado al borde inferior, de menor altura y con botones visibles, adaptado a móvil. Google Analytics, Tag Manager y Meta Pixel ahora se cargan solo después de aceptar; los eventos de navegador no se envían si la decisión no es aceptación. Meta CAPI también omite el evento cuando el formulario indica que no se aceptaron cookies. Se mantuvieron nombres y IDs existentes, sin sustituir cuentas.
- **Sitemap — corregido localmente:** `/pagos` tenía `noindex` y además se anunciaba en `sitemap.xml`; se retiró del sitemap. La página sigue disponible para clientes que están pagando.
- **Datos estructurados — corregido localmente:** eliminé `LocalBusiness` porque no tenemos dirección ni una base verificada para presentar a SinergIA como establecimiento local. Se mantienen `Organization`, `WebSite` y `Service`. La imagen OG configurada existe en `public/images/og/sinergia-og.png`.
- **Estado de CRM — corregido localmente:** `contactBackendConnected` se marcaba `true` pese a que en Vercel no está configurado un destino persistente confirmado. Ahora es `false`, de acuerdo con el estado operativo documentado.
- **Búsqueda e IA:** hay título, descripción, canonical, Open Graph, Twitter, `robots.txt`, sitemap y marcado estructurado. No hay idiomas alternativos, `hreflang` ni blog; `/blog` devuelve 404. No hay testimonios públicos verificados. No publicaré felicitaciones inventadas como reseñas: se pueden sustituir por casos de trabajo identificados como tales hasta tener citas reales y permiso.
- **Visitas cero:** no comprobable con los accesos actuales. El GA/GTM instalado usa propiedades fijas, pero no tenemos acceso validado a sus informes ni a Search Console. Una página indexable y un `sitemap.xml` no garantizan visitas ni indexación. Para separar indexación, impresiones, clics y visitas hacen falta las cuentas Google correctas y revisión de Search Console/Analytics.
- **Google Business Profile:** no se creó. Google solo admite negocios que atienden cara a cara o visitan clientes; faltan elegibilidad, ciudades/horario/categoría confirmados y el correo Google correcto. La cuenta conectada previamente era la de Modulares y no se usó. No se inventó una dirección ni se abrió una ficha en esa cuenta.

## Concepto de demo IA

La referencia `runonweb.ai` ofrece módulos de IA que corren en el navegador, incluyendo OCR. Un ejemplo de “asistente de facturación” puede mostrar carga de factura de muestra, extracción de emisor/RUC/fecha/ítems/total y revisión antes de exportar. Hay que usar documentos sintéticos, dejar claro que es una demostración y cargar modelos solo tras una acción explícita: el OCR puede descargar modelos grandes y WebGPU/WASM afecta compatibilidad y tiempos. El repositorio del SDK es MIT, pero sus modelos conservan licencias individuales; se debe revisar el modelo OCR elegido antes de incorporarlo. No se integró una librería todavía.

## Prioridades para cerrar antes de pautar

1. Conectar el CRM a almacenamiento duradero y validar que un lead aparece en el panel y llega a `info@` (o webhook/email confirmado). En producción la captura puede rechazar el lead si no hay destino persistente.
2. Conectar la cuenta Google correcta, comprobar acceso a Analytics y Search Console, validar propiedad de `sinergia.ing`, revisar cobertura/sitemap, consultas e impresiones.
3. Confirmar los datos y elegibilidad del Perfil de Negocio. La verificación final podría requerir una acción del propietario dentro de Google.
4. Definir idiomas prioritarios y contenido traducido completo antes de publicar `hreflang`; preparar blog con publicaciones originales fechadas y fuentes, no noticias generadas sin verificación diaria.
5. Añadir demo OCR con archivo ficticio y criterios de privacidad/rendimiento; no recibir facturas reales hasta diseñar almacenamiento, acceso, retención y eliminación.
6. Reemplazar la sección visual actual por una pieza de producto más clara: problema, flujo de escaneo, campos detectados, revisión y CTA. La vitrina de Vermilion es prueba de portafolio, no debe tapar el mensaje del hero.

## Verificación de esta revisión

- `npm run lint`: correcto.
- `npm run build`: correcto.
- Playwright local: banner visible en el borde inferior en desktop y móvil; no carga sobre el texto del hero como tarjeta flotante. No se observó solicitud a Google/Meta/TikTok antes de aceptar.
- No se aceptaron cookies para evitar consentir en nombre del usuario.
- Alcance no verificado: acceso a Google Analytics/Search Console, datos reales de tráfico, envío real de correo, destino CRM de producción, elegibilidad final de ficha Google y rendimiento del OCR en equipos de clientes.
