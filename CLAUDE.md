# CLAUDE.md — 고태윤 포트폴리오

이 파일은 이 저장소에서 작업하는 Claude Code가 먼저 읽어야 하는 프로젝트 가이드입니다.
ㅁ**바이브 코딩(Vibe Coding) 방식으로 제작** — Claude Code와의 대화형 협업을 통해 기획·설계·구현을 함께 진행합니다.

---

## 0. AI 설계 원칙 (바이브 코딩 가이드)

이 프로젝트는 Claude Code를 단순 코드 생성기가 아니라 **공동 설계자**로 활용합니다. 아래 원칙은 모든 작업에 우선합니다.

### 0-1. 작업 전 반드시 확인할 것

- **코드를 먼저 읽는다.** 수정 전 반드시 해당 파일을 `Read`로 읽고 현재 상태를 파악한다. 추측으로 작성하지 않는다.
- **이 CLAUDE.md를 기준으로 삼는다.** 설계 결정이 바뀌면 코드에 반영하기 전에 이 파일을 먼저 수정한다.
- **현재 완성 상태를 존중한다.** Phase 1~4는 완료됐다. 완성된 코드를 구조 없이 덮어쓰지 않는다.

### 0-2. 코드 작성 원칙

- **최소 변경.** 요청 범위를 벗어난 리팩토링, 주석 추가, 구조 변경은 하지 않는다.
- **CSS 변수만 사용.** `:root`에 정의된 변수를 쓴다. HEX·RGB 직접 입력 금지 (`:root` 선언 제외).
- **애니메이션은 GSAP만.** CSS `transition` / `@keyframes`로 모션 만들지 않는다. 단, `:focus-visible`처럼 접근성 표시는 예외.
- **JS 초기 상태는 `gsap.set()`으로.** `opacity: 0` 같은 초기 숨김 상태를 CSS에 쓰지 않는다 (JS 실패 시 콘텐츠가 사라지는 사고 방지).
- **시맨틱 마크업.** `div` 남용 금지. 의미에 맞는 태그(`article`, `section`, `nav`, `dl`, `time` 등)를 쓴다.
- **BEM 클래스.** `.block__element--modifier`. 상태는 `.is-*`.

### 0-3. 작업 흐름

```
사용자 요청 → 관련 파일 Read → 현재 코드 파악 → 최소 변경 → Gulp 빌드 → 완료 보고
```

- 변경 후에는 항상 `npx gulp js` 또는 `npx gulp css`로 minified 파일을 재빌드한다.
- Gulp 태스크: `css` / `js` / `build` (css + js) / `default` (serve + watch)

### 0-4. 하지 말 것

- ❌ 질문 없이 섹션 전체를 재작성하는 것
- ❌ 요청하지 않은 새 파일 생성
- ❌ 추측으로 콘텐츠(문구·수치·g경력) 작성 — 모르면 `[내용 입력]`으로 둠
- ❌ `any` 타입, 인라인 스타일, 하드코딩 색상 값
- ❌ 커밋 없이 여러 섹션을 한꺼번에 대규모 변경

---

## 1. 프로젝트 개요

- **무엇:** 고태윤(Taeyoon Ko)의 개인 포트폴리오 사이트. 원페이지 정적 사이트.
- **누구:** 웹 퍼블리셔, 총 경력 6년 (웹 에이전시 → 결제 대행사 페이플 → 푸드나무 랭킹닭컴·피키다이어트).
- **스택:** HTML + CSS + Vanilla JS + **GSAP 3.13** (애니메이션 전담) + **Gulp** (빌드 도구) + **EmailJS** (문의 폼) + **Kakao Map API** (위치 지도).
- **배포:** GitHub Pages — `https://taeyoongo.github.io/portfolio-2026/`
- **제작 방식:** 바이브 코딩 — Claude Code와 대화형 협업으로 기획·설계·구현 전 과정 진행.

---

## 2. 현재 완성 상태

> Phase 1~4 완료. Phase 5(QA·최종 콘텐츠 정리)가 현재 단계.

