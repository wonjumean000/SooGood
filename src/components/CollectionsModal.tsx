'use client';

import { useState, useEffect } from 'react';
import { Bookmark, FolderPlus, Check, X, Sparkles, Trash2, ArrowRight, ChefHat, Plane, Moon } from 'lucide-react';
import { Product, SavedCollection } from '@/lib/types';

const STORAGE_KEY = 'kscene_saved_collections_v1';

/**
 * Collection icon, by the stored emoji key. The emoji strings stay in
 * localStorage as stable keys; they are never rendered as text anymore.
 */
export function CollectionIcon({ emoji, className }: { emoji: string; className?: string }) {
  const Icon =
    emoji === '🍳' ? ChefHat : emoji === '✈️' ? Plane : emoji === '🌙' ? Moon : Bookmark;
  return <Icon className={className ?? 'h-5 w-5'} />;
}

const DEFAULT_COLLECTIONS: SavedCollection[] = [
  {
    id: 'col-beginner',
    name: 'First K-Food Challenge',
    emoji: '🍳',
    description: 'Easy, non-intimidating authentic recipes to make this weekend',
    itemIds: ['p-kimchi', 'p-sesameoil'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'col-travel',
    name: 'Before You Fly to Seoul',
    emoji: '✈️',
    description: 'Bites, convenience-store recipes & spots to try before takeoff',
    itemIds: ['p-convenience-ramen', 'p-yeouido-park'],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'col-latenight',
    name: 'Late-Night Convenience Store Feast',
    emoji: '🌙',
    description: '5-minute comfort food using microwave & pantry staples',
    itemIds: ['p-gochujang', 'p-convenience-ramen'],
    createdAt: new Date().toISOString(),
  },
];

export function getSavedCollections(): SavedCollection[] {
  if (typeof window === 'undefined') return DEFAULT_COLLECTIONS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_COLLECTIONS));
      return DEFAULT_COLLECTIONS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_COLLECTIONS;
  }
}

export function saveCollectionsToStorage(cols: SavedCollection[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cols));
  } catch (e) {
    console.error('Failed to save collections', e);
  }
}

interface SaveModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenDrawer?: () => void;
}

export default function CollectionsModal({ product, onClose, onOpenDrawer }: SaveModalProps) {
  const [collections, setCollections] = useState<SavedCollection[]>([]);
  const [newColName, setNewColName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [savedSuccessCol, setSavedSuccessCol] = useState<string | null>(null);

  useEffect(() => {
    setCollections(getSavedCollections());
  }, []);

  if (!product) return null;

  const toggleItemInCollection = (colId: string) => {
    const updated = collections.map((col) => {
      if (col.id !== colId) return col;
      const exists = col.itemIds.includes(product.id);
      const newItems = exists
        ? col.itemIds.filter((id) => id !== product.id)
        : [...col.itemIds, product.id];
      return { ...col, itemIds: newItems };
    });
    setCollections(updated);
    saveCollectionsToStorage(updated);
    setSavedSuccessCol(colId);
    setTimeout(() => setSavedSuccessCol(null), 1800);
  };

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    const newCol: SavedCollection = {
      id: `col-${Date.now()}`,
      name: newColName.trim(),
      emoji: '🔖',
      description: 'Personal custom collection',
      itemIds: [product.id],
      createdAt: new Date().toISOString(),
    };
    const updated = [newCol, ...collections];
    setCollections(updated);
    saveCollectionsToStorage(updated);
    setNewColName('');
    setIsCreating(false);
    setSavedSuccessCol(newCol.id);
    setTimeout(() => setSavedSuccessCol(null), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn" role="dialog" aria-modal="true">
      <div className="relative w-full max-w-sm rounded-3xl bg-stone-900 border border-stone-800 p-5 text-white shadow-2xl">
        <div className="flex items-start justify-between pb-3 border-b border-stone-800">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-soo-400">Save for Later · Try at Home</span>
            <h3 className="text-base font-extrabold line-clamp-1">{product.nameEn}</h3>
          </div>
          <button onClick={onClose} className="rounded-full bg-stone-800 p-1.5 text-stone-400 hover:text-white" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="py-2.5 text-xs text-stone-300">
          Save this recipe, ingredients &amp; substitute guide to your personal collection. No checkout or payment needed!
        </p>

        <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar py-1">
          {collections.map((col) => {
            const hasItem = col.itemIds.includes(product.id);
            const isJustSaved = savedSuccessCol === col.id;
            return (
              <button
                key={col.id}
                onClick={() => toggleItemInCollection(col.id)}
                className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition ${
                  hasItem
                    ? 'border-soo-500 bg-soo-500/10 text-white'
                    : 'border-stone-800 bg-stone-800/50 hover:bg-stone-800 text-stone-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <CollectionIcon emoji={col.emoji} className="h-5 w-5 text-soo-400 shrink-0" />
                  <div>
                    <div className="text-xs font-bold leading-tight">{col.name}</div>
                    <div className="text-[10px] text-stone-400">{col.itemIds.length} items saved</div>
                  </div>
                </div>
                <div className="flex items-center">
                  {hasItem ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-soo-400">
                      <Check className="h-4 w-4" /> {isJustSaved ? 'Saved!' : 'In list'}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-stone-500 hover:text-stone-300">+ Add</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {isCreating ? (
          <form onSubmit={handleCreateCollection} className="mt-3 flex gap-2">
            <input
              type="text"
              placeholder="e.g. Weekend Picnic"
              value={newColName}
              onChange={(e) => setNewColName(e.target.value)}
              autoFocus
              className="flex-1 rounded-xl bg-stone-800 border border-stone-700 px-3 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-soo-400"
            />
            <button type="submit" className="rounded-xl bg-soo-500 px-3 py-2 text-xs font-bold text-white hover:bg-soo-600">
              Create
            </button>
            <button type="button" onClick={() => setIsCreating(false)} className="rounded-xl bg-stone-800 px-2 text-xs text-stone-400">
              Cancel
            </button>
          </form>
        ) : (
          <button
            onClick={() => setIsCreating(true)}
            className="mt-3 w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-dashed border-stone-700 text-xs font-bold text-stone-400 hover:border-soo-400 hover:text-soo-300"
          >
            <FolderPlus className="h-3.5 w-3.5" /> Create New Collection
          </button>
        )}

        {onOpenDrawer && (
          <div className="mt-4 pt-3 border-t border-stone-800 flex justify-between items-center text-xs">
            <span className="text-stone-400">Want to see all your saved items?</span>
            <button
              onClick={() => {
                onClose();
                onOpenDrawer();
              }}
              className="inline-flex items-center gap-1 font-bold text-soo-400 hover:underline"
            >
              Open Collections <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
