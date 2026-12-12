import { Container } from '@/components/ui/Container';
import { ContactHero } from './components/ContactHero';
import { ContactForm } from './components/ContactForm';
import { entryOfferContent } from '@/content/pricing';
import { createPageMetadata } from '@/lib/metadata';
import Link from 'next/link';

export const metadata = createPageMetadata({
  title: 'Cotiza tu web o automatización en Ecuador',
  description:
    'Cuéntanos qué necesitas para tu sitio web, software o automatización. Revisamos tu idea y te orientamos sobre un primer paso claro.',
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

      <section id="formulario-contacto" data-contact-zone="form" aria-label="Formulario y contexto de contacto" className="scroll-mt-[4.5rem] py-5 sm:py-8">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ContactForm initialInterest={params.interes} />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <p className="font-mono text-xs text-[var(--accent-energy)]">
                  Opción de entrada
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                  {entryOfferContent.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entryOfferContent.summary}
                </p>
                <Link
                  href="/#oferta-inicial"
                  className="mt-4 inline-block text-xs font-medium text-[var(--accent-tech)] hover:underline"
                >
                  Revisar alcance incluido y exclusiones
                </Link>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  Canales directos
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
                  ¿Prefieres hablar directo?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">Escríbenos por WhatsApp o llámanos. Atendemos de lunes a viernes.</p>
                <a href="tel:+593958839655" className="mt-3 inline-block font-mono text-sm text-[var(--accent-tech)] hover:underline">+593 95 883 9655</a>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
