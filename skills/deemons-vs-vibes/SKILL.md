---
name: deemons-vs-vibes
description: >-
  Unified visual, GenUI, mobile/web UX, and product-copy anti-slop system.
  Fuses design-unslop hard gates, design-craft optical/motion standards,
  unslop-anything auditing (49-rule detect.js), and UX rhetoric rules on a
  Multi-Surface Router and 3-Tier Slop-Cluster Engine.
  Commands: build, review, treat, style <name>, scan, copy.
  (Leave sepia standalone for long-form fiction and journalism.)
argument-hint: "[build|review|treat|style <name>|scan|copy] [path]"
---

# deemons-vs-vibes

Anti-slop system for product UI, GenUI apps, dashboards, marketing sites, mobile apps, and UX/dev copy.
Uses a 7-Surface Router, 3-Tier Slop-Cluster Engine, Playbooks (`PB-01`..`PB-06`), and a `0-100` Scorecard.

`<skill-dir>` = folder containing this file.

## 0. Precedence & Floor

1. **Utility & Truthfulness Win**: Never delete receipts, prices, tracking links, keyboard nav, autofill, focus rings, or error recovery. Never invent stats, metrics, testimonials, or logos.
2. **Hard Gate Supremacy**: Tier-1 bans override all templates and UI library defaults. Lift one ban only on explicit user opt-in naming the exact item (`deemons-vs-vibes-allow: <id>`).
3. **Prose Boundary**: Handle product UI, landing pages, CTAs, errors, release notes, and dev/UX copy. Route long-form fiction or journalism to standalone `sepia`.
4. **Honest Reporting**: State exact checks run and checks not run (example: static review = "not profiled").

---

## 1. Commands

| Command | Action | Stops After |
| :--- | :--- | :--- |
| `build` | Build UI, GenUI, or copy using Pre-Flight Gate + Surface Playbook. | Verified code + Scorecard |
| `review [target]` | Audit without editing. Run `detect.js`, score 6 axes, list vetoes and clusters. | Report + score |
| `treat [target]` | Diagnose, agree scope (`heavy`/`light`/`healthy`), fix tokens/components/screens, verify. | Verified before/after fixes |
| `style <name> [target]` | Run `treat` in `material-you`, `ios-native`, `monochrome`, or `editorial`. | Verified styled fixes |
| `scan [path]` | Run `node <skill-dir>/scripts/detect.js <path> --json` and triage hits. | Triaged hit list |
| `copy [target]` | Run two-stage copy audit and minimal refactor (`PB-06` + `references/copy-and-rhetoric.md`). | Defect list + rewrite |

---

## 2. 6-Line Pre-Flight Gate (Before First UI Edit)

Write these 6 lines in notes or reply before editing UI files:
1. **Surface**: `SAAS-APP` / `MARKETING` / `EDITORIAL` / `GENUI-AGENT` / `AUTH-FORMS` / `MOBILE` / `UX-COPY`.
2. **Palette**: One neutral `oklch` ramp (name off-white and ink) + one accent. Never purple-on-black or pure `#fff` page bg.
3. **Type**: Non-banned face(s) tied to brief, rationale, and exact weights (`<= 2` weights per component).
4. **Radius & Spacing**: Explicit scale (`4/8/12/16/pill`). Enforce `r_in = max(0, r_out - pad)` and `gap_inter >= 2 * gap_intra`.
5. **Motion**: Tokenized durations/curves (`--ease-out`/`--ease-in`/`--ease-in-out`), compositor-only props, `prefers-reduced-motion` plan.
6. **Color Space**: `oklch` tokens (hex only for brand imports).

---

## 3. 7-Surface Router

Match task to surface before choosing layout, color, motion, or copy rules. Load only needed `references/` files.

