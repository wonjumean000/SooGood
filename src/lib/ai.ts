/**
 * "AI" English ingredient-panel draft generator (MVP mock).
 *
 * Pipeline mirrors docs/02 Module 3:
 *   Korean ingredient list -> structured JSON -> Big-9 allergen cross-check -> badges / nutrition / recipe draft.
 * A deterministic rule engine stands in for the LLM so the demo works offline & without API keys.
 * Everything produced here is a DRAFT that a seller must verify and Admin must review.
 */
import { Allergen, BIG9, Badges, Category, IngredientLine, Nutrition, ProductContent, Recipe } from './types';

interface Term {
  en: string;
  inci?: string;
  allergens?: Allergen[];
  animal?: boolean; // non-vegan
  gluten?: boolean;
  nonHalal?: boolean;
  spicy?: number;
}

const D: Record<string, Term> = {
  배추: { en: 'Napa cabbage', inci: 'Brassica rapa pekinensis' },
  통배추: { en: 'Whole napa cabbage', inci: 'Brassica rapa pekinensis' },
  무: { en: 'Korean radish', inci: 'Raphanus sativus' },
  쪽파: { en: 'Green onion', inci: 'Allium fistulosum' },
  파: { en: 'Green onion', inci: 'Allium fistulosum' },
  마늘: { en: 'Garlic', inci: 'Allium sativum' },
  생강: { en: 'Ginger', inci: 'Zingiber officinale' },
  양파: { en: 'Onion', inci: 'Allium cepa' },
  고춧가루: { en: 'Red chili pepper flakes (gochugaru)', inci: 'Capsicum annuum', spicy: 3 },
  고추가루: { en: 'Red chili pepper flakes (gochugaru)', inci: 'Capsicum annuum', spicy: 3 },
  태양초고춧가루: { en: 'Sun-dried red chili pepper powder', inci: 'Capsicum annuum', spicy: 3 },
  청양고추: { en: 'Cheongyang hot pepper', inci: 'Capsicum annuum', spicy: 4 },
  고추: { en: 'Chili pepper', inci: 'Capsicum annuum', spicy: 2 },
  멸치액젓: { en: 'Anchovy fish sauce', inci: 'Engraulis japonicus ferment', allergens: ['Fish'], animal: true },
  까나리액젓: { en: 'Sand lance fish sauce', allergens: ['Fish'], animal: true },
  액젓: { en: 'Fish sauce', allergens: ['Fish'], animal: true },
  새우젓: { en: 'Salted shrimp', allergens: ['Crustacean shellfish'], animal: true },
  젓갈: { en: 'Salted seafood', allergens: ['Fish', 'Crustacean shellfish'], animal: true },
  멸치: { en: 'Anchovy', allergens: ['Fish'], animal: true },
  굴: { en: 'Oyster', animal: true },
  소금: { en: 'Salt', inci: 'Sodium chloride' },
  천일염: { en: 'Sun-dried sea salt', inci: 'Sodium chloride' },
  정제소금: { en: 'Refined salt', inci: 'Sodium chloride' },
  설탕: { en: 'Sugar', inci: 'Sucrose' },
  물엿: { en: 'Corn syrup', inci: 'Glucose syrup' },
  올리고당: { en: 'Oligosaccharide syrup' },
  꿀: { en: 'Honey', animal: true },
  찹쌀: { en: 'Glutinous rice', inci: 'Oryza sativa' },
  찹쌀가루: { en: 'Glutinous rice flour', inci: 'Oryza sativa' },
  쌀: { en: 'Rice', inci: 'Oryza sativa' },
  쌀가루: { en: 'Rice flour', inci: 'Oryza sativa' },
  밀가루: { en: 'Wheat flour', allergens: ['Wheat'], gluten: true },
  밀: { en: 'Wheat', allergens: ['Wheat'], gluten: true },
  보리: { en: 'Barley', gluten: true },
  보리엿기름: { en: 'Barley malt', gluten: true },
  엿기름: { en: 'Malt (barley)', gluten: true },
  메주가루: { en: 'Fermented soybean (meju) powder', allergens: ['Soybeans'] },
  대두: { en: 'Soybeans', allergens: ['Soybeans'] },
  콩: { en: 'Soybeans', allergens: ['Soybeans'] },
  간장: { en: 'Soy sauce', allergens: ['Soybeans', 'Wheat'], gluten: true },
  된장: { en: 'Soybean paste (doenjang)', allergens: ['Soybeans'] },
  고추장: { en: 'Red chili paste (gochujang)', allergens: ['Soybeans'], spicy: 3 },
  참기름: { en: 'Toasted sesame oil', inci: 'Sesamum indicum seed oil', allergens: ['Sesame'] },
  들기름: { en: 'Perilla oil', inci: 'Perilla frutescens seed oil' },
  참깨: { en: 'Sesame seeds', inci: 'Sesamum indicum', allergens: ['Sesame'] },
  깨: { en: 'Sesame seeds', allergens: ['Sesame'] },
  땅콩: { en: 'Peanuts', allergens: ['Peanuts'] },
  호두: { en: 'Walnuts', allergens: ['Tree nuts'] },
  잣: { en: 'Pine nuts', allergens: ['Tree nuts'] },
  아몬드: { en: 'Almonds', allergens: ['Tree nuts'] },
  우유: { en: 'Milk', allergens: ['Milk'], animal: true },
  치즈: { en: 'Cheese', allergens: ['Milk'], animal: true },
  계란: { en: 'Egg', allergens: ['Eggs'], animal: true },
  달걀: { en: 'Egg', allergens: ['Eggs'], animal: true },
  돼지고기: { en: 'Pork', animal: true, nonHalal: true },
  소고기: { en: 'Beef', animal: true },
  쇠고기: { en: 'Beef', animal: true },
  닭고기: { en: 'Chicken', animal: true },
  맛술: { en: 'Cooking rice wine (mirin)', nonHalal: true },
  소주: { en: 'Soju (alcohol)', nonHalal: true },
  젤라틴: { en: 'Gelatin', animal: true, nonHalal: true },
  고구마: { en: 'Sweet potato', inci: 'Ipomoea batatas' },
  꿀고구마: { en: 'Honey sweet potato', inci: 'Ipomoea batatas' },
  호박고구마: { en: 'Kabocha-type sweet potato', inci: 'Ipomoea batatas' },
  김: { en: 'Roasted seaweed (gim)', inci: 'Pyropia yezoensis' },
  미역: { en: 'Sea mustard (miyeok)' },
  배: { en: 'Korean pear', inci: 'Pyrus pyrifolia' },
  사과: { en: 'Apple' },
  식초: { en: 'Vinegar' },
  정제수: { en: 'Water', inci: 'Aqua' },
  물: { en: 'Water', inci: 'Aqua' },
  유산균: { en: 'Lactic acid bacteria (live cultures)' },
  산도조절제: { en: 'Acidity regulator' },
  비타민c: { en: 'Vitamin C (ascorbic acid)', inci: 'Ascorbic acid' },
  '비타민 c': { en: 'Vitamin C (ascorbic acid)', inci: 'Ascorbic acid' },
  떡: { en: 'Rice cake (tteok)', inci: 'Oryza sativa' },
  어묵: { en: 'Fish cake', allergens: ['Fish', 'Wheat'], animal: true, gluten: true },
};

