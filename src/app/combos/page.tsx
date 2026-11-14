"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Flame,
  Clock,
  Search,
  Volume2,
  Check,
  Sparkles,
  Utensils,
  Store,
  DollarSign,
  Heart,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import KSceneNav from "@/components/KSceneNav";

interface ComboRecipe {
  id: string;
  category: "spicy" | "comfort" | "sweet";
  titleEn: string;
  titleKo: string;
  creatorTag: string;
  heatLevel: number; // 0 to 5
  store: "CU" | "GS25" | "7-Eleven" | "All Stores";
  prepTime: string;
  priceKrw: string;
  priceUsd: string;
  ingredients: { en: string; ko: string }[];
  microwave: { store1000w: string; home700w: string };
  steps: string[];
  survivalTip: string;
}

const COMBOS: ComboRecipe[] = [
  {
    id: "mark-meal",
    category: "spicy",
    titleEn: "The Legendary 'Mark Meal' (GOT7 Viral Hack)",
    titleKo: "마크정식 (자이언트 떡볶이 + 스파게티 컵라면)",
    creatorTag: "Viral K-Pop Fandom Invention",
    heatLevel: 3,
    store: "All Stores",
    prepTime: "5 mins",
    priceKrw: "₩5,400",
    priceUsd: "~$4.05",
    ingredients: [
      { en: "Instant Spicy Rice Cake Cup (Giant Tteokbokki)", ko: "자이언트 떡볶이 컵" },
      { en: "Ottogi Spaghetti Ramen Cup", ko: "오뚜기 스파게티 컵라면" },
      { en: "String Cheese (2 sticks)", ko: "스트링 치즈 2개" },
      { en: "Vienna Sausage Stick (e.g. Uiseong Garlic)", ko: "의성마늘 프랑크 소시지" },
    ],
    microwave: { store1000w: "1 min 30 sec", home700w: "2 mins" },
    steps: [
      "Cook instant tteokbokki and ramen cup with boiling water separately as directed.",
      "Drain water from spaghetti ramen, then pour both noodles and sauce directly into the tteokbokki container.",
      "Slice the vienna sausage on top and shred the string cheese across the surface.",
      "Microwave until cheese melts into a bubbling golden stretch layer. Mix well before eating!",
    ],
    survivalTip: "Pair with Banana Milk or Peach Coolpis to extinguish the lingering chili pepper burn.",
  },
  {
    id: "buldak-carbonara-deluxe",
    category: "spicy",
    titleEn: "Buldak Cream Carbonara Deluxe Hack",
    titleKo: "까르보 불닭볶음면 치즈 꿀조합",
    creatorTag: "TikTok 100M+ Views Recipe",
    heatLevel: 4,
    store: "All Stores",
    prepTime: "4 mins",
    priceKrw: "₩4,200",
    priceUsd: "~$3.15",
    ingredients: [
      { en: "Buldak Carbonara Cup Ramen", ko: "까르보 불닭볶음면 큰컵" },
      { en: "Convenience Store Soft-Boiled Egg (Gamdongran)", ko: "감동란 반숙계란" },
      { en: "Shredded Mozzarella Cheese Pack", ko: "슈레드 모짜렐라 치즈" },
      { en: "Triangle Tuna Mayo Kimbap (for leftover sauce)", ko: "참치마요 삼각김밥" },
    ],
    microwave: { store1000w: "50 sec", home700w: "1 min 15 sec" },
    steps: [
      "Cook noodles with hot water, drain almost all water (leave ~3 tablespoons).",
      "Add spicy sauce packet and cheese seasoning powder; stir thoroughly.",
      "Peel soft-boiled egg and place in center. Top generously with shredded mozzarella.",
      "Microwave until cheese melts. Break egg yolk into spicy sauce for ultimate creamy emulsion!",
      "Pro tip: Crush your triangle kimbap into the leftover sauce at the bottom for spicy risotto!",
    ],
    survivalTip: "The runny egg yolk cuts the scoville burn in half while elevating richness.",
  },
  {
    id: "k-idol-sandwich",
    category: "comfort",
    titleEn: "Inkigayo K-Idol Broadcast Sandwich Hack",
    titleKo: "아이돌 인기가요 샌드위치 꿀조합",
    creatorTag: "SBS Music Show Waiting Room Legend",
    heatLevel: 0,
    store: "GS25",
    prepTime: "2 mins (No Cooking)",
    priceKrw: "₩4,100",
    priceUsd: "~$3.10",
    ingredients: [
      { en: "GS25 Idol Sandwich (Egg Salad & Cabbage slaw)", ko: "아이돌 샌드위치" },
      { en: "Binggrae Banana Flavored Milk", ko: "빙그레 바나나맛 우유" },
    ],
    microwave: { store1000w: "None (Eat cold)", home700w: "None" },
    steps: [
      "Unwrap the multi-layered sandwich: Layer 1 is savory egg potato salad, Layer 2 is sweet strawberry jam, Layer 3 is crunchy cabbage crab slaw.",
      "Take a large bite capturing all three layers at once — sweet, savory, and creamy harmony.",
      "Sip cold Banana Milk through the tiny yellow straw between bites.",
    ],
    survivalTip: "Zero spice! Ideal for early mornings, train rides, or hangover recovery.",
  },
  {
    id: "omori-fried-chicken",
    category: "comfort",
    titleEn: "Omori Aged Kimchi Jjigae Ramen + Fried Chicken",
    titleKo: "오모리 김치찌개 라면 + 편의점 바삭 치킨 꼬치",
    creatorTag: "GS25 Exclusive Cult Favorite",
    heatLevel: 2,
    store: "GS25",
    prepTime: "4 mins",
    priceKrw: "₩4,600",
    priceUsd: "~$3.45",
    ingredients: [
      { en: "GS25 Omori Kimchi Jjigae Cup Ramen (with real aged kimchi pouch)", ko: "오모리 김치찌개 라면" },
      { en: "Convenience Store Hot Bar / Crispy Boneless Chicken", ko: "매콤 바삭 통다리 치킨 꼬치" },
    ],
    microwave: { store1000w: "1 min 20 sec", home700w: "1 min 50 sec" },
    steps: [
      "Empty ramen powder and the real aged fermented kimchi pouch into the cup.",
      "Add boiling water to inside fill line and microwave for intense soup extraction.",
      "Cut the fried chicken skewer into bite-sized chunks and immerse directly into the bubbling spicy-sour broth.",
      "The crispy batter absorbs rich kimchi broth like Korean-style chicken katsu!",
    ],
    survivalTip: "Real fermented kimchi gives deep umami broth that tastes like homemade 1-hour simmered stew.",
  },
  {
    id: "shin-ramyun-fried-rice",
    category: "comfort",
    titleEn: "Shin Ramyun Cup Fried Rice (신라면 볶음밥)",
    titleKo: "신라면 컵 볶음밥",
    creatorTag: "Korean University Dorm Staple",
    heatLevel: 2,
    store: "All Stores",
    prepTime: "3 mins",
    priceKrw: "₩3,800",
    priceUsd: "~$2.85",
    ingredients: [
      { en: "Small Shin Ramyun Cup", ko: "신라면 소컵" },
      { en: "Hetbahn Instant White Rice", ko: "오뚜기/햇반 즉석밥" },
      { en: "Raw or Boiled Egg + Sesame Oil packet", ko: "계란 1개 + 참기름" },
    ],
    microwave: { store1000w: "1 min", home700w: "1 min 30 sec" },
    steps: [
      "Crush dry noodles finely inside the cup before opening. Add soup powder.",
      "Add just enough warm water to submerge the crushed noodles (below normal line).",
      "Microwave instant rice for 1 min. Mix rice into the ramyun cup with egg and sesame oil.",
      "Flip the cup upside down onto a paper plate for restaurant-style dome fried rice presentation!",
    ],
    survivalTip: "Incredible savory-spicy flavor packed into every grain of rice.",
  },
  {
    id: "ice-pouch-cocktail",
    category: "sweet",
    titleEn: "Convenience Store Pouch Drink Ice Cup Mix",
    titleKo: "얼음컵 파우치 음료 + 탄산수 에이드",
    creatorTag: "Seoul Summer TikTok Icon",
    heatLevel: 0,
    store: "All Stores",
    prepTime: "1 min (Zero Cooking)",
    priceKrw: "₩2,800",
    priceUsd: "~$2.10",
    ingredients: [
      { en: "Large Ice Cup (Venti size)", ko: "빅 아이스컵" },
      { en: "Blue Lemonade or Sweet Peach Tea Pouch", ko: "블루레몬에이드 파우치" },
      { en: "Chilsung Cider or Milkis can", ko: "칠성사이다 or 밀키스" },
    ],
    microwave: { store1000w: "None", home700w: "None" },
    steps: [
      "Open the clear ice cup and tear open the colorful foil pouch drink.",
      "Pour 70% of the fruit pouch drink over the ice.",
      "Top off with sparkling Chilsung Cider or Milkis for fizzy gradient layers.",
      "Snap your vibrant neon aesthetic drink video against the Seoul city street!",
    ],
    survivalTip: "Super refreshing on warm days or right after eating fiery Buldak ramen.",
  },
];

