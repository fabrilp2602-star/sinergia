import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { createPageMetadata } from '@/lib/metadata';
import { PaymentsHero } from './components/PaymentsHero';
import { BankTransferPanel } from './components/BankTransferPanel';
import { CardGatewaysPanel } from './components/CardGatewaysPanel';

export const metadata: Metadata = createPageMetadata({
  title: 'Pagos',
  description:
    'Paga por transferencia bancaria en Ecuador (Banco del Pichincha cuenta 2204511945) sin comisiones, o con tarjeta vía PayPhone Ecuador y Stripe Internacional.',
  path: '/pagos',
});

interface PagosPageProps {
  searchParams: Promise<{ estado?: string; ref?: string }>;
}

export default async function PagosPage({ searchParams }: PagosPageProps) {
  const params = await searchParams;

  return (
    <>
      <PaymentsHero statusParam={params.estado} refParam={params.ref} />
      <div className="py-14 sm:py-18">
        <Container>
          <BankTransferPanel />
          <CardGatewaysPanel />
        </Container>
      </div>
    </>
  );
}
