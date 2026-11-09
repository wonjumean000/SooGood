import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import { db } from '@/lib/store';
import { parseInput } from '@/lib/validate';

export const dynamic = 'force-dynamic';

/** Auth guard: seller may only touch records bound to own vendorId (404 for others - no existence leak). */
function own(req: NextRequest, id: string) {
  const g = requireRole(req, 'seller');
  if (g.error) return { error: g.error };
  const product = db().products.find((p) => p.id === id && p.vendorId === g.session.vendorId);
  if (!product) return { error: NextResponse.json({ error: 'not_found' }, { status: 404 }) };
  return { product };
}

/** Edit and/or change status. Sellers may only move Draft/Rejected -> In Review, or In Review -> Draft (withdraw). */
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const r = own(req, params.id);
  if (r.error) return r.error;
  const p = r.product!;
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;

  if (body.action === 'submit') {
    if (p.status !== 'Draft' && p.status !== 'Rejected') return NextResponse.json({ error: 'bad_state', message: `Cannot submit from ${p.status}.` }, { status: 409 });
    if (!p.ingredients.length) return NextResponse.json({ error: 'invalid', message: 'English ingredient panel is empty.' }, { status: 400 });
    p.status = 'In Review';
    p.reviewNote = undefined;
  } else if (body.action === 'withdraw') {
    if (p.status !== 'In Review') return NextResponse.json({ error: 'bad_state', message: `Cannot withdraw from ${p.status}.` }, { status: 409 });
    p.status = 'Draft';
  } else {
    if (p.status === 'Published' || p.status === 'In Review') return NextResponse.json({ error: 'locked', message: 'Withdraw to Draft before editing.' }, { status: 409 });
    const parsed = parseInput({ ...p, ...body, content: body.content ?? p });
    if (!parsed.ok) return NextResponse.json({ error: 'invalid', message: parsed.error }, { status: 400 });
    const v = parsed.value;
    Object.assign(p, { nameKo: v.nameKo, nameEn: v.nameEn, category: v.category, priceUsd: v.priceUsd, purchaseUrl: v.purchaseUrl, videoUrl: v.videoUrl, caption: v.caption, koreanIngredientsRaw: v.koreanIngredientsRaw });
    if (v.content) Object.assign(p, { ingredients: v.content.ingredients, allergens: v.content.allergens, badges: v.content.badges, nutrition: v.content.nutrition, recipe: v.content.recipe, alternatives: v.content.alternatives, warnings: v.content.warnings });
  }
  p.updatedAt = new Date().toISOString();
  return NextResponse.json({ product: p });
}

export function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const r = own(req, params.id);
  if (r.error) return r.error;
  if (r.product!.status === 'Published') return NextResponse.json({ error: 'locked', message: 'Published products can only be removed by Admin.' }, { status: 409 });
  const d = db();
  d.products = d.products.filter((p) => p.id !== params.id);
  return NextResponse.json({ ok: true });
}
