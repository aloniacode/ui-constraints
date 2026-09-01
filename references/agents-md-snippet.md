# AGENTS.md Snippet

Skill activation relies on semantic matching, which is probabilistic. UI constraints are
expensive to miss — a dropped constraint means a round of manual correction. Keep a short,
unconditionally-loaded summary in your project's `AGENTS.md` so that "should I load it"
becomes a hard instruction rather than a judgement call.

## English

```markdown
## UI changes (always applies)

Before any UI / style / component / layout / icon / motion change, load the `ui-constraints`
skill. Run its `references/self-check.md` checklist before delivering.

Iron rules:
- Reuse existing components and comparable pages in this project. Never design from scratch.
- Do not scale up: a new element must not exceed the largest comparable element on screen.
- Do not introduce new values: spacing, font size, radius, shadow, and color come from tokens.
  Zero hardcoded values.
- One primary action per screen. Settings, toggles, tools, and secondary entries stay subordinate.
- Icons: one library, one size, one stroke width, universally recognizable metaphors.
- Motion: 150-250ms, one easing curve (cubic-bezier(0.4,0,0.2,1)).
```

## 中文版

Use this version if the project's AGENTS.md is written in Chinese.

```markdown
## UI 改动（无条件适用）

任何 UI / 样式 / 组件 / 布局 / 图标 / 动效改动前，先加载 skill `ui-constraints`，
实现完成后执行其 `references/self-check.md` 自检清单，不通过不交付。

铁律：
- 复用现有组件和同项目同款页面优先于新设计，不从零设计。
- 不放大：新元素不超过同页面同类元素的既有最大值。
- 不引入新值：间距、字号、圆角、阴影、色值一律取现有 token，零硬编码。
- 主操作一屏一个；设置、开关、工具、辅助入口一律弱化。
- 图标同库、同尺寸、同线宽，用大众一眼可识别的通用隐喻。
- 动效 150–250ms，缓动统一 cubic-bezier(0.4,0,0.2,1)。
```

## Project values belong here

The skill is project-agnostic and carries no project-specific values. Append this to your
AGENTS.md, below whichever snippet you picked:

```markdown
### UI baseline for this project

- Component library: <!-- e.g. shadcn/ui, Element Plus, in-house -->
- Token location:   <!-- e.g. src/styles/theme.css -->
- Reference page:   <!-- e.g. src/views/system/role/index.vue -->
- Icon library:     <!-- e.g. Lucide, stroke-width 1.5 -->
- Accent color:     <!-- e.g. var(--theme_color) -->
```

This connects the two halves: principles come from the skill, values stay local. Neither side
grows unchecked.
