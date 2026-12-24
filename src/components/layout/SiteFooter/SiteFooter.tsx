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
 * Footer oscuro invariante:
 * - Móvil: parte final más alta (pb-28) para quedar 100% libre sobre MobileBottomNav.
 * - Escritorio: más delgadito y compacto (lg:py-6).
 */
export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-label="Pie de página"
      data-contact-zone="footer"
      className="border-t border-[var(--footer-border)] bg-[var(--footer-bg)] text-[var(--footer-text)]"
    >
      <Container className="pt-9 pb-28 md:py-7 lg:py-6">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex rounded-md">
              <Logo tone="dark-surface" />
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--footer-text-secondary)] lg:mt-2 lg:text-xs">
              {brandContent.positioning}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-medium">
              {siteConfig.contactChannels.phone && (
                <a
                  href="tel:+593958839655"
                  className="text-[#cbd5e1] transition-colors hover:text-white"
                >
                  {siteConfig.contactChannels.phone}
                </a>
              )}
              <a
                href={siteConfig.contactChannels.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#75e8e4] underline-offset-4 hover:text-white hover:underline"
              >
                WhatsApp directo
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-3.5">
              <LinkButton href="/contacto#formulario-contacto" variant="dark-primary" size="sm">
                <span>Iniciar conversación</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </LinkButton>
              <Link
                href="/#precios"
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

        {/* Parte final: más alta y espaciosa en móvil, delgadita en escritorio */}
        <div className="mt-8 flex flex-col gap-4 border-t border-[var(--footer-border)] pt-6 pb-4 sm:flex-row sm:items-center sm:justify-between md:mt-5 md:pt-3 md:pb-0">
          <p className="text-xs leading-relaxed text-[var(--footer-text-secondary)]">
            © {currentYear} {siteConfig.brandName}. Desarrollo web, software y automatización con IA · Ecuador.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {footerNavigation.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-[#cbd5e1] transition-colors hover:text-white"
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
