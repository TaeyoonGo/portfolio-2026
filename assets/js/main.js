/* ── GSAP 플러그인 등록 (3.13 전 플러그인 올 무료) ── */
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

/* ── EmailJS 초기화 ── */
emailjs.init({ publicKey: "U4dPLe9cyju41MkJl" });

/* ── 새로고침 시 무조건 최상단으로 이동 ── */
window.scrollTo(0, 0);

/* ── 공통 설정 ── */
gsap.defaults({ duration: 0.8, ease: "expo.out" });

const MOTION = {
  fast:    0.3,
  base:    0.8,
  slow:    1.2,
  stagger: 0.08,
};

/* ════════════════════════════════════════
   DrawSVG 헬퍼
   svg 안의 .draw-line을 문서 순서대로 그림
════════════════════════════════════════ */
function drawScript(svg, { stroke = 0.45 } = {}) {
  const lines = svg.querySelectorAll(".draw-line");
  const tl = gsap.timeline();
  lines.forEach((line, i) => {
    tl.from(line, {
      drawSVG:  0,
      duration: stroke,
      ease:     "power2.inOut",
    }, i ? "-=0.08" : 0);
  });
  return tl;
}

/* ════════════════════════════════════════
   헤더 테마 전환
   각 섹션 진입·이탈 시 헤더 data-theme 갱신
════════════════════════════════════════ */
function initHeaderTheme() {
  const header = document.querySelector(".header");
  /* section + footer만 대상, dialog 제외 */
  const sections = [
    ...document.querySelectorAll("section[data-theme], footer[data-theme]"),
  ];

  function update() {
    const threshold = header.offsetHeight + 1;
    let current = sections[0];

    /* 위→아래 순으로 순회, top이 기준선 이하인 마지막 섹션이 현재 섹션 */
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= threshold) current = s;
    }

    header.setAttribute("data-theme", current.dataset.theme);
  }

  /* 스크롤할 때마다 뷰포트 기준으로 재계산 — 이미지 로딩·Skills 핀과 무관 */
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: update });
  update(); /* 초기 상태 적용 */
}

/* ════════════════════════════════════════
   인트로 시퀀스 (페이지 로드 시 한 번)
   1. 배경 TY 그리기 (헤더·네비 숨겨진 상태)
   2. 헤더 내려오기 + 워드마크 그리기
   3. 히어로 텍스트 등장
   4. 네비 링크 등장
   5. 헤더 TY 로고 그리기
════════════════════════════════════════ */
let introPlayed = false; /* 새로고침 시 1회만 실행 — 리사이즈 시 재실행 방지 */

function initIntro() {
  if (introPlayed) return;
  introPlayed = true;
  const header     = document.querySelector(".header");
  const headerLogo = document.querySelector(".header .ty-mark");
  const navLinks   = document.querySelectorAll(".nav__link");
  const bgSvg      = document.querySelector(".hero__giant");
  const wm         = document.querySelector(".hero .wordmark");
  const heroTop    = document.querySelector(".hero__top");
  const heroBottom = document.querySelector(".hero__bottom");

  if (!bgSvg || !wm || !header) return;

  /* 인트로 중 스크롤 차단 */
  document.body.style.overflow = "hidden";

  /* 초기 상태: 헤더 위로 숨기기, 네비·히어로 텍스트 숨기기 */
  gsap.set(header,                { yPercent: -100, autoAlpha: 0 });
  gsap.set([...navLinks],         { autoAlpha: 0, yPercent: -15 });
  gsap.set([heroTop, heroBottom], { autoAlpha: 0, yPercent: 10 });

  const tl = gsap.timeline({
    delay: 0.3,
    onComplete: () => {
      /* 인트로 완료 후 스크롤 복원 */
      document.body.style.overflow = "";
    },
  });

  /* 1단계: 배경 TY 그리기 */
  tl.add(drawScript(bgSvg, { stroke: 0.5 }));

  /* 2단계: 헤더 내려오기 (배경 TY 완료 직전부터) */
  tl.to(header, {
    yPercent: 0,
    autoAlpha: 1,
    duration: MOTION.base,
    ease:     "expo.out",
  }, "-=0.3");

  /* 헤더 내려옴과 동시에 워드마크 고딕 텍스트 상승 */
  tl.from(wm.querySelector(".wordmark__sans"), {
    yPercent:  20,
    autoAlpha: 0,
    duration:  MOTION.slow,
  }, "<0.1");

  /* 필기체 T DrawSVG */
  tl.add(drawScript(wm, { stroke: 0.55 }), "-=0.6");

  /* 3단계: 히어로 텍스트 등장 */
  tl.to(heroTop, {
    autoAlpha: 1,
    yPercent:  0,
    duration:  MOTION.base,
  }, "-=0.3");

  tl.to(heroBottom, {
    autoAlpha: 1,
    yPercent:  0,
    duration:  MOTION.base,
  }, "<0.1");

  /* 4단계: 네비 링크 순서대로 등장 */
  tl.to([...navLinks], {
    autoAlpha: 1,
    yPercent:  0,
    duration:  MOTION.fast,
    stagger:   0.07,
    ease:      "expo.out",
  }, "<0.2");

  /* 5단계: 헤더 TY 로고 DrawSVG (마지막) */
  if (headerLogo) {
    tl.add(drawScript(headerLogo, { stroke: 0.35 }), "<0.1");
  }
}

