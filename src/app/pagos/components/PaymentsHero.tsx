import { Landmark, CreditCard, Globe2, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface PaymentsHeroProps {
  statusParam?: string;
  refParam?: string;
}

export function PaymentsHero({ statusParam, refParam }: PaymentsHeroProps) {
  return (
    <section className="blueprint-grid relative overflow-x-clip border-b border-[var(--border-subtle)] pt-28 pb-14 sm:pt-34 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/3 h-64 w-64 rounded-full bg-[var(--accent-tech)]/12 blur-3xl dark:bg-[var(--accent-cyan)]/16"
      />
      <Container className="relative">
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-tech)]">
          Pagos transparentes · Integrado con ERP
        </p>
        <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Paga sin fricción en Ecuador o desde cualquier país
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          Elige transferencia bancaria directa sin comisiones en Ecuador o pasarelas de tarjeta con las tarifas más bajas del mercado local e internacional. Cada pago se registra automáticamente en nuestro CRM y ERP.
        </p>

        {statusParam && (
          <div
            role="status"
            className="mt-6 max-w-2xl rounded-xl border border-[var(--accent-tech)]/40 bg-[var(--accent-tech-soft)] px-4 py-3.5 text-sm text-[var(--text-primary)]"
          >
            {statusParam === 'completado' ? (
              <p>
                Retorno de pasarela recibido{refParam ? ` para la referencia ${refParam}` : ''}. El estado final se confirma únicamente mediante webhook verificado del proveedor en nuestro ERP.
              </p>
            ) : (
              <p>
                El checkout con tarjeta fue cancelado{refParam ? ` (${refParam})` : ''}. Puedes reintentar o registrar una transferencia directa al Banco del Pichincha sin comisión.
              </p>
            )}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="glass-panel rounded-xl border border-[var(--border-subtle)] p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-energy)]">
              <Landmark className="h-4 w-4" aria-hidden="true" />
              <span>0% comisión · Ecuador</span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
              Transferencia Banco del Pichincha
            </p>
            <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
              Cuenta Nº 2204511945 · USD
            </p>
          </div>

          <div className="glass-panel rounded-xl border border-[var(--border-subtle)] p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-tech)]">
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              <span>Tarjetas Ecuador · $0 mensual</span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
              PayPhone Checkout
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Sin arriendo mensual · ~5% + IVA
            </p>
          </div>

          <div className="glass-panel rounded-xl border border-[var(--border-subtle)] p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-ai)]">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              <span>Tarjetas Internacional</span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
              Stripe Hosted Checkout
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              2.9% + $0.30 tarifa base global
            </p>
          </div>
        </div>

        <p className="mt-5 inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <ShieldCheck className="h-4 w-4 text-[var(--accent-energy)]" aria-hidden="true" />
          <span>
            Nunca almacenamos números de tarjeta ni CVV en nuestros servidores. Los pagos con tarjeta se procesan en checkout alojado del proveedor.
          </span>
        </p>
      </Container>
    </section>
  );
}
