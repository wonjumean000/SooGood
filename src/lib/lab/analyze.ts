/**
 * INCI analyzer: turns a pasted ingredient list into an EU / US reading.
 *
 * Pure functions only, so the same result appears on the server-rendered
 * report, in the browser scanner and in a test. The analyzer never infers an
 * amount: an INCI list is ordered but unlabelled, so a restricted ingredient
 * becomes "restricted — verify the amount", never "compliant".
 */
import { findIngredient, type LabIngredient } from "./ingredients";

export type Verdict = "ok" | "check" | "stop";

export interface Finding {
  severity: "stop" | "check" | "info";
  region: "EU" | "US" | "Both";
  title: string;
  detail: string;
  inci?: string[];
}

export interface MatchedIngredient {
  listed: string;
  ingredient: LabIngredient;
  nano: boolean;
}

export interface Analysis {
  parsed: string[];
  matched: MatchedIngredient[];
  unknown: string[];
  findings: Finding[];
  fragranceAllergens: string[];
  eu: { verdict: Verdict; headline: string; detail: string };
  us: { verdict: Verdict; headline: string; detail: string };
  stats: {
    total: number;
    matched: number;
    euRestricted: number;
    euProhibited: number;
    usNonApprovedFilters: number;
  };
}

const SPLIT = /[,;\n•·]+/;

/** Splits a pasted list into ingredient names, dropping label furniture. */
export function parseInci(text: string): string[] {
  return text
    .replace(/^\s*ingredients?\s*[:\-]\s*/i, "")
    .split(SPLIT)
    .map((part) =>
      part
        .replace(/\(nano\)/gi, "")
        .replace(/\b\d+(?:\.\d+)?\s*%/g, "")
        .replace(/^\s*[*-]\s*/, "")
        .trim(),
    )
    .filter((part) => part.length > 1 && part.length < 120 && /[a-z]/i.test(part));
}

function matchOne(listed: string): { ingredient?: LabIngredient; nano: boolean } {
  const nano = /\(nano\)/i.test(listed);
  const clean = listed.replace(/\(nano\)/gi, "").trim();
  let hit = findIngredient(clean);
  if (!hit) {
    // "Coco-Caprylate/Caprate" style names and trailing qualifiers.
    const slash = clean.split("/")[0].trim();
    if (slash && slash !== clean) hit = findIngredient(slash);
  }
  return { ingredient: hit, nano };
}

