(function () {
  var STORAGE_KEY = "flonic_lang";

  function getInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get("lang");
    if (urlLang === "ko" || urlLang === "en") {
      return urlLang;
    }

    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ko" || saved === "en") {
        return saved;
      }
    } catch (e) {
      // Ignore storage access errors in private browsing modes.
    }

    return "ko";
  }

  function applyLang(lang) {
    var safeLang = lang === "en" ? "en" : "ko";
    document.documentElement.setAttribute("data-lang", safeLang);
    document.documentElement.setAttribute("lang", safeLang);

    var buttons = document.querySelectorAll("[data-set-lang]");
    buttons.forEach(function (btn) {
      var isActive = btn.getAttribute("data-set-lang") === safeLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    var titleKo = document.documentElement.getAttribute("data-title-ko");
    var titleEn = document.documentElement.getAttribute("data-title-en");
    if (safeLang === "en" && titleEn) {
      document.title = titleEn;
    } else if (safeLang === "ko" && titleKo) {
      document.title = titleKo;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (e) {
      // Ignore storage access errors.
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(getInitialLang());

    var buttons = document.querySelectorAll("[data-set-lang]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-set-lang"));
      });
    });
  });
})();
