/* ==========================================================================
   Sannziee Studio — shared UI behaviour
   ========================================================================== */

(function () {
  "use strict";

  const page = document.body.dataset.page || "beranda";
  const activeKey = page === "keahlian" || page === "perjalanan" ? "tentang" : page;

  const NAV = [
    { label: "Beranda", href: "index.html", key: "beranda" },
    { label: "Karya", href: "karya.html", key: "karya" },
    { label: "Layanan", href: "layanan.html", key: "layanan" },
    { label: "Tentang", href: "tentang.html", key: "tentang" },
    { label: "Kontak", href: "kontak.html", key: "kontak" },
  ];

  const arrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;

  /* ------------------------------ Header ------------------------------ */
  const headerHost = document.getElementById("site-header");
  if (headerHost) {
    const links = NAV.map(
      (item) =>
        `<a href="${item.href}"${item.key === activeKey ? ' class="is-active" aria-current="page"' : ""}>${item.label}</a>`
    ).join("");

    headerHost.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a class="brand" href="index.html" aria-label="Sannziee Studio — Beranda">
            <span class="brand-mark" aria-hidden="true">S</span>
            <span class="brand-text">Sannziee <em>Studio</em></span>
          </a>
          <nav class="nav" id="primary-nav" aria-label="Navigasi utama">
            ${links}
            <a class="btn btn-primary nav-cta" href="kontak.html">Hubungi Saya ${arrow}</a>
          </nav>
          <div class="header-actions">
            <a class="btn btn-ghost btn-sm header-cta" href="kontak.html">Hubungi Saya ${arrow}</a>
            <button class="menu-toggle" type="button" aria-label="Buka menu navigasi" aria-controls="primary-nav" aria-expanded="false">
              <svg class="icon-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>
              <svg class="icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
            </button>
          </div>
        </div>
      </header>
    `;
  }

  /* ------------------------------ Footer ------------------------------ */
  const footerHost = document.getElementById("site-footer");
  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a class="brand" href="index.html" aria-label="Sannziee Studio — Beranda">
                <span class="brand-mark" aria-hidden="true">S</span>
                <span class="brand-text">Sannziee <em>Studio</em></span>
              </a>
              <p>Studio desain independen yang membantu brand tumbuh melalui identitas visual, antarmuka digital, dan konten yang bercerita.</p>
              <div class="footer-socials">
                <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none"/></svg>
                </a>
                <a href="https://behance.net" target="_blank" rel="noopener" aria-label="Behance">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h6a3 3 0 0 1 0 6H3zM3 12h7a3 3 0 0 1 0 6H3zM15 9h6a3 3 0 0 1 0 6h-6z"/></svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-4a2.5 2.5 0 0 1 5 0v4"/></svg>
                </a>
                <a href="mailto:sannziee.studio@gmail.com" aria-label="Email">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
                </a>
              </div>
            </div>
            <div class="footer-col">
              <h4>Navigasi</h4>
              <a href="index.html">Beranda</a><br>
              <a href="karya.html">Karya</a><br>
              <a href="layanan.html">Layanan</a><br>
              <a href="kontak.html">Kontak</a>
            </div>
            <div class="footer-col">
              <h4>Studio</h4>
              <a href="tentang.html">Tentang Saya</a><br>
              <a href="keahlian.html">Keahlian</a><br>
              <a href="perjalanan.html">Perjalanan</a><br>
              <a href="kontak.html">Kolaborasi</a>
            </div>
            <div class="footer-col">
              <h4>Terhubung</h4>
              <a href="mailto:sannziee.studio@gmail.com">sannziee.studio@gmail.com</a><br>
              <a href="https://wa.me/+6282142696781" target="_blank" rel="noopener">+62 821-4269-6781</a><br>
              <a href="https://instagram.com/_sannziie_0" target="_blank" rel="noopener">_sannziie_0</a><br>
              <a href="kontak.html">Tulungagung, Indonesia</a>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; <span data-year>2026</span> Sannziee Studio. Seluruh hak cipta dilindungi.</span>
            <span>Dirancang &amp; dikembangkan dengan teliti<span class="dot-sep"></span>Tulungagung</span>
          </div>
        </div>
      </footer>
    `;
  }

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* --------------------------- Mobile menu --------------------------- */
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".menu-toggle");

  const closeMenu = () => {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Buka menu navigasi");
    document.body.classList.remove("menu-open");
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      document.body.classList.toggle("menu-open", open);
    });

    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (e) => {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  /* ------------------------- Sticky header state ------------------------- */
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------------------- Reveal ---------------------------- */
  const reveals = document.querySelectorAll(".reveal");

  const revealInView = () => {
    reveals.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 30 && rect.bottom > -30) {
        el.classList.add("is-visible");
      }
    });
  };

  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  }

  // Fallback for browsers/situations where IntersectionObserver misses
  // elements (fast scrolling, programmatic scrolling, print preview).
  let revealTick = false;
  const onRevealScroll = () => {
    if (revealTick) return;
    revealTick = true;
    window.requestAnimationFrame(() => {
      revealInView();
      revealTick = false;
    });
  };
  window.addEventListener("scroll", onRevealScroll, { passive: true });
  window.addEventListener("resize", onRevealScroll);
  window.addEventListener("load", revealInView);
  revealInView();

  /* ----------------------------- FAQ ----------------------------- */
  const faqItems = document.querySelectorAll(".faq-item");

  const setFaqState = (item, open) => {
    const btn = item.querySelector(".faq-q");
    const panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;
    item.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    panel.style.maxHeight = open ? panel.scrollHeight + "px" : "";
  };

  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach((other) => {
        if (other !== item) setFaqState(other, false);
      });
      setFaqState(item, willOpen);
    });
  });

  window.addEventListener("resize", () => {
    document.querySelectorAll(".faq-item.is-open .faq-a").forEach((panel) => {
      panel.style.maxHeight = panel.scrollHeight + "px";
    });
  });

  /* -------------------------- Project filter -------------------------- */
  const filterBtns = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("[data-category]");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const show = filter === "semua" || categories.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ----------------------------- Form ----------------------------- */
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const success = document.querySelector("[data-form-success]");
    const error = document.querySelector("[data-form-error]");
    const invalidMsg = document.querySelector("[data-form-invalid]");
    const submitBtn = form.querySelector('button[type="submit"]');
    const submitLabel = submitBtn ? submitBtn.innerHTML : "";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateField = (field) => {
      const wrapper = field.closest(".field");
      if (!wrapper) return true;
      let ok = field.value.trim().length > 0;
      if (ok && field.type === "email") ok = emailRe.test(field.value.trim());
      if (ok && field.tagName === "TEXTAREA") ok = field.value.trim().length >= 10;
      wrapper.classList.toggle("has-error", !ok);
      return ok;
    };

    form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        field.closest(".field")?.classList.remove("has-error");
        if (invalidMsg) invalidMsg.hidden = true;
      });
      field.addEventListener("blur", () => {
        if (field.value.trim()) validateField(field);
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll("[required]").forEach((field) => {
        if (!validateField(field)) valid = false;
      });

      if (!valid) {
        if (invalidMsg) invalidMsg.hidden = false;
        const firstError = form.querySelector(".has-error input, .has-error select, .has-error textarea");
        if (firstError) firstError.focus();
        return;
      }

      if (invalidMsg) invalidMsg.hidden = true;
      if (success) success.classList.remove("is-visible");
      if (error) error.classList.remove("is-visible");

      const payload = {};
      new FormData(form).forEach((value, key) => {
        payload[key] = typeof value === "string" ? value.trim() : value;
      });
      const endpoint = "https://api.web3forms.com/submit";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute("aria-busy", "true");
        submitBtn.textContent = "Mengirim…";
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await response.json().catch(() => ({}));
        const failed = !response.ok || result.success === false || result.success === "false";
        if (failed) throw new Error(result.message || "Gagal mengirim pesan");

        form.reset();
        if (success) {
          success.classList.add("is-visible");
          success.scrollIntoView({ behavior: "smooth", block: "center" });
          window.setTimeout(() => success.classList.remove("is-visible"), 9000);
        }
      } catch (err) {
        if (error) {
          error.classList.add("is-visible");
          error.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute("aria-busy");
          submitBtn.innerHTML = submitLabel;
        }
      }
    });
  }

  // Signal that the UI script initialised correctly (used by the no-JS fallback).
  window.__ayuReady = true;
})();
