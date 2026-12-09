export type RoleName =
  | 'super'
  | 'owner'
  | 'admin'
  | 'ventas'
  | 'operaciones'
  | 'finanzas'
  | 'editor'
  | 'readonly'
  | (string & {});

export type Permission =
  | 'crm.leads.read'
  | 'crm.leads.update'
  | 'clients.read'
  | 'clients.manage'
  | 'projects.manage'
  | 'quotes.create'
  | 'payments.read'
  | 'payments.verify'
  | 'payments.refund'
  | 'content.publish'
  | 'audit.read'
  | 'settings.manage';

export type LeadStage =
  | 'nuevo'
  | 'contactado'
  | 'calificado'
  | 'propuesta'
  | 'negociacion'
  | 'ganado'
  | 'no_concretado'
  | 'archivado';

export type LeadChannel =
  | 'formulario_web'
  | 'chatbot_ia'
  | 'whatsapp_ia'
  | 'pagos'
  | 'manual';

export type LeadPriority = 'alta' | 'media' | 'baja';

export interface LeadActivity {
  id: string;
  at: string;
  actor: string;
  type: 'created' | 'stage_changed' | 'note' | 'ai_triage' | 'quote' | 'payment' | 'whatsapp';
  summary: string;
}

export interface LeadRecord {
  id: string;
  name: string;
  organization: string;
  contact: string;
  channel: LeadChannel;
  interest: string;
  budgetRange: string;
  summary: string;
  stage: LeadStage;
  priority: LeadPriority;
  assignee: string;
  nextAction: string;
  aiAssessment?: string;
  consentRecorded: boolean;
  convertedClientId?: string;
  createdAt: string;
  updatedAt: string;
  activities: LeadActivity[];
}

export interface ClientRecord {
  id: string;
  name: string;
  organization: string;
  contact: string;
  sourceLeadId?: string;
  createdAt: string;
}

export type ProjectStatus =
  | 'descubrimiento'
  | 'planificacion'
  | 'diseno'
  | 'desarrollo'
  | 'revision'
  | 'entregado'
  | 'en_pausa'
  | 'cancelado';

export interface ProjectRecord {
  id: string;
  clientId: string;
  clientName: string;
  name: string;
  serviceType: string;
  status: ProjectStatus;
  assignee: string;
  scopeSummary: string;
  createdAt: string;
  updatedAt: string;
}

export type TaskStatus = 'pendiente' | 'en_progreso' | 'bloqueada' | 'completada';

export interface TaskRecord {
  id: string;
  projectId: string;
  title: string;
  assignee: string;
  priority: LeadPriority;
  status: TaskStatus;
  dueDate?: string;
  createdAt: string;
}

export type QuoteStatus =
  | 'borrador'
  | 'enviada'
  | 'vista'
  | 'aceptada'
  | 'rechazada'
  | 'vencida';

export interface QuoteItem {
  description: string;
  quantity: number;
  unitPriceUsd: number;
}

export interface QuoteRecord {
  id: string;
  code: string;
  clientOrLeadName: string;
  contact: string;
  items: QuoteItem[];
  taxRatePercent: number;
  subtotalUsd: number;
  taxUsd: number;
  totalUsd: number;
  status: QuoteStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type PaymentProvider = 'banco_pichincha' | 'payphone' | 'stripe';

export type PaymentStatus =
  | 'pendiente'
  | 'pendiente_verificacion'
  | 'requiere_accion'
  | 'autorizado'
  | 'pagado'
  | 'fallido'
  | 'cancelado'
  | 'reembolsado';

export interface OrderRecord {
  id: string;
  reference: string;
  customerName: string;
  customerContact: string;
  concept: string;
  amountUsd: number;
  currency: 'USD';
  quoteId?: string;
  status: 'abierta' | 'pendiente_verificacion' | 'pagada' | 'cancelada';
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRecord {
  id: string;
  orderId: string;
  reference: string;
  idempotencyKey: string;
  customerName: string;
  customerContact: string;
  concept: string;
  provider: PaymentProvider;
  providerOperationId?: string;
  bankReceiptNumber?: string;
  amountUsd: number;
  currency: 'USD';
  status: PaymentStatus;
  notes?: string;
  verifiedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ConversationMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  at: string;
}

export interface ConversationRecord {
  id: string;
  channel: 'chatbot_ia' | 'whatsapp_ia';
  participantLabel: string;
  externalPhone?: string;
  linkedLeadId?: string;
  messages: ConversationMessage[];
  updatedAt: string;
}

export interface MediaAssetRecord {
  id: string;
  title: string;
  type: 'image' | 'video' | 'document';
  url: string;
  altText: string;
  brandUnit: string;
  reviewStatus: 'borrador' | 'aprobado';
  createdAt: string;
}

export interface AuditLogRecord {
  id: string;
  at: string;
  actor: string;
  role: string;
  action: string;
  entity: string;
  entityId: string;
  outcome: 'success' | 'denied' | 'error';
  detail?: string;
}

export interface AdminCredentialState {
  email: string;
  role: RoleName;
  passwordHash: string;
  salt: string;
  claimedAt: string;
}

export interface PlatformDatabase {
  version: number;
  adminCredential: AdminCredentialState | null;
  leads: LeadRecord[];
  clients: ClientRecord[];
  projects: ProjectRecord[];
  tasks: TaskRecord[];
  quotes: QuoteRecord[];
  orders: OrderRecord[];
  payments: PaymentRecord[];
  processedWebhookEvents: string[];
  conversations: ConversationRecord[];
  mediaAssets: MediaAssetRecord[];
  auditLogs: AuditLogRecord[];
}
