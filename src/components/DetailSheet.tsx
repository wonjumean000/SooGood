'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, ChefHat, Flame, Leaf, Lightbulb, ShieldCheck, Wheat, X, Clock } from 'lucide-react';
import { Product } from '@/lib/types';

type Tab = 'recipe' | 'ingredients' | 'swap';
type PublicProduct = Omit<Product, 'koreanIngredientsRaw' | 'reviewNote' | 'warnings'>;

export default function DetailSheet({ p, onClose }: { p: PublicProduct; onClose: () => void }) {
  const [tab, setTab] = useState<Tab>('recipe');

  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const b = p.badges;
  const chips = [
    { on: b.vegan, label: 'Vegan', icon: Leaf },
    { on: b.glutenFree, label: 'Gluten-Free', icon: Wheat },
    { on: b.nonGmo, label: 'Non-GMO', icon: ShieldCheck },
    { on: b.halalFriendly, label: 'Halal-friendly', icon: ShieldCheck },
  ];

  return (
    <div className="absolute inset-0 z-40 flex items-end" role="dialog" aria-modal="true" aria-label={`${p.nameEn} details`}>
      <button className="absolute inset-0 animate-fadeIn bg-black/50" onClick={onClose} aria-label="Close details" />
      <div className="relative z-10 flex max-h-[82%] w-full animate-slideUp flex-col rounded-t-3xl bg-cream text-stone-900 shadow-2xl">
        <div className="flex justify-center pt-2"><span className="h-1.5 w-10 rounded-full bg-stone-300" /></div>
        <div className="flex items-start justify-between gap-3 px-5 pb-2 pt-2">
          <div>
            <h2 className="text-lg font-extrabold leading-tight">{p.nameEn}</h2>
            <p className="text-xs text-stone-500">{p.nameKo} - by {p.vendorName}</p>
          </div>
          <button onClick={onClose} className="rounded-full bg-stone-200 p-1.5 hover:bg-stone-300" aria-label="Close"><X className="h-4 w-4" /></button>
        </div>

        <p className="mx-5 mb-2 rounded-lg bg-amber-50 p-2 text-[11px] text-amber-900">Sample ingredient and dietary hints only, not certifications or allergy-safety checks. Verify the original product label. Operator approval is not regulatory approval.</p>
        <div className="flex flex-wrap gap-1.5 px-5 pb-2">
          {chips.map((c) => (
            <span key={c.label} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${c.on ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-400 line-through'}`}>
              <c.icon className="h-3 w-3" /> {c.label}
            </span>
          ))}
          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-1 text-[11px] font-bold text-red-700">
            Spice {Array.from({ length: 5 }).map((_, i) => <Flame key={i} className={`h-3 w-3 ${i < b.spiceLevel ? 'fill-red-500 text-red-500' : 'text-red-200'}`} />)}
          </span>
        </div>

        <div className="mx-5 mb-2 flex rounded-xl bg-stone-200 p-1 text-xs font-bold" role="tablist">
          {([['recipe', 'Recipe'], ['ingredients', 'Ingredients & Nutrition'], ['swap', 'US Alternatives']] as [Tab, string][]).map(([k, l]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`flex-1 rounded-lg px-2 py-1.5 transition ${tab === k ? 'bg-white shadow' : 'text-stone-500'}`}>{l}</button>
          ))}
        </div>

        <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-8 pt-1 text-sm">
          {tab === 'recipe' && (
            <section>
              <div className="mb-2 flex items-center gap-2 font-bold"><ChefHat className="h-4 w-4 text-soo-500" /> {p.recipe.title}
                <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-stone-500"><Clock className="h-3 w-3" /> {p.recipe.time}</span>
              </div>
              <ol className="space-y-2">
                {p.recipe.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 rounded-xl bg-white p-3 shadow-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soo-500 text-xs font-bold text-white">{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {tab === 'ingredients' && (
            <section className="space-y-4">
              {p.allergens.length > 0 ? (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-red-800">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div><b>Contains:</b> {p.allergens.join(', ')}.<div className="text-[11px] opacity-80">FDA Big-9 major food allergens.</div></div>
                </div>
              ) : (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-emerald-800">No FDA Big-9 allergens declared.</div>
              )}

              <div>
                <h3 className="mb-1 text-xs font-bold uppercase tracking-wide text-stone-500">Ingredients</h3>
                <ul className="divide-y divide-stone-200 overflow-hidden rounded-xl bg-white shadow-sm">
                  {p.ingredients.map((i, k) => (
                    <li key={k} className="flex items-center justify-between gap-2 px-3 py-2">
                      <span className="font-semibold">{i.en}{i.inci && <i className="ml-1 text-[11px] font-normal text-stone-400">({i.inci})</i>}</span>
                      <span className="text-xs text-stone-400">{i.ko}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border-2 border-stone-900 bg-white p-3 text-stone-900">
                <div className="text-2xl font-black leading-none">Nutrition Facts</div>
                <div className="border-b-8 border-stone-900 pb-1 text-xs">Serving size {p.nutrition.servingSize}</div>
                <div className="flex items-end justify-between border-b border-stone-900 py-1"><span className="font-black">Calories</span><span className="text-3xl font-black leading-none">{p.nutrition.calories}</span></div>
                {([['Total Fat', `${p.nutrition.totalFatG}g`], ['Sodium', `${p.nutrition.sodiumMg}mg`], ['Total Carbohydrate', `${p.nutrition.totalCarbG}g`], ['Total Sugars', `${p.nutrition.sugarsG}g`], ['Protein', `${p.nutrition.proteinG}g`]] as [string, string][]).map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-stone-300 py-0.5 text-xs"><b>{k}</b><span>{v}</span></div>
                ))}
                <p className="pt-1 text-[10px] text-stone-400">Demo estimate. Not a substitute for the product label.</p>
              </div>
            </section>
          )}

          {tab === 'swap' && (
            <section>
              <div className="mb-2 flex items-center gap-2 font-bold"><Lightbulb className="h-4 w-4 text-amber-500" /> Sold out? Try these at a US store</div>
              <ul className="space-y-2">
                {p.alternatives.map((a, i) => <li key={i} className="rounded-xl bg-white p-3 shadow-sm">{a}</li>)}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
