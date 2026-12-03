import { NextResponse } from 'next/server';

// Public presentation: operational endpoints remain unavailable until backed by
// persistent storage and production authentication.
export function proxy() {
  return new NextResponse('Servicio temporalmente no disponible.', { status: 503 });
}

export const config = {
  matcher: ['/admin/:path*', '/login', '/pagos/:path*', '/api/admin/:path*', '/api/contact', '/api/ai/:path*', '/api/payments/:path*', '/api/webhooks/:path*'],
};
