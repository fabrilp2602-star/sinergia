import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Bot, Code2, Layers3, Sparkles } from 'lucide-react';
import { brandContent } from '@/content/brand';
import { Container } from '@/components/ui/Container';

export function AboutHero() {
  return (
    <section data-contact-zone="hero" className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--brand-night)] py-20 text-white sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true">
        <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute -right-28 bottom-0 h-[480px] w-[480px] rounded-full bg-fuchsia-500/10 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Quiénes somos</p>
            <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-display)] text-[clamp(2.5rem,5vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
              Tecnología con criterio.
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-300 to-fuchsia-300 bg-clip-text text-transparent">Diseño con intención.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {brandContent.positioning} No somos una agencia que entrega pantallas: somos un equipo que convierte ideas, procesos y oportunidades en productos digitales que pueden crecer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/proyectos" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5">
                Ver lo que hemos construido <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contacto" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/10">
                Construir contigo <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 grid max-w-2xl grid-cols-3 border-y border-white/15 py-5">
              <Metric value="4" label="proyectos en producción" />
              <Metric value="6" label="servicios bajo un mismo equipo" />
              <Metric value="24 h" label="tiempo máximo de respuesta" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[470px]">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-transparent to-fuchsia-500/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/20 bg-[#111e2c] p-3 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 px-2 pb-3">
                  <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-cyan-300" /><span className="h-2.5 w-2.5 rounded-full bg-sky-300" /><span className="h-2.5 w-2.5 rounded-full bg-fuchsia-300" /></div>
                  <span className="font-mono text-[10px] text-slate-400">SinergIA Tech · Ecuador</span>
                  <Code2 className="h-4 w-4 text-teal-300" aria-hidden="true" />
                </div>
                <div className="relative mt-3 aspect-[0.88] overflow-hidden rounded-2xl bg-slate-800">
                  <Image src="/images/about-pablo.png" alt="Pablo García Flores, fundador de SinergIA Tech" fill priority sizes="(min-width: 1024px) 430px, 90vw" className="object-cover object-top" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal-300">Fundador</p><p className="mt-1 text-lg font-semibold">Pablo García Flores</p></div>
                    <span className="rounded-full border border-white/20 bg-black/35 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur">Diseño + ingeniería</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-3">
                  <Signal icon={Layers3} label="producto" color="text-cyan-300" />
                  <Signal icon={Bot} label="inteligencia" color="text-sky-300" />
                  <Signal icon={Sparkles} label="evolución" color="text-fuchsia-300" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-5 border-t border-white/15 pt-8 md:grid-cols-[1.1fr_2fr] md:items-start">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">Nuestra forma de construir</p>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-200 sm:text-xl">Exploramos, diseñamos, rompimos prototipos, auditamos flujos y volvimos a construir. Usamos inteligencia artificial para entregar más rápido; cada decisión de diseño y de código la revisa una persona.</p>
        </div>
      </Container>
    </section>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return <div className="border-r border-white/15 px-3 first:pl-0 last:border-0"><p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white sm:text-3xl">{value}</p><p className="mt-1 text-[11px] leading-tight text-slate-400">{label}</p></div>;
}

function Signal({ icon: Icon, label, color }: { icon: typeof Layers3; label: string; color: string }) {
  return <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-2"><Icon className={`h-3.5 w-3.5 ${color}`} aria-hidden="true" /><span className="font-mono text-[10px] text-slate-300">{label}</span></div>;
}
