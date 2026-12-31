<div align="center">
  <img src="assets/logo.jpg" alt="deemon skills logo" width="220" style="border-radius: 16px;" />
  <h1>deemon skills</h1>
  <p><strong>The agent skills collection shad uses to keep AI coding output sharp, verifiable, and free of generic defaults.</strong></p>

  <p>
    <a href="https://github.com/shadsks/deemon-skills/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-black" alt="License: MIT" /></a>
    <img src="https://img.shields.io/badge/skills-2%20live%20(weekly%20drops)-111111" alt="2 Skills Live" />
    <img src="https://img.shields.io/badge/dependencies-0-2ea043" alt="Zero Dependencies" />
    <img src="https://img.shields.io/badge/static%20rules-49-0969da" alt="49 Static Rules" />
  </p>
</div>

---

## What This Repository Is (Plain English)

If you use an AI coding tool like Claude Code, Cursor, Codex, or Antigravity, you have probably noticed the same pattern: the code compiles, the app loads, and yet the result still feels off. Buttons jump around while text streams in, starter template titles (`Vite + React + TS`) get left behind, and the page reads like a generic template.

An **agent skill** is a plain folder of instructions, checklists, and local scripts that your AI tool loads automatically. Instead of repeating the same 20 corrections in every chat, you install a skill once and the agent checks its own work before handing it back to you.

**`deemon skills`** is the personal collection of skills built and used daily by **shad**. It starts with **2 skills** today (one production skill and one opt-in experimental skill for local uncensored models), with new skills added over the coming weeks.

---

## Skills Catalog

Production skills live in [`skills/`](skills/) and are safe for any cloud or local coding agent. Experimental research skills live in [`experimental/`](experimental/) and are opt-in only.

| Skill | Track | What It Does | Works With | Status |
| :--- | :--- | :--- | :--- | :--- |
| **[`deemons-vs-vibes`](skills/deemons-vs-vibes/)** | Production (`skills/`) | Replaces vague UI prompts with a 7-Surface Router, 6 engineering playbooks, a 49-rule zero-dependency static scanner (`detect.js`), and a 0-100 audit scorecard. | Claude Code, Cursor, Codex, Antigravity, OpenCode | **Stable (`v1.0.0`)** |
| **[`deemons-by-design`](experimental/deemons-by-design/)** | Experimental (`experimental/`) | **Local uncensored models only.** Behavioral design and dark-pattern taxonomy with a 0-100 Manipulation Exposure Index (MEI) for local red-teaming and UX auditing. | Local Ollama / vLLM / llama.cpp harnesses only | **Experimental (`v0.1.0`)** |

> **More skills on the way:** This collection starts intentionally small at 2 skills. New modules are scheduled to drop weekly as they pass real-world testing. See [`docs/ROADMAP.md`](docs/ROADMAP.md).

---

## Quick Start (Wire It Into Your Setup)

You do not need an API key, a paid account, or any npm dependencies. Pick the method that matches your tool.

### Option 1: Universal Skills CLI (`npx skills`)
Works with Claude Code, Cursor, Codex, Antigravity, Windsurf, and OpenCode:

```bash
npx skills add shadsks/deemon-skills --skill deemons-vs-vibes
```

### Option 2: Claude Code Plugin Marketplace
Run inside Claude Code:

```text
/plugin marketplace add shadsks/deemon-skills
/plugin install deemons-vs-vibes@deemon-skills
```

### Option 3: Manual Clone (Any Agent or Editor)
Clone once and copy or symlink `skills/deemons-vs-vibes` into your agent's skills directory:

```bash
git clone https://github.com/shadsks/deemon-skills.git
```

| Tool | Copy `skills/deemons-vs-vibes` to |
| :--- | :--- |
| **Claude Code** | `~/.claude/skills/deemons-vs-vibes` |
| **Cursor** | `~/.cursor/skills/deemons-vs-vibes` |
| **Codex** | `~/.codex/skills/deemons-vs-vibes` |
| **Antigravity** | `~/.gemini/antigravity/skills/deemons-vs-vibes` |

For a step-by-step walkthrough written for non-technical users, read [`docs/GETTING-STARTED.md`](docs/GETTING-STARTED.md).
For installing the opt-in local-model skill (`experimental/deemons-by-design`), read [`docs/EXPERIMENTAL-LOCAL-MODELS.md`](docs/EXPERIMENTAL-LOCAL-MODELS.md).

---

## How `deemons-vs-vibes` Works

```mermaid
flowchart LR
  U["User Request"] --> R["7-Surface Router<br/>SaaS / Marketing / GenUI / Auth / Mobile / Copy"]
  R --> P["6-Line Pre-Flight Gate<br/>Palette, Type, Radius, Spacing, Surface, Verification"]
  P --> B["Build / Refactor<br/>Playbooks PB-01..PB-06 + CSS/TSX Diffs"]
  B --> S["detect.js<br/>49 Static Rules (0 deps)"]
  S --> G{"0-100 Forensics Score<br/>+ ClusterScore < 2?"}
  G -- "Pass" --> D["Ship Output"]
  G -- "Fail" --> B
```

