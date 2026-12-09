# GUÍA DE DESPLIEGUE — SinergIA Tech
**Fecha:** 2026-12-08

## PRE-REQUISITOS

### Variables de entorno obligatorias (Vercel Dashboard)
Ir a: Vercel → sinergia-tech → Settings → Environment Variables

| Variable | Requerida para | Notas |
|---|---|---|
| `SESSION_SECRET` | Panel admin | `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `GEMINI_API_KEY` | Chatbot IA / Lead scoring | Google AI Studio |
| `WHATSAPP_VERIFY_TOKEN` | Webhook WhatsApp | Valor arbitrario |
| `WHATSAPP_APP_SECRET` | Firma HMAC webhooks | Meta Developer Console |
| `WHATSAPP_ACCESS_TOKEN` | Envío de mensajes | Meta Developer Console |
| `WHATSAPP_PHONE_NUMBER_ID` | Envío de mensajes | Meta Developer Console |
| `STRIPE_SECRET_KEY` | Pagos con tarjeta | Stripe Dashboard → sk_live_... |
| `STRIPE_WEBHOOK_SECRET` | Webhook Stripe | Stripe CLI: `stripe listen` |
| `NEXT_PUBLIC_GA_ID` | Analytics | Google Analytics 4 |

### Variable CRÍTICA PENDIENTE (persistencia)
Una de estas alternativas para persistir datos:
- `SUPABASE_URL` + `SUPABASE_ANON_KEY` + `SUPABASE_SERVICE_ROLE_KEY`
- `DATABASE_URL` (PostgreSQL directo)

**Sin esta variable, NO se guardan leads, pagos ni conversaciones en producción.**

---

## PROCESO DE DESPLIEGUE

### 1. Build local (obligatorio antes de push)

```powershell
cd C:\dev\proyectos\sinergia-tech
npm run build
```

Verificar que compile sin errores. TypeScript debe pasar limpio.

### 2. Verificar archivos modificados

```powershell
git status
git diff --stat
```

Revisar que no haya archivos `.env` ni secretos staged.

### 3. Commit y push

```powershell
git add <archivos-específicos>
git commit -m "descripción del cambio"
git push origin main
```

**REGLA: No usar `git push --force` en main/master sin autorización explícita.**

### 4. Vercel despliega automáticamente

- Vercel detecta el push en `main` y crea un nuevo deployment.
- Monitorear en: https://vercel.com/dashboard → sinergia-tech → Deployments
- Tiempo estimado: 1-3 minutos para Next.js 16 con Turbopack.

### 5. Verificar deployment

Después del deploy exitoso:
1. Abrir https://sinergia.ing/
2. Verificar que el chatbot responde
3. Enviar un lead de prueba desde el formulario de contacto
4. Verificar en el panel admin que el lead aparece (si hay BD configurada)

---

## ROLLBACK

Si un deployment falla:
1. Vercel Dashboard → Deployments → seleccionar deployment anterior
2. Click en "Promote to Production"

---

## ARQUITECTURA DE DESPLIEGUE

```
GitHub (main) → Vercel CI/CD → Edge Network
                                    ↓
                              Next.js 16.5 (Turbopack)
                              Serverless Functions (Node.js)
                              ↓
                         APIs externas:
                         - Google Gemini API
                         - WhatsApp Business API
                         - Stripe
                         - [PENDIENTE: Supabase/PostgreSQL]
```

### Rutas de las APIs en producción
| Ruta | Función |
|---|---|
| `/api/contact` | Formulario de contacto |
| `/api/ai/chat` | Chatbot IA |
| `/api/ai/qualify-lead` | Clasificación de leads |
| `/api/payments/checkout` | Stripe Checkout |
| `/api/webhooks/whatsapp` | Webhook Meta |
| `/api/webhooks/payments/stripe` | Webhook Stripe |
| `/api/admin/*` | Panel de administración |

---

## DOMINIO

- **Producción:** https://sinergia.ing/
- **Preview (Vercel):** https://sinergia-tech-*.vercel.app/

## CERTIFICADO SSL

Administrado automáticamente por Vercel (Let's Encrypt). Renovación automática.

---

## NOTAS DE SEGURIDAD

- El archivo `.env` está en `.gitignore` y NUNCA debe commitearse.
- No crear `.env.local` ni `.env.production` — usar solo el `.env` raíz local.
- Las variables de producción se configuran ÚNICAMENTE en Vercel Dashboard.
- `SESSION_SECRET` debe ser único por entorno (dev ≠ prod).
