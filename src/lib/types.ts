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

export interface ProductContent {
  ingredients: IngredientLine[];
  allergens: Allergen[];
  badges: Badges;
  nutrition: Nutrition;
  recipe: Recipe;
  alternatives: string[];
  warnings: string[];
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
