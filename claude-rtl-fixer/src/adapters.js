/* Claude RTL Chat Fixer - adapters.js
 * Pure data. One entry per site. Declared with `var` so content.js can read it
 * in the same isolated world (adapters.js is injected first).
 * Add a new site by pushing another entry with its own hostPattern.
 */
"use strict";

var CLAUDE_RTL_ADAPTERS = [
  {
    name: "Claude",
    // tested against location.hostname
    hostPattern: /(^|\.)claude\.ai$|(^|\.)claude\.site$/,

    // Generic HTML tags only (never site-specific class names) so it survives
    // Claude's class churn. `table` is included so column order flips too,
    // not just the text inside a cell. Role-based fallback covers tables that
    // Claude renders as <div role="table"> instead of a real <table>.
    rtlText: [
      "p", "li", "blockquote",
      "h1", "h2", "h3", "h4", "h5", "h6",
      "table", "caption", "td", "th", "dt", "dd", "summary", "figcaption",
      '[contenteditable="true"]', '[contenteditable=""]', "textarea",
      '[role="table"]', '[role="row"]', '[role="cell"]',
      '[role="columnheader"]', '[role="rowheader"]'
    ].join(", "),

    // Elements that must always stay LTR and isolated: inline code and math
    // only (NOT pre — code blocks are handled by content, per line).
    ltr: [
      "code", "kbd", "samp",
      ".katex", ".katex-display", ".katex-mathml",
      "mjx-container", "math",
      '[class*="katex"]', '[class*="MathJax"]', '[class*="mathjax"]'
    ].join(", "),

    // Code blocks: handled by content (per line), not forced LTR.
    codeBlock: "pre"
  }
];
