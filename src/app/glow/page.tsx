"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  Search,
  Volume2,
  Bookmark,
  Check,
  ShieldCheck,
  Heart,
  Droplets,
  Sun,
  Flame,
  ExternalLink,
} from "lucide-react";
import KSceneNav from "@/components/KSceneNav";

interface BeautyProduct {
  id: string;
  category: "soothing" | "barrier" | "glass-skin" | "anti-aging";
  brand: string;
  nameEn: string;
  nameKo: string;
  oliveRank: string;
  step: string;
  heroIngredient: string;
  skinType: string;
  whyItWorks: string;
  priceKrw: string;
  priceUsd: string;
}

const PRODUCTS: BeautyProduct[] = [
  {
    id: "anua-heartleaf-77",
    category: "soothing",
    brand: "Anua",
    nameEn: "Heartleaf 77% Soothing Toner",
    nameKo: "아누아 어성초 77 수딩 토너",
    oliveRank: "#1 Olive Young Toner Awards",
    step: "Step 1: Prep & Calming",
    heroIngredient: "77% Houttuynia Cordata (Heartleaf) Extract",
    skinType: "Acne-prone, Sensitive, Irritated",
    whyItWorks: "Rapidly calms facial redness, balances sebum production without sticky residue, and cools flushed skin.",
    priceKrw: "₩21,000",
    priceUsd: "~$15.80",
  },
  {
    id: "beauty-of-joseon-sun",
    category: "glass-skin",
    brand: "Beauty of Joseon",
    nameEn: "Relief Sun: Rice + Probiotics (SPF50+ PA++++)",
    nameKo: "조선미녀 맑은쌀선크림",
    oliveRank: "Global Viral #1 K-Sunscreen",
    step: "Step 4: Sunscreen Protection",
    heroIngredient: "30% Rice Extract + Grain Fermented Probiotics",
    skinType: "All Skin Types (Zero White Cast)",
    whyItWorks: "Lightweight cream texture absorbs like a light moisturizer, leaves dewy glass-skin finish with zero eye sting.",
    priceKrw: "₩18,000",
    priceUsd: "~$13.50",
  },
  {
    id: "torriden-dive-in",
    category: "barrier",
    brand: "Torriden",
    nameEn: "DIVE-IN Low Molecular Hyaluronic Acid Serum",
    nameKo: "토리든 다이브인 저분자 히알루론산 세럼",
    oliveRank: "#1 Hydrating Serum 3 Years Consecutive",
    step: "Step 2: Deep Hydration",
    heroIngredient: "5-D Complex Low Molecular Hyaluronic Acid + Malachite",
    skinType: "Dehydrated, Tight, Combination",
    whyItWorks: "Penetrates deep into dermal layers for instant inner-skin hydration without surface stickiness.",
    priceKrw: "₩22,000",
    priceUsd: "~$16.50",
  },
  {
    id: "cosrx-snail-96",
    category: "barrier",
    brand: "COSRX",
    nameEn: "Advanced Snail 96 Mucin Power Essence",
    nameKo: "코스알엑스 어드밴스드 스네일 96 뮤신 파워 에센스",
    oliveRank: "Cult Classic Global Holy Grail",
    step: "Step 2: Repair & Glow",
    heroIngredient: "96.3% Snail Secretion Filtrate + Sodium Hyaluronate",
    skinType: "Dull, Damaged Skin Barrier, Dry",
    whyItWorks: "Restores elasticity, fades acne hyperpigmentation, and creates an instant bouncy honey-skin glow.",
    priceKrw: "₩23,000",
    priceUsd: "~$17.20",
  },
  {
    id: "skin1004-centella",
    category: "soothing",
    brand: "SKIN1004",
    nameEn: "Madagascar Centella Asiatica Ampoule",
    nameKo: "스킨1004 마다가스카르 센텔라 앰플",
    oliveRank: "#1 Pure Cica Soothing Ampoule",
    step: "Step 2: Calming Active",
    heroIngredient: "100% Raw Centella Asiatica Extract",
    skinType: "Sensitive, Redness, Reactive",
    whyItWorks: "Pure single-origin Cica calms breakouts, soothes micro-inflammation, and strengthens compromised skin barriers.",
    priceKrw: "₩24,000",
    priceUsd: "~$18.00",
  },
  {
    id: "aestura-atobarrier",
    category: "barrier",
    brand: "AESTURA",
    nameEn: "Atobarrier 365 Ceramide Cream",
    nameKo: "에스트라 아토베리어365 크림",
    oliveRank: "Dermatologist #1 Ceramide Barrier Cream",
    step: "Step 3: Moisture Seal",
    heroIngredient: "DermaON Triple Barrier (Ceramide, Cholesterol, Fatty Acids)",
    skinType: "Extremely Dry, Flaky, Winter Skin",
    whyItWorks: "Micro-capsules melt on contact to lock in moisture for 120 hours; protects against harsh wind and air conditioning.",
    priceKrw: "₩33,000",
    priceUsd: "~$24.80",
  },
  {
    id: "mediheal-teatree",
    category: "soothing",
    brand: "Mediheal",
    nameEn: "Teatree Essential Sheet Mask (10-Pack)",
    nameKo: "메디힐 티트리 에센셜 마스크팩",
    oliveRank: "All-Time #1 Sheet Mask in Korea",
    step: "Special Care: SOS Calming",
    heroIngredient: "Tea Tree Active 3X + 4-Terpineol",
    skinType: "Breakouts, Inflamed Pores, Post-Flight",
    whyItWorks: "Biodegradable cellulose sheet adheres tightly, cooling temperature by 4°C and calming angry cystic bumps overnight.",
    priceKrw: "₩20,000",
    priceUsd: "~$15.00",
  },
  {
    id: "round-lab-dokdo",
    category: "glass-skin",
    brand: "Round Lab",
    nameEn: "1025 Dokdo Deep Sea Water Toner",
    nameKo: "라운드랩 1025 독도 토너",
    oliveRank: "Clean Beauty #1 Gentle Exfoliating Toner",
    step: "Step 1: Daily Micro-Texture Smoothing",
    heroIngredient: "Ulleungdo Deep Sea Mineral Water + Hatching EX-07",
    skinType: "Rough Texture, Clogged Pores, Sensitive",
    whyItWorks: "Gently exfoliates dead skin cells with enzyme technology while infusing 72 natural deep sea minerals.",
    priceKrw: "₩19,000",
    priceUsd: "~$14.20",
  },
];

