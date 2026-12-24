import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { ContactHero } from './components/ContactHero';
import { ContactForm } from './components/ContactForm';
import { entryOfferContent } from '@/content/pricing';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Cotiza tu Página Web o Sistema IA Hoy',
  description:
    'Solicita diagnóstico gratuito para tu página web desde $50 USD, software a medida o automatización de WhatsApp con IA en Ecuador. Atención inmediata.',
  path: '/contacto',
});

interface ContactoPageProps {
  searchParams: Promise<{ interes?: string }>;
}

export default async function ContactoPage({ searchParams }: ContactoPageProps) {
  const params = await searchParams;

  return (
    <>
      <ContactHero />

      <section
        id="formulario-contacto"
        aria-label="Formulario y contexto de contacto"
        className="scroll-mt-[4.5rem] py-8 sm:py-12"
      >
        <Container className="max-w-6xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ContactForm initialInterest={params.interes} />
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--card-shadow)] card-lift">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                  Opción de entrada
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                  {entryOfferContent.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entryOfferContent.summary}
                </p>
                <Link
                  href="/#precios"
                  className="mt-4 inline-block text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  Revisar planes y precios cerrados →
                </Link>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--card-shadow)] card-lift">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  Canales directos
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-[var(--text-primary)]">
                  ¿Prefieres hablar directo?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Escríbenos por WhatsApp o llámanos. Atendemos con respuesta ágil y alcance claro.
                </p>
                <a
                  href="tel:+593958839655"
                  className="mt-3 inline-block font-mono text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  +593 95 883 9655
                </a>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
