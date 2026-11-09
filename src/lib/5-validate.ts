import { CATEGORIES, Category, ProductContent, ProductInput } from './types';

const isHttp = (u: string) => /^https?:\/\/[^\s]+$/i.test(u);

export function parseInput(b: unknown): { ok: true; value: ProductInput } | { ok: false; error: string } {
  const x = (b ?? {}) as Record<string, unknown>;
  const nameKo = String(x.nameKo ?? '').trim().slice(0, 120);
  const nameEn = String(x.nameEn ?? '').trim().slice(0, 120);
  const category = x.category as Category;
  const priceUsd = Number(x.priceUsd);
  const purchaseUrl = String(x.purchaseUrl ?? '').trim();
  const videoUrl = String(x.videoUrl ?? '').trim();
  const caption = String(x.caption ?? '').trim().slice(0, 300);
  const koreanIngredientsRaw = String(x.koreanIngredientsRaw ?? '').trim().slice(0, 4000);
  if (!nameEn) return { ok: false, error: 'English product name is required.' };
  if (!CATEGORIES.includes(category)) return { ok: false, error: 'Invalid category.' };
  if (!Number.isFinite(priceUsd) || priceUsd < 0 || priceUsd > 10000) return { ok: false, error: 'Price must be between 0 and 10000.' };
  if (purchaseUrl && !isHttp(purchaseUrl)) return { ok: false, error: 'Purchase link must start with http(s)://' };
  if (videoUrl && !isHttp(videoUrl)) return { ok: false, error: 'Video link must start with http(s)://' };
  const content = (x.content ?? null) as ProductContent | null;
  if (content && (!Array.isArray(content.ingredients) || !content.badges || !content.nutrition || !content.recipe)) {
    return { ok: false, error: 'Malformed draft content.' };
  }
  return { ok: true, value: { nameKo, nameEn, category, priceUsd: Math.round(priceUsd * 100) / 100, purchaseUrl, videoUrl, caption, koreanIngredientsRaw, content } };
}

/** Convert a YouTube / Shorts link into an embeddable URL, or null. */
export function youtubeEmbed(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}?autoplay=1&mute=1&loop=1&playlist=${m[1]}&controls=0&playsinline=1&modestbranding=1` : null;
}
