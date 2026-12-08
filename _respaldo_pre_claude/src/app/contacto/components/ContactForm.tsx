'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { brandContent } from '@/content/brand';
import { isBotHoneypotTriggered, validateContactForm } from '@/lib/validation';
import type {
  ContactFieldName,
  ContactFormErrors,
  ContactFormValues,
  ContactSubmissionResult,
} from '@/types/forms';
import { Button } from '@/components/ui/Button';
import { ContactSuccess } from './ContactSuccess';
import { cn } from '@/lib/utils';

interface ContactFormProps {
  initialInterest?: string;
}

const SERVICE_TO_INTEREST_MAP: Record<string, string> = {
  'presencia-inicial': 'presencia-inicial',
  'experiencias-digitales': 'sitio-corporativo',
  'software-a-medida': 'software-medida',
  automatizacion: 'automatizacion',
  'ia-aplicada': 'ia-aplicada',
  'diseno-producto': 'diseno-ux',
  'analitica-integracion': 'automatizacion',
};

function resolveInitialInterest(raw?: string): string {
  if (!raw) return 'presencia-inicial';
  const mapped = SERVICE_TO_INTEREST_MAP[raw] ?? raw;
  const exists = brandContent.contactOptions.interests.some((item) => item.value === mapped);
  return exists ? mapped : 'presencia-inicial';
}

