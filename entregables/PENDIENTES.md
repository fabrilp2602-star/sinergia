# PENDIENTES — SinergIA Tech
**Fecha:** 2026-12-08

## PRIORIDAD CRÍTICA (bloquean clientes reales)

### 1. Base de datos persistente
- **Problema:** Todos los leads, pagos y conversaciones se pierden en Vercel (store usa /tmp)
- **Acción:** Integrar Supabase o Vercel KV
- **Variables requeridas:** DATABASE_URL / SUPABASE_URL + SUPABASE_ANON_KEY + SUPABASE_SERVICE_ROLE_KEY
- **Responsable:** Propietario debe autorizar e integrar

### 2. SESSION_SECRET en Vercel
- **Problema:** Sin esta variable, el admin panel falla aleatoriamente en producción
- **Acción:** Ir a Vercel Dashboard → Settings → Environment Variables → Agregar SESSION_SECRET con valor random de 32+ bytes
- **Comando para generar:** `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- **Responsable:** Propietario

### 3. GEMINI_API_KEY en Vercel
- **Problema:** Sin clave de IA, el chatbot y el triage de leads no funcionan
- **Acción:** Configurar GEMINI_API_KEY en Vercel Secrets
- **Responsable:** Propietario

## PRIORIDAD ALTA

### 4. Rate limiting distribuido
- **Problema:** Rate limiter en memoria es inefectivo con múltiples instancias Vercel
- **Solución:** Vercel KV (Redis) para estado compartido
- **Dependencia:** Requiere la integración de BD del punto 1

### 5. Redacción de PII antes de envío a Gemini
- **Problema:** Nombre, empresa y descripción libre del formulario se envían sin filtrar a Google
- **Solución:** Implementar regex de PII (email, teléfono, cédula/RUC) y reemplazar antes del envío

### 6. Test suite
- **Problema:** No existe ninguna prueba automatizada
- **Acción:** Implementar al menos pruebas de integración para las APIs críticas (/api/contact, /api/ai/chat)

## PRIORIDAD MEDIA

### 7. Google Search Console
- **Acción:** Verificar sinergia.ing en Search Console, enviar sitemap.xml

### 8. Analytics eventos comerciales
- **Acción:** Configurar GA4 events para leads, clics WhatsApp, inicio pago

### 9. Email de contacto
- **Problema:** `site-config.ts` tiene `email: null`
- **Acción:** Definir email corporativo y configurar reenvío en `forwardLead`

## CONFIGURACIONES EXTERNAS REQUERIDAS (solo nombres de variables)

Variables de entorno pendientes de configurar en Vercel:
- `SESSION_SECRET`
- `GEMINI_API_KEY`
- `DATABASE_URL` o `SUPABASE_URL` + `SUPABASE_ANON_KEY` + `SUPABASE_SERVICE_ROLE_KEY`
- `WHATSAPP_VERIFY_TOKEN`
- `WHATSAPP_APP_SECRET`
- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
