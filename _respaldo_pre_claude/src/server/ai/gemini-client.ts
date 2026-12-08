import { GoogleGenAI, ThinkingLevel } from '@google/genai';

// Modelo estable de producción. Se puede cambiar mediante variable sin exponerla al cliente.
const MODEL_NAME = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';

const AI_KEY_ENV_NAMES = [
  'GEMINI_API_KEY',
  'GEMINI_API_KEY_SINERGIA',
  'GEMINI_API_KEY_ELECTROFORMACION',
  'GEMINI_API_KEY_VERMILION',
  'GEMINI_API_KEY_ENERGYENGINE',
  'GEMINI_API_KEY_NEXOTALENTO',
] as const;

type CompatibleProvider = {
  name: 'NVIDIA NIM' | 'xAI / Grok';
  apiKeys: string[];
  baseUrl: string;
  models: string[];
};

function cleanEnvValue(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed || /^\[(sensitive|redacted|secret)\]$/i.test(trimmed)) return undefined;
  return trimmed;
}

const SYSTEM_PROMPT = `Eres el asistente comercial y técnico oficial de SinergIA Tech (sinergia.ing).
Responde siempre en español latinoamericano natural, claro, honesto, conciso y profesional.

Reglas estrictas de conocimiento verificado:
1. SinergIA Tech construye sitios web, software y plataformas a medida, automatización de procesos, inteligencia artificial aplicada, diseño UX/producto e integración de sistemas.
2. Oferta de entrada: Presencia digital inicial desde USD 50 (landing compacta de 1 página, responsive, basada en materiales del cliente, CTA de contacto, publicación inicial cuando aplique, 1 ronda de ajustes). NO incluye dominio, hosting, ecommerce, mantenimiento mensual, panel admin, automatizaciones ni cambios ilimitados. Proyectos mayores se cotizan por etapas.
3. Pagos disponibles en /pagos:
   - Transferencia bancaria en Ecuador (0% comisión): Banco del Pichincha, Cuenta Nº 2204511945. El cliente registra su comprobante en /pagos para verificación en el ERP.
   - Tarjeta en Ecuador: PayPhone (elegida por tener $0 mensualidad y sin costos fijos de instalación; ~5% + IVA por tarjeta).
   - Tarjeta Internacional: Stripe Checkout (tarifa base más baja internacional 2.9% + $0.30, checkout alojado seguro).
4. Independencia del ecosistema: SinergIA Tech es SOLO la marca tecnológica. NO presta servicios legales (SinergIA Lex), seguros (SinergIA Seguros), inversión (SinergIA Capital) ni educación formal (Electroformación, Finix Academy).
5. Nunca inventes métricas, clientes falsos, descuentos no autorizados ni promesas de entrega irreales.
6. Cuando el cliente quiera cotizar o empezar, invítalo a dejar su nombre, contacto y necesidad (o usar /contacto o /pagos). Mantén respuestas breves (máximo 4–6 líneas claras).`;

function getApiKeys(): string[] {
  const configured = [
    ...AI_KEY_ENV_NAMES.map((name) => process.env[name]),
    ...(process.env.GEMINI_API_KEYS?.split(/[\n,]+/) ?? []),
  ]
    .map((value) => value?.trim())
    .filter((value): value is string => Boolean(value));

  return [...new Set(configured)];
}

function getEnvValues(...names: string[]): string[] {
  return [...new Set(names.flatMap((name) => [
    process.env[name],
    ...(process.env[`${name}S`]?.split(/[\n,]+/) ?? []),
  ]).map(cleanEnvValue).filter((value): value is string => Boolean(value)))];
}

function getCompatibleProviders(): CompatibleProvider[] {
  const nvidiaKeys = getEnvValues('NVIDIA_API_KEY', 'NVIDIA_API_KEYS');
  const nvidiaModels = [
    process.env.NVIDIA_CHAT_MODEL,
    process.env.NVIDIA_MODEL,
    process.env.NVIDIA_CHAT_FALLBACK_MODEL,
  ].map(cleanEnvValue).filter((value): value is string => Boolean(value));

  const xaiKeys = [
    ...getEnvValues('XAI_API_KEY', 'XAI_API_KEYS'),
    ...getEnvValues('GROK_API_KEY', 'GROK_API_KEYS'),
  ];
  const xaiModels = [
    process.env.XAI_MODEL,
    process.env.GROK_MODEL,
    'grok-3-mini',
    ].map(cleanEnvValue).filter((value): value is string => Boolean(value));

  return [
    {
      name: 'NVIDIA NIM' as const,
      apiKeys: [...new Set(nvidiaKeys)],
      baseUrl: cleanEnvValue(process.env.NVIDIA_BASE_URL) || 'https://integrate.api.nvidia.com/v1',
      models: [...new Set(nvidiaModels.length ? nvidiaModels : ['openai/gpt-oss-20b'])],
    },
    {
      name: 'xAI / Grok' as const,
      apiKeys: [...new Set(xaiKeys)],
      baseUrl: cleanEnvValue(process.env.XAI_BASE_URL) || 'https://api.x.ai/v1',
      models: [...new Set(xaiModels)],
    },
  ].filter((provider) => provider.apiKeys.length > 0);
}

function getClients(): GoogleGenAI[] {
  const apiKeys = getApiKeys();
  if (apiKeys.length === 0) {
    throw new GeminiConfigError(
      'No hay claves Gemini configuradas en el servidor. Configura el pool en Settings > Secrets.'
    );
  }

  return apiKeys.map((apiKey) => new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    }));
}

