import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

// Modelo estable de producción. Se puede cambiar mediante variable sin exponerla al cliente.
const MODEL_NAME = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';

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

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new GeminiConfigError(
      'GEMINI_API_KEY no está configurada en el servidor. Configúrala en Settings > Secrets.'
    );
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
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
  const ai = getClient();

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

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
  });

  const text = response.text?.trim();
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
  const ai = getClient();

  const prompt = `Analiza esta nueva solicitud entrante para el CRM de SinergIA Tech y genera clasificación + respuesta inicial personalizada para el cliente:
Nombre: ${input.name}
Empresa/Proyecto: ${input.organization || 'No especificada'}
Área seleccionada: ${input.interest}
Presupuesto estimado: ${input.budgetRange || 'Por definir'}
Descripción del reto: ${input.challenge}`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendedService: {
            type: Type.STRING,
            description: 'Servicio principal recomendado de SinergIA Tech.',
          },
          priority: {
            type: Type.STRING,
            description: 'Prioridad comercial: alta, media o baja.',
          },
          nextAction: {
            type: Type.STRING,
            description: 'Próxima acción concreta para el equipo en el CRM.',
          },
          customerReply: {
            type: Type.STRING,
            description: 'Respuesta breve, clara y útil para mostrar al usuario tras enviar el formulario.',
          },
          internalSummary: {
            type: Type.STRING,
            description: 'Resumen técnico breve para el CRM sin inventar datos.',
          },
        },
        required: [
          'recommendedService',
          'priority',
          'nextAction',
          'customerReply',
          'internalSummary',
        ],
      },
    },
  });

  const raw = (response.text ?? '{}').trim();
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
