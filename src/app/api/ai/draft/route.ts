import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import { generateDraft } from '@/lib/ai';
import { CATEGORIES, Category } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const g = requireRole(req, 'seller', 'admin');
  if (g.error) return g.error;
  const b = (await req.json().catch(() => ({}))) as { nameKo?: string; nameEn?: string; category?: Category; koreanIngredientsRaw?: string };
  const category = b.category && CATEGORIES.includes(b.category) ? b.category : 'Other';
  const draft = generateDraft({
    nameKo: String(b.nameKo ?? '').slice(0, 200),
    nameEn: String(b.nameEn ?? '').slice(0, 200),
    category,
    koreanIngredientsRaw: String(b.koreanIngredientsRaw ?? '').slice(0, 4000),
  });
  return NextResponse.json({ draft, generatedBy: 'SooGood rule-based draft engine (LLM stand-in)' });
}
