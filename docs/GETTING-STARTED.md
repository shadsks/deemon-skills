# Getting Started with `deemon skills`

This guide explains what agent skills are, how to install them in under two minutes, and how to use them in plain English without needing to memorize commands.

---

## What Is an Agent Skill?

When you ask an AI coding assistant to build a page, review code, or rewrite product copy, it relies on general training defaults. Those defaults often produce:

- Placeholder titles like `Vite + React + TS` or `Create Next App` left in production files.
- Generic marketing filler (`"Fast. Simple. Effortless."`) instead of explaining what the product actually does.
- Layout bugs on mobile browsers, missing keyboard focus rings, or unreadable thin text.

An **agent skill** is a structured folder containing a `SKILL.md` file, reference sheets, and optional local scripts. When placed in your agent's skills directory, the agent reads the skill automatically when relevant and follows its checklist before telling you the job is done.

---

## Step 1: Choose Your Track

`deemon skills` separates skills into two folders on purpose:

1. **`skills/` (Production)**: Safe for everyday work on Claude Code, Cursor, Codex, Antigravity, and OpenCode. Start with **`deemons-vs-vibes`**.
2. **`experimental/` (Local Uncensored Models Only)**: Research and red-teaming skills meant strictly for local inference setups (Ollama, vLLM, llama.cpp). Do not wire these into cloud coding agents. See [`EXPERIMENTAL-LOCAL-MODELS.md`](EXPERIMENTAL-LOCAL-MODELS.md).

---

## Step 2: Install `deemons-vs-vibes`

### Method A: One-Command Install (Recommended)

If you have Node.js installed, run:

```bash
npx skills add shadsks/deemon-skills --skill deemons-vs-vibes
```

### Method B: Claude Code Marketplace

Inside a Claude Code session, run:

```text
/plugin marketplace add shadsks/deemon-skills
/plugin install deemons-vs-vibes@deemon-skills
```

### Method C: Manual Copy (No CLI Needed)

1. Download or clone the repository:
   ```bash
   git clone https://github.com/shadsks/deemon-skills.git
   ```
2. Copy the `skills/deemons-vs-vibes` folder into your tool's skill folder:
   - **Claude Code**: `~/.claude/skills/deemons-vs-vibes`
   - **Cursor**: `~/.cursor/skills/deemons-vs-vibes`
   - **Codex**: `~/.codex/skills/deemons-vs-vibes`
   - **Antigravity**: `~/.gemini/antigravity/skills/deemons-vs-vibes`
3. Restart your editor or start a new chat session.

---

## Step 3: How to Use It (Plain-English Prompts)

You do not need special syntax. Talk to your agent normally and mention `deemons-vs-vibes` when you want it to run a specific check:

| Goal | What to Type in Chat |
| :--- | :--- |
| **Build a new screen cleanly** | `"Use deemons-vs-vibes to build the billing settings page for our SaaS app."` |
| **Audit an existing page** | `"Run deemons-vs-vibes review on src/app/page.tsx and list what needs fixing."` |
| **Fix issues automatically** | `"Run deemons-vs-vibes treat on src/components/Pricing.tsx."` |
| **Clean up landing page copy** | `"Use deemons-vs-vibes copy to rewrite the hero and feature cards without filler."` |
| **Run the static scanner** | `"Run deemons-vs-vibes scan on src/ and fix every critical finding."` |

---

## Step 4: Run the Scanner Directly (Optional)

You can also run the 49-rule scanner yourself from any terminal without opening an AI agent:

```bash
# Scan your project folder
node skills/deemons-vs-vibes/scripts/detect.js ./path/to/your/project

# See all 49 rules
node skills/deemons-vs-vibes/scripts/detect.js --list-rules

# Output machine-readable JSON (useful for CI pipelines)
node skills/deemons-vs-vibes/scripts/detect.js ./src --json
```

Exit codes:
- `0`: No critical findings.
- `2`: One or more critical findings detected (fails CI cleanly).