const STORE_PHRASES = [
  {
    ko: "민감성 피부에 맞는 제품 추천해 주세요.",
    romaja: "Mingamseong pibue manneun jepum chucheonhae juseyo.",
    en: "Please recommend products suitable for sensitive skin.",
  },
  {
    ko: "이거 여기서 제일 잘 팔리는 베스트셀러인가요?",
    romaja: "Igeo yeogiseo jeil jal pallineun beseuteuselloringayo?",
    en: "Is this the number one bestseller in this category here?",
  },
  {
    ko: "테스터 제품 얼굴이나 손등에 발라 봐도 되나요?",
    romaja: "Teseuteo jepum eolgurina sondeunge balla bwado doenayo?",
    en: "May I try this tester on my hand or face?",
  },
  {
    ko: "택스 리펀(Tax Refund) 영수증 끊어주세요!",
    romaja: "Taekseu ripeon yeongsujeung kkeuneojuseyo!",
    en: "Please give me a tax refund receipt! (Bring passport)",
  },
];

export default function GlowPage() {
  const [category, setCategory] = useState<"all" | "soothing" | "barrier" | "glass-skin" | "anti-aging">("all");
  const [query, setQuery] = useState("");
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("kscene_saved_glow");
      if (saved) setSavedIds(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const toggleSave = (id: string) => {
    const updated = { ...savedIds, [id]: !savedIds[id] };
    setSavedIds(updated);
    try {
      localStorage.setItem("kscene_saved_glow", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleSpeak = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ko-KR";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const filtered = PRODUCTS.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      p.brand.toLowerCase().includes(q) ||
      p.nameEn.toLowerCase().includes(q) ||
      p.nameKo.includes(q) ||
      p.heroIngredient.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans pb-20">
      <KSceneNav active="glow" />

      {/* Hero Header */}
      <section className="border-b border-stone-800 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-950 px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-3 py-1 text-xs font-bold text-rose-400 border border-rose-500/20">
            <Sparkles size={14} />
            <span>K-GLOW LAB · OLIVE YOUNG DECRYPTER</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Olive Young Cult Skincare Decrypter
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-stone-400 leading-relaxed">
            The definitive English guide to Korea&apos;s award-winning skincare holy grails, active ingredient science,
            and store counter phrases with native audio.
          </p>

          {/* Search Bar */}
          <div className="mx-auto max-w-md pt-2">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-stone-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search brand, ingredient (cica, snail, rice), or product..."
                className="w-full rounded-2xl border border-stone-800 bg-stone-900/80 py-2.5 pl-10 pr-4 text-sm text-stone-100 placeholder-stone-500 focus:border-rose-500 focus:outline-none focus:ring-1 focus:ring-rose-500"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-1.5 pt-2 flex-wrap">
            {[
              { id: "all", label: "✨ All Cult Favorites" },
              { id: "soothing", label: "🌿 Calming & Redness (Cica / Heartleaf)" },
              { id: "barrier", label: "💧 Deep Moisture & Barrier (Ceramides)" },
              { id: "glass-skin", label: "✨ Glass Skin Glow & SPF (Rice / Niacinamide)" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategory(tab.id as any)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  category === tab.id
                    ? "bg-rose-600 text-white shadow-sm"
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
        {/* In-Store Counter Survival Phrases Bar */}
        <section className="mb-10 rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Olive Young In-Store Survival Phrases</span>
            </div>
            <span className="text-[11px] text-stone-400">Bring passport for tax refunds!</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {STORE_PHRASES.map((sp, idx) => (
              <div key={idx} className="rounded-xl bg-stone-900/90 p-3 border border-stone-800 flex flex-col justify-between text-xs space-y-1">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-white">{sp.ko}</p>
                    <button
                      onClick={() => handleSpeak(sp.ko)}
                      className="p-1 rounded-full text-stone-400 hover:text-rose-400 transition"
                      title="Listen"
                    >
                      <Volume2 size={13} />
                    </button>
                  </div>
                  <p className="text-[11px] text-stone-400 italic">{sp.romaja}</p>
                </div>
                <p className="text-[11px] text-rose-300 font-medium pt-1">&ldquo;{sp.en}&rdquo;</p>
              </div>
            ))}
          </div>
        </section>

        {/* Product Cards */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-800 text-xs text-stone-400 font-medium">
          <span>Showing {filtered.length} cult bestsellers</span>
          <span>Prices based on standard Seoul Olive Young retail</span>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((p) => {
            const isSaved = !!savedIds[p.id];
            return (
              <article
                key={p.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-800 bg-stone-900/60 p-5 shadow-sm hover:border-stone-700 transition"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 bg-rose-500/10 px-2.5 py-0.5 rounded-full border border-rose-500/20">
                      {p.oliveRank}
                    </span>
                    <button
                      onClick={() => toggleSave(p.id)}
                      className={`p-1.5 rounded-full transition ${
                        isSaved ? "text-amber-400 bg-amber-400/10" : "text-stone-500 hover:text-stone-300"
                      }`}
                      title={isSaved ? "Saved to Wishlist" : "Save to Wishlist"}
                    >
                      <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
                    </button>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-stone-400">{p.brand}</span>
                    <h2 className="text-lg font-black text-white leading-tight">
                      {p.nameEn}
                    </h2>
                    <div className="flex items-center gap-1.5 pt-0.5 text-stone-400 text-sm font-serif">
                      <span>{p.nameKo}</span>
                      <button
                        onClick={() => handleSpeak(p.nameKo)}
                        className="text-stone-500 hover:text-rose-400 transition"
                        title="Listen Korean name for store staff"
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Active Hero Ingredient */}
                  <div className="rounded-xl bg-stone-950 p-3 border border-stone-800 space-y-1 text-xs">
                    <div className="flex items-center gap-1.5 font-bold text-rose-400 text-[11px]">
                      <Droplets size={12} />
                      <span>HERO ACTIVE INGREDIENT</span>
                    </div>
                    <p className="font-semibold text-stone-100">{p.heroIngredient}</p>
                    <p className="text-[11px] text-stone-400">{p.whyItWorks}</p>
                  </div>

                  {/* Routine Step & Skin Type */}
                  <div className="flex items-center justify-between text-xs text-stone-400 pt-1">
                    <span className="text-stone-300 font-medium">{p.step}</span>
                    <span className="text-stone-400 text-[11px]">Type: {p.skinType}</span>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="pt-4 border-t border-stone-800/80 mt-4 flex items-center justify-between">
                  <div>
                    <span className="text-base font-black text-white">{p.priceKrw}</span>
                    <span className="text-xs text-stone-400 ml-1.5">({p.priceUsd})</span>
                  </div>
                  <button
                    onClick={() => handleSpeak(p.nameKo)}
                    className="rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white px-3.5 py-1.5 text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
                  >
                    <Volume2 size={14} />
                    <span>Play to Staff</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
