import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Términos y Condiciones de Uso del Sitio',
  description:
    'Términos y condiciones generales de uso del sitio web y contratación de servicios de desarrollo web, software a medida e IA aplicada de SinergIA Tech.',
  path: '/terminos',
});

export default function TerminosPage() {
  return (
    <article className="pt-30 pb-20 sm:pt-36 sm:pb-24">
      <Container size="narrow">
        <SectionHeading
          as="h1"
          eyebrow="Términos de uso"
          title="Términos de Uso"
          description="Condiciones generales para navegar el sitio y solicitar servicios de SinergIA Tech."
        />

        <div className="mt-10 space-y-8 border-t border-[var(--border-subtle)] pt-8 text-sm leading-relaxed text-[var(--text-secondary)]">
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              1. Uso del sitio
            </h2>
            <p className="mt-2.5">
              Los contenidos del sitio se ofrecen para informar sobre nuestros servicios. No debes usar el sitio para actividades ilícitas, interferir con su funcionamiento ni intentar acceder a áreas privadas.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              2. Servicios y alcance
            </h2>
            <p className="mt-2.5">
              El valor de referencia desde USD 50 corresponde exclusivamente al alcance inicial descrito en la oferta. Cada proyecto se confirma mediante una propuesta con alcance, tiempos, entregables, precio y condiciones. Dominio, renovaciones, integraciones y mantenimiento se cotizan por separado cuando no estén incluidos.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              3. Propiedad y terceros
            </h2>
            <p className="mt-2.5">
              Los textos, diseños, código y marcas del sitio pertenecen a sus respectivos titulares. Los enlaces a terceros llevan a sitios con sus propias condiciones. SinergIA Tech presta servicios tecnológicos y no sustituye asesoría jurídica, financiera, de seguros o regulada.
            </p>
          </section>

          <div className="border-t border-[var(--border-subtle)] pt-6">
            <Link href="/" className="text-sm font-medium text-[var(--accent-tech)] hover:underline">
              Volver al inicio
            </Link>
          </div>
        </div>
      </Container>
    </article>
  );
}
