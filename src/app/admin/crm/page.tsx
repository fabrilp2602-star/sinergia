'use client';

import { useState } from 'react';
import { Columns, List } from 'lucide-react';
import { CrmLeadsSection } from '../components/CrmLeadsSection';
import { LeadsKanban } from '../components/LeadsKanban';
import { cn } from '@/lib/utils';

type View = 'kanban' | 'lista';

export default function AdminCrmPage() {
  const [view, setView] = useState<View>('kanban');

  return (
    <div className="space-y-4">
      {/* View switcher */}
      <div className="flex items-center gap-1 self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
        {(
          [
            { id: 'kanban' as const, label: 'Kanban', Icon: Columns },
            { id: 'lista' as const, label: 'Lista', Icon: List },
          ] as const
        ).map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setView(id)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
              view === id
                ? 'bg-[var(--accent-tech)] text-white'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-canvas)]'
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      {view === 'kanban' ? <LeadsKanban /> : <CrmLeadsSection />}
    </div>
  );
}
