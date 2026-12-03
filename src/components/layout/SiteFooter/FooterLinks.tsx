import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { footerNavigation } from '@/content/navigation';
import { getPublicEcosystemEntries } from '@/content/ecosystem';
import { isSafeExternalUrl } from '@/lib/utils';

export function FooterLinks() {
  const confirmedExternalLinks = getPublicEcosystemEntries().filter(
    (entry) => entry.relationship !== 'core' && isSafeExternalUrl(entry.href)
  );

  return (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
      <div>
        <h3 className="font-mono text-xs font-medium text-[#98a2b3]">
          Navegación
        </h3>
        <ul className="mt-4 space-y-2.5">
          {footerNavigation.main.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm text-[#cbd5e1] transition-colors duration-150 hover:text-[#ffffff]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-mono text-xs font-medium text-[#98a2b3]">
          Capacidades
        </h3>
        <ul className="mt-4 space-y-2.5">
          {footerNavigation.capabilities.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm text-[#cbd5e1] transition-colors duration-150 hover:text-[#ffffff]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="col-span-2 sm:col-span-1">
        <h3 className="font-mono text-xs font-medium text-[#98a2b3]">
          Ecosistema confirmado
        </h3>
        <ul className="mt-4 space-y-2.5">
          <li>
            <Link
              href="/#ecosistema"
              className="text-sm text-[#cbd5e1] transition-colors duration-150 hover:text-[#ffffff]"
            >
              Ver mapa del ecosistema
            </Link>
          </li>
          {confirmedExternalLinks.map((entry) => (
            <li key={entry.id}>
              <a
                href={entry.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-[#cbd5e1] transition-colors duration-150 hover:text-[#38bdf8]"
              >
                <span>{entry.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
          <li className="pt-1 text-xs leading-relaxed text-[#667085]">
            Otras marcas hermanas operan en sitios propios y se enlazarán al confirmar sus dominios.
          </li>
        </ul>
      </div>
    </div>
  );
}
