# Craft, Tokens & CSS/TSX Diffs (`deemons-vs-vibes`)

Load on demand for `SAAS-APP`, `MARKETING`, `EDITORIAL`, `GENUI-AGENT`, `AUTH-FORMS`, and `MOBILE`.

---

## 1. Token System (`oklch`, Define First)
- **Light Neutral Ramp (one hue `H`, e.g. `95`)**: `page 97.5% 0.006`, `raised 99% 0.004`, `sunken 94% 0.008`, `muted 46% 0.012` (`>= 4.5:1`), `ink 22% 0.015`.
- **Dark Neutral Ramp (`+4L` per step)**: `page 15%`, `raised 19%`, `sunken 12%`, `overlay 23%`, `top 27%`, `muted 72%`, `ink 94%` (chroma `0.010-0.013`).
- **Accent (one hue, never `270-310` default)**: `55% 0.17`, `accent-ink 98% 0.01`.
- **Alpha Borders Only**: `--border` ink `12%`, `--border-strong` `22%` (dark `14%`/`26%`). Never raw `#`/`rgb`/`hsl` borders.
- **Radius Scale**: `--r-1..4`: `4px, 8px, 12px, 16px`, `--r-pill: 9999px`. Enforce `r_in = max(0px, calc(r_out - pad))`.
- **Motion Tokens**: `--dur-press: 100ms`, `fast: 150ms`, `base: 200ms`, `slow: 300ms`, `exit-fast/base/slow: 120/160/240ms`, `stagger-step: 30ms` (`cap: 300ms`). Curves: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in: cubic-bezier(0.5, 0, 0.75, 0)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
- **Reduced Motion**: `press: 0ms`, `fast/base: 100ms`, `slow: 120ms`, `exits: 80/80/100ms`, `stagger: 0`, `shift: 0px`, `scales: 1`, `blur: 0px`.

---

## 2. Optical & Motion Laws
- **Typography**: Reserve bold hover width (`::after` hidden bold copy). Use `text-box: trim-both cap alphabetic` on buttons/badges. Set `text-underline-offset: 0.2em` + `skip-ink: auto`. Use `clamp()` + `text-wrap: balance` on H1s. Use `all-small-caps` on acronyms (`<= 5` letters). Use curly quotes, middle-truncate file names, `hyphens: auto` with `<html lang>`, and `line-clamp` + `min-block-size: Nlh` on cards.
- **Icons**: Use one set only (Phosphor, Tabler, Heroicons, or custom SVG; `lucide` banned). Match stroke to text weight (`400 -> 1.5px`, `500 -> 1.75px`, `600 -> 2px` on 24px grid). White-bg product shots: `mix-blend-mode: multiply` on `--n-sunken` + `isolation: isolate` (light mode).
- **Motion**: Animate compositor-only props (`transform`, `opacity`, `filter`, `clip-path`, `mask-image`). Never `transition: all`. Popovers enter from `scale(0.95)` + `opacity: 0` at trigger `transform-origin`; exits run `0.8x` faster. No ambient bounce; springs `{type:"spring", duration:0.3, bounce:0}`. Overlap A->B states (`popLayout` / grid stack / View Transitions), never `mode="wait"`.
- **Physics**: Track drags 1:1 (`transition: none`, `setPointerCapture`, `touch-action: pan-y`). Rubber band: `offset = sign * (1 - 1/(|x| * 0.55 / d + 1)) * d`. Stretch moving knobs up to `12%` mid-travel.

---

## 3. Before -> After Code Diffs

### 3.1 Hero Height Stability (`100dvh` -> `100svh`)
*Stops vertical jump when mobile address bars collapse.*
```css
/* BEFORE */
.marketing-hero { min-height: 100dvh; }

/* AFTER: reserve 100dvh for fixed app shells only */
.marketing-hero { min-height: 100vh; min-height: 100svh; }
```

