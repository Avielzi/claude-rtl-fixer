# Claude RTL Chat Fixer

Fixes right-to-left (Hebrew/Arabic/Persian/Yiddish) text rendering in Claude chats, per-element, without touching page layout.

> Built for power users, developers, and teams who actually work in RTL every day.

---

## Why this project exists

Most AI tools were designed for left‑to‑right languages. When you paste or generate Hebrew/Arabic text, you often get:

- Reversed character order
- Mixed RTL/LTR text that becomes unreadable
- Broken punctuation and bullet alignment
- Extra manual work just to “fix” the output

**Claude RTL Fixer** removes that friction by automatically detecting and correcting RTL issues in‑place, so you can focus on content instead of fighting the editor.

---

## Highlights

- **One‑click RTL fix** – Toggle once and keep writing; no more manual copy/flip/paste flows.
- **Safe by design** – Applies RTL fixes only where needed, preserving Markdown, code blocks, and punctuation.
- **AI‑tool aware** – Optimized for Claude UI, but designed to work with other web‑based AI tools as well.
- **Zero‑config** – No external services, API keys, or accounts required.
- **Reusable core** – RTL‑fixing logic is implemented as a standalone module that can be reused in other projects.

---

## Demo

_(Add a short GIF or screenshots here)_

- `before`: Hebrew/Arabic output appears reversed or misaligned.
- `after`: Clean, properly aligned RTL text you can read and share immediately.

---

## Quick start

> **Prerequisites:** Modern Chromium‑based browser (Chrome, Edge, Brave, etc.).

### 1. Install

Choose one of the following:

- **Browser extension** (recommended)  
  - Install from: `[Chrome Web Store / direct link]`
- **Manual / dev install**
  ```bash
  git clone https://github.com/<your-username>/claude-rtl-fixer.git
  cd claude-rtl-fixer
  # Load as an unpacked extension from the /extension directory
  ```

### 2. Use

1. Open Claude in your browser.
2. Toggle the **Claude RTL Fixer** switch in the extension popup.
3. Start typing or pasting Hebrew/Arabic text.
4. The text is automatically normalized and aligned; no extra steps required.

---

## How it works (architecture)

Claude RTL Fixer is built as a small, composable browser extension:

- **Content script** – Injected into the Claude page, observes relevant text containers and user input.
- **Core RTL engine** – Pure TypeScript module that:
  - Detects RTL vs LTR segments
  - Normalizes characters and directionality
  - Preserves Markdown, code fences, and inline code spans
- **UI layer** – Lightweight panel/toggle for enabling/disabling the fixer and showing status.
- **Configuration** – Simple JSON‑based settings for per‑site behavior and future integrations.

This split makes it easy to:

- Reuse the RTL engine in other tools (e.g., editor plugins, CLIs).
- Extend support to additional AI UIs without rewriting the logic.
- Test the core behavior in isolation.

---

## Tech stack

- **Language:** TypeScript
- **Runtime:** Browser extension (Manifest V3)
- **UI:** Lightweight HTML/CSS/TypeScript (no heavy framework)
- **Tooling:** ESLint, Prettier, `pnpm` / `npm` scripts for build and packaging
- **Tests:** Unit tests for RTL edge cases (mixed Hebrew/English, punctuation, lists, code blocks)

---

## Professional impact

Even as a small utility, Claude RTL Fixer demonstrates:

- **Problem discovery** – Identifying a real productivity gap for RTL users of AI tools.
- **Product thinking** – Turning a recurring annoyance into a frictionless, one‑click solution.
- **System design** – Designing a clean separation between UI, content script, and core logic.
- **Developer experience** – Shipping something that installs fast, works reliably, and requires almost no configuration.

For teams that work in Hebrew/Arabic or support RTL customers, this tool can:

- Reduce copy‑editing time for AI‑generated content
- Improve internal UX for support, content, and marketing teams
- Serve as a template for further AI‑adjacent productivity tools

---

## My role

This project was designed and implemented end‑to‑end by **Aviel Zissu**:

- Requirements, UX, and product decisions
- Extension architecture and RTL engine design
- Implementation, testing, and packaging
- Documentation and release automation

It reflects my focus on:

- Building production‑grade developer/knowledge‑worker tools around AI
- Handling messy real‑world text/RTL edge cases
- Keeping solutions small, composable, and infrastructure‑ready

---

## Roadmap

- [ ] First‑class support for additional AI tools (e.g., Gemini, local LLM UIs)
- [ ] Settings per site and per chat type (prompt vs. output)
- [ ] Exportable RTL engine as an npm package
- [ ] VS Code / editor integration for mixed RTL/LTR content
- [ ] Telemetry‑free, opt‑in anonymized metrics to improve heuristics

---

## Contributing

Contributions, bug reports, and feature ideas are welcome.

1. Fork the repo
2. Create a feature branch
3. Open a pull request with a clear description and screenshots where relevant

For larger changes, please open an issue first to discuss direction and design.

---

## License

`MIT` – see [`LICENSE`](./LICENSE) for details.

## References

[1] [utrechtuniversity.github](https://utrechtuniversity.github.io/workshop-computational-reproducibility/chapters/readme-files.html)
[2] [github](https://github.com/banesullivan/README)
