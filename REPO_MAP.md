# מפת הריפו (REPO_MAP)

> קובץ שנוצר אוטומטית. לא עורכים ידנית. מריצים מחדש:
> `python3 .claude/repo-map/repo_map.py`
> הגרסה ל-Claude: [`repo-map.json`](./repo-map.json). הגלובוס האינטראקטיבי: [`repo-map.html`](./repo-map.html) (מורידים ופותחים בדפדפן).

**15 קבצים, 2 קשרים, 2 הפניות שבורות.**

## תרשים

חץ מלא: קישור Markdown. חץ מקווקו: אזכור נתיב בתוך `backticks`. חץ עבה: import בקוד. צבע לפי `status`: ירוק approved, צהוב experimental, כתום draft, אפור deprecated, לבן בלי סטטוס. החצים שיוצאים מ-`INDEX.md` ומ-`README.md` לא מצוירים כי הם מפנים כמעט לכל קובץ. הם מופיעים בטבלאות וב-JSON.

```mermaid
flowchart LR
  n__gitattributes[".gitattributes"]
  n_README_md["README.md"]
  n_README_HE_md["README_HE.md"]
  subgraph n_dir__claude[".claude/"]
    n__claude_settings_json["settings.json"]
  end
  subgraph n_dir_assets["assets/"]
    n_assets_demo_png["demo.png"]
  end
  subgraph n_dir_claude_rtl_fixer["claude-rtl-fixer/"]
    n_claude_rtl_fixer_manifest_json["manifest.json"]
  end
  subgraph n_dir_claude_rtl_fixer_icons["claude-rtl-fixer/icons/"]
    n_claude_rtl_fixer_icons_icon128_png["icon128.png"]
    n_claude_rtl_fixer_icons_icon16_png["icon16.png"]
    n_claude_rtl_fixer_icons_icon32_png["icon32.png"]
    n_claude_rtl_fixer_icons_icon48_png["icon48.png"]
  end
  subgraph n_dir_claude_rtl_fixer_popup["claude-rtl-fixer/popup/"]
    n_claude_rtl_fixer_popup_popup_html["popup.html"]
    n_claude_rtl_fixer_popup_popup_js["popup.js"]
  end
  subgraph n_dir_claude_rtl_fixer_src["claude-rtl-fixer/src/"]
    n_claude_rtl_fixer_src_adapters_js["adapters.js"]
    n_claude_rtl_fixer_src_content_js["content.js"]
    n_claude_rtl_fixer_src_rtl_css["rtl.css"]
  end
  n_README_HE_md --> n_assets_demo_png
```

## הקבצים המרכזיים

הקבצים שהכי הרבה קבצים אחרים מפנים אליהם.

| קובץ | נכנסים | יוצאים | סטטוס |
|---|---|---|---|
| [`assets/demo.png`](./assets/demo.png) | 2 | 0 | - |

## כל הקבצים

| קובץ | סוג | סטטוס | נכנסים | יוצאים | כותרת |
|---|---|---|---|---|---|
| [`.claude/settings.json`](./.claude/settings.json) | config | - | 0 | 0 |  |
| [`.gitattributes`](./.gitattributes) | asset | - | 0 | 0 |  |
| [`README.md`](./README.md) | doc | - | 0 | 1 | Claude RTL Chat Fixer |
| [`README_HE.md`](./README_HE.md) | doc | - | 0 | 1 | Claude RTL Chat Fixer |
| [`assets/demo.png`](./assets/demo.png) | asset | - | 2 | 0 |  |
| [`claude-rtl-fixer/icons/icon128.png`](./claude-rtl-fixer/icons/icon128.png) | asset | - | 0 | 0 |  |
| [`claude-rtl-fixer/icons/icon16.png`](./claude-rtl-fixer/icons/icon16.png) | asset | - | 0 | 0 |  |
| [`claude-rtl-fixer/icons/icon32.png`](./claude-rtl-fixer/icons/icon32.png) | asset | - | 0 | 0 |  |
| [`claude-rtl-fixer/icons/icon48.png`](./claude-rtl-fixer/icons/icon48.png) | asset | - | 0 | 0 |  |
| [`claude-rtl-fixer/manifest.json`](./claude-rtl-fixer/manifest.json) | config | - | 0 | 0 |  |
| [`claude-rtl-fixer/popup/popup.html`](./claude-rtl-fixer/popup/popup.html) | asset | - | 0 | 0 |  |
| [`claude-rtl-fixer/popup/popup.js`](./claude-rtl-fixer/popup/popup.js) | code | - | 0 | 0 |  |
| [`claude-rtl-fixer/src/adapters.js`](./claude-rtl-fixer/src/adapters.js) | code | - | 0 | 0 |  |
| [`claude-rtl-fixer/src/content.js`](./claude-rtl-fixer/src/content.js) | code | - | 0 | 0 |  |
| [`claude-rtl-fixer/src/rtl.css`](./claude-rtl-fixer/src/rtl.css) | asset | - | 0 | 0 |  |

## בריאות הריפו

### הפניות שבורות

| מקור | הפניה |
|---|---|
| `README.md` | `./LICENSE` |
| `README_HE.md` | `./LICENSE` |

### קבצים ששום קובץ לא מפנה אליהם

- `README.md`
- `README_HE.md`
- `claude-rtl-fixer/popup/popup.js`
- `claude-rtl-fixer/src/adapters.js`
- `claude-rtl-fixer/src/content.js`
