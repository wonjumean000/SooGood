/**
 * Product reports for the K-Scene Ingredient Lab.
 *
 * Each product carries an INCI list transcribed from a public label listing
 * (snapshot date noted per item) so the analyzer works on real formulas.
 * Formulas change without notice and a retailer listing can lag the tube, so
 * every report says which snapshot it used and asks the reader to check the
 * label they hold. Retail offers are indicative search destinations, not live
 * quotes: prices and shipping are shown as a layout sample and must be
 * confirmed at the retailer.
 */

export type Region = "US" | "EU" | "Global";

export interface Offer {
  retailer: string;
  region: Region;
  priceUsd: number;
  shipping: string;
  duty: string;
  url: string;
}

export interface ClipCue {
  /** Seconds into the clip storyboard. */
  at: number;
  title: string;
  inci: string[];
  note: string;
}

export interface LabProduct {
  slug: string;
  brand: string;
  name: string;
  nameKo: string;
  category: "Sunscreen" | "Toner" | "Serum" | "Essence" | "Cream";
  size: string;
  priceUsd: number;
  image: string;
  inci: string[];
  inciNote: string;
  claims: { fragranceFree?: boolean; vegan?: boolean; crueltyFree?: boolean; spfClaim?: boolean };
  concerns: string[];
  skinTypes: string[];
  summary: string;
  offers: Offer[];
  clip: { duration: number; poster: string; captions: ClipCue[] };
}