const sortedKeys = Object.keys(D).sort((a, b) => b.length - a.length);

const KOREAN_RE = /[\u3131-\u318E\uAC00-\uD7A3]/;

/** Detect Big-9 allergens from free text (Korean or English). */
export function detectAllergens(text: string): Allergen[] {
  const t = text.toLowerCase();
  const found = new Set<Allergen>();
  for (const k of sortedKeys) if (t.includes(k.toLowerCase())) D[k].allergens?.forEach((a) => found.add(a));
  const en: [RegExp, Allergen][] = [
    [/\b(milk|butter|cheese|whey|cream|casein)\b/, 'Milk'],
    [/\b(egg|eggs)\b/, 'Eggs'],
    [/\b(fish|anchovy|anchovies|sand lance|cod)\b/, 'Fish'],
    [/\b(shrimp|crab|lobster|krill|crustacean)\b/, 'Crustacean shellfish'],
    [/\b(almond|walnut|pecan|cashew|pistachio|pine nut|hazelnut)s?\b/, 'Tree nuts'],
    [/\b(peanut)s?\b/, 'Peanuts'],
    [/\b(wheat|flour)\b/, 'Wheat'],
    [/\b(soy|soya|soybean|soybeans|gochujang|doenjang)\b/, 'Soybeans'],
    [/\b(sesame)\b/, 'Sesame'],
  ];
  for (const [re, a] of en) if (re.test(t)) found.add(a);
  return BIG9.filter((a) => found.has(a));
}