| Task Signal | Surface Profile | Playbooks & References |
| :--- | :--- | :--- |
| Dashboard, admin, analytics, settings, workspace | **`SURFACE: SAAS-APP`** | `PB-01` + `PB-05` + [craft-and-diffs.md](./references/craft-and-diffs.md) + [web.md](./references/platforms/web.md) |
| Landing page, pricing, waitlist, showcase | **`SURFACE: MARKETING`** | `PB-05` + `PB-06` + `Tier-2 Cluster Check` + [craft-and-diffs.md](./references/craft-and-diffs.md) |
| Editorial site, studio portfolio, storefront | **`SURFACE: EDITORIAL`** | Allow domain gradients + tiled PNG grain + `PB-04`. Enforce Utility Floor + `ClusterScore < 2` |
| AI chat, copilot, research or tool-calling agent | **`SURFACE: GENUI-AGENT`** | `PB-02` + `PB-05` + [craft-and-diffs.md](./references/craft-and-diffs.md) |
| Login, signup, onboarding, password, checkout | **`SURFACE: AUTH-FORMS`** | `PB-03` + `PB-04` + [craft-and-diffs.md](./references/craft-and-diffs.md) |
| Mobile web or native (`<= 430px`, iOS/Android/RN/Flutter) | **`SURFACE: MOBILE`** | `PB-05` + `4-Question Phone Gate` + [ios.md](./references/platforms/ios.md) / [android.md](./references/platforms/android.md) / [stacks.md](./references/platforms/stacks.md) |
| Headlines, hero copy, CTAs, errors, release notes | **`SURFACE: UX-COPY`** | `PB-06` + [copy-and-rhetoric.md](./references/copy-and-rhetoric.md) |

---

## 4. 3-Tier Slop-Cluster Engine

### Tier 1: Hard Universal Bans (Instant Veto, Score Cap = `59/100`)
Reject on ANY surface:
1. **Banned Fonts**: Geist, Space Grotesk, Bricolage Grotesque, Instrument Sans, Instrument Serif, JetBrains Mono, Space Mono, Inter, Roboto, Arial, Fraunces, Playfair Display (all variants/fallbacks). Do not default to Poppins, Montserrat, DM Sans, Plus Jakarta Sans, or Outfit without brief reason.
2. **Banned Surfaces & Chrome**: Gradient text (`bg-clip-text text-transparent`), pure `#fff` page bg, glassmorphism (`backdrop-filter: blur`), radial glow orbs, dot grids, `corner-shape: squircle`, colored `border-left` or `border-top` stripes (`>= 2px`), uniform `rounded-2xl` everywhere, `> 32px` blob card radii on non-pills, purple-on-black defaults, shadows on every card.
3. **Banned Icons & Copy**: `lucide-*` icons (use Phosphor, Tabler, Heroicons, or custom SVG; one set only), emojis as icons, sparkle glyphs, checkmark feature bullets, U+2014 em-dashes, stray CJK/foreign LLM token leaks in non-CJK copy, crude inline SVG mascots.
4. **Truthfulness & Ship Vetoes**: Unverified or subjective stats (`+347% More clarity`, fake `99.99%` / `10,000+` counters), default globe favicon, `Create Next App` / `Vite + React` title, missing `og:image`, broken iframes, `example.com` / `555-` placeholders, missing Privacy/Terms on data-collecting sites.
5. **Accessibility & Layout Vetoes**: `< 4.5:1` body contrast (`>= 3:1` large), `font-weight < 400` on `<= 16px` text, missing `:focus-visible`, clickable `div`/`span` buttons, disabled pinch-zoom, horizontal overflow at `375px`, scroll-fade traps stuck at `opacity: 0`, red validation errors before user input.

### Tier 2: Co-Occurrence Cluster Engine (Legal Alone; REJECT if `ClusterScore >= 2`)
Each signal = `+1` in the same section/viewport. `ClusterScore >= 2` deducts `-15 pts`.

