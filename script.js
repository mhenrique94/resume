(function () {
  var LANG_KEY = "resume-lang";
  var DEFAULT_LANG = "pt";
  var META = {
    pt: {
      langAttr: "pt-BR",
      title: "Marcelo Henrique da Silva | Engenheiro de Software Full-stack",
      description:
        "Engenheiro de software full-stack na Buser, fundador da Maniva Software (HelpMed). Python, Django, FastAPI, Vue.js e IA aplicada em produção.",
      ogTitle: "Marcelo Henrique da Silva | Engenheiro de Software Full-stack",
      ogDescription:
        "Engenheiro de software full-stack na Buser, fundador da Maniva Software (HelpMed). Python, Django, FastAPI, Vue.js e IA aplicada em produção.",
      ogLocale: "pt_BR",
      switchLabel: "Seletor de idioma",
      contactLabel: "Contato e links",
      announced: "Idioma alterado para português.",
      copied: "E-mail copiado.",
      copyFailed: "Não foi possível copiar. Use o endereço exibido."
    },
    en: {
      langAttr: "en",
      title: "Marcelo Henrique da Silva | Full-stack Software Engineer",
      description:
        "Full-stack software engineer at Buser, founder of Maniva Software (HelpMed). Python, Django, FastAPI, Vue.js and applied AI in production.",
      ogTitle: "Marcelo Henrique da Silva | Full-stack Software Engineer",
      ogDescription:
        "Full-stack software engineer at Buser, founder of Maniva Software (HelpMed). Python, Django, FastAPI, Vue.js and applied AI in production.",
      ogLocale: "en_US",
      switchLabel: "Language switcher",
      contactLabel: "Contact and links",
      announced: "Language switched to English.",
      copied: "Email copied.",
      copyFailed: "Could not copy. Use the displayed address."
    }
  };
  var currentLang = "en";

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

  function displayFor(el) {
    if (el.tagName === "LI") {
      return "list-item";
    }

    if (el.tagName === "SPAN" || el.tagName === "A") {
      return "inline";
    }

    return "block";
  }

  function setMeta(selector, value) {
    var tag = document.querySelector(selector);
    if (tag) {
      tag.setAttribute("content", value);
    }
  }

  function announceLanguage(targetLang) {
    var status = document.getElementById("lang-status");
    if (!status) {
      return;
    }

    status.lang = META[targetLang].langAttr;
    status.textContent = "";
    window.setTimeout(function () {
      status.textContent = META[targetLang].announced;
    }, 20);
  }

  function applyLanguage(lang, shouldAnnounce) {
    var targetLang = normalizeLanguage(lang);
    var copy = META[targetLang];
    var blocks = document.querySelectorAll("[data-lang]");
    var inputs = document.querySelectorAll(".lang-input");
    var switcher = document.querySelector(".lang-switch");
    var contactSection = document.querySelector(".page > .contact");

    currentLang = targetLang;
    blocks.forEach(function (el) {
      var isTarget = el.getAttribute("data-lang") === targetLang;
      el.style.display = isTarget ? displayFor(el) : "none";
    });

    inputs.forEach(function (input) {
      input.checked = input.value === targetLang;
    });

    document.documentElement.lang = copy.langAttr;
    document.title = copy.title;
    setMeta('meta[name="description"]', copy.description);
    setMeta('meta[property="og:title"]', copy.ogTitle);
    setMeta('meta[property="og:description"]', copy.ogDescription);
    setMeta('meta[property="og:locale"]', copy.ogLocale);
    setMeta('meta[name="twitter:title"]', copy.ogTitle);
    setMeta('meta[name="twitter:description"]', copy.ogDescription);

    if (switcher) {
      switcher.setAttribute("aria-label", copy.switchLabel);
    }

    if (contactSection) {
      contactSection.setAttribute("aria-label", copy.contactLabel);
    }

    if (shouldAnnounce) {
      announceLanguage(targetLang);
    }
  }

  function setLanguage(lang) {
    var targetLang = normalizeLanguage(lang);
    writeStoredLanguage(targetLang);
    applyLanguage(targetLang, true);
  }

  function legacyCopy(text) {
    var textarea = document.createElement("textarea");
    var previousFocus = document.activeElement;
    var ok = false;

    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }

    document.body.removeChild(textarea);
    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }

    return ok;
  }

  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          done(true);
        },
        function () {
          done(legacyCopy(text));
        }
      );
      return;
    }

    done(legacyCopy(text));
  }

  document.querySelectorAll(".lang-input").forEach(function (input) {
    input.addEventListener("change", function () {
      if (input.checked) {
        setLanguage(input.value);
      }
    });
  });

  document.querySelectorAll("[data-copy-email]").forEach(function (button) {
    button.addEventListener("click", function () {
      var email = button.getAttribute("data-copy-email");
      var container = button.closest(".contact");
      var status = container ? container.querySelector(".copy-status") : null;
      var copy = META[currentLang];

      copyText(email, function (ok) {
        if (!status) {
          return;
        }

        var message = ok ? copy.copied : copy.copyFailed;
        status.lang = META[currentLang].langAttr;
        status.textContent = message;
        window.setTimeout(function () {
          if (status.textContent === message) {
            status.textContent = "";
          }
        }, 4000);
      });
    });
  });

  applyLanguage(getInitialLanguage(), false);
})();