/* ════════════════════════════════════════
   히어로 배경 TY
   1) 플로팅: 인트로 완료 후 위아래 반복
   2) 패럴랙스: 스크롤에 따라 위로 이동
   (DrawSVG는 initIntro에서 처리)
════════════════════════════════════════ */
function initHeroBg() {
  const bg  = document.querySelector(".hero__bg");
  const svg = document.querySelector(".hero__giant");
  if (!bg || !svg) return;

  /* 플로팅 — 인트로 시퀀스 완료 후 시작 (delay로 대략 맞춤) */
  gsap.to(svg, {
    y:        -20,
    duration: 5,
    ease:     "sine.inOut",
    yoyo:     true,
    repeat:   -1,
    delay:    4,
  });

  /* 패럴랙스 — 스크롤 연동 */
  const speed = +(bg.dataset.speed || 0.2);
  gsap.to(bg, {
    yPercent: -60 * speed,
    ease:     "none",
    scrollTrigger: {
      trigger: ".hero",
      start:   "top top",
      end:     "bottom top",
      scrub:   true,
    },
  });
}

/* ════════════════════════════════════════
   네비 호버 라인
   mouseenter: 라인 왼쪽에서 오른쪽으로 그려짐
   mouseleave: 활성 상태가 아니면 라인 사라짐
════════════════════════════════════════ */
function initNavHover() {
  const links = document.querySelectorAll(".header .nav__link");

  links.forEach((link) => {
    const line = link.querySelector(".nav__line");
    if (!line) return;

    link.addEventListener("mouseenter", () => {
      /* 이미 활성 상태(라인 펼쳐진)면 스킵 */
      if (link.getAttribute("aria-current") === "true") return;
      gsap.to(line, { scaleX: 1, duration: 0.25, ease: "expo.out" });
    });

    link.addEventListener("mouseleave", () => {
      /* 활성 상태면 라인 유지 */
      if (link.getAttribute("aria-current") === "true") return;
      gsap.to(line, { scaleX: 0, duration: 0.2, ease: "power2.in" });
    });
  });
}

