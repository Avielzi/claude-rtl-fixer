<p align="right">
  <a href="README_HE.md">🇮🇱 עברית</a>
</p>

# Claude RTL Chat Fixer

Fixes right-to-left (Hebrew / Arabic / Persian / Yiddish) text rendering in Claude chats, per-element, without touching page layout.

> Built for power users, developers, and teams who work in RTL every day.

---

## Why this project exists

Most AI tools were designed for left-to-right languages. When you paste or generate Hebrew/Arabic text, you often get:

- Reversed character order
- Mixed RTL/LTR text that becomes unreadable
- Broken punctuation and bullet alignment
- Extra manual work just to "fix" the output before sharing

**Claude RTL Fixer** removes that friction — it automatically detects and corrects RTL issues in-place, so you can focus on content instead of fighting the editor.

---

## Highlights

- **One-click RTL fix** — Toggle once and keep writing. No more copy → flip → paste.
- **Safe by design** — Applies fixes only where needed, preserving Markdown, code blocks, and punctuation.
- **AI-tool aware** — Optimized for Claude's UI, with a clean path to support other web-based AI tools.
- **Zero-config** — No external services, API keys, or accounts required.
- **Reusable core** — RTL logic lives in a standalone module that can be dropped into any project.

---

## Demo

| Input | Without RTL Fixer | With RTL Fixer |
|-------|-------------------|----------------|
| `שלום עולם` | Characters reversed — unreadable | Correct RTL rendering ✓ |
| `Hello שלום World` | Mixed direction breaks layout | Proper bidirectional text ✓ |
| `- פריט ראשון` | Bullet drifts to the wrong side | Bullet aligns right ✓ |
| Code block inside Hebrew prose | Code direction flips | Code preserved as LTR ✓ |

> 🎬 Full demo GIF coming soon — to be added before the Chrome Web Store release.

---

## Quick start

> **Prerequisites:** Any modern Chromium-based browser — Chrome, Edge, Brave, etc.

### 1. Install

**Option A — Browser extension** *(coming soon on the Chrome Web Store)*

**Option B — Manual / developer install**

```bash
git clone https://github.com/Avielzi/claude-rtl-fixer.git
cd claude-rtl-fixer/claude-rtl-fixer
```

Then load as an unpacked extension:

1. Go to `chrome://extensions`
2. Enable **Developer mode** (toggle in the top-right corner)
3. Click **Load unpacked** → select the `claude-rtl-fixer` folder

### 2. Use

1. Open [Claude](https://claude.ai) in your browser.
2. Click the extension icon and switch **Claude RTL Fixer** on.
3. Type or paste Hebrew/Arabic text — it renders correctly from that point on.

---

## Architecture

Claude RTL Fixer is a small, composable browser extension built in three clean layers:

| Layer | Responsibility |
|-------|----------------|
| **Content script** | Injected into Claude's page; observes text containers and input events |
| **RTL engine** | Pure TypeScript — detects, normalizes, and fixes directionality per segment |
| **UI layer** | Lightweight enable/disable toggle with status indicator |
| **Config** | JSON-based per-site settings for future integrations |

This separation makes it easy to:
- Reuse the RTL engine in other tools (editor plugins, CLIs, etc.)
- Add support for new AI UIs without touching core logic
- Test RTL behavior in full isolation from any UI

---

## Tech stack

| | |
|---|---|
| Language | TypeScript |
| Runtime | Browser extension (Manifest V3) |
| UI | HTML / CSS / TypeScript — no heavy framework |
| Tooling | ESLint · Prettier · pnpm |
| Tests | Unit tests covering RTL edge cases |

---

## Professional impact

Even as a focused utility, this project demonstrates:

- **Problem discovery** — Identifying a real productivity gap for RTL users of AI tools
- **Product thinking** — Turning a recurring annoyance into a frictionless one-click solution
- **System design** — Clean separation between UI, content script, and core logic
- **Developer experience** — Fast to install, zero configuration, reliable across Claude UI updates

For teams that work in Hebrew/Arabic or serve RTL customers, this tool can:

- Reduce copy-editing time for AI-generated content
- Improve internal UX for support, content, and marketing teams
- Serve as a template for further AI-adjacent productivity tooling

---

## About

Designed and built end-to-end by **[Aviel Zissu](https://github.com/Avielzi)**:

- Requirements, UX, and product decisions
- Extension architecture and RTL engine design
- Implementation, testing, and packaging
- Documentation and release automation

---

## Roadmap

- [ ] First-class support for additional AI tools (Gemini, local LLM UIs)
- [ ] Per-site and per-chat-type settings (prompt input vs. model output)
- [ ] RTL engine as an exportable npm package
- [ ] VS Code / editor integration for mixed RTL/LTR content
- [ ] Opt-in anonymized metrics to improve detection heuristics

---

## Contributing

Contributions, bug reports, and feature ideas are welcome.

1. Fork the repo
2. Create a feature branch
3. Open a pull request — include a clear description and screenshots where relevant

For larger changes, open an issue first to align on direction and design.

---

## License

MIT — see [`LICENSE`](./LICENSE) for details.
