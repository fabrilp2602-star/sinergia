import Image from 'next/image';
import { Cpu, ShieldCheck, Zap } from 'lucide-react';

export function ServicesHeroVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 shadow-[var(--card-shadow-hover)]">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
        <div>
          <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            Consola Operativa SinergIA
          </p>
          <p className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
            Web + WhatsApp IA + CRM en tiempo real
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          Cloudflare Edge
        </span>
      </div>

      {/* Visual exclusivo del Dashboard de SinergIA Tech (cero repetición de capturas del portafolio) */}
      <div className="relative mt-3 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#030d22] p-2">
        <Image
          src="/images/hero-dashboard-transparent.png"
          alt="Tablero ejecutivo de ventas, automatización de WhatsApp con IA y pipeline CRM de SinergIA Tech"
          fill
          priority
          sizes="(min-width: 1024px) 520px, 95vw"
          className="object-contain p-1"
        />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-2">
          <Zap className="mx-auto h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <p className="mt-1 font-mono text-[10px] font-semibold text-[var(--text-primary)]">
            Carga &lt; 1.0s
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-2">
          <Cpu className="mx-auto h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <p className="mt-1 font-mono text-[10px] font-semibold text-[var(--text-primary)]">
            Triaje IA 24/7
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-2">
          <ShieldCheck className="mx-auto h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <p className="mt-1 font-mono text-[10px] font-semibold text-[var(--text-primary)]">
            Zero Trust RBAC
          </p>
        </div>
      </div>
    </div>
  );
}
