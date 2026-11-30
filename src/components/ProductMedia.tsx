"use client";

import { youtubeEmbed } from "@/lib/validate";

/**
 * Renders mp4 / YouTube shorts when a link exists.
 * Otherwise a flat, typographic poster: solid warm ink, the Korean dish
 * name set large as a watermark, a thin vermilion rule. No gradients,
 * no floating icons, no sparkles — it does not pretend to be a photo.
 */
export default function ProductMedia({
  p,
  muted,
  active,
}: {
  p: {
    videoUrl: string;
    nameEn: string;
    nameKo: string;
    corner?: string;
    category?: string;
  };
  muted: boolean;
  active: boolean;
}) {
  const yt = p.videoUrl ? youtubeEmbed(p.videoUrl) : null;
  const isFile = p.videoUrl && /\.(mp4|webm|mov)(\?|$)/i.test(p.videoUrl);
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#171412]">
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
            aria-hidden
            className="absolute inset-x-0 top-0 h-[3px] bg-[#E03E26]"
          />
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <span
              aria-hidden
              className="select-none text-center text-[64px] font-black leading-none tracking-tight text-white/[0.13]"
            >
              {p.nameKo}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
