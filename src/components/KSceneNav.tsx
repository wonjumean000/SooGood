"use client";

import Link from "next/link";
import { Utensils, MapPin, Sparkles, Clock } from "lucide-react";

interface KSceneNavProps {
  active: "soogood" | "spots" | "glow" | "combos";
}

export default function KSceneNav({ active }: KSceneNavProps) {
  const navItems = [
    { id: "soogood", label: "SooGood", icon: Utensils, sub: "Creator Market", href: "/" },
    { id: "spots", label: "K-Spots", icon: MapPin, sub: "Travel Compass", href: "/spots" },
    { id: "glow", label: "K-Glow", icon: Sparkles, sub: "Beauty Lab", href: "/glow" },
    { id: "combos", label: "K-Combos", icon: Clock, sub: "Taste Lab", href: "/combos" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-800 bg-stone-950/95 backdrop-blur-md text-stone-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-soo-500 font-black text-white text-base shadow-sm group-hover:scale-105 transition">
            K
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-black tracking-tight text-white">K-Scene</span>
              <span className="rounded-full bg-soo-500/20 px-1.5 py-0.2 text-[9px] font-bold text-soo-400 border border-soo-500/30">
                PORTAL TO KOREA
              </span>
            </div>
            <p className="text-[10px] text-stone-400 font-medium hidden sm:block">
              Culture · Travel · Beauty · Food
            </p>
          </div>
        </Link>

        {/* Product Suite Navigation Tabs */}
        <nav className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto py-0.5 no-scrollbar">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold transition whitespace-nowrap ${
                  isActive
                    ? "bg-stone-800 text-soo-400 shadow-inner ring-1 ring-stone-700"
                    : "text-stone-300 hover:bg-stone-900 hover:text-white"
                }`}
              >
                <item.icon size={13} />
                <span>{item.label}</span>
                <span
                  className={`hidden md:inline text-[10px] font-normal ${
                    isActive ? "text-soo-300/80" : "text-stone-500"
                  }`}
                >
                  · {item.sub}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
