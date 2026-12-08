export interface ContactFormValues {
  name: string;
  organization: string;
  contact: string;
  interest: string;
  budgetRange: string;
  challenge: string;
  consent: boolean;
  website: string; // Honeypot anti-spam
}

export type ContactFieldName = keyof Omit<ContactFormValues, 'website'>;

export type ContactFormErrors = Partial<Record<ContactFieldName, string>>;

export interface ContactSubmissionResult {
  submittedAt: string;
  mode: 'crm-live' | 'local-demo';
  leadId?: string;
  aiStatus?: 'completed' | 'not_configured' | 'error';
  aiReply?: string | null;
  whatsappHandoff?: string;
  summary: {
    interestLabel: string;
    hasOrganization: boolean;
  };
}
