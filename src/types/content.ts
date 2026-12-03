export interface NavItem {
  label: string;
  href: string;
}

export type EcosystemCategory =
  | 'Tecnología'
  | 'Formación'
  | 'Legal'
  | 'Protección'
  | 'Capital'
  | 'Proyectos y aliados';

export type RelationshipType =
  | 'core'
  | 'business-line'
  | 'independent-brand'
  | 'partner'
  | 'project';

export type ContentStatus =
  | 'active'
  | 'in-development'
  | 'partner'
  | 'planned'
  | 'unconfirmed';

export interface EcosystemEntry {
  id: string;
  name: string;
  description: string;
  category: EcosystemCategory;
  relationship: RelationshipType;
  status: ContentStatus;
  label: string;
  href?: string;
  pendingDomainNote?: string;
  displayOnHome: boolean;
}

export type CapabilityDemoType =
  | 'web-preview'
  | 'software-schema'
  | 'automation-pipeline'
  | 'ai-triage'
  | 'ux-system'
  | 'integration-hub';

export interface ServiceCapability {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  problem: string;
  deliverable: string;
  summary: string;
  details: string[];
  idealFor: string;
  demoType: CapabilityDemoType;
  featuredSpan: 'wide' | 'standard';
  accent: 'tech' | 'energy' | 'ai';
}

export interface ProjectItem {
  slug: string;
  name: string;
  category: string;
  relationshipLabel: string;
  relationship: RelationshipType;
  status: ContentStatus;
  statusLabel: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  architectureNotes: string[];
  disclaimer: string;
  externalHref?: string;
  hasDetailPage: boolean;
  displayOnHome: boolean;
  previewVariant: 'energy' | 'education' | 'academy' | 'partner';
}

export interface ProcessStepItem {
  step: string;
  title: string;
  summary: string;
  output: string;
}

export interface EntryOfferContent {
  eyebrow: string;
  title: string;
  priceLabel: string;
  priceNote: string;
  summary: string;
  includedTitle: string;
  included: string[];
  excludedTitle: string;
  excluded: string[];
  scaleNote: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
}
