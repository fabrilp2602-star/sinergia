import { defineCloudflareConfig } from '@opennextjs/cloudflare';

// Configuración OpenNext para desplegar sinergia.ing en Cloudflare Workers
const config = defineCloudflareConfig({});
config.buildCommand = 'npm run build';
export default config;