### 3.2 Eased Multi-Stop Photo Scrim (Mach Band Fix)
```css
/* BEFORE: hard mid-image cutoff */
.photo-scrim { background: linear-gradient(to bottom, oklch(0% 0 0 / 0.65), transparent); }

/* AFTER: cubic-eased alpha ramp */
.photo-scrim {
  background: linear-gradient(
    to bottom,
    oklch(0% 0 0 / 0.68) 0%,
    oklch(0% 0 0 / 0.48) 28%,
    oklch(0% 0 0 / 0.22) 56%,
    oklch(0% 0 0 / 0.06) 80%,
    oklch(0% 0 0 / 0) 100%
  );
}
```

### 3.3 Group Opacity Isolation
*Fixes alpha bleed in overlapping stacks.*
```css
/* BEFORE */
.avatar-stack > img { opacity: 0.5; }

/* AFTER */
.avatar-stack { isolation: isolate; opacity: 0.5; }
.avatar-stack > img { opacity: 1; }
```

### 3.4 Negative-Bleed Active Nav
*Keeps left text edge aligned across active and inactive rows.*
```css
.nav-list { padding-inline: 12px; }
.nav-item { margin-inline: -12px; padding-inline: 12px; border-radius: var(--r-2); }
```

### 3.5 Hue-Tinted Shadows on Colored Surfaces
*Stops muddy grey shadows on vibrant backgrounds.*
```css
/* BEFORE */
.on-orange-card { box-shadow: 0 12px 28px oklch(0% 0 0 / 0.22); }
/* AFTER: inherit dark saturated surface hue (H=42) */
.on-orange-card { box-shadow: 0 12px 28px oklch(32% 0.14 42 / 0.34); }
```

### 3.6 Slashed Zeros, Hanging Punctuation & Play Centroid
```css
.code-token, .otp-display { font-variant-numeric: tabular-nums slashed-zero; letter-spacing: 0.04em; }

.pull-quote { hanging-punctuation: first last; }
@supports not (hanging-punctuation: first) { .pull-quote { text-indent: -0.42em; } }

/* Play triangle visual center sits at 1/3 from left base */
.play-btn svg { transform: translateX(0.08em); }
```

### 3.7 Semantic Phrase Breaks & Proximity Math
```html
<h2 class="text-balance">Free shipping on all orders over&nbsp;$50</h2>
```
```css
.event-list { display: grid; gap: 24px; } /* inter-group >= 2x intra-group */
.event-item { display: grid; gap: 8px; }
.card-header { padding-block: 8px; }      /* symmetric top/bottom */
```

### 3.8 Tiled Film-Grain Overlay (No SVG Filter Jank)
```css
.hero-backdrop::after {
  content: ""; position: absolute; inset: 0;
  background-image: url("/assets/noise-tile-128.png");
  background-repeat: repeat; opacity: 0.045;
  mix-blend-mode: overlay; pointer-events: none;
}
```

### 3.9 `Closure` Password Meter + `Continuity` Reveal
```tsx
<svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
  <rect
    x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="10"
    fill="none" stroke="var(--strength-color)" strokeWidth="2"
    pathLength={100} strokeDasharray="100" strokeDashoffset={100 - strengthPct}
    className="transition-[stroke-dashoffset,stroke] duration-200 motion-reduce:transition-none"
  />
</svg>
```
```css
.password-input { font-family: var(--font-mono); font-variant-numeric: tabular-nums slashed-zero; letter-spacing: 0.02em; }
```

### 3.10 Zero-CLS Streaming + Brushing & Linking
```tsx
<p style={{ minBlockSize: reservedHeightPx }} className="transition-opacity duration-200">{tokens}</p>

<button
  type="button"
  onMouseEnter={() => setActiveSeries("sat")}
  onMouseLeave={() => setActiveSeries(null)}
  onClick={() => setActiveSeries(s => (s === "sat" ? null : "sat"))}
  className="underline decoration-dotted underline-offset-4"
>
  long Saturday that grows from 11 to 19 km
</button>
```

### 3.11 WCAG 1.4.1 Urgency + Safe String Wrapping
```html
<span class="inline-flex items-center gap-1.5 text-[var(--danger)] font-medium">
  <svg aria-hidden="true">...</svg> Past due (Aug 9)
</span>
<button class="btn-primary whitespace-nowrap">Pay now</button>
<p class="[overflow-wrap:anywhere]">en.wikipedia.org/wiki/Line_wrap_and_word_wrap</p>
```
