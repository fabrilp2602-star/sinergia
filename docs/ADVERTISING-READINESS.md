# SinergIA Tech — preparación para publicidad

## Estado actual

- Los CTA comerciales principales ya pueden dirigir a WhatsApp y el CRM conserva el formulario, el chatbot y los pagos como canales de captura.
- El webhook de WhatsApp Business Cloud está implementado en `/api/webhooks/whatsapp`, pero requiere credenciales y configuración de webhook de Meta.
- El chatbot web guarda conversaciones y puede vincular un lead al CRM, pero las pruebas actuales devuelven `API_KEY_INVALID` en Gemini y no hay una credencial NVIDIA/Grok verificada.
- No se debe iniciar pauta hasta comprobar una conversación IA real, un lead visible en `/admin/crm`, un clic de WhatsApp medido y un pago de prueba conciliado.

## Meta: qué falta para conectar SinergIA Tech

La cuenta de Vermilion contiene un token de usuario, pero no un token de página, Page ID, Pixel ID ni credenciales de WhatsApp Cloud con nombres utilizables por este proyecto. No se copiaron secretos entre proyectos.

Para completar la conexión se necesitan, en el mismo Business Manager/app de Meta:

1. ID de la página de Facebook y token de página con permisos aprobados para publicar.
2. ID de Instagram profesional, si también se publicará allí.
3. Pixel ID o Conversions API dataset ID para medir `PageView`, `Lead`, `Contact` y `Purchase`.
4. Para WhatsApp IA: `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_VERIFY_TOKEN` y `WHATSAPP_APP_SECRET`, además de registrar `https://sinergia.ing/api/webhooks/whatsapp` en Meta.
5. Confirmar que la app de Meta tiene permisos y modo de producción aprobados; el token debe probarse contra la página correcta antes de publicar.

## Pagos

- Transferencia Banco del Pichincha: disponible, sin comisión de pasarela, pero requiere verificación manual.
- PayPhone: opción práctica para Ecuador; la tarifa pública consultada es 5% más IVA sobre esa comisión, sin mantenimiento mensual según su información comercial.
- Stripe: útil para clientes internacionales, pero la cuenta debe estar habilitada para el país y la tarifa final depende del país de la cuenta, tarjeta internacional y conversión.
- DEUNA/DEUNA Orchestration: puede manejar billetera local y proveedores, pero exige comercio, ambiente sandbox/producción, claves públicas/privadas, configuración de conexiones y certificación. DEUNA no publica una comisión universal; debe solicitarse cotización para SinergIA Tech.

Recomendación provisional: mantener transferencia + PayPhone para Ecuador y Stripe para clientes internacionales; comparar una cotización formal de DEUNA antes de reemplazar PayPhone. No se activa una pasarela nueva sin credenciales de producción, webhook firmado, reembolsos y conciliación probados.