| Cluster Family | Signals (`+1` each in same section/viewport) | Threshold Action |
| :--- | :--- | :--- |
| **`CLUSTER-A`: Editorial Slop** | (a) Cream hex `#F4F1EA` / `#F9F6EE` / `#F5EAD8` / `#EDE4D0`; (b) Single italic word in display serif H1; (c) Small uppercase eyebrow (`THE GAP`, `HOW IT WORKS`, `// ...`); (d) Interpunct bar (`A · B · C · D`); (e) Trailing period on display H1; (f) Decorative numbering (`01/02/03`, `i./ii./iii.`); (g) `"quiet"` or `"real"` in H1; (h) Bayer / 1-bit pixel dithering. | `Score >= 2` -> Strip weakest signals until `<= 1`. Anchor identity to real product UI/data. |
| **`CLUSTER-B`: SaaS / DevTool Slop** | (a) `→` or `↗` arrows on `>= 2` buttons; (b) Nested card-in-card borders; (c) Uniform 3-card icon row; (d) Release pill above H1 (`NEW` / `v2.4 ... ->`); (e) Two-word staccato H1 (`One gateway. Every agent.`); (f) Mid-paragraph dimmed text (~40% opacity); (g) Cursor border beams; (h) Scroll fade-up on every section. | `Score >= 2` -> Flatten nested borders to spacing (`gap_inter >= 2 * gap_intra`). Strip internal CTA arrows. Show live product trace/UI. |
| **`CLUSTER-C`: Rhetoric Copy Slop** *(per 150 words)* | (a) Chiasmus (`A B, then B A`); (b) Asyndetic tricolon (`X. Y. Z.` without `"and"`); (c) Parataxis stack (`>= 3` consecutive 1-5 word unlinked lines); (d) Trailing `, [verb]-ing ...` gloss; (e) Negative parallelism (`It's not X, it's Y`). | `Score >= 2` -> Rewrite via `PB-06`. Keep concrete nouns/numbers. Restore causal links (`because`, `so`). |

### Tier 3: Context-Conditioned Rules
- **Viewport Height**: Use `min-height: 100svh` on marketing heroes (stops mobile bar jump). Use `height: 100dvh` ONLY on fixed full-screen app shells (chat, editors).
- **Asymmetric Layouts vs Bento Ban**: Never build filler bento grids. Use asymmetric 2-column layout (`1fr` hero + 2 stacked tiles) ONLY when one primary feature has higher value and shows real UI.
- **Gradients & Grain**: Keep dashboards, forms, and dense reading flat (`oklch` neutral). Allow domain gradients + tiled `128x128` PNG grain ONLY on marketing heroes, editorial covers, or empty states that move to an outer border when reading starts.
- **Greetings**: Delete `Welcome back` banners on utility dashboards. Allow one quiet greeting line on personal onboarding only if it displaces zero actions.
- **Motion Delight**: Gate heavy motion (fly-throughs, 3D tilt) behind `@media (prefers-reduced-motion: no-preference)` and first-session triggers.

### Model-Fingerprint Counter-Steering
- **Claude**: Hunt `->` button arrows, `border-left` bars, `"quiet"`, `#F4F1EA` cream + serif clusters, `"Not X, it's Y"`.
- **GPT**: Hunt `↗` internal button arrows, two-word staccato headlines, exclamation marks.
- **Gemini**: Hunt nested bordered cards, heavy chrome, decorative architecture diagrams.

---

## 5. Playbooks (`PB-01`..`PB-06`)

### `PB-01`: Monochrome Dashboard Teardown (`SURFACE: SAAS-APP`)
1. **Strip to Monochrome**: Remove rainbow/purple themes, `AI-POWERED` banners, sidebar upsells, and chat FABs.
2. **Normalize Grid**: Use one grid gap token (`16px`) and symmetric header padding (`8px/8px`).
3. **One Home per Metric**: Delete top KPI rows whose numbers already live in charts or account cards.
4. **Collapse Sparse Nav**: If top-level destinations `<= 5`, replace left sidebar with compact top nav.
5. **Upgrade Charts**: Replace decorative donuts with left-aligned category lists or 2x2 trend grids with `% vs last month` baselines.
6. **Co-Locate Actions**: Put object actions (`Deposit`, `Withdraw`, `Transfer`) inside their card. Keep global actions top-right with time scope.
7. **Re-Apply One Accent**: Apply brand color to 1-2 hero modules only. Use real entity logos.

