"use client";

import { ChefHat, Flame, Leaf, MapPin, Sparkles, Utensils } from "lucide-react";
import { youtubeEmbed } from "@/lib/validate";

/** Renders mp4 / YouTube shorts when a link exists; otherwise an animated poster card (no external assets needed). */
export default function ProductMedia({
  p,
  muted,
  active,
}: {
  p: {
    videoUrl: string;
    gradient: string;
    emoji: string;
    nameEn: string;
    corner?: string;
    category?: string;
  };
  muted: boolean;
  active: boolean;
}) {
  const yt = p.videoUrl ? youtubeEmbed(p.videoUrl) : null;
  const isFile = p.videoUrl && /\.(mp4|webm|mov)(\?|$)/i.test(p.videoUrl);
  const PosterIcon =
    p.corner === "places"
      ? MapPin
      : p.corner === "beauty"
        ? Sparkles
        : p.category === "Sauces & Pastes"
          ? Flame
          : p.category === "Oils"
            ? Leaf
            : ChefHat;
  return (
    <div
      className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${p.gradient}`}
    >
      {isFile && active ? (
        <video
          src={p.videoUrl}
          className="h-full w-full object-cover"
          autoPlay
          loop
          playsInline
          muted={muted}
        />
      ) : yt && active ? (
        <iframe
          src={yt}
          title={p.nameEn}
          className="h-full w-full"
          allow="autoplay; encrypted-media"
        />
      ) : (
        <>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, #fff 0, transparent 40%), radial-gradient(circle at 80% 70%, #000 0, transparent 45%)",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="animate-floaty select-none text-white/80 drop-shadow-2xl"
              aria-hidden
            >
              <PosterIcon size={112} strokeWidth={1} />
            </span>
          </div>
          {[Leaf, Sparkles, Utensils].map((Icon, i) => (
            <span
              key={i}
              className="absolute animate-floaty text-white/25"
              style={{
                left: `${12 + i * 30}%`,
                top: `${14 + (i % 2) * 48}%`,
                animationDelay: `${i * 0.9}s`,
              }}
              aria-hidden
            >
              <Icon size={28} strokeWidth={1.2} />
            </span>
          ))}
        </>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40" />
    </div>
  );
}
