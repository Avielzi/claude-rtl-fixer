/* Claude RTL Chat Fixer - content.js
 * Per-element direction fixing. Never touches <html>/<body> or page layout.
 */
(function () {
  "use strict";

  // --- RTL detection -------------------------------------------------------
  // Source must stay ASCII, so build the character class from code-point
  // ranges via String.fromCharCode:
  //   Hebrew/Yiddish, Arabic/Persian, Arabic Supplement, Extended-A,
  //   Presentation Forms A + B.
  var RTL_RANGES = [
    [0x0590, 0x05FF], [0x0600, 0x06FF], [0x0750, 0x077F],
    [0x08A0, 0x08FF], [0xFB1D, 0xFDFF], [0xFE70, 0xFEFF]
  ];

  function buildRtlRegExp() {
    var cls = "";
    for (var i = 0; i < RTL_RANGES.length; i++) {
      var lo = String.fromCharCode(RTL_RANGES[i][0]);
      var hi = String.fromCharCode(RTL_RANGES[i][1]);
      cls += lo + "-" + hi;
    }
    return new RegExp("[" + cls + "]");
  }

  var RTL_RE = buildRtlRegExp();

  // --- adapter selection ---------------------------------------------------
  function pickAdapter(hostname) {
    if (typeof CLAUDE_RTL_ADAPTERS === "undefined") return null;
    for (var i = 0; i < CLAUDE_RTL_ADAPTERS.length; i++) {
      if (CLAUDE_RTL_ADAPTERS[i].hostPattern.test(hostname)) {
        return CLAUDE_RTL_ADAPTERS[i];
      }
    }
    return null;
  }

  var adapter = pickAdapter(location.hostname);
  if (!adapter) return;

  // --- state ---------------------------------------------------------------
  // Remembers the original `dir` value (or null) for every element we changed,
  // so we can restore exactly on toggle-off.
  var originalDir = new WeakMap();

  function rememberDir(el) {
    if (!originalDir.has(el)) {
      originalDir.set(el, el.hasAttribute("dir") ? el.getAttribute("dir") : null);
    }
  }

  function applyRtl(el) {
    if (el.getAttribute("data-claude-rtl") === "rtl") return;
    rememberDir(el);
    el.setAttribute("data-claude-rtl", "rtl");
    el.setAttribute("dir", "rtl");
  }

  function applyLtr(el) {
    if (el.getAttribute("data-claude-rtl") === "ltr") return;
    rememberDir(el);
    el.setAttribute("data-claude-rtl", "ltr");
    el.setAttribute("dir", "ltr");
  }

  // Code-block mode: dir="auto" so each line in the block gets its own
  // direction by its first strong character.
  function applyCode(el) {
    if (el.getAttribute("data-claude-rtl") === "code") return;
    rememberDir(el);
    el.setAttribute("data-claude-rtl", "code");
    el.setAttribute("dir", "auto");
  }

  function restore(el) {
    el.removeAttribute("data-claude-rtl");
    var orig = originalDir.has(el) ? originalDir.get(el) : null;
    if (orig === null) {
      el.removeAttribute("dir");
    } else {
      el.setAttribute("dir", orig);
    }
  }

  // Restore only content-dependent marks ("rtl" / "code") — e.g. an input or
  // a code block whose Hebrew text was deleted. Forced-LTR elements
  // (inline code / math) are intentionally left alone.
  function clearDynamic(el) {
    var mark = el.getAttribute("data-claude-rtl");
    if (mark === "rtl" || mark === "code") {
      restore(el);
    }
  }

  function textOf(el) {
    return (typeof el.value === "string") ? el.value : el.textContent;
  }

  // --- evaluation ----------------------------------------------------------
  function evaluate(el) {
    // inline code / math never flips
    if (el.closest(adapter.ltr)) return;
    // code blocks are handled separately
    if (el.closest(adapter.codeBlock)) return;
    if (RTL_RE.test(textOf(el))) {
      applyRtl(el);
    } else {
      clearDynamic(el);
    }
  }

  function maybeApplyLtr(el) {
    // Do not force LTR inside a code block — let the block's plaintext win.
    if (el.closest(adapter.codeBlock)) return;
    applyLtr(el);
  }

  function evaluateCode(el) {
    if (RTL_RE.test(textOf(el))) {
      applyCode(el);
    } else {
      clearDynamic(el);
    }
  }

  // --- traversal -----------------------------------------------------------
  function queryWithin(root, selector) {
    var out = [];
    if (root.nodeType === 1 && typeof root.matches === "function" && root.matches(selector)) {
      out.push(root);
    }
    if (typeof root.querySelectorAll === "function") {
      var found = root.querySelectorAll(selector);
      for (var i = 0; i < found.length; i++) out.push(found[i]);
    }
    return out;
  }

  function processRoot(root) {
    // Order matters: code blocks, then inline-code/math, then regular text.
    queryWithin(root, adapter.codeBlock).forEach(evaluateCode);
    queryWithin(root, adapter.ltr).forEach(maybeApplyLtr);
    queryWithin(root, adapter.rtlText).forEach(evaluate);
  }

  // --- observer ------------------------------------------------------------
  var observer = null;
  var debounceTimer = null;

  function scheduleProcess() {
    if (debounceTimer !== null) return;
    debounceTimer = setTimeout(function () {
      debounceTimer = null;
      processRoot(document.body);
    }, 150);
  }

  function revertAll() {
    var marked = document.querySelectorAll("[data-claude-rtl]");
    for (var i = 0; i < marked.length; i++) {
      restore(marked[i]);
    }
  }

  // --- start / stop --------------------------------------------------------
  function start() {
    document.documentElement.setAttribute("data-claude-rtl-enabled", "");
    processRoot(document.body);
    if (!observer) {
      observer = new MutationObserver(scheduleProcess);
    }
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  function stop() {
    if (observer) observer.disconnect();
    if (debounceTimer !== null) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    document.documentElement.removeAttribute("data-claude-rtl-enabled");
    revertAll();
  }

  // --- init ----------------------------------------------------------------
  function init() {
    try {
      chrome.storage.sync.get({ enabled: true }, function (cfg) {
        if (cfg && cfg.enabled) start();
      });
      chrome.storage.onChanged.addListener(function (changes, area) {
        if (area !== "sync" || !changes.enabled) return;
        if (changes.enabled.newValue) {
          start();
        } else {
          stop();
        }
      });
    } catch (e) {
      // chrome.storage unavailable: fail silently, leave page untouched.
    }
  }

  if (document.body) {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  }
})();