| 항목 | 상태 |
|---|---|
| HTML 마크업 (전 섹션) | ✅ 완료 |
| CSS 스타일 (반응형 포함) | ✅ 완료 |
| GSAP 인트로 시퀀스 | ✅ 완료 |
| GSAP 스크롤 등장 애니메이션 | ✅ 완료 |
| GSAP Skills 가로 스크롤 | ✅ 완료 |
| GSAP DrawSVG (TY 마크·워드마크) | ✅ 완료 |
| 헤더 테마 전환 (ScrollTrigger) | ✅ 완료 |
| 네비 활성 섹션 표시 | ✅ 완료 |
| 모바일 메뉴 (dialog) | ✅ 완료 |
| About 카운트업 애니메이션 | ✅ 완료 |
| 프로젝트 모달 (fetch 지연 로딩) | ✅ 완료 |
| Contact 폼 (EmailJS) | ✅ 완료 |
| Kakao Map 지도 | ✅ 완료 |
| 커스텀 알림 팝업 | ✅ 완료 |
| Archive 연도 사이드바 활성화 | ✅ 완료 |
| 실제 이미지 교체 | ✅ 완료 (대부분) |
| Lighthouse QA | 🔲 미완료 |
| W3C 유효성 검사 | 🔲 미완료 |

---

## 3. 폴더 구조

```
/
├── index.html               # 메인 원페이지
├── CLAUDE.md                # AI 설계 원칙 (이 파일)
├── gulpfile.js              # 빌드 태스크 (css, js, build, serve, watch)
└── assets/
    ├── css/
    │   └── style.css        # 소스 CSS (HEX는 :root만, 나머지는 변수)
    ├── font/                # Pretendard, Anton, DM Mono woff2 (self-host)
    ├── images/              # 프로젝트 이미지 (img_*.png/jpg/gif)
    ├── svg/                 # 로고 SVG (§6 참고)
    ├── modals/              # 프로젝트 모달 HTML 조각 (fetch로 지연 로딩)
    │   ├── modal-{id}.html
    │   └── ...
    └── js/
        ├── main.js          # 소스 JS (GSAP 애니메이션 전부 여기)
        └── main.min.js      # Gulp 빌드 산출물 (직접 수정 금지)
```

---

## 4. 컬러 시스템

### 4-1. 팔레트 (70 / 20 / 10)

| 비율 | 역할 | 값 |
|---|---|---|
| 70% | 배경 — 퓨어 화이트 | `#FFFFFF` |
| 70% | 배경 — 섹션 구분용 연회색 | `#F8FAFC` |
| 20% | 메인 텍스트 / 서브 — 차콜 슬레이트 | `#0F172A` |
| 10% | 포인트 — 코발트 블루 | `#2563EB` |

- 완전한 블랙 `#000000`은 쓰지 않는다. "검정"이 필요한 곳은 전부 `#0F172A`.
- 포인트 블루는 전체의 10% 이내로 절제해서 쓴다.

### 4-2. CSS 변수 (3단계 구조)

```css
:root {
  /* 배경 70% */
  --white: #FFFFFF;
  --paper: #F8FAFC;

  /* 텍스트 20% */
  --ink: #0F172A;
  --ink-soft: #334155;
  --ink-mute: #64748B;
  --rule: rgba(15, 23, 42, .12);

  /* 포인트 10% */
  --accent: #2563EB;
  --accent-hover: #1D4ED8;
  --accent-soft: #DBEAFE;
  --accent-on-dark: #60A5FA;

  /* 다크 섹션 */
  --dark: #0F172A;
  --dark-soft: #CBD5E1;
  --dark-mute: #94A3B8;
  --dark-rule: rgba(255, 255, 255, .14);
}
```

### 4-3. 섹션별 테마 (`data-theme`)

| 섹션 | id | data-theme |
|---|---|---|
| Hero | `#top` | `white` |
| About | `#about` | `paper` |
| Skills | `#skills` | `dark` |
| Project | `#project` | `white` |
| Labs | `#labs` | `paper` |
| Archive | `#archive` | `white` |
| Contact (footer) | `#contact` | `dark` |
| 모바일 메뉴 (dialog) | `#mobile-menu` | `dark` |

헤더 `data-theme`은 ScrollTrigger `onUpdate`에서 현재 섹션에 맞춰 자동 갱신 (`initHeaderTheme()`).

