# 기획서: 샘호트만은 누구인가?

**Style**: SWITCH  
**Card Type**: Portrait / Interview (인물 소개)  
**Total Slides**: 7  
**Canvas**: 1080x1350 (4:5 portrait)  
**Output Language**: Korean (polite form)

---

## 스타일 선택 이유 — SWITCH

샘호트만은 "AI 자동화 주치의"라는 강력한 개인 브랜드를 가진 인물이다. SWITCH 매거진 스타일은 **Portrait / Interview** 콘텐츠에 최적화되어 있으며, 인물이 곧 디자인이 되는 방식이다. 텍스트를 최소화하고 강렬한 이미지로 인물을 부각시키는 접근이 샘호트만의 전문가적 이미지와 잘 맞는다.

**SWITCH 팔레트:**
- Primary: `#1A1A1A` (딥 블랙)
- Background: `#F5F2EC` (갤러리 화이트)
- Secondary: `#6B6B6B` (미디엄 그레이)
- Muted: `#A89880` (웜 미드)
- Text: 항상 흰색 또는 검정 — 컬러 텍스트 없음

---

## 카드 구성표 (7장)

| # | Part | 레이아웃 | 메시지 | 이미지 아트 디렉션 | 이미지 파일 |
|---|------|---------|--------|------------------|------------|
| 01 | Cover | FullBleed | "샘호트만 — AI 자동화 주치의" | 인물 클로즈업 초상 / 어두운 배경 / 전문가적 표정 / 미니멀 SWITCH 스타일 | card-01.png |
| 02 | Body | FullBleed | "그는 누구인가?" — 샘알트만과 혼동하지 마세요 | 한국 도시 야경 배경 / 전문가 실루엣 / 어두운 드라마틱 톤 | card-02.png |
| 03 | Body | Split | "AI 자동화 주치의 — 720번의 컨설팅" | 노트북+워크플로우 다이어그램 / 미니멀 작업 공간 / 흑백 | card-03.png |
| 04 | Body | FullBleed | "Make & n8n — 노코드 자동화의 달인" | 복잡한 노드 연결 회로 / 추상적인 데이터 플로우 / 블랙앤그레이 | card-04.png |
| 05 | Body | Split | "유튜브 콘텐츠도 자동화된다" | 카메라 렌즈 + 디지털 인터페이스 / 촬영 스튜디오 감성 / 모노크롬 | card-05.png |
| 06 | Body | FullBleed | "80%가 실패하는 기업 AI, 그가 바꾼다" | 거대한 기업 빌딩 외관 / 반사 유리 / 흑백 건축 포토그래피 | card-06.png |
| 07 | Closing | TextOnly | "당신의 시간을 되찾아라 — @ai.sam_hottman" | 텍스트 온리 (갤러리 화이트 배경) | — |

---

## 카드별 상세 내용

### Card 01 — Cover
- **헤드라인**: 샘호트만
- **서브헤드**: AI 자동화 주치의
- **태그**: @ai.sam_hottman
- **레이아웃**: FullBleed — 이미지 전체, 하단 35% 텍스트 영역
- **오버레이**: SWITCH cover `linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 100%)`

### Card 02 — 정체성 소개
- **헤드라인**: 그는 누구인가
- **바디**: 샘 알트만(OpenAI CEO)이 아닙니다. 대한민국의 AI 자동화 전문가 샘호트만입니다.
- **레이아웃**: FullBleed
- **오버레이**: SWITCH content overlay

### Card 03 — 실전 경험
- **헤드라인**: 720회의 컨설팅
- **바디**: 10개 이상의 엔터프라이즈 AI 프로젝트. 기업 AI 도입을 현장에서 이끌어온 실전 전문가.
- **레이아웃**: Split (이미지 상단 55%, 텍스트 하단 45%)

### Card 04 — 도구 전문성
- **헤드라인**: Make & n8n
- **바디**: 노코드 자동화의 핵심 도구. 코딩 없이 업무를 자동화하는 실전 방법을 가르친다.
- **레이아웃**: FullBleed

### Card 05 — 교육 활동
- **헤드라인**: 유튜브도 자동화된다
- **바디**: 패스트캠퍼스 강의 "Make 자동화 집중반". YouTube 콘텐츠 제작 전 과정을 자동화하는 시스템을 구축하다.
- **레이아웃**: Split

### Card 06 — 기업 AI 문제 해결
- **헤드라인**: 실패율 80%
- **바디**: 기업 AI 프로젝트의 80%가 실패한다. 샘호트만은 전략→교육→개발 3단계로 이 문제를 해결한다.
- **레이아웃**: FullBleed

### Card 07 — Closing
- **헤드라인**: 당신의 시간을 되찾아라
- **바디**: 반복되는 업무에서 해방되어 진짜 중요한 일에 집중하세요. AI 자동화 주치의 샘호트만이 함께합니다.
- **SNS**: @ai.sam_hottman
- **레이아웃**: TextOnly (F5F2EC 배경)

---

## 색상 팔레트 (SWITCH)

```typescript
export const SWITCH_MAG = {
  colors: {
    primary: '#1A1A1A',
    background: '#F5F2EC',
    secondary: '#6B6B6B',
    muted: '#A89880',
  },
  overlay: {
    cover: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 100%)',
    content: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.7) 100%)',
    closing: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 100%)',
  },
}
```

---

## 이미지 생성 방향 (Art Direction Summary)

- **스타일**: SWITCH — 포트레이트 중심, 모노크롬 또는 단일 색조
- **조명**: 단일 대형 소프트 광원 (북쪽 창문 또는 대형 뷰티 디쉬)
- **카메라**: 85mm 포트레이트 렌즈, 배경 압축, 피사체 고립
- **색상**: 거의 흑백 — 최대 하나의 색조 채널만 유지
- **반AI**: 아날로그 그레인, 필름 질감, 디지털 스무딩 없음
- **공통 규칙**: 주요 피사체는 가로 중앙에 배치 (3:4 크롭 대응)
