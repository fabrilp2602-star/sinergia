import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AdminDataProvider } from './components/AdminDataContext';
import { AdminShell } from './components/AdminShell';

export const metadata: Metadata = {
  title: 'Panel Interno CRM/ERP',
  description: 'Consola operativa privada de SinergIA Tech.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminDataProvider>
      <AdminShell>{children}</AdminShell>
    </AdminDataProvider>
  );
}
