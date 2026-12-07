import { NextResponse } from 'next/server';

// Keep private operation routes closed, while allowing public contact, AI and
// payment flows to reach their own validation/rate-limit handlers.
export function proxy() {
  return new NextResponse('Servicio temporalmente no disponible.', { status: 503 });
}

export const config = {
  matcher: ['/admin/:path*', '/login', '/api/admin/:path*', '/api/webhooks/:path*'],
};
