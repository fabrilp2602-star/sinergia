'use client';

import type { PaymentRecord } from '@/types/platform';

interface Props {
  payments: PaymentRecord[];
}

const MONTH_LABELS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

/** Builds last-6-months buckets and sums verified payments per month. */
function buildMonthlyData(payments: PaymentRecord[]) {
  const now = new Date();
  const months: Array<{ label: string; total: number }> = [];

  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const year = d.getFullYear();
    const month = d.getMonth();
    const label = `${MONTH_LABELS[month]} ${year !== now.getFullYear() ? String(year).slice(2) : ''}`.trim();

    const total = payments
      .filter((p) => {
        if (p.status !== 'pagado' && p.status !== 'autorizado') return false;
        const pd = new Date(p.createdAt);
        return pd.getFullYear() === year && pd.getMonth() === month;
      })
      .reduce((sum, p) => sum + p.amountUsd, 0);

    months.push({ label, total });
  }

  return months;
}

export function RevenueChart({ payments }: Props) {
  const data = buildMonthlyData(payments);
  const maxVal = Math.max(...data.map((d) => d.total), 1);

  // SVG dimensions
  const W = 540;
  const H = 160;
  const PAD = { top: 10, right: 10, bottom: 30, left: 50 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;
  const barWidth = Math.floor(chartW / data.length) - 8;

  // Y-axis ticks
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    y: PAD.top + chartH * (1 - t),
    label: `$${Math.round(maxVal * t)}`,
  }));

  if (data.every((d) => d.total === 0)) {
    return (
      <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-[var(--border-subtle)]">
        <p className="text-xs text-[var(--text-muted)]">
          Sin pagos verificados aún — aparecerán aquí automáticamente.
        </p>
      </div>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      aria-label="Gráfica de ingresos verificados por mes"
      className="w-full h-auto"
    >
      {/* Y-axis grid + labels */}
      {ticks.map((t) => (
        <g key={t.label}>
          <line
            x1={PAD.left}
            y1={t.y}
            x2={W - PAD.right}
            y2={t.y}
            stroke="var(--border-subtle)"
            strokeDasharray="3 3"
          />
          <text
            x={PAD.left - 6}
            y={t.y + 4}
            textAnchor="end"
            fontSize={9}
            fill="var(--text-muted)"
          >
            {t.label}
          </text>
        </g>
      ))}

      {/* Bars */}
      {data.map((d, i) => {
        const barH = Math.max((d.total / maxVal) * chartH, d.total > 0 ? 2 : 0);
        const x = PAD.left + i * (chartW / data.length) + 4;
        const y = PAD.top + chartH - barH;
        const isLast = i === data.length - 1;

        return (
          <g key={d.label}>
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={barH}
              rx={3}
              fill={isLast ? 'var(--accent-tech)' : 'var(--accent-tech-soft)'}
              opacity={isLast ? 1 : 0.7}
            />
            {/* value label on top if has value */}
            {d.total > 0 && (
              <text
                x={x + barWidth / 2}
                y={y - 3}
                textAnchor="middle"
                fontSize={8}
                fill="var(--text-secondary)"
              >
                ${Math.round(d.total)}
              </text>
            )}
            {/* X label */}
            <text
              x={x + barWidth / 2}
              y={H - 6}
              textAnchor="middle"
              fontSize={9}
              fill="var(--text-muted)"
            >
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
