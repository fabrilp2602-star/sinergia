import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { appendAuditLog, mutateDatabase } from '@/server/db/store';
import { verifyStripeWebhookEvent } from '@/server/payments/providers';

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get('stripe-signature');

  const verified = verifyStripeWebhookEvent(rawBody, signature);
  if (!verified.ok) {
    return NextResponse.json({ error: verified.error }, { status: 400 });
  }

  const event = verified.event;
  const now = new Date().toISOString();

  await mutateDatabase((db) => {
    // Idempotencia estricta por ID de evento del proveedor
    if (db.processedWebhookEvents.includes(event.id)) {
      return;
    }
    db.processedWebhookEvents.unshift(event.id);
    db.processedWebhookEvents = db.processedWebhookEvents.slice(0, 1000);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderId = session.metadata?.orderId;
      const payment = db.payments.find(
        (p) => p.orderId === orderId || p.providerOperationId === session.id
      );

      if (payment) {
        const paidUsd = (session.amount_total ?? 0) / 100;
        const amountMatches = Math.abs(paidUsd - payment.amountUsd) < 0.02;
        if (amountMatches && session.currency?.toLowerCase() === 'usd') {
          payment.status = 'pagado';
          payment.updatedAt = now;
          const order = db.orders.find((o) => o.id === payment.orderId);
          if (order) {
            order.status = 'pagada';
            order.updatedAt = now;
          }
          appendAuditLog(db, {
            actor: 'stripe_webhook',
            role: 'system',
            action: 'erp.payment.verified_stripe',
            entity: 'payment',
            entityId: payment.id,
            outcome: 'success',
            detail: `Evento ${event.id} · USD ${paidUsd.toFixed(2)}`,
          });
        }
      }
    }
  });

  return NextResponse.json({ received: true });
}
