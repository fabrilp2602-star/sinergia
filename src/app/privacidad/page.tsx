import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Política de Privacidad y Datos Personales',
  description:
    'Política oficial de privacidad y tratamiento de datos personales de SinergIA Tech en Ecuador para formularios web, consultas por WhatsApp y analítica.',
  path: '/privacidad',
});

export default function PrivacidadPage() {
  return (
    <article className="pt-30 pb-20 sm:pt-36 sm:pb-24">
      <Container size="narrow">
        <SectionHeading
          as="h1"
          eyebrow="Privacidad y protección de datos"
          title="Política de Privacidad"
          description="Información clara sobre los datos que recibimos, para qué los usamos y cuáles son tus opciones."
        />

        <div className="mt-10 space-y-8 border-t border-[var(--border-subtle)] pt-8 text-sm leading-relaxed text-[var(--text-secondary)]">
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              1. Responsable y alcance
            </h2>
            <p className="mt-2.5">
              Esta política aplica al sitio institucional de SinergIA Tech (sinergia.ing) y a las consultas que recibimos por formulario, WhatsApp, teléfono o correo cuando corresponda. Tratamos los datos con criterios de necesidad, seguridad y transparencia conforme a la normativa ecuatoriana aplicable.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              2. Datos y finalidad
            </h2>
            <p className="mt-2.5">
              Podemos solicitar nombre, empresa, teléfono o WhatsApp, correo, interés y detalles del proyecto. Los usamos para responder, preparar una propuesta, dar seguimiento comercial y mejorar la experiencia del sitio. No vendemos estos datos ni los usamos para fines incompatibles.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              3. Medición y tecnologías
            </h2>
            <p className="mt-2.5">
              El sitio guarda tu preferencia de tema y tu decisión sobre cookies. Google Analytics, Google Tag Manager y el píxel de Meta se cargan únicamente si aceptas las cookies opcionales; si las rechazas, no se cargan. Si aceptas y envías un formulario, el servidor puede enviar a Meta identificadores cifrados de contacto para medir esa conversión cuando la integración está configurada; no envía el contenido del mensaje. Puedes cambiar tu decisión borrando los datos del sitio en tu navegador.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              4. Conservación y derechos
            </h2>
            <p className="mt-2.5">
              Conservamos la información durante el tiempo necesario para atender la consulta y cumplir obligaciones legales. Puedes solicitar acceso, actualización, corrección, eliminación u oposición escribiendo a través de la página de contacto. Los sitios independientes del ecosistema tienen sus propias políticas y responsables.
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
