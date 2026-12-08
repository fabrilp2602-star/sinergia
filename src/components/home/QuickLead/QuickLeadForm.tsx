'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { submitLead } from '@/lib/submit-lead';
import { isBotHoneypotTriggered } from '@/lib/validation';
import { cn } from '@/lib/utils';

const NEEDS = [
  { value: 'presencia-inicial', label: 'Landing desde USD 50' },
  { value: 'sitio-corporativo', label: 'Sitio web completo' },
  { value: 'automatizacion', label: 'WhatsApp con IA / automatización' },
  { value: 'software-medida', label: 'Sistema a medida' },
] as const;

type NeedValue = (typeof NEEDS)[number]['value'];

interface QuickLeadFormProps {
  source?: 'inicio' | 'oferta';
  defaultNeed?: NeedValue;
}

const PHONE_PATTERN = /^[+\d][\d\s().-]{6,20}$/;

/** Formulario corto (3 campos) para tráfico pagado: nombre, WhatsApp y necesidad. */
export function QuickLeadForm({ source = 'inicio', defaultNeed = 'presencia-inicial' }: QuickLeadFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [need, setNeed] = useState<NeedValue>(defaultNeed);
  const [detail, setDetail] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [handoff, setHandoff] = useState<string | null>(null);

  const needLabel = NEEDS.find((item) => item.value === need)?.label ?? 'Consulta';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = 'Escribe tu nombre.';
    if (!PHONE_PATTERN.test(phone.trim())) nextErrors.phone = 'Escribe un número de WhatsApp válido.';
    if (!consent) nextErrors.consent = 'Acepta la política de privacidad para continuar.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const values = {
      name: name.trim(),
      organization: '',
      contact: phone.trim(),
      interest: need,
      budgetRange: need === 'presencia-inicial' ? '50-250' : '',
      challenge: `Quiero cotizar: ${needLabel}.${detail.trim() ? ` Detalle: ${detail.trim()}` : ''}`,
      consent,
      website,
    };
    if (isBotHoneypotTriggered(values)) return;

    setStatus('sending');
    setServerError(null);
    try {
      const { ok, data } = await submitLead(values, source);
      if (!ok) {
        setHandoff(data.whatsappHandoff ?? null);
        setServerError(data.error ?? 'No pudimos enviar tu solicitud. Escríbenos por WhatsApp.');
        setStatus('idle');
        return;
      }
      setHandoff(data.whatsappHandoff ?? null);
      setStatus('done');
    } catch {
      setServerError('Error de conexión. Intenta otra vez o escríbenos por WhatsApp.');
      setStatus('idle');
    }
  };

  const field =
    'mt-1.5 block w-full rounded-xl border bg-[var(--bg-canvas)]/70 px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-[border-color,box-shadow] focus:border-[var(--accent-tech)] focus:outline-none focus:ring-4 focus:ring-[var(--accent-tech)]/15';

  return (
    <div className="relative rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-6 shadow-2xl shadow-black/20 backdrop-blur sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'done' ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="flex min-h-[22rem] flex-col justify-center"
          >
            <CheckCircle2 className="h-10 w-10 text-[var(--accent-energy)]" aria-hidden="true" />
            <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text-primary)]">
              ¡Listo, {name.split(' ')[0]}!
            </h3>
            <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
              Recibimos tu solicitud de <strong className="text-[var(--text-primary)]">{needLabel}</strong>. Te escribimos por WhatsApp en menos de 24 horas hábiles.
            </p>
            {handoff && (
              <a
                href={handoff}
                target="_blank"
                rel="noopener noreferrer"
                data-placement="quick-lead-success"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-base font-semibold text-[#0b1a10] transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Hablar ahora por WhatsApp
              </a>
            )}
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            onSubmit={handleSubmit}
            noValidate
            aria-label="Solicitar cotización rápida"
            id={`quick-lead-${source}`}
          >
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-tech)]">
              Cotización gratis · 1 minuto
            </p>

            <fieldset className="mt-5">
              <legend className="text-sm font-medium text-[var(--text-primary)]">¿Qué necesitas?</legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {NEEDS.map((item) => {
                  const active = item.value === need;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setNeed(item.value)}
                      className={cn(
                        'relative min-h-12 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors',
                        active
                          ? 'border-[var(--accent-tech)] text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId={`need-pill-${source}`}
                          className="absolute inset-0 -z-10 rounded-xl bg-[var(--accent-tech-soft)]"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="hidden" aria-hidden="true">
              <label htmlFor={`ql-website-${source}`}>Sitio web</label>
              <input id={`ql-website-${source}`} tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`ql-name-${source}`} className="text-sm font-medium text-[var(--text-primary)]">Nombre</label>
                <input
                  id={`ql-name-${source}`}
                  autoComplete="given-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `ql-name-err-${source}` : undefined}
                  placeholder="Tu nombre"
                  className={cn(field, errors.name ? 'border-red-500' : 'border-[var(--border-subtle)]')}
                />
                {errors.name && <p id={`ql-name-err-${source}`} role="alert" className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor={`ql-phone-${source}`} className="text-sm font-medium text-[var(--text-primary)]">WhatsApp</label>
                <input
                  id={`ql-phone-${source}`}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? `ql-phone-err-${source}` : undefined}
                  placeholder="+593 9X XXX XXXX"
                  className={cn(field, errors.phone ? 'border-red-500' : 'border-[var(--border-subtle)]')}
                />
                {errors.phone && <p id={`ql-phone-err-${source}`} role="alert" className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor={`ql-detail-${source}`} className="text-sm font-medium text-[var(--text-primary)]">
                Tu negocio <span className="font-normal text-[var(--text-muted)]">(opcional)</span>
              </label>
              <input
                id={`ql-detail-${source}`}
                value={detail}
                maxLength={300}
                onChange={(e) => setDetail(e.target.value)}
                placeholder="Ej.: clínica dental en Cuenca, quiero agendar citas"
                className={cn(field, 'border-[var(--border-subtle)]')}
              />
            </div>

            <label className="mt-4 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                aria-invalid={Boolean(errors.consent)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent-tech)]"
              />
              <span>
                Acepto que me contacten por WhatsApp según la{' '}
                <Link href="/privacidad" className="underline hover:text-[var(--text-primary)]">política de privacidad</Link>.
              </span>
            </label>
            {errors.consent && <p role="alert" className="mt-1.5 text-xs text-red-400">{errors.consent}</p>}

            {serverError && (
              <p role="alert" className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {serverError}
                {handoff && <a href={handoff} target="_blank" rel="noopener noreferrer" className="mt-2 block font-semibold underline">Continuar por WhatsApp</a>}
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-tech)] to-[var(--accent-ai)] px-6 py-3.5 text-base font-semibold text-[#04121a] shadow-lg shadow-[var(--accent-tech)]/25 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-70"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Enviando…
                </>
              ) : (
                <>
                  Quiero mi cotización
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