export function ContactForm({ initialInterest }: ContactFormProps) {
  const defaultInterest = resolveInitialInterest(initialInterest);

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    organization: '',
    contact: '',
    interest: defaultInterest,
    budgetRange: '',
    challenge: '',
    consent: false,
    website: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (serverError) setServerError(null);
    if (field !== 'website' && errors[field as ContactFieldName]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as ContactFieldName];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isBotHoneypotTriggered(values)) {
      return;
    }

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setServerError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        leadId?: string;
        submittedAt?: string;
        interestLabel?: string;
        aiStatus?: 'completed' | 'not_configured' | 'error';
        aiReply?: string | null;
        error?: string;
        errors?: ContactFormErrors;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.error ?? 'No pudimos registrar tu consulta. Intenta nuevamente.');
        return;
      }

      const interestEntry = brandContent.contactOptions.interests.find(
        (item) => item.value === values.interest
      );

      setResult({
        submittedAt: data.submittedAt ?? new Date().toISOString(),
        mode: 'crm-live',
        leadId: data.leadId,
        aiStatus: data.aiStatus,
        aiReply: data.aiReply ?? null,
        summary: {
          interestLabel: data.interestLabel ?? interestEntry?.label ?? 'Consulta general',
          hasOrganization: values.organization.trim().length > 0,
        },
      });
    } catch {
      setServerError('Error de red al enviar tu consulta. Verifica tu conexión e inténtalo de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues({
      name: '',
      organization: '',
      contact: '',
      interest: defaultInterest,
      budgetRange: '',
      challenge: '',
      consent: false,
      website: '',
    });
    setErrors({});
    setServerError(null);
    setResult(null);
  };

  if (result) {
    return <ContactSuccess result={result} onReset={handleReset} />;
  }

  const inputBase =
    'mt-1.5 block w-full rounded-lg border bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-tech)] focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario de consulta para SinergIA Tech"
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
    >
      <div className="mb-6 rounded-lg border border-[var(--accent-tech)]/25 bg-[var(--accent-tech-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
        <span className="font-medium text-[var(--text-primary)]">
          Atención en preparación:{' '}
        </span>
        el formulario estará disponible próximamente.
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-600 dark:text-red-300"
        >
          {serverError}
        </div>
      )}

      {/* Campo honeypot anti-spam oculto para usuarios */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Sitio web</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Nombre completo <span className="text-[var(--accent-tech)]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            placeholder="Tu nombre"
            className={cn(
              inputBase,
              errors.name ? 'border-red-500' : 'border-[var(--border-subtle)]'
            )}
          />
          {errors.name && (
            <p id="error-name" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-organization"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Empresa o proyecto{' '}
            <span className="font-normal text-[var(--text-muted)]">(opcional)</span>
          </label>
          <input
            id="contact-organization"
            name="organization"
            type="text"
            autoComplete="organization"
            value={values.organization}
            onChange={(e) => updateField('organization', e.target.value)}
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={errors.organization ? 'error-organization' : undefined}
            placeholder="Nombre de tu organización o iniciativa"
            className={cn(
              inputBase,
              errors.organization ? 'border-red-500' : 'border-[var(--border-subtle)]'
            )}
          />
          {errors.organization && (
            <p id="error-organization" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.organization}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-channel"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Correo electrónico o teléfono <span className="text-[var(--accent-tech)]">*</span>
          </label>
          <input
            id="contact-channel"
            name="contact"
            type="text"
            autoComplete="email"
            required
            value={values.contact}
            onChange={(e) => updateField('contact', e.target.value)}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? 'error-contact' : undefined}
            placeholder="nombre@empresa.com"
            className={cn(
              inputBase,
              errors.contact ? 'border-red-500' : 'border-[var(--border-subtle)]'
            )}
          />
          {errors.contact && (
            <p id="error-contact" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.contact}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-interest"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Área de interés <span className="text-[var(--accent-tech)]">*</span>
          </label>
          <select
            id="contact-interest"
            name="interest"
            value={values.interest}
            onChange={(e) => updateField('interest', e.target.value)}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? 'error-interest' : undefined}
            className={cn(
              inputBase,
              errors.interest ? 'border-red-500' : 'border-[var(--border-subtle)]'
            )}
          >
            {brandContent.contactOptions.interests.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.interest && (
            <p id="error-interest" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.interest}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-budget"
          className="block text-sm font-medium text-[var(--text-primary)]"
        >
          Rango de inversión estimado{' '}
          <span className="font-normal text-[var(--text-muted)]">(opcional)</span>
        </label>
        <select
          id="contact-budget"
          name="budgetRange"
          value={values.budgetRange}
          onChange={(e) => updateField('budgetRange', e.target.value)}
          className={cn(inputBase, 'border-[var(--border-subtle)]')}
        >
          {brandContent.contactOptions.budgetRanges.map((option) => (
            <option key={option.value || 'undecided'} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-challenge"
          className="block text-sm font-medium text-[var(--text-primary)]"
        >
          Describe brevemente tu reto o idea <span className="text-[var(--accent-tech)]">*</span>
        </label>
        <textarea
          id="contact-challenge"
          name="challenge"
          rows={5}
          required
          value={values.challenge}
          onChange={(e) => updateField('challenge', e.target.value)}
          aria-invalid={Boolean(errors.challenge)}
          aria-describedby={errors.challenge ? 'error-challenge' : 'hint-challenge'}
          placeholder="Qué necesitas resolver, en qué etapa estás hoy y cuál sería un buen primer resultado."
          className={cn(
            inputBase,
            'resize-y',
            errors.challenge ? 'border-red-500' : 'border-[var(--border-subtle)]'
          )}
        />
        {errors.challenge ? (
          <p id="error-challenge" role="alert" className="mt-1.5 text-xs text-red-500">
            {errors.challenge}
          </p>
        ) : (
          <p id="hint-challenge" className="mt-1.5 text-xs text-[var(--text-muted)]">
            No incluyas contraseñas ni información confidencial sensible en este primer mensaje.
          </p>
        )}
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[var(--text-secondary)] cursor-pointer">
          <input
            id="contact-consent"
            type="checkbox"
            checked={values.consent}
            onChange={(e) => updateField('consent', e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'error-consent' : undefined}
            className="mt-0.5 h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--accent-tech)]"
          />
          <span>
            Confirmo que estos datos se utilizarán únicamente para responder a esta consulta y dar seguimiento desde el CRM de SinergIA Tech. He revisado la{' '}
            <Link href="/privacidad" className="underline hover:text-[var(--text-primary)]">
              política de privacidad
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="error-consent" role="alert" className="mt-1.5 text-xs text-red-500">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
        <p className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <ShieldCheck className="h-4 w-4 text-[var(--accent-energy)]" aria-hidden="true" />
          <span>Registro cifrado en tránsito · Sin datos en localStorage</span>
        </p>

        <Button type="submit" size="lg" disabled>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Registrando consulta...</span>
            </>
          ) : (
            <>
              <span>Enviar consulta</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
