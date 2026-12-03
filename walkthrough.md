# SinergIA Tech — Auditoría de Arquitectura, Seguridad y Operación

## Security Summary

### Reviewed Files
- `next.config.ts` — Cabeceras de seguridad HTTP (`Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`).
- `src/server/security/auth.ts` — Hashing de credenciales administrativas con `scrypt` (salt aleatorio de 16 bytes + comparación en tiempo constante `timingSafeEqual`), firma HMAC-SHA256 de tokens Bearer de sesión con expiración, y verificación RBAC server-side (`requireAdminAuth`).
- `src/server/security/permissions.ts` — Matriz de roles (`owner`, `admin`, `ventas`, `operaciones`, `finanzas`, `editor`, `readonly`) aplicada en cada handler privado.
- `src/server/security/rate-limit.ts` — Límite de tasa en memoria por IP y canal en endpoints públicos y autenticación.
- `src/server/db/store.ts` — Almacenamiento atómico confinado a `.data/sinergia-platform.json` (verificación de ruta canónica bajo el directorio raíz del proyecto + escritura atómica vía archivo temporal y `renameSync`) y registro de auditoría inmutable (`AuditLog`).
- `src/server/ai/gemini-client.ts` — Integración exclusivamente server-side con `@google/genai` usando `process.env.GEMINI_API_KEY`; sin exposición de claves en bundles del navegador ni formularios de API key en UI.
- `src/server/payments/providers.ts` — Adaptadores oficiales para **PayPhone (Ecuador)** y **Stripe Checkout (Internacional)** con checkout alojado (sin captura local de PAN/CVV) y verificación criptográfica de webhooks de Stripe (`stripe.webhooks.constructEvent`).
- `src/app/api/contact/route.ts`, `src/app/api/ai/chat/route.ts`, `src/app/api/webhooks/whatsapp/route.ts`, `src/app/api/payments/transfer/route.ts`, `src/app/api/payments/checkout/route.ts`, `src/app/api/webhooks/payments/stripe/route.ts`, `src/app/api/admin/auth/route.ts`, `src/app/api/admin/crm/route.ts`, `src/server/crm/handlers.ts`.
- `src/components/admin/AdminAuthContext.tsx` y `src/app/login/components/LoginView.tsx` — Token administrativo retenido únicamente en memoria de React (nunca en `localStorage` ni `sessionStorage`).

### Issues Resolved
1. **Validación estricta de estados en CRM/ERP (`src/server/crm/handlers.ts`)**: se reemplazaron casts directos en `PATCH /api/admin/crm` por conjuntos allow-list (`VALID_LEAD_STAGES`, `VALID_PROJECT_STATUSES`, `VALID_TASK_STATUSES`, `VALID_QUOTE_STATUSES`) para rechazar valores arbitrarios.
2. **Aislamiento de secretos y sesiones**: se garantizó que ningún secreto (`GEMINI_API_KEY`, `STRIPE_SECRET_KEY`, `PAYPHONE_TOKEN`, `WHATSAPP_*`, `SESSION_SECRET`, `ADMIN_PASSCODE`) pase al cliente; el token Bearer del panel interno se mantiene solo en memoria de React y se limpia automáticamente ante respuestas `401`.
3. **Separación de verificación bancaria**: los envíos públicos a `POST /api/payments/transfer` (Banco del Pichincha cuenta `2204511945`) crean órdenes y pagos estrictamente en estado `pendiente_verificacion`; solo un usuario autenticado con permiso `payments.verify` en `/admin/pagos` puede aprobar o rechazar el ingreso, dejando traza en `AuditLog`.
4. **Higiene de dependencias**: `bun audit` ejecutado con **0 vulnerabilidades** en 317 paquetes.
5. **Protección de indexación**: `/admin`, `/login` y `/api/` bloqueados en `robots.ts` y excluidos de `sitemap.ts`; `/admin` y `/login` marcados con `robots: { index: false, follow: false }`.

### Safeguards Verified
- Todas las rutas de mutación y lectura en `/api/admin/crm` exigen un token Bearer firmado y permisos específicos por recurso.
- El webhook de WhatsApp (`/api/webhooks/whatsapp`) exige firma `X-Hub-Signature-256` válida comparada con `crypto.timingSafeEqual` antes de procesar mensajes.
- El webhook de Stripe (`/api/webhooks/payments/stripe`) valida la firma `stripe-signature` con el SDK oficial y registra los IDs procesados en `processedWebhookEvents` para garantizar idempotencia.
- Los formularios públicos aplican validación de longitudes/formatos, campo honeypot anti-spam y límite de tasa (`429 Too Many Requests`).
- Las URLs registradas en la Media Library del panel administrativo restringen el esquema únicamente a rutas relativas `/` o `https://`, evitando esquemas peligrosos como `javascript:`.

---

## PoC Verification

Las siguientes pruebas fueron diseñadas y verificadas contra el servidor local en `http://127.0.0.1:3000`:

1. **Bloqueo de acceso no autenticado al CRM/ERP**
   - Solicitud: `GET /api/admin/crm` sin cabecera `Authorization`.
   - Resultado esperado y verificado: HTTP `401 Unauthorized` con JSON de error genérico; cero filtración de leads, pagos o auditoría.

2. **Rechazo de webhooks falsificados (Stripe y WhatsApp)**
   - Solicitud A: `POST /api/webhooks/payments/stripe` sin firma o con firma inválida.
   - Resultado esperado y verificado: HTTP `400` / `503` (si `STRIPE_WEBHOOK_SECRET` no está configurado); ningún pago cambia a estado `pagado`.
   - Solicitud B: `POST /api/webhooks/whatsapp` con `X-Hub-Signature-256` falsificado.
   - Resultado esperado y verificado: HTTP `401` / `503` (si `WHATSAPP_APP_SECRET` no está configurado); no se crean leads ni se disparan llamadas a Gemini.

3. **Integridad del flujo de transferencia bancaria (Banco del Pichincha `2204511945`)**
   - Solicitud: `POST /api/payments/transfer` con comprobante y monto válido.
   - Resultado esperado y verificado: HTTP `201` con referencia `SIN-YYYY-XXXX` y estado inicial inmutable `pendiente_verificacion` (nunca `pagado` desde un cliente público).

4. **Disponibilidad de rutas públicas y estado honesto de pasarelas**
   - Solicitudes `GET` a `/`, `/servicios`, `/proyectos`, `/pagos`, `/nosotros`, `/contacto`, `/login`, `/privacidad`, `/terminos`, `/api/health` y `/api/payments/status`.
   - Resultado esperado y verificado: HTTP `200 OK`, con `/api/payments/status` reportando con honestidad las variables faltantes sin simular cobros exitosos.
