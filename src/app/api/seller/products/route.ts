import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import { db } from '@/lib/store';
import { generateDraft } from '@/lib/ai';
import { parseInput } from '@/lib/validate';
import { Product } from '@/lib/types';

export const dynamic = 'force-dynamic';

/** Seller sees ONLY records bound to their own vendorId. */
export function GET(req: NextRequest) {
  const g = requireRole(req, 'seller');
  if (g.error) return g.error;
  return NextResponse.json({ products: db().products.filter((p) => p.vendorId === g.session.vendorId) });
}

const GRADS = ['from-fuchsia-600 via-rose-500 to-orange-400', 'from-indigo-600 via-purple-500 to-pink-500', 'from-emerald-600 via-teal-500 to-sky-500', 'from-orange-600 via-red-500 to-pink-500'];
const EMOJI: Record<string, string> = { 'Kimchi & Ferments': '🥬', 'Sauces & Pastes': '🌶️', Oils: '🫙', 'Produce & Snacks': '🍠', Other: '🍱' };

/** Create a product. body.submit === true -> "In Review", otherwise "Draft". */
export async function POST(req: NextRequest) {
  const g = requireRole(req, 'seller');
  if (g.error) return g.error;
  const body = await req.json().catch(() => ({}));
  const parsed = parseInput(body);
  if (!parsed.ok) return NextResponse.json({ error: 'invalid', message: parsed.error }, { status: 400 });
  const v = parsed.value;
  const submit = (body as { submit?: boolean }).submit === true;
  const content = v.content ?? generateDraft({ nameKo: v.nameKo, nameEn: v.nameEn, category: v.category, koreanIngredientsRaw: v.koreanIngredientsRaw });
  if (submit && !content.ingredients.length) return NextResponse.json({ error: 'invalid', message: 'Generate or enter the English ingredient panel before submitting for review.' }, { status: 400 });
  const ts = new Date().toISOString();
  const id = `p-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  const product: Product = {
    id,
    vendorId: g.session.vendorId!,
    vendorName: g.session.vendorName!,
    nameKo: v.nameKo,
    nameEn: v.nameEn,
    category: v.category,
    priceUsd: v.priceUsd,
    purchaseUrl: v.purchaseUrl,
    videoUrl: v.videoUrl,
    caption: v.caption || `Discover ${v.nameEn} - now on SooGood.`,
    hashtags: ['kfood', 'soogood'],
    emoji: EMOJI[v.category] ?? '🍱',
    gradient: GRADS[db().products.length % GRADS.length],
    koreanIngredientsRaw: v.koreanIngredientsRaw,
    status: submit ? 'In Review' : 'Draft',
    likes: 0,
    createdAt: ts,
    updatedAt: ts,
    corner: content.corner || 'food',
    situationalTags: content.situationalTags || ['all'],
    substitutes: content.substitutes || [],
    spicyGuide: content.spicyGuide || {
      level: content.badges.spiceLevel,
      label: content.badges.spiceLevel === 0 ? 'Zero Heat' : `Level ${content.badges.spiceLevel} Heat`,
      firstTimerTip: 'Add dairy or cheese to soften chili heat.',
    },
    tryGuide: content.tryGuide || {
      difficulty: 'Easy',
      prepTime: '5 min',
      cookTime: '10 min',
      servings: '1-2 servings',
      toolsNeeded: ['Skillet', 'Spatula'],
    },
    ...content,
  };
  db().products.unshift(product);
  return NextResponse.json({ product }, { status: 201 });
}
