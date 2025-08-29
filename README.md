# 싱글쿡 - 1인 가구 맞춤 주간 레시피 & AI 챗봇 서비스

## 🍳 프로젝트 개요

싱글 직장인을 위한 웹 기반 요리 플래너입니다. 매주 월요일 사용자가 보유한 재료를 기반으로 '일주일 치 간편 레시피 세트'를 자동 제공하고, AI 챗봇으로 추가 맞춤 레시피를 상담·추천합니다.

## 🎯 핵심 가치

**시간 절약 + 자동화**: '이번 주 무엇을 먹을지' 고민을 제거하고, 필요한 정보(레시피·재료·장보기)를 한 번에 제공하여 실행 장벽을 최소화합니다.

## ✨ 주요 기능

### P0 (최우선 기능)
- **주간 레시피 자동 추천**: 매주 월요일 오전 9시 자동 추천
- **쇼핑 리스트 자동 생성**: 부족한 재료 체크리스트 & 수량 표시

### P1 (2차 기능)
- **AI 챗봇 맞춤 레시피**: OpenAI API 연동, 재료·취향 대화

### P2 (3차 기능)
- **즐겨찾기·히스토리**: 스크랩, 지난 주 레시피 기록

## 🛠️ 기술 스택

- **Frontend**: Next.js 15, TypeScript, TailwindCSS
- **UI Components**: shadcn/ui, lucide-react
- **State Management**: @tanstack/react-query
- **Date Handling**: date-fns
- **Backend**: Supabase (PostgreSQL + Auth) - 예정

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
```

## 📱 페이지 구성

- **메인 페이지** (`/`): 서비스 소개 및 핵심 기능 안내
- **주간 레시피** (`/weekly`): 이번 주 추천 레시피 및 쇼핑 리스트
- **AI 챗봇** (`/chatbot`): 맞춤형 레시피 상담

## 🎨 디자인 시스템

- **브랜드 컬러**: Orange (#ea580c)
- **반응형 디자인**: 모바일 우선 설계
- **접근성**: WCAG 2.1 AA 준수

## 📊 KPI 목표

- W1 Retention ≥ 35%
- 주간 레시피 오픈율 ≥ 60%
- 레시피 실행('조리 완료' 버튼) ≥ 2회/주/활성 사용자
- 프리미엄 전환율 ≥ 3% (M3)

## 💰 수익 모델

**Freemium 구독**:
- **무료**: 기본 주간 추천 + 제한적 챗봇
- **Pro (₩3,900/월)**: 고급 레시피, 영양 정보, 무제한 챗봇, 광고 제거

## 🔄 개발 로드맵

- **W0-W2**: UX Wireframe, 기본 레시피 DB 구축
- **W3**: 주간 추천 알고리즘 MVP 완성
- **W4**: 쇼핑 리스트 연동
- **W5-W6**: Closed Beta, KPI 계측
- **W8**: AI 챗봇 베타

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해주세요.

---

**싱글쿡** - 1인 가구의 건강한 집밥 루틴을 만들어드립니다! 🍽️
