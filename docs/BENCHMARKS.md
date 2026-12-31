# Benchmarks & Methodology

This document reports reproducible, locally verifiable numbers for **`deemons-vs-vibes`** (`scripts/detect.js`). Every metric below is generated directly by running `npm run benchmark` from the repository root.

---

## Test Setup

- **Scanner**: `skills/deemons-vs-vibes/scripts/detect.js` (zero external dependencies, pure Node.js)
- **Active Rules**: 49 static rules across accessibility, ship-readiness, visual craft, layout, and product copy
- **Fixtures**:
  - [`examples/before-slop.tsx`](../examples/before-slop.tsx): 55-line React landing page representing common unedited AI output.
  - [`examples/after-clean.tsx`](../examples/after-clean.tsx): 74-line React landing page rebuilt under `deemons-vs-vibes` constraints.

---

## Measured Results

Run `npm run benchmark` to reproduce this table on your machine:

| Fixture | Total Findings | Critical | Noticeable | Minor | Score (/100) | Scan Time |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `examples/before-slop.tsx` | 21 | 3 | 8 | 10 | **0** | 51.7 ms |
| `examples/after-clean.tsx` | 0 | 0 | 0 | 0 | **100** | 40.6 ms |

### Scoring Formula

The benchmark script computes a deterministic 0-100 score per file:

```text
score = max(0, 100 - (critical * 15) - (noticeable * 8) - (minor * 3))
```

- **Critical (-15 each)**: Ship-blocking defects such as default starter metadata (`Vite + React + TS`, `Create Next App`), stray CJK tokenizer leaks (`weekend导出`), broken iframes, or missing interactive labels.
- **Noticeable (-8 each)**: Structural and legibility issues such as thin small text (`text-xs font-thin`), decorative colored `border-top` stripes, or tracked-out all-caps eyebrow labels.
- **Minor (-3 each)**: Copy and polish tells such as buzzword filler, asyndetic tricolons (`"Fast. Simple. Effortless."`), and oversized card radii (`rounded-[36px]`).

---

## Rules Triggered on `examples/before-slop.tsx`

The 21 findings on the baseline fixture came from 8 distinct rule IDs:

| Rule ID | Severity | What It Caught in `before-slop.tsx` |
| :--- | :--- | :--- |
| `default-meta-og` | Critical | `<title>Vite + React + TS</title>` and `og:title="Create Next App"` |
| `llm-cjk-leak` | Critical | Stray CJK characters (`weekend导出`) attached to Latin copy |
| `thin-small-text` | Noticeable | `text-xs font-thin` and `text-sm font-light` below readable weight (`400`) |
| `border-top-stripe` | Noticeable | Colored `border-t-4 border-purple-500` / `blue-500` / `emerald-500` card accents |
| `tracked-caps-label` | Noticeable | Uppercase `tracking-widest` eyebrow label |
| `buzzword-copy` | Minor | Generic marketing filler (`"seamless"`, `"effortless"`, `"empowering"`) |
| `ai-copy-asyndetic-tricolon` | Minor | Three consecutive 1-2 word sentences (`"Fast. Simple. Effortless."`) |
| `blob-card-radius` | Minor | Extreme `rounded-[36px]` radius on non-pill feature cards |

---

## Honest Limitations

Static analysis is fast (~40-55 ms per file) and deterministic, but it is **not** a complete substitute for visual inspection:

1. **What `detect.js` catches reliably**: Default metadata, tokenizer leaks, banned/weak CSS patterns, accessibility omissions, and repeatable copy tells.
2. **What still requires the agent + human eye**: Visual hierarchy, brand alignment, real contrast over photographic backgrounds, and whether a flow makes sense to an actual user.
3. **Why both layers exist**: `detect.js` acts as a hard floor so obvious defects never slip through, while `SKILL.md` guides the agent's architectural and visual decisions before code is written.
