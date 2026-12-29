(() => {
  const STORAGE_KEY = "fleetmarks_lang";
  const TRANSLATIONS = window.FLEETMARKS_I18N || {};
  const SUPPORTED_LANGS = ["en", "zh", "ja"];
  const HTML_LANG_MAP = {
    en: "en",
    zh: "zh-CN",
    ja: "ja"
  };

  const WORKFLOW_STEPS = [
    {
      image: "assets/help/capability_1_click_icon_to_save.jpeg",
      titleKey: "flow.step1.title",
      captionKey: "flow.step1.caption",
      altKey: "flow.step1.alt"
    },
    {
      image: "assets/help/capability_2_add_tags_in_popup.jpeg",
      titleKey: "flow.step2.title",
      captionKey: "flow.step2.caption",
      altKey: "flow.step2.alt"
    },
    {
      image: "assets/help/capability_3_search_saved_bookmarks.jpeg",
      titleKey: "flow.step3.title",
      captionKey: "flow.step3.caption",
      altKey: "flow.step3.alt"
    },
    {
      image: "assets/help/capability_4_open_bookmark_graph.jpeg",
      titleKey: "flow.step4.title",
      captionKey: "flow.step4.caption",
      altKey: "flow.step4.alt"
    }
  ];

  let currentLang = detectInitialLanguage();
  let activeStepIndex = 0;

  function normalizeLang(lang) {
    if (!lang) return null;
    const lower = String(lang).toLowerCase();
    if (lower === "zh" || lower.startsWith("zh-")) return "zh";
    if (lower === "ja" || lower.startsWith("ja-")) return "ja";
    if (lower === "en" || lower.startsWith("en-")) return "en";
    return null;
  }

  function detectInitialLanguage() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = normalizeLang(params.get("lang"));
      if (urlLang) {
        localStorage.setItem(STORAGE_KEY, urlLang);
        return urlLang;
      }
      const saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        return saved;
      }
    } catch (_) {
      // Ignore storage access errors
    }
    return normalizeLang(navigator.language) || "en";
  }

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en || {};
    return dict[key] ?? (TRANSLATIONS.en && TRANSLATIONS.en[key]) ?? key;
  }

  function resolveAssetPath(path) {
    const base = document.documentElement.dataset.base || ".";
    return base === "." ? path : `${base.replace(/\/$/, "")}/${path}`;
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
    document.documentElement.lang = HTML_LANG_MAP[currentLang] || "en";

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {
      // Ignore storage access errors
    }

    const pageTitleKey = document.body.dataset.titleKey;
    if (pageTitleKey) {
      document.title = t(pageTitleKey);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.dataset.i18nAlt));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll(".lang-select").forEach((select) => {
      select.value = currentLang;
    });

    renderWorkflowStage(activeStepIndex);
    document.dispatchEvent(
      new CustomEvent("fleetmarks:langchange", { detail: { lang: currentLang } })
    );
  }

  function renderWorkflowStage(index) {
    const stageImg = document.getElementById("workflow-stage-img");
    const stageTitle = document.getElementById("workflow-stage-title");
    const stageCaption = document.getElementById("workflow-stage-caption");
    const tabs = document.querySelectorAll(".workflow-tab");

    if (!stageImg || !stageTitle || !stageCaption || tabs.length === 0) {
      return;
    }

    activeStepIndex = ((index % WORKFLOW_STEPS.length) + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length;
    const step = WORKFLOW_STEPS[activeStepIndex];
    const resolvedSrc = resolveAssetPath(step.image);

    stageImg.src = resolvedSrc;
    stageImg.alt = t(step.altKey);
    stageImg.dataset.zoomSrc = resolvedSrc;
    stageImg.dataset.zoomCaptionKey = step.captionKey;

    stageTitle.textContent = t(step.titleKey);
    stageCaption.textContent = t(step.captionKey);

    tabs.forEach((tab, idx) => {
      const active = idx === activeStepIndex;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function initLanguageToggle() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });
    document.querySelectorAll(".lang-select").forEach((select) => {
      select.addEventListener("change", () => applyLanguage(select.value));
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.querySelector(".mobile-menu-btn");
    const navLinks = document.querySelector(".nav-links");
    if (!toggleBtn || !navLinks) return;

    toggleBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initWorkflow() {
    const tabs = document.querySelectorAll(".workflow-tab");
    const prevBtn = document.getElementById("workflow-prev");
    const nextBtn = document.getElementById("workflow-next");

    if (tabs.length === 0) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => renderWorkflowStage(Number(tab.dataset.step || 0)));
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => renderWorkflowStage(activeStepIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => renderWorkflowStage(activeStepIndex + 1));
    }
  }

  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");

    if (!lightbox || !lightboxImg || !lightboxCaption) return;

    function openLightbox(src, captionText, altText) {
      lightboxImg.src = src;
      lightboxImg.alt = altText || captionText || "";
      lightboxCaption.textContent = captionText || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-zoom-src]");
      if (!trigger) return;

      const src = trigger.dataset.zoomSrc;
      const captionKey = trigger.dataset.zoomCaptionKey;
      const captionText = captionKey ? t(captionKey) : trigger.getAttribute("alt") || "";
      const altText = trigger.getAttribute("alt") || captionText;
      openLightbox(src, captionText, altText);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  const BROWSER_STORES = {
    chrome: {
      url: "https://chromewebstore.google.com/detail/fleetmarks/fjbndejcdmoakifmbilbjnnooiamophd",
      ctaKey: "hero.ctaWebstore"
    },
    firefox: {
      url: "https://addons.mozilla.org/firefox/addon/fleetmarks/",
      ctaKey: "hero.ctaFirefox"
    },
    firefoxAndroid: {
      url: "https://addons.mozilla.org/android/addon/fleetmarks/",
      ctaKey: "hero.ctaFirefoxAndroid"
    },
    edge: {
      url: "https://microsoftedge.microsoft.com/addons/detail/hbealnegklbodjifblkgmhfgcnnlpcfl",
      ctaKey: "hero.ctaEdge"
    },
    brave: {
      url: "https://chromewebstore.google.com/detail/fleetmarks/fjbndejcdmoakifmbilbjnnooiamophd",
      ctaKey: "hero.ctaBrave"
    }
  };

  let detectedBrowser = "chrome";

  async function detectBrowser() {
    const ua = navigator.userAgent || "";
    if (/Firefox\/|FxiOS\//i.test(ua)) {
      return /Android/i.test(ua) ? "firefoxAndroid" : "firefox";
    }
    if (/Edg\/|EdgA\/|EdgiOS\//i.test(ua)) {
      return "edge";
    }
    try {
      if (navigator.brave && typeof navigator.brave.isBrave === "function") {
        const isBrave = await navigator.brave.isBrave();
        if (isBrave) return "brave";
      }
    } catch (_) {
      // Ignore Brave detection errors
    }
    return "chrome";
  }

  function applyBrowserDetection(browserKey) {
    detectedBrowser = BROWSER_STORES[browserKey] ? browserKey : "chrome";
    const info = BROWSER_STORES[detectedBrowser];

    const heroCta = document.getElementById("hero-primary-cta");
    if (heroCta) {
      heroCta.href = info.url;
      const labelEl = heroCta.querySelector("[data-i18n]");
      if (labelEl) {
        labelEl.dataset.i18n = info.ctaKey;
        labelEl.textContent = t(info.ctaKey);
      }
    }

    document.querySelectorAll("[data-store-auto]").forEach((link) => {
      link.href = info.url;
    });

    document.querySelectorAll("[data-browser]").forEach((el) => {
      el.classList.toggle("is-detected", el.dataset.browser === detectedBrowser);
    });
  }

  function initInstallPopover() {
    const trigger = document.querySelector("[popovertarget='install-popover']");
    const popover = document.getElementById("install-popover");
    if (!trigger || !popover) return;

    const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
    const supportsAnchorPos =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("position-area: block-end");

    function positionFallback() {
      if (supportsAnchorPos) return;
      const triggerRect = trigger.getBoundingClientRect();
      const popWidth = popover.offsetWidth || 300;
      const popHeight = popover.offsetHeight || 320;
      const margin = 12;

      let left = triggerRect.right - popWidth;
      left = Math.max(margin, Math.min(left, window.innerWidth - popWidth - margin));

      let top = triggerRect.bottom + 8;
      if (top + popHeight > window.innerHeight - margin && triggerRect.top - popHeight - 8 >= margin) {
        top = triggerRect.top - popHeight - 8;
      }

      popover.style.left = `${Math.round(left)}px`;
      popover.style.top = `${Math.round(top)}px`;
    }

    if (supportsPopover) {
      popover.addEventListener("toggle", (event) => {
        const isOpen = event.newState === "open";
        trigger.setAttribute("aria-expanded", String(isOpen));
        if (isOpen) {
          positionFallback();
        }
      });

      window.addEventListener(
        "resize",
        () => {
          if (popover.matches(":popover-open")) {
            positionFallback();
          }
        },
        { passive: true }
      );
      return;
    }

    // Manual fallback when native Popover API is unavailable
    function closeFallback(restoreFocus) {
      popover.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      if (restoreFocus) trigger.focus();
    }

    trigger.addEventListener("click", () => {
      const opening = !popover.classList.contains("is-open");
      popover.classList.toggle("is-open", opening);
      trigger.setAttribute("aria-expanded", String(opening));
      if (opening) positionFallback();
    });

    document.addEventListener("click", (event) => {
      if (!popover.classList.contains("is-open")) return;
      if (event.target.closest("#install-popover") || event.target.closest("[popovertarget='install-popover']")) {
        return;
      }
      closeFallback(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && popover.classList.contains("is-open")) {
        closeFallback(true);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguageToggle();
    initMobileMenu();
    initWorkflow();
    initLightbox();
    initInstallPopover();
    applyLanguage(currentLang);
    detectBrowser().then(applyBrowserDetection);
  });
})();
