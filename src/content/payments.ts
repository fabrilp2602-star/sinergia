export interface PaymentOptionPlan {
  id: string;
  label: string;
  amountUsd: number;
  description: string;
}

export const paymentsContent = {
  bankTransfer: {
    bankName: 'Banco Pichincha',
    accountNumber: '2204511945',
    country: 'Ecuador',
    currency: 'USD',
    commissionLabel: '0% comisión de pasarela',
    holderNote:
      'Si necesitas factura electrónica, indícalo en las notas al registrar tu comprobante.',
    instructions: [
      'Selecciona el concepto o escribe el monto acordado en USD.',
      'Realiza la transferencia a la cuenta 2204511945 del Banco Pichincha.',
      'Registra el número de comprobante y tu correo en el formulario de abajo.',
      'Verificamos el ingreso y te confirmamos por WhatsApp en menos de 24 horas hábiles.',
    ],
  },
  ecuadorCardGateway: {
    provider: 'payphone' as const,
    name: 'PayPhone (Ecuador)',
    badge: 'Ecuador',
    feeSummary: 'Tarjetas de Ecuador · pago seguro en PayPhone',
    rationale:
      'Paga con tarjeta de crédito o débito emitida en Ecuador en el sitio seguro de PayPhone.',
    envVarsRequired: ['PAYPHONE_TOKEN', 'PAYPHONE_STORE_ID'],
  },
  internationalCardGateway: {
    provider: 'stripe' as const,
    name: 'Stripe Checkout (Internacional)',
    badge: 'Internacional',
    feeSummary: 'Tarjetas internacionales · pago seguro en Stripe',
    rationale:
      'Paga con tarjeta internacional (Visa, Mastercard, Amex) en el sitio seguro de Stripe.',
    envVarsRequired: ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET'],
  },
  presetPlans: [
    {
      id: 'presencia-inicial',
      label: 'Presencia digital inicial',
      amountUsd: 50,
      description: 'Landing compacta responsive con alcance inicial delimitado.',
    },
    {
      id: 'diagnostico-arquitectura',
      label: 'Diagnóstico y arquitectura técnica',
      amountUsd: 150,
      description: 'Mapeo de procesos, automatización, IA y hoja de ruta por fases.',
    },
    {
      id: 'anticipo-proyecto',
      label: 'Anticipo proyecto a medida',
      amountUsd: 350,
      description: 'Reserva de inicio para sitio corporativo, plataforma o automatización.',
    },
  ] satisfies PaymentOptionPlan[],
} as const;
