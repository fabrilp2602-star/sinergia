import { Clock3, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/motion/Reveal';
import { siteConfig } from '@/lib/site-config';
import { QuickLeadForm } from '@/components/home/QuickLead/QuickLeadForm';

const PROMISES = [
  { icon: Clock3, text: 'Revisamos tu solicitud antes de proponer una solución' },
  { icon: ShieldCheck, text: 'Precio cerrado antes de empezar, sin costos ocultos' },
  { icon: MessageCircle, text: 'Todo el seguimiento por WhatsApp' },
] as const;

/** Cierre de la página de inicio: formulario corto + canales directos. */
export function HomeContactCta() {
  const phone = siteConfig.contactChannels.phone ?? '';
  return (
    <section id="cotizar" aria-labelledby="titulo-cierre-contacto" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-tech)]/10 blur-3xl" />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-16">
          <Reveal>
            <p className="font-mono text-xs font-medium text-[var(--accent-tech)]">Siguiente paso</p>
            <h2
              id="titulo-cierre-contacto"
              className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.05] tracking-tight text-[var(--text-primary)]"
            >
              Cuéntanos qué necesitas y te enviamos una propuesta clara.
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-[var(--text-secondary)]">
              Desde una landing de USD 50 hasta un sistema con automatizaciones. Sin reuniones eternas: entendemos tu caso y te decimos cuánto cuesta y cuánto tarda.
            </p>
            <ul className="mt-8 space-y-3">
              {PROMISES.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-base text-[var(--text-primary)]">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-tech-soft)] text-[var(--accent-tech)]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={siteConfig.contactChannels.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-placement="home-cierre"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#25D366]/50 px-5 text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[#25D366]/10"
              >
                <MessageCircle className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                Prefiero escribir por WhatsApp
              </a>
              {phone && (
                <a
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  data-placement="home-cierre"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)]"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {phone}
                </a>
              )}
            </div>
          </Reveal>
          <Reveal delayMs={120}>
            <QuickLeadForm source="inicio" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
