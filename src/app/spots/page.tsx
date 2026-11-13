"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  Search,
  Volume2,
  Copy,
  Check,
  Bookmark,
  Sparkles,
  Camera,
  Navigation,
  Compass,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import KSceneNav from "@/components/KSceneNav";

interface Spot {
  id: string;
  category: "kdrama" | "kpop" | "hanok" | "food";
  titleEn: string;
  titleKo: string;
  highlight: string;
  area: string;
  subway: string;
  addressKo: string;
  addressEn: string;
  photoTip: string;
  phraseKo: string;
  phraseEn: string;
  phraseRomaja: string;
}

const SPOTS: Spot[] = [
  {
    id: "queen-of-tears",
    category: "kdrama",
    titleEn: "Yongsan Family Park & Botanical Walk",
    titleKo: "용산가족공원",
    highlight: "Featured in 'Queen of Tears' (눈물의 여왕) & iconic Seoul drama confession scenes.",
    area: "Yongsan, Seoul",
    subway: "Line 4 / Gyeongui-Jungang Line Ichon Station Exit 2 (8 min walk)",
    addressKo: "서울특별시 용산구 서빙고로 185 (용산가족공원)",
    addressEn: "185 Seobinggo-ro, Yongsan-gu, Seoul",
    photoTip: "Visit around 4:30 PM (Golden Hour) near the weeping willow bridge for warm cinematic lighting.",
    phraseKo: "여기서 사진 한 장만 찍어 주실 수 있나요?",
    phraseRomaja: "Yeogiseo sajin han jangman jjigeo jusil su innayo?",
    phraseEn: "Could you please take a photo of me here?",
  },
  {
    id: "bts-hakdong",
    category: "kpop",
    titleEn: "Hakdong Park & Old BigHit Studio Alley",
    titleKo: "학동공원 & 구 빅히트 사옥 골목",
    highlight: "BTS rookie days hangout spot; swings and gazebo where members shared memories.",
    area: "Nonhyeon-dong, Gangnam",
    subway: "Line 7 Hak-dong Station Exit 10 (7 min walk)",
    addressKo: "서울특별시 강남구 논현로131길 22 (학동공원)",
    addressEn: "22 Nonhyeon-ro 131-gil, Gangnam-gu, Seoul",
    photoTip: "ARMY leaves handwritten post-it notes and photo cards near the memorial bench.",
    phraseKo: "빅히트 옛날 사옥이 어디 쪽인가요?",
    phraseRomaja: "Bikhiteu yennal saogi eodi jjokingayo?",
    phraseEn: "Which way is the former BigHit building?",
  },
  {
    id: "bukchon-hanok",
    category: "hanok",
    titleEn: "Bukchon Hanok Village 8 Views",
    titleKo: "북촌한옥마을 8경",
    highlight: "600-year-old preserved Joseon aristocracy alleys overlooking N Seoul Tower.",
    area: "Jongno-gu, Seoul",
    subway: "Line 3 Anguk Station Exit 2 (5 min walk)",
    addressKo: "서울특별시 종로구 계동길 37 (북촌한옥마을)",
    addressEn: "37 Gyedong-gil, Jongno-gu, Seoul",
    photoTip: "View 5 and 6 (Gahoe-dong alley downhill) capture both antique tiled roofs and modern skyline.",
    phraseKo: "조용히 관람하겠습니다.",
    phraseRomaja: "Joyonghi gwanramhagetseumnida.",
    phraseEn: "I will tour quietly (residential area manners).",
  },
  {
    id: "gwangjang-market",
    category: "food",
    titleEn: "Gwangjang Market Bindaetteok & Kalguksu",
    titleKo: "광장시장 빈대떡 & 칼국수 골목",
    highlight: "Netflix Street Food famous market; crispy mung bean pancakes and hand-cut noodles.",
    area: "Jongno 5-ga, Seoul",
    subway: "Line 1 Jongno 5-ga Station Exit 8 (1 min walk)",
    addressKo: "서울특별시 종로구 창경궁로 88 (광장시장)",
    addressEn: "88 Changgyeonggung-ro, Jongno-gu, Seoul",
    photoTip: "Sit right in front of the giant sizzling oil griddle for close-up bindaetteok frying videos.",
    phraseKo: "빈대떡 1인분 포장해 주세요!",
    phraseRomaja: "Bindaetteok il-inbun pojanghae juseyo!",
    phraseEn: "Please pack one serving of mung bean pancake to go!",
  },
  {
    id: "seongsu-cafe-street",
    category: "kpop",
    titleEn: "Seongsu-dong K-Pop Agency & Pop-up Alleys",
    titleKo: "성수동 연예기획사 & 팝업스토어 거리",
    highlight: "Seoul's Brooklyn: SM Entertainment headquarters, luxury pop-ups and idol birthday cafes.",
    area: "Seongsu-dong, Seongdong-gu",
    subway: "Line 2 Seongsu Station Exit 3 / Seoul Forest Station Exit 4",
    addressKo: "서울특별시 성동구 연무장길 35 (성수동 카페거리)",
    addressEn: "35 Yeonmujang-gil, Seongdong-gu, Seoul",
    photoTip: "Dior Seongsu exterior garden looks stunning at dusk when exterior fairy lights turn on.",
    phraseKo: "영어 메뉴판이나 QR 주문 있나요?",
    phraseRomaja: "Yeongeo menyupanina QR jumun innayo?",
    phraseEn: "Do you have an English menu or QR code ordering?",
  },
  {
    id: "euljiro-hipjiro",
    category: "food",
    titleEn: "Euljiro 'Hipjiro' Printing Alley Bars & Nogari",
    titleKo: "을지로 힙지로 인쇄골목 & 노가리 골목",
    highlight: "Retro industrial neon alley with hidden rooftop bars and classic draft beer stalls.",
    area: "Euljiro 3-ga, Seoul",
    subway: "Line 2 / Line 3 Euljiro 3-ga Station Exit 3 or 4",
    addressKo: "서울특별시 중구 을지로13길 19 (을지로 노가리 골목)",
    addressEn: "19 Eulji-ro 13-gil, Jung-gu, Seoul",
    photoTip: "Look for neon signboards above metalwork shops with narrow staircase entrances.",
    phraseKo: "생맥주 두 잔이랑 노가리 주세요!",
    phraseRomaja: "Saengmaekju du jan-irang nogari juseyo!",
    phraseEn: "Two draft beers and dried pollock (nogari), please!",
  },
  {
    id: "ikseon-dong-hanok",
    category: "hanok",
    titleEn: "Ikseon-dong Modern Hanok Cafe Alley",
    titleKo: "익선동 한옥마을 카페골목",
    highlight: "1920s hanok neighborhood transformed into artisan bakeries, tea rooms, and souvenir ateliers.",
    area: "Jongno-gu, Seoul",
    subway: "Line 1 / 3 / 5 Jongno 3-ga Station Exit 4 (cross street into alley)",
    addressKo: "서울특별시 종로구 수표로28길 (익선동 한옥마을)",
    addressEn: "Supyo-ro 28-gil, Jongno-gu, Seoul",
    photoTip: "Steam bakery corners with steaming bamboo baskets make wonderful sensory video loops.",
    phraseKo: "가장 인기 있는 시그니처 메뉴가 뭐예요?",
    phraseRomaja: "Gajang ingi inneun sigeunicheo menyuga mwoyeyo?",
    phraseEn: "What is your most popular signature menu item?",
  },
  {
    id: "itaewon-danbam",
    category: "kdrama",
    titleEn: "Itaewon Noksapyeong Overpass & DanBam Alley",
    titleKo: "녹사평역 육교 & 이태원 클라쓰 거리",
    highlight: "Park Saeroyi's iconic opening walking scene overlooking N Seoul Tower and traffic lights.",
    area: "Itaewon / Noksapyeong",
    subway: "Line 6 Noksapyeong Station Exit 3 (3 min walk to pedestrian bridge)",
    addressKo: "서울특별시 용산구 이태원로 134 (녹사평역 육교)",
    addressEn: "134 Itaewon-ro, Yongsan-gu, Seoul",
    photoTip: "Stand at the center of the pedestrian overpass at sunset with Namsan Tower in the background.",
    phraseKo: "기사님, 녹사평역 육교 쪽으로 가주세요.",
    phraseRomaja: "Gisanim, Noksapyeong-yeok yukgyo jjogeuro gajuseyo.",
    phraseEn: "Driver, please head toward the Noksapyeong Station pedestrian bridge.",
  },
];

