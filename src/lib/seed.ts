import {
  Product,
  Corner,
  SituationalTag,
  SubstituteGuide,
  SpicyGuide,
  TryGuide,
} from "./types";
import { generateDraft } from "./ai";

export const DEMO_VENDOR_ID = "vendor-hansik";
export const DEMO_VENDOR_NAME = "Hansik Farm Co. (Demo Seller)";

const now = () => new Date().toISOString();

interface SeedDef {
  id: string;
  vendorId: string;
  vendorName: string;
  nameKo: string;
  nameEn: string;
  category: Product["category"];
  corner: Corner;
  situationalTags: SituationalTag[];
  priceUsd: number;
  caption: string;
  hashtags: string[];
  emoji: string;
  gradient: string;
  imageUrl: string;
  raw: string;
  status: Product["status"];
  likes: number;
  nonGmo?: boolean;
  recipe?: Product["recipe"];
  substitutes: SubstituteGuide[];
  spicyGuide: SpicyGuide;
  tryGuide: TryGuide;
}

const defs: SeedDef[] = [
  {
    id: "p-kimchi",
    vendorId: "vendor-jongga",
    vendorName: "Namdo Kimchi House",
    nameKo: "통배추 김치 & 김치볶음밥 키트",
    nameEn: "Aged Napa Kimchi & Fried Rice Kit",
    category: "Kimchi & Ferments",
    corner: "food",
    situationalTags: ["pre-trip", "convenience-store"],
    priceUsd: 14.99,
    caption:
      "Crunchy, tangy, fizzy — cut it, fry it, top with a runny egg.",
    hashtags: ["kimchifriedrice", "kfood", "probiotic", "tryitout"],
    emoji: "🥬",
    gradient: "from-red-600 via-orange-500 to-amber-400",
    imageUrl: "/images/kimchi.jpg",
    raw: "통배추, 무, 고춧가루, 쪽파, 마늘, 멸치액젓, 새우젓, 생강, 찹쌀, 설탕, 천일염",
    status: "Published",
    likes: 48210,
    recipe: {
      title: "Golden Crust Kimchi Bokkeumbap",
      time: "12 min",
      steps: [
        "Finely chop 1 cup aged kimchi (tangy is best). Heat 1 Tbsp neutral oil in a non-stick skillet on medium-high.",
        "Sauté kimchi for 3 minutes until caramelized and fragrant. Add 1 tsp sugar to balance acidity.",
        "Push kimchi to the side; add 1 bowl cold cooked rice (day-old jasmine or short grain). Stir-fry together vigorously.",
        "Drizzle 1 tsp toasted sesame oil and 1 tsp soy sauce around the rim of the pan for a smoky aroma.",
        "Flatten the rice into the pan and let it sizzle undisturbed for 2 minutes to create a crispy golden bottom crust (nurungji). Top with a fried egg and crushed seaweed.",
      ],
    },
    substitutes: [
      {
        original: "Aged Fermented Kimchi",
        substitute: "Fresh Kimchi + 1 tsp White Rice Vinegar + pinch of sugar",
        tip: "If your local supermarket only sells mild fresh kimchi, adding vinegar and letting it sit on the counter for 2 hours mimics 3-month aged tangy kimchi.",
      },
      {
        original: "Gochugaru (Korean Chili Flakes)",
        substitute: "Crushed Red Pepper Flakes (pulsed fine) or Aleppo Pepper",
        tip: "Do not use standard chili powder (it contains cumin and oregano). Pulse Italian red pepper flakes in a spice grinder for clean heat.",
      },
    ],
    spicyGuide: {
      level: 3,
      label: "Medium Tangy Heat",
      scovilleEstimate: "1,500 - 2,500 SHU",
      firstTimerTip:
        "Add 1 slice of mild Cheddar or Mozzarella on top, or mix in 1 Tbsp of Kewpie mayo. The fats mellow the chili burn.",
    },
    tryGuide: {
      difficulty: "Beginner",
      prepTime: "5 min",
      cookTime: "7 min",
      servings: "1-2 servings",
      toolsNeeded: ["Non-stick skillet or wok", "Spatula", "Cutting board"],
    },
  },
  {
    id: "p-gochujang",
    vendorId: DEMO_VENDOR_ID,
    vendorName: DEMO_VENDOR_NAME,
    nameKo: "순창 태양초 고추장",
    nameEn: "Sun-Dried Chili Paste (Gochujang)",
    category: "Sauces & Pastes",
    corner: "food",
    situationalTags: ["convenience-store", "pre-trip"],
    priceUsd: 11.49,
    caption:
      "Sweet, spicy, savory — the base of many Korean sauces. One spoon seasons a whole pan.",
    hashtags: ["gochujang", "koreansauce", "spicy", "easyrecipe"],
    emoji: "🌶️",
    gradient: "from-rose-700 via-red-600 to-orange-500",
    imageUrl: "/images/gochujang.jpg",
    raw: "태양초고춧가루, 찹쌀, 물엿, 정제소금, 메주가루, 보리엿기름, 정제수",
    status: "Published",
    likes: 31877,
    recipe: {
      title: "Late-Night 5-Minute Gochujang Butter Noodles",
      time: "8 min",
      steps: [
        "Boil 1 pack instant ramen or udon noodles for 3 minutes. Reserve 3 Tbsp of starchy cooking water, then drain.",
        "In the warm pan, melt 1 Tbsp unsalted butter over low heat. Whisk in 1 Tbsp gochujang, 1 tsp honey (or maple syrup), and 1 tsp soy sauce.",
        "Pour reserved noodle water into the sauce to create a glossy emulsion.",
        "Toss noodles in the glossy sauce for 45 seconds until thoroughly coated. Garnish with toasted sesame seeds and a soft-boiled egg.",
      ],
    },
    substitutes: [
      {
        original: "Gochujang Paste",
        substitute: "1 Tbsp Sriracha + 1/2 Tbsp Red Miso Paste + 1 tsp Honey",
        tip: "Miso gives the fermented umami backbone, Sriracha delivers chili and garlic, and honey rounds out the traditional sweetness.",
      },
    ],
    spicyGuide: {
      level: 3,
      label: "Bold Savory Heat",
      scovilleEstimate: "2,000 - 3,000 SHU",
      firstTimerTip:
        'Start with 1 teaspoon rather than a full tablespoon. Melt extra butter or stir in 2 tablespoons of heavy cream for a "Rose Gochujang" pasta taste.',
    },
    tryGuide: {
      difficulty: "Beginner",
      prepTime: "2 min",
      cookTime: "6 min",
      servings: "1 serving",
      toolsNeeded: ["Small saucepan", "Tongs", "Whisk or spoon"],
    },
  },
  {
    id: "p-sesameoil",
    vendorId: "vendor-gisan",
    vendorName: "Gisan Oil Mill",
    nameKo: "방앗간 생 들기름 & 참기름",
    nameEn: "Cold-Pressed Toasted Sesame Oil",
    category: "Oils",
    corner: "food",
    situationalTags: ["non-spicy", "vegan-gf", "pre-trip"],
    priceUsd: 16.99,
    caption:
      "A drizzle over plain rice. Fresh-pressed, nutty aroma.",
    hashtags: ["sesameoil", "chamgireum", "pantry", "nonspicy"],
    emoji: "🫙",
    gradient: "from-yellow-600 via-amber-500 to-orange-400",
    imageUrl: "/images/sesame-oil.jpg",
    raw: "참깨 100% (국산 참깨)",
    status: "Published",
    likes: 17094,
    nonGmo: true,
    recipe: {
      title: "Golden Egg Butter Rice (Gyeran Bap)",
      time: "5 min",
      steps: [
        "Scoop 1 bowl piping hot freshly steamed rice into a warm bowl.",
        "Place 1 pat (10g) salted butter in the center; let the hot rice melt it for 30 seconds.",
        "Fry 1 or 2 eggs sunny-side up in a pan so the yolks remain completely runny.",
        "Slide eggs over the rice. Drizzle 1 tsp artisanal toasted sesame oil and 1 tsp low-sodium soy sauce. Break the yolk, mix well, and savor immediately.",
      ],
    },
    substitutes: [
      {
        original: "Toasted Korean Sesame Oil",
        substitute:
          "Japanese Toasted Sesame Oil (Kadoya) or Toasted Perilla Seed Oil",
        tip: 'Make sure the bottle specifies "TOASTED" or "DARK" sesame oil. Regular cold-pressed clear sesame oil has almost no aroma and will not work.',
      },
    ],
    spicyGuide: {
      level: 0,
      label: "Zero Spice (100% Nutty Comfort)",
      firstTimerTip:
        "Completely non-spicy. Ideal for children, heat-sensitive eaters, and comforting late-night meals.",
    },
    tryGuide: {
      difficulty: "Beginner",
      prepTime: "1 min",
      cookTime: "4 min",
      servings: "1 serving",
      toolsNeeded: ["Frying pan", "Bowl", "Spoon"],
    },
  },
  {
    id: "p-convenience-ramen",
    vendorId: "vendor-kspot",
    vendorName: "Hangang River K-Spot Crew",
    nameKo: "한강공원 편의점 라면 & 치즈 소시지 조합",
    nameEn: "Hangang River Park Convenience Store Ramen Pack",
    category: "Produce & Snacks",
    corner: "food",
    situationalTags: ["convenience-store", "pre-trip"],
    priceUsd: 8.99,
    caption:
      "Han River foil-bowl ramen. Noodles by the water, under the night breeze.",
    hashtags: ["hangangramen", "conveniencestore", "seoultrip", "musttry"],
    emoji: "🍜",
    gradient: "from-indigo-600 via-purple-600 to-pink-500",
    imageUrl: "/images/ramen.jpg",
    raw: "유탕면, 라면분말스프, 건더기스프, 모짜렐라치즈(국산원유), 어육소시지",
    status: "Published",
    likes: 39512,
    recipe: {
      title: "How to Recreate Hangang Foil Ramen at Home",
      time: "6 min",
      steps: [
        "Place noodles, soup base, and vegetable mix into a shallow wide metal saucepan or disposable aluminum bowl.",
        "Pour 400ml boiling water. Cook on high induction heat for exactly 3 minutes 30 seconds, gently aerating the noodles with chopsticks.",
        "At the 2-minute mark, crack 1 fresh egg directly onto the simmering broth. Do not break the yolk!",
        "Turn off heat, drape 1 slice American cheese or mozzarella over top, and scatter sliced mini cocktail sausage. Eat straight from the bowl with kimchi.",
      ],
    },
    substitutes: [
      {
        original: "Korean Foil Induction Bowl",
        substitute: "Shallow 8-inch stainless skillet or wide saucepan",
        tip: "The secret is shallow high-surface evaporation, which concentrates the broth and cooks the curly noodles evenly.",
      },
    ],
    spicyGuide: {
      level: 3,
      label: "Classic Shin Ramyun Heat",
      scovilleEstimate: "2,700 SHU",
      firstTimerTip:
        "Drape American cheese over the broth and stir in the egg yolk. It turns the spicy soup into a rich, velvety ramen stew.",
    },
    tryGuide: {
      difficulty: "Beginner",
      prepTime: "2 min",
      cookTime: "4 min",
      servings: "1 serving",
      toolsNeeded: ["Shallow saucepan", "Chopsticks", "Timer"],
    },
  },
  {
    id: "p-sweetpotato",
    vendorId: "vendor-haenam",
    vendorName: "Haenam Harvest Farm",
    nameKo: "해남 꿀고구마 & 비건 간식",
    nameEn: "Honey Sweet Potatoes (Gunggoguma) & Vegan Snack",
    category: "Produce & Snacks",
    corner: "food",
    situationalTags: ["non-spicy", "vegan-gf"],
    priceUsd: 18.99,
    caption:
      "Roasted until the skin cracks and honey oozes out. A winter snack, Seoul-style.",
    hashtags: ["sweetpotato", "gunggoguma", "koreansnack", "vegan"],
    emoji: "🍠",
    gradient: "from-amber-500 via-orange-500 to-rose-500",
    imageUrl: "/images/sweet-potato.jpg",
    raw: "고구마(국산) 100%",
    status: "Published",
    likes: 22340,
    nonGmo: true,
    recipe: {
      title: "Caramelized Oven Roasted Gunggoguma",
      time: "45 min",
      steps: [
        "Wash sweet potatoes thoroughly with water. Leave skin on and pat dry.",
        "Preheat oven or air fryer to 200°C (400°F).",
        "Line a baking tray with foil and roast undisturbed for 40-45 minutes until soft and caramelized juice leaks onto foil.",
        "Let rest 5 minutes. Split open while steaming hot and enjoy plain, or pair with cold Dongchimi (radish kimchi) like a true Seoulite.",
      ],
    },
    substitutes: [
      {
        original: "Korean Honey Sweet Potato (Beniharuka)",
        substitute: "Japanese Murasaki or Jewel Sweet Potato",
        tip: "Look for purple skin with yellow/cream flesh at Asian groceries. Avoid American orange yams if you want the dense honey texture.",
      },
    ],
    spicyGuide: {
      level: 0,
      label: "Naturally Sweet (Zero Spice)",
      firstTimerTip:
        "100% single ingredient, gluten-free, plant-based comfort snack.",
    },
    tryGuide: {
      difficulty: "Beginner",
      prepTime: "3 min",
      cookTime: "40 min",
      servings: "2-4 servings",
      toolsNeeded: ["Air fryer or oven", "Baking foil", "Tongs"],
    },
  },
  {
    id: "p-cica-ampoule",
    vendorId: "vendor-kglow",
    vendorName: "K-Glow Lab Seoul",
    nameKo: "시카 마다가스카르 센텔라 카밍 앰플",
    nameEn: "Centella Asiatica Calming Barrier Ampoule",
    category: "Other",
    corner: "beauty",
    situationalTags: ["vegan-gf", "pre-trip"],
    priceUsd: 22.0,
    caption:
      "From Olive Young. 100% pure Centella, for redness overnight.",
    hashtags: ["kbeauty", "glassskin", "centella", "cica"],
    emoji: "💧",
    gradient: "from-teal-500 via-emerald-400 to-cyan-300",
    imageUrl: "/images/centella.jpg",
    raw: "병풀추출물(Centella Asiatica Extract) 100%",
    status: "Published",
    likes: 29400,
    nonGmo: true,
    recipe: {
      title: "The 3-Minute 7-Skin Glass Barrier Routine",
      time: "3 min",
      steps: [
        "After cleansing, apply 3 drops directly onto forehead and cheeks.",
        "Pat gently into skin using the warmth of your palms until fully absorbed (do not rub).",
        "For irritated dry spots, soak a thin cotton pad with ampoule and leave on cheeks for 5 minutes as a soothing mask.",
      ],
    },
    substitutes: [
      {
        original: "Centella Asiatica (Gotu Kola)",
        substitute: "Pure Aloe Barbadensis Leaf Juice + Madecassoside Serum",
        tip: "If Cica is unavailable at Sephora or Ulta, combine high-purity Aloe gel with La Roche-Posay Cicaplast for similar redness relief.",
      },
    ],
    spicyGuide: {
      level: 0,
      label: "Zero Irritation (Hypoallergenic)",
      firstTimerTip:
        "Dermatologist tested, fragrance-free, safe for eczema and acne-prone skin.",
    },
    tryGuide: {
      difficulty: "Beginner",
      prepTime: "1 min",
      cookTime: "3 min",
      servings: "Daily AM/PM",
      toolsNeeded: ["Palms", "Cotton pads (optional)"],
    },
  },
  {
    id: "p-yeouido-park",
    vendorId: "vendor-kspots",
    vendorName: "Seoul Urban Explorer",
    nameKo: "여의도 한강공원 즉석라면 & 피크닉 가이드",
    nameEn: "Yeouido Hangang River Picnic & Sunset Spot Guide",
    category: "Other",
    corner: "places",
    situationalTags: ["pre-trip", "convenience-store"],
    priceUsd: 0.0,
    caption:
      "Sunset, river breeze, rental mat, and bubbling foil ramen.",
    hashtags: ["seoulguide", "hangangpark", "yeouido", "travelkorea"],
    emoji: "📍",
    gradient: "from-blue-600 via-indigo-500 to-purple-600",
    imageUrl: "/images/hangang.jpg",
    raw: "위치: 서울 영등포구 여의동로 330 (여의나루역 2번 출구 바로 앞)",
    status: "Published",
    likes: 51200,
    recipe: {
      title: "Yeouido Park Like a Local",
      time: "2 hours",
      steps: [
        "Take Seoul Subway Line 5 to Yeouinaru Station (여의나루역) and exit through Exit 2.",
        "Rent a picnic mat (₩3,000) from the station vendor or bring your own.",
        "Head to the floating GS25 or CU convenience store on the river bank.",
        "Grab your favorite ramen pack, add raw egg and cheese, and scan the barcode on the automatic boiling cooker.",
        "Sit on the grass facing the Mapo Bridge sunset and enjoy with chilled peach iced tea.",
      ],
    },
    substitutes: [
      {
        original: "Yeouido Hangang Park",
        substitute:
          "Banpo Hangang Park (Rainbow Bridge Show) or Mangwon Hangang Park",
        tip: "If Yeouido is too crowded on weekends, Banpo Park has the famous Moonlight Rainbow Fountain show every night at 7:30 PM.",
      },
    ],
    spicyGuide: {
      level: 0,
      label: "Outdoor Adventure",
      firstTimerTip:
        "Download Naver Map or KakaoMap app before your trip; Google Maps has limited walking directions in Korea.",
    },
    tryGuide: {
      difficulty: "Beginner",
      prepTime: "10 min",
      cookTime: "2 hours",
      servings: "Solo or Group",
      toolsNeeded: [
        "T-Money transit card",
        "Picnic mat",
        "Comfortable sneakers",
      ],
    },
  },
];

