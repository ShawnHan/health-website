(function () {
  var STORAGE_KEY = "swimsight-language";

  function detectBrowserChineseVariant(raw) {
    var lang = (raw || "en").toLowerCase();
    if (lang.indexOf("zh") !== 0) {
      return "en";
    }
    if (
      lang.indexOf("hant") !== -1 ||
      lang.indexOf("tw") !== -1 ||
      lang.indexOf("hk") !== -1 ||
      lang.indexOf("mo") !== -1
    ) {
      return "zh-hant";
    }
    return "zh";
  }

  function detectLanguage() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "zh" || saved === "zh-hant") {
        return saved;
      }
    } catch (error) {
      // Ignore storage issues and fall back to browser language.
    }

    var language = navigator.language || navigator.userLanguage || "en";
    return detectBrowserChineseVariant(language);
  }

  function applyLanguage(language) {
    var nextLanguage =
      language === "zh-hant" ? "zh-hant" : language === "zh" ? "zh" : "en";
    document.documentElement.setAttribute("data-language", nextLanguage);
    document.documentElement.lang =
      nextLanguage === "zh-hant" ? "zh-Hant" : nextLanguage === "zh" ? "zh-CN" : "en";

    var toggles = document.querySelectorAll("[data-lang-toggle]");
    toggles.forEach(function (toggle) {
      var nextLabel =
        nextLanguage === "en" ? "简体" : nextLanguage === "zh" ? "繁體" : "English";
      var nextAria =
        nextLanguage === "en"
          ? "切换到简体中文"
          : nextLanguage === "zh"
            ? "切換至繁體中文"
            : "Switch to English";
      toggle.textContent = nextLabel;
      toggle.setAttribute("aria-label", nextAria);
      toggle.setAttribute("title", nextAria);
    });

    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch (error) {
      // Ignore storage issues.
    }
  }

  function setupReveal() {
    var targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) {
      return;
    }

    var prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Only opt into the hidden initial state when we can actually reveal.
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    document.documentElement.classList.add("reveal-ready");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );

    targets.forEach(function (target) {
      observer.observe(target);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(detectLanguage());

    document.querySelectorAll("[data-lang-toggle]").forEach(function (toggle) {
      toggle.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-language");
        var next = current === "en" ? "zh" : current === "zh" ? "zh-hant" : "en";
        applyLanguage(next);
      });
    });

    setupReveal();
  });
})();