function splitIngredients(raw: string): string[] {
  return raw
    .replace(/\[[^\]]*\]/g, '')
    .split(/[,，、·\n;/]+/)
    .map((s) => s.replace(/\([^)]*\)/g, '').replace(/[\d.]+\s*%/g, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

function lookup(token: string): { term?: Term; key?: string } {
  const compact = token.replace(/\s/g, '');
  if (D[compact]) return { term: D[compact], key: compact };
  if (D[token]) return { term: D[token], key: token };
  const key = sortedKeys.find((k) => k.length >= 2 && compact.includes(k));
  return key ? { term: D[key], key } : {};
}

const BASE_NUTRITION: Record<Category, Nutrition> = {
  'Kimchi & Ferments': { servingSize: '1/2 cup (85g)', calories: 25, totalFatG: 0.5, sodiumMg: 590, totalCarbG: 4, sugarsG: 2, proteinG: 1 },
  'Sauces & Pastes': { servingSize: '1 Tbsp (18g)', calories: 40, totalFatG: 0, sodiumMg: 380, totalCarbG: 9, sugarsG: 4, proteinG: 1 },
  Oils: { servingSize: '1 tsp (5ml)', calories: 40, totalFatG: 4.5, sodiumMg: 0, totalCarbG: 0, sugarsG: 0, proteinG: 0 },
  'Produce & Snacks': { servingSize: '1 medium (130g)', calories: 115, totalFatG: 0.2, sodiumMg: 70, totalCarbG: 27, sugarsG: 7, proteinG: 2 },
  Other: { servingSize: '1 serving (30g)', calories: 100, totalFatG: 3, sodiumMg: 150, totalCarbG: 15, sugarsG: 3, proteinG: 2 },
};

function recipeFor(category: Category, nameEn: string): Recipe {
  const n = nameEn || 'this product';
  switch (category) {
    case 'Kimchi & Ferments':
      return {
        title: `Soo-style Kimchi Fried Rice with ${n}`,
        time: '15 min',
        steps: [
          'Chop 1 cup of ripe kimchi and keep 2 Tbsp of the brine.',
          'Saute with 1 tsp toasted sesame oil over medium-high heat for 2 minutes.',
          'Add 2 cups day-old rice, the brine, and 1 tsp gochujang; stir-fry 3 minutes.',
          'Top with a sunny-side-up egg, sesame seeds and sliced green onion.',
        ],
      };
    case 'Sauces & Pastes':
      return {
        title: `Quick Bibimbap Sauce with ${n}`,
        time: '5 min',
        steps: [
          'Whisk 1 Tbsp of the paste, 1 tsp sugar, 1 tsp toasted sesame oil and 1 Tbsp water.',
          'Spoon over warm rice with sauteed veggies and a fried egg.',
          'Mix everything together and finish with sesame seeds.',
        ],
      };
    case 'Oils':
      return {
        title: `Gyeran-bap (Egg Rice) finished with ${n}`,
        time: '5 min',
        steps: [
          'Fry an egg sunny-side-up in a little neutral oil.',
          'Place over a bowl of hot rice and add 1 tsp soy sauce.',
          'Drizzle 1 tsp of the oil, sprinkle sesame seeds and enjoy.',
        ],
      };
    case 'Produce & Snacks':
      return {
        title: `Air-Fryer Gunggoguma (Roasted) with ${n}`,
        time: '35 min',
        steps: [
          'Wash and pat dry; leave the skin on.',
          'Air-fry at 400F (200C) for 25-30 minutes, turning once.',
          'Rest 5 minutes; split open and serve with a pinch of salt.',
        ],
      };
    default:
      return {
        title: `Serving idea for ${n}`,
        time: '10 min',
        steps: ['Open and check the seal.', 'Serve as a side or pair with steamed rice.', 'Store as indicated on the package.'],
      };
  }
}

const ALTERNATIVES: Record<Category, string[]> = {
  'Kimchi & Ferments': ['Wildbrine or Mother-in-Law\'s napa kimchi (Whole Foods / Sprouts)', 'Cultured sauerkraut + 1 tsp gochugaru as a quick stand-in'],
  'Sauces & Pastes': ['Mother-in-Law\'s or Sempio gochujang at H Mart / Walmart', 'Sriracha + a little miso (1:1) in a pinch'],
  Oils: ['Kadoya or Roland toasted sesame oil (most US grocery stores)', 'A few drops of toasted sesame oil + neutral oil, 1:3'],
  'Produce & Snacks': ['Japanese Satsuma-imo or Murasaki sweet potatoes (Trader Joe\'s, H Mart)', 'Garnet yams roasted a little longer'],
  Other: ['Search the Asian aisle at H Mart / Weee! for a similar product'],
};

export function generateDraft(input: {
  nameKo: string;
  nameEn: string;
  category: Category;
  koreanIngredientsRaw: string;
}): ProductContent {
  const tokens = splitIngredients(input.koreanIngredientsRaw);
  const warnings: string[] = [];
  const lines: IngredientLine[] = [];
  const allergens = new Set<Allergen>();
  let animal = false;
  let gluten = false;
  let nonHalal = false;
  let spice = 0;

  for (const tok of tokens) {
    const { term } = lookup(tok);
    if (term) {
      lines.push({ ko: tok, en: term.en, inci: term.inci });
      term.allergens?.forEach((a) => allergens.add(a));
      animal ||= !!term.animal;
      gluten ||= !!term.gluten;
      nonHalal ||= !!term.nonHalal;
      spice = Math.max(spice, term.spicy ?? 0);
    } else if (!KOREAN_RE.test(tok)) {
      lines.push({ ko: tok, en: tok.charAt(0).toUpperCase() + tok.slice(1) });
    } else {
      lines.push({ ko: tok, en: `[Needs translation: ${tok}]`, needsReview: true });
      warnings.push(`Could not confidently translate "${tok}" - please enter the English name.`);
    }
  }

  detectAllergens(input.koreanIngredientsRaw).forEach((a) => allergens.add(a));
  if (!tokens.length) warnings.push('No Korean ingredient list provided - draft panel is empty.');
  if (allergens.size) warnings.push(`Contains FDA Big-9 allergen(s): ${BIG9.filter((a) => allergens.has(a)).join(', ')}. Confirm the "Contains:" statement.`);
  warnings.push('Nutrition values are category-based estimates. Replace with lab-tested Nutrition Facts before sale in the US.');

  const raw = input.koreanIngredientsRaw.toLowerCase();
  const badges: Badges = {
    vegan: tokens.length > 0 && !animal && !allergens.has('Milk') && !allergens.has('Eggs'),
    glutenFree: tokens.length > 0 && !gluten && !allergens.has('Wheat'),
    nonGmo: /non-?gmo|유전자\s?변형\s?(없|아님)|무\s?gmo/.test(raw),
    halalFriendly: tokens.length > 0 && !nonHalal,
    spiceLevel: Math.min(5, spice),
  };

  return {
    ingredients: lines,
    allergens: BIG9.filter((a) => allergens.has(a)),
    badges,
    nutrition: BASE_NUTRITION[input.category] ?? BASE_NUTRITION.Other,
    recipe: recipeFor(input.category, input.nameEn),
    alternatives: ALTERNATIVES[input.category] ?? ALTERNATIVES.Other,
    warnings,
    substitutes: [],
    spicyGuide: {
      level: badges.spiceLevel,
      label: badges.spiceLevel === 0 ? 'Zero Heat' : `Level ${badges.spiceLevel} Heat`,
      firstTimerTip: 'Add butter, cream or cheese if the heat is too strong.',
    },
    tryGuide: {
      difficulty: 'Easy',
      prepTime: '5 min',
      cookTime: '10 min',
      servings: '1-2 servings',
      toolsNeeded: ['Skillet', 'Chopsticks or spatula'],
    },
    corner: 'food',
    situationalTags: ['all'],
  };
}

/** Admin-side compliance checklist (also used for the review queue). */
export function complianceChecks(p: {
  videoUrl: string;
  purchaseUrl: string;
  koreanIngredientsRaw: string;
  allergens: Allergen[];
  ingredients: IngredientLine[];
}): { ok: boolean; label: string }[] {
  const detected = detectAllergens(p.koreanIngredientsRaw + ' ' + p.ingredients.map((i) => i.en).join(', '));
  const missing = detected.filter((a) => !p.allergens.includes(a));
  return [
    { ok: p.ingredients.length > 0, label: 'English ingredient panel present' },
    { ok: !p.ingredients.some((i) => i.needsReview), label: 'All ingredients translated' },
    { ok: missing.length === 0, label: missing.length ? `Allergen declaration missing: ${missing.join(', ')}` : 'Big-9 allergen declaration consistent' },
    { ok: !!p.videoUrl, label: 'Shorts video link attached' },
    { ok: true, label: p.purchaseUrl ? 'External purchase link attached' : 'No external purchase link (optional)' },
  ];
}
