'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { brandContent } from '@/content/brand';
import { LinkButton } from '@/components/ui/Button';

const HERO_HIGHLIGHTS = [
  'Web, software a medida y automatización en una sola arquitectura',
  'Atención inteligente 24/7 con IA conectada a CRM y WhatsApp',
  'Pagos en Ecuador (Banco Pichincha / PayPhone) e internacionales (Stripe)',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function HeroCopy() {
  const { hero } = brandContent;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col justify-center"
    >
      <motion.p
        variants={itemVariants}
        className="font-mono text-xs font-medium tracking-wide text-[var(--accent-tech)]"
      >
        {hero.eyebrow}
      </motion.p>

      <motion.h1
        variants={itemVariants}
        className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[var(--text-primary)]"
      >
        <span className="block">{hero.headlineLine1}</span>
        <span className="block bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400">
          {hero.headlineLine2}
        </span>
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
      >
        {hero.subtitle}
      </motion.p>

      <motion.div
        variants={itemVariants}
        className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
      >
        <LinkButton
          href={hero.primaryCta.href}
          size="lg"
          className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 text-slate-950 font-semibold shadow-[0_10px_30px_-8px_rgba(34,211,238,0.5)] hover:brightness-105 hover:text-slate-950 border-0"
        >
          <span>{hero.primaryCta.label}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </LinkButton>
        <LinkButton
          href={hero.secondaryCta.href}
          variant="secondary"
          size="lg"
          className="w-full sm:w-auto rounded-xl glass-panel"
        >
          {hero.secondaryCta.label}
        </LinkButton>
      </motion.div>

      <motion.ul variants={itemVariants} className="mt-6 space-y-2">
        {HERO_HIGHLIGHTS.map((line) => (
          <li
            key={line}
            className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-energy)]"
              aria-hidden="true"
            />
            <span>{line}</span>
          </li>
        ))}
      </motion.ul>

      <motion.div
        variants={itemVariants}
        className="mt-6 border-t border-[var(--border-subtle)] pt-4"
      >
        <Link
          href={hero.entryLink.href}
          className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
        >
          <span>{hero.entryLink.label}</span>
          <ArrowRight
            className="h-3.5 w-3.5 text-[var(--accent-tech)] transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </motion.div>
    </motion.div>
  );
}
