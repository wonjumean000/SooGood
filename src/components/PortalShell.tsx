"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { Role } from "@/lib/types";
import { useApp } from "./AppProvider";

/** Client-side RBAC gate (UX only - the real enforcement is in the API route handlers). */
export default function PortalShell({
  need,
  title,
  subtitle,
  children,
}: {
  need: Role;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const { role, ready, setRole } = useApp();
  return (
    <div className="light-page min-h-[100dvh] pb-16 pt-5">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 pb-4">
        <div>
          <Link
            href="/"
            className="text-xs font-bold text-soo-600 hover:underline"
          >
            &larr; Back to Shorts feed
          </Link>
          <h1 className="text-2xl font-black tracking-tight">{title}</h1>
          <p className="text-sm text-stone-500">{subtitle}</p>
        </div>
        <div className="hidden text-right text-xl font-black sm:block">
          Soo<span className="text-soo-500">Good</span>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4">
        <p className="mb-4 rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-900 ring-1 ring-amber-200">
          Demo sandbox: roles are self-selected sample sessions over in-memory
          sample data (resets on restart). No real accounts, orders or payments.
          Operator approval is not a creator endorsement or regulatory
          certification.
        </p>
        {!ready ? (
          <div className="h-40 animate-pulse rounded-2xl bg-stone-200" />
        ) : role !== need ? (
          <div
            className="mx-auto mt-10 max-w-md rounded-3xl bg-white p-8 text-center shadow-lg"
            data-testid="access-denied"
          >
            <Lock className="mx-auto mb-3 h-10 w-10 text-stone-400" />
            <h2 className="text-lg font-extrabold">Access restricted</h2>
            <p className="mt-1 text-sm text-stone-500">
              This area is for the <b>{need}</b> role. You are currently
              browsing as <b>{role}</b>.
            </p>
            <button
              className="btn btn-primary mt-5"
              onClick={() => setRole(need).then(() => location.reload())}
            >
              Switch to {need} (demo)
            </button>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