export default function SpotsPage() {
  const [category, setCategory] = useState<"all" | "kdrama" | "kpop" | "hanok" | "food">("all");
  const [query, setQuery] = useState("");
  const [taxiModalSpot, setTaxiModalSpot] = useState<Spot | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("kscene_saved_spots");
      if (saved) setSavedIds(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const toggleSave = (id: string) => {
    const updated = { ...savedIds, [id]: !savedIds[id] };
    setSavedIds(updated);
    try {
      localStorage.setItem("kscene_saved_spots", JSON.stringify(updated));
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

  const handleCopy = (text: string, id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const filtered = SPOTS.filter((s) => {
    if (category !== "all" && s.category !== category) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      s.titleEn.toLowerCase().includes(q) ||
      s.titleKo.includes(q) ||
      s.area.toLowerCase().includes(q) ||
      s.highlight.toLowerCase().includes(q)
    );
  });

  const savedCount = Object.values(savedIds).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans pb-20">
      <KSceneNav active="spots" />

      {/* Hero Header */}
      <section className="border-b border-stone-800 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-950 px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-soo-500/10 px-3 py-1 text-xs font-bold text-soo-400 border border-soo-500/20">
            <Compass size={14} />
            <span>K-SPOT COMPASS · SEOUL & BEYOND</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Real-World K-Culture Travel Navigator
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-stone-400 leading-relaxed">
            Curated K-Drama filming locations, K-Pop rookie alleys, historic hanok spots, and local food alleys.
            Equipped with exact subway exits and 1-click Korean Taxi Cards.
          </p>

          {/* Search Bar */}
          <div className="mx-auto max-w-md pt-2">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-stone-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search drama, idol, station, or food..."
                className="w-full rounded-2xl border border-stone-800 bg-stone-900/80 py-2.5 pl-10 pr-4 text-sm text-stone-100 placeholder-stone-500 focus:border-soo-500 focus:outline-none focus:ring-1 focus:ring-soo-500"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-1.5 pt-2 flex-wrap">
            {[
              { id: "all", label: "✨ All Spots" },
              { id: "kdrama", label: "🎬 K-Drama" },
              { id: "kpop", label: "🎤 K-Pop & Idols" },
              { id: "hanok", label: "🏮 Hanok Alleys" },
              { id: "food", label: "🍜 Food Alleys" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategory(tab.id as any)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  category === tab.id
                    ? "bg-soo-500 text-white shadow-sm"
                    : "bg-stone-900 text-stone-400 hover:text-stone-200 hover:bg-stone-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {savedCount > 0 && (
            <p className="text-xs text-amber-400 font-medium">
              ★ {savedCount} spots bookmarked in your travel list
            </p>
          )}
        </div>
      </section>

      {/* Spots Grid */}
      <main className="mx-auto max-w-5xl px-4 pt-10">
        <div className="flex items-center justify-between pb-4 border-b border-stone-800 text-xs text-stone-400 font-medium">
          <span>Showing {filtered.length} locations</span>
          <span>Tap &apos;Taxi Card&apos; for driver instructions</span>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((s) => {
            const isSaved = !!savedIds[s.id];
            return (
              <article
                key={s.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-800 bg-stone-900/60 p-5 shadow-sm hover:border-stone-700 transition"
              >
                <div className="space-y-3">
                  {/* Category & Save Header */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-soo-400 bg-soo-500/10 px-2.5 py-0.5 rounded-full border border-soo-500/20">
                      {s.category === "kdrama"
                        ? "K-Drama Location"
                        : s.category === "kpop"
                        ? "K-Pop Hotspot"
                        : s.category === "hanok"
                        ? "Historic Hanok"
                        : "Street Food Alley"}
                    </span>
                    <button
                      onClick={() => toggleSave(s.id)}
                      className={`p-1.5 rounded-full transition ${
                        isSaved ? "text-amber-400 bg-amber-400/10" : "text-stone-500 hover:text-stone-300"
                      }`}
                      title={isSaved ? "Bookmarked!" : "Bookmark spot"}
                    >
                      <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
                    </button>
                  </div>

                  {/* Title */}
                  <div>
                    <h2 className="text-lg font-black text-white leading-tight">
                      {s.titleEn}
                    </h2>
                    <div className="flex items-center gap-1.5 pt-0.5 text-stone-400 text-sm font-serif">
                      <span>{s.titleKo}</span>
                      <button
                        onClick={() => handleSpeak(s.titleKo)}
                        className="text-stone-500 hover:text-soo-400 transition"
                        title="Listen Korean name"
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Highlight */}
                  <p className="text-xs text-stone-300 leading-relaxed font-medium">
                    {s.highlight}
                  </p>

                  {/* Transit & Photo Tip */}
                  <div className="space-y-1.5 text-xs text-stone-400 border-t border-stone-800/80 pt-3">
                    <div className="flex items-start gap-2">
                      <Navigation size={14} className="text-soo-400 shrink-0 mt-0.5" />
                      <span>{s.subway}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Camera size={14} className="text-amber-400 shrink-0 mt-0.5" />
                      <span className="text-stone-300 italic">{s.photoTip}</span>
                    </div>
                  </div>

                  {/* Survival Phrase Box */}
                  <div className="rounded-xl bg-stone-950/80 p-3 border border-stone-800/90 text-xs space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-stone-400 font-bold">
                      <span className="text-soo-400">SURVIVAL PHRASE</span>
                      <button
                        onClick={() => handleSpeak(s.phraseKo)}
                        className="flex items-center gap-1 text-stone-400 hover:text-soo-400 transition"
                      >
                        <Volume2 size={12} />
                        <span>Listen</span>
                      </button>
                    </div>
                    <p className="font-bold text-stone-100">{s.phraseKo}</p>
                    <p className="text-[11px] text-stone-400">{s.phraseRomaja}</p>
                    <p className="text-[11px] text-stone-500 italic">&ldquo;{s.phraseEn}&rdquo;</p>
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="pt-4 border-t border-stone-800/80 mt-4 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setTaxiModalSpot(s)}
                    className="flex-1 rounded-xl bg-soo-600 hover:bg-soo-500 text-white py-2 text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <span>🚕 Taxi Card</span>
                  </button>
                  <button
                    onClick={() => handleCopy(s.addressKo, s.id)}
                    className="rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 px-3 py-2 text-xs font-bold transition flex items-center gap-1"
                    title="Copy Korean Address"
                  >
                    {copiedId === s.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    <span>{copiedId === s.id ? "Copied" : "Address"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      {/* Taxi Card Modal */}
      {taxiModalSpot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-stone-700 bg-stone-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                🚕 KOREAN TAXI CARD
              </span>
              <button
                onClick={() => setTaxiModalSpot(null)}
                className="rounded-full p-1 text-stone-400 hover:bg-stone-800 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 text-center py-2">
              <p className="text-xs text-stone-400">
                Show this large Korean card directly to your taxi driver:
              </p>
              <div className="rounded-2xl bg-amber-400/10 border-2 border-amber-400/30 p-4 space-y-2">
                <p className="text-2xl font-black text-amber-300 leading-snug">
                  기사님, 여기로 가주세요:
                </p>
                <p className="text-xl font-bold text-white break-keep">
                  {taxiModalSpot.addressKo}
                </p>
                <p className="text-sm text-stone-300 font-serif">
                  ({taxiModalSpot.titleKo})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => handleSpeak(`기사님, ${taxiModalSpot.addressKo}로 가주세요.`)}
                className="flex-1 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 py-2.5 text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <Volume2 size={14} />
                <span>Play to Driver</span>
              </button>
              <button
                onClick={() => handleCopy(taxiModalSpot.addressKo, "modal")}
                className="flex-1 rounded-xl bg-soo-600 hover:bg-soo-500 text-white py-2.5 text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                {copiedId === "modal" ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedId === "modal" ? "Copied!" : "Copy Address"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