export function analyzeInci(text: string, opts: { spfClaim?: boolean } = {}): Analysis {
  const parsed = parseInci(text);
  const matched: MatchedIngredient[] = [];
  const unknown: string[] = [];
  for (const listed of parsed) {
    const { ingredient, nano } = matchOne(listed);
    if (ingredient) matched.push({ listed, ingredient, nano });
    else unknown.push(listed);
  }

  const unique = new Map<string, MatchedIngredient>();
  for (const m of matched) if (!unique.has(m.ingredient.slug)) unique.set(m.ingredient.slug, m);
  const hits = [...unique.values()];
  const bySlug = (slug: string) => hits.find((h) => h.ingredient.slug === slug);

  const findings: Finding[] = [];

  const euProhibited = hits.filter((h) => h.ingredient.eu.status === "prohibited");
  const usProhibited = hits.filter((h) => h.ingredient.us.status === "prohibited");
  const euRestricted = hits.filter((h) => h.ingredient.eu.status === "restricted");
  const nonUsFilters = hits.filter((h) => h.ingredient.us.status === "not-approved-uv");
  const usOtc = hits.filter((h) => h.ingredient.us.status === "otc-active");
  const fragranceAllergens = hits
    .filter((h) => h.ingredient.flags?.includes("fragrance-allergen"))
    .map((h) => h.ingredient.inci);
  const nano = hits.filter((h) => h.nano || h.ingredient.flags?.includes("nanomaterial"));

  if (euProhibited.length) {
    findings.push({
      severity: "stop",
      region: "EU",
      title: "Not permitted in the EU",
      detail: `Prohibited substances in the list: ${euProhibited.map((h) => h.ingredient.inci).join(", ")}. A cosmetic containing them cannot be placed on the EU market, at any concentration.`,
      inci: euProhibited.map((h) => h.ingredient.slug),
    });
  }
  if (usProhibited.length) {
    findings.push({
      severity: "stop",
      region: "US",
      title: "Not permitted in US cosmetics",
      detail: `Prohibited substances in the list: ${usProhibited.map((h) => h.ingredient.inci).join(", ")}.`,
      inci: usProhibited.map((h) => h.ingredient.slug),
    });
  }
  if (nonUsFilters.length) {
    findings.push({
      severity: opts.spfClaim ? "stop" : "check",
      region: "US",
      title: opts.spfClaim ? "Cannot be sold as a US sunscreen" : "UV filter outside the FDA monograph",
      detail: `${nonUsFilters.map((h) => h.ingredient.inci).join(", ")} ${nonUsFilters.length === 1 ? "is" : "are"} not in the FDA sunscreen monograph. ${
        opts.spfClaim
          ? "With an SPF claim this is an unapproved new drug in the US: it can be imported for personal use but not sold as sunscreen. Without an SPF claim it can be sold as a cosmetic, which is how K-beauty sunscreens reach US shelves as 'moisturisers'."
          : "Keep any SPF or UV-protection claim off the US listing; as a cosmetic without that claim it is not a drug."
      }`,
      inci: nonUsFilters.map((h) => h.ingredient.slug),
    });
  }
  if (euRestricted.length) {
    findings.push({
      severity: "check",
      region: "EU",
      title: "EU-restricted ingredients — the amount decides",
      detail: euRestricted
        .map((h) => `${h.ingredient.inci}: ${h.ingredient.eu.max ?? "see Annex III"} (${h.ingredient.eu.annex ?? "Annex III"})`)
        .join(" · ") + ". An INCI list does not print percentages, so confirm the formulation before treating this as compliant.",
      inci: euRestricted.map((h) => h.ingredient.slug),
    });
  }
  if (opts.spfClaim && usOtc.length) {
    findings.push({
      severity: "info",
      region: "US",
      title: "US route: OTC drug, not cosmetic",
      detail: `${usOtc.map((h) => h.ingredient.inci).join(", ")} are Category I OTC sunscreen actives. A US sunscreen needs a Drug Facts panel, an FDA-registered facility and a product listing under MoCRA.`,
      inci: usOtc.map((h) => h.ingredient.slug),
    });
  }
  if (bySlug("salicylic-acid") && !opts.spfClaim) {
    findings.push({
      severity: "check",
      region: "US",
      title: "BHA changes the US category",
      detail: "Salicylic acid is an OTC acne active at 0.5–2% in the US. An acne claim (or 'treats breakouts') makes the product a drug and requires a Drug Facts panel; a cosmetic texture claim does not.",
      inci: ["salicylic-acid"],
    });
  }
  if (fragranceAllergens.length) {
    findings.push({
      severity: "check",
      region: "Both",
      title: "Fragrance allergens need naming",
      detail: `EU: ${fragranceAllergens.join(", ")} must be named on the label above 0.001% in a leave-on (0.01% rinse-off). US: federal rules do not require it, but California's SB 258 requires fragrance-allergen disclosure from 2025.`,
      inci: hits.filter((h) => h.ingredient.flags?.includes("fragrance-allergen")).map((h) => h.ingredient.slug),
    });
  }
  if (bySlug("fragrance") && opts.spfClaim) {
    findings.push({
      severity: "info",
      region: "Both",
      title: "Fragrance in a sunscreen",
      detail: "Allowed, but fragrance raises the sensitisation risk a sunscreen is specifically judged on; many EU and US reviewers ask for it to be removed.",
      inci: ["fragrance"],
    });
  }
  if (nano.length) {
    findings.push({
      severity: "info",
      region: "EU",
      title: "Nanomaterial labelling",
      detail: `EU: ${nano.map((h) => h.ingredient.inci).join(", ")} in nano form must be labelled "[nano]" and are not allowed in spray products that could reach the lungs.`,
      inci: nano.map((h) => h.ingredient.slug),
    });
  }
  if (bySlug("snail-secretion")) {
    findings.push({
      severity: "info",
      region: "Both",
      title: "Vegan claim blocked",
      detail: "Snail secretion filtrate is animal-derived: a 'vegan' claim cannot be made in either market, whatever the rest of the formula.",
      inci: ["snail-secretion"],
    });
  }

  const euStop = euProhibited.length > 0;
  // A filter outside the US monograph is still an ordinary EU Annex VI filter,
  // so it must not make the EU reading conditional.
  const euCheck = euRestricted.length > 0;
  const usStop = usProhibited.length > 0 || (opts.spfClaim === true && nonUsFilters.length > 0);
  const usCheck = euRestricted.length > 0 || usOtc.length > 0 || nonUsFilters.length > 0;

  const verdict = (stop: boolean, check: boolean): Verdict => (stop ? "stop" : check ? "check" : "ok");

  return {
    parsed,
    matched,
    unknown,
    findings,
    fragranceAllergens,
    eu: {
      verdict: verdict(euStop, euCheck),
      headline: euStop
        ? "Not permitted as listed"
        : euCheck
          ? "Permitted only within EU limits"
          : "No EU restriction in the analysed list",
      detail: euStop
        ? "A prohibited substance appears in the list. Remove it before any EU placement."
        : euCheck
          ? "Restricted substances or non-EU filters appear; the amount and the label decide compliance."
          : "Every matched ingredient is permitted in EU cosmetics. Unknown ingredients are listed separately.",
    },
    us: {
      verdict: verdict(usStop, usCheck),
      headline: usStop
        ? opts.spfClaim
          ? "Cannot be sold as a US drug/sunscreen"
          : "Contains a prohibited substance"
        : usCheck
          ? "Cosmetic route, with conditions"
          : "No US restriction in the analysed list",
      detail: usStop
        ? "With an SPF claim the formula is an unapproved new drug in the US; without one, keep the SPF claim off the listing."
        : usCheck
          ? "OTC actives or restricted ingredients carry labelling and claim conditions."
          : "Every matched ingredient is permitted in US cosmetics.",
    },
    stats: {
      total: parsed.length,
      matched: hits.length,
      euRestricted: euRestricted.length,
      euProhibited: euProhibited.length,
      usNonApprovedFilters: nonUsFilters.length,
    },
  };
}

export const EXAMPLE_LISTS = [
  {
    label: "K-beauty chemical sunscreen",
    inci: "Water, Oryza Sativa Extract, Dibutyl Adipate, Propanediol, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Ethylhexyl Triazone, Methylene Bis-Benzotriazolyl Tetramethylbutylphenol (Nano), Niacinamide, Glycerin, Diethylhexyl Butamido Triazone, Phenoxyethanol",
    spfClaim: true,
  },
  {
    label: "Banned whitening cream",
    inci: "Water, Mineral Oil, Hydroquinone, Cetearyl Alcohol, Mercury, Parfum, Phenoxyethanol",
    spfClaim: false,
  },
  {
    label: "Acid toner",
    inci: "Water, Butylene Glycol, Glycolic Acid, Lactobionic Acid, Salicylic Acid, Niacinamide, Panthenol, Phenoxyethanol",
    spfClaim: false,
  },
  {
    label: "US-monograph sunscreen",
    inci: "Water, Zinc Oxide, Octocrylene, Homosalate, Avobenzone, Glycerin, Tocopherol, Phenoxyethanol",
    spfClaim: true,
  },
];