---

## 5. 타이포그래피

| 용도 | 폰트 | 굵기 |
|---|---|---|
| 본문 (기본) | Pretendard | 400 / 600 / 700 |
| 제목, 내비, 큰 숫자 | Anton (latin) | 400 |
| 메타 정보, 라벨, 날짜 | DM Mono | 400 |

```css
:root {
  --f-display: "AntonNew", "PretendardNew", sans-serif;
  --f-body:    "PretendardNew", -apple-system, sans-serif;
  --f-mono:    "DMMonoNew", "PretendardNew", ui-monospace, monospace;

  --t-l:         clamp(3rem, 1.8rem + 3.6vw, 6rem);
  --t-figure:    clamp(4rem, 2rem + 7vw, 8.5rem);
  --t-statement: clamp(1.5rem, 1.1rem + 1.6vw, 2.5rem);
  --t-heading:   clamp(1.3125rem, 1.15rem + .6vw, 1.75rem);
  --t-body:      1.0625rem;
  --t-small:     .9375rem;
}
```

- 폰트 이름 뒤 `New` 접미사: 사용자 PC 설치 폰트 충돌 방지.
- Anton은 영문 전용 → 한글은 Pretendard로 자동 대체.
- Anton은 `<link rel="preload">` 로 미리 불러옴.

---

## 6. 로고 SVG

`assets/svg/`에 들어 있는 파일:

| 파일 | 용도 |
|---|---|
| `Taeyoon-wordmark.inline.svg` | HTML에 인라인으로 넣을 원본 (색 없이 class만) |
| `TY-mark.inline.svg` | 헤더 로고 / 히어로 배경용 모노그램 인라인 원본 |
| `Taeyoon-wordmark.draw.svg` | DrawSVG용 — `.inline.svg`에 필기체 T 마스크 추가 |
| `TY-mark.draw.svg` | DrawSVG용 — T·Y 마스크 포함 |

**현재 index.html에는 SVG 코드가 직접 인라인으로 삽입되어 있음.** mask id 중복 방지를 위해 각 위치마다 고유 접미사 사용:
- 헤더 로고: `ty-mask-t-header`, `ty-mask-y-header`
- 히어로 배경: `ty-mask-t-bg`, `ty-mask-y-bg`
- 히어로 워드마크: `wm-mask-t-hero`

**SVG path / stroke-width 수정 금지.** 마스크 수치는 글자 모양에 맞춰 계산된 값.

---

## 7. 이미지 규칙

현재 대부분의 섹션에 실제 이미지가 들어가 있음. 아직 이미지가 없는 카드는 `.ph` 플레이스홀더 유지.

```css
.ph { width: 100%; background: var(--paper); border: 1px dashed var(--rule); border-radius: 12px; }
.ph--16x10 { aspect-ratio: 16 / 10; }
.ph--4x5   { aspect-ratio: 4 / 5; }
.ph--1x1   { aspect-ratio: 1; }
```

이미지 파일 경로 규칙: `assets/images/img_{설명}.{png|jpg|gif}`

---

## 8. 마크업·CSS 컨벤션

- **시맨틱 태그:** `header`, `nav`, `main`, `section`, `article`, `footer`.
- **클래스 네이밍:** BEM (`.block__element--modifier`). 상태는 `.is-*`.
- **레이아웃 변수:**
  ```css
  :root {
    --wrap:    1280px;
    --gutter:  clamp(20px, 4vw, 56px);
    --gap:     clamp(16px, 2.4vw, 36px);
    --section: clamp(88px, 11vw, 168px);
    --header-h: 68px;
    --radius:  12px;
  }
  ```
- **반응형:** 모바일 기준 860px 브레이크포인트 하나 (`@media (max-width: 860px)`).
- **접근성:** `:focus-visible` 아웃라인(`var(--accent)`), 장식용 SVG에 `aria-hidden="true" focusable="false"`, 스킵 링크 `.skip-link`.
- **포인트 컬러 사용처:** 링크, 주요 버튼(CTA), 강조 키워드(`<em class="hl">`), 현재 네비 표시. 그 외 사용 금지.
- CSS 변수 외에 HEX/RGB 값을 직접 쓰지 않는다 (`:root` 예외).
- 주석은 한국어로, 섹션 단위로 `/* ── Hero ── */` 형태.

