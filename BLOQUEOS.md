# Bloqueos activos

## 2026-12-09 - Firebase Auth y perfil inicial
- **Qué falta:** Confirmar la rotación de la clave Firebase Admin que apareció en una salida de herramientas y sustituirla directamente en `.env` y Vercel; agregar a `.env` los valores web `NEXT_PUBLIC_FIREBASE_*` desde la configuración de la app web.
- **Por qué bloquea:** No se debe reutilizar la clave Admin anterior para crear cuentas ni escribir Firestore; el login web tampoco puede iniciar Firebase Auth hasta tener la configuración pública completa.
- **Preparado:** Flujo de Firebase Auth, perfil y roles, script `npm run provision:super`, pantalla de cambio/recovery y administración de usuarios.
- **Después:** Ejecutar el script, verificar el acceso y migrar `.data` con verificación antes de retirar la copia local.