/* ════════════════════════════════════════
   네비 활성 세션 표시
   현재 보이는 섹션에 맞춰 aria-current + 라인 토글
════════════════════════════════════════ */
function initNavActive() {
  const header   = document.querySelector(".header");
  const navLinks = document.querySelectorAll(".header .nav__link");
  let activeLink = null;

  /* 링크 → 섹션 매핑 (문서 순서 보장) */
  const items = [...navLinks].map((link) => ({
    link,
    section: document.getElementById(link.getAttribute("href").slice(1)),
  })).filter(({ section }) => section);

  /* 히어로 첫 번째 nav 섹션(About) 위로 올라가면 비활성 처리용 */
  const firstSection = items[0]?.section;

  function activateLink(link) {
    if (activeLink === link) return;

    if (activeLink) {
      const prevLine = activeLink.querySelector(".nav__line");
      if (prevLine) gsap.to(prevLine, { scaleX: 0, duration: 0.3, ease: "power2.in" });
      activeLink.removeAttribute("aria-current");
    }

    activeLink = link;

    if (link) {
      const line = link.querySelector(".nav__line");
      if (line) gsap.to(line, { scaleX: 1, duration: 0.4, ease: "expo.out" });
      link.setAttribute("aria-current", "true");
    }
  }

  /* Contact 링크 참조 (최하단 판정에 사용) */
  const contactLink = items.find(({ link }) => link.getAttribute("href") === "#contact")?.link ?? null;

  function update() {
    const threshold = header.offsetHeight + 1;

    /* 페이지 최하단 도달 시 Contact 항상 활성화 */
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      activateLink(contactLink);
      return;
    }

    /* About 섹션이 아직 헤더 아래로 오지 않으면 → 비활성 (히어로 영역) */
    if (firstSection && firstSection.getBoundingClientRect().top > threshold) {
      activateLink(null);
      return;
    }

    /* 위→아래 순으로 순회, top이 기준선 이하인 마지막 섹션이 현재 활성 섹션 */
    let current = null;
    for (const { link, section } of items) {
      if (section.getBoundingClientRect().top <= threshold) current = link;
    }

    activateLink(current);
  }

  /* 스크롤할 때마다 뷰포트 기준으로 재계산 */
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: update });
  update(); /* 초기 상태 적용 */
}

/* ════════════════════════════════════════
   스크롤 등장 애니메이션
   data-anim="reveal"  : 아래에서 올라오며 등장
   data-anim="split"   : SplitText 줄 단위 등장
   data-anim="stagger" : 자식 요소 순서대로 등장
   * 히어로 섹션 요소는 initIntro에서 처리하므로 제외
════════════════════════════════════════ */
function initReveal() {
  /* reveal */
  gsap.utils
    .toArray("[data-anim='reveal']")
    .filter((el) => !el.closest(".hero") && !el.closest("[data-anim='stagger']"))
    .forEach((el) => {
      gsap.from(el, {
        yPercent:  15,
        autoAlpha: 0,
        duration:  MOTION.base,
        scrollTrigger: {
          trigger: el,
          start:   "top 88%",
          once:    true,
        },
      });
    });

  /* split — 폰트 로드 완료 후 실행 (SplitText 라인 분할 정확도 보장) */
  document.fonts.ready.then(() => {
    gsap.utils.toArray("[data-anim='split']").forEach((el) => {
      const split = new SplitText(el, { type: "lines", mask: "lines" });
      gsap.from(split.lines, {
        yPercent: 100,
        duration: MOTION.base,
        stagger:  MOTION.stagger,
        scrollTrigger: {
          trigger: el,
          start:   "top 88%",
          once:    true,
        },
      });
    });
    ScrollTrigger.refresh();
  });

  /* stagger */
  gsap.utils.toArray("[data-anim='stagger']").forEach((el) => {
    gsap.from(el.children, {
      yPercent:  15,
      autoAlpha: 0,
      duration:  MOTION.base,
      stagger:   MOTION.stagger,
      scrollTrigger: {
        trigger: el,
        start:   "top 88%",
        once:    true,
      },
    });
  });
}

/* ════════════════════════════════════════
   Skills 가로 스크롤 (데스크톱만)
   섹션을 핀 고정 → 세로 스크롤에 맞춰 트랙 가로 이동
════════════════════════════════════════ */
function initSkillsScroll() {
  const section = document.querySelector(".skills");
  const track   = document.querySelector(".skills__track");
  if (!section || !track) return;

  gsap.to(track, {
    x:    () => -(track.scrollWidth - window.innerWidth),
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start:   "top top",
      end:     () => `+=${track.scrollWidth - window.innerWidth}`,
      pin:     true,
      scrub:   1,
      invalidateOnRefresh: true,
    },
  });
}

