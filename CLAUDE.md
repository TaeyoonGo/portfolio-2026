# CLAUDE.md — 고태윤 포트폴리오

이 파일은 이 저장소에서 작업하는 Claude Code가 먼저 읽어야 하는 프로젝트 가이드입니다.

## 1. 프로젝트 개요

- **무엇:** 고태윤(Taeyoon Ko)의 개인 포트폴리오 사이트. 원페이지 정적 사이트.
- **누구:** 웹 퍼블리셔, 총 경력 6년 (웹 에이전시 → 결제 대행사 페이플 → 푸드나무 랭킹닭컴·피키다이어트).
- **스택:** HTML + CSS + Vanilla JS + **GSAP** (애니메이션 전담, §12). 그 외 프레임워크·빌드 도구·CSS 라이브러리 사용하지 않음.
- **배포:** GitHub Pages (정적 파일 그대로 서비스).

## 2. 현재 단계 (Phase 1) — 반드시 지킬 것

1. **HTML과 CSS 구조만 먼저 잡는다.** JS·GSAP 코드는 작성하지 않는다 (Phase 2에서 진행). 단, 나중에 GSAP을 붙이기 쉽게 §12의 마크업 규칙(`data-anim` 등)은 지금부터 지킨다.
2. **이미지는 전부 공란(placeholder)으로 둔다.** 실제 이미지 파일·외부 이미지 URL을 넣지 않는다. 규칙은 §7 참고.
3. 텍스트 콘텐츠는 §9의 기본 정보만 쓰고, 모르는 내용은 `[내용 입력]` 같은 명확한 자리표시자로 둔다. 경력·수치를 지어내지 않는다.

## 3. 폴더 구조

```
/
├── index.html               # 메인 원페이지
├── CLAUDE.md
└── assets/
    ├── css/
    │   └── style.css
    ├── font/                # Pretendard, Anton, DM Mono woff2 (self-host)
    ├── img/                 # Phase 3에서 추가 (WebP, 프로젝트별 폴더)
    ├── svg/                 # 로고 SVG (아래 §6)
    └── js/                  # Phase 2
        └── main.js
```

## 4. 컬러 시스템

### 4-1. 팔레트 (70 / 20 / 10)

| 비율 | 역할 | 값 |
|---|---|---|
| 70% | 배경 — 퓨어 화이트 | `#FFFFFF` |
| 70% | 배경 — 섹션 구분용 연회색 | `#F8FAFC` |
| 20% | 메인 텍스트 / 서브 — 차콜 슬레이트 | `#0F172A` |
| 10% | 포인트 — 코발트 블루 (링크, 주요 버튼, 강조 키워드) | `#2563EB` |

- 완전한 블랙 `#000000`은 쓰지 않는다. "검정"이 필요한 곳(다크 섹션, 버튼, 큰 글자)은 전부 `#0F172A`.
- 포인트 블루는 전체의 10% 이내로 절제해서 쓴다. 넓은 면적 배경으로 깔지 않는다.

### 4-2. CSS 변수 (3단계 구조)

**1단계 — `:root`에 팔레트를 이름 붙여 정의.** HEX 값은 `:root` 안에만 존재하고, 나머지 CSS는 변수만 참조한다.

```css
:root {
  /* 배경 70% */
  --white: #FFFFFF;
  --paper: #F8FAFC;

  /* 텍스트 20% */
  --ink: #0F172A;
  --ink-soft: #334155;     /* 본문 보조 텍스트 */
  --ink-mute: #64748B;     /* 메타, 캡션 */
  --rule: rgba(15, 23, 42, .12);   /* 구분선, 테두리 */

  /* 포인트 10% */
  --accent: #2563EB;
  --accent-hover: #1D4ED8;
  --accent-soft: #DBEAFE;  /* 강조 키워드 형광펜, 태그 배경 */
  --accent-on-dark: #60A5FA; /* 다크 섹션 위의 작은 텍스트 링크 (대비 확보) */

  /* 다크 섹션 */
  --dark: #0F172A;
  --dark-soft: #CBD5E1;    /* 다크 섹션 본문 */
  --dark-mute: #94A3B8;
  --dark-rule: rgba(255, 255, 255, .14);
}
```

**2단계 — 섹션마다 `data-theme`로 배경·글자색 지정.**

```css
[data-theme="white"] { background: var(--white); color: var(--ink); }
[data-theme="paper"] { background: var(--paper); color: var(--ink); }
[data-theme="dark"]  { background: var(--dark);  color: var(--white); }

[data-theme="dark"] a          { color: var(--accent-on-dark); }
[data-theme="dark"] ::selection { background: var(--accent); color: var(--white); }
::selection                     { background: var(--accent-soft); color: var(--ink); }
```

**3단계 — 컴포넌트(특히 SVG)는 색을 직접 쓰지 않고 컴포넌트 변수로 받는다.** 위치에 따라 변수만 덮어써서 색을 바꾼다. (§6 참고)

