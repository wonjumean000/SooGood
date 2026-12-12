# K-Scene — ingredient intelligence for K-beauty

> **Live:** `kscene.xyz` · **Stack:** Render (Next.js 14, Docker standalone)
> **Base:** the Hack the Audience 2026 SooGood prototype, carried forward into a US/EU product.

K-Scene reads a Korean cosmetic for both markets. The same sunscreen can be an ordinary cosmetic in
Seoul, a compliant cosmetic in Paris and an unapproved new drug in New York — because the EU's Annex VI
filter list and the FDA sunscreen monograph are different lists. K-Scene makes that difference visible
on the label, on the shelf and in the seller's listing.

## What is live

| Route | What it does |
|---|---|
| `/` | The product: hero, live INCI scanner, EU/US verdicts per product report, methodology and primary sources |
| `/lab` | The lab: scanner, six product reports, the ingredient index (search + "only where the EU and US differ") |
| `/lab/product/[slug]` | A product report — verdicts, the findings that decide them, retail matching, a clip storyboard with ingredient cues, and the label order |
| `/lab/ingredient/[slug]` | One substance: EU annex/limit, US status, flags, and the reports it appears in |
| `/soogood` | The original SooGood K-Food feed, unchanged (moved from `/`) |
| `/glow`, `/spots`, `/combos` | The other K-Scene corners, unchanged |

### The scanner

Paste an INCI list (or press an example) and it returns two readings:

- **EU** — prohibited / restricted (with the Annex limit) / UV filter / fragrance-allergen labelling.
- **US** — prohibited / OTC active / not in the FDA sunscreen monograph.

It never guesses an amount. An INCI list is ordered but unlabelled, so a restricted substance reads
"restricted — verify the amount", not "compliant". This is a reading aid, not legal advice or a safety
verdict; the source and snapshot date are on every page.

### Data and honesty

- `src/lib/lab/ingredients.ts` — 48 substances with EU Annex and US status, checked December 2026 against
  EUR-Lex (1223/2009 consolidated, Reg. 2024/996) and the FDA monograph/MoCRA. Each entry states its annex.
- `src/lib/lab/products.ts` — INCI lists transcribed from public label listings, with the snapshot date on
  each report. Formulas change; the report tells the reader to check their tube.
- Retail offers are **indicative search destinations**, not live prices. Each table says so; the links open
  the retailer's search for that product.
- Regulatory claims are deliberately conservative: percentages are framed against the formulation amount,
  which an INCI list does not show.

## Verification (this branch)

- `npm run typecheck` — clean.
- `npm run build` — clean (static home, lab, product and ingredient pages; 48 ingredient pages).
- Playwright at 390×844 and 1440×900 against the standalone server: no console/page errors, no horizontal
  overflow, scanner returns the expected EU/US verdicts for four example formulas, the clip timeline advances
  and the ingredient index filters, and `/soogood` still renders the original feed.
- Security headers are set in `next.config.mjs` (nosniff, frame options, referrer policy, HSTS, permissions).

## Legacy prototype (now under `/soogood`)



> **Hack the Audience 2026** — Official project repository
> **Site:** K-Scene (`kscene.xyz`) · **Lead corner:** SooGood (K-Food)
> **Creator:** 러브수 (LoveSoo — @lovesoostrong / @lovesoooffical)
> **Stack:** Render (Next.js 14, Docker standalone)

---

## What it is

SooGood is where LOVE SOO's Korean recipes turn into something you can actually make at home. You open a recipe card, get the full guide, and save it to cook later — no guessing, no dead ends. (No checkout: this is a discovery prototype, not a store.)

It is not a shop that lists products. It starts from the recipe: what she cooked, how long it takes, what you need, and how to make it.

### K-Scene corners

1. **SooGood (K-Food)**: the first corner, and the one this project ships. Browse a recipe photo card and cook it at home in about 5 minutes. (Sellers can attach a short video link to a product; the seed data uses photos.)
2. **K-Glow (K-Beauty & Skincare)**: Olive Young ranking items, cica/centella calming routines, US dupes, and saved routines.
3. **K-Spots (Travel & Experience)**: Hangang Park instant-ramen spots, Seongsu cafe walks, K-drama filming locations with directions and ordering tips.
4. **K-Creators (Creator Collabs)**: recipes and viral challenges from LOVE SOO and other creators.

