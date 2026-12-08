import type { Metadata } from 'next';
import { LoginView } from './components/LoginView';

export const metadata: Metadata = {
  title: 'Acceso Interno',
  description: 'Inicio de sesión al panel privado de CRM y ERP de SinergIA Tech.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return <LoginView />;
}
