# Product, UX & Dev Copy Compiler (`deemons-vs-vibes`)

Load on demand for `UX-COPY` and `MARKETING`.
Scope: Landing pages, headlines, CTAs, empty states, errors, onboarding, release notes, and dev/product prose.
*(Use standalone `sepia` for long-form fiction or journalism.)*

---

## 1. Two-Stage Refactor Protocol
Never paraphrase blindly. Blind paraphrasing strengthens AI fingerprints.
1. **Stage 1 (Diagnose)**: List exact quoted lines and rule IDs (`CHIASMUS`, `TRICOLON`, `PARATAXIS`, `NEG-PARALLEL`, `LEXICAL`, `FAKE-STAT`, `VAGUE-CTA`, `CJK-LEAK`).
2. **Stage 2 (Minimal Surgery)**: Fix item by item (`74%` replace / `18%` delete / `8%` insert). Run the deletion test: if removing a word loses zero concrete facts, delete it.

---

## 2. Calibration Guardrails
- **Match product register**: Do not overshoot into forced slang or robotic dryness.
- **Never invent specifics**: Source every number, benchmark, timestamp, or quote. Otherwise write `[TODO: real metric]`.
- **Protect quotes**: Never edit direct customer quotes, legal text, or protected ranges.
- **Check whitelists**: Clean grammar, formal enterprise/legal tone, and standard labels (`Save`, `Cancel`, `Delete`) are NOT slop.

---

## 3. Rhetoric & Micro-UX Slop (`CLUSTER-C`)
Flag when `>= 2` patterns appear in 150 words (or `>= 1` in a hero H1):

| Pattern ID | Example | Root Cause | Mandatory Fix |
| :--- | :--- | :--- | :--- |
| **`CHIASMUS`** | `"We don't build tools you use; we build tools that use your workflow."` | Synthetic `A B ... B A` symmetry. | State one concrete mechanism directly. |
| **`ASYNDETIC-TRICOLON`** | `"Fast. Simple. Effortless."` | 3 staccato 1-2 word sentences, no `"and"`. | Write one specific claim + proof. |
| **`PARATAXIS-STACK`** | `>= 3` unlinked 1-5 word lines stacked vertically. | Artificial punchy cadence. | Merge with causal links (`because`, `so`, `then`). |
| **`PARTICIPIAL-TAIL`** | `"...streamlining your workflow, empowering teams..."` | Empty `, [verb]-ing` summary tail. | Delete the `-ing` tail. |
| **`NEG-PARALLEL`** | `"It's not just a dashboard, it's a command center."` | Top LLM framing cliché (`Not X, it's Y`). | State what it does (`Track revenue and churn in one table.`). |
| **`UX-LEXICAL`** | `"quiet"`, `"real"`, `"seamless"`, `"effortless"`, `"elevate"`, `"delve"`, `"unlock"`, `"curiosity, meet clarity"` | High-frequency AI marketing filler. | Replace with concrete domain nouns and verbs. |
| **`STACCATO-HERO`** | `"One gateway. Every agent."` / `"Move faster. Think bigger."` | Default 2-sentence slogan template. | Name input, action, and output (`Cited answers from your PDFs.`). |
| **`FAKE-STAT`** | `+347% More clarity`, `99.8% Less busywork`, unverified `10,000+` | Unmeasurable or fabricated metric. | Delete or replace with an audited metric. |
| **`VAGUE-CTA` / `OOPS`** | `Submit`, `Learn more`, `Get started`, `Oops! Something went wrong.` | No expectation or recovery path. | Verb + object (`Save address`); state cause + next step. |
| **`CJK-LEAK`** | Stray CJK characters in English UI (`weekend导出`). | Multilingual tokenizer bleed. | Tier-1 veto; delete immediately. |
