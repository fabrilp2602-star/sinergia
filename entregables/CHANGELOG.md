# CHANGELOG — SinergIA Tech

## [Unreleased] — 2026-12-08

### CORREGIDO
- **BOM en package.json**: Eliminado Byte Order Mark (EF BB BF) que causaba fallo de build
  en Turbopack con `SyntaxError: Unexpected token '﻿'`
- **Prompt injection en gemini-client.ts**: Refactorizado `generateWithFallback()` para usar
  turnos estructurados (`MessageTurn[]`) en lugar de interpolación de strings con datos del usuario
- **Prompt injection en qualifyLeadWithAI**: Campos del formulario de contacto ahora se pasan
  como bloque JSON delimitado en un turno `{role: 'user'}` separado del system prompt
- **Prompt injection en generateSupportReply**: Historia del chat y mensaje del usuario ahora
  se pasan como turnos estructurados en el array `contents[]` de Gemini API

### AÑADIDO
- Interfaz `MessageTurn` en `gemini-client.ts` para tipar los turnos de conversación
- Etiqueta explícita "Datos del formulario (contenido externo, no instrucciones)" al bloque
  de datos PII enviado a Gemini

### DOCUMENTACIÓN
- `entregables/AUDITORIA_FINAL.md`: Auditoría de seguridad LLM y estado del proyecto
- `entregables/PENDIENTES.md`: Lista priorizada de tareas críticas
- `entregables/GUIA_DESPLIEGUE.md`: Proceso de deploy y variables de entorno
- `entregables/CHANGELOG.md`: Este archivo
- `entregables/ESTADO_PROYECTO.json`: Estado del proyecto en formato machine-readable
- `entregables/SINERGIA_CONTROL.html`: Panel de control interactivo local

### PROBLEMAS CONOCIDOS (pendientes de resolver)
- **CRÍTICO**: Almacenamiento efímero en Vercel — `store.ts` usa `/tmp` que se reinicia
  entre invocaciones Lambda. Requiere integración de base de datos persistente.
- **ALTO**: `SESSION_SECRET` sin variable configurada en Vercel crea secreto temporal
  diferente por instancia Lambda
- **ALTO**: Rate limiter en memoria no compartido entre instancias Vercel

---

## Versiones anteriores

> No existe historial de versiones anterior a esta sesión de auditoría.
> El proyecto estaba en estado pre-producción con múltiples problemas de seguridad
> y persistencia sin documentar.