/* ════════════════════════════════════════
   About 수치 카운트업
   data-count 속성값까지 0부터 카운트
   .stat__sup(th, +)는 텍스트노드만 갱신해 보존
════════════════════════════════════════ */
function initCounter() {
  document.querySelectorAll(".stat__num[data-count]").forEach((el) => {
    const target = +el.dataset.count;
    const obj    = { val: 0 };

    gsap.to(obj, {
      val:      target,
      duration: 2,
      ease:     "power2.out",
      onUpdate: () => {
        el.firstChild.textContent = Math.round(obj.val);
      },
      scrollTrigger: {
        trigger: el,
        start:   "top 80%",
        once:    true,
      },
    });
  });
}

/* ════════════════════════════════════════
   Contact 워드마크 DrawSVG (스크롤 진입 시)
════════════════════════════════════════ */
function initContactWordmark() {
  const wm = document.querySelector(".contact .wordmark");
  if (!wm) return;

  const tl = drawScript(wm).pause();
  ScrollTrigger.create({
    trigger: wm,
    start:   "top 80%",
    once:    true,
    onEnter: () => tl.play(),
  });
}

/* ════════════════════════════════════════
   커스텀 알림 팝업
   showAlert("success" | "error", "메시지")
   hideAlert()
════════════════════════════════════════ */
function showAlert(type, msg) {
  const el   = document.getElementById("c-alert");
  const box  = el?.querySelector(".c-alert__box");
  const icon = el?.querySelector(".c-alert__icon");
  const msgEl = el?.querySelector(".c-alert__msg");
  if (!el || !box) return;

  /* 이전 상태 초기화 */
  el.classList.remove("c-alert--success", "c-alert--error");
  el.classList.add(`c-alert--${type}`, "is-open");

  icon.textContent = type === "success" ? "✓" : "✗";
  msgEl.textContent = msg;

  /* GSAP 등장 */
  gsap.fromTo(el,  { opacity: 0 },              { opacity: 1, duration: 0.3, ease: "power2.out" });
  gsap.fromTo(box, { scale: 0.88, yPercent: 4 }, { scale: 1, yPercent: 0, duration: 0.45, ease: "expo.out" });
}

function hideAlert() {
  const el  = document.getElementById("c-alert");
  const box = el?.querySelector(".c-alert__box");
  if (!el) return;

  /* GSAP 퇴장 */
  gsap.to(box, { scale: 0.94, yPercent: -4, duration: 0.25, ease: "power2.in" });
  gsap.to(el,  {
    opacity: 0,
    duration: 0.25,
    ease: "power2.in",
    onComplete: () => {
      el.classList.remove("is-open", "c-alert--success", "c-alert--error");
    },
  });
}

function initAlert() {
  const el  = document.getElementById("c-alert");
  const btn = el?.querySelector(".c-alert__close");
  if (!el) return;

  /* 닫기 버튼 */
  btn?.addEventListener("click", hideAlert);

  /* 오버레이(backdrop) 클릭으로 닫기 */
  el.addEventListener("click", (e) => {
    if (e.target === el) hideAlert();
  });
}

/* ════════════════════════════════════════
   카카오맵
   주소 → 지오코딩 → 마커 + 인포윈도우 표시
════════════════════════════════════════ */
function initKakaoMap() {
  const container = document.getElementById("kakao-map");
  if (!container || typeof kakao === "undefined") return;

  kakao.maps.load(() => {
  const map = new kakao.maps.Map(container, {
    center: new kakao.maps.LatLng(37.556, 127.154),
    level: 3,
  });

  const geocoder = new kakao.maps.services.Geocoder();
  geocoder.addressSearch("서울특별시 강동구 고덕동 263-3", (result, status) => {
    console.log("[KakaoMap] geocoder status:", status, result);
    if (status !== kakao.maps.services.Status.OK) {
      console.warn("[KakaoMap] 주소 검색 실패:", status);
      return;
    }

    const coords = new kakao.maps.LatLng(result[0].y, result[0].x);
    const marker = new kakao.maps.Marker({ map, position: coords });

    const infowindow = new kakao.maps.InfoWindow({
      content: [
        '<div style="padding:10px 14px;',
        'font-family:\'PretendardNew\',-apple-system,sans-serif;',
        'font-size:13px;line-height:1.5;white-space:nowrap;">',
        '<strong style="display:block;margin-bottom:2px;color:#0F172A;">고태윤 (Taeyoon Ko)</strong>',
        '<span style="color:#64748B;">서울 강동구 고덕동 263-3 정문 2층</span>',
        '</div>',
      ].join(""),
    });

    infowindow.open(map, marker);
    map.setCenter(coords);
  });
  }); /* kakao.maps.load */
}

