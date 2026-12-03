'use client';

import { motion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { HeroCopy } from './HeroCopy';
import { JarvisBrain } from './JarvisBrain';

export function Hero() {
  return (
    <section
      aria-label="Presentación de SinergIA Tech"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-26 pb-16 sm:pt-32 sm:pb-22"
    >
      {/* Fondo vivo con ondas luminosas fluidas en lugar de cuadricula estatica */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 36, -24, 0],
            y: [0, -22, 18, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-cyan-400/18 blur-[100px] dark:bg-cyan-400/20"
        />
        <motion.div
          animate={{
            x: [0, -40, 26, 0],
            y: [0, 28, -16, 0],
            scale: [1, 0.95, 1.1, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-12 right-0 h-[440px] w-[440px] rounded-full bg-indigo-500/14 blur-[110px] dark:bg-indigo-500/22"
        />
        <motion.div
          animate={{
            x: [0, 24, -30, 0],
            y: [0, -18, 24, 0],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-24 left-1/3 h-[340px] w-[340px] rounded-full bg-emerald-400/12 blur-[95px] dark:bg-emerald-400/14"
        />

        {/* Curvas organicas luminosas sutiles */}
        <svg
          className="absolute inset-0 h-full w-full opacity-35 dark:opacity-45"
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M-80 480 C 260 340, 560 610, 920 420 C 1180 280, 1340 360, 1520 260"
            stroke="url(#heroWaveA)"
            strokeWidth="1.5"
            initial={{ pathLength: 0.2, opacity: 0.35 }}
            animate={{ pathLength: 1, opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M-120 240 C 280 420, 680 140, 1080 320 C 1280 410, 1400 280, 1560 190"
            stroke="url(#heroWaveB)"
            strokeWidth="1.2"
            initial={{ pathLength: 0.25, opacity: 0.25 }}
            animate={{ pathLength: 1, opacity: [0.25, 0.65, 0.25] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
          <defs>
            <linearGradient id="heroWaveA" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22d3ee" stopOpacity="0" />
              <stop offset="0.35" stopColor="#22d3ee" stopOpacity="0.65" />
              <stop offset="0.7" stopColor="#818cf8" stopOpacity="0.55" />
              <stop offset="1" stopColor="#34d399" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroWaveB" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#818cf8" stopOpacity="0" />
              <stop offset="0.45" stopColor="#38bdf8" stopOpacity="0.5" />
              <stop offset="0.8" stopColor="#34d399" stopOpacity="0.45" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <HeroCopy />
          </div>
          <div className="lg:col-span-6">
            <JarvisBrain />
          </div>
        </div>
      </Container>
    </section>
  );
}
