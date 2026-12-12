/**
 * Ingredient regulatory reference for the K-Scene Ingredient Lab.
 *
 * SNAPSHOT — checked December 2026 against:
 *  - EU Cosmetics Regulation (EC) No 1223/2009, consolidated Annexes II/III/VI
 *    (EUR-Lex), including Commission Regulation (EU) 2024/996 (vitamin A,
 *    alpha-arbutin, endocrine disruptors).
 *  - US FDA: OTC sunscreen monograph (21 CFR 352) and MoCRA (FD&C Act
 *    §§ 604–613), plus FDA's cosmetic ingredient prohibition list.
 *
 * It is an information aid for shoppers and sellers, not a legal opinion.
 * A maximum percentage is only meaningful against the formulation's actual
 * amount, which an INCI list does not print; the analyzer therefore reports
 * "restricted — verify the amount" rather than a compliance verdict.
 */

export type EuStatus = "allowed" | "restricted" | "prohibited" | "uv-filter";
export type UsStatus = "allowed" | "restricted" | "otc-active" | "prohibited" | "not-approved-uv";

export interface LabIngredient {
  slug: string;
  inci: string;
  aliases?: string[];
  ko: string;
  fn: string;
  eu: { status: EuStatus; max?: string; note: string; annex?: string };
  us: { status: UsStatus; note: string };
  flags?: Array<"fragrance-allergen" | "preservative" | "nanomaterial" | "animal-derived" | "aha">;
}

