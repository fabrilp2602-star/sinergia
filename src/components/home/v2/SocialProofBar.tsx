import Link from 'next/link';

const CLIENTS = [
  { name: 'Vermilion Routes', href: '/proyectos/vermilion' },
  { name: 'EnergyEngine', href: '/proyectos/energy-engine' },
  { name: 'Electroformación', href: '/proyectos/electroformacion' },
  { name: 'Nexo Talento', href: '/proyectos/nexo-talento' },
  { name: 'Modulares GM', href: '/proyectos' },
] as const;

const METRICS = [
  { value: '$50', label: 'Entrada cerrada USD' },
  { value: '5+', label: 'Plataformas en producción' },
  { value: '24/7', label: 'Atención automatizada IA' },
] as const;

export function SocialProofBar() {
  return (
    <section
      aria-label="Clientes y resultados"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase">
              Proyectos construidos y operando hoy
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 lg:flex-nowrap">
              {CLIENTS.map((client) => (
                <Link
                  key={client.name}
                  href={client.href}
                  className="whitespace-nowrap text-sm font-semibold tracking-[-0.02em] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                >
                  {client.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 border-t border-[var(--border-subtle)] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] tabular-nums sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
