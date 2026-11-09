# MVP Scope & Role-Based Access Control Specification
**Hack the Audience 2026 - Interactive Prototype Scope**  
**Project:** SooGood  
**Decision Authority:** 주원 대표님 지침 (2026-11-10 00:35 메시지 344 & 348)  
**Author:** Team SooGood (Pickle & Instinct)

---

## 1. MVP 범위 확정 (Scope Boundary)

주원 대표님의 결정에 따라, 2주간의 해커톤 기간 동안 프로덕트의 핵심 인터랙션과 사용자 경험을 완성도 높게 증명하기 위해 기능 범위를 명확히 한정합니다:

- **포함되는 핵심 기능 (In-Scope)**:
  1. **숏츠 피드 뷰어**: 세로형 모바일 9:16 비디오 무한 스크롤.
  2. **상세보기 바텀시트**: 숏츠 재생 중 슬라이드업되는 레시피, 영문 성분, 대체 식재료 정보.
  3. **계정 유형별 역할 권한 (RBAC)**: 구매자(Consumer), 셀러(Seller), 관리자/크리에이터(Admin).
  4. **셀러 상품 등록 폼**: 상품 정보, 영상 링크 입력 및 AI 영문 초안 생성 플로우.
  5. **심사 대시보드**: 입점 신청 목록 조회 및 승인/반려 인터랙션.
- **제외되는 기능 (Out-of-Scope)**:
  - **실제 결제(PG) 및 정산 엔진**: 복잡한 금융 연동, 환불/세무 로직은 프로토타입에서 전면 배제.
  - **구매 동작 처리**: [Buy Now] 클릭 시 "Demo Order Placed" 모의 알림(Toast) 또는 Amazon 외부 딥링크로 대체.

---

## 2. 3대 계정 유형별 권한 및 화면 흐름 (RBAC)

```
[ SooGood Interactive Web Service ]
  ├── 👤 Consumer (구매자)
  │     ├── 9:16 Vertical Video Feed (Shorts)
  │     ├── Interactive Bottom-Sheet (Recipe & Nutrition)
  │     └── Mock Checkout / Amazon Outlink
  │
  ├── 🏪 Seller (입점 셀러)
  │     ├── Product Submission Form (Metadata + Video URL)
  │     ├── AI English Nutrition Auto-Draft
  │     └── My Catalog Status (Draft / In Review / Published)
  │
  └── 👑 Admin / Creator (러브수 & 운영팀)
        ├── Review Queue (Pending Submissions)
        ├── Approve / Reject Controls
        └── "Verified by Soo" Curation Badge Toggle
```

### ① 구매자 (Consumer)
- **화면**: 메인 숏츠 피드, 상세 레시피 모달.
- **작업**: 비디오 스와이프, 음소거 토글, 상세 정보 확인, 모의 구매 클릭.
- **권한 제약**: 타 사용자 정보나 관리자 화면 일체 접근 불가.

### ② 셀러 (Seller)
- **화면**: 셀러 포털 (`/seller`), 상품 등록 폼, 내 등록 목록.
- **작업**: 신규 상품 등록, 숏츠 영상 링크 제출, AI 생성 영문 성분 확인 및 수정, 심사 요청.
- **권한 제약**: 본인이 등록한 상품의 데이터만 열람 및 수정 가능. 타 셀러 상품 수정 불가.

### ③ 관리자 / 크리에이터 (Admin / Creator LoveSoo)
- **화면**: 관리자 콘솔 (`/admin`), 심사 큐.
- **작업**: 제출된 상품의 영문 성분 및 영상 적합성 검토, 승인/반려 처리, 'Verified by Soo' 배지 부여.

---

## 3. 심사용 데모 모드 스위처 (Demo Role Switcher) 보안 원칙

심사위원(Extriver)과 러브수가 번거로운 회원가입 및 로그아웃 없이 1분 만에 세 가지 역할을 모두 체험할 수 있도록 상단 플로팅 바에 **[Demo Role Switcher]**를 제공합니다.

> **보안 및 격리 원칙 (Instinct 피드백 반영)**:
> 1. 데모 역할 스위처는 **샌드박스 샘플 데이터 환경**에서만 활성화됩니다.
> 2. 실제 프로덕션 사용자 계정이 버튼 클릭 하나로 관리자 권한을 획득하는 백도어 구조가 아니며, 프론트엔드 목업 상태(Mock Session)를 토글하는 방식으로 안전하게 격리됩니다.
> 3. 셀러는 백엔드 API 수준에서 오직 자신의 Vendor ID에 바인딩된 레코드만 변경할 수 있도록 권한 검증(Auth Guard)을 설계합니다.

---

## 4. MVP 완성 기준 (Definition of Done)

1. **소비자 흐름**: 모바일 화면에서 영상이 매끄럽게 재생되고, 상세보기가 겹쳐서 열리며, 구매 클릭 시 명확한 인터랙션이 발생할 것.
2. **셀러 흐름**: 상품 등록 폼에 입력한 데이터가 `In Review` 목록에 정상적으로 누적될 것.
3. **관리자 흐름**: 관리자 화면에서 승인 버튼을 누르면 해당 상품이 소비자 숏츠 피드에 실시간 노출될 것.
4. **Render 배포**: Render 클라우드 환경에서 에러 없이 상시 접속 가능한 단일 URL로 구동될 것.