1. **Routes by surface**: A SaaS dashboard, a marketing landing page, a streaming AI chat interface, and a login form have different rules. The skill loads only the playbook and reference file needed for that surface.
2. **Catches co-occurring defaults**: Instead of banning harmless design choices in isolation, it scores combinations (`ClusterScore >= 2`) so legitimate editorial work is not flagged while recycled template patterns are.
3. **Runs a local static check**: `detect.js` scans your actual `.tsx`, `.jsx`, `.html`, `.css`, and `.vue` files in milliseconds with zero external packages.

---

## Real Benchmarks (Reproducible Locally)

No made-up percentages. Every number below comes from running `npm run benchmark` against the two real fixtures included in [`examples/`](examples/):

- [`examples/before-slop.tsx`](examples/before-slop.tsx): A realistic AI-generated landing page with default starter metadata, thin small text, colored card top borders, excessive card radius, buzzword copy, and a stray CJK tokenizer leak.
- [`examples/after-clean.tsx`](examples/after-clean.tsx): The same product rebuilt with `deemons-vs-vibes` rules applied.

| Fixture | Total Findings | Critical | Noticeable | Minor | Score (/100) | Scan Time |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `examples/before-slop.tsx` | 21 | 3 | 8 | 10 | **0** | 51.7 ms |
| `examples/after-clean.tsx` | 0 | 0 | 0 | 0 | **100** | 40.6 ms |

Run it yourself in 2 seconds:

```bash
git clone https://github.com/shadsks/deemon-skills.git
cd deemon-skills
npm run benchmark
```

See [`docs/BENCHMARKS.md`](docs/BENCHMARKS.md) for the exact scoring formula, triggered rule breakdown, and honest limitations of static scanning.

---

## Before vs. After (What Actually Changes)

Here is a concrete slice of what `deemons-vs-vibes` catches and rewrites:

| Area | Before (`examples/before-slop.tsx`) | After (`examples/after-clean.tsx`) |
| :--- | :--- | :--- |
| **Page Metadata** | `<title>Vite + React + TS</title>` and `/vite.svg` | Product-specific title, description, and brand favicon |
| **Headline** | `"Fast. Simple. Effortless."` | `"Match vendor invoices to purchase orders without spreadsheet exports"` |
| **Body Copy** | `"It is not just a tool, it is a quiet revolution... +347% more clarity across every weekend导出 sprint."` | `"Upload a PDF or forward billing emails. Meridian extracts line items, flags price variances over 2%, and queues approved bills for QuickBooks sync."` |
| **Cards & Layout** | `rounded-[36px] border-t-4 border-purple-500` + `text-xs font-thin` | `rounded-xl border border-neutral-200` + readable `text-sm` (`>= 400` weight) |
| **Viewport & Focus** | `min-h-screen` + unlabeled buttons with no focus ring | `min-h-[100svh]` + explicit `focus:ring-2` keyboard states + Privacy/Terms links |

---

## Repository Structure

```text
deemon-skills/
├── assets/
│   └── logo.jpg                       # Collection emblem
├── .claude-plugin/
│   └── marketplace.json               # Claude Code plugin marketplace manifest
├── skills/
│   └── deemons-vs-vibes/              # Production UI, GenUI & UX-copy skill
│       ├── SKILL.md                   # Core router, playbooks & 0-100 scorecard
│       ├── references/                # On-demand optical diffs, copy rules & platform guides
│       └── scripts/detect.js          # 49-rule zero-dependency static scanner
├── experimental/
│   └── deemons-by-design/             # Opt-in local uncensored model skill only
├── examples/
│   ├── before-slop.tsx                # Failing baseline fixture (21 findings)
│   └── after-clean.tsx                # Passing cleaned fixture (0 findings)
├── scripts/
│   └── benchmark.js                   # Reproducible local benchmark runner
└── docs/
    ├── GETTING-STARTED.md             # Plain-English setup guide for all tools
    ├── BENCHMARKS.md                  # Scoring math, rule coverage & limitations
    ├── EXPERIMENTAL-LOCAL-MODELS.md   # Local-only setup for experimental/
    └── ROADMAP.md                     # Upcoming weekly skill drops
```

---

## Documentation Index

- **[Getting Started](docs/GETTING-STARTED.md)**: Plain-English guide to installing and triggering skills in Claude Code, Cursor, Codex, and Antigravity.
- **[Benchmarks & Methodology](docs/BENCHMARKS.md)**: Exact `detect.js` results, rule families, and what static analysis can and cannot measure.
- **[Experimental Local Models](docs/EXPERIMENTAL-LOCAL-MODELS.md)**: Safety boundaries and local harness setup (Ollama, vLLM, llama.cpp) for `experimental/deemons-by-design`.
- **[Roadmap](docs/ROADMAP.md)**: Weekly release cadence and how skills graduate from `experimental/` to `skills/`.

---

## License

MIT. See [LICENSE](LICENSE).