---

## 9. 콘텐츠 (확정 정보)

- **이름:** 고태윤 / Taeyoon Go
- **직무:** 웹 퍼블리셔, 경력 6년
- **경력 흐름:** 웹 에이전시(돔팸, 2020~2022) → 페이플 결제 대행사(2022.05~2025.02, 테크니컬팀) → 푸드나무(랭킹닭컴·피키다이어트, 2025~현재)
- **GitHub:** https://github.com/TaeyoonGo
- **Instagram:** taeyoon__go
- **배포 URL:** https://taeyoongo.github.io/portfolio-2026/

### Key Project (5개, 완료)
1. 페이플 개발가이드 — React / Next.js / Tailwind CSS / SEO (2024)
2. 페이플 홈페이지 리뉴얼 — Vue.js / GSAP / SCSS (2023)
3. 천재교육 T셀파 — HTML / CSS / jQuery (2020~2021, 기여도 40%)
4. 마크로젠 — HTML / CSS / jQuery (2021~2022, 기여도 40%)
5. 에프앤플필먼트 — HTML / CSS / jQuery / fullpage.js / Kakao Map (2026~진행중)

### Labs (4개, 완료)
1. 포트폴리오 2026 — HTML / CSS / GSAP / JS / Claude Code / EmailJS / Kakao Map
2. 포트폴리오 2025 — HTML / SCSS / JS / GSAP / Lottie
3. 포트폴리오 2022 — HTML / CSS / jQuery
4. 포트폴리오 2020 — HTML / CSS / jQuery

---

## 10. 외부 서비스 연동

| 서비스 | 용도 | 초기화 위치 |
|---|---|---|
| EmailJS (`@emailjs/browser@4`) | Contact 폼 메일 전송 | `main.js` `initContact()` |
| Kakao Map API | Contact 섹션 위치 지도 | `main.js` `initKakaoMap()` |
| GSAP 3.13 (CDN) | 모든 애니메이션 | `main.js` 최상단 |
| ScrollTrigger, SplitText, DrawSVGPlugin | GSAP 플러그인 | `main.js` 최상단 `gsap.registerPlugin()` |

**API 키는 HTML에 하드코딩되어 있음** (Kakao Map appkey, EmailJS publicKey). 공개 저장소이므로 도메인 제한 설정으로 보안 유지.

---

## 11. 애니메이션 원칙 — GSAP으로 통일

**모든 모션은 `main.js`의 GSAP 코드에서만 관리.** CSS에 모션 관련 속성 추가 금지.

### 11-1. 하지 말 것
- CSS `transition`, `@keyframes`, `animation`으로 모션 만들기
- `opacity: 0` 같은 초기 숨김 상태를 CSS에 쓰기
- `scroll` 이벤트, `IntersectionObserver`로 스크롤 모션 짜기 → ScrollTrigger 사용
- 다른 애니메이션 라이브러리 추가 (AOS, Animate.css 등)

### 11-2. 불러오기 (index.html 고정)
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13/dist/SplitText.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13/dist/DrawSVGPlugin.min.js"></script>
<script src="assets/js/main.js"></script>
```

### 11-3. 공통 설정 (`main.js` 최상단)
```js
gsap.defaults({ duration: 0.8, ease: "expo.out" });

const MOTION = {
  fast:    0.3,
  base:    0.8,
  slow:    1.2,
  stagger: 0.08,
};
```

### 11-4. 초기화 구조 (`main.js` 하단)

```js
const mm = gsap.matchMedia();

mm.add(
  { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 861px)" },
  (ctx) => {
    const { motion, desktop } = ctx.conditions;
    if (!motion) return;  // 모션 줄이기 설정 시 애니메이션 없이 최종 상태 표시

    if (desktop) initSkillsScroll();  // Skills 핀 먼저 삽입
    initHeaderTheme();
    initNavHover();
    initNavActive();
    initIntro();          // 인트로: 배경 TY → 헤더 → 워드마크 → 텍스트 → 네비 → 로고
    initHeroBg();
    initReveal();
    initCounter();
    initContactWordmark();
    initMobileMenu();
  }
);