export const INGREDIENTS: LabIngredient[] = [
  /* ------------------------------------------------------------ UV filters */
  {
    slug: "zinc-oxide",
    inci: "Zinc Oxide",
    ko: "징크옥사이드",
    fn: "Mineral UV filter (UVA/UVB)",
    eu: { status: "uv-filter", max: "25% (nano form: labelling rules)", note: "Annex VI UV filter. Nano form must be labelled '[nano]' and is not allowed in spray products that could expose the lungs.", annex: "VI/30" },
    us: { status: "otc-active", note: "Category I OTC sunscreen active (up to 25%)." },
    flags: ["nanomaterial"],
  },
  {
    slug: "titanium-dioxide",
    inci: "Titanium Dioxide",
    ko: "티타늄디옥사이드",
    fn: "Mineral UV filter / pigment",
    eu: { status: "uv-filter", max: "25%", note: "Annex VI UV filter. The nano form is not allowed in sprayable products. EU also classifies inhaled TiO2 as a carcinogen (powder handling).", annex: "VI/27" },
    us: { status: "otc-active", note: "Category I OTC sunscreen active (up to 25%)." },
    flags: ["nanomaterial"],
  },
  {
    slug: "bemotrizinol",
    inci: "Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine",
    aliases: ["Tinosorb S", "Bemotrizinol"],
    ko: "비모트리지놀 (티노소브 S)",
    fn: "Broad-spectrum organic UV filter",
    eu: { status: "uv-filter", max: "10%", note: "Annex VI UV filter; one of the most common broad-spectrum filters in Korean and European sunscreens.", annex: "VI/29" },
    us: { status: "not-approved-uv", note: "Not in the FDA sunscreen monograph. A US sunscreen using it is an unapproved drug; it appears in the US only in imported products sold as cosmetics without SPF claims." },
  },
  {
    slug: "tinosorb-m",
    inci: "Methylene Bis-Benzotriazolyl Tetramethylbutylphenol",
    aliases: ["Tinosorb M", "Bisoctrizole"],
    ko: "티노소브 M",
    fn: "Broad-spectrum UV filter (hybrid)",
    eu: { status: "uv-filter", max: "10%", note: "Annex VI UV filter; often used as the '(nano)' grade.", annex: "VI/28" },
    us: { status: "not-approved-uv", note: "Not in the FDA monograph." },
    flags: ["nanomaterial"],
  },
  {
    slug: "dhhb",
    inci: "Diethylamino Hydroxybenzoyl Hexyl Benzoate",
    aliases: ["DHHB", "Uvinul A Plus"],
    ko: "DHHB (유비눌 A 플러스)",
    fn: "UVA filter",
    eu: { status: "uv-filter", max: "10%", note: "Annex VI UVA filter; photostable.", annex: "VI/32" },
    us: { status: "not-approved-uv", note: "Not in the FDA monograph." },
  },
  {
    slug: "ethylhexyl-triazone",
    inci: "Ethylhexyl Triazone",
    aliases: ["Uvinul T 150", "Octyl Triazone"],
    ko: "에틸헥실트리아존",
    fn: "UVB filter",
    eu: { status: "uv-filter", max: "5%", note: "Annex VI UVB filter.", annex: "VI/31" },
    us: { status: "not-approved-uv", note: "Not in the FDA monograph." },
  },
  {
    slug: "uvasorb-heb",
    inci: "Diethylhexyl Butamido Triazone",
    aliases: ["Uvasorb HEB", "Iscotrizinol"],
    ko: "우바소브 HEB",
    fn: "UVB/UVA2 filter",
    eu: { status: "uv-filter", max: "10%", note: "Annex VI filter.", annex: "VI/33" },
    us: { status: "not-approved-uv", note: "Not in the FDA monograph." },
  },
  {
    slug: "oxybenzone",
    inci: "Benzophenone-3",
    aliases: ["Oxybenzone"],
    ko: "옥시벤존",
    fn: "UV filter",
    eu: { status: "restricted", max: "6%", note: "Annex VI allows 6%, but SCCS has flagged it for endocrine and allergenic potential and it is under review; some EU brands have removed it voluntarily.", annex: "VI/4" },
    us: { status: "otc-active", note: "OTC sunscreen active (6%)." },
  },
  {
    slug: "octocrylene",
    inci: "Octocrylene",
    ko: "옥토크릴렌",
    fn: "UVB filter / photostabiliser",
    eu: { status: "uv-filter", max: "10%", note: "Annex VI; must be purified of benzophenone above trace levels.", annex: "VI/10" },
    us: { status: "otc-active", note: "OTC sunscreen active (10%)." },
  },
  {
    slug: "homosalate",
    inci: "Homosalate",
    ko: "호모살레이트",
    fn: "UVB filter",
    eu: { status: "uv-filter", max: "7.34%", note: "Annex VI; reduced from 10% following the SCCS opinion.", annex: "VI/3" },
    us: { status: "otc-active", note: "OTC sunscreen active (15%)." },
  },
  {
    slug: "avobenzone",
    inci: "Butyl Methoxydibenzoylmethane",
    aliases: ["Avobenzone", "Parsol 1789"],
    ko: "아보벤존",
    fn: "UVA filter",
    eu: { status: "uv-filter", max: "5%", note: "Annex VI UVA filter; needs photostabilisers.", annex: "VI/8" },
    us: { status: "otc-active", note: "OTC sunscreen active (3%)." },
  },
  {
    slug: "octinoxate",
    inci: "Ethylhexyl Methoxycinnamate",
    aliases: ["Octinoxate", "OMC"],
    ko: "옥티녹세이트",
    fn: "UVB filter",
    eu: { status: "uv-filter", max: "10%", note: "Annex VI.", annex: "VI/12" },
    us: { status: "otc-active", note: "OTC sunscreen active (7.5%)." },
  },

  /* --------------------------------------------------------------- actives */
  {
    slug: "niacinamide",
    inci: "Niacinamide",
    ko: "나이아신아마이드",
    fn: "Brightening, barrier support",
    eu: { status: "allowed", note: "No concentration limit in the EU." },
    us: { status: "allowed", note: "Cosmetic ingredient; no monograph limit." },
  },
  {
    slug: "salicylic-acid",
    inci: "Salicylic Acid",
    aliases: ["BHA"],
    ko: "살리실산",
    fn: "Exfoliant, anti-acne",
    eu: { status: "restricted", max: "2% leave-on / 3% rinse-off", note: "Annex III. Not for children under 3 except shampoo. Above 2% in a leave-on product needs a medicinal route.", annex: "III/98" },
    us: { status: "otc-active", note: "OTC acne drug at 0.5–2%; above that it is a prescription/medical claim." },
    flags: ["aha"],
  },
  {
    slug: "glycolic-acid",
    inci: "Glycolic Acid",
    ko: "글리콜릭애씨드",
    fn: "AHA exfoliant",
    eu: { status: "restricted", max: "10% (pH ≥ 3.5)", note: "Annex III AHA rule: consumer products max 10%, pH 3.5 or above, and must carry a sun-protection warning.", annex: "III/3a" },
    us: { status: "allowed", note: "No federal limit; cosmetic claims only." },
    flags: ["aha"],
  },
  {
    slug: "lactic-acid",
    inci: "Lactic Acid",
    ko: "락틱애씨드",
    fn: "AHA exfoliant / pH adjuster",
    eu: { status: "restricted", max: "10% (pH ≥ 3.5) as an AHA", note: "Same AHA rule as glycolic acid when used for exfoliation.", annex: "III/3b" },
    us: { status: "allowed", note: "Cosmetic ingredient." },
    flags: ["aha"],
  },
  {
    slug: "retinol",
    inci: "Retinol",
    aliases: ["Vitamin A"],
    ko: "레티놀",
    fn: "Cell-communicating active",
    eu: { status: "restricted", max: "0.3% retinol equivalent (0.05% in body lotion)", note: "Annex III from 1 Nov 2025 for new products; mandatory warning 'Contains Vitamin A. Consider your daily intake before use'.", annex: "III/376" },
    us: { status: "restricted", note: "Cosmetic at low levels; no FDA monograph. Above cosmetic use it can become a drug claim." },
  },
  {
    slug: "retinyl-palmitate",
    inci: "Retinyl Palmitate",
    ko: "레티닐팔미테이트",
    fn: "Retinoid ester",
    eu: { status: "restricted", max: "0.3% retinol equivalent", note: "Same vitamin A entry as retinol (Annex III/376), with the vitamin A intake warning.", annex: "III/376" },
    us: { status: "allowed", note: "Cosmetic ingredient." },
  },
  {
    slug: "alpha-arbutin",
    inci: "Alpha-Arbutin",
    ko: "알파알부틴",
    fn: "Brightening",
    eu: { status: "restricted", max: "2% face cream / 0.5% body lotion", note: "Annex III/377 (Reg. 2024/996). Hydroquinone must stay at unavoidable trace levels.", annex: "III/377" },
    us: { status: "allowed", note: "Cosmetic ingredient; hydroquinone itself is a drug." },
  },
  {
    slug: "ascorbic-acid",
    inci: "Ascorbic Acid",
    ko: "아스코빅애씨드",
    fn: "Antioxidant (vitamin C)",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "hyaluronic-acid",
    inci: "Sodium Hyaluronate",
    aliases: ["Hyaluronic Acid", "Hydrolyzed Hyaluronic Acid"],
    ko: "히알루론산",
    fn: "Humectant",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "panthenol",
    inci: "Panthenol",
    ko: "판테놀",
    fn: "Soothing humectant (pro-vitamin B5)",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "allantoin",
    inci: "Allantoin",
    ko: "알란토인",
    fn: "Soothing",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "centella",
    inci: "Centella Asiatica Extract",
    aliases: ["Centella Asiatica Leaf Extract", "Cica"],
    ko: "병풀추출물 (시카)",
    fn: "Soothing botanical",
    eu: { status: "allowed", note: "No limit as a cosmetic extract." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "houttuynia",
    inci: "Houttuynia Cordata Extract",
    aliases: ["Heartleaf"],
    ko: "어성초추출물",
    fn: "Soothing botanical",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "snail-secretion",
    inci: "Snail Secretion Filtrate",
    ko: "달팽이점액여과물",
    fn: "Humectant, film former",
    eu: { status: "allowed", note: "Allowed; note the EU animal-testing ban concerns the finished product, not this historically derived raw material, but vegan claims cannot include it." },
    us: { status: "allowed", note: "Allowed; not a vegan ingredient." },
    flags: ["animal-derived"],
  },
  {
    slug: "ceramide-np",
    inci: "Ceramide NP",
    ko: "세라마이드 NP",
    fn: "Barrier lipid",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "squalane",
    inci: "Squalane",
    ko: "스쿠알란",
    fn: "Emollient",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "glycerin",
    inci: "Glycerin",
    aliases: ["Glycerol"],
    ko: "글리세린",
    fn: "Humectant",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "adenosine",
    inci: "Adenosine",
    ko: "아데노신",
    fn: "Cell-communicating (anti-wrinkle aid)",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "tocopherol",
    inci: "Tocopherol",
    ko: "토코페롤",
    fn: "Antioxidant (vitamin E)",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },
  {
    slug: "betaine",
    inci: "Betaine",
    ko: "베타인",
    fn: "Humectant",
    eu: { status: "allowed", note: "No limit." },
    us: { status: "allowed", note: "No limit." },
  },

  /* ---------------------------------------------------------- preservatives */
  {
    slug: "phenoxyethanol",
    inci: "Phenoxyethanol",
    ko: "페녹시에탄올",
    fn: "Preservative",
    eu: { status: "restricted", max: "1%", note: "Annex V preservative, max 1%.", annex: "V/29" },
    us: { status: "allowed", note: "No federal limit; industry typically stays at or below 1%." },
    flags: ["preservative"],
  },
  {
    slug: "methylparaben",
    inci: "Methylparaben",
    ko: "메틸파라벤",
    fn: "Preservative",
    eu: { status: "restricted", max: "0.4% single / 0.8% total parabens", note: "Annex V. Butylparaben and propylparaben are further restricted.", annex: "V/2" },
    us: { status: "allowed", note: "No federal limit." },
    flags: ["preservative"],
  },
  {
    slug: "methylisothiazolinone",
    inci: "Methylisothiazolinone",
    aliases: ["MIT"],
    ko: "메틸이소티아졸리논",
    fn: "Preservative",
    eu: { status: "restricted", max: "0.0015% rinse-off only", note: "Banned in leave-on cosmetics in the EU since 2017; in rinse-off only, at 15 ppm.", annex: "V/57" },
    us: { status: "restricted", note: "Not banned federally; industry and dermatology groups advise against leave-on use." },
    flags: ["preservative"],
  },
  {
    slug: "triclosan",
    inci: "Triclosan",
    ko: "트리클로산",
    fn: "Antibacterial",
    eu: { status: "restricted", max: "0.3% (rinse-off only)", note: "Annex V; not allowed in leave-on products.", annex: "V/25" },
    us: { status: "restricted", note: "Banned from consumer antiseptic washes (2016); still allowed in some other products." },
    flags: ["preservative"],
  },

  /* --------------------------------------------------- prohibited / flagged */
  {
    slug: "hydroquinone",
    inci: "Hydroquinone",
    ko: "하이드로퀴논",
    fn: "Bleaching agent",
    eu: { status: "prohibited", note: "Annex II — not permitted in cosmetics at any level (only as an unavoidable trace in arbutin formulas).", annex: "II/1339" },
    us: { status: "restricted", note: "Not a cosmetic ingredient: a drug, OTC at 2% only in approved monographs, 4% by prescription. Selling it as a cosmetic cream is illegal." },
  },
  {
    slug: "mercury",
    inci: "Mercury",
    aliases: ["Thimerosal", "Mercuric Chloride"],
    ko: "수은 화합물",
    fn: "Banned whitening/antiseptic agent",
    eu: { status: "prohibited", note: "Annex II — all mercury compounds are prohibited in cosmetics.", annex: "II/221" },
    us: { status: "prohibited", note: "Prohibited in cosmetics; only trace levels from impurities allowed." },
  },
  {
    slug: "lilial",
    inci: "Butylphenyl Methylpropional",
    aliases: ["Lilial"],
    ko: "릴리알",
    fn: "Fragrance",
    eu: { status: "prohibited", note: "Prohibited since 1 March 2022 (Reg. 2021/1902); it is a fragrance allergen of concern for reprotoxicity.", annex: "II/1370" },
    us: { status: "allowed", note: "Still used in the US; no federal restriction, but it must be named in California fragrance allergen disclosures under SB 258." },
    flags: ["fragrance-allergen"],
  },
  {
    slug: "lyral",
    inci: "Hydroxyisohexyl 3-Cyclohexene Carboxaldehyde",
    aliases: ["Lyral"],
    ko: "리랄",
    fn: "Fragrance",
    eu: { status: "prohibited", note: "Prohibited fragrance allergen in the EU since 2021.", annex: "II/1357" },
    us: { status: "allowed", note: "No federal restriction; California disclosure applies." },
    flags: ["fragrance-allergen"],
  },
  {
    slug: "limonene",
    inci: "Limonene",
    ko: "리모넨",
    fn: "Fragrance component (citrus)",
    eu: { status: "restricted", max: "label if >0.001% leave-on / >0.01% rinse-off", note: "Annex III fragrance allergen: must appear on the ingredient list above those thresholds (Reg. 2023/1545 updated the list).", annex: "III/88" },
    us: { status: "allowed", note: "No federal labelling requirement; California SB 258 requires fragrance allergen disclosure from 2025." },
    flags: ["fragrance-allergen"],
  },
  {
    slug: "linalool",
    inci: "Linalool",
    ko: "리날룰",
    fn: "Fragrance component (floral)",
    eu: { status: "restricted", max: "label if >0.001% leave-on / >0.01% rinse-off", note: "Annex III fragrance allergen labelling threshold.", annex: "III/84" },
    us: { status: "allowed", note: "No federal requirement; California SB 258 disclosure." },
    flags: ["fragrance-allergen"],
  },
  {
    slug: "citronellol",
    inci: "Citronellol",
    ko: "시트로넬롤",
    fn: "Fragrance component (rose)",
    eu: { status: "restricted", max: "label if >0.001% leave-on / >0.01% rinse-off", note: "Annex III fragrance allergen labelling threshold.", annex: "III/78" },
    us: { status: "allowed", note: "No federal requirement." },
    flags: ["fragrance-allergen"],
  },
  {
    slug: "geraniol",
    inci: "Geraniol",
    ko: "제라니올",
    fn: "Fragrance component",
    eu: { status: "restricted", max: "label if >0.001% leave-on / >0.01% rinse-off", note: "Annex III fragrance allergen labelling threshold.", annex: "III/81" },
    us: { status: "allowed", note: "No federal requirement." },
    flags: ["fragrance-allergen"],
  },
  {
    slug: "eugenol",
    inci: "Eugenol",
    ko: "유제놀",
    fn: "Fragrance component (clove)",
    eu: { status: "restricted", max: "label if >0.001% leave-on / >0.01% rinse-off", note: "Annex III fragrance allergen labelling threshold.", annex: "III/79" },
    us: { status: "allowed", note: "No federal requirement." },
    flags: ["fragrance-allergen"],
  },
  {
    slug: "fragrance",
    inci: "Fragrance",
    aliases: ["Parfum", "Aroma"],
    ko: "향료",
    fn: "Fragrance mixture",
    eu: { status: "allowed", note: "Allowed, but each allergenic component above the thresholds must be named separately on the label." },
    us: { status: "allowed", note: "Allowed; 'fragrance' may stay undisclosed federally except California SB 258 allergen disclosure." },
    flags: ["fragrance-allergen"],
  },
];

const BY_KEY = new Map<string, LabIngredient>();
for (const item of INGREDIENTS) {
  BY_KEY.set(item.inci.toLowerCase(), item);
  for (const alias of item.aliases ?? []) BY_KEY.set(alias.toLowerCase(), item);
}

export function findIngredient(name: string): LabIngredient | undefined {
  return BY_KEY.get(name.toLowerCase());
}

export function ingredientBySlug(slug: string): LabIngredient | undefined {
  return INGREDIENTS.find((i) => i.slug === slug);
}
