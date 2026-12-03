export interface PaymentOptionPlan {
  id: string;
  label: string;
  amountUsd: number;
  description: string;
}

export const paymentsContent = {
  bankTransfer: {
    bankName: 'Banco del Pichincha',
    accountNumber: '2204511945',
    country: 'Ecuador',
    currency: 'USD',
    commissionLabel: '0% comisión de pasarela',
    holderNote:
      'Confirma el titular y tipo de cuenta con el equipo de SinergIA Tech antes de transferir montos altos o solicita factura electrónica.',
    instructions: [
      'Selecciona el concepto o escribe el monto acordado en USD.',
      'Realiza la transferencia a la cuenta 2204511945 del Banco del Pichincha.',
      'Registra el número de comprobante y tu correo para vincularlo automáticamente a tu orden en el CRM/ERP.',
      'Nuestro equipo financiero verificará el ingreso bancario y confirmará el estado de tu orden.',
    ],
  },
  ecuadorCardGateway: {
    provider: 'payphone' as const,
    name: 'PayPhone (Ecuador)',
    badge: 'Más económica sin mensualidad en Ecuador',
    feeSummary: '$0 costo mensual · ~5% + IVA por tarjeta · 0% entre cuentas PayPhone',
    rationale:
      'Elegida como la pasarela de tarjetas más económica en Ecuador para operar sin arriendos mensuales ni costos fijos de mantenimiento. Para volúmenes superiores a USD 5,000/mes el adaptador soporta escalar a Datafast o Kushki.',
    envVarsRequired: ['PAYPHONE_TOKEN', 'PAYPHONE_STORE_ID'],
  },
  internationalCardGateway: {
    provider: 'stripe' as const,
    name: 'Stripe Checkout (Internacional)',
    badge: 'Tarifa base más baja internacional',
    feeSummary: '2.9% + $0.30 USD tarifa base (tarjetas Visa, Mastercard, Amex globales)',
    rationale:
      'Elegida como la pasarela internacional con menor comisión base frente a PayPal (~4.5%–5% cross-border). Utiliza checkout alojado para que ningún número de tarjeta ni CVV pase por nuestros servidores.',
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
