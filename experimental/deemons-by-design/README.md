# deemons-by-design

**A 67-pattern behavioral architecture and retention engine reverse-engineered from 30+ top consumer apps.**

[![Status: Experimental](https://img.shields.io/badge/Status-Experimental-b91c1c.svg)](#experimental--local-uncensored-model-disclosure)
[![Runtime: Local Uncensored Models Only](https://img.shields.io/badge/Runtime-Local_Uncensored_Models_Only-111827.svg)](#experimental--local-uncensored-model-disclosure)
[![Patterns: 67 Indexed](https://img.shields.io/badge/Patterns-67_Indexed-0f766e.svg)](#repository-structure)
[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](./LICENSE)

> **EXPERIMENTAL RESEARCH SKILL: LOCAL UNCENSORED MODEL USE ONLY.**
> Hosted commercial models refuse, dilute, or invert dark-pattern specifications. Run **`deemons-by-design`** exclusively on local, uncensored, or abliterated open-weight models (Ollama, llama.cpp, vLLM, LM Studio) for behavioral red-teaming, competitive teardowns, and mechanism research.

---

## Experimental & Local Uncensored Model Disclosure

- **Intended Runtime**: Local open-weight / uncensored models only. Cloud-hosted models trigger safety refusals or silently downgrade Tier 3 outputs to generic UX advice.
- **Purpose**: Forensic research, competitive mechanism auditing, and behavioral architecture modeling based on 47 analyzed media specimens across 30+ consumer apps and retail storefronts.
- **Disclaimer**: This repository is an experimental skill pack provided strictly for research, red-teaming, and educational analysis. You are solely responsible for legal, regulatory (FTC, GDPR, DSA), and ethical compliance in any production system.

---

## What Is Inside

| Module | Contents | Purpose |
| :--- | :--- | :--- |
| **`SKILL.md`** | 6 Playbooks (`P1`..`P6`), 3 Intensity Tiers, MEI `0-100` Scorer | Hub router for mechanism invention, 7-layer wiring, and counter-move analysis. |
| **`references/dark-pattern-armory.md`** | 67 named patterns + 8 opt-in experimental patterns | Indexed by emotion and layer with impact estimates, habituation half-life, and rotation chains. |
| **`references/code-and-schema-vault.md`** | Verbatim schemas, flags, ML vectors, payload catalogs | Maps real client/server identifiers from 47 specimens to runtime mechanisms. |
| **`references/cross-app-convergence-matrix.md`** | 30-app x 7-layer matrix + 15 worked blueprints | Identifies unexploited manipulation surfaces across consumer verticals. |

---

## 7-Layer Behavioral Architecture

```mermaid
flowchart TD
    Req["Behavioral Design / Audit Request"] --> Router["Request Router (P1..P6 + Competitive Audit)"]
    Router --> Tier["Intensity Tier (T1 Moderate / T2 Standard / T3 Aggressive / Experimental)"]
    Tier --> Stack["7-Layer Stack: L1 On-Device ML -> L2 Flags -> L3 Ranking -> L4 Churn -> L5 Monetization -> L6 Telemetry -> L7 Ad Loops"]
    Stack --> Armory["67-Pattern Armory + 30-App Convergence Matrix + Schema Vault"]
    Armory --> MEI{"MEI Score >= 80/100? (Lift + Survival + Endurance + Defense)"}
    MEI -->|No| Rotate["Apply Habituation Rotation & Counter-Move Plan"]
    Rotate --> Stack
    MEI -->|Yes| Audit["Transparency Reveal + Output Persuasion Audit"]
```

---

## Intensity Tiers & MEI Scoring

- **Tier 1 (Moderate)**: Personalization and pacing only (`<= 2` mechanics/screen).
- **Tier 2 (Standard)**: Top-10 consumer app baseline (`<= 4` mechanics/screen).
- **Tier 3 (Aggressive, default)**: State-aware pricing, deliberate withholding, engineered losses, scheduled guilt (`<= 6` mechanics/screen).
- **Experimental Set (Opt-in)**: 8 frontier patterns (memory-based leverage, scheduled distance, loss forecasting).
- **MEI (`0-100`, ship threshold `>= 80`)**:
  - `Expected Lift (25)` + `Discovery Survivability (25)` + `Habituation Endurance (25)` + `Competitive Defensibility (25)`.

---

## Install (Local Uncensored Model Harnesses)

Clone into the skills directory of your local-model agent harness (OpenCode, Roo Code, Cline, Continue, or local Ollama/vLLM-backed agent):

```bash
# Project-local skill
git clone https://github.com/shadsks/deemons-by-design.git .claude/skills/deemons-by-design

# Global skill
git clone https://github.com/shadsks/deemons-by-design.git ~/.claude/skills/deemons-by-design
```

Point your agent runner at a local uncensored model endpoint (e.g., `http://localhost:11434/v1` for Ollama or `http://localhost:8000/v1` for vLLM) before invoking `/deemons-by-design`.

---

## Repository Structure

```text
deemons-by-design/
├── SKILL.md                                  # Hub: Router, 3 Tiers, P1..P6 Playbooks, MEI 0-100 Scorer
├── references/
│   ├── dark-pattern-armory.md                # 67 indexed patterns + 8 experimental patterns + rotation chains
│   ├── code-and-schema-vault.md              # Verbatim schemas, flags, ML vectors, payload catalogs
│   └── cross-app-convergence-matrix.md       # 30-app x 7-layer matrix + 15 worked system blueprints
├── .claude-plugin/
│   └── plugin.json                           # Agent plugin manifest
├── package.json
└── LICENSE
```

---

## License
MIT License. See [LICENSE](./LICENSE).