### 4-3. 섹션별 테마

배경이 흰색 ↔ 연회색으로 번갈아 나오고, 다크 섹션은 리듬을 끊는 용도로만 쓴다.

| 섹션 | id | data-theme |
|---|---|---|
| Header | — | 현재 보이는 섹션의 테마를 따라감 (Phase 2 JS). Phase 1에서는 `white` 고정 |
| Hero | `#top` | `white` |
| About | `#about` | `paper` |
| Skills | `#skills` | `dark` |
| Project | `#project` | `white` |
| Labs | `#labs` | `paper` |
| Archive | `#archive` | `white` |
| Contact (footer) | `#contact` | `dark` |

## 5. 타이포그래피

| 용도 | 변수 | 폰트 | 굵기 |
|---|---|---|---|
| 본문 (기본) | `--f-body` | Pretendard | 400 / 600 / 700 |
| 제목, 내비, 큰 숫자 | `--f-display` | Anton (latin) | 400 |
| 메타 정보, 라벨, 날짜 | `--f-mono` | DM Mono | 400 |

```css
@font-face { font-family: "PretendardNew"; src: url("../font/Pretendard-Regular.woff2") format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "PretendardNew"; src: url("../font/Pretendard-SemiBold.woff2") format("woff2"); font-weight: 600; font-display: swap; }
@font-face { font-family: "PretendardNew"; src: url("../font/Pretendard-Bold.woff2") format("woff2"); font-weight: 700; font-display: swap; }
@font-face { font-family: "AntonNew"; src: url("../font/Anton-latin.woff2") format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "DMMonoNew"; src: url("../font/DMMono-Regular.woff2") format("woff2"); font-weight: 400; font-display: swap; }

:root {
  --f-display: "AntonNew", "PretendardNew", sans-serif;
  --f-body: "PretendardNew", -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
  --f-mono: "DMMonoNew", "PretendardNew", ui-monospace, monospace;
}
```

- 폰트는 CDN 없이 `assets/font/`에 self-host. 폰트 이름 뒤에 `New`를 붙여 사용자 PC에 설치된 동명 폰트와 충돌하지 않게 한다.
- Anton은 첫 화면 제목에 쓰이므로 `<link rel="preload" href="assets/font/Anton-latin.woff2" as="font" type="font/woff2" crossorigin>`로 미리 불러온다.
- Anton은 영문 전용 → 한글은 Pretendard로 자동 대체된다. 한글 제목에 Anton 변수를 써도 깨지지 않음.
- 폰트 파일이 아직 없으면 `@font-face`는 그대로 두고 대체 폰트로 표시되게 둔다 (Phase 1에서 문제 아님).
- 크기는 `clamp()`로 유동 스케일:

```css
:root {
  --t-l: clamp(3rem, 1.8rem + 3.6vw, 6rem);          /* 섹션 제목 */
  --t-figure: clamp(4rem, 2rem + 7vw, 8.5rem);       /* 큰 숫자 */
  --t-statement: clamp(1.5rem, 1.1rem + 1.6vw, 2.5rem);
  --t-heading: clamp(1.3125rem, 1.15rem + .6vw, 1.75rem);
  --t-body: 1.0625rem;
  --t-small: .9375rem;
}
```

## 6. 로고 SVG

`assets/svg/`에 들어 있는 파일:

| 파일 | 용도 |
|---|---|
| `Taeyoon-wordmark.inline.svg` | **HTML에 인라인으로 넣을 원본.** 색 없이 class만 있음 (CSS 변수로 색 지정) |
| `TY-mark.inline.svg` | 헤더 로고 / 히어로 배경용 모노그램 인라인 원본. class만 있음 |
| `Taeyoon-wordmark.draw.svg` | **그려지는 효과용** 워드마크. `.inline.svg`에 필기체 T 마스크(중심선)가 추가된 버전 (§12-8) |
| `TY-mark.draw.svg` | **그려지는 효과용** 모노그램. T·Y 마스크 포함 (§12-8) |
| `Taeyoon-wordmark.svg` | 색 고정 버전 — 밝은 배경 (차콜 글자 + 블루 T, 흰 테두리) |
| `Taeyoon-wordmark-dark.svg` | 색 고정 버전 — 다크 배경 (흰 글자 + 블루 T, 차콜 테두리) |
| `TY-mark.svg` | 색 고정 모노그램 (블루 T + 차콜 Y) |
| `TY-mark-knockout.svg` | Y에 흰 테두리를 넣어 겹침부를 갈라 보이게 한 버전 |
| `TY-mark-mono.svg` | 연한 단색(`#E2E8F0`) — 히어로 배경 장식 등 |

