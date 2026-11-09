import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import { db } from '@/lib/store';

export const dynamic = 'force-dynamic';

/** body: { action: 'approve' | 'reject' | 'unpublish' | 'toggleVerified', note?: string } */
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const g = requireRole(req, 'admin');
  if (g.error) return g.error;
  const p = db().products.find((x) => x.id === params.id);
  if (!p || p.status === 'Draft') return NextResponse.json({ error: 'not_found' }, { status: 404 });
  const body = (await req.json().catch(() => ({}))) as { action?: string; note?: string };

  switch (body.action) {
    case 'approve':
      if (p.status !== 'In Review' && p.status !== 'Rejected') return NextResponse.json({ error: 'bad_state', message: `Cannot approve from ${p.status}.` }, { status: 409 });
      p.status = 'Published';
      p.reviewNote = undefined;
      break;
    case 'reject':
      if (p.status !== 'In Review') return NextResponse.json({ error: 'bad_state', message: `Cannot reject from ${p.status}.` }, { status: 409 });
      p.status = 'Rejected';
      p.verifiedBySoo = false;
      p.reviewNote = String(body.note ?? '').slice(0, 300) || 'Rejected by reviewer.';
      break;
    case 'unpublish':
      if (p.status !== 'Published') return NextResponse.json({ error: 'bad_state' }, { status: 409 });
      p.status = 'In Review';
      p.verifiedBySoo = false;
      break;
    case 'toggleVerified':
      if (p.status !== 'Published') return NextResponse.json({ error: 'bad_state', message: 'Only Published products can carry [Verified by Soo].' }, { status: 409 });
      p.verifiedBySoo = !p.verifiedBySoo;
      break;
    default:
      return NextResponse.json({ error: 'invalid_action' }, { status: 400 });
  }
  p.updatedAt = new Date().toISOString();
  return NextResponse.json({ product: p });
}
