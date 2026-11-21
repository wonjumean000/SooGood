'use client';

import { useState, useEffect } from 'react';
import { X, Bookmark, ChefHat, Trash2, Lightbulb } from 'lucide-react';
import { Product, SavedCollection } from '@/lib/types';
import { getSavedCollections, saveCollectionsToStorage, CollectionIcon } from './CollectionsModal';
import { mediaTone, posterIconFor } from './ProductMedia';

interface CollectionsDrawerProps {
  products: Product[];
  onClose: () => void;
  onSelectProduct: (p: Product) => void;
}

export default function CollectionsDrawer({ products, onClose, onSelectProduct }: CollectionsDrawerProps) {
  const [collections, setCollections] = useState<SavedCollection[]>([]);
  const [activeColId, setActiveColId] = useState<string | null>(null);

  useEffect(() => {
    setCollections(getSavedCollections());
  }, []);

  const activeCol = collections.find((c) => c.id === activeColId) || collections[0];
  const savedItems = (activeCol?.itemIds || [])
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  const removeItem = (colId: string, itemId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = collections.map((col) => {
      if (col.id !== colId) return col;
      return { ...col, itemIds: col.itemIds.filter((id) => id !== itemId) };
    });
    setCollections(updated);
    saveCollectionsToStorage(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-md h-full bg-stone-950 text-white flex flex-col shadow-2xl border-l border-stone-800 animate-slideLeft">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-stone-800">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-soo-500/10 text-soo-400">
              <Bookmark className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-black">My K-Scene Collections</h2>
              <p className="text-[11px] text-stone-400">Your personal Korean food, beauty &amp; spot bucket lists</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full bg-stone-900 p-2 text-stone-400 hover:text-white" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Collection Tabs */}
        <div className="flex gap-2 p-4 overflow-x-auto no-scrollbar border-b border-stone-800/80 bg-stone-900/50">
          {collections.map((col) => {
            const isActive = activeCol?.id === col.id;
            return (
              <button
                key={col.id}
                onClick={() => setActiveColId(col.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  isActive
                    ? 'bg-soo-500 text-white shadow-lg shadow-soo-500/20'
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
              >
                <CollectionIcon emoji={col.emoji} className="h-4 w-4" />
                <span>{col.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-black/20 text-white' : 'bg-stone-900 text-stone-400'}`}>
                  {col.itemIds.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Collection Description */}
        {activeCol && (
          <div className="px-5 py-3 bg-stone-900/30 border-b border-stone-800/40 flex justify-between items-center">
            <p className="text-xs text-stone-300">{activeCol.description}</p>
            <span className="text-[11px] font-semibold text-soo-400">{savedItems.length} saved</span>
          </div>
        )}

        {/* Saved Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
          {savedItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center text-stone-500 p-6">
              <Bookmark className="h-9 w-9 mb-3 text-stone-600" />
              <p className="text-sm font-bold text-stone-300">No items saved in this collection yet</p>
              <p className="text-xs text-stone-500 mt-1">
                While watching shorts, tap the &quot;Save for Later&quot; button to bookmark recipes, ingredients &amp; places!
              </p>
            </div>
          ) : (
            savedItems.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectProduct(item);
                  onClose();
                }}
                className="group relative flex gap-3.5 p-3.5 rounded-2xl bg-stone-900 border border-stone-800 hover:border-soo-500/60 transition cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-xl ${mediaTone(item.corner)} flex items-center justify-center flex-shrink-0 shadow-md`}>
                  {(() => {
                    const ThumbIcon = posterIconFor(item.corner, item.category);
                    return <ThumbIcon className="h-7 w-7 text-white/80" strokeWidth={1.2} />;
                  })()}
                </div>
                <div className="flex-1 min-w-0 pr-6">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-stone-800 text-soo-400">
                      {item.category}
                    </span>
                    {item.spicyGuide && (
                      <span className="text-[10px] font-bold text-stone-400">
                        Spice {item.spicyGuide.level}/5
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-soo-300 transition line-clamp-1 mt-0.5">
                    {item.nameEn}
                  </h4>
                  <p className="text-xs text-stone-400 line-clamp-1 mt-0.5 flex items-center gap-1">
                    <ChefHat className="h-3 w-3 text-soo-400" /> {item.recipe?.title || item.caption}
                  </p>
                  {item.substitutes && item.substitutes.length > 0 && (
                    <p className="text-[10px] text-amber-300/80 mt-1 line-clamp-1 flex items-center gap-1">
                      <Lightbulb className="h-3 w-3 shrink-0" /> US substitute: {item.substitutes[0].substitute}
                    </p>
                  )}
                </div>

                <button
                  onClick={(e) => removeItem(activeCol.id, item.id, e)}
                  className="absolute top-3 right-3 p-1 rounded-lg text-stone-500 hover:text-red-400 hover:bg-stone-800 transition"
                  title="Remove from collection"
                  aria-label="Remove item"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-800 bg-stone-950 flex items-center justify-between text-xs text-stone-400">
          <span>K-Scene · Community Curation Sandbox</span>
          <button onClick={onClose} className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white font-bold transition">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