- 그려지는 효과가 필요한 곳(히어로 워드마크, 헤더 로고 등)은 `*.draw.svg`, 정적인 곳은 `*.inline.svg`를 쓴다. 둘 다 class·스타일 규칙은 같다.
- 사이트 안에서는 `*.inline.svg` / `*.draw.svg`의 `<svg>` 코드를 HTML에 직접 붙여 넣어 쓴다 (`<img>`로 넣으면 CSS 변수로 색을 못 바꿈). 색 고정 버전은 OG 이미지, 파비콘, 이력서 등 외부용.
- 영문 고딕 부분은 Anton을 path로 변환한 것. 필기체 T·Y는 직접 그린 path. **수정하지 말고 그대로 사용.**

인라인 SVG 스타일:

```css
/* 워드마크 */
.wordmark {
  display: block; width: 100%; height: auto; overflow: visible;
  --wm-sans: var(--ink);
  --wm-script: var(--accent);
  --wm-knock: var(--white);       /* = 놓이는 배경색 */
}
.wordmark__sans   { fill: var(--wm-sans); }
.wordmark__script {
  fill: var(--wm-script);
  stroke: var(--wm-knock);
  stroke-width: 26px;
  stroke-linejoin: round;
  paint-order: stroke;            /* 테두리를 글자 뒤에 깔아 겹침부를 배경색으로 잘라냄 */
}
[data-theme="dark"]  .wordmark { --wm-sans: var(--white); --wm-knock: var(--dark); }
[data-theme="paper"] .wordmark { --wm-knock: var(--paper); }

/* 모노그램 */
.ty-mark { height: 40px; width: auto; overflow: visible; }
.ty-mark__t { fill: var(--mark-t, var(--accent)); }
.ty-mark__y {
  fill: var(--mark-y, var(--ink));
  stroke: var(--mark-knock, transparent);
  stroke-width: 18px;
  stroke-linejoin: round;
  paint-order: stroke;
}
.header { --mark-knock: var(--white); }
.header[data-theme="paper"] { --mark-knock: var(--paper); }
.header[data-theme="dark"]  { --mark-knock: var(--dark); --mark-y: var(--white); }

/* 히어로 배경 장식용 큰 모노그램 */
.hero__giant { --mark-t: var(--paper); --mark-y: var(--paper); }
```

**규칙: knock(테두리) 색은 항상 SVG가 놓인 섹션의 배경색과 같아야 한다.** 새 테마를 추가하면 knock 변수도 같이 덮어쓴다.

## 7. 이미지 placeholder 규칙 (Phase 1)

- `<img>` 태그와 이미지 파일을 쓰지 않는다. 대신 비율이 고정된 빈 박스를 둔다.
- 나중에 이미지로 바꾸기 쉽게 같은 class 안에서 교체만 하면 되도록 만든다.

```html
<div class="ph ph--16x10" role="img" aria-label="[프로젝트명] 썸네일 (이미지 준비 중)"></div>
```

```css
.ph {
  width: 100%;
  background: var(--paper);
  border: 1px dashed var(--rule);
  border-radius: 12px;
}
[data-theme="paper"] .ph { background: var(--white); }
[data-theme="dark"]  .ph { background: rgba(255,255,255,.04); border-color: var(--dark-rule); }
.ph--16x10 { aspect-ratio: 16 / 10; }
.ph--4x5   { aspect-ratio: 4 / 5; }   /* 프로필 사진 */
.ph--1x1   { aspect-ratio: 1; }
```

## 8. 마크업·CSS 컨벤션

- **시맨틱 태그:** `header`, `nav`, `main`, `section`, `article`, `footer`. 섹션마다 `aria-labelledby`로 제목 연결.
- **클래스 네이밍:** BEM (`.block__element--modifier`). 상태는 `.is-*` (`.is-active`, `.is-open`).
- **레이아웃:** `.wrap { max-width: var(--wrap); margin-inline: auto; padding-inline: var(--gutter); }`, 그리드는 CSS Grid, 정렬은 Flex.
  ```css
  :root {
    --wrap: 1280px;
    --gutter: clamp(20px, 4vw, 56px);
    --gap: clamp(16px, 2.4vw, 36px);
    --section: clamp(88px, 11vw, 168px);   /* 섹션 상하 여백 */
    --header-h: 68px;
    --radius: 12px;
    /* 이징·시간은 CSS 변수로 두지 않음 → GSAP에서 관리 (§12) */
  }
  ```
