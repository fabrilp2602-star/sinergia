'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { brandContent } from '@/content/brand';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';
import { ProcessStep } from './ProcessStep';

export function Process() {
  const { process } = brandContent;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const progressScale = (activeIndex + 1) / process.steps.length;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % process.steps.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused, process.steps.length]);

  return (
    <section
      id="como-trabajamos"
      aria-labelledby="titulo-como-trabajamos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={process.eyebrow}
            title={process.title}
            description={process.description}
          />
        </Reveal>

        {/* Barra de progreso animada con fisica spring */}
        <div className="mt-10">
          <div className="flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
            <span>
              Etapa activa: {process.steps[activeIndex].step}.{' '}
              {process.steps[activeIndex].title}
            </span>
            <span className="tabular-nums">
              {activeIndex + 1} / {process.steps.length}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-[var(--border-subtle)]"
          >
            <motion.div
              className="h-full origin-left rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500"
              animate={{ scaleX: progressScale }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            />
          </div>
        </div>

        <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          {process.steps.map((step, idx) => (
            <li key={step.step} className="h-full list-none">
              <Reveal delayMs={idx * 65} className="h-full">
                <ProcessStep
                  item={step}
                  active={idx === activeIndex}
                  completed={idx < activeIndex}
                  onSelect={() => {
                    setPaused(true);
                    setActiveIndex(idx);
                  }}
                />
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
