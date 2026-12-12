import React from "react";
import type { Verdict } from "@/lib/lab/analyze";

const STYLES: Record<Verdict, { label: string; box: string; dot: string }> = {
  ok: {
    label: "Cleared at ingredient level",
    box: "border-[#bfe0c6] bg-[#f2f8f3] text-[#17532a]",
    dot: "bg-[#1f7a3a]",
  },
  check: {
    label: "Conditional — limits apply",
    box: "border-[#e8d5a8] bg-[#fbf6ea] text-[#6b4a10]",
    dot: "bg-[#b07d18]",
  },
  stop: {
    label: "Not permitted as listed",
    box: "border-[#edc1bd] bg-[#fcf1f0] text-[#8a2119]",
    dot: "bg-[#b3261e]",
  },
};

export function VerdictBadge({
  region,
  verdict,
  headline,
  detail,
}: {
  region: "EU" | "US";
  verdict: Verdict;
  headline: string;
  detail?: string;
}) {
  const s = STYLES[verdict];
  return (
    <div className={`border p-4 ${s.box}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em]">{region}</span>
        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em]">
          <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
          {s.label}
        </span>
      </div>
      <p className="mt-2 font-serif text-lg font-bold leading-tight">{headline}</p>
      {detail && <p className="mt-1.5 text-xs leading-relaxed opacity-90">{detail}</p>}
    </div>
  );
}

export function StatusChip({ status }: { status: string }) {
  const map: Record<string, string> = {
    allowed: "border-[#d7dadd] bg-white text-[#4b535b]",
    restricted: "border-[#e8d5a8] bg-[#fbf6ea] text-[#6b4a10]",
    prohibited: "border-[#edc1bd] bg-[#fcf1f0] text-[#8a2119]",
    "uv-filter": "border-[#c9d4e4] bg-[#f3f6fa] text-[#27405c]",
    "otc-active": "border-[#c9d4e4] bg-[#f3f6fa] text-[#27405c]",
    "not-approved-uv": "border-[#edc1bd] bg-[#fcf1f0] text-[#8a2119]",
  };
  return (
    <span className={`inline-block whitespace-nowrap border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${map[status] ?? map.allowed}`}>
      {status.replace(/-/g, " ")}
    </span>
  );
}
