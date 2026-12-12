import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SceneHeader, SceneFooter } from "@/components/lab/SceneHeader";
import { StatusChip } from "@/components/lab/VerdictBadge";
import { INGREDIENTS, ingredientBySlug } from "@/lib/lab/ingredients";
import { LAB_PRODUCTS } from "@/lib/lab/products";

export function generateStaticParams() {
  return INGREDIENTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const ing = ingredientBySlug(params.slug);
  if (!ing) return {};
  return {
    title: `${ing.inci} (${ing.ko}) — EU & US status`,
    description: `${ing.inci}: ${ing.fn}. EU: ${ing.eu.status}${ing.eu.max ? ` (${ing.eu.max})` : ""}. US: ${ing.us.status}.`,
    alternates: { canonical: `/lab/ingredient/${ing.slug}/` },
  };
}

export default function IngredientPage({ params }: { params: { slug: string } }) {
  const ing = ingredientBySlug(params.slug);
  if (!ing) notFound();

  const usedIn = LAB_PRODUCTS.filter((p) =>
    p.inci.some((line) => {
      const clean = line.replace(/\(nano\)/gi, "").toLowerCase();
      return clean === ing.inci.toLowerCase() || (ing.aliases ?? []).some((a) => a.toLowerCase() === clean);
    }),
  );

  return (
    <div className="min-h-screen bg-white text-[#1d242b]">
      <SceneHeader active="/lab" />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <nav aria-label="Breadcrumb" className="text-xs text-[#8a929a]">
          <Link href="/lab" className="underline decoration-[#dfe3e6] underline-offset-2 hover:decoration-[#1d242b]">Ingredient Lab</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span>Ingredient</span>
        </nav>

        <header className="mt-5 border-b-[3px] border-[#1d242b] pb-5">
          <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{ing.inci}</h1>
          <p lang="ko" className="ko-text mt-1 text-lg text-[#69727b]">{ing.ko}</p>
          <p className="mt-2 text-sm text-[#4b535b]">{ing.fn}</p>
          {ing.aliases && ing.aliases.length > 0 && (
            <p className="mt-1 text-xs text-[#8a929a]">Also listed as: {ing.aliases.join(", ")}</p>
          )}
        </header>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <section className="border border-[#dfe3e6] p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold">European Union</h2>
              <StatusChip status={ing.eu.status} />
            </div>
            {ing.eu.max && <p className="mt-2 text-sm font-semibold">Limit: {ing.eu.max}</p>}
            {ing.eu.annex && <p className="text-[11px] uppercase tracking-wide text-[#8a929a]">Annex {ing.eu.annex}</p>}
            <p className="mt-2 text-sm leading-relaxed text-[#4b535b]">{ing.eu.note}</p>
          </section>
          <section className="border border-[#dfe3e6] p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold">United States</h2>
              <StatusChip status={ing.us.status} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#4b535b]">{ing.us.note}</p>
          </section>
        </div>

        {ing.flags && ing.flags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {ing.flags.map((f) => (
              <li key={f} className="border border-[#cfd5da] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#4b535b]">
                {f.replace(/-/g, " ")}
              </li>
            ))}
          </ul>
        )}

        {usedIn.length > 0 && (
          <section className="mt-10">
            <h2 className="border-t-2 border-[#1d242b] pt-4 font-serif text-2xl font-bold">In the reports</h2>
            <ul className="mt-3 divide-y divide-[#eef0f1] border-y border-[#eef0f1]">
              {usedIn.map((p) => (
                <li key={p.slug} className="py-2.5">
                  <Link href={`/lab/product/${p.slug}`} className="font-semibold hover:underline underline-offset-4">
                    {p.brand} {p.name}
                  </Link>
                  <span className="ml-2 text-xs text-[#8a929a]">{p.category}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-10 border border-[#dfe3e6] bg-[#fafbfb] p-4 text-[11px] leading-relaxed text-[#69727b]">
          Snapshot December 2026 against the consolidated EU Cosmetics Regulation and the FDA monograph. This is a
          reference note, not a legal opinion; the amount in a formula and the claims on the pack decide compliance.
        </div>
      </main>
      <SceneFooter />
    </div>
  );
}
