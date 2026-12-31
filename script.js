(function () {
  var LANG_KEY = "resume-lang";
  var DEFAULT_LANG = "pt";

  function normalizeLanguage(lang) {
    return lang === "en" ? "en" : "pt";
  }

  function detectBrowserLanguage() {
    try {
      if (typeof navigator === "undefined") {
        return DEFAULT_LANG;
      }

      var language = navigator.language;
      if (typeof language !== "string") {
        return DEFAULT_LANG;
      }

      var normalized = language.trim().toLowerCase();
      if (!normalized) {
        return DEFAULT_LANG;
      }

      if (normalized.indexOf("pt") === 0) {
        return "pt";
      }

      if (/^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/.test(normalized)) {
        return "en";
      }

      return DEFAULT_LANG;
    } catch (error) {
      return DEFAULT_LANG;
    }
  }

  function readStoredLanguage() {
    try {
      var stored = localStorage.getItem(LANG_KEY);
      if (stored === "pt" || stored === "en") {
        return stored;
      }
    } catch (error) {
      return null;
    }

    return null;
  }

  function writeStoredLanguage(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (error) {
      return;
    }
  }

  function getInitialLanguage() {
    var stored = readStoredLanguage();
    if (stored) {
      return stored;
    }

    return detectBrowserLanguage();
  }

  function applyLanguage(lang) {
    var targetLang = normalizeLanguage(lang);
    var blocks = document.querySelectorAll("[data-lang]");
    var btnPt = document.getElementById("btn-pt");
    var btnEn = document.getElementById("btn-en");

    function displayFor(el) {
      if (el.tagName === "LI") {
        return "list-item";
      }

      if (el.tagName === "SPAN" || el.tagName === "A") {
        return "inline";
      }

      return "block";
    }

    blocks.forEach(function (el) {
      var isTarget = el.getAttribute("data-lang") === targetLang;
      el.style.display = isTarget ? displayFor(el) : "none";
    });

    if (btnPt && btnEn) {
      btnPt.classList.toggle("is-active", targetLang === "pt");
      btnEn.classList.toggle("is-active", targetLang === "en");
      btnPt.setAttribute("aria-pressed", String(targetLang === "pt"));
      btnEn.setAttribute("aria-pressed", String(targetLang === "en"));
    }

    document.documentElement.lang = targetLang === "pt" ? "pt-BR" : "en";
  }

  function setLanguage(lang) {
    var targetLang = normalizeLanguage(lang);
    applyLanguage(targetLang);
    writeStoredLanguage(targetLang);
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.getAttribute("data-set-lang"));
    });
  });

  applyLanguage(getInitialLanguage());
})();
