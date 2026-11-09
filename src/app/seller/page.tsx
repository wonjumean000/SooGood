'use client';

import { useCallback, useEffect, useState } from 'react';
import { AlertTriangle, Loader2, PackagePlus, Send, Sparkles, Trash2, Undo2 } from 'lucide-react';
import PortalShell from '@/components/PortalShell';
import StatusBadge from '@/components/StatusBadge';
import { useApp } from '@/components/AppProvider';
import { CATEGORIES, Category, Product, ProductContent } from '@/lib/types';

const SAMPLE = '고구마, 들기름, 소금, 참깨, 간장';

const emptyForm = { nameKo: '', nameEn: '', category: 'Sauces & Pastes' as Category, priceUsd: '12.99', purchaseUrl: '', videoUrl: '', caption: '', koreanIngredientsRaw: '' };

export default function SellerPage() {
  return (
    <PortalShell need="seller" title="Seller Portal" subtitle="Register K-Food products, generate an English ingredient draft, and submit for review.">
      <SellerInner />
    </PortalShell>
  );
}

function SellerInner() {
  const { toast } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [draft, setDraft] = useState<ProductContent | null>(null);
  const [busy, setBusy] = useState<'draft' | 'save' | 'submit' | null>(null);
  const [mine, setMine] = useState<Product[] | null>(null);

  const load = useCallback(async () => {
    const r = await fetch('/api/seller/products', { cache: 'no-store' });
    if (r.ok) setMine((await r.json()).products);
  }, []);
  useEffect(() => { load(); }, [load]);

  const set = (k: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (k === 'koreanIngredientsRaw' || k === 'category' || k === 'nameEn') setDraft(null); // stale draft
  };

  const generate = async () => {
    if (!form.koreanIngredientsRaw.trim()) return toast('Paste the Korean ingredient list first (원재료명).', 'error');
    setBusy('draft');
    await new Promise((r) => setTimeout(r, 650)); // let the "AI is thinking" state be visible
    const r = await fetch('/api/ai/draft', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    setBusy(null);
    if (!r.ok) return toast('Draft generation failed.', 'error');
    setDraft((await r.json()).draft);
    toast('English ingredient draft ready - please review before submitting.', 'success');
  };

  const save = async (submit: boolean) => {
    if (!form.nameEn.trim()) return toast('English product name is required.', 'error');
    if (submit && !draft) return toast('Generate the AI English draft before submitting.', 'error');
    if (submit && draft?.ingredients.some((i) => i.needsReview)) return toast('Fix untranslated ingredients (marked in red) first.', 'error');
    setBusy(submit ? 'submit' : 'save');
    const r = await fetch('/api/seller/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, priceUsd: Number(form.priceUsd), content: draft, submit }) });
    setBusy(null);
    const d = await r.json();
    if (!r.ok) return toast(d.message ?? 'Save failed.', 'error');
    toast(submit ? 'Submitted! Status: In Review' : 'Saved as Draft', 'success');
    setForm(emptyForm);
    setDraft(null);
    load();
  };

  const act = async (id: string, action: 'submit' | 'withdraw') => {
    const r = await fetch(`/api/seller/products/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action }) });
    const d = await r.json();
    if (!r.ok) return toast(d.message ?? 'Failed', 'error');
    toast(action === 'submit' ? 'Submitted for review' : 'Withdrawn to Draft', 'success');
    load();
  };
  const del = async (id: string) => {
    const r = await fetch(`/api/seller/products/${id}`, { method: 'DELETE' });
    if (!r.ok) return toast((await r.json()).message ?? 'Failed', 'error');
    toast('Deleted', 'info');
    load();
  };

  const editIng = (i: number, en: string) => setDraft((d) => d && { ...d, ingredients: d.ingredients.map((x, k) => (k === i ? { ...x, en, needsReview: !en.trim() || /^\[Needs/.test(en) } : x)) });

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="min-w-0 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold"><PackagePlus className="h-5 w-5 text-soo-500" /> New product</h2>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 [&>*]:min-w-0">
            <label className="block min-w-0 text-xs font-bold text-stone-600">Name (Korean)<input className="input mt-1" value={form.nameKo} onChange={set('nameKo')} placeholder="예: 들기름 김" /></label>
            <label className="block min-w-0 text-xs font-bold text-stone-600">Name (English) *<input className="input mt-1" value={form.nameEn} onChange={set('nameEn')} placeholder="Perilla Oil Seaweed" data-testid="name-en" /></label>
          </div>
          <div className="grid grid-cols-2 gap-3 [&>*]:min-w-0">
            <label className="block min-w-0 text-xs font-bold text-stone-600">Category
              <select className="input mt-1" value={form.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
            </label>
            <label className="block min-w-0 text-xs font-bold text-stone-600">Price (USD)<input className="input mt-1" type="number" min="0" step="0.01" value={form.priceUsd} onChange={set('priceUsd')} /></label>
          </div>
          <label className="block text-xs font-bold text-stone-600">Shorts video link (mp4 / YouTube Shorts)<input className="input mt-1" value={form.videoUrl} onChange={set('videoUrl')} placeholder="https://youtube.com/shorts/..." /></label>
          <label className="block text-xs font-bold text-stone-600">External purchase link (optional)<input className="input mt-1" value={form.purchaseUrl} onChange={set('purchaseUrl')} placeholder="https://your-shop.example/item/..." /></label>
          <label className="block text-xs font-bold text-stone-600">Feed caption<textarea className="input mt-1" rows={2} maxLength={300} value={form.caption} onChange={set('caption')} placeholder="One catchy line for the shorts card" /></label>
          <label className="block text-xs font-bold text-stone-600">
            <span className="flex items-center justify-between">Korean ingredient list (원재료명) *
              <button type="button" className="text-[11px] font-bold text-soo-600 hover:underline" onClick={() => { setForm((f) => ({ ...f, koreanIngredientsRaw: SAMPLE })); setDraft(null); }}>Use sample</button>
            </span>
            <textarea className="input mt-1" rows={3} value={form.koreanIngredientsRaw} onChange={set('koreanIngredientsRaw')} placeholder="통배추, 고춧가루, 멸치액젓, 마늘, 천일염" data-testid="ko-ingredients" />
          </label>

          <button className="btn w-full bg-gradient-to-r from-violet-600 to-soo-500 text-white" onClick={generate} disabled={busy !== null} data-testid="gen-draft">
            {busy === 'draft' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} {busy === 'draft' ? 'Generating English draft...' : 'Generate English ingredient draft (rule-based demo)'}
          </button>
          <div className="flex gap-2">
            <button className="btn btn-ghost flex-1" onClick={() => save(false)} disabled={busy !== null}>Save as Draft</button>
            <button className="btn btn-primary flex-1" onClick={() => save(true)} disabled={busy !== null} data-testid="submit-review">
              {busy === 'submit' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Submit for review
            </button>
          </div>
        </div>
      </section>

      <section className="min-w-0 space-y-6">
        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200" data-testid="draft-preview">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold"><Sparkles className="h-5 w-5 text-violet-500" /> English draft preview</h2>
        <p className="mb-3 rounded-lg bg-stone-100 p-2 text-[11px] text-stone-500">Generated by a deterministic rule engine (~75-term demo dictionary, LLM stand-in). It is a reviewable draft only - not a compliance, allergy-safety or regulatory determination.</p>
          {!draft ? (
            <p className="rounded-xl bg-stone-100 p-4 text-sm text-stone-500">Enter Korean ingredients and click <b>Generate</b>. You can edit each English name before submitting.</p>
          ) : (
            <div className="space-y-3 text-sm">
              {draft.warnings.map((w, i) => (
                <div key={i} className="flex gap-2 rounded-lg bg-amber-50 p-2 text-xs text-amber-800"><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />{w}</div>
              ))}
              <div>
                <div className="mb-1 text-xs font-bold uppercase text-stone-500">English ingredients (editable)</div>
                <ul className="space-y-1">
                  {draft.ingredients.map((i, k) => (
                    <li key={k} className="flex items-center gap-2">
                      <span className="w-24 shrink-0 truncate text-xs text-stone-400">{i.ko}</span>
                      <input className={`input min-w-0 py-1 ${i.needsReview ? 'border-red-400 bg-red-50' : ''}`} value={i.en} onChange={(e) => editIng(k, e.target.value)} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                {draft.allergens.length ? draft.allergens.map((a) => <span key={a} className="rounded-full bg-red-100 px-2 py-0.5 text-red-700">Contains {a}</span>) : <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">No Big-9 allergens</span>}
                {draft.badges.vegan && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">Vegan</span>}
                {draft.badges.glutenFree && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">Gluten-Free</span>}
                {draft.badges.halalFriendly && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">Halal-friendly</span>}
                <span className="rounded-full bg-stone-100 px-2 py-0.5">Spice {draft.badges.spiceLevel}/5</span>
              </div>
              <div className="rounded-lg bg-stone-50 p-3 text-xs">
                <b>Nutrition (est.)</b> - {draft.nutrition.servingSize}: {draft.nutrition.calories} kcal, fat {draft.nutrition.totalFatG}g, sodium {draft.nutrition.sodiumMg}mg, carbs {draft.nutrition.totalCarbG}g, protein {draft.nutrition.proteinG}g
              </div>
              <div className="text-xs"><b>Recipe idea:</b> {draft.recipe.title} ({draft.recipe.time})</div>
            </div>
          )}
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
          <h2 className="mb-3 text-lg font-extrabold">My products {mine && <span className="text-sm font-medium text-stone-400">({mine.length})</span>}</h2>
          {!mine ? <Loader2 className="h-5 w-5 animate-spin text-stone-400" /> : mine.length === 0 ? <p className="text-sm text-stone-500">Nothing yet.</p> : (
            <ul className="divide-y divide-stone-100" data-testid="my-products">
              {mine.map((p) => (
                <li key={p.id} className="flex items-center gap-3 py-3">
                  <span className="text-2xl">{p.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-bold">{p.nameEn}</div>
                    <div className="text-xs text-stone-400">${p.priceUsd.toFixed(2)} - {p.category}</div>
                    {p.status === 'Rejected' && p.reviewNote && <div className="mt-0.5 text-xs text-red-600">Reviewer: {p.reviewNote}</div>}
                  </div>
                  <StatusBadge status={p.status} />
                  {(p.status === 'Draft' || p.status === 'Rejected') && <button className="btn btn-primary !px-2.5 !py-1 text-xs" onClick={() => act(p.id, 'submit')} title="Submit for review"><Send className="h-3.5 w-3.5" /></button>}
                  {p.status === 'In Review' && <button className="btn btn-ghost !px-2.5 !py-1 text-xs" onClick={() => act(p.id, 'withdraw')} title="Withdraw to Draft"><Undo2 className="h-3.5 w-3.5" /></button>}
                  {p.status !== 'Published' && <button className="btn btn-ghost !px-2.5 !py-1 text-xs text-red-600" onClick={() => del(p.id)} title="Delete"><Trash2 className="h-3.5 w-3.5" /></button>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
