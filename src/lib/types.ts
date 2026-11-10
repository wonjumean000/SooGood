export type Role = 'consumer' | 'seller' | 'admin';
export const ROLES: Role[] = ['consumer', 'seller', 'admin'];

export type ProductStatus = 'Draft' | 'In Review' | 'Published' | 'Rejected';

export type Category = 'Kimchi & Ferments' | 'Sauces & Pastes' | 'Oils' | 'Produce & Snacks' | 'Other';
export const CATEGORIES: Category[] = ['Kimchi & Ferments', 'Sauces & Pastes', 'Oils', 'Produce & Snacks', 'Other'];

/** FDA "Big 9" major food allergens (incl. sesame, effective 2023). */
export const BIG9 = [
  'Milk',
  'Eggs',
  'Fish',
  'Crustacean shellfish',
  'Tree nuts',
  'Peanuts',
  'Wheat',
  'Soybeans',
  'Sesame',
] as const;
export type Allergen = (typeof BIG9)[number];

export interface IngredientLine {
  ko: string;
  en: string;
  /** US INCI-style / standard-of-identity name shown to consumers */
  inci?: string;
  needsReview?: boolean;
}

export interface Badges {
  vegan: boolean;
  glutenFree: boolean;
  nonGmo: boolean;
  halalFriendly: boolean;
  /** 0 (none) .. 5 */
  spiceLevel: number;
}

export interface Nutrition {
  servingSize: string;
  calories: number;
  totalFatG: number;
  sodiumMg: number;
  totalCarbG: number;
  sugarsG: number;
  proteinG: number;
}

export interface Recipe {
  title: string;
  time: string;
  steps: string[];
}

export type Corner = 'food' | 'beauty' | 'places' | 'creators';
export const CORNERS: { id: Corner; label: string; icon: string; desc: string }[] = [
  { id: 'food', label: 'SooGood (Food)', icon: '🥢', desc: 'Taste, cook, and explore authentic Korean pantry & street food' },
  { id: 'beauty', label: 'K-Glow (Beauty)', icon: '💄', desc: 'Glass skin routines, clean ingredients & local dupes' },
  { id: 'places', label: 'K-Spots (Travel)', icon: '📍', desc: 'Iconic convenience stores, filming locations & hidden spots' },
  { id: 'creators', label: 'K-Creators', icon: '🎬', desc: 'Trending creator recipes & authentic viral challenges' },
];

export type SituationalTag = 'all' | 'non-spicy' | 'convenience-store' | 'pre-trip' | 'vegan-gf';
export const SITUATIONAL_TAGS: { id: SituationalTag; label: string; emoji: string; subtitle: string }[] = [
  { id: 'all', label: 'All Curations', emoji: '🌟', subtitle: 'Browse everything' },
  { id: 'non-spicy', label: 'Zero Heat Beginner', emoji: '👶', subtitle: 'Non-spicy comfort food' },
  { id: 'convenience-store', label: '5-Min Convenience Store', emoji: '🏪', subtitle: 'Late-night cravings' },
  { id: 'pre-trip', label: 'Before You Fly to Seoul', emoji: '✈️', subtitle: 'Essential trip bucket list' },
  { id: 'vegan-gf', label: 'Vegan & Gluten-Free', emoji: '🌿', subtitle: 'Plant-powered traditional' },
];

export interface SubstituteGuide {
  original: string;
  substitute: string;
  tip: string;
}

export interface SpicyGuide {
  level: number;
  label: string;
  scovilleEstimate?: string;
  firstTimerTip: string;
}

export interface TryGuide {
  difficulty: 'Beginner' | 'Easy' | 'Medium';
  prepTime: string;
  cookTime: string;
  servings: string;
  toolsNeeded: string[];
}

export interface SavedCollection {
  id: string;
  name: string;
  emoji: string;
  description: string;
  itemIds: string[];
  createdAt: string;
}

export interface ProductContent {
  ingredients: IngredientLine[];
  allergens: Allergen[];
  badges: Badges;
  nutrition: Nutrition;
  recipe: Recipe;
  alternatives: string[];
  warnings: string[];
  substitutes?: SubstituteGuide[];
  spicyGuide?: SpicyGuide;
  tryGuide?: TryGuide;
  corner?: Corner;
  situationalTags?: SituationalTag[];
}

export interface Product extends ProductContent {
  id: string;
  vendorId: string;
  vendorName: string;
  nameKo: string;
  nameEn: string;
  category: Category;
  priceUsd: number;
  /** Optional external purchase link supplied by the seller. Empty = no outbound shop link shown. */
  purchaseUrl: string;
  /** Direct .mp4 / YouTube Shorts link. Empty = animated poster card. */
  videoUrl: string;
  caption: string;
  hashtags: string[];
  emoji: string;
  gradient: string; // tailwind gradient classes
  koreanIngredientsRaw: string;
  status: ProductStatus;
  reviewNote?: string;
  likes: number;
  createdAt: string;
  updatedAt: string;
  corner: Corner;
  situationalTags: SituationalTag[];
  substitutes: SubstituteGuide[];
  spicyGuide: SpicyGuide;
  tryGuide: TryGuide;
}

export interface ProductInput {
  nameKo: string;
  nameEn: string;
  category: Category;
  priceUsd: number;
  purchaseUrl: string;
  videoUrl: string;
  caption: string;
  koreanIngredientsRaw: string;
  content: ProductContent | null;
}