/* ════════════════════════════════════════
   Contact 폼 — EmailJS 전송
   from_name / from_email / subject / message
════════════════════════════════════════ */
function initContact() {
  const form = document.getElementById("contact-form");
  const btn  = form?.querySelector(".contact__submit");
  if (!form || !btn) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (btn.disabled) return;

    const data    = new FormData(form);
    const name    = data.get("name")?.trim();
    const email   = data.get("email")?.trim();
    const subject = data.get("subject")?.trim();
    const message = data.get("message")?.trim();

    /* 필수 항목 검사 */
    if (!name || !email || !subject || !message) {
      showAlert("error", "모든 항목을 입력해 주세요.");
      return;
    }

    /* 이메일 형식 검사 */
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAlert("error", "올바른 이메일 주소를 입력해 주세요.");
      return;
    }

    btn.disabled    = true;
    btn.textContent = "Sending…";

    try {
      await emailjs.send("service_fsvtcp8", "template_hp6y3wm", {
        from_name:  data.get("name"),
        from_email: data.get("email"),
        subject:    data.get("subject"),
        message:    data.get("message"),
      });

      showAlert("success", "메일이 전송되었습니다.\n빠른 시일 내에 회신 드리겠습니다.");
      form.reset();
    } catch (err) {
      console.error("EmailJS 전송 실패:", err);
      showAlert("error", "전송에 실패했습니다.\n잠시 후 다시 시도해 주세요.");
    } finally {
      btn.disabled    = false;
      btn.textContent = "Send";
    }
  });
}

/* ════════════════════════════════════════
   Archive 연도 사이드바 활성화
   스크롤에 따라 현재 연도 섹션의 is-active 토글
   (모션 설정과 무관하게 항상 동작)
════════════════════════════════════════ */
function initArchiveYearNav() {
  const archiveSection = document.getElementById("archive");
  if (!archiveSection) return;

  const yearLinks = document.querySelectorAll(".archive__year-link");
  const header    = document.querySelector(".header");

  /* 링크 ↔ 섹션 매핑 */
  const items = [...yearLinks].map((link) => ({
    link,
    section: document.getElementById(link.getAttribute("href").slice(1)),
  })).filter(({ section }) => section);

  function update() {
    /* scroll-padding-top(68px)과 header 테두리(1px) 오차를 흡수하는 여유값 +10 */
    const threshold = (header ? header.offsetHeight : 68) + 10;
    let activeItem  = null;

    /* 위→아래 순으로 순회, top이 기준선 이하인 마지막 섹션이 현재 연도 */
    for (const item of items) {
      if (item.section.getBoundingClientRect().top <= threshold) {
        activeItem = item;
      }
    }

    yearLinks.forEach((l) => l.classList.remove("is-active"));
    if (activeItem) activeItem.link.classList.add("is-active");
  }

  /* native scroll 이벤트 사용 — 앵커 클릭 후 스크롤 완료 시점까지 정확하게 감지 */
  window.addEventListener("scroll", update, { passive: true });
  update(); /* 초기 상태 적용 */
}

/* ════════════════════════════════════════
   모바일 메뉴 (dialog)
   열릴 때 메뉴 항목 순서대로 등장
════════════════════════════════════════ */
function initMobileMenu() {
  const dialog = document.getElementById("mobile-menu");
  if (!dialog) return;

  const items = dialog.querySelectorAll(".menu__link");

  /* 메뉴 링크 클릭 → 닫기 → 해당 섹션으로 이동 */
  items.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("href");
      dialog.close();
      /* dialog 닫힘 애니메이션(transition) 후 스크롤 */
      setTimeout(() => {
        const section = document.querySelector(target);
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }, 150);
    });
  });

  const observer = new MutationObserver(() => {
    if (dialog.open) {
      gsap.from(items, {
        yPercent:  20,
        autoAlpha: 0,
        duration:  MOTION.fast,
        stagger:   0.06,
        ease:      "expo.out",
      });
    } else {
      gsap.set(items, { clearProps: "all" });
    }
  });

  observer.observe(dialog, {
    attributes:      true,
    attributeFilter: ["open"],
  });
}

