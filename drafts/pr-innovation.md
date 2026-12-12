## 요약

`kscene.xyz`를 K-커머스 숏츠 뷰어에서 **K-Beauty 글로벌 규제·성분 인텔리전스 커머스**로 전면 고도화했습니다. 새 브랜치 `feat/innovation-2026`, `main` 미접촉.

## 1. 새 개념 — "The label, read for both markets"

같은 선크림이 서울에서는 평범한 화장품, 파리에서는 적법한 화장품, 뉴욕에서는 **미승인 신약**이 되는 이유는 EU Annex VI 필터 목록과 FDA 선크림 모노그래프가 다르기 때문입니다. 이 차이를 라벨·매대·셀러 리스팅에서 바로 보이게 만드는 것이 이번 혁신의 축입니다.

- `/` — 히어로, 실시간 INCI 스캐너, 제품 리포트(EU/US 판정), 방법론·1차 출처
- `/lab` — 스캐너 + 제품 리포트 6종 + 성분 인덱스(검색·"EU/US가 다른 것만")
- `/lab/product/[slug]` — 제품 리포트: 판정·근거·리테일러 비교·성분 타임라인 클립·라벨 순서
- `/lab/ingredient/[slug]` — 성분 48종 상세(EU Annex/한도, US 상태, 플래그, 등장 제품)
- `/soogood` — 기존 SooGood K-Food 피드 그대로 이동(파손 없음)

## 2. 실시간 INCI 판독기 (브라우저 내, 로그인 없음)

- 붙여넣은 성분 목록을 파싱해 **EU / US 두 개의 판정**과 근거를 제시.
- EU: 금지(Annex II)·제한(Annex III, 한도·조항)·UV 필터(Annex VI)·향료 알레르겐 라벨 기준.
- US: 금지·OTC 활성·**FDA 모노그래프 미승인 필터**(SPF 표시 시 판매 불가).
- 금지 성분, 2024/996 비타민A·알부틴 한도, AHA 10%/pH 3.5, BHA 2%, MIT·트리클로산, Lilial·Lyral, 나노 라벨, 달팽이 점액의 비건 충돌까지 규칙화.
- **금액을 추정하지 않습니다** — INCI는 함량을 인쇄하지 않으므로 제한 성분은 "restricted — verify the amount"로 표시. 법률 자문·안전성 판정이 아님을 모든 화면에 명시.

## 3. 제품 리포트 · 리테일 매칭 · 클립 타임라인

- Beauty of Joseon Relief Sun(비미국 필터 4종 → US SPF 판매 불가), Anua 어성초 토너, COSRX 달팽이 96, Torriden 다이브인, Some By Mi AHA·BHA·PHA 토너(EU 제한/US OTC 이중 규제) 등 6종.
- INCI는 공개 라벨 스냅샷(스냅샷 날짜·변경 가능성 명시).
- **리테일러 비교**: Amazon US·Ulta·Sephora/Cult Beauty·Olive Young Global·YesStyle·StyleVana, 지역/가격/배송/관세·IOSS 표기, 최저가 표시, 각 링크는 해당 리테일러 검색으로 연결(가격은 "indicative sample" 명시).
- **클립 타임라인**: 포스터 프레임 + 타임라인 슬라이더/자동 재생, 구간마다 등장 성분이 실시간으로 태그·링크됨. 실제 영상 소스만 꽂으면 되는 구조.

## 4. 디자인

- 순백 + 쿨그레이(#1d242b/#69727b/#e6e8e9) + 단일 포인트(#b3261e). 에메랄드·보라 그라데이션·별 이모지·AI 번역 고지 없음.
- Inter(본문) + Source Serif 4(헤드라인) 셀프호스팅. 데모 RoleSwitcher는 인텔리전스 화면에서 숨김.
- 모바일 390px·데스크톱 1440px에서 가로 오버플로 0.

## 검증

- `npm run typecheck` ✅ · `npm run build` ✅ (제품 5 + 성분 48 정적 페이지)
- Playwright(standalone 서버, 390×844 / 1440×900): 콘솔·페이지 에러 0, 전 페이지 오버플로 0, 스캐너 예시 4종 판정 정상, 성분 인덱스 필터 정상, 타임라인 재생·성분 태그 정상, `/soogood`·`/glow`·`/spots`·`/combos` 정상.
- 보안 헤더를 `next.config.mjs`에 추가(nosniff, frame options, referrer, HSTS, permissions).

## 배포

Render가 `main`을 자동 배포하므로, 이 PR은 리뷰 후 승인 시 머지해 주세요. 별도 마이그레이션·시크릿은 없습니다.
