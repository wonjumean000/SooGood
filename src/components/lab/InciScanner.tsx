"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, ClipboardCopy, FlaskConical, Info, ScanLine } from "lucide-react";
import { analyzeInci, EXAMPLE_LISTS, type Analysis } from "@/lib/lab/analyze";
import { VerdictBadge, StatusChip } from "./VerdictBadge";

const SAMPLE_PLACEHOLDER =
  "Paste an INCI list, e.g. Water, Glycerin, Niacinamide, Diethylamino Hydroxyl Benzoyl Hexyl Benzoate, Phenoxyethanol";

function reportText(a: Analysis): string {
  const lines = [
    "K-Scene ingredient reading",
    `EU: ${a.eu.headline}`,
    `US: ${a.us.headline}`,
    "",
    ...a.findings.map((f) => `[${f.region}/${f.severity}] ${f.title} — ${f.detail}`),
    "",
    `Matched ${a.stats.matched} of ${a.stats.total} listed ingredients.`,
  ];
  return lines.join("\n");
}

export function InciScanner({ compact = false }: { compact?: boolean }) {
  const [text, setText] = useState("");
  const [spf, setSpf] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const analysis = useMemo(() => (submitted ? analyzeInci(submitted, { spfClaim: spf }) : null), [submitted, spf]);

  return (
    <section aria-labelledby="scanner-title" className="border border-[#dfe3e6] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e8e9] px-5 py-3">
        <div className="flex items-center gap-2">
          <ScanLine className="h-4 w-4 text-[#b3261e]" strokeWidth={1.75} />
          <h2 id="scanner-title" className="text-sm font-bold text-[#1d242b]">
            Read an INCI list — EU &amp; US
          </h2>
        </div>
        <p className="text-[11px] text-[#8a929a]">Runs in your browser · no account · nothing stored</p>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div>
          <label htmlFor="inci-input" className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#69727b]">
            Ingredient list (INCI)
          </label>
          <textarea
            id="inci-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={compact ? 5 : 7}
            placeholder={SAMPLE_PLACEHOLDER}
            className="mt-2 w-full resize-y border border-[#cfd5da] bg-white p-3 text-[13px] leading-relaxed text-[#1d242b] outline-none focus:border-[#1d242b]"
          />
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-[#4b535b]">
              <input
                type="checkbox"
                checked={spf}
                onChange={(e) => setSpf(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#1d242b]"
              />
              This product claims SPF / UV protection
            </label>
            <button
              type="button"
              onClick={() => setSubmitted(text)}
              className="ml-auto inline-flex items-center gap-1.5 bg-[#1d242b] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#333d46]"
            >
              <FlaskConical className="h-3.5 w-3.5" strokeWidth={2} /> Read the list
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {EXAMPLE_LISTS.map((ex) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => {
                  setText(ex.inci);
                  setSpf(ex.spfClaim);
                  setSubmitted(ex.inci);
                }}
                className="border border-[#dfe3e6] px-2 py-1 text-[11px] text-[#4b535b] transition-colors hover:border-[#1d242b] hover:text-[#1d242b]"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite">
          {!analysis ? (
            <div className="flex h-full min-h-[220px] flex-col items-center justify-center border border-dashed border-[#dfe3e6] p-6 text-center">
              <Info className="h-6 w-6 text-[#a9b0b6]" strokeWidth={1.5} />
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#69727b]">
                The reading separates what is permitted in the EU from what the US allows, and names the substances that
                change the category (prohibited, restricted, or outside the FDA sunscreen monograph).
              </p>
            </div>
          ) : (
            <div>
              <div className="grid gap-3 sm:grid-cols-2">
                <VerdictBadge region="EU" verdict={analysis.eu.verdict} headline={analysis.eu.headline} detail={analysis.eu.detail} />
                <VerdictBadge region="US" verdict={analysis.us.verdict} headline={analysis.us.headline} detail={analysis.us.detail} />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#69727b]">
                <span>
                  <strong className="text-[#1d242b]">{analysis.stats.matched}</strong> of {analysis.stats.total} matched
                </span>
                <span>EU prohibited: {analysis.stats.euProhibited}</span>
                <span>EU restricted: {analysis.stats.euRestricted}</span>
                <span>Non-US filters: {analysis.stats.usNonApprovedFilters}</span>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(reportText(analysis));
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 1800);
                    } catch {
                      /* clipboard blocked */
                    }
                  }}
                  className="ml-auto inline-flex items-center gap-1 font-semibold text-[#4b535b] hover:text-[#1d242b]"
                >
                  {copied ? <Check className="h-3 w-3" /> : <ClipboardCopy className="h-3 w-3" />}
                  {copied ? "Copied" : "Copy reading"}
                </button>
              </div>

              <ul className="mt-4 space-y-2">
                {analysis.findings.map((f) => (
                  <li
                    key={f.title}
                    className={`border-l-2 pl-3 ${
                      f.severity === "stop"
                        ? "border-[#b3261e]"
                        : f.severity === "check"
                          ? "border-[#b07d18]"
                          : "border-[#9aa3ab]"
                    }`}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#69727b]">{f.region}</p>
                    <p className="text-sm font-bold text-[#1d242b]">{f.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#4b535b]">{f.detail}</p>
                  </li>
                ))}
              </ul>

              {analysis.matched.length > 0 && (
                <div className="mt-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#69727b]">Matched ingredients</p>
                  <ul className="mt-2 divide-y divide-[#eef0f1] border-y border-[#eef0f1]">
                    {analysis.matched.slice(0, 12).map((m) => (
                      <li key={m.ingredient.slug + m.listed} className="flex flex-wrap items-center gap-2 py-1.5">
                        <Link
                          href={`/lab/ingredient/${m.ingredient.slug}`}
                          className="text-xs font-semibold text-[#1d242b] underline decoration-[#cfd5da] underline-offset-2 hover:decoration-[#1d242b]"
                        >
                          {m.ingredient.inci}
                        </Link>
                        <span className="text-[11px] text-[#8a929a]">{m.ingredient.ko}</span>
                        <span className="ml-auto flex gap-1">
                          <StatusChip status={m.ingredient.eu.status} />
                          <StatusChip status={m.ingredient.us.status} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {analysis.unknown.length > 0 && (
                <p className="mt-3 text-[11px] leading-relaxed text-[#8a929a]">
                  Not in the reference set ({analysis.unknown.length}): {analysis.unknown.slice(0, 8).join(", ")}
                  {analysis.unknown.length > 8 ? "…" : ""}. These are not a warning by themselves — the dictionary covers
                  the ingredients whose status differs between the two markets.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
