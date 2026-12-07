import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { LinkButton } from '@/components/ui/Button';
import { FooterLinks } from './FooterLinks';
import { footerNavigation } from '@/content/navigation';
import { brandContent } from '@/content/brand';
import { siteConfig } from '@/lib/site-config';

/**
 * Footer siempre oscuro en ambos modos (claro y oscuro).
 * Calcula el año en servidor para evitar desajustes de hidratación.
 */
export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-label="Pie de página"
      data-contact-zone="footer"
      className="border-t border-[var(--footer-border)] bg-[var(--footer-bg)] text-[var(--footer-text)]"
    >
      <Container className="py-9 sm:py-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex rounded-md">
              <Logo tone="dark-surface" />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--footer-text-secondary)]">
              {brandContent.positioning}
            </p>
            <p className="mt-3 font-mono text-xs text-[var(--footer-text-muted)]">
              Dominio objetivo: {siteConfig.domain}
            </p>
            {siteConfig.contactChannels.phone && (
              <a href="tel:+593958839655" className="mt-2 inline-block text-sm text-[var(--footer-text-secondary)] hover:text-white">
                {siteConfig.contactChannels.phone}
              </a>
            )}
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-medium">
              <a href="tel:+593958839655" className="text-[#cbd5e1] underline-offset-4 hover:text-white hover:underline">
                Llamar ahora
              </a>
              <a href={siteConfig.contactChannels.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[#cbd5e1] underline-offset-4 hover:text-white hover:underline">
                WhatsApp
              </a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <LinkButton href="/contacto" variant="dark-primary" size="sm">
                <span>Iniciar conversación</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </LinkButton>
              <Link
                href="/#oferta-inicial"
                className="text-xs font-medium text-[#cbd5e1] underline-offset-4 hover:text-white hover:underline"
              >
                Opción inicial desde USD 50
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FooterLinks />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[var(--footer-border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--footer-text-muted)]">
            © {currentYear} {siteConfig.brandName}. Sitio institucional tecnológico del ecosistema SinergIA.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {footerNavigation.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-[var(--footer-text-secondary)] transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
