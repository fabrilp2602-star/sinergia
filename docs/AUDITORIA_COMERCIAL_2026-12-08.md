# Auditoría comercial y operativa — 8 de diciembre de 2026

## Estado por sección

- **Inicio y hero:** la composición principal está clara, pero las tarjetas flotantes podían invadir la columna del texto y el carrusel cambiaba durante la carga. Se acotaron las tarjetas a la columna visual y se dejó selección manual.
- **Movimiento y métricas:** los componentes `Reveal` iniciaban con opacidad reducida, desplazamiento y escala. Ahora el contenido se renderiza visible y estable desde el primer HTML; se quitó el movimiento continuo del hero.
- **Servicios, proyectos y precios:** existen rutas de servicios y proyectos; el inicio mantiene la oferta de entrada de USD 50 y enlaces de cotización. La vitrina conserva proyectos seleccionables, incluida Vermilion. Conviene contrastar cada promesa/precio con la oferta comercial vigente antes de pautar.
- **Contacto y captación:** `/contacto` solicita nombre, empresa, medio de contacto, interés, rango de presupuesto y necesidad. El formulario corto de inicio pide menos datos para reducir fricción. La API hace triaje de IA cuando está configurado y devuelve una respuesta al flujo del sitio; no está configurado un envío de correo de respuesta automática.
- **Persistencia / CRM:** el almacén actual es `.data/sinergia-platform.json` en desarrollo; en Vercel se dirige a `/tmp/sinergia-data`, que no es persistente entre invocaciones. La organización Supabase tiene los proyectos `legal` y `b1-academy`, pero no existe uno para SinergIA Tech. Por eso no debe tratarse el CRM desplegado como registro permanente. La lista de variables de producción de Vercel tampoco contiene `LEAD_WEBHOOK_URL`, SMTP ni credenciales Supabase. La API de contacto ya no confirma el éxito si en Vercel no escribe en un destino duradero ni acepta el webhook.
- **CRM privado:** se añadió el símbolo de SinergIA junto a la marca en el menú de escritorio y el drawer móvil. El aviso de cookies ya no cubre el panel privado ni el login.
- **Idioma, contenido y reseñas:** la aplicación declara `lang="es"`; no hay rutas i18n, sección `/blog` ni sección pública de testimonios. Para no engañar a clientes, publicar testimonios únicamente con comentarios reales y autorización; mientras tanto se pueden crear casos de estudio identificados como casos, sin atribuir frases inventadas a clientes.
- **Agenda y correo:** los conectores de Gmail y Calendar estaban autenticados con una cuenta de Modulares. No se usó para SinergIA ni se programó ninguna reunión. Pablo confirmó que conectará la cuenta personal correcta.

## Datos de prueba retirados

Se eliminaron del almacenamiento local el lead, pago y orden vinculados de forma explícita al recibo `TEST-001` y a la referencia de prueba. Se conservaron las dos conversaciones anónimas porque no tenían una marca inequívoca de prueba. El almacenamiento local está excluido de Git; esto no elimina datos de un despliegue remoto.

## Bloqueos para cerrar la puesta a punto

1. Crear el proyecto `sinergia-lab` en la organización Sinergia. La cotización base del proyecto fue USD 0, pero la organización alcanzó el límite de 2 proyectos gratuitos activos. Pablo autorizó pausar `legal`; Supabase rechazó la pausa porque indica que está hibernando, mientras la consulta de lectura lo devuelve activo. No se modificó ese proyecto. Queda pendiente resolver la discrepancia o cotizar un plan superior.
2. Conectar el correo/calendario personal correcto y configurar el destino real de notificaciones de `info@` y de los formularios.
3. Conectar almacenamiento duradero para que los leads, clientes, proyectos y archivos del CRM sobrevivan al despliegue y queden centralizados en SinergIA Lab.
4. Completar auditoría de conversión de las páginas públicas con los destinos comerciales y medición verificados en producción.

## Verificación de esta sesión

- `npm run lint`: correcto.
- `npm run build`: correcto; Next generó las rutas actuales.
- HTTP local: inicio, servicios, proyectos, nosotros, contacto, privacidad y términos respondieron 200; `/blog` respondió 404.
- La consola del navegador local registró errores de resolución DNS al intentar cargar Google Tag Manager y GA4; esto no confirma fallo en producción.
