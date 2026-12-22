# ui-constraints

An agent skill that keeps generated UI restrained, conventional, and consistent with the
codebase it lands in.

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-SKILL.md-blue)](https://agentskills.io)

[中文文档](./README.zh-CN.md)

## The problem

Agents default to "designed" output: oversized headings, saturated color blocks, mixed icon
libraries, decorative gradients, marketing-page layouts leaking into admin panels. Each
individual choice looks reasonable; together they read as alien next to the existing screens.
Reviewing that output costs more than writing it.

This skill encodes the opposite default — **converge, restrain, stay conventional** — and ends
with a 7-item self-check that runs before delivery.

## Install

```bash
npx skills add aloniacode/ui-constraints
```

Install globally instead of per-project:

```bash
npx skills add aloniacode/ui-constraints -g
```

Target a specific agent:

```bash
npx skills add aloniacode/ui-constraints --agent cursor
```

The CLI auto-detects installed agents. Compatible with Claude Code, Cursor, Codex, GitHub
Copilot, OpenCode, Windsurf, Cline, Continue, and anything else that reads `SKILL.md`.

> **Distribution runs through GitHub, not npm.** `package.json` exists only for version
> metadata; the skill is consumed from the repository's `SKILL.md` at repo root.

The skill body is written in English for cross-model stability. `README.zh-CN.md` is the
Chinese readme for human readers.

## What's inside

```
ui-constraints/
├── SKILL.md                          # entry point: rules the agent loads on activation
└── references/
    ├── self-check.md                 # 7-item pre-delivery checklist + anti-pattern table
    └── agents-md-snippet.md          # copy-paste summary for the project's AGENTS.md
```

`SKILL.md` holds the five iron rules, sizing and spacing rules, visual hierarchy, a
three-tier action table, icon conventions, motion rules, and explicit exemptions. The details
live in `references/` so the agent only reads them when it needs to.

## How it works

The skill does not just say "be restrained" — it prescribes a workflow:

1. **Find a baseline** — locate the most similar existing page in the project and align to it.
2. **Confirm the scale** — read the project's design tokens. Project tokens outrank any
   default value in this skill.
3. **Implement** — reuse a component > copy an existing pattern > build new.
4. **Self-check** — walk `references/self-check.md`; converge and redo on any failure.

Step 1 and 2 are what make it portable. The skill ships no hardcoded design system; it tells
the agent to read yours.

## Pin it in AGENTS.md

Skill activation depends on semantic matching, which is probabilistic. UI constraints are
expensive to miss — a dropped constraint means a round of manual correction. So keep a short,
unconditionally-loaded summary in your project's `AGENTS.md`:

```markdown
## UI changes (always applies)

Before any UI / style / component / layout / icon / motion change, load the `ui-constraints`
skill. Run its `references/self-check.md` checklist before delivering.
```

The full snippet, including a template for recording your project's tokens, component library,
and reference pages, is in [`references/agents-md-snippet.md`](./references/agents-md-snippet.md).

## Validate locally

```bash
npm run validate
```

A zero-dependency script checks the things that silently break a skill: frontmatter parses,
`name` matches the directory and uses only lowercase letters and hyphens, `description` stays
under 1024 characters, no unknown top-level fields, and every `references/*.md` the body links
to actually exists. Pass `--json` to pipe the result elsewhere.

CI runs the same check on every push and pull request that touches `SKILL.md` or `references/`.
Failures are surfaced as GitHub annotations, so a broken frontmatter shows up on the diff
rather than after someone installs it.

## Exemptions

The skill deliberately steps aside for marketing pages, landing pages, and brand surfaces.
Being conventional is the right default for product UI and the wrong default for a page whose
entire job is to stand out.

## License

[MITNC-1.0](./LICENSE) (MIT + NO CLAUDE License)
