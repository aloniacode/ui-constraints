---
name: ui-constraints
description: "Restrained, conventional UI design constraints. Use when writing or modifying any UI: pages, components, CSS, layout and spacing, icons, buttons, forms, modals, drawers, tables, theming and dark mode, motion, empty/loading/error states. Covers visual hierarchy, action tiers, icon metaphors, motion rules, and a pre-delivery self-check. 中文场景同样适用：编写或修改任何界面代码时使用——页面、组件、样式、布局与间距、图标、表单、弹窗与抽屉、表格、主题与暗色模式、动效与状态。"
license: LicenseRef-MITNC-1.0
metadata:
  author: aloniacode
  version: 1.0.0
---

# UI Design Constraints

UI defaults to restrained, conventional, and consistent. Good UI goes unnoticed — it does not
ask to be noticed.

## When to Use

Any work that produces a visible interface: new pages, component development, style
adjustments, icon swaps, layout and spacing, forms / modals / drawers / tables, theming and
dark mode, motion, and empty / loading / error states.

**Not applicable**: marketing pages, landing pages, brand surfaces (see Exemptions).

## Iron Rules

1. **Reuse first** — Prefer the existing component library and the patterns already used on comparable pages in this project. Do not invent, do not redesign.
2. **Do not scale up** — A new element must not exceed the largest existing value among comparable elements on the same screen.
3. **Do not introduce new values** — Spacing, font size, radius, shadow, and color all come from existing tokens. No hardcoded values, no invented in-between steps.
4. **One primary action per screen** — Settings, toggles, tools, and secondary entries stay visually subordinate.
5. **Self-check before delivery** — Run `references/self-check.md`. If any item fails, converge and redo.

## Workflow

1. **Find a baseline** — Locate the most similar existing page in the project, read its implementation, and align to it. Only fall back to this skill's defaults when nothing comparable exists.
2. **Confirm the scale** — Read the project's design tokens / theme variables / component inventory. Project tokens outrank any value in this skill.
3. **Implement** — Reuse a component > copy an existing pattern > build new. New work inherits the existing scale.
4. **Self-check** — Walk `references/self-check.md` item by item.

## Sizing and Spacing

- Never introduce a second scale. Comparable elements on the same screen share the same spacing, font size, radius, and shadow values.
- Choose values from: surface type, information density, platform conventions, usage frequency, visual hierarchy.
- Spacing follows a 4/8 grid. Take the nearest token step; do not invent intermediate values.
- Defaults, used only when the project has no tokens: body 14px / secondary text 12–13px / control height 32–36px / radius 6–8px with a 12px ceiling / border 1px.

## Visual Hierarchy

- Express hierarchy through: position, grouping, whitespace, dividers, slight color differences, hover/active, tooltips, state feedback.
- Avoid: exaggerated sizing, saturated color blocks, large radii, thick borders (>2px), heavy shadows, decorative gradients, and marketing-page layouts — oversized heroes, centered headline plus subhead, stacked cards, illustration decorations, giant CTAs.
- The accent color serves the primary action and key states only.
- Copy is restrained too: no stacked exclamation marks, emoji, or marketing adjectives. Buttons use verb phrases.
- **Restrained does not mean low contrast**: body text must still meet WCAG AA against its background, in both light and dark themes.

## Action Tiers

| Tier | Treatment | Quantity |
|---|---|---|
| Primary | Solid accent button | Usually one per screen |
| Secondary | Outlined or subtle-fill button | A few |
| Tertiary | Icon button or text link (settings, toggles, tools, secondary entries) | Must not compete for attention |

## Icons

- Common actions require universally recognizable metaphors: a mature icon library > system icons > industry-standard symbols. Never invent one just to look different.
- Use one icon library per surface. Keep size (16/20/24), stroke width (1.5 or 2), cap style, and optical weight consistent.
- When a custom icon is genuinely needed, keep the common silhouette, proportions, and semantics, and match the rest of the set.
- Icon-plus-text uses a consistent 4–8px gap. When plain text says it clearly, use plain text.

## Motion and States

- Motion exists only for state feedback and positional continuity: 150–250ms, one easing curve throughout (e.g. `cubic-bezier(0.4,0,0.2,1)`).
- No bouncing, scaling modals, exaggerated travel, or animations that keep asking for attention.
- Empty / loading / error states are restrained too: small, low saturation, short copy. No illustrations, no personification.

## Implementation

- Do not add a new icon library or UI library unless the project genuinely has none.
- Colors map through variables / tokens. Zero hardcoded values.
- Do not add semantically empty DOM wrappers just for styling. Use existing tokens or utilities instead of custom CSS.
- Scope styles (scoped / CSS Modules / CSS variables) so nothing leaks globally.

## Exemptions

These may relax the rules, but the reason must be stated:

- The user explicitly asks for emphasis or a specific style.
- Marketing pages, landing pages, brand surfaces.
- First-run guidance for a new feature, when it is one-off rather than persistent.

## References

- `references/self-check.md` — pre-delivery checklist (7 items) plus an anti-pattern table
- `references/agents-md-snippet.md` — copy-paste summary for the project's AGENTS.md
