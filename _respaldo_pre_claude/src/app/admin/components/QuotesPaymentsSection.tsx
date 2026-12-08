'use client';

import { useState, type FormEvent } from 'react';
import { Check, FileText, Landmark, Plus, X } from 'lucide-react';
import { useAdminData } from './AdminDataContext';
import { Button } from '@/components/ui/Button';
import type { QuoteStatus } from '@/types/platform';
import { cn } from '@/lib/utils';

const QUOTE_STATUSES: QuoteStatus[] = [
  'borrador',
  'enviada',
  'vista',
  'aceptada',
  'rechazada',
  'vencida',
];

export function QuotesPaymentsSection() {
  const { data, mutate } = useAdminData();
  const [clientName, setClientName] = useState('');
  const [contact, setContact] = useState('');
  const [itemDesc, setItemDesc] = useState('Presencia digital inicial responsive');
  const [itemPrice, setItemPrice] = useState('50');
  const [taxPercent, setTaxPercent] = useState('15');
  const [notes, setNotes] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!data) return null;

  const handleCreateQuote = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);
    const res = await mutate('POST', {
      resource: 'quote',
      clientOrLeadName: clientName,
      contact,
      taxRatePercent: Number(taxPercent),
      notes,
      items: [{ description: itemDesc, quantity: 1, unitPriceUsd: Number(itemPrice) }],
    });
    if (!res.ok) {
      setFeedback(res.error ?? 'Error al crear cotización.');
      return;
    }
    setClientName('');
    setContact('');
    setNotes('');
  };

  const handleVerifyPayment = async (paymentId: string, decision: 'approve' | 'reject') => {
    setFeedback(null);
    const res = await mutate('PATCH', {
      resource: 'payment_verify',
      id: paymentId,
      decision,
    });
    if (!res.ok) {
      setFeedback(res.error ?? 'No se pudo actualizar el pago.');
    }
  };

  return (
    <div className="space-y-6">
      {feedback && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-600 dark:text-red-300">
          {feedback}
        </div>
      )}

      {/* Pagos y verificacion Banco del Pichincha */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Landmark className="h-4 w-4 text-[var(--accent-energy)]" />
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
              Pagos ERP y Verificación Banco del Pichincha (2204511945)
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {data.payments.length} registros
          </span>
        </div>

        {data.payments.length === 0 ? (
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            Aún no hay pagos registrados. Los comprobantes enviados en <code>/pagos</code> aparecerán aquí en estado <code>pendiente_verificacion</code>.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {data.payments.map((pay) => (
              <div
                key={pay.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-[var(--text-primary)]">
                      {pay.reference}
                    </span>
                    <span className="rounded border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[11px]">
                      {pay.provider}
                    </span>
                    <span
                      className={cn(
                        'rounded border px-2 py-0.5 font-mono text-[11px]',
                        pay.status === 'pagado'
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                          : pay.status === 'pendiente_verificacion'
                          ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                          : 'border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-300'
                      )}
                    >
                      {pay.status}
                    </span>
                  </div>
                  <p className="text-[var(--text-primary)]">
                    {pay.customerName} ({pay.customerContact}) · {pay.concept}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Monto: USD {pay.amountUsd.toFixed(2)}
                    {pay.bankReceiptNumber ? ` · Comprobante #${pay.bankReceiptNumber}` : ''}
                    {pay.verifiedBy ? ` · Verificado por ${pay.verifiedBy}` : ''}
                  </p>
                </div>

                {pay.status === 'pendiente_verificacion' && (
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => void handleVerifyPayment(pay.id, 'approve')}
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Aprobar ingreso</span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() => void handleVerifyPayment(pay.id, 'reject')}
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Rechazar</span>
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Cotizaciones */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleCreateQuote}
          className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3"
        >
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-[var(--accent-tech)]" />
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
              Generar cotización ERP
            </h2>
          </div>
          <input
            type="text"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Nombre del cliente o empresa *"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Correo o teléfono"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <input
            type="text"
            required
            value={itemDesc}
            onChange={(e) => setItemDesc(e.target.value)}
            placeholder="Concepto principal *"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min="1"
              step="0.01"
              required
              value={itemPrice}
              onChange={(e) => setItemPrice(e.target.value)}
              placeholder="Subtotal USD"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
            />
            <input
              type="number"
              min="0"
              max="30"
              value={taxPercent}
              onChange={(e) => setTaxPercent(e.target.value)}
              placeholder="IVA %"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
            />
          </div>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Condiciones o notas (ej. 50% anticipo)"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
          />
          <Button type="submit" size="sm">
            <Plus className="h-3.5 w-3.5" />
            <span>Crear cotización</span>
          </Button>
        </form>

        <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold">
            Cotizaciones emitidas ({data.quotes.length})
          </h2>
          {data.quotes.length === 0 ? (
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Aún no se han generado cotizaciones.
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {data.quotes.map((quo) => (
                <div
                  key={quo.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">
                      {quo.code} · {quo.clientOrLeadName}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      Subtotal USD {quo.subtotalUsd.toFixed(2)} + IVA ({quo.taxRatePercent}%) ={' '}
                      <strong className="text-[var(--text-primary)]">
                        USD {quo.totalUsd.toFixed(2)}
                      </strong>
                    </p>
                  </div>
                  <select
                    value={quo.status}
                    onChange={(e) =>
                      void mutate('PATCH', {
                        resource: 'quote_status',
                        id: quo.id,
                        status: e.target.value,
                      })
                    }
                    className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs"
                  >
                    {QUOTE_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
