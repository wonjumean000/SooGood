import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/store';

export const dynamic = 'force-dynamic';

/** MOCK order. No PG, no payment data, no settlement - docs/04 §1 (out of scope). */
export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { productId?: string; qty?: number };
  const product = db().products.find((p) => p.id === body.productId && p.status === 'Published');
  if (!product) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  const qty = Math.min(Math.max(Math.floor(body.qty ?? 1), 1), 10);
  const order = { id: `DEMO-${Date.now().toString(36).toUpperCase()}`, productId: product.id, qty, at: new Date().toISOString() };
  db().orders.push(order);
  return NextResponse.json({ ok: true, demo: true, message: 'Demo Order Successful! (모의 주문 완료)', order });
}
