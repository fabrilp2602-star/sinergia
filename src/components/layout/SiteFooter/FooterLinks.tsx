import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { footerNavigation } from '@/content/navigation';
import { getPublicProjects } from '@/content/projects';

export function FooterLinks() {
  const projects = getPublicProjects();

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
          Proyectos
        </h3>
        <ul className="mt-4 space-y-2.5">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/proyectos/${project.slug}`}
                className="inline-flex items-center gap-1 text-sm text-[#cbd5e1] transition-colors duration-150 hover:text-[#ffffff]"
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
