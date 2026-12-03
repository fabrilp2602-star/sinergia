'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, CreditCard, Globe2, Loader2, Shield } from 'lucide-react';
import { paymentsContent } from '@/content/payments';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface GatewayReadiness {
  provider: 'payphone' | 'stripe';
  configured: boolean;
  missingEnvVars: string[];
}

export function CardGatewaysPanel() {
  const { ecuadorCardGateway, internationalCardGateway, presetPlans } = paymentsContent;

  const [provider, setProvider] = useState<'payphone' | 'stripe'>('payphone');
  const [statuses, setStatuses] = useState<Record<'payphone' | 'stripe', GatewayReadiness>>({
    payphone: {
      provider: 'payphone',
      configured: false,
      missingEnvVars: [...ecuadorCardGateway.envVarsRequired],
    },
    stripe: {
      provider: 'stripe',
      configured: false,
      missingEnvVars: [...internationalCardGateway.envVarsRequired],
    },
  });

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [concept, setConcept] = useState<string>(presetPlans[0].label);
  const [amountUsd, setAmountUsd] = useState<string>(String(presetPlans[0].amountUsd));
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'config';
    message: string;
    missingEnvVars?: string[];
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/payments/status')
      .then((res) => res.json())
      .then((data: { ok?: boolean; gateways?: GatewayReadiness[] }) => {
        if (!active || !Array.isArray(data.gateways)) return;
        const next: Record<'payphone' | 'stripe', GatewayReadiness> = {
          payphone: statuses.payphone,
          stripe: statuses.stripe,
        };
        for (const item of data.gateways) {
          if (item.provider === 'payphone' || item.provider === 'stripe') {
            next[item.provider] = item;
          }
        }
        setStatuses(next);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCheckout = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);
    setLoading(true);

    try {
      const res = await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider,
          customerName,
          customerEmail,
          concept,
          amountUsd: Number(amountUsd),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        checkoutUrl?: string;
        configured?: boolean;
        missingEnvVars?: string[];
        error?: string;
      };

      if (res.ok && data.ok && data.checkoutUrl) {
        window.location.assign(data.checkoutUrl);
        return;
      }

      if (data.configured === false) {
        setFeedback({
          type: 'config',
          message:
            data.error ??
            'Esta pasarela está instalada y lista, pero falta activar sus credenciales en el entorno.',
          missingEnvVars: data.missingEnvVars,
        });
      } else {
        setFeedback({
          type: 'error',
          message: data.error ?? 'No fue posible iniciar la sesión de pago.',
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        message: 'Error de red al comunicarse con el servidor de pagos.',
      });
    } finally {
      setLoading(false);
    }
  };

  const selectedStatus = statuses[provider];
  const inputClass =
    'mt-1.5 block w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-tech)] focus:outline-none';

  return (
    <section id="pago-tarjetas" className="scroll-mt-24 pt-12">
      <div className="mb-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
          Pago con tarjeta de crédito / débito
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          Instalamos los adaptadores oficiales más económicos por región para evitar costos fijos innecesarios y procesar cobros en páginas alojadas certificadas PCI-DSS.
        </p>
      </div>

      {/* Comparativa interactiva de pasarelas */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {[ecuadorCardGateway, internationalCardGateway].map((gw) => {
          const isSelected = provider === gw.provider;
          const readiness = statuses[gw.provider];
          const Icon = gw.provider === 'payphone' ? CreditCard : Globe2;
          return (
            <button
              key={gw.provider}
              type="button"
              onClick={() => {
                setProvider(gw.provider);
                setFeedback(null);
              }}
              className={cn(
                'tactile-press rounded-2xl border p-6 text-left transition-all cursor-pointer',
                isSelected
                  ? 'glass-panel border-[var(--accent-tech)] shadow-[var(--neon-glow-tech)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-tech)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{gw.badge}</span>
                </div>
                <span
                  className={cn(
                    'rounded-md border px-2 py-0.5 font-mono text-[11px]',
                    readiness.configured
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                      : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                  )}
                >
                  {readiness.configured ? 'Activa' : 'Pendiente de credenciales'}
                </span>
              </div>

              <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                {gw.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--text-primary)]">{gw.feeSummary}</p>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                {gw.rationale}
              </p>
            </button>
          );
        })}
      </div>

      {/* Formulario de sesion de checkout */}
      <form
        onSubmit={handleCheckout}
        className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              Iniciar checkout alojado con{' '}
              {provider === 'payphone' ? 'PayPhone (Ecuador)' : 'Stripe (Internacional)'}
            </h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Se generará una orden trazable en nuestro ERP antes de redirigirte a la pasarela segura.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
            <Shield className="h-3.5 w-3.5 text-[var(--accent-energy)]" aria-hidden="true" />
            <span>Sin captura local de tarjeta</span>
          </span>
        </div>

        {!selectedStatus.configured && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium">
                Integración instalada y lista para producción (credenciales aún no cargadas).
              </p>
              <p className="mt-1">
                Variables requeridas en servidor:{' '}
                <code className="font-mono">{selectedStatus.missingEnvVars.join(', ')}</code>. Mientras tanto, puedes pagar hoy mismo por{' '}
                <a href="#transferencia-pichincha" className="underline font-medium">
                  transferencia al Banco del Pichincha (cuenta 2204511945)
                </a>
                .
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cc-name" className="block text-sm font-medium text-[var(--text-primary)]">
              Nombre completo *
            </label>
            <input
              id="cc-name"
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Tu nombre o empresa"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cc-email" className="block text-sm font-medium text-[var(--text-primary)]">
              Correo para recibo *
            </label>
            <input
              id="cc-email"
              type="email"
              required
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="nombre@empresa.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label htmlFor="cc-concept" className="block text-sm font-medium text-[var(--text-primary)]">
              Concepto del pago *
            </label>
            <input
              id="cc-concept"
              type="text"
              required
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cc-amount" className="block text-sm font-medium text-[var(--text-primary)]">
              Monto (USD) *
            </label>
            <input
              id="cc-amount"
              type="number"
              min="1"
              max="100000"
              step="0.01"
              required
              value={amountUsd}
              onChange={(e) => setAmountUsd(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        {feedback && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:text-amber-200"
          >
            <p className="font-medium">{feedback.message}</p>
            {feedback.missingEnvVars && feedback.missingEnvVars.length > 0 && (
              <p className="mt-1 font-mono">
                Faltan variables: {feedback.missingEnvVars.join(', ')}
              </p>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-5">
          <Button type="submit" disabled={loading}>
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {loading
                ? 'Conectando pasarela...'
                : provider === 'payphone'
                ? 'Continuar a PayPhone Ecuador'
                : 'Continuar a Stripe Internacional'}
            </span>
          </Button>
        </div>
      </form>
    </section>
  );
}
