'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, CheckCircle2, Copy, Landmark, Loader2, ReceiptText, ShieldCheck } from 'lucide-react';
import { paymentsContent } from '@/content/payments';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface TransferReceiptResponse {
  ok: boolean;
  reference: string;
  status: string;
  message: string;
}

export function BankTransferPanel() {
  const { bankTransfer, presetPlans } = paymentsContent;

  const [copied, setCopied] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string>(presetPlans[0].id);
  const [concept, setConcept] = useState<string>(presetPlans[0].label);
  const [amountUsd, setAmountUsd] = useState<string>(String(presetPlans[0].amountUsd));
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [bankReceiptNumber, setBankReceiptNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<TransferReceiptResponse | null>(null);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(bankTransfer.accountNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const selectPlan = (planId: string) => {
    const plan = presetPlans.find((item) => item.id === planId);
    if (!plan) return;
    setSelectedPlanId(plan.id);
    setConcept(plan.label);
    setAmountUsd(String(plan.amountUsd));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/payments/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerContact,
          concept,
          amountUsd: Number(amountUsd),
          bankReceiptNumber,
          notes,
        }),
      });
      const data = (await res.json()) as Partial<TransferReceiptResponse> & { error?: string };
      if (!res.ok || !data.ok || !data.reference) {
        setError(data.error ?? 'No se pudo registrar el comprobante. Revisa los datos.');
      } else {
        setReceipt({
          ok: true,
          reference: data.reference,
          status: data.status ?? 'pendiente_verificacion',
          message: data.message ?? 'Comprobante registrado para verificación.',
        });
      }
    } catch {
      setError('Error de conexión al registrar tu comprobante. Intenta nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 block w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-tech)] focus:outline-none';

  return (
    <section id="transferencia-pichincha" className="scroll-mt-24">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-energy)] text-sm font-semibold text-slate-950">1</span>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-energy)]">Opción recomendada en Ecuador</p>
          <h2 className="mt-0.5 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text-primary)]">Transferencia bancaria</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Datos oficiales de la cuenta */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/[0.09] via-[var(--bg-surface)] to-[var(--bg-surface)] p-6 shadow-[0_18px_60px_rgba(16,185,129,0.08)] sm:p-7">
            <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--accent-energy)]">
                <Landmark className="h-4 w-4" aria-hidden="true" />
                <span>Transferencia bancaria · Ecuador</span>
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {bankTransfer.commissionLabel}
              </span>
            </div>

            <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text-primary)]">
              {bankTransfer.bankName}
            </h3>

            <div className="mt-5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Número de cuenta oficial (USD)
              </p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <span className="font-mono text-2xl font-semibold tracking-wider text-[var(--text-primary)] sm:text-3xl">
                  {bankTransfer.accountNumber}
                </span>
                <button
                  type="button"
                  onClick={handleCopyAccount}
                  className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-tech)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent-energy)]" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2.5 text-xs text-[var(--text-secondary)]">
                Banco: <strong className="text-[var(--text-primary)]">{bankTransfer.bankName}</strong> · País: {bankTransfer.country} · Moneda: {bankTransfer.currency}
              </p>
            </div>

            <ol className="mt-6 space-y-3 text-sm text-[var(--text-secondary)]">
              {bankTransfer.instructions.map((step, index) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--accent-tech)]/40 font-mono text-[10px] font-semibold text-[var(--accent-tech)]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <p className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              <ShieldCheck className="mr-1.5 inline h-3.5 w-3.5 text-[var(--accent-energy)]" aria-hidden="true" />
              {bankTransfer.holderNote}
            </p>
          </div>
        </div>

        {/* Registro de comprobante en ERP */}
        <div className="lg:col-span-7">
          {receipt ? (
            <div
              role="status"
              aria-live="polite"
              className="relative overflow-hidden rounded-2xl border border-[var(--accent-energy)]/45 bg-gradient-to-br from-emerald-500/10 via-[var(--bg-surface)] to-[var(--bg-surface)] p-6 shadow-[0_18px_60px_rgba(16,185,129,0.08)] sm:p-8"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[var(--accent-energy)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-energy)]">
                    Registrado en ERP · Estado: Pendiente de verificación
                  </p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--text-primary)]">
                    Referencia {receipt.reference}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {receipt.message}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setReceipt(null);
                    setBankReceiptNumber('');
                    setNotes('');
                  }}
                >
                  Registrar otro comprobante
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[0_18px_60px_rgba(15,23,42,0.12)] sm:p-8"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-tech-soft)] text-[var(--accent-tech)]">
                  <ReceiptText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--text-primary)]">
                    Envía tu comprobante
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Lo vincularemos a tu orden para revisión financiera.
                  </p>
                </div>
              </div>

              {/* Planes rapidos */}
              <div className="mt-5">
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  Referencia rápida de alcance (o ingresa monto personalizado):
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {presetPlans.map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => selectPlan(plan.id)}
                      className={cn(
                        'tactile-press rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer',
                        selectedPlanId === plan.id
                          ? 'border-[var(--accent-tech)] bg-[var(--accent-tech-soft)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                      )}
                    >
                      <span className="block font-mono text-xs font-semibold text-[var(--accent-tech)]">
                        USD {plan.amountUsd}
                      </span>
                      <span className="mt-0.5 block text-xs font-medium text-[var(--text-primary)]">
                        {plan.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="tr-name" className="block text-sm font-medium text-[var(--text-primary)]">
                    Nombre completo *
                  </label>
                  <input
                    id="tr-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nombre o razón social"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="tr-email" className="block text-sm font-medium text-[var(--text-primary)]">
                    Correo electrónico *
                  </label>
                  <input
                    id="tr-email"
                    type="email"
                    required
                    value={customerContact}
                    onChange={(e) => setCustomerContact(e.target.value)}
                    placeholder="nombre@empresa.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label htmlFor="tr-concept" className="block text-sm font-medium text-[var(--text-primary)]">
                    Concepto / servicio *
                  </label>
                  <input
                    id="tr-concept"
                    type="text"
                    required
                    value={concept}
                    onChange={(e) => setConcept(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="tr-amount" className="block text-sm font-medium text-[var(--text-primary)]">
                    Monto (USD) *
                  </label>
                  <input
                    id="tr-amount"
                    type="number"
                    min="1"
                    max="100000"
                    step="0.01"
                    required
                    value={amountUsd}
                    onChange={(e) => setAmountUsd(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="tr-receipt" className="block text-sm font-medium text-[var(--text-primary)]">
                    Nº de comprobante bancario *
                  </label>
                  <input
                    id="tr-receipt"
                    type="text"
                    required
                    value={bankReceiptNumber}
                    onChange={(e) => setBankReceiptNumber(e.target.value)}
                    placeholder="Ej. 004829103"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="tr-notes" className="block text-sm font-medium text-[var(--text-primary)]">
                    Notas o datos de facturación (opcional)
                  </label>
                  <input
                    id="tr-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="RUC / cédula o nota breve"
                    className={inputClass}
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-300">
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-4 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:items-center">
                <p className="text-xs text-[var(--text-muted)]">
                  Estado inicial garantizado: <strong className="text-[var(--text-secondary)]">Pendiente de verificación</strong>
                </p>
                <Button type="submit" disabled={submitting} className="sm:min-w-[190px]">
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  <span>{submitting ? 'Registrando en ERP...' : 'Registrar comprobante'}</span>
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