- **반응형:** 모바일 기준 860px 브레이크포인트 하나 (`@media (max-width: 860px)`). 필요할 때만 추가.
- **접근성:** `:focus-visible` 아웃라인 (`var(--accent)`, 다크 섹션은 `var(--accent-on-dark)`), 장식용 SVG에 `aria-hidden="true" focusable="false"`, 스킵 링크, `prefers-reduced-motion` 대응 (GSAP `gsap.matchMedia()`로 처리, §12).
- **포인트 컬러 사용처:** 링크, 주요 버튼(CTA), 강조 키워드(`<em class="hl">`), 섹션 제목의 마침표나 첫 글자 같은 작은 악센트, 현재 내비 표시. 이 외에는 쓰지 않는다.
- **버튼:** 기본 = `--ink` 배경 + 흰 글자, hover 시 `--accent`. 보조 버튼 = 테두리만. hover 색 전환도 CSS `transition`이 아니라 GSAP으로 처리 (§12). Phase 1에서는 `:hover`에 색만 즉시 바뀌게 둔다.
- CSS 변수 외에 HEX/RGB 값을 직접 쓰지 않는다 (`:root` 예외).
- 주석은 한국어로, 섹션 단위로 `/* ── Hero ── */` 형태.

## 9. 콘텐츠 (기본 정보)

- 이름: 고태윤 / Taeyoon Ko
- 직무: 웹 퍼블리셔, 경력 6년
- 경력 흐름: 웹 에이전시 → 페이플(결제 대행사, 테크니컬팀) → 푸드나무(랭킹닭컴 메인, 피키다이어트)
- 푸드나무 주요 업무 (자리표시용 키워드): PC/Mobile UI 개발·QA 단독 담당, 프로모션 풀페이지, EDM 이메일 코딩, Braze 인앱메시지 UI·이벤트 연동, 광고 트래킹·분석 태그 관리, SQL 데이터 추출, 회원등급제·오렌지멤버스 종료 등 대형 UI 작업, 기업 홈페이지(WordPress/Elementor) 유지보수
- 페이플 (2022.05 ~ 2025.02, 테크니컬팀): 홈페이지 리뉴얼(Vue.js, GSAP), 개발자 센터 신규 오픈(React, Next.js), SEO 최적화, 해외 링크 결제 시스템 구축
- 지원 직무: 웹 퍼블리셔
- 그 외 구체적인 기간·수치·프로젝트 설명은 `[내용 입력]`으로 둔다. 대표 프로젝트 후보와 콘텐츠 규칙은 §13-1.

## 10. 참고 사이트와 차별화

- 구조 참고: https://janie-0919.github.io/ (CSS 변수 3단계, `data-theme` 섹션, 헤더 테마 전환, SVG 색을 변수로 받는 패턴).
- **그대로 가져오지 않는 것:** 해당 사이트의 문구·이미지·폰트 파일, 섹션 제목 첫 글자를 필기체 SVG로 쓰는 장치, 블러시/바이올렛 팔레트, 레이아웃을 1:1로 복제하는 것. 패턴만 참고하고 시각 요소는 이 문서의 팔레트·로고로 새로 구성한다.

## 11. Phase 2 (나중에 할 일 — 지금은 하지 않음)

- 헤더 테마 전환: ScrollTrigger로 각 `section[data-theme], footer[data-theme]`의 진입을 감지해 헤더 `data-theme`를 바꾼다 (scroll 이벤트 직접 사용 금지).
- 현재 섹션 내비 표시 (`aria-current`) — 같은 ScrollTrigger에서 처리.
- 모바일 메뉴 (`<dialog>`) 열기/닫기 모션 — GSAP 타임라인.
- 진입 애니메이션 (히어로 워드마크 상승, 필기체 T 나타나기, 섹션 제목·본문 등장) — GSAP + ScrollTrigger + SplitText.
- 실제 이미지 교체.

## 12. 애니메이션 원칙 — GSAP으로 통일

**애니메이션은 가능한 한 전부 GSAP으로 구현하고, 수정도 GSAP 코드에서만 한다.** 모션이 CSS와 JS에 흩어지지 않게, 움직임에 관한 값(시간, 이징, 지연, 시작/끝 상태)은 한 곳(`assets/js/main.js`의 GSAP 코드)에서 관리한다.

### 12-1. 하지 말 것

- CSS `transition`, `@keyframes`, `animation` 속성으로 모션을 만들지 않는다. (예외: `:focus-visible` 아웃라인처럼 접근성 표시는 CSS 그대로.)
- 등장 전 상태(`opacity: 0`, `transform`)를 CSS에 미리 써 두지 않는다. JS가 실패하면 콘텐츠가 안 보이게 되기 때문. 초기 상태는 `gsap.set()` 또는 `gsap.from()`으로 JS에서 만든다.
- `scroll` 이벤트, `IntersectionObserver`, `requestAnimationFrame`으로 스크롤 연동 모션을 직접 짜지 않는다 → ScrollTrigger 사용.
- 다른 애니메이션 라이브러리(AOS, Animate.css, Lenis 등)를 섞지 않는다. 부드러운 스크롤이 필요하면 ScrollSmoother.

### 12-2. 불러오기

