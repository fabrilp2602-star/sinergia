import { NextResponse } from 'next/server';

// Let private pages and API handlers perform their own authentication. The
// previous placeholder returned 503 for every matched route, making /admin,
// /login and all admin/webhook endpoints unreachable in production.
export function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/login', '/api/admin/:path*', '/api/webhooks/:path*'],
};