/* ════════════════════════════════════════
   프로젝트 모달
   첫 열기 시 assets/modals/{id}.html을 fetch해 주입 (이후 캐시)
   닫기 버튼 / backdrop 클릭 / ESC로 닫기
════════════════════════════════════════ */
function initModal() {
  const loaded = new Set(); /* 이미 내용을 로드한 모달 id 추적 */

  /* 닫기 버튼 이벤트 등록 (동적 주입 후 호출) */
  function bindClose(dialog) {
    dialog.querySelector(".modal__dot--red")?.addEventListener("click", () => {
      dialog.close();
    });
  }

  /* fetch → 주입 → 열기 */
  async function openModal(id) {
    const dialog = document.getElementById(id);
    if (!dialog) return;

    if (!loaded.has(id)) {
      try {
        const res  = await fetch(`assets/modals/${id}.html`);
        if (!res.ok) throw new Error(res.status);
        dialog.innerHTML = await res.text();
        bindClose(dialog);
        loaded.add(id);
      } catch (err) {
        console.warn(`모달 로드 실패: ${id}`, err);
        return;
      }
    }

    dialog.showModal();
    document.body.style.overflow = "hidden"; /* 배경 스크롤 차단 */
  }

  /* 오버레이 버튼 클릭 → 모달 열기 */
  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.modal));
  });

  /* backdrop 클릭으로 닫기 */
  document.querySelectorAll(".modal").forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  });

  /* close 이벤트 (ESC 포함) → overflow 복원 */
  document.querySelectorAll(".modal").forEach((dialog) => {
    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
    });
  });
}

/* ════════════════════════════════════════
   초기화
   prefers-reduced-motion 대응 + 반응형 분기
════════════════════════════════════════ */
const mm = gsap.matchMedia();

mm.add(
  {
    motion:  "(prefers-reduced-motion: no-preference)",
    desktop: "(min-width: 861px)",
  },
  (ctx) => {
    const { motion, desktop } = ctx.conditions;

    /* 모션 줄이기 설정 시 애니메이션 없이 최종 상태 그대로 표시 */
    if (!motion) return;

    /* Archive 연도 네비 — 모션 무관, mm.add 외부에서 호출하므로 여기선 제외 */

    /* Skills 핀 스페이서를 먼저 삽입해야 이후 섹션들의 DOM 위치가 올바르게 계산됨 */
    if (desktop) initSkillsScroll();

    initHeaderTheme();
    initNavHover();
    initNavActive();   /* initSkillsScroll 이후 실행 — Skills end 계산에 핀 거리 반영 */
    initIntro();       /* 인트로 시퀀스: 배경 TY → 헤더 → 워드마크 → 텍스트 → 네비 → 로고 */
    initHeroBg();
    initReveal();
    initCounter();
    initContactWordmark();
    initMobileMenu();
  }
);

/* Archive 연도 사이드바: prefers-reduced-motion 무관, 항상 실행 */
initArchiveYearNav();

/* 프로젝트 모달: prefers-reduced-motion 무관, 항상 실행 */
initModal();

/* 카카오맵: prefers-reduced-motion 무관, 항상 실행 */
initKakaoMap();

/* 커스텀 알림 팝업 초기화 */
initAlert();

/* Contact 폼 EmailJS: prefers-reduced-motion 무관, 항상 실행 */
initContact();

/* ════════════════════════════════════════
   lazy-load 이미지 로드 완료 후 ScrollTrigger 재계산
   Project 섹션의 lazy 이미지들이 초기화 시점에 높이 0이므로
   모든 리소스 로드 후 트리거 위치를 다시 잡아야 함
════════════════════════════════════════ */
window.addEventListener("load", () => ScrollTrigger.refresh());
