# ui-constraints

一个 Agent Skill，用于约束生成的 UI 保持**收敛、克制、常规**，并与所在代码库保持一致。

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-SKILL.md-blue)](https://agentskills.io)

[English](./README.md)

## 解决什么问题

Agent 默认倾向产出"有设计感"的东西：放大的标题、高饱和色块、混用的图标库、装饰性渐变、
把营销页布局搬进后台。单看每一处都说得过去，放在一起就与既有页面格格不入——返工成本比
重写还高。

这个 skill 定了相反的默认值：**收敛、克制、常规**，并以 7 条交付前自检收尾。

## 安装

```bash
npx skills add aloniacode/ui-constraints
```

安装到全局（用户级）而非项目级：

```bash
npx skills add aloniacode/ui-constraints -g
```

指定目标 agent：

```bash
npx skills add aloniacode/ui-constraints --agent cursor
```

CLI 会自动检测已安装的 agent。兼容 Claude Code、Cursor、Codex、GitHub Copilot、OpenCode、
Windsurf、Cline、Continue，以及任何读取 `SKILL.md` 的 agent。

> **分发走 GitHub，不是 npm。** `package.json` 仅用于版本元数据，skill 本身从仓库根目录的
> `SKILL.md` 被消费。

## 目录结构

```
ui-constraints/
├── SKILL.md                          # 入口：激活时加载的规则
└── references/
    ├── self-check.md                 # 7 条交付前自检 + 反模式速查表
    └── agents-md-snippet.md          # 可粘贴到项目 AGENTS.md 的摘要片段
```

`SKILL.md` 包含五条铁律、尺寸与间距规则、视觉层级、三级操作表、图标规范、动效规范与明确的
例外条款。细则放在 `references/`，按需读取，不占用常驻上下文。

## 工作流

这个 skill 不只是说"要克制"，而是规定了四步执行流程：

1. **找基准** — 在当前项目里找出最相近的既有页面，对齐它。
2. **确认尺度** — 读项目的 design token。项目 token 优先级高于本 skill 的任何缺省值。
3. **实现** — 复用组件 > 复制同款样式 > 新建。
4. **自检** — 走 `references/self-check.md`，任一条不通过就收敛重做。

前两步是可移植性的关键：skill 不内置任何设计系统，它让 agent 去读你的。

## 建议在 AGENTS.md 中固定

Skill 的激活依赖语义匹配，是概率性的。而 UI 约束属于"漏了就返工"的高代价约束，所以应当在
项目根 AGENTS.md 保留一段无条件加载的摘要：

```markdown
## UI 改动（无条件适用）

任何 UI / 样式 / 组件 / 布局 / 图标 / 动效改动前，先加载 skill `ui-constraints`，
交付前执行其 `references/self-check.md` 自检清单。
```

完整片段（含记录本项目 token、组件库、代表页面的模板）见
[`references/agents-md-snippet.md`](./references/agents-md-snippet.md)。

## 例外

营销页、落地页、品牌展示页明确豁免。"常规"对产品界面是对的默认值，对一个职责就是"被记住"
的页面则是错的默认值。

## 许可证

[MITNC-1.0](./LICENSE)（MIT + NO CLAUDE License）
