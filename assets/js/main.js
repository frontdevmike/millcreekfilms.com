/* =========================================================
   Mill Creek Films — site script
   ---------------------------------------------------------
   EDIT THESE THREE VALUES when the fundraiser is live.
   Every donate button and progress bar on the site reads them.
   ========================================================= */
const FUNDRAISER = {
  url: "https://www.gofundme.com/",   // ← replace with the real GoFundMe link
  raised: 3850,                        // ← dollars raised so far
  goal: 15000                          // ← fundraising goal in dollars
};

(function () {
  const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");

  /* ---- Donate links ---- */
  document.querySelectorAll("[data-donate]").forEach((a) => {
    a.href = FUNDRAISER.url;
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---- Progress bars ---- */
  const pct = Math.min(100, (FUNDRAISER.raised / FUNDRAISER.goal) * 100);
  document.querySelectorAll("[data-progress]").forEach((el) => {
    const fill = el.querySelector(".progress-fill");
    const raised = el.querySelector("[data-raised]");
    const goal = el.querySelector("[data-goal]");
    const pctEl = el.querySelector("[data-pct]");
    if (raised) raised.textContent = fmt(FUNDRAISER.raised);
    if (goal) goal.textContent = fmt(FUNDRAISER.goal);
    if (pctEl) pctEl.textContent = Math.round(pct) + "%";
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { fill.style.width = pct + "%"; io.disconnect(); }
      });
    }, { threshold: 0.3 });
    io.observe(el);
  });
  document.querySelectorAll("[data-goal-text]").forEach((el) => (el.textContent = fmt(FUNDRAISER.goal)));

  /* ---- Mobile nav ---- */
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll(".main-nav a").forEach((a) =>
      a.addEventListener("click", () => document.body.classList.remove("nav-open"))
    );
  }

  /* ---- Intro video sound toggle ---- */
  const vid = document.querySelector("#intro-video");
  const sound = document.querySelector(".sound-toggle");
  if (vid && sound) {
    sound.addEventListener("click", () => {
      vid.muted = !vid.muted;
      if (!vid.muted) { vid.currentTime = 0; vid.play(); }
      sound.textContent = vid.muted ? "🔇 Sound off" : "🔊 Sound on";
    });
  }

  /* ---- Archive: "look closer" ---- */
  document.querySelectorAll(".exhibit").forEach((ex) => {
    const btn = ex.querySelector(".look-closer");
    if (!btn) return;
    const label = btn.querySelector("span");
    btn.addEventListener("click", () => {
      const on = ex.classList.toggle("revealed");
      btn.setAttribute("aria-pressed", on);
      if (label) label.textContent = on ? "Show original" : "Look closer";
    });
  });

  /* ---- Lightbox ---- */
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const img = lb.querySelector("img");
    const cap = lb.querySelector(".lightbox-cap");
    const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
    document.querySelectorAll(".frame").forEach((f) => {
      f.addEventListener("click", () => {
        const ex = f.closest(".exhibit");
        const shown = ex && ex.classList.contains("revealed")
          ? f.querySelector("img.closer") : f.querySelector("img.original");
        img.src = shown.src;
        img.alt = shown.alt;
        cap.textContent = ex ? ex.querySelector(".cap").textContent : "";
        lb.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });
    lb.addEventListener("click", (e) => { if (e.target !== img) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---- Reveal on scroll ---- */
  const rv = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => rv.observe(el));

  /* ---- Mobile floating donate bar (film page) ---- */
  const bar = document.querySelector(".mobile-donate");
  if (bar) {
    const hero = document.querySelector(".film-hero");
    const fund = document.querySelector("#fund");
    const onScroll = () => {
      const pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : true;
      const atFund = fund ? fund.getBoundingClientRect().top < window.innerHeight && fund.getBoundingClientRect().bottom > 0 : false;
      bar.classList.toggle("show", pastHero && !atFund);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---- Share / copy link ---- */
  const pageUrl = encodeURIComponent(location.href.replace(/support\.html.*$/, "avokah.html"));
  document.querySelectorAll("[data-share='facebook']").forEach((a) => (a.href = "https://www.facebook.com/sharer/sharer.php?u=" + pageUrl));
  document.querySelectorAll("[data-share='x']").forEach((a) => (a.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent("Help make A'Vokah, an independent horror film shot in Avoca, Michigan.") + "&url=" + pageUrl));
  document.querySelectorAll("[data-share='copy']").forEach((b) =>
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(decodeURIComponent(pageUrl)); b.textContent = "Link copied"; }
      catch { b.textContent = "Copy failed"; }
      setTimeout(() => (b.textContent = "Copy link"), 2200);
    })
  );

  /* ---- Year in footer ---- */
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