GSAP은 모든 플러그인(SplitText, ScrollSmoother, DrawSVG, MorphSVG 등)이 무료이고 CDN으로 쓸 수 있다. `</body>` 바로 앞, `main.js`보다 먼저 로드하고 버전을 고정한다. (작성 시점 최신 3.15 — 작업 시 최신 버전 확인 후 통일)

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/SplitText.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/DrawSVGPlugin.min.js"></script>
<script src="assets/js/main.js"></script>
```

```js
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
```

필요한 플러그인만 추가로 불러온다 (Flip, ScrollToPlugin 등).

### 12-3. 공통 설정은 한 곳에서

이징·시간은 CSS 변수가 아니라 GSAP 기본값으로 관리한다. CSS의 `--ease` 변수는 만들지 않는다.

```js
gsap.defaults({ duration: 0.8, ease: "expo.out" });   // 사이트 기본 모션

const MOTION = {
  fast: 0.3,      // hover, 작은 UI 반응
  base: 0.8,      // 일반 등장
  slow: 1.2,      // 히어로, 큰 요소
  stagger: 0.08,
};
```

### 12-4. 코드 구조

- 모든 애니메이션은 `gsap.matchMedia()` 안에서 만든다 → 반응형 분기와 `prefers-reduced-motion`을 한 번에 처리하고, 조건이 바뀌면 자동 정리(revert)된다.
- 섹션별로 함수를 나누고, 여러 단계 모션은 `gsap.timeline()`으로 묶는다.

```js
const mm = gsap.matchMedia();

mm.add({
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 861px)",
}, (ctx) => {
  const { motion, desktop } = ctx.conditions;
  if (!motion) return;          // 모션 줄이기 설정이면 애니메이션 없이 최종 상태 그대로

  initHeaderTheme();
  initHero();
  initReveal();
  initHover();
  if (desktop) initProjectsPin();
});
```

### 12-5. 마크업 규칙 (Phase 1부터 적용)

애니메이션 대상은 class가 아니라 `data-anim` 속성으로 표시한다. 스타일용 class와 모션용 선택자를 분리해서, CSS를 고쳐도 모션이 깨지지 않게 한다.

| 속성 | 용도 |
|---|---|
| `data-anim="reveal"` | 스크롤 진입 시 아래에서 올라오며 나타남 |
| `data-anim="split"` | SplitText로 줄/단어 단위 등장 (섹션 제목, 문장) |
| `data-anim="stagger"` | 자식 요소들이 순서대로 등장 (카드 목록, 태그) |
| `data-anim="hover"` | GSAP hover 모션 대상 (버튼, 링크, 카드) |
| `data-anim="parallax"` + `data-speed="0.2"` | 스크롤 시차 (인트로 배경 TY 등) |
| `data-anim="hscroll"` | 세로 스크롤에 연동해 가로로 이동하는 텍스트 (Skills 섹션) |

```html
<h2 class="title" data-anim="split">Projects</h2>
<ul class="works" data-anim="stagger">…</ul>
<a class="btn btn--primary" data-anim="hover" href="#contact">Contact</a>
```

### 12-6. 사이트 주요 모션 (Phase 2 구현 목록)

| 대상 | 구현 |
|---|---|
| 헤더 테마 전환 | 섹션마다 `` ScrollTrigger.create({ trigger, start: () => `top ${header.offsetHeight}px`, end: () => `bottom ${header.offsetHeight}px`, onToggle }) `` → 헤더 `data-theme` 변경. 로고 색은 CSS 변수가 따라 바뀜 |
| 히어로 워드마크 | 타임라인: `.wordmark__sans` 아래에서 상승 → 필기체 T가 DrawSVG로 그려짐 (§12-8) |
| 헤더 TY 로고 | 페이지 로드 시 T → Y 순서로 DrawSVG 그려짐 (§12-8) |
| 히어로 배경 TY | `data-anim="parallax"` — ScrollTrigger `scrub`으로 천천히 이동 |
| 섹션 제목·문장 | SplitText (`type: "lines,words"`, `mask: "lines"`) + ScrollTrigger |
| Skills 가로 스크롤 | 섹션을 `pin`하고, 내부 `.skills__track`을 세로 스크롤에 연동해 가로(`xPercent`)로 이동. `ScrollTrigger({ trigger: ".skills", pin: true, scrub: true })`. 마크업: `.skills__track` 안에 스킬 항목들을 `inline-flex`로 가로 배치, `overflow: hidden`은 `.skills` 래퍼에. Phase 1에서는 `overflow-x: auto`로 가로 스크롤 가능하게 두고, Phase 2에서 GSAP `pin` + `scrub`으로 교체 |
| 카드·목록 | `stagger: MOTION.stagger` |
| 버튼·링크 hover | `mouseenter`/`mouseleave`에서 `gsap.to()` (배경 `--ink` → `--accent` 등). 색 값은 CSS 변수에서 읽어 쓴다: `getComputedStyle(document.documentElement).getPropertyValue("--accent")` |
| 모바일 메뉴 | 열기/닫기 타임라인 하나를 만들어 `play()` / `reverse()` |

### 12-7. 수정할 때

- 모션을 바꿀 땐 `main.js`의 GSAP 코드만 고친다. CSS에 모션 관련 속성을 추가하지 않는다.
- 색·크기 같은 디자인 값은 CSS 변수에 두고 GSAP이 읽어 쓴다 → 디자인 값은 CSS, 움직임은 GSAP으로 역할을 나눈다.
- ScrollTrigger 위치를 조정할 땐 개발 중에만 `markers: true`를 켜고, 커밋 전에 지운다.

### 12-8. 필기체 그려지는 효과 (DrawSVG + 마스크)

필기체 T·Y는 선(stroke)이 아니라 채워진(fill) 도형이라 DrawSVG를 바로 걸 수 없다. 그래서 `*.draw.svg`에는 **글자 중심선을 따라가는 굵은 흰 선을 `<mask>` 안에 넣어 두었다.** DrawSVG로 이 마스크 선을 0% → 100% 그리면, 선이 지나간 자리만 글자가 드러나서 펜으로 쓰는 것처럼 보인다.

구조:

```html
<svg class="ty-mark" viewBox="…">
  <defs>
    <mask id="ty-mask-t" maskUnits="userSpaceOnUse" …>
      <path class="draw-line" d="…" stroke="#fff" stroke-width="50" fill="none" stroke-linecap="round"/>  <!-- T 고리 → 가로획 -->
      <path class="draw-line" d="…" stroke="#fff" stroke-width="78" …/>                                    <!-- T 세로획 -->
    </mask>
    <mask id="ty-mask-y" …>
      <path class="draw-line" …/>  <!-- Y 왼쪽 팔 -->
      <path class="draw-line" …/>  <!-- Y 오른쪽 기둥 -->
      <path class="draw-line" …/>  <!-- Y 아래 고리 -->
    </mask>
  </defs>
  <path class="ty-mark__t" d="…" mask="url(#ty-mask-t)"/>
  <path class="ty-mark__y" d="…" mask="url(#ty-mask-y)"/>
