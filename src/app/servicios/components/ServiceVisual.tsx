'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { Bot, Database, FileSpreadsheet, Mail, MessageCircle, Sparkles, Zap } from 'lucide-react';

export type ServiceVisualKind = 'browser' | 'flow' | 'chat' | 'dashboard';

interface ServiceVisualProps {
  kind: ServiceVisualKind;
  image?: { src: string; alt: string; domain: string };
}

const ease = [0.16, 1, 0.3, 1] as const;

function BrowserFrame({ image }: { image: NonNullable<ServiceVisualProps['image']> }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-2xl shadow-black/30">
      <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-3 truncate rounded-md bg-[var(--bg-surface)] px-3 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">{image.domain}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Flujo: formulario → validación → CRM → aviso, con un pulso que recorre el camino. */
function FlowVisual() {
  const reduce = useReducedMotion();
  const steps = [
    { icon: Mail, label: 'Llega una consulta' },
    { icon: Zap, label: 'Se valida sola' },
    { icon: Database, label: 'Queda en tu CRM' },
    { icon: MessageCircle, label: 'Tu equipo recibe aviso' },
  ];
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 shadow-2xl shadow-black/30">
      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Ejemplo de flujo automático</p>
      <ol className="relative mt-5 space-y-4">
        <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-px bg-[var(--border-subtle)]" />
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute left-[17px] top-6 h-2 w-2 rounded-full bg-[var(--accent-tech)] shadow-[0_0_12px_var(--accent-tech)]"
            animate={{ y: [0, 196, 196] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.8, 1] }}
          />
        )}
        {steps.map(({ icon: Icon, label }, i) => (
          <motion.li
            key={label}
            initial={reduce ? false : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: i * 0.12, ease }}
            className="relative flex items-center gap-4"
          >
            <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-tech)]">
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]">{label}</span>
          </motion.li>
        ))}
      </ol>
      <p className="mt-5 flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
        Sin copiar y pegar entre hojas de cálculo.
      </p>
    </div>
  );
}

/** Conversación de WhatsApp con respuesta automática que aparece en secuencia. */
function ChatVisual() {
  const reduce = useReducedMotion();
  const messages = [
    { from: 'client', text: 'Hola, ¿tienen turnos para mañana?' },
    { from: 'bot', text: 'Hola 👋 Sí, mañana tenemos 10:00 y 15:30. ¿Cuál prefieres?' },
    { from: 'client', text: '15:30 por favor' },
    { from: 'bot', text: 'Listo, quedó agendado. Te enviamos un recordatorio el mismo día.' },
  ] as const;
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[#0b141a] shadow-2xl shadow-black/40">
      <div className="flex items-center gap-3 bg-[#1f2c33] px-4 py-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/20 text-[#25D366]">
          <Bot className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold text-white">Tu negocio</p>
          <p className="text-[11px] text-emerald-300">en línea · responde con IA</p>
        </div>
      </div>
      <div className="space-y-2.5 px-3 py-4">
        {messages.map((m, i) => (
          <motion.div
            key={m.text}
            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4, delay: 0.25 + i * 0.55, ease }}
            className={
              m.from === 'client'
                ? 'ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-3.5 py-2 text-sm text-white'
                : 'max-w-[85%] rounded-2xl rounded-tl-sm bg-[#1f2c33] px-3.5 py-2 text-sm text-white'
            }
          >
            {m.text}
          </motion.div>
        ))}
      </div>
      <p className="flex items-center justify-center gap-1.5 border-t border-white/5 py-2.5 text-[11px] text-white/50">
        <Sparkles className="h-3 w-3" aria-hidden="true" /> Conversación de ejemplo
      </p>
    </div>
  );
}

/** Tablero con barras que crecen al entrar en pantalla (datos de ejemplo). */
function DashboardVisual() {
  const reduce = useReducedMotion();
  const bars = [42, 58, 51, 70, 66, 84, 92];
  const days = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 shadow-2xl shadow-black/30">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-semibold text-[var(--text-primary)]">Solicitudes por día</p>
        <p className="font-mono text-[11px] text-[var(--text-muted)]">Datos de ejemplo</p>
      </div>
      <div className="mt-6 flex h-40 items-end gap-3">
        {bars.map((value, i) => (
          <div key={days[i]} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <motion.div
              initial={reduce ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: i * 0.07, ease }}
              className={`w-full origin-bottom rounded-t-md bg-gradient-to-t from-[var(--accent-tech)]/40 to-[var(--accent-tech)] ${['h-[42%]', 'h-[58%]', 'h-[51%]', 'h-[70%]', 'h-[66%]', 'h-[84%]', 'h-[92%]'][i]}`}
            />
            <span className="font-mono text-[11px] text-[var(--text-muted)]">{days[i]}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-4 text-center">
        {['Formularios', 'WhatsApp', 'Ventas'].map((label) => (
          <div key={label} className="rounded-lg bg-[var(--bg-surface)] px-2 py-2">
            <p className="text-[11px] text-[var(--text-muted)]">{label}</p>
            <p className="text-xs font-semibold text-emerald-400">Conectado</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServiceVisual({ kind, image }: ServiceVisualProps) {
  if (kind === 'browser' && image) return <BrowserFrame image={image} />;
  if (kind === 'flow') return <FlowVisual />;
  if (kind === 'chat') return <ChatVisual />;
  return <DashboardVisual />;
}
