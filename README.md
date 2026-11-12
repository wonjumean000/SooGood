# K-Scene · SooGood (Portal to Korea)
> **Hack the Audience 2026** Official Project Repository  
> **Master Brand:** K-Scene (`kscene.xyz`) · **Lead Corner:** SooGood (K-Food)  
> **Target Creator:** 러브수 (LoveSoo - @lovesoostrong / @lovesoooffical)  
> **Infrastructure & DevOps:** Render Optimized (Next.js 14 Docker Standalone)

---

## 📌 Project Overview & Brand Architecture
*K-Scene*은 글로벌 Z세대와 한류 팬덤을 위한 **한국 라이프스타일 발견 및 행동 전환(Content-to-Action) 플랫폼**입니다.
단순히 상품을 나열하거나 충동 구매를 강요하는 커머스를 넘어, **"숏폼 콘텐츠를 즐기다가 실제로 집에서 따라 해보고 싶어지는 곳"**을 지향합니다.

### 🏛️ K-Scene 4대 코너 체계
1. 🥢 **SooGood (K-Food)**: 본 프로젝트의 첫 번째 핵심 코너. 14초 숏폼 레시피 영상 보고 집에서 5분 만에 따라 만들기.
2. 💄 **K-Glow (K-Beauty & Skincare)**: 올리브영 랭킹템, 시카/병풀 진정 루틴, 미국 현지 듀프(Dupe) 안내 및 루틴 저장.
3. 📍 **K-Spots (Travel & Experience)**: 한강공원 즉석라면 조리기, 성수동 카페 투어, K-드라마 촬영지 좌표 및 주문 팁.
4. 🎬 **K-Creators (Creator Collabs)**: 러브수를 비롯한 크리에이터들의 실전 꿀조합 레시피 & 바이럴 챌린지.

---

## 🌟 5대 핵심 차별화 기능 (Content-to-Action UX)

1. **영상 → 따라 해보기 (Watch & Try-It-Yourself)**
   - 숏츠를 보고 끝나는 게 아니라, 난이도·조리시간·주방도구 안내와 함께 **체크리스트형 단계별 조리 가이드** 제공.
   - 요리하면서 스텝별로 체크(완료) 표시하며 쉽게 따라 할 수 있는 인터랙티브 UI.

2. **해외 이용자를 위한 대체재 안내 (Local Substitutes)**
   - *"우리 동네 마트에 이 재료가 없으면 뭘 쓰지?"*: 고추장 대체(스리라차+미소된장), 묵은지 대체(일반김치+식초) 등 검증된 대체재와 셰프 팁 제공.

3. **정직한 맵기 척도 & 입문자 팁 (The Honest Heat Scale)**
   - 스코빌 지수 기반 0(안 매움)~5단계 맵기 가이드.
   - 초심자를 위한 맵기 중화 팁(치즈 한 장, 마요네즈, 버터 믹스)을 통해 실패 없는 첫 한식 도전 지원.

4. **구매 대신 '나중에 해볼 것' 저장 (Saved Collections)**
   - 결제창 대신 **"Save to Collection"** 버킷리스트 기능 탑재.
   - *'첫 한식 도전'*, *'한국 여행 전 필수 맛보기'*, *'편의점 5분 야식'* 등 목적별 컬렉션에 원클릭 보관 (`localStorage` 영속화).

5. **상황별 큐레이션 (Situational Curations)**
   - 카테고리 구분을 넘어, 사용자 상황과 기분에 맞춘 실시간 칩 필터링:
     - 🌟 All Curations
     - 👶 Zero Heat Beginner (안 매운 한식 입문)
     - 🏪 5-Min Convenience Store (편의점 재료로 만드는 한 끼)
     - ✈️ Before You Fly to Seoul (한국 여행 전 필수 체크)
     - 🌿 Vegan & Gluten-Free (식물성 전통 한식)

---

## 📂 Project Documentation
대회 공식 요구사항 및 검증 가설에 따라 작성된 핵심 문서 목록입니다:

