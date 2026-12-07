import { ArrowRight, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';

export function HomeContactCta() {
  return (
    <section
      aria-labelledby="titulo-cierre-contacto"
      className="py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <div className="contrast-panel flex flex-col justify-between gap-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium text-[var(--accent-tech)]">
                Siguiente paso
              </p>
              <h2
                id="titulo-cierre-contacto"
                className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.65rem,2.8vw,2.35rem)] font-semibold leading-[1.15] tracking-tight text-[var(--text-primary)]"
              >
                Cuéntanos qué quieres construir y definamos un primer alcance claro.
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-[var(--text-secondary)]">
                Ya sea una primera presencia digital desde USD 50 o un sistema a medida con automatizaciones, empezamos por entender el problema real.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <LinkButton href="/contacto" size="lg">
                <span>Ir al formulario de contacto</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="https://wa.me/593958839655?text=Hola%20SinergIA%20Tech%2C%20quiero%20consultar%20mi%20proyecto" external variant="secondary" size="lg">
                <span>WhatsApp</span>
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/nosotros" variant="secondary" size="lg">
                Conocer cómo pensamos
              </LinkButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
