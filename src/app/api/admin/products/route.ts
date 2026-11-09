import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import { db } from '@/lib/store';
import { complianceChecks } from '@/lib/ai';

export const dynamic = 'force-dynamic';

/** Admin: all submissions except unsubmitted seller Drafts. */
export function GET(req: NextRequest) {
  const g = requireRole(req, 'admin');
  if (g.error) return g.error;
  const products = db()
    .products.filter((p) => p.status !== 'Draft')
    .map((p) => ({ ...p, checks: complianceChecks(p) }));
  return NextResponse.json({ products });
}
