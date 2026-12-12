import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { SceneHeader, SceneFooter } from "@/components/lab/SceneHeader";
import { VerdictBadge, StatusChip } from "@/components/lab/VerdictBadge";
import { ClipTimeline } from "@/components/lab/ClipTimeline";
import { LAB_PRODUCTS, productBySlug } from "@/lib/lab/products";
import { analyzeInci } from "@/lib/lab/analyze";
import { findIngredient } from "@/lib/lab/ingredients";

export function generateStaticParams() {
  return LAB_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = productBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.brand} ${product.name} — EU/US reading`,
    description: product.summary.slice(0, 155),
    alternates: { canonical: `/lab/product/${product.slug}/` },
  };
}

export default function ProductReport({ params }: { params: { slug: string } }) {
  const product = productBySlug(params.slug);
  if (!product) notFound();

  const analysis = analyzeInci(product.inci.join(", "), { spfClaim: product.claims.spfClaim });
  const cheapest = Math.min(...product.offers.map((o) => o.priceUsd));
  const others = LAB_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-[#1d242b]">
      <SceneHeader active="/lab" />
      <main className="mx-auto max-w-5xl px-5 py-10">
        <nav aria-label="Breadcrumb" className="text-xs text-[#8a929a]">
          <Link href="/lab" className="underline decoration-[#dfe3e6] underline-offset-2 hover:decoration-[#1d242b]">Ingredient Lab</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span>{product.category}</span>
        </nav>

        <header className="mt-5 border-b-[3px] border-[#1d242b] pb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b3261e]">{product.brand} · {product.category}</p>
          <h1 className="mt-3 max-w-3xl font-serif text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl">
            {product.name}
          </h1>
          <p lang="ko" className="ko-text mt-1.5 text-base text-[#69727b]">
            {product.nameKo}
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#69727b]">
            <span>{product.size}</span>
            <span>${product.priceUsd} typical</span>
            <span>{product.claims.spfClaim ? "SPF claim on the label" : "No SPF claim"}</span>
            <span>{product.claims.fragranceFree ? "Fragrance-free" : "Contains fragrance"}</span>
            <span>{product.claims.vegan ? "Vegan claim" : product.claims.vegan === false ? "" : "No vegan claim"}</span>
          </p>
        </header>

        <section className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <VerdictBadge region="EU" verdict={analysis.eu.verdict} headline={analysis.eu.headline} detail={analysis.eu.detail} />
            <VerdictBadge region="US" verdict={analysis.us.verdict} headline={analysis.us.headline} detail={analysis.us.detail} />
          </div>
          <p className="mt-4 text-base leading-relaxed text-[#4b535b]">{product.summary}</p>
        </section>

        {analysis.findings.length > 0 && (
          <section aria-labelledby="findings-title" className="mt-10">
            <h2 id="findings-title" className="border-t-2 border-[#1d242b] pt-4 font-serif text-2xl font-bold">
              What decides the reading
            </h2>
            <ul className="mt-4 space-y-3">
              {analysis.findings.map((f) => (
                <li
                  key={f.title}
                  className={`border-l-2 pl-3 ${
                    f.severity === "stop" ? "border-[#b3261e]" : f.severity === "check" ? "border-[#b07d18]" : "border-[#a9b0b6]"
                  }`}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8a929a]">{f.region} · {f.severity}</p>
                  <p className="text-sm font-bold">{f.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#4b535b]">{f.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="buy-title" className="mt-10">
          <h2 id="buy-title" className="border-t-2 border-[#1d242b] pt-4 font-serif text-2xl font-bold">
            Where to buy
          </h2>
          <p className="mt-1 text-xs text-[#8a929a]">
            Indicative retail snapshot, December 2026. Prices and shipping are a layout sample — confirm at the retailer.
            Each link opens that retailer&rsquo;s search for the product.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#1d242b] text-[10px] font-bold uppercase tracking-[0.1em] text-[#69727b]">
                  <th className="py-2 pr-4">Retailer</th>
                  <th className="py-2 pr-4">Ships to</th>
                  <th className="py-2 pr-4 text-right">Indicative</th>
                  <th className="py-2 pr-4">Delivery</th>
                  <th className="py-2 pr-4">Duty / tax</th>
                  <th className="py-2 text-right">Open</th>
                </tr>
              </thead>
              <tbody>
                {product.offers.map((o) => (
                  <tr key={o.retailer} className="border-b border-[#eef0f1]">
                    <td className="py-2.5 pr-4 font-semibold">
                      {o.retailer}
                      {o.priceUsd === cheapest && (
                        <span className="ml-2 border border-[#bfe0c6] bg-[#f2f8f3] px-1 py-0.5 text-[10px] font-bold text-[#17532a]">
                          lowest shown
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 pr-4">{o.region === "Global" ? "US · EU" : o.region}</td>
                    <td className="py-2.5 pr-4 text-right tabular-nums">${o.priceUsd}</td>
                    <td className="py-2.5 pr-4 text-xs text-[#4b535b]">{o.shipping}</td>
                    <td className="py-2.5 pr-4 text-xs text-[#4b535b]">{o.duty}</td>
                    <td className="py-2.5 text-right">
                      <a
                        href={o.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow sponsored"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#b3261e] hover:underline underline-offset-4"
                      >
                        Search <ExternalLink className="h-3 w-3" strokeWidth={2} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-[#8a929a]">
            Regulatory note for the order: {analysis.eu.verdict === "stop" ? "the EU reading blocks this listing" : "the EU allows it within the limits above"}
            {"; "}
            {analysis.us.verdict === "stop"
              ? "the US reading blocks an SPF sale — an imported order for personal use is a different route from a US retail listing."
              : "the US allows the cosmetic route with the conditions above."}
          </p>
        </section>

        <div className="mt-10">
          <ClipTimeline product={product} />
        </div>

        <section aria-labelledby="inci-title" className="mt-10">
          <h2 id="inci-title" className="border-t-2 border-[#1d242b] pt-4 font-serif text-2xl font-bold">
            The list, in label order
          </h2>
          <p className="mt-1 text-xs text-[#8a929a]">{product.inciNote}</p>
          <ol className="mt-4 divide-y divide-[#eef0f1] border-y border-[#eef0f1]">
            {analysis.parsed.map((listed, index) => {
              const hit = findIngredient(listed.replace(/\(nano\)/gi, "").trim());
              return (
                <li key={`${listed}-${index}`} className="flex flex-wrap items-center gap-2 py-1.5">
                  <span className="w-6 shrink-0 text-right text-[10px] tabular-nums text-[#a9b0b6]">{index + 1}</span>
                  {hit ? (
                    <Link href={`/lab/ingredient/${hit.slug}`} className="text-sm font-semibold underline decoration-[#e6e8e9] underline-offset-2 hover:decoration-[#1d242b]">
                      {listed}
                    </Link>
                  ) : (
                    <span className="text-sm text-[#4b535b]">{listed}</span>
                  )}
                  {hit && (
                    <span className="ml-auto flex gap-1">
                      <StatusChip status={hit.eu.status} />
                      <StatusChip status={hit.us.status} />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
          <p className="mt-3 text-[11px] leading-relaxed text-[#8a929a]">
            Ingredients not linked are outside this reference set; their absence from a status chip is not a clearance.
          </p>
        </section>

        <section className="mt-12 border-t border-[#e6e8e9] pt-6">
          <h2 className="text-sm font-bold">More reports</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/lab/product/${p.slug}`} className="block border border-[#dfe3e6] p-3 hover:border-[#1d242b]">
                  <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#8a929a]">{p.brand}</span>
                  <span className="mt-0.5 block text-sm font-semibold leading-snug">{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SceneFooter />
    </div>
  );
}
