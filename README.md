# Portal to Korea (Soo's K-Pantry)
> **Hack the Audience 2026** Official Project Repository  
> **Team Name:** 오락실 (Extriver 공식 등록 팀명)  
> **Target Creator:** 러브수 (LoveSoo - @lovesoostrong / @lovesoooffical)  
> **Project / Brand Candidates:** Portal to Korea · SooGood (Soo's K-Pantry)  
> **Infrastructure & DevOps:** Render Optimized

---

## 📌 Project Overview
*Portal to Korea*는 러브수의 75만 글로벌 팬덤(타깃 가설: 공식 패널 채널별 주변분포 기반 미국 25~44세 여성)을 위한 **숏츠 기반의 K-Food & K-Culture 큐레이션 및 커머스 플랫폼**입니다.
복잡하고 정적인 텍스트 상세페이지 대신 15초 직관적인 숏츠 영상을 전면에 배치하고, 클릭 시 전체 레시피와 FDA 기준 영양·성분 분석을 제공하는 하이브리드 UX를 지향합니다.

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
   - AI 성분 분석 및 FDA Compliance 파이프라인
   - Render Blueprint (`render.yaml`) 인프라 및 확장성 설계

3. **03. Business Model & Pitch Deck (작성 예정 / In Progress)**
   - 가격 정책, 직판 및 입점 수수료 마진 구조, 운영 비용, 24개월 상용화 로드맵
