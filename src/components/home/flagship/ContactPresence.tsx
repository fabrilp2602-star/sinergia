import { Facebook, Instagram, MapPin } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const ICONS = { Facebook, Instagram } as const;

const MAP_URL = 'https://www.google.com/maps?q=Ecuador&z=6&hl=es&output=embed';

/** Redes oficiales y cobertura, junto al formulario de contacto. */
export function ContactPresence() {
  return (
    <div className="mt-7 space-y-4">
      <ul className="grid grid-cols-2 gap-3">
        {siteConfig.contactChannels.social.map(({ label, href }) => {
          const Icon = ICONS[label];
          return (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center gap-2.5 rounded-xl border border-[var(--border-strong)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
              >
                <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {label}
              </a>
            </li>
          );
        })}
      </ul>

      <figure className="overflow-hidden rounded-2xl border border-[var(--border-strong)]">
        <iframe
          src={MAP_URL}
          title="Mapa de cobertura de SinergIA Tech en Ecuador"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-56 w-full border-0"
        />
        <figcaption className="flex items-center gap-2 px-4 py-2.5 text-xs text-[var(--text-secondary)]">
          <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          Oficina digital · atendemos en línea a todo Ecuador
        </figcaption>
      </figure>
    </div>
  );
}
