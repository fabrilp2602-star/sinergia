import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: 'sinergia-tech',
    timestamp: new Date().toISOString(),
  });
}
