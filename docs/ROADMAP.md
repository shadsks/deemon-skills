# Roadmap

`deemon skills` starts with **2 skills** so every published module is tested in real projects before it lands in this repository. New skills are added on a weekly cadence.

---

## Current Roster (v0.1.0)

1. **`skills/deemons-vs-vibes`** (Production): UI, GenUI, tactile auth, and product-copy engineering skill with a 49-rule static scanner.
2. **`experimental/deemons-by-design`** (Experimental / Local Uncensored Models Only): Behavioral design and dark-pattern taxonomy with a 0-100 Manipulation Exposure Index (MEI).

---

## Planned Weekly Additions

Upcoming modules are queued for release over the coming weeks as they finish field testing:

- **Week 2-3**: Product discovery & SaaS teardown skill (structured market validation, pricing architecture, and competitor gap analysis).
- **Week 4+**: Additional workflow, debugging, and verification skills extracted from shad's daily coding setup.

Each new skill must ship with:
1. A concise `SKILL.md` spine (under ~250 lines) with progressive disclosure into `references/`.
2. At least one runnable example or deterministic verification script where applicable.
3. Plain-English usage prompts so non-technical builders can use it without reading the internals.

---

## Graduation Policy (`experimental/` -> `skills/`)

A skill stays in `experimental/` if any of the following apply:
- It is designed exclusively for local uncensored models.
- Its ruleset or scoring rubric is still under active research.
- It has not yet been verified across at least two different agent harnesses.

Skills in `skills/` are considered stable, cloud-agent safe, and backward-compatible across minor updates.