1. [**01. Audience Research & Data Validation (오디언스 리서치)**](docs/01_audience_research.md)
   - 공식 오디언스 패널 실측 수치 (YouTube, Instagram, TikTok)
   - 현지화 기회 및 구매 관련 신호 분석
   - 데이터 검증 등급 및 리스크 요인 (검증됨 vs 탐색 샘플 엄격 분리)

2. [**02. Technical Specification & System Architecture (기술 문서)**](docs/02_technical_specification.md)
   - Next.js 14 App Router + Tailwind CSS + PostgreSQL 풀스택 스택
   - Video-First Feed Engine & Interactive Bottom-Sheet 구조
   - 규칙 기반 영문 성분 초안 엔진 (LLM stand-in) 및 Big-9 알레르겐 교차 확인 보조
   - Render Blueprint (`render.yaml`) 인프라 및 확장성 설계

3. [**03. Business Model Specification (비즈니스 모델)**](docs/03_business_model.md)
   - B2B 셀러 가치 제안 및 영문 숏폼 제작 툴 검증
   - 무료/유료 경계, 광고 및 거래 수수료 장기 로드맵
   - 단위 경제성 및 Render 인프라 비용 분석, 4단계 검증 계획

4. [**04. MVP Scope & Role-Based Access Control (MVP 범위 및 권한)**](docs/04_mvp_scope_and_roles.md)
   - 결제/정산 제외 및 기능 완성 중심 범위 확정
   - 3대 계정 유형(Consumer, Seller, Admin) 권한 및 화면 흐름
   - 심사용 Demo Role Switcher 격리 원칙 및 완료 기준(DoD)

---

## 🚀 Interactive Prototype (Next.js 14 + Tailwind + Lucide + TypeScript)

| Route | Role | What it does |
|---|---|---|
| `/` | 👤 Consumer | 9:16 vertical shorts feed (scroll-snap), sliding Recipe / English-ingredient / US-alternative bottom sheet, price display + optional seller-supplied external store link. No order/payment flow |
| `/seller` | 🏪 Seller | Product form (metadata + shorts link), **rule-based English ingredient draft** preview (Big-9 allergen cross-check aid, reviewable draft - not a compliance determination), my-products status: `Draft → In Review → Published` |
| `/admin` | 👑 Admin (operator) | Review queue with compliance checklist, **Approve / Reject / Unpublish**. Approval = operator review only (not a creator endorsement or certification). Approved products appear in the consumer feed immediately |

**Demo Role Switcher** - floating top bar `[👤 Consumer] [🏪 Seller] [👑 Admin]`. Sandbox only: it asks `/api/session` for an **HMAC-signed** httpOnly demo cookie (hand-forged role cookies are rejected); set `DEMO_MODE=false` to disable it - then no login exists by design. This is not production authentication: self-selected sample sessions over in-memory sample data only. All authorization is enforced server-side in the route handlers (`src/lib/auth.ts`): sellers are bound to their own `vendorId` (other vendors' records return 404), admin endpoints return 403 to everyone else.

**Out of scope (by design):** PG / payments / settlement / mock orders. Seed data: 통배추 김치, 태양초 고추장, 꿀고구마, 참기름 (+ one `In Review` seller item for the demo).

> The datastore is an in-memory sandbox store (`src/lib/store.ts`) - data resets on restart. It is isolated behind one module so it can be swapped for Prisma + Render PostgreSQL (see docs/02).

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
1. Render Dashboard -> **New -> Blueprint** -> select this repo -> **Apply**.
2. Health check: `/api/health`. Optional env: `DEMO_MODE` (`true` by default), `DEMO_SECRET` (stable demo-cookie signing secret; random per boot if unset).

### Suggested judge walkthrough (not a timing guarantee)
1. `/` - swipe the feed, open **Recipe** and the detail sheet.
2. Switch to **Seller** - *Use sample* -> **Generate English ingredient draft** -> **Submit for review**.
3. Switch to **Admin** - **Approve** it.
4. Switch back to **Consumer** - the new product is live in the feed.
