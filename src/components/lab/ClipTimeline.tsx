"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { LabProduct } from "@/lib/lab/products";
import { findIngredient } from "@/lib/lab/ingredients";

/**
 * Clip storyboard with ingredient cues locked to the timeline. A product
 * video can be dropped in here later; for now the poster stands in for the
 * frame and the timeline is what carries the synchronised ingredient tags.
 */
export function ClipTimeline({ product }: { product: LabProduct }) {
  const duration = product.clip.duration;
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setAt((prev) => {
        const next = prev + 0.5;
        if (next >= duration) {
          setPlaying(false);
          return duration;
        }
        return next;
      });
    }, 500);
    return () => window.clearInterval(id);
  }, [playing, duration]);

  const cue = useMemo(() => {
    const passed = product.clip.captions.filter((c) => c.at <= at);
    return passed.length ? passed[passed.length - 1] : product.clip.captions[0];
  }, [at, product.clip.captions]);

  const cueIngredients = cue.inci
    .map((slug) => findIngredient(slug) ?? undefined)
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <section aria-labelledby="clip-title" className="border border-[#dfe3e6] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e6e8e9] px-5 py-3">
        <h2 id="clip-title" className="text-sm font-bold text-[#1d242b]">
          Decode the clip
        </h2>
        <p className="text-[11px] text-[#8a929a]">Storyboard · ingredients appear as the clip reaches them</p>
      </div>

      <div className="grid gap-0 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#eef0f1] md:aspect-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.clip.poster}
            alt={`${product.brand} ${product.name} still`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/70">
              {String(Math.floor(at)).padStart(2, "0")}s / {duration}s
            </p>
            <p className="mt-1 font-serif text-lg font-bold leading-tight">{cue.title}</p>
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause storyboard" : "Play storyboard"}
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1d242b] shadow-sm hover:bg-white"
          >
            {playing ? <Pause className="h-4 w-4" strokeWidth={2} /> : <Play className="ml-0.5 h-4 w-4" strokeWidth={2} />}
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={0}
              max={duration}
              step={0.5}
              value={at}
              onChange={(e) => setAt(Number(e.target.value))}
              aria-label="Clip timeline"
              className="h-1 w-full accent-[#b3261e]"
            />
            <button
              type="button"
              onClick={() => {
                setAt(0);
                setPlaying(false);
              }}
              aria-label="Restart"
              className="p-1.5 text-[#69727b] hover:text-[#1d242b]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>

          <ol className="mt-4 space-y-2">
            {product.clip.captions.map((c) => (
              <li key={c.at}>
                <button
                  type="button"
                  onClick={() => {
                    setAt(c.at);
                    setPlaying(false);
                  }}
                  aria-current={c === cue ? "true" : undefined}
                  className={`w-full border-l-2 py-1 pl-3 text-left transition-colors ${
                    c === cue ? "border-[#b3261e] bg-[#fcf5f4]" : "border-[#e6e8e9] hover:border-[#a9b0b6]"
                  }`}
                >
                  <span className="text-[10px] font-bold tabular-nums text-[#8a929a]">
                    {String(Math.floor(c.at)).padStart(2, "0")}s
                  </span>
                  <span className="ml-2 text-sm font-semibold text-[#1d242b]">{c.title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#4b535b]">{c.note}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="mt-4 border-t border-[#eef0f1] pt-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#69727b]">On screen now</p>
            {cueIngredients.length ? (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {cueIngredients.map((ing) => (
                  <Link
                    key={ing.slug}
                    href={`/lab/ingredient/${ing.slug}`}
                    className="border border-[#cfd5da] px-2 py-1 text-[11px] font-semibold text-[#1d242b] hover:border-[#1d242b]"
                  >
                    {ing.inci}
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-xs text-[#8a929a]">No ingredient tag at this point — texture or claim only.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
