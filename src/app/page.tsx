import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, FlaskConical, ScanLine, Globe2 } from "lucide-react";
import { SceneHeader, SceneFooter } from "@/components/lab/SceneHeader";
import { InciScanner } from "@/components/lab/InciScanner";
import { VerdictBadge } from "@/components/lab/VerdictBadge";
import { LAB_PRODUCTS } from "@/lib/lab/products";
import { analyzeInci } from "@/lib/lab/analyze";

export const metadata: Metadata = {
  title: "K-Scene — Read the label for both markets",
  description:
    "K-beauty ingredient and regulatory intelligence for US and EU shoppers and sellers: INCI scanner, EU CosIng vs US FDA reading, product reports and retail matching.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const reports = LAB_PRODUCTS.map((p) => ({ product: p, analysis: analyzeInci(p.inci.join(", "), { spfClaim: p.claims.spfClaim }) }));

  return (
    <div className="min-h-screen bg-white text-[#1d242b]">
      <SceneHeader active="/" />

      <main>
        {/* Hero */}
        <section className="border-b border-[#e6e8e9]">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b3261e]">K-Scene · Ingredient Intelligence</p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-[1.12] tracking-tight sm:text-6xl">
              The label, read for both markets.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4b535b] sm:text-lg">
              A Korean sunscreen can be ordinary in Seoul, legal in Paris and unsellable as sunscreen in New York — because
              the filters approved on each side of the Atlantic are different lists. Paste an INCI list and see which
              substances decide it, what each market requires, and where to actually buy the product.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#scanner" className="inline-flex items-center gap-2 bg-[#1d242b] px-5 py-3 text-sm font-bold text-white hover:bg-[#333d46]">
                <ScanLine className="h-4 w-4" strokeWidth={2} /> Scan an ingredient list
              </Link>
              <Link href="#reports" className="inline-flex items-center gap-2 border border-[#cfd5da] px-5 py-3 text-sm font-bold text-[#1d242b] hover:border-[#1d242b]">
                See product reports <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>

            <dl className="mt-10 grid max-w-3xl grid-cols-3 gap-5 border-t border-[#eef0f1] pt-6">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8a929a]">EU filter list</dt>
                <dd className="mt-1 font-serif text-2xl font-bold tabular-nums">~30</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8a929a]">US monograph</dt>
                <dd className="mt-1 font-serif text-2xl font-bold tabular-nums">16</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8a929a]">Reports</dt>
                <dd className="mt-1 font-serif text-2xl font-bold tabular-nums">{LAB_PRODUCTS.length}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Scanner */}
        <section id="scanner" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#69727b]">The scanner</p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight">Two answers for one list</h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#8a929a]">
              It does not predict a percentage. A restricted ingredient reads as &ldquo;restricted — verify the amount&rdquo;,
              because an INCI list is ordered but unlabelled.
            </p>
          </div>
          <div className="mt-5">
            <InciScanner />
          </div>
        </section>

        {/* Product reports */}
        <section id="reports" className="border-t border-[#e6e8e9] bg-[#fafbfb]">
          <div className="mx-auto max-w-6xl scroll-mt-20 px-5 py-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#69727b]">Product reports</p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight">Formulas people ask about</h2>
              </div>
              <Link href="/lab#products" className="text-xs font-bold text-[#1d242b] underline decoration-[#cfd5da] underline-offset-4 hover:decoration-[#1d242b]">
                All reports in the lab →
              </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reports.map(({ product, analysis }) => (
                <article key={product.slug} className="flex flex-col border border-[#dfe3e6] bg-white">
                  <div className="flex items-start justify-between gap-3 border-b border-[#eef0f1] p-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8a929a]">{product.brand}</p>
                      <h3 className="mt-1 font-serif text-lg font-bold leading-snug">
                        <Link href={`/lab/product/${product.slug}`} className="hover:underline underline-offset-4">
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-0.5 text-xs text-[#69727b]">
                        {product.category} · {product.size} · ${product.priceUsd}
                      </p>
                    </div>
                    <span className="border border-[#cfd5da] px-1.5 py-0.5 text-[10px] font-bold text-[#4b535b]">{product.claims.spfClaim ? "SPF" : "Cosmetic"}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-px bg-[#eef0f1]">
                    <div className="bg-white p-3">
                      <VerdictBadge region="EU" verdict={analysis.eu.verdict} headline={analysis.eu.headline} />
                    </div>
                    <div className="bg-white p-3">
                      <VerdictBadge region="US" verdict={analysis.us.verdict} headline={analysis.us.headline} />
                    </div>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-2 p-4 pt-3">
                    <p className="text-[11px] text-[#8a929a]">{analysis.stats.matched} ingredients matched</p>
                    <Link href={`/lab/product/${product.slug}`} className="inline-flex items-center gap-1 text-xs font-bold text-[#b3261e] hover:underline underline-offset-4">
                      Open report <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How the reading works */}
        <section className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="font-serif text-3xl font-bold tracking-tight">How the reading works</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            <div className="border-t-2 border-[#1d242b] pt-4">
              <FlaskConical className="h-5 w-5 text-[#b3261e]" strokeWidth={1.75} />
              <h3 className="mt-3 text-sm font-bold">Ingredient before claim</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4b535b]">
                Cosmetics are regulated ingredient by ingredient. The scanner names the ones whose status changes between
                the EU Cosmetics Regulation and the US FDA rules, and keeps unknown ingredients visible instead of guessing.
              </p>
            </div>
            <div className="border-t-2 border-[#1d242b] pt-4">
              <Globe2 className="h-5 w-5 text-[#b3261e]" strokeWidth={1.75} />
              <h3 className="mt-3 text-sm font-bold">A filter is a legal category</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4b535b]">
                In the US a sunscreen is a drug; in the EU it is a cosmetic whose filters must be on Annex VI. That is why
                the newest Korean sunscreens are sold in the US as moisturisers with the SPF claim removed.
              </p>
            </div>
            <div className="border-t-2 border-[#1d242b] pt-4">
              <ShieldCheck className="h-5 w-5 text-[#b3261e]" strokeWidth={1.75} />
              <h3 className="mt-3 text-sm font-bold">What this is not</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4b535b]">
                Not legal advice, not a safety verdict and not a lab test. It is a reading aid built on public annexes, with
                the source and the snapshot date on every page so you can check it yourself.
              </p>
            </div>
          </div>

          <div className="mt-10 border border-[#dfe3e6] bg-[#fafbfb] p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#69727b]">Primary sources</p>
            <ul className="mt-2 grid gap-2 text-xs text-[#4b535b] sm:grid-cols-2">
              <li>
                <a className="underline decoration-[#cfd5da] underline-offset-2 hover:decoration-[#1d242b]" href="https://eur-lex.europa.eu/eli/reg/2009/1223/oj" target="_blank" rel="noopener noreferrer">
                  Regulation (EC) No 1223/2009 — consolidated annexes (EUR-Lex)
                </a>
              </li>
              <li>
                <a className="underline decoration-[#cfd5da] underline-offset-2 hover:decoration-[#1d242b]" href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R0996" target="_blank" rel="noopener noreferrer">
                  Commission Regulation (EU) 2024/996 — vitamin A, arbutin, endocrine disruptors
                </a>
              </li>
              <li>
                <a className="underline decoration-[#cfd5da] underline-offset-2 hover:decoration-[#1d242b]" href="https://www.ecfr.gov/current/title-21/chapter-I/subchapter-D/part-352" target="_blank" rel="noopener noreferrer">
                  21 CFR 352 — US OTC sunscreen monograph
                </a>
              </li>
              <li>
                <a className="underline decoration-[#cfd5da] underline-offset-2 hover:decoration-[#1d242b]" href="https://www.fda.gov/cosmetics/cosmetics-laws-regulations/modernization-cosmetics-regulation-act-2022-mocra" target="_blank" rel="noopener noreferrer">
                  FDA — Modernization of Cosmetics Regulation Act (MoCRA)
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* Corners */}
        <section className="border-t border-[#e6e8e9] bg-[#fafbfb]">
          <div className="mx-auto grid max-w-6xl gap-px bg-[#e6e8e9] px-0 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/soogood", title: "SooGood", line: "Korean recipes, decoded into a shopping list." },
              { href: "/glow", title: "K-Glow", line: "Cult skincare and the routine around it." },
              { href: "/spots", title: "K-Spots", line: "Seoul, by subway exit and hour." },
              { href: "/combos", title: "K-Combos", line: "Convenience-store combinations, ranked." },
            ].map((c) => (
              <Link key={c.href} href={c.href} className="group bg-white p-6 hover:bg-[#fdfdfd]">
                <p className="font-serif text-xl font-bold">{c.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#69727b]">{c.line}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold text-[#b3261e]">
                  Open <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SceneFooter />
    </div>
  );
}
