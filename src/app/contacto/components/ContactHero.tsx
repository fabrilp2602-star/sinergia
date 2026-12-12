import { ArrowDown, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/lib/site-config';

export function ContactHero() {
  return (
    <section data-contact-zone="hero" className="blueprint-grid border-b border-[var(--border-subtle)] pb-7 pt-24 sm:pb-9 sm:pt-28">
      <Container>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-tech)]">Contacto · SinergIA Tech</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">Cuéntanos qué quieres mejorar.</h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">Describe tu idea, tu sitio o ese proceso que te quita tiempo. Revisaremos el contexto y te propondremos un siguiente paso claro.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#formulario-contacto" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-4 text-sm font-semibold text-[var(--btn-primary-fg)] transition-transform hover:-translate-y-0.5">
              Ir al formulario <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={siteConfig.contactChannels.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-500/40 px-4 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
