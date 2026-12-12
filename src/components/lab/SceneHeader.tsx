import Link from "next/link";

const LINKS = [
  { href: "/lab", label: "Ingredient Lab" },
  { href: "/lab#products", label: "Product Reports" },
  { href: "/soogood", label: "SooGood" },
  { href: "/glow", label: "K-Glow" },
  { href: "/spots", label: "K-Spots" },
];

/**
 * Editorial header for the K-Scene intelligence pages. White, cool grey,
 * one rule — the shopping corners keep their own dark header.
 */
export function SceneHeader({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e6e8e9] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex shrink-0 items-baseline gap-2 whitespace-nowrap">
          <span className="font-serif text-xl font-bold tracking-tight text-[#1d242b]">K-Scene</span>
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-[#69727b] sm:inline">
            Ingredient Intelligence
          </span>
        </Link>
        <nav aria-label="K-Scene" className="flex min-w-0 items-center gap-0.5 overflow-x-auto text-[13px] font-semibold text-[#4b535b] no-scrollbar">
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap px-2 py-1.5 transition-colors hover:text-[#1d242b] ${
                i >= 3 ? "hidden sm:inline-block" : ""
              } ${active === l.href ? "text-[#1d242b] underline decoration-2 underline-offset-8" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SceneFooter() {
  return (
    <footer className="mt-20 border-t border-[#e6e8e9] bg-[#fafbfb]">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="font-serif text-lg font-bold text-[#1d242b]">K-Scene</p>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#69727b]">
              Ingredient and regulatory reading for K-beauty shoppers and sellers. A reference snapshot, not legal
              advice: confirm every claim with the official annexes and the label in your hand.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-[#4b535b]">
            <Link href="/lab" className="hover:text-[#1d242b]">Ingredient Lab</Link>
            <Link href="/soogood" className="hover:text-[#1d242b]">SooGood</Link>
            <Link href="/glow" className="hover:text-[#1d242b]">K-Glow</Link>
            <Link href="/spots" className="hover:text-[#1d242b]">K-Spots</Link>
          </nav>
        </div>
        <p className="mt-6 text-[11px] leading-relaxed text-[#8a929a]">
          Regulatory sources: EUR-Lex consolidated Cosmetics Regulation (EC) 1223/2009 · Commission Regulation (EU)
          2024/996 · FDA OTC sunscreen monograph (21 CFR 352) · FDA MoCRA (2022). Product INCI lists are label snapshots
          with the date shown on each report. Retail prices are indicative samples for layout; confirm at the retailer.
        </p>
      </div>
    </footer>
  );
}
