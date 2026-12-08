import Stripe from 'stripe';

export interface GatewayStatus {
  provider: 'banco_pichincha' | 'payphone' | 'stripe';
  name: string;
  configured: boolean;
  mode: 'ready' | 'pending_credentials';
  missingEnvVars: string[];
}

export interface CheckoutInitInput {
  orderId: string;
  reference: string;
  amountUsd: number;
  concept: string;
  customerEmail: string;
  customerName: string;
  idempotencyKey: string;
  originUrl: string;
}

export interface CheckoutInitResult {
  configured: boolean;
  provider: 'payphone' | 'stripe';
  checkoutUrl?: string;
  providerOperationId?: string;
  error?: string;
  missingEnvVars?: string[];
}

export function getPaymentGatewaysStatus(): GatewayStatus[] {
  const payphoneMissing: string[] = [];
  if (!process.env.PAYPHONE_TOKEN?.trim()) payphoneMissing.push('PAYPHONE_TOKEN');
  if (!process.env.PAYPHONE_STORE_ID?.trim()) payphoneMissing.push('PAYPHONE_STORE_ID');

  const stripeMissing: string[] = [];
  if (!process.env.STRIPE_SECRET_KEY?.trim()) stripeMissing.push('STRIPE_SECRET_KEY');
  if (!process.env.STRIPE_WEBHOOK_SECRET?.trim()) stripeMissing.push('STRIPE_WEBHOOK_SECRET');

  return [
    {
      provider: 'banco_pichincha',
      name: 'Transferencia Banco del Pichincha (Cta. 2204511945)',
      configured: true,
      mode: 'ready',
      missingEnvVars: [],
    },
    {
      provider: 'payphone',
      name: 'PayPhone (Tarjetas Ecuador · $0 mensualidad)',
      configured: payphoneMissing.length === 0,
      mode: payphoneMissing.length === 0 ? 'ready' : 'pending_credentials',
      missingEnvVars: payphoneMissing,
    },
    {
      provider: 'stripe',
      name: 'Stripe Checkout (Tarjetas Internacional · 2.9% + $0.30)',
      configured: !stripeMissing.includes('STRIPE_SECRET_KEY'),
      mode: !stripeMissing.includes('STRIPE_SECRET_KEY') ? 'ready' : 'pending_credentials',
      missingEnvVars: stripeMissing,
    },
  ];
}

export async function createPayPhoneCheckout(
  input: CheckoutInitInput
): Promise<CheckoutInitResult> {
  const token = process.env.PAYPHONE_TOKEN?.trim();
  const storeId = process.env.PAYPHONE_STORE_ID?.trim();

  if (!token || !storeId) {
    return {
      configured: false,
      provider: 'payphone',
      missingEnvVars: [
        ...(!token ? ['PAYPHONE_TOKEN'] : []),
        ...(!storeId ? ['PAYPHONE_STORE_ID'] : []),
      ],
      error:
        'La pasarela PayPhone Ecuador está instalada y lista, pero requiere configurar PAYPHONE_TOKEN y PAYPHONE_STORE_ID en Settings > Secrets para procesar cobros reales.',
    };
  }

  const amountCents = Math.round(input.amountUsd * 100);
  const response = await fetch(
    'https://pay.payphonetodoesposible.com/api/button/Prepare',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountCents,
        amountWithoutTax: amountCents,
        currency: 'USD',
        clientTransactionId: input.reference.slice(0, 50),
        storeId,
        reference: `${input.concept} (${input.reference})`.slice(0, 100),
        responseUrl: `${input.originUrl}/pagos?estado=retorno&ref=${encodeURIComponent(input.reference)}`,
        cancellationUrl: `${input.originUrl}/pagos?estado=cancelado&ref=${encodeURIComponent(input.reference)}`,
      }),
    }
  );

  if (!response.ok) {
    return {
      configured: true,
      provider: 'payphone',
      error: 'No se pudo iniciar la sesión de pago en PayPhone. Verifica tus credenciales o intenta por transferencia.',
    };
  }

  const data = (await response.json()) as {
    paymentId?: number | string;
    payWithCard?: string;
    payWithPayPhone?: string;
  };

  const checkoutUrl = data.payWithCard || data.payWithPayPhone;
  if (!checkoutUrl) {
    return {
      configured: true,
      provider: 'payphone',
      error: 'PayPhone no devolvió una URL de checkout válida.',
    };
  }

  return {
    configured: true,
    provider: 'payphone',
    checkoutUrl,
    providerOperationId: data.paymentId ? String(data.paymentId) : undefined,
  };
}

export async function createStripeCheckout(
  input: CheckoutInitInput
): Promise<CheckoutInitResult> {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();

  if (!secretKey) {
    return {
      configured: false,
      provider: 'stripe',
      missingEnvVars: ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET'],
      error:
        'Stripe Checkout Internacional está instalado con el SDK oficial, pero requiere configurar STRIPE_SECRET_KEY y STRIPE_WEBHOOK_SECRET en Settings > Secrets para procesar cobros reales.',
    };
  }

  const stripe = new Stripe(secretKey);
  const amountCents = Math.round(input.amountUsd * 100);

  const session = await stripe.checkout.sessions.create(
    {
      mode: 'payment',
      customer_email: input.customerEmail,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'usd',
            unit_amount: amountCents,
            product_data: {
              name: input.concept,
              description: `Orden SinergIA Tech · Ref ${input.reference}`,
            },
          },
        },
      ],
      metadata: {
        orderId: input.orderId,
        reference: input.reference,
      },
      success_url: `${input.originUrl}/pagos?estado=retorno&ref=${encodeURIComponent(input.reference)}`,
      cancel_url: `${input.originUrl}/pagos?estado=cancelado&ref=${encodeURIComponent(input.reference)}`,
    },
    { idempotencyKey: input.idempotencyKey }
  );

  if (!session.url) {
    return {
      configured: true,
      provider: 'stripe',
      error: 'Stripe no devolvió una URL de checkout.',
    };
  }

  return {
    configured: true,
    provider: 'stripe',
    checkoutUrl: session.url,
    providerOperationId: session.id,
  };
}

export function verifyStripeWebhookEvent(
  rawBody: string,
  signature: string | null
): { ok: true; event: Stripe.Event } | { ok: false; error: string } {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();

  if (!secretKey || !webhookSecret || !signature) {
    return { ok: false, error: 'Webhook Stripe no configurado o firma ausente.' };
  }

  try {
    const stripe = new Stripe(secretKey);
    const event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
    return { ok: true, event };
  } catch {
    return { ok: false, error: 'Firma de webhook Stripe inválida.' };
  }
}