export function buildSeed(): Product[] {
  return defs.map((d) => {
    const draft = generateDraft({
      nameKo: d.nameKo,
      nameEn: d.nameEn,
      category: d.category,
      koreanIngredientsRaw: d.raw,
    });
    if (d.nonGmo) draft.badges.nonGmo = true;
    if (d.id === "p-sesameoil") draft.badges.spiceLevel = 0;
    if (d.id === "p-kimchi") draft.badges.spiceLevel = 3;
    if (d.id === "p-gochujang") draft.badges.spiceLevel = 3;
    const ts = now();
    return {
      ...draft,
      id: d.id,
      vendorId: d.vendorId,
      vendorName: d.vendorName,
      nameKo: d.nameKo,
      nameEn: d.nameEn,
      category: d.category,
      corner: d.corner,
      situationalTags: d.situationalTags,
      priceUsd: d.priceUsd,
      purchaseUrl: "",
      videoUrl: "",
      imageUrl: d.imageUrl,
      caption: d.caption,
      hashtags: d.hashtags,
      emoji: d.emoji,
      gradient: d.gradient,
      koreanIngredientsRaw: d.raw,
      status: d.status,
      likes: d.likes,
      createdAt: ts,
      updatedAt: ts,
      substitutes: d.substitutes,
      spicyGuide: d.spicyGuide,
      tryGuide: d.tryGuide,
      recipe: d.recipe ?? draft.recipe,
      warnings: [],
    };
  });
}
