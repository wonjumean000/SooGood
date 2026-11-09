# Technical Specification: SooGood (Portal to Korea)
**Hack the Audience 2026 Submission Document**  
**Author:** Team SooGood  
**Target Creator:** LoveSoo (@lovesoostrong / @lovesoooffical) - 참여·추천 동의는 확보되지 않은 타깃 가설  
**Scope Evidence:** 사용자 mid 344 (2026-11-10 00:32:44 KST): 기능·계정 유형별 권한, 결제·정산 제외. mid 348 (00:38:13 KST): 문서화·저장 요청.  
**Status:** 현재 샌드박스 구현 기준. 미구현 항목은 "향후 후보"로 표기.

---

## 1. Executive Summary & Architecture Philosophy
*SooGood (Portal to Korea)* is a video-first K-Food discovery prototype that replaces static product detail pages with short-form vertical video cards plus an on-demand detail sheet. The audience (US females 25-44 within LoveSoo's fandom) is a **target hypothesis from panel estimates**, not a measured segment (see docs/01).

**MVP Scope Boundary (확정):**  
기능 시연과 계정 유형별 권한(RBAC)까지가 범위이며, **결제(PG)·정산은 제외**한다. 모의 주문 성공과 Amazon 기본 아웃링크는 승인된 흐름이 아니므로 현재 구현에서 제거했다. 재고를 보유하지 않는 모델을 검토하더라도 환불·CS·분쟁·규제 책임이 사라지는 것은 아니며, "무재고 = 무위험"으로 기술하지 않는다.

---

## 2. Tech Stack Overview (현재 구현 기준)

| Layer | Technology | Note |
|---|---|---|
| **Frontend Framework** | **Next.js 14 (App Router) + TypeScript** | `/`, `/seller`, `/admin` + route handlers. |
| **Styling & UI** | **Tailwind CSS** | Mobile-first, scroll-snap feed, bottom-sheet detail. (Framer Motion 미사용) |
| **Backend & API** | **Next.js Route Handlers (Node.js 20)** | `/api/products`, `/api/seller/products`, `/api/admin/products`, `/api/ai/draft`, `/api/session`, `/api/health`. |
| **Datastore** | **인메모리 샌드박스 스토어 (`src/lib/store.ts`)** | 재시작 시 시드로 초기화. 단일 모듈 뒤에 격리되어 있어 향후 Prisma + PostgreSQL 교체 후보. 현재 PostgreSQL은 연결되어 있지 않다. |
| **Video & Media** | 직접 mp4 링크 또는 YouTube Shorts 임베드, 없으면 애니메이션 포스터 카드 | CDN(Cloudflare Stream 등)은 향후 후보. |
| **DevOps & Hosting** | **Render Blueprint (`render.yaml`, Docker runtime, free plan)** | `Dockerfile`은 Next.js standalone 멀티스테이지(non-root). 헬스체크 `/api/health`. |

---

## 3. Core System Architecture

```
[ Users ]
   │
   ▼
[ Render Web Service (Next.js 14, Docker) ]
   ├── ① Video-First Feed Engine (Shorts Viewport)
   ├── ② Interactive Bottom-Sheet (Recipe & Ingredient Drawer)
   ├── ③ Rule-based English Ingredient Draft Engine (LLM stand-in)
   └── ④ Seller Portal / Admin Console (RBAC)
   │
   ▼
[ In-memory sandbox store - 향후 Render PostgreSQL 교체 후보 ]
```

### Module 1: Video-First Feed Engine
- Full-screen 9:16 vertical scroll-snap feed. 서버는 **Published 상품만** 반환하며 원재료 원문·심사 메모·내부 경고는 공개 페이로드에서 제외한다.
- CTA는 가격 표시와 (셀러가 등록한 경우에만) 외부 구매 링크. **주문·결제 플로우는 없다.**

### Module 2: Interactive Bottom-Sheet
1. **Recipe**: 단계별 조리법.
2. **Ingredients & Nutrition**: 영문 성분 패널과 Nutrition Facts 형식 추정치 - "Demo estimate" 고지 포함, 실제 라벨 대체가 아니다.
3. **US Alternatives**: 대체 식재료 제안.
- 비건/글루텐프리/Non-GMO/Halal-friendly/Spicy 배지는 초안 엔진의 힌트이며 규제 적합성·인증을 의미하지 않는다.

### Module 3: Rule-based English Ingredient Draft Engine (LLM stand-in)
- 한국어 원재료명 → 약 75개 용어의 결정적 사전 기반 영문 초안 + FDA Big-9 알레르겐 교차 확인 **보조** + 배지/영양/레시피 초안.
- 생성물은 **셀러가 검토·수정하는 초안**이다. 번역 누락은 `[Needs translation]`로 표시되며 신규등록 화면에서 수정 안내를 한다. 서버 API의 초안 검사는 완전한 내용·안전성 검증이 아니므로 운영자 검토가 필요하다. FDA 적합·안전·인증을 보장하지 않는다. 실제 LLM 연동은 향후 후보.

### Module 4: RBAC & Demo Session Scope
1. **Consumer**: 공개 피드 열람 전용.
2. **Seller**: 자기 `vendorId`에 바인딩된 상품만 조회·수정 (타 셀러 레코드는 404 - 존재 여부도 노출하지 않음). `Draft → In Review → Published` 상태 전이 규칙 적용, Published는 잠김.
3. **Admin (운영자)**: 심사 큐 승인/반려/게시 중단. **크리에이터와 분리된 운영 역할**이며 승인은 추천·인증이 아니다. 크리에이터 추천 배지 기능은 없다.

**Demo Role Switcher (샌드박스 전용)**:
- `POST /api/session`이 httpOnly 쿠키(`soo_role`)를 **HMAC-SHA256 서명 값**으로 발급한다. 수작업으로 만든 `soo_role=admin` 쿠키는 데모 모드에서도 거부된다 (역할은 오직 데모 엔드포인트를 통해서만 부여).
- `DEMO_MODE=false`이면 스위처와 서명 쿠키가 모두 무시되고 보호 API는 403. 이 상태에서는 의도적으로 로그인 방법이 없다 - 실제 계정/온보딩은 별도 후속 범위다.
- 이것은 **프로덕션 인증이 아니다**: 자기 선택 역할의 샘플 세션이며, 인메모리 샘플 데이터에만 작동하고 실제 계정·데이터와 분리된다. 모든 보호 요청은 서버 측 `requireRole()` + 소유권 검사를 거친다.
- 서명 비밀은 `DEMO_SECRET` 환경변수 또는 부팅 시 랜덤 생성(재시작 시 쿠키 무효화)이며 저장소에 포함되지 않는다.

---

## 4. Scalability & Traffic Handling (가설 - 미검증)

- 영상 페이로드를 외부 임베드/CDN으로 오프로드하는 설계상의 방향이며, **대규모 동시 접속 수용량은 측정·보장된 바 없다.** 배포 단계에서 Render 시연 URL 기준으로 주요 흐름과 부하를 실측한 뒤 수용량을 기술한다.
- 인메모리 스토어는 인스턴스 재시작/스핀다운 시 초기화되므로 현재 구조로 지속 데이터를 제공할 수 없다. DB 교체가 선행 조건이다.

---

## 5. Operations & Render DevOps Blueprint

실제 `render.yaml` 요약 (저장소 파일이 정본):
```yaml
services:
  - type: web
    name: soogood-web
    runtime: docker
    plan: free
    region: oregon
    healthCheckPath: /api/health
    envVars: NODE_ENV=production, DEMO_MODE="true", PORT="3000"
```
- 관리형 DB·`DATABASE_URL`은 현재 설정에 없다 (인메모리 스토어 사용).
- 비용 참고: 이전 확인 시점 소형 구성 예시 Web $7 + DB $10 = $17/mo는 현재 견적이 아니며, 실제 선택 전 https://render.com/pricing 재확인. 상시 무중단·무오류 운영을 보장하지 않는다.

---

## 6. Known Limits (현재)
- 인메모리 데이터: 재시작 시 초기화.
- 실제 로그인/계정 없음 (데모 세션만).
- 실제 결제·주문·정산 없음.
- 실제 숏폼 영상은 링크 제공 시에만 재생되며, 기본 시드는 포스터 카드다.
