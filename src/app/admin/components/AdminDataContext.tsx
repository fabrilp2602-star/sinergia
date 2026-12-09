'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useAdminAuth } from '@/components/admin/AdminAuthContext';
import type {
  AuditLogRecord,
  ClientRecord,
  ConversationRecord,
  LeadRecord,
  MediaAssetRecord,
  OrderRecord,
  PaymentRecord,
  Permission,
  ProjectRecord,
  QuoteRecord,
  RoleName,
  TaskRecord,
} from '@/types/platform';

export interface AdminMetrics {
  totalLeads: number;
  totalClients: number;
  activeProjects: number;
  openTasks: number;
  totalQuotes: number;
  verifiedRevenueUsd: number;
  pendingVerificationUsd: number;
  totalConversations: number;
}

export interface AdminIntegrationsStatus {
  aiConfigured: boolean;
  whatsappConfigured: boolean;
  gateways: Array<{
    provider: 'payphone' | 'stripe';
    configured: boolean;
    missingEnvVars: string[];
  }>;
}

export interface AdminCrmSnapshot {
  metrics: AdminMetrics;
  leads: LeadRecord[];
  clients: ClientRecord[];
  projects: ProjectRecord[];
  tasks: TaskRecord[];
  quotes: QuoteRecord[];
  orders: OrderRecord[];
  payments: PaymentRecord[];
  conversations: ConversationRecord[];
  mediaAssets: MediaAssetRecord[];
  auditLogs: AuditLogRecord[];
  integrations: AdminIntegrationsStatus;
  roleMatrix: Partial<Record<RoleName, Permission[]>>;
}

interface AdminDataContextValue {
  data: AdminCrmSnapshot | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  mutate: (
    method: 'POST' | 'PATCH',
    payload: Record<string, unknown>
  ) => Promise<{ ok: boolean; error?: string; raw?: Record<string, unknown> }>;
}

const AdminDataContext = createContext<AdminDataContextValue | null>(null);

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, adminFetch } = useAdminAuth();
  const [data, setData] = useState<AdminCrmSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await adminFetch('/api/admin/crm');
      const json = (await res.json()) as AdminCrmSnapshot & { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error ?? 'No se pudo cargar la información operativa.');
      } else {
        setData(json);
      }
    } catch {
      setError('Error de red al cargar datos del CRM/ERP.');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, adminFetch]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const mutate = useCallback(
    async (method: 'POST' | 'PATCH', payload: Record<string, unknown>) => {
      try {
        const res = await adminFetch('/api/admin/crm', {
          method,
          body: JSON.stringify(payload),
        });
        const json = (await res.json()) as Record<string, unknown> & {
          ok?: boolean;
          error?: string;
        };
        if (!res.ok || !json.ok) {
          return {
            ok: false,
            error: typeof json.error === 'string' ? json.error : 'Operación rechazada.',
          };
        }
        await refresh();
        return { ok: true, raw: json };
      } catch {
        return { ok: false, error: 'Error de conexión al guardar cambios.' };
      }
    },
    [adminFetch, refresh]
  );

  const value = useMemo<AdminDataContextValue>(
    () => ({ data, loading, error, refresh, mutate }),
    [data, loading, error, refresh, mutate]
  );

  return <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>;
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext);
  if (!ctx) {
    throw new Error('useAdminData debe usarse dentro de AdminDataProvider');
  }
  return ctx;
}
