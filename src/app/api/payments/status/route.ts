import { NextResponse } from 'next/server';
import { getPaymentGatewaysStatus } from '@/server/payments/providers';

export async function GET() {
  return NextResponse.json({
    ok: true,
    gateways: getPaymentGatewaysStatus(),
  });
}
