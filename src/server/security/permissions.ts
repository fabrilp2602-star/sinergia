import type { Permission, RoleName } from '@/types/platform';

export const ROLE_PERMISSIONS: Partial<Record<RoleName, Permission[]>> = {
  super: [
    'crm.leads.read', 'crm.leads.update', 'clients.read', 'clients.manage',
    'projects.manage', 'quotes.create', 'payments.read', 'payments.verify',
    'payments.refund', 'content.publish', 'audit.read', 'settings.manage',
  ],
  owner: [
    'crm.leads.read',
    'crm.leads.update',
    'clients.read',
    'clients.manage',
    'projects.manage',
    'quotes.create',
    'payments.read',
    'payments.verify',
    'payments.refund',
    'content.publish',
    'audit.read',
    'settings.manage',
  ],
  admin: [
    'crm.leads.read',
    'crm.leads.update',
    'clients.read',
    'clients.manage',
    'projects.manage',
    'quotes.create',
    'payments.read',
    'payments.verify',
    'content.publish',
    'audit.read',
    'settings.manage',
  ],
  ventas: ['crm.leads.read', 'crm.leads.update', 'clients.read', 'quotes.create'],
  operaciones: ['clients.read', 'projects.manage'],
  finanzas: ['clients.read', 'quotes.create', 'payments.read', 'payments.verify'],
  editor: ['content.publish'],
  readonly: ['crm.leads.read', 'clients.read', 'payments.read'],
};

export function hasPermission(role: RoleName, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}
