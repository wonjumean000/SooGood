'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { BookOpen, ExternalLink, Heart, Loader2, Volume2, VolumeX } from 'lucide-react';
import { Product } from '@/lib/types';
import { useApp } from './AppProvider';
import ProductMedia from './ProductMedia';
import DetailSheet from './DetailSheet';

type PublicProduct = Omit<Product, 'koreanIngredientsRaw' | 'reviewNote' | 'warnings'>;

export default function Feed() {
  const { role } = useApp();
  const [items, setItems] = useState<PublicProduct[] | null>(null);
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [sheet, setSheet] = useState<PublicProduct | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  const load = useCallback(() => {
    fetch('/api/products', { cache: 'no-store' }).then((r) => r.json()).then((d) => setItems(d.products));
  }, []);
  useEffect(() => { load(); const t = setInterval(load, 8000); return () => clearInterval(t); }, [load]);
  // refresh immediately when the demo role changes (e.g. Admin just approved something)
  useEffect(() => { load(); }, [role, load]);

  const onScroll = () => {
    const el = scroller.current;
    if (el) setActive(Math.round(el.scrollTop / el.clientHeight));
  };

  if (!items) return <div className="flex h-[100dvh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-soo-400" /></div>;

  return (
    <main className="mx-auto flex h-[100dvh] w-full items-center justify-center bg-black sm:bg-stone-950">
      <div className="relative h-full w-full overflow-hidden bg-black sm:aspect-[9/16] sm:h-[min(100dvh,900px)] sm:w-auto sm:rounded-[2rem] sm:ring-8 sm:ring-stone-800">
        <div ref={scroller} onScroll={onScroll} className="feed-scroll no-scrollbar h-full overflow-y-auto" data-testid="feed">
          {items.length === 0 && <div className="flex h-full items-center justify-center p-8 text-center text-white/70">No published products yet. Switch to Seller &rarr; Admin to publish one.</div>}
          {items.map((p, idx) => (
            <section key={p.id} className="feed-item relative h-full w-full" data-testid="feed-card" aria-label={p.nameEn}>
              <ProductMedia p={p} muted={muted} active={Math.abs(idx - active) === 0} />

              <div className="absolute left-4 top-28 flex flex-col items-start gap-2">
                <span className="rounded-full bg-black/50 px-3 py-1 text-[11px] font-bold backdrop-blur">{idx + 1} / {items.length} - {p.category}</span>
              </div>

              <div className="absolute bottom-[92px] right-3 z-10 flex flex-col items-center gap-4">
                <button onClick={() => setLiked((l) => ({ ...l, [p.id]: !l[p.id] }))} className="flex flex-col items-center text-[11px] font-bold" aria-label="Like" aria-pressed={!!liked[p.id]}>
                  <span className="rounded-full bg-black/40 p-3 backdrop-blur"><Heart className={`h-6 w-6 transition ${liked[p.id] ? 'scale-110 fill-soo-500 text-soo-500' : ''}`} /></span>
                  {(p.likes + (liked[p.id] ? 1 : 0)).toLocaleString()}
                </button>
                <button onClick={() => setSheet(p)} className="flex flex-col items-center text-[11px] font-bold" aria-label="Recipe and ingredients">
                  <span className="rounded-full bg-black/40 p-3 backdrop-blur"><BookOpen className="h-6 w-6" /></span>Recipe
                </button>
                <button onClick={() => setMuted((m) => !m)} className="flex flex-col items-center text-[11px] font-bold" aria-label={muted ? 'Unmute' : 'Mute'}>
                  <span className="rounded-full bg-black/40 p-3 backdrop-blur">{muted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}</span>{muted ? 'Muted' : 'Sound'}
                </button>
              </div>

              <div className="absolute inset-x-0 bottom-0 space-y-2 p-4 pb-5 pr-20">
                <p className="text-xs font-semibold text-white/70">{p.vendorName}</p>
                <h2 className="text-xl font-extrabold leading-tight">{p.nameEn}</h2>
                <p className="line-clamp-2 text-sm text-white/85">{p.caption}</p>
                <p className="text-xs text-amber-200">{p.hashtags.map((h) => `#${h}`).join(' ')}</p>
                <div className="flex items-center gap-2 pt-1">
                  <span className="rounded-xl bg-black/50 px-3 py-2 text-sm font-extrabold backdrop-blur">${p.priceUsd.toFixed(2)}</span>
                  {p.purchaseUrl && (
                    <a href={p.purchaseUrl} target="_blank" rel="noopener noreferrer" className="btn bg-white/95 text-stone-900 hover:bg-white" aria-label="Open seller's store link">
                      <ExternalLink className="h-4 w-4" /> Seller store
                    </a>
                  )}
                </div>
                <button onClick={() => setSheet(p)} className="w-full rounded-xl bg-white/15 py-2 text-xs font-bold backdrop-blur hover:bg-white/25">View Full Recipe &amp; Ingredients</button>
              </div>
            </section>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-14 flex justify-center">
          <span className="pointer-events-auto text-center">
            <Link href="/" className="text-sm font-black tracking-tight drop-shadow">Soo<span className="text-soo-400">Good</span> <span className="text-[10px] font-semibold text-white/60">Portal to Korea</span></Link>
            <span className="block text-[9px] font-bold uppercase tracking-wider text-white/50">Demo sandbox - sample data, no real orders</span>
          </span>
        </div>

        {sheet && <DetailSheet p={sheet} onClose={() => setSheet(null)} />}
      </div>
    </main>
  );
}
