import { cn } from '@/lib/utils';

interface DigitalBrainCircuitBgProps {
  className?: string;
  tone?: 'light' | 'adaptive';
}

/**
 * Arquitectura pura de Circuitos Integrados (PCB / Motherboard Bus) — CERO pseudo-cerebro.
 * Pistas paralelas a 45°/90°, pines de microprocesador QFP, vías metálicas y pulsos láser.
 */
export function DigitalBrainCircuitBg({
  className,
  tone = 'adaptive',
}: DigitalBrainCircuitBgProps) {
  const traceColor =
    tone === 'light' ? 'rgba(10, 101, 199, 0.13)' : 'var(--grid-line-strong)';
  const chipStroke =
    tone === 'light' ? 'rgba(2, 49, 125, 0.16)' : 'rgba(25, 193, 210, 0.22)';
  const pulseA = tone === 'light' ? '#0a65c7' : '#19c1d2';
  const pulseB = tone === 'light' ? '#19c1d2' : '#75e8e4';

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {/* Buses paralelos de circuito impreso (4 carriles a 45°) */}
        <g stroke={traceColor} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Bus superior izquierdo */}
          <path d="M-40 90 H210 L270 150 H520 L565 195 H660" />
          <path d="M-40 108 H202 L262 168 H512 L557 213 H660" />
          <path d="M-40 126 H194 L254 186 H504 L549 231 H660" />

          {/* Bus inferior izquierdo */}
          <path d="M-40 560 H240 L310 490 H540 L590 440 H660" />
          <path d="M-40 578 H248 L318 508 H548 L598 458 H660" />
          <path d="M-40 596 H256 L326 526 H556 L606 476 H660" />

          {/* Bus superior derecho */}
          <path d="M1480 110 H1210 L1145 175 H910 L865 220 H780" />
          <path d="M1480 128 H1218 L1153 193 H918 L873 238 H780" />
          <path d="M1480 146 H1226 L1161 211 H926 L881 256 H780" />

          {/* Bus inferior derecho */}
          <path d="M1480 540 H1190 L1120 470 H900 L850 420 H780" />
          <path d="M1480 558 H1182 L1112 488 H892 L842 438 H780" />
          <path d="M1480 576 H1174 L1104 506 H884 L834 456 H780" />

          {/* Carriles verticales de memoria / reloj */}
          <path d="M380 -20 V95 L425 140 V260" />
          <path d="M396 -20 V88 L441 133 V260" />
          <path d="M1040 -20 V105 L995 150 V275" />
          <path d="M1056 -20 V98 L1011 143 V275" />
          <path d="M460 740 V610 L510 560 V480" />
          <path d="M980 740 V605 L930 555 V470" />
        </g>

        {/* Zócalo de Microprocesador QFP arquitectónico (cuadrado técnico con pines, cero cerebro) */}
        <g stroke={chipStroke} strokeWidth="1.2">
          <rect x="660" y="250" width="120" height="120" rx="12" />
          <rect x="678" y="268" width="84" height="84" rx="6" strokeDasharray="4 4" />
          {/* Pines superiores e inferiores del IC */}
          <path d="M684 250 V234 M702 250 V234 M720 250 V234 M738 250 V234 M756 250 V234" />
          <path d="M684 370 V386 M702 370 V386 M720 370 V386 M738 370 V386 M756 370 V386" />
          {/* Pines laterales del IC */}
          <path d="M660 274 H644 M660 292 H644 M660 310 H644 M660 328 H644 M660 346 H644" />
          <path d="M780 274 H796 M780 292 H796 M780 310 H796 M780 328 H796 M780 346 H796" />
        </g>

        {/* Pulsos láser de datos recorriendo los buses PCB */}
        <g stroke={pulseA} strokeWidth="2" strokeLinecap="round">
          <path
            className="circuit-pulse-line"
            d="M-40 90 H210 L270 150 H520 L565 195 H660"
          />
          <path
            className="circuit-pulse-line-slow"
            d="M1480 540 H1190 L1120 470 H900 L850 420 H780"
          />
        </g>
        <g stroke={pulseB} strokeWidth="2" strokeLinecap="round">
          <path
            className="circuit-pulse-line-slow"
            d="M-40 578 H248 L318 508 H548 L598 458 H660"
          />
          <path
            className="circuit-pulse-line"
            d="M1480 128 H1218 L1153 193 H918 L873 238 H780"
          />
        </g>

        {/* Vías metálicas PCB (doble anillo técnico) */}
        {[
          [270, 150],
          [520, 150],
          [310, 490],
          [540, 490],
          [1145, 175],
          [910, 175],
          [1120, 470],
          [900, 470],
          [425, 260],
          [995, 275],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="5" stroke={pulseA} strokeOpacity="0.45" strokeWidth="1.3" />
            <circle cx={cx} cy={cy} r="2" fill={pulseB} fillOpacity="0.7" />
          </g>
        ))}
      </svg>
    </div>
  );
}
