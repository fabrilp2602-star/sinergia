import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { footerNavigation } from '@/content/navigation';
import { getPublicProjects } from '@/content/projects';

export function FooterLinks() {
  const projects = getPublicProjects();

  return (
    <div className="grid grid-cols-2 gap-7 sm:grid-cols-3 lg:gap-6">
      <div>
        <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[#94a3b8] uppercase">
          Navegación
        </h3>
        <ul className="mt-3 space-y-2 lg:mt-2.5 lg:space-y-1.5">
          {footerNavigation.main.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm text-[#cbd5e1] transition-colors duration-150 hover:text-white lg:text-xs"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[#94a3b8] uppercase">
          Capacidades
        </h3>
        <ul className="mt-3 space-y-2 lg:mt-2.5 lg:space-y-1.5">
          {footerNavigation.capabilities.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm text-[#cbd5e1] transition-colors duration-150 hover:text-white lg:text-xs"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="col-span-2 sm:col-span-1">
        <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[#94a3b8] uppercase">
          Proyectos
        </h3>
        <ul className="mt-3 space-y-2 lg:mt-2.5 lg:space-y-1.5">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/proyectos/${project.slug}`}
                className="inline-flex items-center gap-1 text-sm text-[#cbd5e1] transition-colors duration-150 hover:text-white lg:text-xs"
              >
                <span>{project.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
