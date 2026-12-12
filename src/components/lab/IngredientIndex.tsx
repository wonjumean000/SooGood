"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { INGREDIENTS } from "@/lib/lab/ingredients";
import { StatusChip } from "./VerdictBadge";

export function IngredientIndex() {
  const [q, setQ] = useState("");
  const [onlyDifferent, setOnlyDifferent] = useState(false);

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return INGREDIENTS.filter((i) => {
      if (onlyDifferent && i.eu.status === i.us.status) return false;
      if (!needle) return true;
      return (
        i.inci.toLowerCase().includes(needle) ||
        i.ko.includes(needle) ||
        (i.aliases ?? []).some((a) => a.toLowerCase().includes(needle))
      );
    });
  }, [q, onlyDifferent]);

  return (
    <section aria-labelledby="index-title">
      <div className="flex flex-wrap items-end justify-between gap-3 border-t-2 border-[#1d242b] pt-4">
        <div>
          <h2 id="index-title" className="font-serif text-2xl font-bold">
            Ingredient index
          </h2>
          <p className="mt-1 text-xs text-[#69727b]">
            {INGREDIENTS.length} substances whose status is worth knowing before you buy or list.
          </p>
        </div>
        <label className="flex items-center gap-2 text-xs text-[#4b535b]">
          <input
            type="checkbox"
            checked={onlyDifferent}
            onChange={(e) => setOnlyDifferent(e.target.checked)}
            className="h-3.5 w-3.5 accent-[#1d242b]"
          />
          Only where the EU and US differ
        </label>
      </div>

      <label className="relative mt-4 block max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a9b0b6]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search INCI, Korean name or trade name"
          aria-label="Search ingredients"
          className="w-full border border-[#cfd5da] bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[#1d242b]"
        />
      </label>

      <ul className="mt-4 divide-y divide-[#eef0f1] border-y border-[#eef0f1]">
        {rows.map((i) => (
          <li key={i.slug} className="grid gap-1.5 py-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div className="min-w-0">
              <Link href={`/lab/ingredient/${i.slug}`} className="text-sm font-bold text-[#1d242b] underline decoration-[#e6e8e9] underline-offset-2 hover:decoration-[#1d242b]">
                {i.inci}
              </Link>
              <span className="ml-2 text-xs text-[#8a929a]">{i.ko}</span>
              <p className="mt-0.5 text-[11px] text-[#69727b]">{i.fn}</p>
            </div>
            <div className="flex gap-1">
              <StatusChip status={i.eu.status} />
              <StatusChip status={i.us.status} />
            </div>
          </li>
        ))}
        {rows.length === 0 && <li className="py-6 text-center text-sm text-[#8a929a]">No ingredient matches that search.</li>}
      </ul>
    </section>
  );
}