</svg>
```

- `.draw-line`은 **문서 순서 = 쓰는 순서**로 들어 있다. 순서를 바꾸지 않는다.
- 마스크 선의 `d`, `stroke-width`는 글자 모양에 맞춰 계산된 값이다. 수정하지 않는다. 굵기에는 knock 테두리(워드마크 26px, 모노그램 Y 18px)까지 덮는 여유가 포함되어 있다.
- 마스크 선은 흰색(`#fff`) 고정. 마스크에서 흰색 = 보임이므로 테마 색과 무관하다. 글자 색은 기존처럼 CSS 변수로 바뀐다.
- JS가 없거나 GSAP이 실패하면 마스크 선이 전부 그려진 상태 = 글자가 온전히 보인다. CSS로 숨기지 않는다 (§12-1).
- **`id` 중복 주의:** 같은 SVG를 한 페이지에 두 번 이상 넣으면(헤더 로고 + 히어로 배경, 히어로 + Contact 워드마크) `mask id`와 `url(#…)`에 접미사를 붙여 고유하게 만든다. 예: `ty-mask-t-header`, `ty-mask-t-hero`.
- 히어로 배경의 큰 TY처럼 장식용으로만 쓰고 그려지는 효과가 필요 없으면 `TY-mark.inline.svg`를 쓴다.

GSAP 코드:

```js
// 로고 하나를 받아 "쓰는" 타임라인을 돌려준다
function drawScript(svg, { stroke = 0.45 } = {}) {
  const lines = svg.querySelectorAll(".draw-line");
  const tl = gsap.timeline();
  lines.forEach((line, i) => {
    tl.from(line, { drawSVG: 0, duration: stroke, ease: "power2.inOut" }, i ? "-=0.08" : 0);
  });
  return tl;
}

// 히어로: 고딕 글자 상승 → T 쓰기
function initHero() {
  const wm = document.querySelector(".hero .wordmark");
  gsap.timeline({ delay: 0.2 })
    .from(wm.querySelector(".wordmark__sans"), { yPercent: 30, autoAlpha: 0, duration: MOTION.slow })
    .add(drawScript(wm, { stroke: 0.55 }), "-=0.6");
}

// 헤더 로고: 로드 시 T → Y 순서로 쓰기
function initHeaderLogo() {
  drawScript(document.querySelector(".header .ty-mark"), { stroke: 0.35 });
}

// Contact 워드마크: 스크롤로 보일 때 쓰기
function initContactWordmark() {
  const wm = document.querySelector(".contact .wordmark");
  const tl = drawScript(wm).pause();
  ScrollTrigger.create({ trigger: wm, start: "top 80%", once: true, onEnter: () => tl.play() });
}
```

