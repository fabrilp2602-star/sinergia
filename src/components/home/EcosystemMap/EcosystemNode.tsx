import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { EcosystemEntry } from '@/types/content';
import { MetaLine } from '@/components/ui/MetaLine';
import { cn, isSafeExternalUrl } from '@/lib/utils';

interface EcosystemNodeProps {
  entry: EcosystemEntry;
}

export function EcosystemNode({ entry }: EcosystemNodeProps) {
  const isCore = entry.relationship === 'core';
  const hasExternalLink = !isCore && isSafeExternalUrl(entry.href);

  return (
    <article
      className={cn(
        'flex h-full flex-col justify-between rounded-xl border p-5 transition-[border-color] duration-150',
        isCore
          ? 'border-[var(--accent-tech)] bg-[var(--accent-tech-soft)]'
          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
      )}
    >
      <div>
        <MetaLine accentFirst={isCore} items={[entry.category, entry.label]} />
        <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
          {entry.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {entry.description}
        </p>
      </div>

      <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
        {isCore ? (
          <Link
            href="/servicios"
            className="font-mono text-xs font-medium text-[var(--accent-tech)] hover:underline"
          >
            Estás en este sitio · Explorar capacidades
          </Link>
        ) : hasExternalLink ? (
          <a
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-tech)]"
          >
            <span>Explorar sitio externo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {entry.pendingDomainNote ?? 'Sitio independiente pendiente de configuración'}
          </span>
        )}
      </div>
    </article>
  );
}