export const LAB_PRODUCTS: LabProduct[] = [
  {
    slug: "beauty-of-joseon-relief-sun",
    brand: "Beauty of Joseon",
    name: "Relief Sun: Rice + Probiotics SPF50+ PA++++",
    nameKo: "조선미녀 맑은쌀선크림",
    category: "Sunscreen",
    size: "50 ml",
    priceUsd: 16,
    image: "/images/centella.jpg",
    inciNote: "Label listing read December 2026 (42 INCI entries; full list shown). A later tube renamed the product 'Rice + Niacinamide' — check the tube you hold.",
    inci: [
      "Water",
      "Oryza Sativa Extract",
      "Dibutyl Adipate",
      "Propanediol",
      "Diethylamino Hydroxybenzoyl Hexyl Benzoate",
      "Polymethylsilsesquioxane",
      "Ethylhexyl Triazone",
      "Methylene Bis-Benzotriazolyl Tetramethylbutylphenol (Nano)",
      "Niacinamide",
      "Coco-Caprylate/Caprate",
      "Caprylyl Methicone",
      "Diethylhexyl Butamido Triazone",
      "Glycerin",
      "1,2-Hexanediol",
      "Butylene Glycol",
      "Pentylene Glycol",
      "Behenyl Alcohol",
      "Poly C10-30 Alkyl Acrylate",
      "Polyglyceryl-3 Methylglucose Distearate",
      "Decyl Glucoside",
      "Tromethamine",
      "Carbomer",
      "Acrylates/C10-30 Alkyl Acrylate Crosspolymer",
      "Sodium Stearoyl Glutamate",
      "Polyacrylate Crosspolymer-6",
      "Ethylhexylglycerin",
      "Adenosine",
      "Xanthan Gum",
      "t-Butyl Alcohol",
      "Tocopherol",
      "Oryza Sativa Germ Extract",
      "Camellia Sinensis Leaf Extract",
      "Aspergillus Ferment",
      "Bacillus/Soybean Ferment Extract",
      "Cocos Nucifera Fruit Extract",
      "Lactobacillus/Pumpkin Ferment Extract",
      "Lactobacillus/Rice Ferment",
      "Macrocystis Pyrifera Extract",
      "Monascus/Rice Ferment Filtrate",
      "Panax Ginseng Root Extract",
      "Saccharomyces/Rice Ferment Filtrate",
      "Saccharum Officinarum Extract",
    ],
    claims: { fragranceFree: true, crueltyFree: true, spfClaim: true },
    concerns: ["UV protection", "Hydration", "Tone"],
    skinTypes: ["All", "Sensitive"],
    summary:
      "The most-copied K-beauty sunscreen abroad, and the clearest example of why a formula can be legal in Seoul and Paris but not sellable as sunscreen in New York: all four filters are EU Annex VI filters and none is in the FDA monograph.",
    offers: [
      { retailer: "Amazon US", region: "US", priceUsd: 17, shipping: "Prime / 2–4 days", duty: "US seller, no import step", url: "https://www.amazon.com/s?k=Beauty+of+Joseon+Relief+Sun" },
      { retailer: "YesStyle", region: "Global", priceUsd: 15, shipping: "7–14 days", duty: "Duties may be collected at delivery", url: "https://www.yesstyle.com/en/search?q=Beauty%20of%20Joseon%20Relief%20Sun" },
      { retailer: "StyleVana", region: "EU", priceUsd: 16, shipping: "6–12 days to EU", duty: "IOSS prepaid on most EU orders", url: "https://www.stylevana.com/en_US/search?q=Beauty%20of%20Joseon%20Relief%20Sun" },
      { retailer: "Olive Young Global", region: "Global", priceUsd: 18, shipping: "5–10 days", duty: "Shipped from Korea", url: "https://global.oliveyoung.com/search?query=Beauty%20of%20Joseon" },
    ],
    clip: {
      duration: 30,
      poster: "/images/centella.jpg",
      captions: [
        { at: 0, title: "The texture shot", inci: [], note: "Cream-gel spreads without white cast — that is the formula's finish, not a filter property." },
        { at: 8, title: "Four filters, none American", inci: ["dhhb", "ethylhexyl-triazone", "tinosorb-m", "uvasorb-heb"], note: "Uvinul A Plus, Uvinul T 150, Tinosorb M and Uvasorb HEB — all EU Annex VI, all outside the FDA monograph." },
        { at: 17, title: "The niacinamide line", inci: ["niacinamide"], note: "Eighth on the list; the brightening claim rides on it." },
        { at: 24, title: "Rice and ferments", inci: [], note: "Rice extract second on this snapshot; the ferments sit at the bottom of the list." },
      ],
    },
  },
  {
    slug: "anua-heartleaf-77-toner",
    brand: "Anua",
    name: "Heartleaf 77% Soothing Toner",
    nameKo: "아누아 어성초 77 수딩 토너",
    category: "Toner",
    size: "250 ml",
    priceUsd: 21,
    image: "/images/centella.jpg",
    inciNote: "Representative label snapshot — the first 16 entries, which carry the claim.",
    inci: [
      "Houttuynia Cordata Extract",
      "Water",
      "1,2-Hexanediol",
      "Glycerin",
      "Betaine",
      "Butylene Glycol",
      "Isopentyldiol",
      "Panthenol",
      "Centella Asiatica Extract",
      "Portulaca Oleracea Extract",
      "Chamaecyparis Obtusa Leaf Extract",
      "Ulmus Davidiana Root Extract",
      "Viola Mandshurica Flower Extract",
      "Dioscorea Japonica Root Extract",
      "Ethylhexylglycerin",
      "Disodium EDTA",
    ],
    claims: { fragranceFree: true, vegan: true, crueltyFree: true },
    concerns: ["Redness", "Oil balance"],
    skinTypes: ["Oily", "Combination", "Sensitive"],
    summary:
      "No restricted or prohibited substances in the analysed list, no fragrance allergens, and no UV claim — the simplest kind of export: a cosmetic in both the EU and the US.",
    offers: [
      { retailer: "Amazon US", region: "US", priceUsd: 22, shipping: "Prime / 2–4 days", duty: "US seller", url: "https://www.amazon.com/s?k=Anua+Heartleaf+77+Toner" },
      { retailer: "Olive Young Global", region: "Global", priceUsd: 19, shipping: "5–10 days", duty: "From Korea", url: "https://global.oliveyoung.com/search?query=Anua%20Heartleaf" },
      { retailer: "Cult Beauty", region: "EU", priceUsd: 26, shipping: "3–5 days UK/EU", duty: "VAT included at checkout", url: "https://www.cultbeauty.com/search?q=Anua" },
      { retailer: "YesStyle", region: "Global", priceUsd: 18, shipping: "7–14 days", duty: "May be collected at delivery", url: "https://www.yesstyle.com/en/search?q=Anua%20Heartleaf%2077" },
    ],
    clip: {
      duration: 24,
      poster: "/images/centella.jpg",
      captions: [
        { at: 0, title: "77% on the front", inci: ["houttuynia"], note: "The number is a raw-material percentage, not an active dose." },
        { at: 10, title: "The calming stack", inci: ["centella", "panthenol"], note: "Extracts and panthenol do the soothing work beside the heartleaf." },
        { at: 18, title: "What is not there", inci: [], note: "No fragrance, no essential oils, no alcohol — the reason it travels well to sensitive-skin markets." },
      ],
    },
  },
  {
    slug: "cosrx-snail-96",
    brand: "COSRX",
    name: "Advanced Snail 96 Mucin Power Essence",
    nameKo: "코스알엑스 어드밴스드 스네일 96 뮤신 파워 에센스",
    category: "Essence",
    size: "100 ml",
    priceUsd: 15,
    image: "/images/centella.jpg",
    inciNote: "Representative label snapshot — the core entries.",
    inci: [
      "Snail Secretion Filtrate",
      "Betaine",
      "Butylene Glycol",
      "1,2-Hexanediol",
      "Sodium Polyacrylate",
      "Phenoxyethanol",
      "Sodium Hyaluronate",
      "Allantoin",
      "Carbomer",
      "Panthenol",
      "Arginine",
      "Xanthan Gum",
      "Ethylhexylglycerin",
      "Adenosine",
    ],
    claims: { fragranceFree: true, crueltyFree: true },
    concerns: ["Barrier", "Texture"],
    skinTypes: ["All", "Dehydrated"],
    summary:
      "A cosmetic in both markets. The regulatory question here is not safety but claims: 'snail mucin' blocks a vegan label, and 'repair' must stay a cosmetic claim in the US, not a drug claim.",
    offers: [
      { retailer: "Amazon US", region: "US", priceUsd: 15, shipping: "Prime", duty: "US seller", url: "https://www.amazon.com/s?k=COSRX+Snail+96+Mucin" },
      { retailer: "Ulta Beauty", region: "US", priceUsd: 25, shipping: "2–5 days", duty: "US retail", url: "https://www.ulta.com/search?Ntt=cosrx%20snail" },
      { retailer: "YesStyle", region: "Global", priceUsd: 13, shipping: "7–14 days", duty: "Duties may apply", url: "https://www.yesstyle.com/en/search?q=COSRX%20Snail%2096" },
    ],
    clip: {
      duration: 22,
      poster: "/images/centella.jpg",
      captions: [
        { at: 0, title: "The string test", inci: ["snail-secretion"], note: "The stretch is the filtrate's texture, not a sign of concentration beyond the 96% claim." },
        { at: 9, title: "Barrier helpers", inci: ["sodium-hyaluronate", "panthenol", "allantoin"], note: "Humectants and soothing agents around the star ingredient." },
        { at: 16, title: "Vegan? No", inci: ["snail-secretion"], note: "Animal-derived: a vegan claim cannot be made in the EU or US." },
      ],
    },
  },
  {
    slug: "torriden-dive-in-serum",
    brand: "Torriden",
    name: "DIVE-IN Low Molecular Hyaluronic Acid Serum",
    nameKo: "토리든 다이브인 저분자 히알루론산 세럼",
    category: "Serum",
    size: "50 ml",
    priceUsd: 18,
    image: "/images/centella.jpg",
    inciNote: "Representative label snapshot — the first 14 entries.",
    inci: [
      "Water",
      "Butylene Glycol",
      "Glycerin",
      "Dipropylene Glycol",
      "1,2-Hexanediol",
      "Panthenol",
      "Sodium Hyaluronate",
      "Hydrolyzed Hyaluronic Acid",
      "Sodium Acetylated Hyaluronate",
      "Hyaluronic Acid",
      "Hydrolyzed Sodium Hyaluronate",
      "Allantoin",
      "Trehalose",
      "Ceramide NP",
    ],
    claims: { fragranceFree: true, vegan: true, crueltyFree: true },
    concerns: ["Dehydration", "Barrier"],
    skinTypes: ["All", "Dry", "Sensitive"],
    summary:
      "Five molecular weights of hyaluronic acid and no restricted substance in the list. Cosmetic in both markets; the SPF-free hydration claim carries no drug burden.",
    offers: [
      { retailer: "Amazon US", region: "US", priceUsd: 18, shipping: "Prime", duty: "US seller", url: "https://www.amazon.com/s?k=Torriden+Dive+In+Serum" },
      { retailer: "Olive Young Global", region: "Global", priceUsd: 17, shipping: "5–10 days", duty: "From Korea", url: "https://global.oliveyoung.com/search?query=Torriden%20Dive%20In" },
      { retailer: "StyleVana", region: "EU", priceUsd: 19, shipping: "6–12 days", duty: "IOSS prepaid on most orders", url: "https://www.stylevana.com/en_US/search?q=Torriden%20Dive%20In" },
    ],
    clip: {
      duration: 20,
      poster: "/images/centella.jpg",
      captions: [
        { at: 0, title: "Water-light drop", inci: ["sodium-hyaluronate"], note: "The '5D' claim means five molecular weights, all listed." },
        { at: 9, title: "Ceramide in a serum", inci: ["ceramide-np"], note: "A barrier lipid at the end of the list — present, but not the lead." },
        { at: 15, title: "Export note", inci: [], note: "Fragrance-free and no restricted actives: the easiest of this set to list in the US and EU." },
      ],
    },
  },
  {
    slug: "some-by-mi-aha-bha-pha-toner",
    brand: "Some By Mi",
    name: "AHA·BHA·PHA 30 Days Miracle Toner",
    nameKo: "썸바이미 AHA·BHA·PHA 30일 미라클 토너",
    category: "Toner",
    size: "150 ml",
    priceUsd: 20,
    image: "/images/centella.jpg",
    inciNote: "Representative label snapshot — acids and the first supporting entries. The label does not print the acid percentages.",
    inci: [
      "Water",
      "Butylene Glycol",
      "Glycolic Acid",
      "Lactobionic Acid",
      "Salicylic Acid",
      "Niacinamide",
      "1,2-Hexanediol",
      "Panthenol",
      "Centella Asiatica Extract",
      "Adenosine",
      "Allantoin",
      "Phenoxyethanol",
      "Ethylhexylglycerin",
    ],
    claims: { fragranceFree: true, crueltyFree: true },
    concerns: ["Texture", "Pores", "Oil"],
    skinTypes: ["Oily", "Acne-prone"],
    summary:
      "The acid toner is where the two regimes diverge on paper: AHA and BHA are restricted in the EU (10% at pH ≥ 3.5 for AHAs; 2% leave-on for BHA) and BHA doubles as an OTC acne drug in the US. The label does not print percentages, so the honest reading is 'restricted — verify the amount'.",
    offers: [
      { retailer: "Amazon US", region: "US", priceUsd: 20, shipping: "Prime", duty: "US seller", url: "https://www.amazon.com/s?k=Some+By+Mi+AHA+BHA+PHA+30+Days+Miracle+Toner" },
      { retailer: "YesStyle", region: "Global", priceUsd: 17, shipping: "7–14 days", duty: "Duties may apply", url: "https://www.yesstyle.com/en/search?q=Some%20By%20Mi%20Miracle%20Toner" },
      { retailer: "StyleVana", region: "EU", priceUsd: 18, shipping: "6–12 days", duty: "IOSS prepaid on most orders", url: "https://www.stylevana.com/en_US/search?q=Some%20By%20Mi%20Miracle%20Toner" },
    ],
    clip: {
      duration: 26,
      poster: "/images/centella.jpg",
      captions: [
        { at: 0, title: "Three acids, one bottle", inci: ["glycolic-acid", "lactic-acid", "salicylic-acid"], note: "AHA, BHA and PHA in the same leave-on product." },
        { at: 9, title: "EU: the AHA rule", inci: ["glycolic-acid", "salicylic-acid"], note: "Consumer AHAs cap at 10% and pH 3.5; BHA caps at 2% in a leave-on." },
        { at: 18, title: "US: BHA is a drug", inci: ["salicylic-acid"], note: "An acne claim at 0.5–2% makes it an OTC drug with a Drug Facts panel." },
      ],
    },
  },
];

export function productBySlug(slug: string): LabProduct | undefined {
  return LAB_PRODUCTS.find((p) => p.slug === slug);
}
