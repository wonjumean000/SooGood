# K-Scene (SooGood) Pitch Deck
**Hack the Audience 2026 — Final Pitch & Demonstration Guide**  
**Team:** Arcade (오락실) · **Track:** Creator Economy & Cross-Border Content-to-Commerce  
**Live MVP URL:** [soogood-web.onrender.com](https://soogood-web.onrender.com) · **Domain Asset:** `kscene.xyz`  
**Target Deadline:** 2026-11-16 KST  

---

## Slide 1: Title & Hook
### K-SCENE: From Viral Korean Shorts to Kitchen Action
> *"Everybody watches Korean food shorts on TikTok. Almost nobody cooks them. We fix the 99% drop-off."*

- **Product:** K-Scene (Flagship Corner: SooGood)
- **Tagline:** The Interactive Content-to-Action Korean Discovery Platform
- **One-Liner:** Seamlessly bridges 9:16 vertical Korean culinary/lifestyle videos with interactive ingredient checklists, local supermarket substitute finders, and zero-inventory merchant connections.
- **Team:** Arcade (오락실) — 2 Full-Stack Engineers & Product Builders

---

## Slide 2: The Problem (The 99% Action Drop-Off)
### The Cross-Border Content-to-Commerce Chasm

1. **Massive Attention, Zero Conversion**:
   - Over 45 Billion views on `#KoreanFood` and `#KFood` across TikTok and Instagram Reels.
   - 87% of surveyed Gen-Z and Millennial global viewers report feeling inspired to try Korean cooking after watching shorts.
2. **The 3 Fatal Friction Points**:
   - **Ingredient Intimidation**: "What is *gochujang* vs *ssamjang*? Where do I even find *perilla leaves*?"
   - **Fear of Wasted Spice**: 68% of Western beginners avoid Korean recipes because standard recipes do not rate actual scoville/spiciness levels reliably.
   - **The Fragmented Hunt**: Viewers must switch across 4 apps (TikTok → Google Search → Reddit r/KoreanFood → Amazon/H-Mart) just to decipher one 30-second recipe.
3. **Creator Burnout & Compliance Burden**:
   - Creators want to monetize globally without managing inventory, cross-border shipping, FDA food packaging regulations, or customer returns.

---

## Slide 3: The Solution
### K-Scene: Content-to-Action Architecture

```
[ 9:16 Vertical Video ]  ──▶  [ 1-Tap "Try It at Home" Sheet ]
         │                                   │
         ▼                                   ▼
  Micro-Moments               ┌──────────────────────────────┐
  (Kimchi Fried Rice,         │ • 1~5 Honest Heat Rating     │
   Tteokbokki, Tofu Stew)     │ • Local US/EU Dupe Guide     │
                              │ • Interactive Step Checklist │
                              │ • Verified Zero-Inventory Buy│
                              └──────────────────────────────┘
```

1. **Watch It**: High-definition, mobile-snapping 9:16 vertical feed optimized for low-latency video streaming.
2. **Translate It**: Instant contextual decoding — no raw Korean jargon. Every obscure ingredient pairs with an instant local grocery substitute (e.g., *Gochugaru* → *Smoked Paprika + Cayenne Pepper*).
3. **Try It**: Step-by-step interactive cooking cards that save state locally.
4. **Subscribe & Learn**: Built-in micro-learning newsletter delivering weekly 3-minute cheatsheets to the user's inbox.

---

## Slide 4: Target Audience & User Personas

| Persona | Demographics & Context | Core Pain Point | K-Scene Value Proposition |
|---|---|---|---|
| **Sarah (The Curious Beginner)** | 22, College Student in Chicago, Loves K-Dramas | Wants to cook *Tteokbokki* after watching Netflix, but no H-Mart within 40 miles | Instant dupe finder (*Pasta/Gnocchi in sweet-spicy gochujang sauce*) + 10-minute foolproof guide |
| **Marcus (The Heat Enthusiast)** | 29, Tech Worker in London, Vegan | Loves Asian street food, hates hidden shrimp paste or fish sauce | Clear vegan & allergen badges + 1~5 flame heat scale + certified cruelty-free ingredients |
| **Verified Merchant / Creator** | Independent Korean artisan food brand or global creator | High cross-border logistics barrier, unable to handle overseas customer inquiries | Upload video + product link; K-Scene handles AI English localization & zero-inventory affiliate routing |

---

## Slide 5: Product Deep-Dive & Architecture

- **Frontend**: Next.js 15 App Router, React 19, Tailwind CSS with custom **Hallmark Anti-Slop** design tokens (`--paper-cream`, `--ink-primary`, optical scrims).
- **Mobile First**: 100dvh snap-scroll, iOS Safari notch/safe-area compatibility, 44px+ touch targets, zero layout shift.
- **Role-Based Access Control (RBAC)**:
  - **Consumer (`/`)**: Discover grid & Shorts view, Guided Recipe Assistant, Collections drawer.
  - **Seller Studio (`/seller`)**: Instant product & shorts video submission, automated AI English nutrition & ingredient draft generation.
  - **Admin Review Queue (`/admin`)**: Rigorous content & copyright review, allergen inspection, approve/reject workflow.
- **Production Infrastructure**:
  - Live deployment on **Render Blueprint** (`soogood-web.onrender.com`) with persistent health checks.
  - Master brand domain `kscene.xyz` ready for production edge DNS routing.

---

## Slide 6: Business Model & Monetization Engine

### 1. Zero-Inventory Affiliate & Dropship Margin (8% ~ 15%)
- Partnerships with cross-border Korean specialty grocers (Weee!, Amazon Global, H-Mart Online, Coupang Global).
- Every "Buy Ingredients" or "Get the Kit" click routes through tracked affiliate links with high conversion rates driven by intent.

### 2. Sponsored Creator Collections & Merchant Placement
- Korean food brands pay $300 ~ $1,500/month for featured positioning in situational curations (*"Late Night Cravings"*, *"15-Min Dinner Hacks"*).
- Strict editorial firewall: Sponsored posts must meet K-Scene's honest heat and ingredient disclosure guidelines.

### 3. Weekly Newsletter & Micro-Sponsorships
- High-intent subscriber base of English-speaking K-culture foodies.
- Sponsorships from language apps (Talk To Me In Korean), K-beauty brands, and specialty cookware manufacturers ($20 ~ $50 CPM).

---

## Slide 7: Unfair Advantage & "Anti-Slop" Philosophy

> *"Most AI products smell like AI. K-Scene feels like a thoughtful indie food magazine you'd find in Seongsu-dong."*

1. **No AI Clichés**: Zero purple/emerald neon gradients. Clean Korean editorial paper background (`#FFF9F2`), charcoal typography (`#171412`), and subtle vermilion accents (`#E03E26`).
2. **Taste-First Curation**: Real recipes tested with actual overseas grocery substitutes, not hallucinated AI food combinations.
3. **Transparent Creator Boundaries**: Clean separation between platform curation, creator endorsement, and merchant inventory.

---

## Slide 8: Go-To-Market & Viral Loop

```
[ TikTok / Reels Short ]
        │  (In video: "Find substitutes & full recipe at kscene.xyz")
        ▼
[ K-Scene Interactive Sheet ]
        │
   ┌────┴──────────────────────────┐
   ▼                               ▼
[ Cook & Check Off Steps ]   [ Save to My Collections ]
   │                               │
   ▼                               ▼
[ Share Kitchen Result Card ]  [ Join Weekly K-Cheatsheet Newsletter ]
```

- **Phase 1 (Day 0 - 30)**: Syndicate 50+ recipe breakdown shorts across TikTok & IG Reels targeting r/KoreanFood and English K-food hashtags.
- **Phase 2 (Month 2 - 3)**: Launch "US Grocery Dupe Challenge" with micro-creators in the US and UK.
- **Phase 3 (Month 4 - 6)**: Integrate 1-click cart fulfillment with global delivery APIs (Instacart / Amazon Fresh).

---

## Slide 9: 6-Month Roadmap

- **Month 1 (Nov 2026 - Hackathon Launch)**:
  - Finalize MVP live demo on Render (`soogood-web.onrender.com`).
  - Deploy K-Scene Newsletter & recipe collection sharing.
  - Complete ICANN domain DNS binding for `kscene.xyz`.
- **Month 2-3 (Dec 2026 - Jan 2027)**:
  - Launch Creator Partner Portal: automated revenue share split for video contributors.
  - Expand beyond Food corner to *K-Beauty* and *K-Style* corners.
- **Month 4-6 (Feb 2027 - Apr 2027)**:
  - Native iOS & Android PWA app packaging.
  - Direct local grocery store inventory API integration (Zipcode-based live substitute pricing).

---

## Slide 10: Team Arcade (오락실) & Execution Evidence

- **Rapid, Bulletproof Execution**:
  - Full-stack prototype built, tested, and deployed in under 72 hours.
  - 100% CI pass rate on GitHub Actions.
  - Clean separation of concerns (RBAC, zero server-side credential leakage).
- **Contact & Links**:
  - Live Prototype: `https://soogood-web.onrender.com`
  - GitHub Repository: `wonjumean000/New_hackerton`
  - Master Brand: `https://kscene.xyz`
