'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Bot,
  Code2,
  CreditCard,
  Globe,
  Layers,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface BrainNode {
  id: string;
  label: string;
  shortLabel: string;
  angleDeg: number;
  icon: LucideIcon;
  summary: string;
  deliverable: string;
  href: string;
  color: string;
}

const BRAIN_NODES: BrainNode[] = [
  {
    id: 'web',
    label: 'Web & Producto Digital',
    shortLabel: 'Sitios Web',
    angleDeg: -90,
    icon: Globe,
    summary: 'Presencia digital desde USD 50 hasta plataformas corporativas rápidas y responsivas.',
    deliverable: 'Landing, corporativos y SEO técnico',
    href: '/servicios',
    color: '#22d3ee',
  },
  {
    id: 'ia',
    label: 'Inteligencia Artificial',
    shortLabel: 'IA 24/7',
    angleDeg: -30,
    icon: Bot,
    summary: 'Asistentes con Gemini atendiendo clientes en web, formularios y WhatsApp en tiempo real.',
    deliverable: 'Chatbot, triaje y respuestas automáticas',
    href: '/servicios',
    color: '#818cf8',
  },
  {
    id: 'auto',
    label: 'Automatización Operativa',
    shortLabel: 'Flujos',
    angleDeg: 30,
    icon: Workflow,
    summary: 'Conectamos formularios, notificaciones, agendas y datos sin copiar información a mano.',
    deliverable: 'Webhooks, integraciones y trazabilidad',
    href: '/servicios',
    color: '#34d399',
  },
  {
    id: 'crm',
    label: 'CRM & ERP Integrado',
    shortLabel: 'CRM / ERP',
    angleDeg: 90,
    icon: Layers,
    summary: 'Pipeline de clientes, proyectos, tareas, cotizaciones y auditoría en una sola consola.',
    deliverable: 'Control comercial y operativo unificado',
    href: '/proyectos',
    color: '#38bdf8',
  },
  {
    id: 'software',
    label: 'Software a Medida',
    shortLabel: 'Software',
    angleDeg: 150,
    icon: Code2,
    summary: 'Aplicaciones web con seguridad bancaria, roles por equipo y arquitectura escalable.',
    deliverable: 'Next.js, APIs seguras y paneles internos',
    href: '/proyectos',
    color: '#a78bfa',
  },
  {
    id: 'pagos',
    label: 'Pagos Ecuador & Global',
    shortLabel: 'Pagos',
    angleDeg: 210,
    icon: CreditCard,
    summary: 'Transferencia 0% Banco del Pichincha, PayPhone Ecuador y Stripe Internacional.',
    deliverable: 'Conciliación automática en ERP',
    href: '/pagos',
    color: '#2dd4bf',
  },
];

interface Particle {
  orbit: number;
  angle: number;
  speed: number;
  size: number;
  alpha: number;
}

