/* Claude RTL Chat Fixer - popup.js */
(function () {
  "use strict";

  var I18N = {
    he: {
      dir: "rtl",
      htmlLang: "he",
      brand: "Claude RTL Fixer",
      on: "פעיל ב-Claude",
      off: "מושהה",
      hint: "מתקן כיוון טקסט מימין-לשמאל בצ'אטים של Claude. אם שינוי לא מופיע — רענן את הלשונית."
    },
    en: {
      dir: "ltr",
      htmlLang: "en",
      brand: "Claude RTL Fixer",
      on: "Active on Claude",
      off: "Paused",
      hint: "Fixes right-to-left text in Claude chats. If a change doesn't show — refresh the tab."
    }
  };

  var els = {
    html: document.documentElement,
    brand: document.getElementById("brandTitle"),
    status: document.getElementById("status"),
    hint: document.getElementById("hint"),
    dot: document.getElementById("dot"),
    toggle: document.getElementById("toggle"),
    langHe: document.getElementById("langHe"),
    langEn: document.getElementById("langEn")
  };

  var state = { enabled: true, lang: "he" };

  function applyLang(lang) {
    var t = I18N[lang] || I18N.he;
    els.html.setAttribute("lang", t.htmlLang);
    els.html.setAttribute("dir", t.dir);
    els.brand.textContent = t.brand;
    els.hint.textContent = t.hint;
    els.langHe.className = (lang === "he") ? "active" : "";
    els.langEn.className = (lang === "en") ? "active" : "";
    applyEnabledLabel();
  }

  function applyEnabledLabel() {
    var t = I18N[state.lang] || I18N.he;
    els.status.textContent = state.enabled ? t.on : t.off;
    els.dot.className = state.enabled ? "dot on" : "dot";
    els.toggle.checked = state.enabled;
  }

  function save() {
    try {
      chrome.storage.sync.set({ enabled: state.enabled, lang: state.lang });
    } catch (e) { /* ignore */ }
  }

  function load() {
    try {
      chrome.storage.sync.get({ enabled: true, lang: "he" }, function (cfg) {
        state.enabled = !!cfg.enabled;
        state.lang = (cfg.lang === "en") ? "en" : "he";
        applyLang(state.lang);
      });
    } catch (e) {
      applyLang(state.lang);
    }
  }

  els.toggle.addEventListener("change", function () {
    state.enabled = els.toggle.checked;
    applyEnabledLabel();
    save();
  });

  els.langHe.addEventListener("click", function () {
    state.lang = "he";
    applyLang("he");
    save();
  });

  els.langEn.addEventListener("click", function () {
    state.lang = "en";
    applyLang("en");
    save();
  });

  load();
})();
