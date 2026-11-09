import { Product } from './types';
import { generateDraft } from './ai';

export const DEMO_VENDOR_ID = 'vendor-hansik';
export const DEMO_VENDOR_NAME = 'Hansik Farm Co. (Demo Seller)';

const now = () => new Date().toISOString();

interface SeedDef {
  id: string;
  vendorId: string;
  vendorName: string;
  nameKo: string;
  nameEn: string;
  category: Product['category'];
  priceUsd: number;
  amazonQuery: string;
  caption: string;
  hashtags: string[];
  emoji: string;
  gradient: string;
  raw: string;
  status: Product['status'];
  verified: boolean;
  likes: number;
  nonGmo?: boolean;
  recipe?: Product['recipe'];
}

const defs: SeedDef[] = [
  {
    id: 'p-kimchi',
    vendorId: 'vendor-jongga',
    vendorName: 'Namdo Kimchi House',
    nameKo: '통배추 김치',
    nameEn: 'Whole Napa Cabbage Kimchi',
    category: 'Kimchi & Ferments',
    priceUsd: 14.99,
    amazonQuery: 'napa cabbage kimchi korean',
    caption: 'Soo\'s fridge is NEVER without this. Crunchy, tangy, fizzy - cut it, fry it, stew it. 🥬🔥',
    hashtags: ['kimchi', 'kfood', 'lovesoo', 'probiotic'],
    emoji: '🥬',
    gradient: 'from-red-600 via-orange-500 to-amber-400',
    raw: '통배추, 무, 고춧가루, 쪽파, 마늘, 멸치액젓, 새우젓, 생강, 찹쌀, 설탕, 천일염',
    status: 'Published',
    verified: true,
    likes: 48210,
    recipe: {
      title: 'Soo-style Kimchi Jjigae (Stew)',
      time: '25 min',
      steps: [
        'Slice 2 cups of well-fermented kimchi and 150g pork belly (or firm tofu for a vegetarian version).',
        'Saute kimchi with 1 tsp toasted sesame oil and 1 tsp gochugaru for 3 minutes.',
        'Add 3 cups water (or rice-rinse water), 1 Tbsp gochujang and 1 tsp minced garlic; simmer 15 minutes.',
        'Add tofu cubes and sliced green onion, simmer 3 more minutes. Serve bubbling with hot rice.',
      ],
    },
  },
  {
    id: 'p-gochujang',
    vendorId: DEMO_VENDOR_ID,
    vendorName: DEMO_VENDOR_NAME,
    nameKo: '태양초 고추장',
    nameEn: 'Sun-Dried Chili Paste (Gochujang)',
    category: 'Sauces & Pastes',
    priceUsd: 11.49,
    amazonQuery: 'sun dried gochujang korean red chili paste',
    caption: 'The sweet-spicy-savory secret behind every viral Korean sauce. One spoon = instant restaurant vibes. 🌶️',
    hashtags: ['gochujang', 'koreansauce', 'spicy', 'lovesoo'],
    emoji: '🌶️',
    gradient: 'from-rose-700 via-red-600 to-orange-500',
    raw: '태양초고춧가루, 찹쌀, 물엿, 정제소금, 메주가루, 보리엿기름, 정제수',
    status: 'Published',
    verified: true,
    likes: 31877,
    recipe: {
      title: '5-Minute Gochujang Butter Noodles',
      time: '10 min',
      steps: [
        'Boil 200g noodles and reserve 2 Tbsp of the cooking water.',
        'Whisk 1 Tbsp gochujang, 1 Tbsp butter, 1 tsp soy sauce, 1 tsp honey and the noodle water.',
        'Toss noodles in the sauce for 30 seconds over low heat.',
        'Top with a soft egg, sesame seeds and green onion.',
      ],
    },
  },
  {
    id: 'p-sweetpotato',
    vendorId: 'vendor-haenam',
    vendorName: 'Haenam Harvest Farm',
    nameKo: '꿀고구마',
    nameEn: 'Korean Honey Sweet Potatoes (Gunggoguma)',
    category: 'Produce & Snacks',
    priceUsd: 18.99,
    amazonQuery: 'korean honey sweet potato',
    caption: 'Roasted until the skin cracks and honey oozes out. Winter comfort food, Seoul-style. 🍠✨',
    hashtags: ['sweetpotato', 'gunggoguma', 'koreansnack', 'lovesoo'],
    emoji: '🍠',
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    raw: '고구마(국산) 100%',
    status: 'Published',
    verified: false,
    likes: 22340,
    nonGmo: true,
  },
  {
    id: 'p-sesameoil',
    vendorId: 'vendor-gisan',
    vendorName: 'Gisan Oil Mill',
    nameKo: '참기름',
    nameEn: 'Cold-Pressed Toasted Sesame Oil',
    category: 'Oils',
    priceUsd: 16.99,
    amazonQuery: 'korean toasted sesame oil',
    caption: 'Just a drizzle turns plain rice into magic. Fresh-pressed nutty aroma you can smell through the screen. 🌾',
    hashtags: ['sesameoil', 'chamgireum', 'pantry', 'lovesoo'],
    emoji: '🫙',
    gradient: 'from-yellow-600 via-amber-500 to-orange-400',
    raw: '참깨 100% (중국산 아님, 국산 참깨)',
    status: 'Published',
    verified: true,
    likes: 17094,
    nonGmo: true,
  },
  {
    id: 'p-gim',
    vendorId: DEMO_VENDOR_ID,
    vendorName: DEMO_VENDOR_NAME,
    nameKo: '들기름 곱창돌김',
    nameEn: 'Perilla Oil Roasted Seaweed Snack',
    category: 'Produce & Snacks',
    priceUsd: 9.99,
    amazonQuery: 'korean roasted seaweed snack perilla oil',
    caption: 'Crispy, salty, nutty. Pair with warm rice or eat straight from the pack.',
    hashtags: ['gim', 'seaweedsnack', 'kfood'],
    emoji: '🍙',
    gradient: 'from-emerald-700 via-teal-600 to-cyan-500',
    raw: '김, 들기름, 소금, 참깨',
    status: 'In Review',
    verified: false,
    likes: 0,
  },
];

export function buildSeed(): Product[] {
  return defs.map((d) => {
    const draft = generateDraft({ nameKo: d.nameKo, nameEn: d.nameEn, category: d.category, koreanIngredientsRaw: d.raw });
    if (d.nonGmo) draft.badges.nonGmo = true;
    if (d.id === 'p-sesameoil') draft.badges.spiceLevel = 0;
    if (d.id === 'p-kimchi') draft.badges.spiceLevel = 3;
    if (d.id === 'p-gochujang') draft.badges.spiceLevel = 3;
    const ts = now();
    return {
      id: d.id,
      vendorId: d.vendorId,
      vendorName: d.vendorName,
      nameKo: d.nameKo,
      nameEn: d.nameEn,
      category: d.category,
      priceUsd: d.priceUsd,
      amazonUrl: `https://www.amazon.com/s?k=${encodeURIComponent(d.amazonQuery)}`,
      videoUrl: '',
      caption: d.caption,
      hashtags: d.hashtags,
      emoji: d.emoji,
      gradient: d.gradient,
      koreanIngredientsRaw: d.raw,
      status: d.status,
      verifiedBySoo: d.verified,
      likes: d.likes,
      createdAt: ts,
      updatedAt: ts,
      ...draft,
      recipe: d.recipe ?? draft.recipe,
      warnings: [],
    };
  });
}
