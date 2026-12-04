"use client";

import { ChefHat, Flame, Leaf, MapPin, Sparkles, Utensils } from "lucide-react";
import { youtubeEmbed } from "@/lib/validate";

/**
 * Solid poster tones per corner, from the existing ink palette.
 * The old multi-colour gradients (red->orange, indigo->purple->pink, ...)
 * were the site's biggest AI-slop tell; posters are flat ink now.
 */
export const MEDIA_TONES: Record<string, string> = {
  food: "bg-ink-700",
  beauty: "bg-ink-800",
  places: "bg-ink-900",
  creators: "bg-ink-800",
};

export function mediaTone(corner?: string): string {
  return MEDIA_TONES[corner ?? ""] ?? "bg-ink-800";
}

/** Single static poster icon, by corner/category. No floating icons. */
export function posterIconFor(corner?: string, category?: string) {
  if (corner === "places") return MapPin;
  if (corner === "beauty") return Sparkles;
  if (category === "Sauces & Pastes") return Flame;
  if (category === "Oils") return Leaf;
  return ChefHat;
}

/** Renders mp4 / YouTube shorts when a link exists, then a real photo, otherwise a flat poster card (no external assets needed). */
export default function ProductMedia({
  p,
  muted,
  active,
}: {
  p: {
    videoUrl: string;
    imageUrl?: string;
    /** Kept for data compat; rendering no longer uses gradients. */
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
  const PosterIcon = posterIconFor(p.corner, p.category);
  return (
    <div className={`absolute inset-0 overflow-hidden ${mediaTone(p.corner)}`}>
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
      ) : p.imageUrl ? (
        <img
          src={p.imageUrl}
          alt={p.nameEn}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="select-none text-white/80" aria-hidden>
            <PosterIcon size={112} strokeWidth={1} />
          </span>
        </div>
      )}
      {/* Bottom legibility scrim (Impeccable system) — kept on purpose. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40" />
    </div>
  );
}