---

## What it does

1. **Watch, then cook**
   - A recipe card opens to a full guide, not just a like: difficulty, cook time, tools, and a step-by-step checklist you tick off while you cook.

2. **Substitutes when your store does not carry it**
   - *"What do I use if my local store has no gochujang?"*: gochujang → sriracha + miso, aged kimchi → regular kimchi + vinegar, with chef tips that were actually checked.

3. **An honest heat scale**
   - Scoville-based heat from 0 (not spicy) to 5, with tips to cool it down (a slice of cheese, mayo, butter) so a first-timer does not fail.

4. **Save it for later instead of buying now**
   - No checkout. A **"Save to Collection"** list instead: *first Korean dish*, *before you fly to Seoul*, *5-minute convenience-store snack*. Saved in `localStorage`.

5. **Sorted by situation, not just by category**
   - Filters for the moment you are in:
     - All
     - Zero Heat Beginner (mild Korean food to start with)
     - 5-Min Convenience Store (one meal from convenience-store ingredients)
     - Before You Fly to Seoul (must-tries before a Korea trip)
     - Vegan & Gluten-Free (plant-based Korean food)

---

## Project documentation

Core documents, written to the competition's requirements and the hypotheses we tested:

1. [**01. Audience Research & Data Validation**](docs/01_audience_research.md)
   - Audience panel numbers (YouTube, Instagram, TikTok)
   - Localisation opportunities and purchase signals
   - Verification grades and risk factors (verified vs. sample, kept separate)

2. [**02. Technical Specification & System Architecture**](docs/02_technical_specification.md)
   - Next.js 14 App Router + Tailwind CSS (in-memory store; PostgreSQL is a future swap, not connected)
   - Video-first feed engine and interactive bottom-sheet structure
   - Rule-based English ingredient draft engine (LLM stand-in) and Big-9 allergen cross-check
   - Render Blueprint (`render.yaml`) infrastructure and scaling design

3. [**03. Business Model Specification**](docs/03_business_model.md)
   - B2B seller value proposition and English short-form production tooling
   - Free/paid boundary, ads and transaction-fee roadmap
   - Unit economics, Render infrastructure cost, and a 4-stage validation plan

4. [**04. MVP Scope & Role-Based Access Control**](docs/04_mvp_scope_and_roles.md)
   - Payments and settlement excluded by design; scope is feature completeness
   - Three account types (Consumer, Seller, Admin), permissions and screen flows
   - Demo Role Switcher isolation and definition of done

5. [**06. Fallback Product Suite Architecture**](docs/06_fallback_product_suite_architecture.md)
   - K-Spots / K-Glow / K-Combos standalone pages and how they share the seed data
   - Note: counts and features in this doc describe the design; the live pages are the source of truth

---

## Interactive prototype (Next.js 14 + Tailwind + Lucide + TypeScript)

| Route | Role | What it does |
|---|---|---|
| `/` | Consumer | Photo-card feed, sliding detail sheet (Try at Home / Substitutes & Spice / Ingredients & Safety tabs), save-to-collection. No order/payment flow; no price is shown on the feed (prices exist in data and show on `/glow` and `/combos`) |
| `/seller` | Seller | Product form (metadata + shorts link), **rule-based English ingredient draft** preview (Big-9 allergen cross-check aid, reviewable draft — not a compliance determination), my-products status: `Draft → In Review → Published` |
| `/admin` | Admin (operator) | Review queue with compliance checklist, **Approve / Reject / Unpublish**. Approval = operator review only (not a creator endorsement or certification). Approved products appear in the consumer feed immediately |

