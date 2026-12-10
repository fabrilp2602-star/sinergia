import type { NavItem } from '@/types/content';

export const primaryNavigation: NavItem[] = [
  { label: 'Servicios', href: '/servicios' },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Precios', href: '/#oferta-inicial' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Contacto', href: '/contacto#formulario-contacto' },
];

export const footerNavigation = {
  main: [
    { label: 'Inicio', href: '/' },
    { label: 'Servicios', href: '/servicios' },
    { label: 'Proyectos', href: '/proyectos' },
    { label: 'Pagar un servicio', href: '/pagos' },
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Contacto', href: '/contacto#formulario-contacto' },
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
    { label: 'Privacidad', href: '/privacidad' },
    { label: 'Términos de uso', href: '/terminos' },
  ] satisfies NavItem[],
};