/* prefers-reduced-motion 무관, 항상 실행 */
initArchiveYearNav();
initModal();
initKakaoMap();
initAlert();
initContact();

window.addEventListener("load", () => ScrollTrigger.refresh());
```

### 11-5. 마크업 규칙 (`data-anim` 속성)

| 속성 | 동작 |
|---|---|
| `data-anim="reveal"` | 스크롤 진입 시 아래에서 올라오며 등장 |
| `data-anim="split"` | SplitText 줄 단위 등장 (섹션 제목) |
| `data-anim="stagger"` | 자식 요소 순서대로 등장 (카드 목록) |
| `data-anim="hover"` | GSAP hover 대상 (버튼, 링크) |
| `data-anim="parallax"` + `data-speed="0.2"` | 스크롤 시차 |
| `data-anim="hscroll"` | Skills 가로 이동 트랙 |

### 11-6. DrawSVG 헬퍼

```js
function drawScript(svg, { stroke = 0.45 } = {}) {
  const lines = svg.querySelectorAll(".draw-line");
  const tl = gsap.timeline();
  lines.forEach((line, i) => {
    tl.from(line, { drawSVG: 0, duration: stroke, ease: "power2.inOut" }, i ? "-=0.08" : 0);
  });
  return tl;
}
```

`.draw-line` 요소는 **문서 순서 = 쓰는 순서**. 순서와 수치 수정 금지.

---

## 12. 프로젝트 모달 시스템

모달 내용은 `assets/modals/{id}.html`에 HTML 조각으로 저장. 첫 열기 시 `fetch`로 로드 후 캐시 (`loaded Set`).

```js
// initModal() 내부 흐름
// 1. [data-modal] 버튼 클릭 → openModal(id)
// 2. 처음이면 fetch(`assets/modals/${id}.html`) → dialog.innerHTML 주입
// 3. dialog.showModal() → 배경 스크롤 차단
// 4. backdrop 클릭 / ESC / .modal__dot--red 클릭 → dialog.close() → 스크롤 복원
```

모달 추가 시: `index.html`에 `<dialog class="modal" id="modal-{id}">` 추가 + `assets/modals/modal-{id}.html` 파일 생성.

---

## 13. 모바일 메뉴 (dialog)

```html
<dialog class="menu" id="mobile-menu" data-theme="dark" closedby="any">
```

- `closedby="any"`: 바깥 클릭으로 닫힘 (Invoker Commands API, 점진적 향상)
- 열기 버튼: `commandfor="mobile-menu" command="show-modal"`
- 닫기 버튼: `commandfor="mobile-menu" command="close"`
- **링크 클릭 → `dialog.close()` → 150ms 후 `scrollIntoView({ behavior: "smooth" }`** (`initMobileMenu()`)

---

## 14. Contact 폼 (EmailJS)

```js
await emailjs.send("service_fsvtcp8", "template_hp6y3wm", {
  from_name, from_email, subject, message
});
```

전송 성공/실패 모두 커스텀 알림 팝업(`showAlert()`)으로 표시.

---

## 15. 남은 작업 (Phase 5 · QA)

| 항목 | 비고 |
|---|---|
| Lighthouse 성능·접근성·SEO 90점 이상 | 모바일 기준 |
| W3C 유효성 검사 오류 0 | HTML |
| 콘솔 에러 0, ScrollTrigger `markers` 미포함 확인 | |
| 미완성 모달 HTML 조각 작성 | `assets/modals/` 하위 미작성 파일 |
| `prefers-reduced-motion: reduce` 최종 상태 확인 | |
| JS 비활성화 시 콘텐츠 노출 확인 | |
| iOS Safari, Android Chrome 실기기 확인 | |
| OG 이미지 (`assets/img/og-image.png`) 추가 | 1200×630 |

---

## 16. 배포

- **URL:** `https://taeyoongo.github.io/portfolio-2026/`
- **방법:** `master` 브랜치 푸시 → GitHub Pages 자동 배포
- **커밋 메시지:** 한국어, 섹션·작업 단위 (예: `feat: Archive 모달 HTML 추가`, `fix: 모바일 메뉴 스크롤 이동`)