**Demo Role Switcher** — floating top bar `[Consumer] [Seller] [Admin]`. Sandbox only: it asks `/api/session` for an **HMAC-signed** httpOnly demo cookie (hand-forged role cookies are rejected); set `DEMO_MODE=false` to disable it — then no login exists by design. This is not production authentication: self-selected sample sessions over in-memory sample data only. All authorization is enforced server-side in the route handlers (`src/lib/auth.ts`): sellers are bound to their own `vendorId` (other vendors' records return 404), admin endpoints return 403 to everyone else.

**Out of scope (by design):** PG / payments / settlement / mock orders. Seed data (7 products, all Published): aged napa kimchi, sun-dried gochujang, honey sweet potatoes, sesame oil, Hangang convenience-store ramen pack, centella calming ampoule, Yeouido Hangang picnic guide.

> The datastore is an in-memory sandbox store (`src/lib/store.ts`) — data resets on restart. It is isolated behind one module so it can be swapped for Prisma + Render PostgreSQL (see docs/02).

### Run locally
```bash
# Node.js >= 20 required
npm install
cp .env.example .env.local   # optional: DEMO_MODE / DEMO_SECRET / PORT
npm run dev            # http://localhost:3000  (binds 0.0.0.0:${PORT:-3000})
npm run lint && npm run typecheck
npm run build && npm start
```
`.env.example` lists every supported variable; no secret is required to run the demo.

### Deploy on Render (Docker, Blueprint)
This project is built for **Render** (not Cloudflare). `Dockerfile` is a Next.js `standalone` multi-stage build that binds `0.0.0.0:${PORT:-3000}`; `render.yaml` is the Render Blueprint.
1. Render Dashboard → **New → Blueprint** → select this repo → **Apply**.
2. Health check: `/api/health`. Optional env: `DEMO_MODE` (`true` by default), `DEMO_SECRET` (stable demo-cookie signing secret; random per boot if unset).

**What the live deployment runs on**
- **Service:** `soogood-web` — Render web service, Docker runtime, region Oregon (US West), branch `main`, `autoDeploy: true` (every push to `main` deploys automatically).
- **Plan:** Starter ($7/mo) — always-on. Unlike the free tier, it does not sleep after inactivity, so the first visitor never waits for a cold start.
- **Build:** `Dockerfile` is a 3-stage Node 20-alpine build (deps → builder → runner). The runner is a non-root user (`nextjs`), serves the Next.js `standalone` output, and binds `0.0.0.0:${PORT:-3000}` (Render injects `PORT` at runtime).
- **Custom domain:** `kscene.xyz` points at the Render service.

### Operations & reliability (Stable DevOps)
- **Health check:** `GET /api/health` returns `{ "status": "ok", "service": "soogood-web", "time": "<ISO timestamp>" }`. Render probes it as the service health check, so a failed deploy does not replace the running instance.
- **Deploy pipeline:** push to `main` → Render builds the Docker image → health check passes → traffic switches to the new instance. There is no separate CI pipeline (no GitHub Actions); `npm run lint && npm run typecheck` and `npm run build` are run locally before pushing.
- **Rollback:** redeploy any previous commit from the Render dashboard (Deploys → select a deploy → Redeploy). No database migration is involved, so a rollback is a single click.
- **Monitoring:** Render dashboard (deploy logs, runtime logs, CPU/memory graphs). There is no external alerting (no PagerDuty/UptimeRobot) — uptime is checked by hand and via the `/api/health` endpoint.
- **Data durability:** the datastore is an in-memory sandbox store (`src/lib/store.ts`) — data resets on restart. This is by design for the demo; it is isolated behind one module so it can be swapped for Prisma + Render PostgreSQL (see docs/02). Do not treat seed or demo-submitted data as permanent.
- **Capacity:** unmeasured. The Starter instance has not been load-tested; traffic expectations for the demo are low (judge walkthrough + a handful of visitors). If traffic grows, the next step is a Render plan upgrade, not a code change.

### Suggested judge walkthrough (not a timing guarantee)
1. `/` — swipe the feed, open **Recipe** and the detail sheet.
2. Switch to **Seller** — *Use sample* → **Generate English ingredient draft** → **Submit for review**.
3. Switch to **Admin** — **Approve** it.
4. Switch back to **Consumer** — the new product is live in the feed.