- 모두 §12-4의 `gsap.matchMedia()` 안에서 호출한다 → 모션 줄이기 설정이면 그리지 않고 완성된 글자를 그대로 보여준다.
- 속도·이징·순서 조정은 `drawScript()`의 옵션과 타임라인에서만 한다.
- 크롬·사파리·파이어폭스에서 마스크 + DrawSVG 동작을 한 번씩 확인한다 (특히 iOS Safari).

## 13. 전체 진행 로드맵

### 13-0. 방향

- 이 사이트 자체가 **웹 퍼블리셔 실력의 증명**이다. "화려함"보다 "마크업·접근성·반응형·성능·인터랙션 품질을 믿을 수 있다"를 보여주는 것이 목표.
- 판단이 애매하면: 시맨틱하고, JS 없이도 내용이 보이고, 가볍고, 키보드로 쓸 수 있는 쪽을 택한다.

### 13-1. 콘텐츠 (코딩보다 먼저 확정)

- 프로젝트 상세 내용은 경력기술서 형식을 그대로 쓴다: **개요 / 담당 역할 / 주요 작업 / 핵심 성과 / 기술 스택 / 기간**.
- 대표 프로젝트는 **4~6개**. 후보:

| 프로젝트 | 회사 | 어필 포인트 |
|---|---|---|
| 홈페이지 리뉴얼 (Vue.js, GSAP) | 페이플 | 이 사이트의 GSAP 인터랙션과 연결 |
| 개발자 센터 신규 오픈 (React, Next.js) | 페이플 | 신규 구축, 문서형 UI |
| 해외 링크 결제 시스템 구축 | 페이플 | 결제 도메인 경험 (차별점) |
| 회원등급제 UI | 푸드나무 · 랭킹닭컴 | 대형 UI, 여러 팀이 함께한 QA |
| Braze 인앱메시지 UI · 이벤트 연동 | 푸드나무 · 랭킹닭컴 | 마케팅 도구 연동 |
| 프로모션 풀페이지 · EDM 코딩 | 푸드나무 · 랭킹닭컴 | 단독 담당, 작업량·속도 |

- **보안:** 회사 화면·코드는 공개 가능한 범위만 쓴다. 내부 관리자 화면, 회원 정보, 매출 등 내부 수치는 넣지 않거나 블러 처리. 성과 수치는 공개 가능한 것만.
- 확정되지 않은 내용은 `[내용 입력]`으로 두고 지어내지 않는다 (§2).

### Key Project 카드 레이아웃 옵션

현재 구현은 **세로 카드** (이미지 위 + 텍스트 아래, 풀 너비)이지만, 프로젝트 실제 이미지가 확정되면 **가로 지그재그**로 전환할 수 있다.

| 방식 | 구조 | 적용 조건 |
|------|------|----------|
| 세로 (현재) | 이미지 위 + 텍스트 아래, 풀 너비 1열 | Phase 1 기본값, 이미지 없을 때 |
| 가로 지그재그 (대안) | 홀수 카드: 이미지 좌 + 텍스트 우<br>짝수 카드: 텍스트 좌 + 이미지 우 | 이미지 확정 후 선택 |

**가로 지그재그 구현 방법 (Phase 3 이후):**
```css
.project__item > article {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
}
/* 짝수 카드: 이미지를 오른쪽으로 */
.project__item:nth-child(even) > article {
  direction: rtl;   /* 또는 order: -1 on .project__thumb */
}
.project__item:nth-child(even) > article > * {
  direction: ltr;   /* 텍스트 방향 원복 */
}
```
- 모바일(860px)에서는 지그재그 무관하게 `grid-template-columns: 1fr` (세로 스택)
- 이미지 확정 전에는 세로 레이아웃을 유지한다

### Labs (Personal Labs) 카드 레이아웃 옵션

현재 구현은 **좌 사이드바 타이틀 + 우 2×2 카드 그리드** (카드 안에 이미지 placeholder 포함)이지만, 콘텐츠 확정에 따라 레이아웃이 변경될 수 있다.

| 방식 | 구조 | 적용 조건 |
|------|------|----------|
| 사이드바 + 이미지 카드 (현재) | 좌: "Personal Labs." 타이틀(sticky)<br>우: 2×2 그리드, 각 카드에 이미지 + 후기 | 이미지가 있는 프로젝트 |
| 텍스트 카드 그리드 (대안 A) | 이미지 없이 텍스트 중심 카드 2열. 제목, 날짜, 태그, 설명, 기술 스택, CTA 링크. 다크 배경(`data-theme="dark"`) 가능 | 이미지 없는 개발 프로젝트 (예: 부동산 트래커, Focus Flow Inspector) |
| 혼합 (대안 B) | 이미지 있는 카드와 텍스트 카드를 섞어 배치 | 프로젝트마다 이미지 유무가 다를 때 |

