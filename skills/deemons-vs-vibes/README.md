# deemons-vs-vibes

**Replace UI vibes with a 49-rule design compiler.**

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](./LICENSE)
[![Rules: 49 Static](https://img.shields.io/badge/Static_Rules-49-0f766e.svg)](#49-rule-zero-dependency-detector)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-111827.svg)](#zero-dependency-cli)
[![Works With](https://img.shields.io/badge/Works_With-Claude_Code_%7C_Cursor_%7C_Codex_%7C_Antigravity-2563eb.svg)](#install)

> Prompting an agent to "make it look clean" causes broken focus rings, fake stats, and recycled templates. **`deemons-vs-vibes`** routes every screen, GenUI stream, and line of copy through optical invariants, cluster scoring, and a pass/fail gate.

---

## What It Fixes

| Failure Mode | Common Agent Output | How `deemons-vs-vibes` Stops It |
| :--- | :--- | :--- |
| **Hard Visual Slop** | Banned fonts, purple-on-black, glassmorphism, radial orbs, dot grids, Lucide sparkles, fake `99.99%` stats | **Tier-1 Hard Vetoes** (caps score at `59/100`) |
| **Editorial Clusters** | Cream hexes (`#F4F1EA`), italic serif word, uppercase eyebrow, interpunct bar (`A · B · C`), `"quiet"`/`"real"` copy | **Tier-2 Cluster Engine** (legal alone; rejected when `ClusterScore >= 2`) |
| **Broken GenUI & Auth** | Jumping streams, fake AI progress bars, unconfirmed tool writes, red pre-failing password inputs | **Playbooks** (`PB-02` Zero-CLS GenUI, `PB-03` Tactile Auth, `PB-04` Direct Manipulation) |
| **Template Leaks** | `Create Next App`, default favicon, `100dvh` hero jumps, broken iframes, CJK token leaks (`weekend导出`) | **49-Rule `detect.js` CLI** (runs locally with zero API calls) |

---

## Architecture (Hub-and-Spoke)

```mermaid
flowchart TD
    In["UI / GenUI / Copy Task"] --> Router["7-Surface Router (SAAS-APP / MARKETING / EDITORIAL / GENUI / AUTH / MOBILE / UX-COPY)"]
    Router --> Gate["6-Line Pre-Flight Gate (Palette, Type, Radius, Spacing, Motion, oklch)"]
    Gate --> PB["Playbooks (PB-01..PB-06) + On-Demand References"]
    PB --> Scan["49-Rule Static Scanner (scripts/detect.js --json)"]
    Scan --> Cluster["Tier-2 Cluster Engine (CLUSTER-A / B / C)"]
    Cluster --> Score{"Score >= 85/100 + Zero Tier-1 Vetoes + ClusterScore < 2?"}
    Score -->|No| Fix["Apply CSS/TSX Diffs & Two-Stage Copy Refactor"]
    Fix --> Scan
    Score -->|Yes| Ship["4-Question 375px Mobile Gate -> Ship"]
```

---

## Install

Clone or copy this folder into your agent skills directory (Claude Code, Antigravity, OpenCode, Cursor, or Codex):

```bash
# Project-local skill
git clone https://github.com/shadsks/deemons-vs-vibes.git .claude/skills/deemons-vs-vibes

# Global skill
git clone https://github.com/shadsks/deemons-vs-vibes.git ~/.claude/skills/deemons-vs-vibes
```

### Zero-Dependency CLI
Run the 49-rule scanner on any web or mobile repo (React, Next.js, Vue, Svelte, SwiftUI, Compose, Flutter, React Native, HTML/CSS):

```bash
node scripts/detect.js ./src
node scripts/detect.js ./src --json
node scripts/detect.js --list-rules
```

Run the demo fixture:

```bash
npm run demo
```

---

## Agent Commands

Invoke `/deemons-vs-vibes` or let the agent auto-route on UI, UX, or copy tasks:

| Command | Action |
| :--- | :--- |
| `/deemons-vs-vibes build` | Build UI, GenUI, or copy with the 6-Line Pre-Flight Gate and Surface Playbook. |
| `/deemons-vs-vibes review [path]` | Audit without editing. Run `detect.js`, score 6 axes (`0-100`), and list vetoes and clusters. |
| `/deemons-vs-vibes treat [path]` | Diagnose, agree scope (`heavy`, `light`, `healthy`), fix tokens/components/screens, and verify. |
| `/deemons-vs-vibes style <name>` | Restyle into `material-you`, `ios-native`, `monochrome`, or `editorial`. Keep brand identity. |
| `/deemons-vs-vibes scan [path]` | Run `detect.js --json` and triage hits only. |
| `/deemons-vs-vibes copy [path]` | Run two-stage copy refactor (defect list first, `74/18/8` replace/delete/insert edits). |

---

## 49-Rule Zero-Dependency Detector

`scripts/detect.js` needs no `npm install`, no network, and no LLM tokens. It combines:
- **33 UX, accessibility, truthfulness, and mobile/web rules**: real controls, focus rings, fake stats, `Oops` errors, vague CTAs, pinch-zoom, slop gradients, hover-only traps.
- **16 ship-readiness, optical-CSS, and rhetoric rules**: `default-favicon`, `default-meta-og`, `border-top-stripe`, `blob-card-radius`, `thin-small-text`, `hero-dvh-jump`, `cursor-beam`, `broken-embed`, `missing-legal-links`, `llm-cjk-leak`, `button-arrow-spam`, `interpunct-chain`, `mid-para-dimming`, `ai-copy-chiasmus`, `ai-copy-asyndetic-tricolon`, `ai-copy-parataxis-stack`.

---

## Repository Structure

```text
deemons-vs-vibes/
├── SKILL.md                        # Hub: Router, 3-Tier Engine, PB-01..PB-06, 0-100 Scorecard
├── scripts/
│   └── detect.js                   # 49-rule zero-dependency static detector CLI
├── references/
│   ├── craft-and-diffs.md          # oklch tokens, optical math, 11 CSS/TSX diffs
│   ├── copy-and-rhetoric.md        # Two-stage copy compiler + rhetoric table
│   └── platforms/                  # Web, iOS, Android, RN/Flutter, Performance, and Styles guides
├── examples/
│   └── demo-slop.tsx               # Sample slop fixture for `npm run demo`
├── .claude-plugin/
│   └── plugin.json                 # Claude Code / agent plugin manifest
├── package.json
└── LICENSE
```

---

## Scope & License
- **`deemons-vs-vibes`** covers product UI, GenUI/agentic apps, mobile/web apps, marketing pages, and UX/dev copy.
- Use standalone `sepia` for long-form fiction or journalism.
- MIT License. See [LICENSE](./LICENSE).