const STORE_PHRASES = [
  {
    ko: "전자레인지 어디에 있어요?",
    romaja: "Jeonjareinji eodie isseoyo?",
    en: "Where is the microwave?",
  },
  {
    ko: "나무젓가락 하나 더 주실 수 있나요?",
    romaja: "Namujeotgarak hana deo jusil su innayo?",
    en: "Could I have one more pair of wooden chopsticks?",
  },
  {
    ko: "뜨거운 물은 저쪽 온수기에서 받으면 되나요?",
    romaja: "Tteugeoun mureun jeojjok onsugieseo badeumyeon doenayo?",
    en: "Do I get hot water from the dispenser over there?",
  },
  {
    ko: "봉투 하나만 추가해 주세요!",
    romaja: "Bongtu hanaman chugahae juseyo!",
    en: "Please add a plastic shopping bag!",
  },
];

export default function CombosPage() {
  const [category, setCategory] = useState<"all" | "spicy" | "comfort" | "sweet">("all");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>("mark-meal");

  const handleSpeak = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ko-KR";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const filtered = COMBOS.filter((c) => {
    if (category !== "all" && c.category !== category) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      c.titleEn.toLowerCase().includes(q) ||
      c.titleKo.includes(q) ||
      c.ingredients.some((i) => i.en.toLowerCase().includes(q) || i.ko.includes(q))
    );
  });

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans pb-20">
      <KSceneNav active="combos" />

      {/* Hero Header */}
      <section className="border-b border-stone-800 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-950 px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-400 border border-amber-500/20">
            <Store size={14} />
            <span>K-COMBOS TASTE LAB · CU · GS25 · 7-ELEVEN</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Viral Convenience Store Recipe Hacks
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-stone-400 leading-relaxed">
            The legendary combination recipes from TikTok and K-Pop stars. Complete with shelf shopping lists in Korean,
            store microwave timers, and Scoville heat management tips.
          </p>

          {/* Search Bar */}
          <div className="mx-auto max-w-md pt-2">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-stone-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search recipe, Buldak, tteokbokki, or egg..."
                className="w-full rounded-2xl border border-stone-800 bg-stone-900/80 py-2.5 pl-10 pr-4 text-sm text-stone-100 placeholder-stone-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-1.5 pt-2 flex-wrap">
            {[
              { id: "all", label: "✨ All Viral Hacks" },
              { id: "spicy", label: "🔥 Fiery Noodle & Cheese Hacks" },
              { id: "comfort", label: "🍲 Late-Night Comfort & Soup" },
              { id: "sweet", label: "🍧 Ice Pouch Drinks & Desserts" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategory(tab.id as any)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  category === tab.id
                    ? "bg-amber-500 text-stone-950 font-black shadow-sm"
                    : "bg-stone-900 text-stone-400 hover:text-stone-200 hover:bg-stone-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <main className="mx-auto max-w-5xl px-4 pt-10">
        {/* Convenience Store Phrases Bar */}
        <section className="mb-10 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <Store size={14} />
              <span>Korean Convenience Store Survival Phrases</span>
            </div>
            <span className="text-[11px] text-stone-400">Microwaves are usually 1000W in store!</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {STORE_PHRASES.map((sp, idx) => (
              <div key={idx} className="rounded-xl bg-stone-900/90 p-3 border border-stone-800 flex flex-col justify-between text-xs space-y-1">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-white">{sp.ko}</p>
                    <button
                      onClick={() => handleSpeak(sp.ko)}
                      className="p-1 rounded-full text-stone-400 hover:text-amber-400 transition"
                      title="Listen"
                    >
                      <Volume2 size={13} />
                    </button>
                  </div>
                  <p className="text-[11px] text-stone-400 italic">{sp.romaja}</p>
                </div>
                <p className="text-[11px] text-amber-300 font-medium pt-1">&ldquo;{sp.en}&rdquo;</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recipe Cards */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-800 text-xs text-stone-400 font-medium">
          <span>Showing {filtered.length} viral recipes</span>
          <span>Budget friendly: All combos under $4.50</span>
        </div>

        <div className="mt-6 space-y-5">
          {filtered.map((c) => {
            const isExpanded = expandedId === c.id;
            return (
              <article
                key={c.id}
                className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 shadow-sm hover:border-stone-700 transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800/80 pb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                        {c.creatorTag}
                      </span>
                      <span className="text-[10px] text-stone-400 font-medium">
                        Store: {c.store}
                      </span>
                      <div className="flex items-center gap-0.5 ml-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Flame
                            key={i}
                            size={12}
                            className={i < c.heatLevel ? "text-rose-500 fill-rose-500" : "text-stone-700"}
                          />
                        ))}
                      </div>
                    </div>
                    <h2 className="text-xl font-black text-white">{c.titleEn}</h2>
                    <p className="text-sm text-stone-400 font-serif pt-0.5">{c.titleKo}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-lg font-black text-amber-400">{c.priceKrw}</p>
                      <p className="text-xs text-stone-500">({c.priceUsd}) · {c.prepTime}</p>
                    </div>
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : c.id)}
                      className="rounded-xl bg-stone-800 hover:bg-stone-700 p-2 text-stone-300 transition"
                      title={isExpanded ? "Collapse recipe" : "Expand recipe"}
                    >
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-2 space-y-4 text-xs">
                    {/* Ingredients Checklist */}
                    <div>
                      <h3 className="font-bold text-stone-300 uppercase tracking-wider text-[11px] mb-2 flex items-center gap-1.5">
                        <Utensils size={13} className="text-amber-400" />
                        <span>Convenience Store Shopping List (Show to Clerk):</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {c.ingredients.map((ing, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between rounded-xl bg-stone-950 p-2.5 border border-stone-800"
                          >
                            <div>
                              <p className="font-bold text-stone-100">{ing.ko}</p>
                              <p className="text-[11px] text-stone-400">{ing.en}</p>
                            </div>
                            <button
                              onClick={() => handleSpeak(ing.ko)}
                              className="p-1 text-stone-500 hover:text-amber-400"
                              title="Listen"
                            >
                              <Volume2 size={13} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Microwave Timer & Instructions */}
                    <div className="rounded-xl bg-stone-950/80 p-4 border border-stone-800 space-y-2.5">
                      <div className="flex items-center justify-between border-b border-stone-800/80 pb-2">
                        <span className="font-bold text-amber-400 flex items-center gap-1.5">
                          <Clock size={13} />
                          <span>Microwave Power Timer</span>
                        </span>
                        <div className="flex items-center gap-3 text-[11px] text-stone-300">
                          <span>🏪 Store (1000W): <strong className="text-white">{c.microwave.store1000w}</strong></span>
                          <span>🏠 Home (700W): <strong className="text-white">{c.microwave.home700w}</strong></span>
                        </div>
                      </div>

                      <div className="space-y-1.5 pt-1">
                        {c.steps.map((st, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-400 font-bold text-[10px] mt-0.5">
                              {i + 1}
                            </span>
                            <p className="text-stone-300 leading-relaxed">{st}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Survival Tip */}
                    <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 p-3 text-rose-300 flex items-start gap-2">
                      <Flame size={14} className="shrink-0 mt-0.5 text-rose-400" />
                      <div>
                        <span className="font-bold text-rose-400">Pro Flavor & Heat Tip: </span>
                        <span>{c.survivalTip}</span>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
