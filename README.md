<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/6473f990-7563-4dfe-892e-b133531fae89

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
# Auditoría SEO local

La utilidad `npm run seo:audit` recibe una URL (o la pide en la terminal), la analiza con Lighthouse y lanza el rastreo de Screaming Frog SEO Spider instalado en Windows.

```powershell
npm run seo:audit
# También puedes pasarla directamente:
npm run seo:audit -- https://midominio.com
```

Los informes se guardan en `reportes-seo/<dominio>-<fecha>/`: `informe.md`, `resumen.csv`, el HTML y JSON de Lighthouse, y las exportaciones CSV del rastreo. Se requiere Google Chrome. Para instalaciones en otra ruta, define `CHROME_PATH` y/o `SCREAMING_FROG_CLI`.
