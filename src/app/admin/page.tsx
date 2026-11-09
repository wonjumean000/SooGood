'use client';

import { useCallback, useEffect, useState } from 'react';
import { BadgeCheck, CheckCircle2, Eye, Loader2, XCircle } from 'lucide-react';
import PortalShell from '@/components/PortalShell';
import StatusBadge from '@/components/StatusBadge';
import VerifiedBadge from '@/components/VerifiedBadge';
import { useApp } from '@/components/AppProvider';
import { Product, ProductStatus } from '@/lib/types';

type AdminProduct = Product & { checks: { ok: boolean; label: string }[] };
const FILTERS: (ProductStatus | 'All')[] = ['In Review', 'Published', 'Rejected', 'All'];

export default function AdminPage() {
  return (
    <PortalShell need="admin" title="Admin / Creator Console" subtitle="Review seller submissions, approve or reject, and award the [Verified by Soo] badge.">
      <AdminInner />
    </PortalShell>
  );
}

function AdminInner() {
  const { toast } = useApp();
  const [items, setItems] = useState<AdminProduct[] | null>(null);
  const [filter, setFilter] = useState<ProductStatus | 'All'>('In Review');
  const [open, setOpen] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    const r = await fetch('/api/admin/products', { cache: 'no-store' });
    if (r.ok) setItems((await r.json()).products);
  }, []);
  useEffect(() => { load(); }, [load]);

  const act = async (p: AdminProduct, action: string, okMsg: string, n?: string) => {
    setBusy(p.id + action);
    const r = await fetch(`/api/admin/products/${p.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, note: n }) });
    setBusy(null);
    const d = await r.json();
    if (!r.ok) return toast(d.message ?? 'Action failed', 'error');
    toast(okMsg, 'success');
    setNote('');
    load();
  };

  if (!items) return <Loader2 className="mx-auto mt-10 h-6 w-6 animate-spin text-stone-400" />;
  const count = (s: ProductStatus | 'All') => (s === 'All' ? items.length : items.filter((p) => p.status === s).length);
  const shown = items.filter((p) => filter === 'All' || p.status === filter);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {(['In Review', 'Published', 'Rejected'] as ProductStatus[]).map((s) => (
          <div key={s} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
            <div className="text-xs font-bold text-stone-500">{s}</div>
            <div className="text-3xl font-black" data-testid={`count-${s}`}>{count(s)}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-1.5 overflow-x-auto" role="tablist">
        {FILTERS.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)} className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold ${filter === f ? 'bg-stone-900 text-white' : 'bg-white text-stone-600 ring-1 ring-stone-200'}`}>{f} ({count(f)})</button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-stone-500 shadow-sm">Nothing in this queue.</div>
      ) : (
        <ul className="space-y-3" data-testid="review-queue">
          {shown.map((p) => {
            const allOk = p.checks.every((c) => c.ok);
            return (
              <li key={p.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200" data-testid="review-item">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-3xl">{p.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2"><b className="truncate">{p.nameEn}</b>{p.verifiedBySoo && <VerifiedBadge />}</div>
                    <div className="text-xs text-stone-500">{p.nameKo} - {p.vendorName} - ${p.priceUsd.toFixed(2)}</div>
                  </div>
                  <StatusBadge status={p.status} />
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button className="btn btn-ghost !py-1.5 text-xs" onClick={() => setOpen(open === p.id ? null : p.id)}><Eye className="h-3.5 w-3.5" /> {open === p.id ? 'Hide' : 'Review'} details</button>
                  {p.status === 'In Review' && <>
                    <button className="btn !py-1.5 bg-emerald-600 text-xs text-white hover:bg-emerald-700" disabled={busy !== null} onClick={() => act(p, 'approve', `Approved: "${p.nameEn}" is now live in the Shorts feed.`)} data-testid="approve"><CheckCircle2 className="h-3.5 w-3.5" /> Approve</button>
                    <button className="btn !py-1.5 bg-red-600 text-xs text-white hover:bg-red-700" disabled={busy !== null} onClick={() => act(p, 'reject', 'Rejected - seller notified.', note)} data-testid="reject"><XCircle className="h-3.5 w-3.5" /> Reject</button>
                  </>}
                  {p.status === 'Rejected' && <button className="btn !py-1.5 bg-emerald-600 text-xs text-white" onClick={() => act(p, 'approve', 'Approved after re-evaluation.')}>Approve anyway</button>}
                  {p.status === 'Published' && <>
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 ring-1 ring-amber-200">
                      <BadgeCheck className="h-4 w-4" /> Verified by Soo
                      <button role="switch" aria-checked={p.verifiedBySoo} aria-label="Toggle Verified by Soo" data-testid="verified-toggle" onClick={() => act(p, 'toggleVerified', p.verifiedBySoo ? 'Badge removed' : '[Verified by Soo] badge awarded')} className={`relative h-5 w-9 rounded-full transition ${p.verifiedBySoo ? 'bg-amber-500' : 'bg-stone-300'}`}>
                        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${p.verifiedBySoo ? 'left-[18px]' : 'left-0.5'}`} />
                      </button>
                    </label>
                    <button className="btn btn-ghost !py-1.5 text-xs" onClick={() => act(p, 'unpublish', 'Unpublished - back to In Review')}>Unpublish</button>
                  </>}
                </div>

                {p.status === 'In Review' && (
                  <input className="input mt-2 text-xs" placeholder="Rejection reason (optional, shown to seller)" value={note} onChange={(e) => setNote(e.target.value)} />
                )}

                {open === p.id && (
                  <div className="mt-3 grid gap-3 border-t border-stone-100 pt-3 text-xs sm:grid-cols-2">
                    <div>
                      <div className="mb-1 font-bold uppercase text-stone-500">Compliance checklist {allOk ? '- all clear' : '- needs attention'}</div>
                      <ul className="space-y-1">{p.checks.map((c, i) => <li key={i} className={`flex items-center gap-1.5 ${c.ok ? 'text-emerald-700' : 'text-red-600'}`}>{c.ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}{c.label}</li>)}</ul>
                      <div className="mt-2 text-stone-500">Video: {p.videoUrl ? <a className="text-soo-600 underline" href={p.videoUrl} target="_blank" rel="noopener noreferrer">open link</a> : 'none (poster card)'}</div>
                    </div>
                    <div>
                      <div className="mb-1 font-bold uppercase text-stone-500">Source (KO) &rarr; English</div>
                      <p className="mb-1 rounded bg-stone-50 p-2 text-stone-600">{p.koreanIngredientsRaw || '-'}</p>
                      <p className="rounded bg-stone-50 p-2">{p.ingredients.map((i) => i.en).join(', ') || '-'}</p>
                      <p className="mt-1">Allergens: <b>{p.allergens.join(', ') || 'none'}</b></p>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
