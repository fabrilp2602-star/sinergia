import type { NavItem } from '@/types/content';

export const primaryNavigation: NavItem[] = [
  { label: 'Servicios', href: '/servicios' },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Pagos', href: '/pagos' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Contacto', href: '/contacto' },
];

export const footerNavigation = {
  main: [
    { label: 'Inicio', href: '/' },
    { label: 'Servicios', href: '/servicios' },
    { label: 'Proyectos', href: '/proyectos' },
    { label: 'Pagos', href: '/pagos' },
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Contacto', href: '/contacto' },
    { label: 'Panel Admin / CRM', href: '/login' },
  ] satisfies NavItem[],
  capabilities: [
    { label: 'Experiencias web', href: '/servicios#experiencias-digitales' },
    { label: 'Software a medida', href: '/servicios#software-a-medida' },
    { label: 'Automatización', href: '/servicios#automatizacion' },
    { label: 'IA aplicada', href: '/servicios#ia-aplicada' },
    { label: 'Diseño UX y producto', href: '/servicios#diseno-producto' },
    { label: 'Integración de sistemas', href: '/servicios#analitica-integracion' },
  ] satisfies NavItem[],
  legal: [
    { label: 'Privacidad (borrador)', href: '/privacidad' },
    { label: 'Términos (borrador)', href: '/terminos' },
  ] satisfies NavItem[],
};
