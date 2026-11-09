'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { Role } from '@/lib/types';

interface Ctx {
  role: Role;
  ready: boolean;
  demoEnabled: boolean;
  setRole: (r: Role) => Promise<void>;
  toast: (msg: string, kind?: 'success' | 'info' | 'error') => void;
}

const AppCtx = createContext<Ctx | null>(null);
export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error('AppProvider missing');
  return c;
};

export default function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<Role>('consumer');
  const [ready, setReady] = useState(false);
  const [demoEnabled, setDemoEnabled] = useState(true);
  const [toastItem, setToastItem] = useState<{ id: number; msg: string; kind: 'success' | 'info' | 'error' } | null>(null);

  useEffect(() => {
    fetch('/api/session', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        setRoleState(d.session.role);
        setDemoEnabled(d.demoEnabled);
      })
      .finally(() => setReady(true));
  }, []);

  const toast = useCallback((msg: string, kind: 'success' | 'info' | 'error' = 'info') => {
    const id = Date.now();
    setToastItem({ id, msg, kind });
    setTimeout(() => setToastItem((t) => (t && t.id === id ? null : t)), 3200);
  }, []);

  const setRole = useCallback(async (r: Role) => {
    const res = await fetch('/api/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ role: r }) });
    if (res.ok) setRoleState(r);
    else toast('Demo role switching is disabled on this deployment.', 'error');
  }, [toast]);

  const value = useMemo(() => ({ role, ready, demoEnabled, setRole, toast }), [role, ready, demoEnabled, setRole, toast]);

  return (
    <AppCtx.Provider value={value}>
      {children}
      {toastItem && (
        <div
          key={toastItem.id}
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 z-[100] flex max-w-[92vw] animate-toastIn items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-stone-900 shadow-2xl ring-1 ring-black/10"
        >
          {toastItem.kind === 'success' ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" /> : toastItem.kind === 'error' ? <XCircle className="h-5 w-5 shrink-0 text-red-500" /> : <Info className="h-5 w-5 shrink-0 text-sky-500" />}
          <span>{toastItem.msg}</span>
        </div>
      )}
    </AppCtx.Provider>
  );
}