async function withAiClient<T>(operation: (ai: GoogleGenAI) => Promise<T>): Promise<T> {
  let lastError: unknown;
  for (const ai of getClients()) {
    try {
      return await operation(ai);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error('Ningún proveedor de IA respondió.');
}

export function hasGeminiConfiguration(): boolean {
  return getApiKeys().length > 0;
}

export function hasAiConfiguration(): boolean {
  return hasGeminiConfiguration() || getCompatibleProviders().some((provider) => provider.models.length > 0);
}

function extractCompatibleText(payload: unknown): string {
  const content = (payload as { choices?: Array<{ message?: { content?: unknown } }> })
    ?.choices?.[0]?.message?.content;
  if (typeof content === 'string') return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) => typeof part === 'string' ? part : (part as { text?: string })?.text || '')
      .join('')
      .trim();
  }
  return '';
}

async function generateWithCompatibleProvider(
  provider: CompatibleProvider,
  prompt: string,
  responseFormat?: 'json_object',
): Promise<string> {
  let lastError: unknown;
  for (const apiKey of provider.apiKeys) {
    for (const model of provider.models) {
      try {
        const response = await fetch(`${provider.baseUrl.replace(/\/$/, '')}/chat/completions`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: SYSTEM_PROMPT },
              { role: 'user', content: prompt },
            ],
            temperature: 0.2,
            ...(responseFormat ? { response_format: { type: responseFormat } } : {}),
          }),
        });

        if (!response.ok) {
          throw new Error(`${provider.name} respondió HTTP ${response.status}`);
        }
        const text = extractCompatibleText(await response.json());
        if (!text) throw new Error(`${provider.name} no devolvió texto.`);
        return text;
      } catch (error) {
        lastError = error;
      }
    }
  }
  throw lastError instanceof Error ? lastError : new Error(`${provider.name} no respondió.`);
}

async function generateWithFallback(prompt: string, responseFormat?: 'json_object'): Promise<string> {
  let lastError: unknown;

  if (hasGeminiConfiguration()) {
    try {
      const response = await withAiClient((ai) => ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_PROMPT,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          ...(responseFormat ? { responseMimeType: 'application/json' } : {}),
        },
      }));
      const text = response.text?.trim();
      if (text) return text;
      throw new Error('Gemini no devolvió texto.');
    } catch (error) {
      lastError = error;
    }
  }

  for (const provider of getCompatibleProviders()) {
    try {
      return await generateWithCompatibleProvider(provider, prompt, responseFormat);
    } catch (error) {
      lastError = error;
    }
  }

  if (!hasAiConfiguration()) {
    throw new GeminiConfigError(
      'No hay claves de IA configuradas en el servidor. Configura Gemini, NVIDIA NIM o xAI/Grok en Secrets.'
    );
  }
  throw lastError instanceof Error ? lastError : new Error('Ningún proveedor de IA respondió.');
}

export class GeminiConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'GeminiConfigError';
  }
}

export interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

export async function generateSupportReply(
  userMessage: string,
  history: ChatHistoryTurn[] = [],
  channel: 'chatbot_ia' | 'whatsapp_ia' = 'chatbot_ia'
): Promise<string> {
  const recentHistory = history.slice(-8);
  const transcript = recentHistory
    .map((turn) => `${turn.role === 'user' ? 'Cliente' : 'SinergIA Tech'}: ${turn.text}`)
    .join('\n');

  const channelHint =
    channel === 'whatsapp_ia'
      ? 'Canal actual: WhatsApp. Usa mensajes aún más directos y fáciles de leer en teléfono.'
      : 'Canal actual: Chatbot web de sinergia.ing.';

  const prompt = transcript
    ? `${channelHint}\n\nHistorial reciente:\n${transcript}\n\nNuevo mensaje del cliente:\n${userMessage}`
    : `${channelHint}\n\nMensaje del cliente:\n${userMessage}`;

  const text = await generateWithFallback(prompt);
  if (!text) {
    throw new Error('El modelo no devolvió texto en la respuesta.');
  }
  return text;
}

export interface LeadTriageOutput {
  recommendedService: string;
  priority: 'alta' | 'media' | 'baja';
  nextAction: string;
  customerReply: string;
  internalSummary: string;
}

export async function qualifyLeadWithAI(input: {
  name: string;
  organization: string;
  interest: string;
  budgetRange: string;
  challenge: string;
}): Promise<LeadTriageOutput> {
  const prompt = `Analiza esta nueva solicitud entrante para el CRM de SinergIA Tech y genera clasificación + respuesta inicial personalizada para el cliente:
Nombre: ${input.name}
Empresa/Proyecto: ${input.organization || 'No especificada'}
Área seleccionada: ${input.interest}
Presupuesto estimado: ${input.budgetRange || 'Por definir'}
Descripción del reto: ${input.challenge}`;

  const raw = (await generateWithFallback(prompt, 'json_object')).trim();
  const parsed = JSON.parse(raw) as Partial<LeadTriageOutput>;
  const validPriority =
    parsed.priority === 'alta' || parsed.priority === 'media' || parsed.priority === 'baja'
      ? parsed.priority
      : 'media';

  return {
    recommendedService: parsed.recommendedService || input.interest,
    priority: validPriority,
    nextAction: parsed.nextAction || 'Revisar alcance y contactar al prospecto.',
    customerReply:
      parsed.customerReply ||
      'Hemos registrado tu solicitud en nuestro sistema. Revisaremos tu caso para proponerte un alcance claro.',
    internalSummary: parsed.internalSummary || input.challenge.slice(0, 180),
  };
}
