"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Check,
  Compass,
  ExternalLink,
  Heart,
  Home,
  Loader2,
  Search,
  Sparkles,
  Store,
  Volume2,
  VolumeX,
  X,
  Play,
  RotateCcw,
  MapPin,
  Leaf,
  Camera,
  Utensils,
  Clock,
} from "lucide-react";
import {
  Corner,
  CORNERS,
  Product,
  SituationalTag,
  SITUATIONAL_TAGS,
} from "@/lib/types";
import { useApp } from "./AppProvider";
import ProductMedia from "./ProductMedia";
import DetailSheet from "./DetailSheet";
import CollectionsModal, { getSavedCollections } from "./CollectionsModal";
import CollectionsDrawer from "./CollectionsDrawer";
import KSceneNav from "./KSceneNav";
import NewsletterModal from "./NewsletterModal";
import { Mail } from "lucide-react";

const cornerIcons = {
  food: Utensils,
  beauty: Sparkles,
  places: MapPin,
  creators: Camera,
};
const tagIcons = {
  all: Compass,
  "non-spicy": Heart,
  "convenience-store": Clock,
  "pre-trip": MapPin,
  "vegan-gf": Leaf,
};

const plainCaption = (text: string) =>
  text.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").trim();

type PublicProduct = Omit<
  Product,
  "koreanIngredientsRaw" | "reviewNote" | "warnings"
>;

