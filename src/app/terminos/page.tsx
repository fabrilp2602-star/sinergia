import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Términos de Uso (Borrador)',
  description:
    'Borrador informativo de términos de uso para SinergIA Tech, pendiente de revisión legal antes de publicación.',
  path: '/terminos',
  noIndex: true,
});

export default function TerminosPage() {
  return (
    <article className="pt-30 pb-20 sm:pt-36 sm:pb-24">
      <Container size="narrow">
        <SectionHeading
          as="h1"
          eyebrow="Borrador informativo · Pendiente de revisión legal"
          title="Términos de Uso"
          description="Documento preliminar para revisión interna antes del lanzamiento productivo de sinergia.ing. No constituye asesoría legal ni sustituye un contrato comercial."
        />

        <div className="mt-10 space-y-8 border-t border-[var(--border-subtle)] pt-8 text-sm leading-relaxed text-[var(--text-secondary)]">
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              1. Naturaleza informativa del sitio
            </h2>
            <p className="mt-2.5">
              Los contenidos, demostraciones interactivas y ejemplos mostrados en SinergIA Tech tienen carácter informativo y conceptual. Todo proyecto comercial se acuerda mediante una propuesta específica con alcance, plazos y condiciones escritas.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              2. Referencia a la opción inicial desde USD 50
            </h2>
            <p className="mt-2.5">
              El valor de referencia desde USD 50 corresponde exclusivamente al alcance inicial detallado en la sección de oferta de entrada. Servicios adicionales como dominio, alojamiento, integraciones, comercio electrónico o mantenimiento continuo se cotizan por separado.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              3. Independencia respecto a otras líneas
            </h2>
            <p className="mt-2.5">
              SinergIA Tech es una unidad tecnológica. No brinda servicios regulados de asesoría jurídica, seguros, intermediación financiera ni educación formal en nombre de otras entidades o marcas del ecosistema.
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
