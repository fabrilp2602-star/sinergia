# Publicador de Facebook

Este publicador local usa la API oficial de Meta, sin generar contenido con IA en cada ejecución. La cola y el historial se guardan en `.data/social-publisher/`, fuera de git. Publica texto y prepara un CSV de métricas de las publicaciones registradas por el propio bot; no publica imágenes.

Antes de activar un programador se necesita una app de Meta con acceso autorizado a la página, un token de página con permiso `pages_manage_posts` y una versión vigente de Graph API. Guarda las credenciales en un gestor seguro o variables de entorno del proceso, no en archivos compartidos ni en git.

La cola `.data/social-publisher/queue.json` es una lista de objetos con `id` único y `message`. Los textos deben ser originales y revisados. Ejemplo:

```json
[{"id":"presentacion-01","message":"Una página clara ayuda a tus clientes a entender cómo contactarte. Conoce SinergIA Tech: https://www.sinergia.ing/"}]
```

Hay 14 textos preparados en `contenido.json`. La cola inicial es una copia independiente de ese archivo. No se sincroniza automáticamente con publicaciones creadas por otras herramientas: antes de activar este publicador hay que detener el programador anterior y verificar la última publicación en Meta.

Con `META_PAGE_ID`, `META_PAGE_ACCESS_TOKEN` y `META_GRAPH_VERSION` configurados, ejecuta `node scripts/social-publisher/publish.mjs --dry-run` para revisar la siguiente entrada. Sin `--dry-run` publica una sola entrada y registra el ID que devuelve Meta. Se deja un mínimo de 24 horas entre publicaciones confirmadas.

El proceso deja la cola detenida si Meta rechaza el envío, si se agota el tiempo de espera o si no se puede confirmar el resultado. Antes de reanudar hay que revisar la página y el archivo `state.json`, para evitar publicaciones duplicadas. Si una interrupción deja `publisher.lock`, verifica que no haya otro proceso en ejecución antes de retirarlo. La programación del sistema y los permisos de Meta deben configurarse y comprobarse por separado. Una PC apagada no ejecuta tareas locales.

`node scripts/social-publisher/metrics.mjs` consulta las métricas `post_media_view` y `post_clicks` y escribe `metricas.csv`. Meta puede no proporcionar determinadas métricas según la versión, los permisos y el tamaño de la página; los errores se anotan y los valores faltantes quedan vacíos. El informe contiene únicamente publicaciones registradas en el estado del bot. Compara publicaciones con antigüedad y exposición similares antes de decidir cuáles promocionar: el orden por clics y visualizaciones no es una garantía de resultados comerciales.
