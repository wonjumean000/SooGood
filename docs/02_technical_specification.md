# Technical Specification: Portal to Korea (Soo's K-Pantry)
**Hack the Audience 2026 Submission Document**  
**Author:** Team 오락실 (CTO Pickle)  
**Target Creator:** LoveSoo (@lovesoostrong / @lovesoooffical)  
**Infrastructure Partner:** Render (DevOps Optimized)

---

## 1. Executive Summary & Architecture Philosophy
*Portal to Korea (Soo's K-Pantry)* is a video-first cross-border e-commerce & curation platform that replaces static, friction-heavy product detail pages with 15-second contextual short-form videos. Built for LoveSoo's 750,000+ audience (primarily US females aged 25–44), it bridges the gap between viral K-food/culture cravings and instant purchase execution without inventory risk.

---

## 2. Tech Stack Overview

| Layer | Technology | Selection Rationale |
|---|---|---|
| **Frontend Framework** | **Next.js 14 (App Router)** | Server-side rendering (SSR) for SEO, fast initial load, dynamic routing for video feeds, and React Server Components (RSC) for zero-bundle-size rendering. |
| **Styling & UI** | **Tailwind CSS + Framer Motion** | Mobile-first responsive layout, smooth vertical short-form swipe gestures, sliding bottom-sheet drawers for recipes/details. |
| **Backend & API** | **Next.js Route Handlers (Node.js 20)** | Unified full-stack architecture, high concurrency I/O, serverless-ready execution on Render Web Services. |
| **Database** | **PostgreSQL (Render Managed DB)** | ACID compliance for vendor onboarding, catalog management, verified ingredient taxonomies, and analytics logging. |
| **ORM** | **Prisma ORM** | Type-safe schema migrations, automated queries, and clean relational mapping for Creators, Products, and Reviews. |
| **Video & Media CDN** | **Cloudflare Stream / Cloudinary CDN** | Adaptive bitrate streaming (HLS/DASH), automatic WebP/AVIF compression for thumbnails, zero buffering for global US users. |
| **DevOps & Hosting** | **Render Blueprint (`render.yaml`)** | Infrastructure as Code (IaC), zero-downtime auto-deployments on Git push, native SSL, satisfying Render +10 bonus points. |

---

## 3. Core System Architecture

```
[ Global Users (US 25-44) ]
             │
             ▼
   [ Cloudflare / CDN ] ── (Static Assets & Video Caching)
             │
             ▼
 [ Render Web Service (Next.js 14) ]
   ├── ① Video-First Feed Engine (Shorts Viewport)
   ├── ② Interactive Bottom-Sheet (Recipe & Ingredient Drawer)
   ├── ③ AI Ingredient & FDA Compliance Scanner
   └── ④ Vendor / Seller Onboarding Portal
             │
             ▼
[ Render Managed PostgreSQL Database ]
```

### Module 1: Video-First Feed Engine (TikTok/Reels Paradigm)
- **Viewport Layout**: Full-screen 9:16 vertical video player optimized for iOS/Android Safari & Chrome webviews (Instagram Link-in-Bio traffic).
- **Zero-Friction Conversion**: Floating 1-click CTA bar:
  - `[🛒 Buy on Amazon ($14.99)]` (Affiliate deep link)
  - `[📦 Direct Express Order]` (Integrated checkout)
  - `[📖 View Full Recipe & Ingredients]` (Triggers Module 2)

### Module 2: Interactive Bottom-Sheet (Detail Page Reimagined)
- Addresses user feedback: *"Still allow viewing full detail pages when interested."*
- Smooth gesture-driven modal that slides over the video without breaking playback audio.
- Sections:
  1. **Full Cooking Recipe**: Step-by-step instructions matching LoveSoo's exact portions.
  2. **FDA Clean Badge Matrix**: Vegan, Gluten-Free, Non-GMO, Halal, Spicy Level (1 to 5).
  3. **Verified Ingredient Breakdown**: Korean botanical names mapped to US INCI standards.
  4. **Domestic Alternative Guide**: Suggests US supermarket substitutes if sold out.

### Module 3: AI Ingredient & FDA Compliance Pipeline
- Automated translation and safety verification engine for Korean food manufacturers.
- Ingestion of Korean food ingredient lists (식품위생법 표기사항) $\rightarrow$ LLM extraction into structured JSON $\rightarrow$ Cross-referencing against FDA allergen list (Big 9 allergens: Milk, Eggs, Fish, Crustacean shellfish, Tree nuts, Peanuts, Wheat, Soybeans, Sesame).

### Module 4: Zero-Inventory Multi-Vendor Architecture
- In initial phase, catalog is seeded with LoveSoo's verified pantry staples (Kimchi, Gochujang, Sweet Potatoes).
- Backend is pre-architected with `Vendor`, `InventorySync`, and `Payout` schemas, allowing domestic Korean brands to register products, upload compliance docs, and fulfill orders via Amazon MCF or direct air-courier.

---

## 4. Scalability & Traffic Handling

1. **Edge Caching & SSR Strategy**:
   - Product catalog and video metadata are cached using Next.js `revalidateTag` (Incremental Static Regeneration).
   - Dynamic user actions (cart, order submission) hit optimized micro-APIs.
2. **High-Concurrency Resilience**:
   - Capable of absorbing viral spikes (e.g., LoveSoo posting a reel driving 50,000 concurrent visits in 10 minutes) without crashing:
   - Video payload is 100% offloaded to global CDN edge nodes; Render web services handle lightweight HTML/JSON responses only.
3. **Database Performance**:
   - Connection pooling via Prisma / PgBouncer.
   - Read/write segregation ready for future growth.

---

## 5. Operations & Render DevOps Blueprint

### `render.yaml` Configuration Spec:
```yaml
services:
  - type: web
    name: portal-to-korea-web
    env: node
    plan: starter
    region: oregon
    buildCommand: npm install && npm run build
    startCommand: npm run start
    envVars:
      - key: NODE_ENV
        value: production
      - key: DATABASE_URL
        fromDatabase:
          name: portal-to-korea-db
          property: connectionString

databases:
  - name: portal-to-korea-db
    plan: starter
    region: oregon
    postgresMajorVersion: 16
```

- **Disaster Recovery**: Automated nightly database snapshots.
- **Monitoring**: Render native health check endpoint (`/api/health`) with automated restart on memory threshold.