### `PB-02`: Zero-CLS Agentic / GenUI (`SURFACE: GENUI-AGENT`)
1. **Domain Empty State**: Delete `AI Assistant` header, sparkle avatar, `Online` dot, and `"How can I help you today?"`. Render domain H1 + 3 clickable starter pills + domain composer.
2. **Preserve Contrast**: Move empty-state shader to an outer border once messages start. Keep prose/charts on a flat neutral card.
3. **Authentic `Labor Illusion`**: Stream status labels bound to real backend tool calls. Never fake steps.
4. **Zero-CLS Streaming**: Pre-allocate paragraph/widget height before token fade-in. Keep active Stop `■` button while streaming.
5. **`Origin-Aware` Citations**: Attach inline `[1]`/`[2]` pills opening provenance cards citing exact records or sources.
6. **Bidirectional `Brushing and Linking`**: Link underlined quantitative claims to chart series (hover + click/tap).
7. **Inline `HITL` + Optimistic `Undo`**: Pre-check conflicts, show inline confirm (`Not now` ghost + primary confirm), mutate optimistically, keep live `Undo` button.

### `PB-03`: Tactile Auth & Password Creation (`SURFACE: AUTH-FORMS`)
1. **Email-First Disclosure**: Show brand, single `Email` input (`autocomplete="username"`), `Continue` CTA, and quiet `Sign up` link. Disclose `Password` (+ inline `Forgot?`) after email lookup so SSO/passkey users skip passwords.
2. **Inset Floating Labels**: Animate label inside top-left of input on focus or value.
3. **`Reward Early, Punish Late`**: Delete `Confirm Password`, emojis, and `Weak` panic banners. Never show red errors before typing. Derive helper copy and disabled state from one schema.
4. **Strong-Password Chip**: Offer inline `Use a strong password` generating 3 hyphenated chunks (`4tdp-a3cV-Uqr2`) in `tabular-nums slashed-zero` + Copy button.
5. **`Closure` Meter + `Continuity` Reveal**: Trace SVG rounded-rect stroke around input border + explicit text copy (WCAG 1.4.1). Use fixed-width monospace for bullets and plaintext for zero shift on toggle.
6. **Inline Commit**: Morph CTA in-place (`Log in` -> spinner -> `✓`) at fixed width. Keep email editable on error.

### `PB-04`: Direct Manipulation & Physics (`SURFACE: AUTH-FORMS`, `EDITORIAL`)
1. **Tick Rulers**: Replace dead sliders with draggable multi-tier tick rulers (`1`/`5`/`10` heights), edge `mask-image` fades, and split readouts. Add keyboard/ARIA parity (`role="slider"`, Arrow keys).
2. **Odometer Diffing**: Roll only changed digits inside fixed-width `tabular-nums` cells.
3. **Inertial Release**: Track pointer 1:1 (`transition: none`, `setPointerCapture`), decay velocity (`v *= 0.92`), snap magnetically to nearest integer tick.
4. **Optimistic Toggles**: Strip boxes/labels from universal icons (heart/bookmark). Use high-chroma fill for active state. Mutate optimistically with rollback on error.
5. **Spatial Double-Tap**: Spawn feedback at exact `(x, y)`. Enforce positive-only activation.

### `PB-05`: Optical, CSS & Ship Polish (ALL UI SURFACES)
1. **Alignment & Spacing**: `<= 2-3` vertical left axes per card/view; symmetric header padding; `gap_inter >= 2 * gap_intra`; negative-bleed nav (`-mx-3 px-3`).
2. **Typography**: Semantic `&nbsp;` breaks (`over&nbsp;$50`); `<= 2` weights/component; `>= 400` on `<= 16px`; `slashed-zero` on codes/OTPs; hanging punctuation on quotes; left-align `>= 3` line paragraphs; `overflow-wrap: anywhere` on dynamic strings.
3. **Color & Compositing**: One neutral hue; eased multi-stop cubic photo scrims; `isolation: isolate` on fading stacks; hue-tinted `oklch` shadows on colored surfaces.
4. **Viewport & Optical**: `100svh` marketing heroes; `+0.08em` X-nudge on play triangles; compositor-only animations (`>= 60fps`); `prefers-reduced-motion` parity.
5. **Ship Checks**: Custom favicon, branded `<title>`, meta description, `og:image`, zero broken iframes, zero placeholders, keyboard control, Privacy + Terms links.

