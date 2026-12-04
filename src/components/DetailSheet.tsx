"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChefHat,
  Circle,
  Clock,
  Flame,
  HelpCircle,
  Leaf,
  Lightbulb,
  ShieldCheck,
  Utensils,
  Wheat,
  X,
  Sparkles,
} from "lucide-react";
import { Product } from "@/lib/types";

type Tab = "try" | "substitutes" | "ingredients";
type PublicProduct = Omit<
  Product,
  "koreanIngredientsRaw" | "reviewNote" | "warnings"
>;

interface DetailSheetProps {
  p: PublicProduct;
  onClose: () => void;
  onOpenSaveModal: (p: PublicProduct) => void;
}

export default function DetailSheet({
  p,
  onClose,
  onOpenSaveModal,
}: DetailSheetProps) {
  const [tab, setTab] = useState<Tab>("try");
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>(
    {},
  );

  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  const toggleStep = (idx: number) => {
    setCompletedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const b = p.badges;
  const chips = [
    { on: b.vegan, label: "Vegan", icon: Leaf },
    { on: b.glutenFree, label: "Gluten-Free", icon: Wheat },
    { on: b.nonGmo, label: "Non-GMO", icon: ShieldCheck },
    { on: b.halalFriendly, label: "Halal-friendly", icon: ShieldCheck },
  ];

  const spicy = p.spicyGuide || {
    level: b.spiceLevel,
    label: b.spiceLevel === 0 ? "Zero Heat" : `Level ${b.spiceLevel} Heat`,
    firstTimerTip:
      "Add dairy (cheese, milk) or mayo to soften chili heat if too spicy.",
  };

  const tryGuide = p.tryGuide || {
    difficulty: "Easy",
    prepTime: "5 min",
    cookTime: p.recipe?.time || "10 min",
    servings: "1-2 servings",
    toolsNeeded: ["Frying pan", "Chopsticks or spatula"],
  };

  const substitutes =
    p.substitutes && p.substitutes.length > 0
      ? p.substitutes
      : [
          {
            original: "Authentic Korean Brand Ingredients",
            substitute: "Local Asian Market or Global Supermarket Staples",
            tip:
              p.alternatives?.[0] ||
              "Check local Asian specialty aisles for compatible alternatives.",
          },
        ];

  if (p.corner && p.corner !== "food") {
    const isPlace = p.corner === "places";
    return (
      <div
        className="absolute inset-0 z-40 flex items-end"
        role="dialog"
        aria-modal="true"
        aria-label={`${p.nameEn} scene guide`}
      >
        <button
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
          aria-label="Close scene guide"
        />
        <section className="scene-nonfood relative z-10 w-full rounded-t-3xl bg-white p-6 text-stone-900 shadow-2xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="scene-eyebrow">
                {isPlace
                  ? "K-SPOTS / TRAVEL GUIDE"
                  : p.corner === "beauty"
                    ? "K-GLOW / ROUTINE GUIDE"
                    : "K-CREATORS / SCENE GUIDE"}
              </p>
              <h2 className="text-xl font-extrabold">{p.nameEn}</h2>
              <p className="mt-2 text-xs text-stone-500">
                {p.nameKo} · {p.vendorName}
              </p>
            </div>
            <button onClick={onClose} aria-label="Close" className="scene-icon">
              <X size={22} />
            </button>
          </div>
          <p className="scene-guide-safety">
            {isPlace
              ? "Unverified sample itinerary, not a live travel service. Transport, stores, prices and opening hours below have not been checked against current conditions. Verify before visiting. No reservation or payment is made here."
              : p.corner === "beauty"
                ? "Sample routine, not medical advice or a verified product claim. Check the actual product label, follow its directions and patch test. Stop use if irritation occurs."
                : "Sample creator content. No creator endorsement or partnership is implied."}
          </p>
          <div className="mt-5 flex items-center gap-2 text-xs text-stone-500">
            <Clock size={16} /> {p.recipe.time} · Sample duration
          </div>
          <h3 className="mb-3 mt-5 font-bold">{p.recipe.title}</h3>
          <div className="space-y-2">
            {p.recipe.steps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => toggleStep(idx)}
                aria-pressed={!!completedSteps[idx]}
                className="flex w-full items-start gap-3 rounded-xl border border-stone-200 p-3 text-left text-sm"
              >
                <span className="mt-0.5 shrink-0">
                  {completedSteps[idx] ? (
                    <CheckCircle2 size={19} className="text-emerald-600" />
                  ) : (
                    <Circle size={19} className="text-stone-400" />
                  )}
                </span>
                <span
                  className={
                    completedSteps[idx] ? "text-stone-400 line-through" : ""
                  }
                >
                  <b>{idx + 1}. </b>
                  {step}
                </span>
              </button>
            ))}
          </div>
          <p role="status" className="my-4 text-xs text-stone-500">
            {Object.values(completedSteps).filter(Boolean).length} /{" "}
            {p.recipe.steps.length} steps checked
          </p>
          <button
            className="scene-primary w-full"
            onClick={() => onOpenSaveModal(p)}
          >
            <Bookmark size={16} /> Save this scene
          </button>
        </section>
      </div>
    );
  }

  return (
    <div
      className="absolute inset-0 z-40 flex items-end"
      role="dialog"
      aria-modal="true"
      aria-label={`${p.nameEn} details`}
    >
      <button
        className="absolute inset-0 animate-fadeIn bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close details"
      />
      <div className="relative z-10 flex max-h-[88%] w-full animate-slideUp flex-col rounded-t-3xl bg-cream text-stone-900 shadow-2xl">
        <div className="flex justify-center pt-2.5">
          <span className="h-1.5 w-12 rounded-full bg-stone-300" />
        </div>

        {p.imageUrl && (
          <div className="relative mx-5 mt-2 h-44 overflow-hidden rounded-2xl">
            <img
              src={p.imageUrl}
              alt={p.nameEn}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Top Header */}
        <div className="flex items-start justify-between gap-3 px-5 pb-2 pt-2">
          <div className="flex-1 pr-2">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-soo-500/10 px-2 py-0.5 text-[10px] font-bold text-soo-600">
                {p.category}
              </span>
              <span className="text-[11px] text-stone-400">{p.nameKo}</span>
            </div>
            <h2 className="text-lg font-black leading-tight text-stone-950 mt-0.5">
              {p.nameEn}
            </h2>
            <p className="text-xs text-stone-500">By {p.vendorName}</p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onOpenSaveModal(p)}
              className="inline-flex items-center gap-1 rounded-xl bg-soo-500 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-soo-600 transition"
              aria-label="Save to my collection"
            >
              <Bookmark className="h-3.5 w-3.5 fill-white" /> Save
            </button>
            <button
              onClick={onClose}
              className="rounded-full bg-stone-200 p-1.5 text-stone-600 hover:bg-stone-300"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Dietary and Spice Summary Chips */}
        <div className="flex flex-wrap gap-1.5 px-5 pb-2">
          {chips.map((c) => (
            <span
              key={c.label}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                c.on
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-stone-200 text-stone-400 line-through"
              }`}
            >
              <c.icon className="h-3 w-3" /> {c.label}
            </span>
          ))}
          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-700">
            Heat {spicy.level}/5
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Flame
                  key={i}
                  className={`h-3 w-3 ${i < spicy.level ? "fill-red-500 text-red-500" : "text-red-200"}`}
                />
              ))}
            </span>
          </span>
        </div>

        {/* Navigation Tabs */}
        <div
          className="mx-5 mb-2 flex rounded-xl bg-stone-200 p-1 text-xs font-bold"
          role="tablist"
        >
          {(
            [
              ["try", "Try at Home"],
              ["substitutes", "Substitutes & Heat"],
              ["ingredients", "Ingredients & Safety"],
            ] as [Tab, string][]
          ).map(([k, l]) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`flex-1 rounded-lg py-1.5 text-center transition ${
                tab === k
                  ? "bg-white text-stone-900 shadow"
                  : "text-stone-500 hover:text-stone-800"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-8 pt-1 text-sm">
          {/* TAB 1: TRY IT YOURSELF (Action Guide) */}
          {tab === "try" && (
            <section className="space-y-4">
              {/* Quick Guide Card */}
              <div className="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-black text-sm text-stone-900">
                    <ChefHat className="h-4 w-4 text-soo-500" />
                    {p.recipe.title}
                  </div>
                  <span className="rounded-full bg-soo-50 text-soo-700 font-bold px-2.5 py-0.5 text-[11px]">
                    {tryGuide.difficulty}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs">
                  <div className="rounded-xl bg-stone-50 p-2 border border-stone-100">
                    <div className="text-[10px] text-stone-400 uppercase font-semibold">
                      Prep
                    </div>
                    <div className="font-extrabold text-stone-800">
                      {tryGuide.prepTime}
                    </div>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-2 border border-stone-100">
                    <div className="text-[10px] text-stone-400 uppercase font-semibold">
                      Cook
                    </div>
                    <div className="font-extrabold text-stone-800">
                      {tryGuide.cookTime}
                    </div>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-2 border border-stone-100">
                    <div className="text-[10px] text-stone-400 uppercase font-semibold">
                      Servings
                    </div>
                    <div className="font-extrabold text-stone-800">
                      {tryGuide.servings}
                    </div>
                  </div>
                </div>

                {tryGuide.toolsNeeded && (
                  <div className="pt-1 text-[11px] text-stone-500 flex items-center gap-1.5">
                    <Utensils className="h-3.5 w-3.5 text-stone-400 shrink-0" />
                    <span>Tools: {tryGuide.toolsNeeded.join(", ")}</span>
                  </div>
                )}
              </div>

              {/* Step by Step Cooking Checklist */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-black uppercase tracking-wider text-stone-500">
                    Step-by-Step Instructions
                  </h3>
                  <span className="text-[11px] text-stone-400">
                    {Object.values(completedSteps).filter(Boolean).length} /{" "}
                    {p.recipe.steps.length} completed
                  </span>
                </div>

                <div className="space-y-2.5">
                  {p.recipe.steps.map((step, idx) => {
                    const isDone = !!completedSteps[idx];
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleStep(idx)}
                        className={`flex items-start gap-3 p-3.5 rounded-2xl border transition cursor-pointer ${
                          isDone
                            ? "bg-emerald-50/70 border-emerald-200 text-stone-500 line-through"
                            : "bg-white border-stone-200 text-stone-800 shadow-sm hover:border-soo-400"
                        }`}
                      >
                        <button
                          type="button"
                          className="mt-0.5 text-soo-500 shrink-0"
                          aria-label={`Mark step ${idx + 1} as done`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          ) : (
                            <Circle className="h-5 w-5 text-stone-300" />
                          )}
                        </button>
                        <div className="flex-1 text-xs font-medium leading-relaxed">
                          <span className="font-extrabold text-stone-900 mr-1.5">
                            Step {idx + 1}.
                          </span>
                          {step}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Save Prompt Callout */}
              <div className="rounded-2xl bg-amber-50 border border-amber-200/80 p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-amber-600 shrink-0" />
                  <span className="text-xs font-bold text-amber-950">
                    Save this to make this weekend?
                  </span>
                </div>
                <button
                  onClick={() => onOpenSaveModal(p)}
                  className="rounded-xl bg-amber-600 px-3 py-1 text-xs font-bold text-white hover:bg-amber-700 transition"
                >
                  Bookmark
                </button>
              </div>
            </section>
          )}

          {/* TAB 2: OVERSEAS SUBSTITUTES & HONEST SPICY GUIDE */}
          {tab === "substitutes" && (
            <section className="space-y-4">
              {/* Honest Heat Scale */}
              <div className="rounded-2xl border border-red-200 bg-red-50/60 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-black text-sm text-red-950">
                    <Flame className="h-4 w-4 text-red-600" /> The Honest Heat
                    Guide
                  </div>
                  <span className="rounded-full bg-red-200/80 px-2 py-0.5 text-[11px] font-extrabold text-red-900">
                    {spicy.label}
                  </span>
                </div>

                {spicy.scovilleEstimate && (
                  <p className="text-[11px] font-bold text-red-800">
                    Estimated Heat: {spicy.scovilleEstimate}
                  </p>
                )}

                <div className="rounded-xl bg-white/90 p-3 border border-red-100 text-xs text-stone-800 leading-relaxed">
                  <span className="font-bold text-red-700 inline-flex items-center gap-1">
                    <Lightbulb className="h-3.5 w-3.5" /> First-timer tip:{" "}
                  </span>
                  {spicy.firstTimerTip}
                </div>
              </div>

              {/* Local Substitutes Table */}
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Lightbulb className="h-4 w-4 text-amber-500" />
                  <h3 className="text-xs font-black uppercase tracking-wider text-stone-600">
                    Can&apos;t find this in your local US/overseas store?
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {substitutes.map((s, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm space-y-1.5"
                    >
                      <div className="text-xs font-bold text-stone-900 flex items-center justify-between">
                        <span className="text-red-700 line-through opacity-80">
                          {s.original}
                        </span>
                        <span className="text-emerald-700 font-extrabold">
                          → {s.substitute}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-600 leading-relaxed bg-stone-50 p-2 rounded-xl border border-stone-100">
                        {s.tip}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alternatives List */}
              {p.alternatives && p.alternatives.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-bold text-stone-400 uppercase tracking-wide mb-1.5">
                    Recommended Store Staples
                  </h4>
                  <ul className="space-y-1.5">
                    {p.alternatives.map((alt, i) => (
                      <li
                        key={i}
                        className="text-xs text-stone-700 bg-white p-2.5 rounded-xl border border-stone-200 shadow-sm"
                      >
                        • {alt}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* TAB 3: INGREDIENTS & ALLERGEN SAFETY */}
          {tab === "ingredients" && (
            <section className="space-y-4">
              {/* Confirmed Allergens */}
              {p.allergens.length > 0 ? (
                <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-red-900">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <div>
                    <div className="font-extrabold text-xs">
                      Confirmed FDA Big-9 Major Allergens
                    </div>
                    <div className="text-xs font-bold mt-0.5 text-red-800">
                      {p.allergens.join(", ")}
                    </div>
                    <div className="text-[10px] text-red-600/80 mt-1">
                      Always double-check original product packaging labels
                      before consumption.
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-emerald-900 text-xs font-bold flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                  No FDA Big-9 major food allergens declared.
                </div>
              )}

              {/* Ingredients List */}
              <div>
                <h3 className="mb-1 text-xs font-black uppercase tracking-wide text-stone-500">
                  Ingredient Breakdown
                </h3>
                <ul className="divide-y divide-stone-100 overflow-hidden rounded-2xl bg-white shadow-sm border border-stone-200">
                  {p.ingredients.map((ing, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-bold text-stone-800">
                        {ing.en}
                        {ing.inci && (
                          <span className="ml-1 text-[10px] font-normal text-stone-400">
                            ({ing.inci})
                          </span>
                        )}
                      </span>
                      <span className="text-[11px] text-stone-400">
                        {ing.ko}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nutrition Facts */}
              <div className="rounded-2xl border-2 border-stone-900 bg-white p-3.5 text-stone-900">
                <div className="text-xl font-black leading-none">
                  Nutrition Facts
                </div>
                <div className="border-b-4 border-stone-900 pb-1 text-xs font-medium text-stone-600">
                  Serving size {p.nutrition.servingSize}
                </div>
                <div className="flex items-end justify-between border-b border-stone-900 py-1">
                  <span className="font-black text-sm">Calories</span>
                  <span className="text-2xl font-black leading-none">
                    {p.nutrition.calories}
                  </span>
                </div>
                {(
                  [
                    ["Total Fat", `${p.nutrition.totalFatG}g`],
                    ["Sodium", `${p.nutrition.sodiumMg}mg`],
                    ["Total Carbohydrate", `${p.nutrition.totalCarbG}g`],
                    ["Total Sugars", `${p.nutrition.sugarsG}g`],
                    ["Protein", `${p.nutrition.proteinG}g`],
                  ] as [string, string][]
                ).map(([k, v]) => (
                  <div
                    key={k}
                    className="flex justify-between border-b border-stone-200 py-1 text-xs"
                  >
                    <b>{k}</b>
                    <span>{v}</span>
                  </div>
                ))}
                <p className="pt-1.5 text-[10px] text-stone-400">
                  Category baseline estimate. Confirm with product label for
                  medical dietary plans.
                </p>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
