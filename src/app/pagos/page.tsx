import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { createPageMetadata } from '@/lib/metadata';
import { PaymentsHero } from './components/PaymentsHero';
import { BankTransferPanel } from './components/BankTransferPanel';
import { CardGatewaysPanel } from './components/CardGatewaysPanel';

export const metadata: Metadata = createPageMetadata({
  title: 'Pagar un servicio por transferencia',
  description:
    'Paga tu proyecto con SinergIA Tech por transferencia bancaria en Ecuador, sin comisiones, y registra tu comprobante en línea para confirmar tu orden.',
  path: '/pagos',
  noIndex: true,
});

interface PagosPageProps {
  searchParams: Promise<{ estado?: string; ref?: string }>;
}

export default async function PagosPage({ searchParams }: PagosPageProps) {
  const params = await searchParams;

  return (
    <>
      <PaymentsHero statusParam={params.estado} refParam={params.ref} />
      <div className="relative py-12 sm:py-16 lg:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-tech)]/30 to-transparent" />
        <Container>
          <div className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-tech)]">
                Elige cómo continuar
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Un pago claro, de principio a fin.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              Puedes pagar por transferencia y enviarnos tu comprobante, o iniciar un checkout alojado por la pasarela disponible.
            </p>
          </div>
          <BankTransferPanel />
          <CardGatewaysPanel />
        </Container>
      </div>
    </>
  );
}