### `PB-06`: UX-Copy Anti-Slop Compiler (`SURFACE: UX-COPY`)
1. **Two-Stage Protocol**: Output quoted defect list first. Apply minimal edits (`74%` replace / `18%` delete / `8%` insert). Never paraphrase blindly.
2. **Pattern Scan**: Flag Chiasmus, Asyndetic Tricolon, Parataxis stacks, `, [verb]-ing` tails, Negative Parallelism, `"quiet"`/`"real"`, staccato headlines, fake stats, vague CTAs (`Submit`, `Learn more`), `Oops` errors, and CJK leaks.
3. **Concrete Rewrite**: Use concrete noun + input + outcome. Pair semantic red with urgency words (`Past due` + `Pay now`). Restore causal links (`because`, `so`).

---

## 6. Automated Audit & 0-100 Scorecard

Run the 49-rule scanner before scoring:
```bash
node "<skill-dir>/scripts/detect.js" <source-dirs> --json
```

### Deterministic 0-100 Scorecard
**Ship Gate: `>= 85 / 100` AND zero Tier-1 vetoes AND `ClusterScore < 2` on all 3 clusters.**

| Axis | Max | Pass Criteria | Deductions |
| :--- | :---: | :--- | :--- |
| **1. Functional, Truth & A11y** | `25` | Zero fake stats; real `<button>`/`<a>`; `:focus-visible`; `>= 4.5:1` contrast; WCAG 1.4.1; zero `375px` overflow; keyboard/autofill; utility intact. | `-25` Tier-1 Veto; `-5` minor gap |
| **2. Layout & Optical Craft** | `20` | `<= 2-3` vertical axes; `gap_inter >= 2 * gap_intra`; symmetric padding; concentric radii; negative-bleed nav; centroid nudge; no duplicate KPIs; `100svh` hero. | `-4` geometric miss; `-6` duplicate KPI / pinched radius |
| **3. Type, Color & Surface** | `15` | Zero banned fonts; `<= 2` weights/component; `>= 400` on `<= 16px`; one neutral hue; eased scrims; `isolation: isolate`; hue shadows; `slashed-zero`. | `-15` Tier-1 Veto; `-3` micro-craft miss |
| **4. Motion, State & GenUI** | `15` | `>= 60fps` compositor-only; `prefers-reduced-motion`; optimistic toggles + rollback; zero CLS; `Labor illusion`, citations, inline `HITL` + `Undo`. | `-5` per CLS jump, `opacity: 0` trap, or unconfirmed side effect |
| **5. Copy & Rhetoric** | `15` | Concrete noun+outcome H1; action-verb CTAs; zero CJK leaks; `CLUSTER-C <= 1`; zero `"quiet"`/`"real"`/buzzwords. | `-15` CJK leak; `-5` rhetoric/lexical hit |
| **6. Ship, Meta & Legal** | `10` | Custom favicon; branded `<title>`/`og:image`; zero broken iframes; zero placeholders; Privacy + Terms links. | `-10` Tier-1 Veto |

- **Cluster Penalty**: `-15 pts` per cluster (`CLUSTER-A`, `CLUSTER-B`, `CLUSTER-C`) with `ClusterScore >= 2`.
- **4-Question Mobile Gate (`375px`)**: (1) Left edges on `<= 2-3` axes? (2) `gap_inter >= 2 * gap_intra`? (3) One clear focal point? (4) Single-line, high-contrast primary CTA?