export default function Feed() {
  const { role } = useApp();
  const [items, setItems] = useState<PublicProduct[] | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [corner, setCorner] = useState<Corner>("food");
  const [tag, setTag] = useState<SituationalTag>("all");
  const [view, setView] = useState<"discover" | "shorts">("discover");
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [sheet, setSheet] = useState<PublicProduct | null>(null);
  const [saveProduct, setSaveProduct] = useState<PublicProduct | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(0);
  const [helper, setHelper] = useState(false);
  const [guideStep, setGuideStep] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const helperRef = useRef<HTMLDivElement>(null);

  const updateSaved = useCallback(() => {
    setSavedCount(
      new Set(getSavedCollections().flatMap((c) => c.itemIds)).size,
    );
  }, []);
  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (!res.ok) throw new Error("Feed unavailable");
      const data = await res.json();
      if (!Array.isArray(data.products)) throw new Error("Invalid feed");
      setItems(data.products);
      setError(false);
      updateSaved();
    } catch {
      setError(true);
    }
  }, [updateSaved]);
  useEffect(() => {
    load();
    const t = setInterval(load, 8000);
    return () => clearInterval(t);
  }, [load, role]);
  const filtered = useMemo(() => {
    const words = query
      .normalize("NFKC")
      .trim()
      .toLocaleLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    return (items || []).filter((p) => {
      const text = [
        p.nameEn,
        p.nameKo,
        p.caption,
        p.vendorName,
        p.category,
        p.recipe?.title,
        ...p.hashtags,
        ...p.ingredients.flatMap((i) => [i.en, i.ko]),
      ]
        .join(" ")
        .normalize("NFKC")
        .toLocaleLowerCase();
      return (
        (p.corner || "food") === corner &&
        (tag === "all" || (p.situationalTags || []).includes(tag)) &&
        words.every((w) => text.includes(w))
      );
    });
  }, [items, query, corner, tag]);
  useEffect(() => {
    setActive(0);
    scroller.current?.scrollTo({ top: 0 });
  }, [query, corner, tag, view]);
  useEffect(() => {
    if (view === "shorts")
      scroller.current?.scrollIntoView({ behavior: "auto", block: "start" });
  }, [view]);
  useEffect(() => {
    if (!helper) return;
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    helperRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHelper(false);
      if (e.key === "Tab") {
        const els = helperRef.current?.querySelectorAll<HTMLElement>(
          "button, a[href], input",
        );
        if (!els?.length) return;
        if (e.shiftKey && document.activeElement === els[0]) {
          e.preventDefault();
          els[els.length - 1].focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === els[els.length - 1]
        ) {
          e.preventDefault();
          els[0].focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", key);
      previous?.focus();
    };
  }, [helper]);
  const reset = () => {
    setQuery("");
    setCorner("food");
    setTag("all");
  };
  const openSaved = () => {
    updateSaved();
    setDrawer(true);
  };
  const current = filtered[Math.min(active, filtered.length - 1)];
  const isFood = !current?.corner || current.corner === "food";
  const openGuide = () => {
    setGuideStep(0);
    setHelper(true);
  };
  const focusSearch = () => {
    searchRef.current?.focus();
    searchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const guideTitles = [
    "Find your first scene",
    "Choose your comfort zone",
    "Make it yours",
  ];

  return (
    <>
      <KSceneNav active="soogood" />
      <main className="scene-app">
      <a href="#scene-content" className="scene-skip">
        Skip to feed
      </a>
      <header className="scene-topbar">
        <Link href="/soogood" className="scene-brand">
          <span className="scene-logo">K.</span>
          <span>
            K-SCENE<small>Your everyday, a little more Korea.</small>
          </span>
        </Link>
        <span className="scene-demo">DISCOVERY SANDBOX</span>
        <button
          className="scene-icon"
          onClick={openSaved}
          aria-label={`Open saved collections, ${savedCount} items`}
        >
          <Bookmark size={20} />
          <span className="scene-count">{savedCount}</span>
        </button>
      </header>
      <div className="scene-layout">
        <aside className="scene-sidebar" aria-label="Main navigation">
          <p className="scene-eyebrow">YOUR NEXT SCENE</p>
          <button
            className={view === "discover" ? "scene-nav selected" : "scene-nav"}
            onClick={() => setView("discover")}
          >
            <Home size={21} /> Discover
          </button>
          <button
            className={view === "shorts" ? "scene-nav selected" : "scene-nav"}
            onClick={() => setView("shorts")}
          >
            <Play size={21} /> Shorts
          </button>
          <button className="scene-nav" onClick={focusSearch}>
            <Search size={21} /> Search
          </button>
          <button className="scene-nav" onClick={openSaved}>
            <Bookmark size={21} /> Collections <span>{savedCount}</span>
          </button>
          <button className="scene-nav" onClick={openGuide}>
            <Sparkles size={21} /> Guided helper
          </button>
          <button className="scene-nav" onClick={() => setNewsletterOpen(true)}>
            <Mail size={21} /> Weekly Newsletter
          </button>
          <div className="pt-2 border-t border-stone-800 my-2 space-y-1">
            <p className="scene-eyebrow">STANDALONE PRODUCTS</p>
            <Link href="/spots" className="scene-nav">
              <MapPin size={18} /> K-Spots Travel
            </Link>
            <Link href="/glow" className="scene-nav">
              <Sparkles size={18} /> K-Glow Skincare
            </Link>
            <Link href="/combos" className="scene-nav">
              <Clock size={18} /> K-Combos Taste
            </Link>
          </div>
          <div className="scene-side-bottom">
            <Link href="/seller">
              <Store size={17} /> Seller studio
            </Link>
            <Link href="/admin">
              Review dashboard <ArrowRight size={15} />
            </Link>
            <p>
              Sample roles &amp; content.
              <br />
              No checkout. No creator endorsement.
            </p>
          </div>
        </aside>
        <div id="scene-content" className="scene-main" tabIndex={-1}>
          <section className="scene-welcome">
            <div>
              <p className="scene-eyebrow">WATCH IT. SAVE IT. TRY IT.</p>
              <h1>
                Find your next
                <br />
                <em>&quot;I could make that.&quot;</em>
              </h1>
              <p>Korean inspiration, one small discovery at a time.</p>
              <button onClick={openGuide} className="scene-text-link">
                Not sure where to start? <ArrowRight size={16} />
              </button>
            </div>
            <div className="scene-hero-art" aria-hidden="true">
              <span>
                <Utensils size={38} />
              </span>
              <b>
                A LITTLE
                <br />
                TASTE OF
                <br />
                <i>KOREA.</i>
              </b>
              <small>01 / SOOGOOD</small>
            </div>
          </section>
          <div className="scene-search">
            <Search size={20} />
            <input
              ref={searchRef}
              aria-label="Search scenes, ingredients or sellers"
              placeholder="Search kimchi, 김치, sesame…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
            />
            {query && (
              <button
                className="scene-icon"
                onClick={() => {
                  setQuery("");
                  searchRef.current?.focus();
                }}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>
          <nav
            className="scene-corners no-scrollbar"
            aria-label="K-Scene corners"
          >
            {CORNERS.map((c) => (
              <button
                key={c.id}
                aria-pressed={corner === c.id}
                className={corner === c.id ? "selected" : ""}
                onClick={() => {
                  setCorner(c.id);
                  setTag("all");
                }}
              >
                <span>
                  {(() => {
                    const Icon = cornerIcons[c.id];
                    return <Icon size={18} />;
                  })()}
                </span>
                {c.label.replace(/ \(.+\)/, "")}
              </button>
            ))}
          </nav>
          <div className="scene-curations no-scrollbar" aria-label="Curations">
            {SITUATIONAL_TAGS.map((t) => (
              <button
                key={t.id}
                aria-pressed={tag === t.id}
                className={tag === t.id ? "selected" : ""}
                onClick={() => setTag(t.id)}
              >
                {(() => {
                  const Icon = tagIcons[t.id];
                  return <Icon size={12} />;
                })()}{" "}
                {t.id === "all" ? "For you" : t.label}
              </button>
            ))}
          </div>
          <div className="scene-feed-heading">
            <div>
              <h2>
                {query
                  ? "Search results"
                  : CORNERS.find((c) => c.id === corner)?.label}
              </h2>
              <p role="status" aria-live="polite">
                {items
                  ? `${filtered.length} scenes${query ? ` matching “${query}”` : " to explore"}`
                  : "Loading scenes…"}
              </p>
            </div>
            <div className="scene-view">
              <button
                aria-pressed={view === "discover"}
                onClick={() => setView("discover")}
              >
                Discover
              </button>
              <button
                aria-pressed={view === "shorts"}
                onClick={() => setView("shorts")}
              >
                Shorts
              </button>
            </div>
          </div>
          {error && (
            <div role="alert" className="scene-error">
              Could not refresh the feed.{" "}
              {items ? "Showing the last loaded scenes." : "Please try again."}
              <button onClick={load}>Retry</button>
            </div>
          )}
          {!items && !error ? (
            <div className="scene-empty">
              <Loader2 className="animate-spin" />
              <p>Loading your next scene…</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="scene-empty">
              <Compass size={38} />
              <h3>
                {query
                  ? "No matching scenes yet"
                  : "A new corner is taking shape"}
              </h3>
              <p>
                Try another ingredient or explore SooGood. Filters work
                together.
              </p>
              <button className="scene-primary" onClick={reset}>
                Reset search &amp; filters
              </button>
            </div>
          ) : (
            <div
              ref={scroller}
              className={
                view === "shorts"
                  ? "scene-feed scene-shorts feed-scroll no-scrollbar"
                  : "scene-feed"
              }
              data-testid="feed"
              onScroll={() => {
                if (view === "shorts" && scroller.current)
                  setActive(
                    Math.round(
                      scroller.current.scrollTop /
                        scroller.current.clientHeight,
                    ),
                  );
              }}
            >
              {filtered.map((p, idx) => (
                <article
                  key={p.id}
                  className="scene-card feed-item"
                  data-testid="feed-card"
                  aria-label={p.nameEn}
                >
                  <div className="scene-card-media">
                    <ProductMedia p={p} muted={muted} active={idx === active} />
                    {p.videoUrl && idx !== active && (
                      <button
                        className="scene-play scene-glass"
                        onClick={() => setActive(idx)}
                        aria-label={`Play ${p.nameEn}`}
                      >
                        <Play size={28} />
                      </button>
                    )}
                    <div className="scene-media-top">
                      <span>
                        {p.videoUrl
                          ? "SHORT / RECIPE"
                          : p.imageUrl
                            ? "PHOTO / RECIPE"
                            : "SAMPLE / POSTER"}
                      </span>
                      <button
                        className="scene-glass"
                        onClick={() => setMuted((m) => !m)}
                        aria-label={muted ? "Unmute" : "Mute"}
                      >
                        {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                      </button>
                    </div>
                    <div className="scene-media-caption">
                      <span>{p.category}</span>
                      <h3>{p.nameEn}</h3>
                      <p>{p.nameKo}</p>
                    </div>
                    <button
                      className="scene-save-float scene-glass"
                      onClick={() => setSaveProduct(p)}
                      aria-label={`Save ${p.nameEn}`}
                    >
                      <Bookmark size={21} />
                    </button>
                  </div>
                  <div className="scene-card-body">
                    <div className="scene-card-actions">
                      <button
                        onClick={() =>
                          setLiked((l) => ({ ...l, [p.id]: !l[p.id] }))
                        }
                        aria-label={`Like ${p.nameEn}`}
                        aria-pressed={!!liked[p.id]}
                      >
                        <Heart
                          size={21}
                          fill={liked[p.id] ? "currentColor" : "none"}
                        />
                        <span>
                          {(p.likes + (liked[p.id] ? 1 : 0)).toLocaleString()}
                        </span>
                      </button>
                      <span className="scene-vendor">{p.vendorName}</span>
                    </div>
                    <p className="scene-caption">{plainCaption(p.caption)}</p>
                    <div className="scene-meta">
                      <span>
                        <Clock size={14} />
                        {p.recipe?.time || "Recipe"}
                      </span>
                      {(p.corner || "food") === "food" && (
                        <span>
                          Heat {p.spicyGuide?.level ?? p.badges.spiceLevel}/5
                        </span>
                      )}
                      <span>{p.tryGuide?.difficulty || "Explore"}</span>
                    </div>
                    <button
                      className="scene-primary"
                      onClick={() => setSheet(p)}
                    >
                      {(p.corner || "food") === "food"
                        ? "Try it at home"
                        : "Open scene guide"}{" "}
                      <ArrowRight size={17} />
                    </button>
                    {p.purchaseUrl && (
                      <a
                        className="scene-source"
                        href={p.purchaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Original seller store (optional){" "}
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
          <p className="scene-footnote">
            Demo content. Saves stay in this browser. Ingredient and dietary
            information needs independent checking. Photos: CC BY / CC BY-SA
            via Openverse (Flickr, Wikimedia Commons) and CC0 via Rawpixel.
          </p>
        </div>
        <aside className="scene-right">
          <section className="scene-helper-card">
            <span className="scene-helper-icon">
              <Sparkles size={23} />
            </span>
            <p className="scene-eyebrow">A SMALL HELPING HAND</p>
            <h2>
              Less scrolling.
              <br />
              More &quot;let's try it.&quot;
            </h2>
            <p>
              Pick a scene, check your ingredients, then follow the recipe one
              step at a time.
            </p>
            <button onClick={openGuide}>
              Start with me <ArrowRight size={17} />
            </button>
            <small>Guided helper · No AI model connected</small>
          </section>
          <section className="scene-path">
            <p className="scene-eyebrow">FROM FEED TO REAL LIFE</p>
            {[
              [
                "01",
                "Find a little inspiration",
                "Browse scenes or search an ingredient.",
              ],
              [
                "02",
                "Make it work for you",
                "Check tools, heat and substitutions.",
              ],
              [
                "03",
                "Save your next small win",
                "Build a collection to come back to.",
              ],
            ].map(([n, t, d]) => (
              <div key={n}>
                <span>{n}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </section>
          <p className="scene-right-note">
            K-SCENE / SOOGOOD
            <br />
            An independent discovery prototype.
          </p>
        </aside>
      </div>
      <nav className="scene-mobile-nav" aria-label="Mobile navigation">
        <button
          aria-pressed={view === "discover"}
          onClick={() => setView("discover")}
        >
          <Home size={20} />
          Discover
        </button>
        <button onClick={focusSearch}>
          <Search size={20} />
          Search
        </button>
        <button
          aria-pressed={view === "shorts"}
          onClick={() => setView("shorts")}
        >
          <Play size={20} />
          Shorts
        </button>
        <button onClick={openSaved}>
          <Bookmark size={20} />
          Saved
        </button>
        <button onClick={openGuide}>
          <Sparkles size={20} />
          Guide
        </button>
      </nav>
      {sheet && (
        <div className="scene-detail">
          <DetailSheet
            key={sheet.id}
            p={sheet}
            onClose={() => setSheet(null)}
            onOpenSaveModal={(p) => {
              setSheet(null);
              setSaveProduct(p);
            }}
          />
        </div>
      )}
      {saveProduct && (
        <CollectionsModal
          product={saveProduct as Product}
          onClose={() => {
            setSaveProduct(null);
            updateSaved();
          }}
          onOpenDrawer={() => {
            setSaveProduct(null);
            openSaved();
          }}
        />
      )}
      {drawer && (
        <CollectionsDrawer
          products={(items || []) as Product[]}
          onClose={() => {
            setDrawer(false);
            updateSaved();
          }}
          onSelectProduct={(p) => {
            setSheet(p);
            setDrawer(false);
          }}
        />
      )}
      <NewsletterModal
        isOpen={newsletterOpen}
        onClose={() => setNewsletterOpen(false)}
        defaultCorner={corner}
      />
      {helper && (
        <div
          className="scene-guide-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setHelper(false);
          }}
        >
          <div
            ref={helperRef}
            className="scene-guide"
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-title"
          >
            <div className="scene-guide-top">
              <span>
                <Sparkles size={18} /> Guided helper
              </span>
              <button
                className="scene-icon"
                aria-label="Close guide"
                onClick={() => setHelper(false)}
              >
                <X size={22} />
              </button>
            </div>
            <p className="scene-guide-disclaimer">
              A step-by-step navigator, not a conversational AI. Uses this app’s
              published content only.
            </p>
            <div
              className="scene-progress"
              aria-label={`Step ${guideStep + 1} of 3`}
            >
              {[0, 1, 2].map((s) => (
                <span key={s} className={s <= guideStep ? "done" : ""} />
              ))}
            </div>
            <p className="scene-eyebrow">STEP 0{guideStep + 1} / 03</p>
            <h2 id="guide-title">{guideTitles[guideStep]}</h2>
            {guideStep === 0 ? (
              <>
                <p>
                  What are you in the mood for? Choose a corner. Empty corners
                  will say so, rather than inventing recommendations.
                </p>
                <div className="scene-guide-choices">
                  {CORNERS.map((c) => (
                    <button
                      aria-pressed={corner === c.id}
                      key={c.id}
                      onClick={() => {
                        setCorner(c.id);
                        setTag("all");
                        setQuery("");
                      }}
                    >
                      <span className="flex items-center gap-2">
                        {(() => {
                          const Icon = cornerIcons[c.id];
                          return <Icon size={18} />;
                        })()}{" "}
                        {c.label}
                      </span>
                      {corner === c.id && <Check size={17} />}
                    </button>
                  ))}
                </div>
              </>
            ) : guideStep === 1 ? (
              <>
                <p>
                  Narrow the feed with an existing curation. These are sample
                  editorial tags, not allergy-safe guarantees.
                </p>
                <div className="scene-guide-choices">
                  {SITUATIONAL_TAGS.map((t) => (
                    <button
                      aria-pressed={tag === t.id}
                      key={t.id}
                      onClick={() => setTag(t.id)}
                    >
                      <span className="flex items-center gap-2">
                        {(() => {
                          const Icon = tagIcons[t.id];
                          return <Icon size={16} />;
                        })()}{" "}
                        {t.label}
                      </span>
                      {tag === t.id && <Check size={17} />}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <p>
                  {filtered.length} matching scenes.{" "}
                  {current
                    ? isFood
                      ? "Open a recipe to see its tools, ingredients and checkable cooking steps."
                      : "Open this scene for its sample itinerary or routine and checkable steps."
                    : "No scene matches yet. Go back to broaden your choices."}
                </p>
                {current && (
                  <div className="scene-guide-result">
                    <span>
                      <Compass size={30} />
                    </span>
                    <div>
                      <b>{current.nameEn}</b>
                      <small>
                        {current.recipe?.time}
                        {isFood
                          ? ` · Heat ${current.badges.spiceLevel}/5`
                          : " · Sample guide"}
                      </small>
                    </div>
                  </div>
                )}
                <p className="scene-guide-safety">
                  {isFood
                    ? "Check ingredients and allergens before cooking. Substitutes can change allergens."
                    : corner === "places"
                      ? "Check current hours, transport and costs before visiting. No reservations are made."
                      : "Check product labels and patch test before trying a skincare routine. This is not medical advice."}{" "}
                  Saves are local to this browser.
                </p>
              </>
            )}
            <div className="scene-guide-footer">
              <button
                onClick={() =>
                  guideStep ? setGuideStep((s) => s - 1) : reset()
                }
              >
                {guideStep ? (
                  "Back"
                ) : (
                  <>
                    <RotateCcw size={14} /> Reset filters
                  </>
                )}
              </button>
              {guideStep < 2 ? (
                <button
                  className="scene-primary"
                  onClick={() => setGuideStep((s) => s + 1)}
                >
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  className="scene-primary"
                  onClick={() => {
                    setHelper(false);
                    if (current) setSheet(current);
                  }}
                >
                  {" "}
                  {current
                    ? isFood
                      ? "Open recipe"
                      : "Open scene guide"
                    : "Explore feed"}{" "}
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
    </>
  );
}
