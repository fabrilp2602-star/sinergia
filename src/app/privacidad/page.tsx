import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Política de Privacidad (Borrador)',
  description:
    'Borrador informativo de privacidad para SinergIA Tech, pendiente de revisión legal antes de publicación productiva.',
  path: '/privacidad',
  noIndex: true,
});

export default function PrivacidadPage() {
  return (
    <article className="pt-30 pb-20 sm:pt-36 sm:pb-24">
      <Container size="narrow">
        <SectionHeading
          as="h1"
          eyebrow="Borrador informativo · Pendiente de revisión legal"
          title="Política de Privacidad"
          description="Este documento es un borrador estructural para revisión interna antes de conectar canales de envío o publicar el sitio en producción."
        />

        <div className="mt-10 space-y-8 border-t border-[var(--border-subtle)] pt-8 text-sm leading-relaxed text-[var(--text-secondary)]">
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              1. Alcance de este borrador
            </h2>
            <p className="mt-2.5">
              Este texto describe el tratamiento previsto para las consultas enviadas al sitio institucional de SinergIA Tech (sinergia.ing). Debe ser revisado y aprobado por asesoría jurídica antes de su entrada en vigor.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              2. Datos solicitados en el formulario
            </h2>
            <p className="mt-2.5">
              En la versión actual de revisión local, el formulario valida datos en pantalla y no los transmite ni los almacena en servidores externos, cookies de seguimiento ni almacenamiento local del navegador.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              3. Preferencia de tema visual
            </h2>
            <p className="mt-2.5">
              El sitio guarda únicamente la preferencia de tema claro u oscuro en el almacenamiento local del navegador (clave técnica sinergia-theme) para mantener la legibilidad elegida entre visitas. No almacena información personal.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              4. Sitios independientes del ecosistema
            </h2>
            <p className="mt-2.5">
              Otras marcas o iniciativas del ecosistema SinergIA operan en dominios independientes con sus propias políticas y responsables de tratamiento.
            </p>
          </section>

          <div className="border-t border-[var(--border-subtle)] pt-6">
            <Link href="/contacto" className="text-sm font-medium text-[var(--accent-tech)] hover:underline">
              Volver a contacto
            </Link>
          </div>
        </div>
      </Container>
    </article>
  );
}
