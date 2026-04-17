/* ==============================================================
   Cursor Remote Guide — App logic
   Vanilla JS, no dependencies.
   ============================================================== */

(function () {
  "use strict";

  // ---- utilities ----
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ls = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
    },
  };

  // ==========================================================
  // 1. Theme toggle (light / dark) with system preference
  // ==========================================================
  const THEME_KEY = "crg:theme";
  const themeToggle = $("#themeToggle");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0a0a0a" : "#f7f7f8");
  }

  function resolveInitialTheme() {
    const stored = ls.get(THEME_KEY, null);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  applyTheme(resolveInitialTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      ls.set(THEME_KEY, next);
    });
  }

  // Respect system changes only when the user hasn't explicitly chosen
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", (e) => {
    const stored = ls.get(THEME_KEY, null);
    if (stored !== "light" && stored !== "dark") {
      applyTheme(e.matches ? "dark" : "light");
    }
  });

  // ==========================================================
  // 2. Navbar: scrolled state + progress bar
  // ==========================================================
  const nav = $("#nav");
  const progress = $("#navProgress");

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle("is-scrolled", scrollTop > 8);

    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progress.style.width = pct + "%";
    }

    const toTop = $("#toTop");
    if (toTop) toTop.classList.toggle("is-visible", scrollTop > 600);
  }

  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ==========================================================
  // 3. Mobile menu toggle
  // ==========================================================
  const menuToggle = $("#menuToggle");
  const navLinks = $(".nav__links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close menu when a link is clicked (for mobile)
    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A" && navLinks.classList.contains("is-open")) {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ==========================================================
  // 4. Scrollspy — highlight the current section in the nav
  // ==========================================================
  const sections = $$("main section[id]");
  const navAnchors = $$(".nav__links a[href^='#']");

  if (sections.length && navAnchors.length && "IntersectionObserver" in window) {
    const anchorById = new Map(
      navAnchors.map((a) => [a.getAttribute("href").slice(1), a])
    );

    const io = new IntersectionObserver(
      (entries) => {
        // Collect intersecting, then pick the one nearest to viewport top
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length === 0) return;
        const topMost = visible[0].target.id;

        navAnchors.forEach((a) => a.classList.remove("is-active"));
        const active = anchorById.get(topMost);
        if (active) active.classList.add("is-active");
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => io.observe(s));
  }

  // ==========================================================
  // 5. Copy-to-clipboard buttons
  // ==========================================================
  $$(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const target = targetId ? document.getElementById(targetId) : null;
      const text = (target ? target.textContent : btn.getAttribute("data-copy-text")) || "";

      try {
        await navigator.clipboard.writeText(text.trim());
      } catch {
        // Fallback for older browsers
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch {}
        document.body.removeChild(ta);
      }

      // Visual feedback
      const label = btn.querySelector("span");
      const previous = label ? label.textContent : "";
      btn.classList.add("is-copied");
      if (label) label.textContent = "Copied";

      setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = previous || "Copy";
      }, 1400);
    });
  });

  // ==========================================================
  // 6. Security checklist — persist in localStorage, show progress
  // ==========================================================
  const CHECK_KEY = "crg:security-checklist";
  const checklistRoot = $("#securityChecklist");

  if (checklistRoot) {
    const boxes = $$("input[type='checkbox'][data-check]", checklistRoot);
    const fill  = $("#checklistFill", checklistRoot);
    const count = $("#checklistCount", checklistRoot);
    const reset = $("#checklistReset", checklistRoot);

    const saved = ls.get(CHECK_KEY, {}) || {};

    function render() {
      const total = boxes.length;
      let done = 0;
      boxes.forEach((b) => { if (b.checked) done++; });
      const pct = total > 0 ? (done / total) * 100 : 0;
      if (fill)  fill.style.width = pct + "%";
      if (count) count.textContent = `${done} of ${total} complete`;
    }

    boxes.forEach((box) => {
      const key = box.dataset.check;
      if (saved[key]) box.checked = true;

      box.addEventListener("change", () => {
        saved[key] = box.checked;
        ls.set(CHECK_KEY, saved);
        render();
      });
    });

    if (reset) {
      reset.addEventListener("click", () => {
        boxes.forEach((b) => (b.checked = false));
        Object.keys(saved).forEach((k) => delete saved[k]);
        ls.set(CHECK_KEY, saved);
        render();
      });
    }

    render();
  }

  // ==========================================================
  // 7. Troubleshooting search / filter
  // ==========================================================
  const search = $("#troubleshootSearch");
  const accordion = $("#troubleAccordion");
  const empty = $("#troubleEmpty");

  if (search && accordion) {
    const items = $$(".accordion__item", accordion);

    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      let anyVisible = false;

      items.forEach((item) => {
        if (!q) {
          item.hidden = false;
          anyVisible = true;
          return;
        }
        const text = item.textContent.toLowerCase();
        const match = text.includes(q);
        item.hidden = !match;
        if (match) anyVisible = true;
      });

      if (empty) empty.hidden = anyVisible || !q;
    });
  }

  // ==========================================================
  // 8. Prevent clicks on "#" dummy links in the footer
  // ==========================================================
  $$("a[href='https://github.com/']").forEach((a) => {
    a.addEventListener("click", (e) => {
      // If the repo URL hasn't been customized, soft-prevent default
      // so we don't send users to github.com root.
      if (a.getAttribute("href") === "https://github.com/") {
        e.preventDefault();
      }
    });
  });
})();
