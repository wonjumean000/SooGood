'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Bookmark,
  ChefHat,
  ExternalLink,
  Flame,
  Heart,
  Lightbulb,
  Loader2,
  Sparkles,
  Volume2,
  VolumeX,
  Layers,
} from 'lucide-react';
import { Corner, CORNERS, Product, SituationalTag, SITUATIONAL_TAGS } from '@/lib/types';
import { useApp } from './AppProvider';
import ProductMedia from './ProductMedia';
import DetailSheet from './DetailSheet';
import CollectionsModal, { getSavedCollections } from './CollectionsModal';
import CollectionsDrawer from './CollectionsDrawer';

type PublicProduct = Omit<Product, 'koreanIngredientsRaw' | 'reviewNote' | 'warnings'>;

export default function Feed() {
  const { role } = useApp();
  const [items, setItems] = useState<PublicProduct[] | null>(null);
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [sheet, setSheet] = useState<PublicProduct | null>(null);
  const [saveModalProduct, setSaveModalProduct] = useState<PublicProduct | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(0);

  // K-Scene Master Brand & Corner Filter
  const [selectedCorner, setSelectedCorner] = useState<Corner>('food');
  // Situational Curation Filter
  const [selectedTag, setSelectedTag] = useState<SituationalTag>('all');

  const scroller = useRef<HTMLDivElement>(null);

  const updateSavedCount = useCallback(() => {
    const cols = getSavedCollections();
    const uniqueIds = new Set<string>();
    cols.forEach((c) => c.itemIds.forEach((id) => uniqueIds.add(id)));
    setSavedCount(uniqueIds.size);
  }, []);

  const load = useCallback(() => {
    fetch('/api/products', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        setItems(d.products);
        updateSavedCount();
      });
  }, [updateSavedCount]);

  useEffect(() => {
    load();
    const t = setInterval(load, 8000);
    return () => clearInterval(t);
  }, [load]);

  useEffect(() => {
    load();
  }, [role, load]);

  // Filter items based on selected corner & situational tag
  const filteredItems = (items || []).filter((p) => {
    // Corner match (if corner not specified on legacy items, default to food)
    const itemCorner = p.corner || 'food';
    const cornerMatch = selectedCorner === 'food' ? (itemCorner === 'food' || !p.corner) : itemCorner === selectedCorner;

    // Situational tag match
    if (selectedTag === 'all') return cornerMatch;
    const itemTags = p.situationalTags || [];
    return cornerMatch && itemTags.includes(selectedTag);
  });

  const onScroll = () => {
    const el = scroller.current;
    if (el) setActive(Math.round(el.scrollTop / el.clientHeight));
  };

  const currentProduct = filteredItems[active] || filteredItems[0];

  if (!items) {
    return (
      <div className="flex h-[100dvh] items-center justify-center bg-stone-950">
        <Loader2 className="h-8 w-8 animate-spin text-soo-400" />
      </div>
    );
  }

  return (
    <main className="mx-auto flex h-[100dvh] w-full items-center justify-center bg-black sm:bg-stone-950">
      <div className="relative h-full w-full overflow-hidden bg-black sm:aspect-[9/16] sm:h-[min(100dvh,920px)] sm:w-auto sm:rounded-[2.5rem] sm:ring-8 sm:ring-stone-800 shadow-2xl">
        
        {/* TOP BRAND BAR: K-SCENE MASTER BRAND & SAVED DRAWER BUTTON */}
        <header className="absolute inset-x-0 top-0 z-30 pt-3 px-4 pb-4 scrim-top">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/" className="flex items-center gap-1.5 text-sm font-black tracking-tight text-white drop-shadow">
                <span className="bg-soo-500 text-white text-[10px] font-black px-2 py-0.5 rounded-lg shadow-sm">
                  K-SCENE
                </span>
                <span className="text-base font-extrabold tracking-tight">Soo<span className="text-soo-400">Good</span></span>
              </Link>
              <p className="text-[10px] font-bold tracking-wider text-white/70 uppercase mt-0.5">
                Content-to-Action · Try at Home
              </p>
            </div>

            <button
              onClick={() => {
                updateSavedCount();
                setDrawerOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3.5 py-1.5 text-xs font-bold text-white transition active:scale-95 hover:bg-black/80"
              aria-label="Open my saved collections"
            >
              <Bookmark className="h-3.5 w-3.5 fill-soo-400 text-soo-400" />
              <span>Saved</span>
              <span className="rounded-full bg-soo-500 px-1.5 py-0.2 text-[10px] font-black text-white">
                {savedCount}
              </span>
            </button>
          </div>

          {/* K-SCENE CORNER SELECTOR TABS */}
          <div className="mt-2.5 flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {CORNERS.map((c) => {
              const isSelected = selectedCorner === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedCorner(c.id);
                    setActive(0);
                    if (scroller.current) scroller.current.scrollTop = 0;
                  }}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-150 active:scale-95 ${
                    isSelected
                      ? 'bg-white text-stone-950 shadow-md font-extrabold'
                      : 'glass-pill text-white/80 hover:text-white'
                  }`}
                >
                  <span>{c.icon}</span>
                  <span>{c.label}</span>
                </button>
              );
            })}
          </div>

          {/* SITUATIONAL CURATIONS CHIPS */}
          <div className="mt-2 flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {SITUATIONAL_TAGS.map((t) => {
              const isSelected = selectedTag === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setSelectedTag(t.id);
                    setActive(0);
                    if (scroller.current) scroller.current.scrollTop = 0;
                  }}
                  className={`flex-shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all duration-150 active:scale-95 ${
                    isSelected
                      ? 'glass-pill-active'
                      : 'glass-pill text-white/70 hover:text-white'
                  }`}
                >
                  <span>{t.emoji}</span>
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* FEED SCROLLER */}
        <div ref={scroller} onScroll={onScroll} className="feed-scroll no-scrollbar h-full overflow-y-auto" data-testid="feed">
          {filteredItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center text-white/70 space-y-3">
              <span className="text-4xl">🔍</span>
              <p className="text-sm font-bold text-white">No items found for this curation</p>
              <p className="text-xs text-white/50 max-w-xs">
                Switch back to &quot;All Curations&quot; or explore another K-Scene corner above!
              </p>
              <button
                onClick={() => {
                  setSelectedTag('all');
                  setSelectedCorner('food');
                }}
                className="mt-2 rounded-xl bg-soo-500 px-4 py-2 text-xs font-bold text-white hover:bg-soo-600"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            filteredItems.map((p, idx) => (
              <section key={p.id} className="feed-item relative h-full w-full" data-testid="feed-card" aria-label={p.nameEn}>
                <ProductMedia p={p} muted={muted} active={Math.abs(idx - active) === 0} />

                {/* Right Floating Interaction Bar */}
                <div className="absolute bottom-[108px] right-3 z-20 flex flex-col items-center gap-3.5">
                  {/* Like */}
                  <button
                    onClick={() => setLiked((l) => ({ ...l, [p.id]: !l[p.id] }))}
                    className="flex flex-col items-center text-[11px] font-bold text-white"
                    aria-label="Like"
                    aria-pressed={!!liked[p.id]}
                  >
                    <span className="rounded-full bg-black/50 p-2.5 backdrop-blur border border-white/10">
                      <Heart className={`h-5 w-5 transition ${liked[p.id] ? 'scale-110 fill-soo-500 text-soo-500' : ''}`} />
                    </span>
                    <span className="text-[10px] mt-0.5">{(p.likes + (liked[p.id] ? 1 : 0)).toLocaleString()}</span>
                  </button>

                  {/* Try It Recipe */}
                  <button
                    onClick={() => setSheet(p)}
                    className="flex flex-col items-center text-[11px] font-bold text-white"
                    aria-label="Try recipe at home"
                  >
                    <span className="rounded-full bg-black/50 p-2.5 backdrop-blur border border-white/10 text-soo-400">
                      <ChefHat className="h-5 w-5" />
                    </span>
                    <span className="text-[10px] mt-0.5">Try It</span>
                  </button>

                  {/* Save to Collection */}
                  <button
                    onClick={() => setSaveModalProduct(p)}
                    className="flex flex-col items-center text-[11px] font-bold text-white"
                    aria-label="Save for later"
                  >
                    <span className="rounded-full bg-soo-500/80 p-2.5 backdrop-blur border border-soo-400 text-white shadow-lg shadow-soo-500/20">
                      <Bookmark className="h-5 w-5 fill-white" />
                    </span>
                    <span className="text-[10px] mt-0.5 font-extrabold text-soo-300">Save</span>
                  </button>

                  {/* Sound Toggle */}
                  <button
                    onClick={() => setMuted((m) => !m)}
                    className="flex flex-col items-center text-[11px] font-bold text-white"
                    aria-label={muted ? 'Unmute' : 'Mute'}
                  >
                    <span className="rounded-full bg-black/50 p-2.5 backdrop-blur border border-white/10">
                      {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    </span>
                    <span className="text-[10px] mt-0.5">{muted ? 'Muted' : 'Sound'}</span>
                  </button>
                </div>

                {/* Bottom Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 z-10 space-y-2.5 p-4 pb-6 pr-20 scrim-bottom pt-16">
                  <div className="flex items-center gap-2">
                    <span className="glass-pill rounded-lg px-2.5 py-0.5 text-[10px] font-bold text-white">
                      {p.category}
                    </span>
                    <span className="text-xs font-semibold text-white/80">{p.vendorName}</span>
                    {p.badges?.spiceLevel !== undefined && p.badges.spiceLevel > 0 && (
                      <span className="inline-flex items-center gap-0.5 rounded-lg bg-soo-600/90 px-2 py-0.5 text-[10px] font-bold text-white">
                        <Flame className="h-3 w-3 fill-white" />
                        Heat {p.badges.spiceLevel}/5
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black leading-tight text-white drop-shadow">{p.nameEn}</h2>
                  <p className="line-clamp-2 text-xs text-white/90 leading-relaxed font-medium">{p.caption}</p>

                  {/* Substitute / Beginner Highlight Callout */}
                  {p.substitutes && p.substitutes.length > 0 && (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300 drop-shadow-sm">
                      <Lightbulb className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span className="truncate">US Dupe: {p.substitutes[0].substitute}</span>
                    </div>
                  )}

                  {/* Dual Action Buttons */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => setSheet(p)}
                      className="flex-1 btn btn-primary py-2.5 text-xs font-black shadow-lg shadow-soo-500/25"
                    >
                      <ChefHat className="h-4 w-4" /> Try It at Home
                    </button>
                    <button
                      onClick={() => setSaveModalProduct(p)}
                      className="glass-pill btn py-2.5 px-4 text-xs font-bold hover:bg-white/20"
                    >
                      <Bookmark className="h-3.5 w-3.5" /> Save
                    </button>
                  </div>

                  {p.purchaseUrl && (
                    <div className="pt-0.5">
                      <a
                        href={p.purchaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] text-white/60 hover:text-white transition"
                      >
                        <ExternalLink className="h-2.5 w-2.5" /> Optional: View original Korean seller store
                      </a>
                    </div>
                  )}
                </div>
              </section>
            ))
          )}
        </div>

        {/* DETAIL SHEET (RECIPE, INGREDIENTS, SUBSTITUTES) */}
        {sheet && (
          <DetailSheet
            p={sheet}
            onClose={() => setSheet(null)}
            onOpenSaveModal={(prod) => {
              setSheet(null);
              setSaveModalProduct(prod as PublicProduct);
            }}
          />
        )}

        {/* SAVE TO COLLECTION MODAL */}
        {saveModalProduct && (
          <CollectionsModal
            product={saveModalProduct as Product}
            onClose={() => {
              setSaveModalProduct(null);
              updateSavedCount();
            }}
            onOpenDrawer={() => {
              setDrawerOpen(true);
            }}
          />
        )}

        {/* SAVED COLLECTIONS BROWSER DRAWER */}
        {drawerOpen && (
          <CollectionsDrawer
            products={(items || []) as Product[]}
            onClose={() => setDrawerOpen(false)}
            onSelectProduct={(prod) => {
              setSheet(prod);
              setDrawerOpen(false);
            }}
          />
        )}
      </div>
    </main>
  );
}