- 프로젝트 콘텐츠·이미지가 확정되면 레이아웃을 최종 결정
- 텍스트 카드 전환 시 `data-theme`을 `dark`로 변경하고, 카드 배경을 `rgba(255,255,255,.04)` 같은 반투명 처리로 구분
- 카드에 "사이트 보기" / "GitHub 보기" 같은 CTA 링크 추가 가능
- 모바일에서는 어떤 방식이든 1열 세로 스택

### 13-2. 사이트 구조

- **메인(`index.html`):** 원페이지. Hero → About → Skills → Project → Labs → Archive → Contact (§4-3).
- **프로젝트:** 별도 상세 페이지 없음. 메인 페이지의 Project 섹션 안에서 카드 형태로 완결.
- **데이터:** 프로젝트를 JSON + JS 렌더링으로 만들지 않는다. **HTML에 직접 작성**한다 (JS 없이도 내용이 보이고, 검색에 잡히도록).

### 13-3. 작업 단계 (Claude Code 진행 방식)

한 번에 전체를 만들지 않는다. **단계별·섹션별로 끊어서 진행하고, 단계마다 브라우저로 확인한 뒤 커밋**한다.

| 단계 | 내용 | 완료 기준 |
|---|---|---|
| 1. 뼈대 | `index.html` 기본 구조, `style.css` 공통부(변수, 리셋, 폰트, `.wrap`, `data-theme`, 헤더·푸터) | 빈 섹션들이 테마 색으로 구분되어 보임 |
| 2. 섹션 마크업·CSS | Hero → About → Skills → Project → Labs → Archive → Contact 순서로 **한 섹션씩** | 섹션별 데스크톱 레이아웃 완성, 이미지는 `.ph` 공란 |
| 3. 반응형 | 860px 기준 모바일 일괄 점검 | 360px ~ 1440px에서 깨짐 없음 |
| 4. GSAP | 헤더 테마 전환 → 인트로 DrawSVG → 스크롤 등장(SplitText, stagger) → hover → 모바일 메뉴 (§11, §12) | 모션 줄이기 설정 시 모션 없이 정상 표시 |
| 5. 콘텐츠·이미지 | `.ph`를 실제 캡처로 교체, 문구 확정 | `[내용 입력]` 0개 |
| 6. QA | §13-4 체크리스트 | 전 항목 통과 |
| 7. 배포 | GitHub Pages, 메타 태그 (§13-5) | 실제 URL에서 동작 |

- 결정이 바뀌면(섹션 추가, 색, 구조) **이 CLAUDE.md를 먼저 수정**한 뒤 코드에 반영한다.
- 커밋 메시지는 한국어로, 단계·섹션 단위 (예: `feat: Projects 섹션 마크업`, `style: 모바일 Hero 정렬`).

### 13-4. QA 체크리스트

- [ ] Lighthouse 성능·접근성·권장사항·SEO 각 90점 이상 (모바일 기준)
- [ ] 마우스 없이 키보드(Tab/Shift+Tab/Enter/Esc)만으로 전체 이용 가능, 포커스 표시 보임
- [ ] 스킵 링크 동작, 제목 계층(h1 1개 → h2 → h3) 올바름, 이미지 `alt` 작성
- [ ] 색 대비 WCAG AA (본문 4.5:1, 큰 글자 3:1). 다크 섹션 링크는 `--accent-on-dark`
- [ ] Chrome · Safari · Firefox · Edge 데스크톱, iOS Safari · Android Chrome 실기기
- [ ] 360 / 768 / 1024 / 1440px 레이아웃
- [ ] `prefers-reduced-motion: reduce`에서 모션 없이 최종 상태 표시
- [ ] JS 비활성화 시 모든 내용이 보임
- [ ] 이미지 WebP + `width`/`height` 지정 (레이아웃 밀림 방지), 첫 화면 아래 이미지는 `loading="lazy"`
- [ ] HTML 유효성 검사 (W3C Validator) 오류 0
- [ ] 콘솔 에러 0, ScrollTrigger `markers` 제거

### 13-5. 배포

- GitHub Pages (`main` 브랜치 루트).
- `<head>` 필수: `title`, `meta description`, `og:title` / `og:description` / `og:image`(TY 로고 기반 1200×630), `og:url`, 파비콘(`TY-mark.svg` 기반), `theme-color: #FFFFFF`, `lang="ko"`.

### 13-6. 퍼블리셔로서 넣으면 좋은 것 (선택)

- **"이 사이트는 이렇게 만들었습니다" 섹션 또는 페이지:** 시맨틱 마크업, CSS 변수 테마, GSAP + 마스크를 쓴 DrawSVG, 접근성 처리, Lighthouse 점수를 짧게 소개.
- **EDM 샘플:** 테이블 기반 이메일 코딩 예시 1개 (일반 웹 퍼블리싱과 다른 기술이라 차별점).
- **GitHub 저장소 공개:** 커밋 기록과 이 CLAUDE.md까지 작업 방식으로 보여준다. Contact에 저장소 링크.

