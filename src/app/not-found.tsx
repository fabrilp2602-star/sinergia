import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="blueprint-grid flex min-h-[70vh] items-center pt-28 pb-20">
      <Container size="narrow">
        <p className="font-mono text-xs font-medium text-[var(--accent-tech)]">
          Error 404
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Esta ruta no forma parte de SinergIA Tech
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
          Es posible que el enlace haya cambiado o que corresponda a una marca hermana que opera en otro dominio del ecosistema.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/">Volver al inicio</LinkButton>
          <LinkButton href="/contacto" variant="secondary">
            Ir a contacto
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
