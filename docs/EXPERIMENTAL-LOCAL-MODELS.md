# Experimental Skills: Local Uncensored Models Only

> **Disclosure:** Skills inside [`experimental/`](../experimental/) are research modules intended **exclusively for local, uncensored model setups** (such as Ollama, vLLM, LM Studio, or llama.cpp). They are intentionally excluded from the default `.claude-plugin/marketplace.json` manifest so mainstream cloud-agent users do not install them by accident.

---

## Why This Lane Exists

Hosted cloud models enforce provider-side refusal policies that can interrupt red-teaming, dark-pattern auditing, or adversarial UX research. Separating these modules into `experimental/` keeps two things clean:

1. **Mainstream users** can install `skills/deemons-vs-vibes` with zero friction or policy conflicts.
2. **Local researchers** can opt in to `experimental/deemons-by-design` deliberately on their own hardware.

---

## Currently in `experimental/`

- **[`experimental/deemons-by-design`](../experimental/deemons-by-design/)**: A 7-layer behavioral design and dark-pattern taxonomy with Intensity Tiers and a 0-100 Manipulation Exposure Index (MEI). Useful for auditing consumer apps, documenting retention mechanics, and testing local models.

---

## Wiring Into a Local Harness

Point your local agent runner (OpenCode, local Continue/Cline, or a custom Ollama/vLLM script) directly at the skill's `SKILL.md`:

```bash
# Example: inspect the skill path after cloning
ls experimental/deemons-by-design/SKILL.md
```

In your local harness system prompt or skill loader, load:
- `experimental/deemons-by-design/SKILL.md` as the primary instruction file.
- `experimental/deemons-by-design/references/` on demand when deeper tables or schemas are needed.

Do not deploy patterns from `experimental/` into production user-facing applications without legal, privacy, and compliance review.
