import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SceneHeader, SceneFooter } from "@/components/lab/SceneHeader";
import { InciScanner } from "@/components/lab/InciScanner";
import { IngredientIndex } from "@/components/lab/IngredientIndex";
import { VerdictBadge } from "@/components/lab/VerdictBadge";
import { LAB_PRODUCTS } from "@/lib/lab/products";
import { analyzeInci } from "@/lib/lab/analyze";

export const metadata: Metadata = {
  title: "Ingredient Lab — EU vs US reading",
  description:
    "Scan a cosmetic INCI list for EU Cosmetics Regulation and US FDA status, read product reports for popular K-beauty formulas, and browse the ingredient index.",
  alternates: { canonical: "/lab/" },
};

export default function LabPage() {
  return (
    <div className="min-h-screen bg-white text-[#1d242b]">
      <SceneHeader active="/lab" />
      <main className="mx-auto max-w-6xl px-5 py-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b3261e]">The Lab</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
          A cosmetic, read twice.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4b535b]">
          The same jar is a cosmetic in the EU and, when it carries SPF, a drug in the US. Paste a list or open a report to
          see which substances decide the difference — and where the product is actually sold.
        </p>

        <div className="mt-7">
          <InciScanner />
        </div>

        <section id="products" className="mt-14 scroll-mt-20">
          <div className="border-t-2 border-[#1d242b] pt-4">
            <h2 className="font-serif text-2xl font-bold">Product reports</h2>
            <p className="mt-1 text-xs text-[#69727b]">
              INCI snapshots with the date on each report, the regulatory reading, retail matching and a clip storyboard.
            </p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {LAB_PRODUCTS.map((p) => {
              const a = analyzeInci(p.inci.join(", "), { spfClaim: p.claims.spfClaim });
              return (
                <article key={p.slug} className="border border-[#dfe3e6] bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8a929a]">{p.brand}</p>
                      <h3 className="mt-1 font-serif text-xl font-bold leading-snug">
                        <Link href={`/lab/product/${p.slug}`} className="hover:underline underline-offset-4">
                          {p.name}
                        </Link>
                      </h3>
                      <p className="mt-0.5 text-xs text-[#69727b]">
                        {p.category} · {p.size} · ${p.priceUsd}
                      </p>
                    </div>
                    <span className="border border-[#cfd5da] px-1.5 py-0.5 text-[10px] font-bold text-[#4b535b]">
                      {p.claims.spfClaim ? "SPF claim" : "Cosmetic"}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#4b535b]">{p.summary}</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    <VerdictBadge region="EU" verdict={a.eu.verdict} headline={a.eu.headline} />
                    <VerdictBadge region="US" verdict={a.us.verdict} headline={a.us.headline} />
                  </div>
                  <Link href={`/lab/product/${p.slug}`} className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#b3261e] hover:underline underline-offset-4">
                    Full report, offers and clip <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        <div className="mt-14">
          <IngredientIndex />
        </div>

        <p className="mt-10 border-t border-[#e6e8e9] pt-5 text-[11px] leading-relaxed text-[#8a929a]">
          Reference snapshot, December 2026. A maximum percentage is stated against the formulation amount, which an INCI
          list does not print; the reading therefore flags restricted substances instead of clearing them. Not legal
          advice — verify with EUR-Lex, the FDA and the label in your hand.
        </p>
      </main>
      <SceneFooter />
    </div>
  );
}