export function JarvisBrain({ staticMode = false }: { staticMode?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeIndexRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  activeIndexRef.current = activeIndex;
  const activeNode = BRAIN_NODES[activeIndex];

  // Auto-rotacion suave del foco para que el cerebro se sienta vivo
  useEffect(() => {
    if (paused || staticMode) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BRAIN_NODES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused, staticMode]);

  // Red neuronal animada en Canvas 2D (60fps GPU-friendly, respeta reduced-motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 420;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;

    const particles: Particle[] = Array.from({ length: 42 }, (_, idx) => ({
      orbit: 34 + (idx % 6) * 20,
      angle: (idx / 42) * Math.PI * 2,
      speed: (idx % 2 === 0 ? 1 : -1) * (0.004 + (idx % 5) * 0.0022),
      size: 1.4 + (idx % 3) * 0.75,
      alpha: 0.35 + (idx % 4) * 0.16,
    }));

    const synapsePoints = Array.from({ length: 24 }, (_, idx) => {
      const a = (idx / 24) * Math.PI * 2;
      const r = idx % 2 === 0 ? 52 : 76;
      return { baseAngle: a, baseRadius: r, phase: idx * 0.7 };
    });

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const primaryRgb = isDark ? '56, 189, 248' : '2, 132, 199';
      const secondaryRgb = isDark ? '129, 140, 248' : '79, 70, 229';
      const energyRgb = isDark ? '52, 211, 153' : '5, 150, 105';

      ctx.clearRect(0, 0, size, size);

      // Resplandor central tipo reactor JARVIS
      const pulse = 1 + Math.sin(tick * 0.045) * 0.08;
      const coreGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 118 * pulse);
      coreGrad.addColorStop(0, `rgba(${primaryRgb}, ${isDark ? 0.34 : 0.2})`);
      coreGrad.addColorStop(0.5, `rgba(${secondaryRgb}, ${isDark ? 0.14 : 0.08})`);
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 118 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Anillos giroscopicos concentricos
      const rings = [
        { r: 58, dash: [8, 6], speed: 0.012, color: `rgba(${primaryRgb}, 0.55)`, width: 1.4 },
        { r: 88, dash: [18, 10, 4, 10], speed: -0.008, color: `rgba(${secondaryRgb}, 0.45)`, width: 1.2 },
        { r: 122, dash: [3, 7], speed: 0.006, color: `rgba(${energyRgb}, 0.42)`, width: 1.1 },
        { r: 158, dash: [28, 16], speed: -0.004, color: `rgba(${primaryRgb}, 0.25)`, width: 1 },
      ];

      for (const ring of rings) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tick * ring.speed);
        ctx.setLineDash(ring.dash);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = ring.width;
        ctx.beginPath();
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Malla sinaptica interna pulsante
      const computed = synapsePoints.map((pt) => {
        const wobble = Math.sin(tick * 0.03 + pt.phase) * 5;
        const a = pt.baseAngle + tick * 0.005;
        const r = pt.baseRadius + wobble;
        return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
      });

      ctx.lineWidth = 0.85;
      for (let i = 0; i < computed.length; i += 1) {
        const p1 = computed[i];
        const p2 = computed[(i + 1) % computed.length];
        const p3 = computed[(i + 5) % computed.length];

        ctx.strokeStyle = `rgba(${primaryRgb}, ${isDark ? 0.32 : 0.24})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        if (i % 2 === 0) {
          ctx.strokeStyle = `rgba(${secondaryRgb}, ${isDark ? 0.26 : 0.18})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${primaryRgb}, ${isDark ? 0.8 : 0.65})`;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rayo de energia directo hacia el nodo activo
      const currentNode = BRAIN_NODES[activeIndexRef.current];
      const activeRad = (currentNode.angleDeg * Math.PI) / 180;
      const targetX = cx + Math.cos(activeRad) * 162;
      const targetY = cy + Math.sin(activeRad) * 162;
      const beamGrad = ctx.createLinearGradient(cx, cy, targetX, targetY);
      beamGrad.addColorStop(0, `rgba(${primaryRgb}, 0.9)`);
      beamGrad.addColorStop(1, currentNode.color);
      ctx.strokeStyle = beamGrad;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(targetX, targetY);
      ctx.stroke();

      // Pulso viajando del nucleo al nodo activo
      const pulseT = (tick % 48) / 48;
      const px = cx + (targetX - cx) * pulseT;
      const py = cy + (targetY - cy) * pulseT;
      ctx.fillStyle = currentNode.color;
      ctx.beginPath();
      ctx.arc(px, py, 3.6, 0, Math.PI * 2);
      ctx.fill();

      // Particulas orbitales flotantes
      for (const p of particles) {
        if (!reducedMotion && !staticMode) {
          p.angle += p.speed;
        }
        const x = cx + Math.cos(p.angle) * p.orbit;
        const y = cy + Math.sin(p.angle) * p.orbit;
        ctx.fillStyle = `rgba(${primaryRgb}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nucleo central
      ctx.fillStyle = isDark ? 'rgba(6, 12, 26, 0.92)' : 'rgba(255, 255, 255, 0.94)';
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(${primaryRgb}, 0.85)`;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (!reducedMotion && !staticMode) {
        tick += 1;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [staticMode]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex flex-col items-center"
      aria-label="Núcleo neuronal interactivo de capacidades de SinergIA Tech"
    >
      {/* Escenario holografico JARVIS */}
      <div className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[420px] sm:w-[420px]">
        <canvas
          ref={canvasRef}
          className="h-full w-full"
          aria-hidden="true"
        />

        {/* Marca central dentro del nucleo */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={staticMode ? undefined : { scale: [1, 1.05, 1] }}
            transition={staticMode ? undefined : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center text-center"
          >
            <span className="font-[family-name:var(--font-display)] text-xs font-bold tracking-wider text-[var(--accent-tech)]">
              SinergIA
            </span>
            <span className="font-mono text-[9px] text-[var(--text-muted)]">
              NÚCLEO
            </span>
          </motion.div>
        </div>

        {/* 6 Nodos orbitales interactivos */}
        {BRAIN_NODES.map((node, index) => {
          const Icon = node.icon;
          const isActive = index === activeIndex;
          const rad = (node.angleDeg * Math.PI) / 180;
          const radiusPct = 39.5;
          const left = `${50 + Math.cos(rad) * radiusPct}%`;
          const top = `${50 + Math.sin(rad) * radiusPct}%`;

          return (
            <div
              key={node.id}
              style={{ left, top }}
              className={cn(
                'absolute -translate-x-1/2 -translate-y-1/2',
                isActive ? 'z-20' : 'z-10'
              )}
            >
              <motion.button
                type="button"
                onClick={() => {
                  setPaused(true);
                  setActiveIndex(index);
                }}
                whileHover={staticMode ? undefined : { scale: 1.07 }}
                whileTap={staticMode ? undefined : { scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                aria-pressed={isActive}
                aria-label={`Explorar ${node.label}`}
                className={cn(
                  'flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-medium backdrop-blur-md transition-colors cursor-pointer whitespace-nowrap',
                  isActive
                    ? 'border-[var(--accent-tech)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--neon-glow-tech)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                )}
              >
                <Icon
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: isActive ? node.color : undefined }}
                  aria-hidden="true"
                />
                <span>{node.shortLabel}</span>
              </motion.button>
            </div>
          );
        })}
      </div>

      {/* Tarjeta dinamica del nodo seleccionado */}
      <div className="mt-2 w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={staticMode ? false : { opacity: 0, y: 6, scale: 0.98 }}
            animate={staticMode ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={staticMode ? undefined : { opacity: 0, y: -4, scale: 0.98 }}
            transition={staticMode ? undefined : { duration: 0.13, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel rounded-2xl border border-[var(--border-strong)] p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-medium text-[var(--accent-tech)]">
                  0{activeIndex + 1} / 0{BRAIN_NODES.length} · {activeNode.deliverable}
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
                  {activeNode.label}
                </h2>
              </div>
              <Link
                href={activeNode.href}
                aria-label={`Ver más sobre ${activeNode.label}`}
                className="tactile-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-tech)] hover:text-[var(--accent-tech)]"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {activeNode.summary}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
