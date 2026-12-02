# Antigravity (`agy`) Skills Playbook

A practical guide to the plugins installed in `~/.gemini/config/plugins/` and which skills to load before starting a coding project.

---

## 1. Installed Plugins Overview

| Plugin | Location | Skills | Purpose |
| :--- | :--- | :--- | :--- |
| **ponytail** | `~/.gemini/config/plugins/ponytail` | `ponytail`, `ponytail-audit`, `ponytail-debt`, `ponytail-gain`, `ponytail-help`, `ponytail-review` | Keep code minimal, avoid bloat/over-engineering, and run focused code/repo reviews |
| **ui-ux-pro-max** | `~/.gemini/config/plugins/ui-ux-pro-max` | `ui-ux-pro-max`, `ui-styling`, `design-system`, `design`, `brand`, `banner-design`, `slides` | UI/UX architecture, accessible styling, design tokens, and visual assets |
| **talk-to-anyone** | `~/.gemini/config/plugins/talk-to-anyone` | `coach`, `coach-list`, `coach-switch`, `coach-refresh`, `coach-end` | Turn any public figure into a research-backed personal coach persona |

---

## 2. How to Use Each Plugin

### A. Ponytail (Code Discipline & Reviews)
- **Activate:** Say `"use ponytail"` or run `/ponytail` (levels: `/ponytail lite`, `/ponytail full` [default], `/ponytail ultra`).
- **Turn off:** Say `"stop ponytail"` or `"normal mode"`.
- **When to use each skill:**
  - `/ponytail` — During active coding so the agent writes the smallest complete change with no unrequested abstractions.
  - `/ponytail-review` — Before committing or merging; checks logic, safety, edge cases, and bloat against connected code.
  - `/ponytail-audit` — On an existing codebase to find bugs, slow paths, missing tests, and dead code to delete.
  - `/ponytail-debt` — Lists any `shortcut:` comments left in the codebase.
  - `/ponytail-help` — Quick reference of levels and commands.

### B. UI/UX Pro Max (Frontend & Design)
- **Activate:** Mention the skill name or describe a UI/design task (e.g., *"use ui-ux-pro-max to design the todo page"*).
- **When to use each skill:**
  - `ui-ux-pro-max` — First stop for layout, typography, color palettes, responsive rules, and UX checks.
  - `ui-styling` — Implementing clean, accessible UIs (Tailwind, shadcn/ui, dark mode, responsive components).
  - `design-system` — Creating consistent CSS variables/design tokens and component specs across a multi-page app.
  - `brand` / `design` / `banner-design` / `slides` — Branding, logos, banners, or HTML presentations.

### C. Talk to Anyone (Mentor / Brainstorming)
- **Commands** (explicitly invoked with `/` since `disable-model-invocation: true` is set):
  - `/coach <name>` — Researches the person and speaks as them for the session (e.g., `/coach Paul Graham` or `/coach Dieter Rams`).
  - `/coach-list` — Shows cached personas on this machine.
  - `/coach-switch <name>` — Switches to another persona.
  - `/coach-refresh <name>` — Rebuilds a cached persona from fresh research.
  - `/coach-end` — Ends the persona session and returns to normal mode.

---

## 3. Most Important Skills to Load Before Starting a Coding Project

You don't need to load everything at once—Antigravity uses **progressive disclosure** so extra skills don't bloat your context window. Load only what matches the project phase:

1. **`ponytail` (Always-recommended baseline for coding)**
   - **Why:** Prevents over-engineering, unused abstractions, and bloated diffs from the very first file.
   - **How:** Run `/ponytail` (or `/ponytail ultra` if you want the agent to push back on unnecessary scope before writing code).
2. **`ui-ux-pro-max` + `ui-styling` (For any web/app frontend project)**
   - **Why:** Gives you grounded typography, spacing, color contrast, accessibility, and responsive layout patterns instead of generic styling.
   - **Add `design-system`** if the project has multiple pages or needs reusable CSS tokens.
3. **`ponytail-review` (Before shipping / after each milestone)**
   - **Why:** Catches logic bugs, missing edge-case checks, and accidental bloat across connected files.
4. **Built-in Antigravity Slash Commands (Workflow multipliers)**
   - `/grill-me` — Align on requirements and resolve design decisions before writing code.
   - `/plan` — Generate a step-by-step plan for multi-file or complex features.

### Recommended Startup Sequence for a New Project
1. **Clarify scope:** `/grill-me` or `/plan`
2. **Set coding discipline:** `/ponytail` (or `/ponytail ultra`)
3. **Build UI (if frontend):** Load `ui-ux-pro-max` (and `ui-styling` / `design-system` as needed)
4. **Verify before finishing:** `/ponytail-review`
