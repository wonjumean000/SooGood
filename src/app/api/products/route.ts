import { NextResponse } from 'next/server';
import { db } from '@/lib/store';

export const dynamic = 'force-dynamic';

/** Public consumer feed: ONLY Published products are ever returned here. */
export function GET() {
  const items = db()
    .products.filter((p) => p.status === 'Published')
    .sort((a, b) => Number(b.verifiedBySoo) - Number(a.verifiedBySoo) || b.likes - a.likes)
    .map(({ koreanIngredientsRaw: _k, reviewNote: _r, warnings: _w, ...pub }) => pub);
  return NextResponse.json({ products: items });
}
