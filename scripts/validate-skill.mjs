#!/usr/bin/env node
/**
 * 校验 SKILL.md 是否符合 Agent Skills 规范。
 *
 * 零依赖，可直接用 node 运行，不产生 npm install 成本。
 * 用法：
 *   node scripts/validate-skill.mjs          终端彩色输出
 *   node scripts/validate-skill.mjs --json   JSON 输出，供其他工具消费
 */

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, basename, resolve } from 'node:path';

// ANSI 颜色，仅在交互式终端且未设置 NO_COLOR 时启用
const C = {
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  dim: '\x1b[2m',
  bold: '\x1b[1m',
  reset: '\x1b[0m',
};
const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code, text) => (useColor ? `${code}${text}${C.reset}` : text);

// 规范允许的顶层字段，之外的字段一律视为手滑
const KNOWN_FIELDS = new Set([
  'name',
  'description',
  'license',
  'compatibility',
  'metadata',
  'allowed-tools',
]);

// name 只允许小写字母、数字与连字符，且不能以连字符开头或结尾
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const NAME_MAX = 64;
const DESC_MAX = 1024;

/** 去掉首尾成对引号 */
function unquote(value) {
  const trimmed = value.trim();
  if (trimmed.length >= 2) {
    const first = trimmed[0];
    const last = trimmed[trimmed.length - 1];
    if ((first === '"' && last === '"') || (first === "'" && last === "'")) {
      return trimmed.slice(1, -1);
    }
  }
  return trimmed;
}

/**
 * 解析 YAML frontmatter。
 * 只覆盖 SKILL.md 实际会用到的结构：顶层 `key: value` 与一层缩进的嵌套块。
 * 不支持多行字符串（| 与 >），遇到会直接报错，避免静默解析错误。
 */
function parseFrontmatter(text) {
  const lines = text.split(/\r?\n/);
  if (lines.length === 0 || lines[0].trim() !== '---') {
    return { error: '文件未以 --- 开头，frontmatter 缺失' };
  }

  let end = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      end = i;
      break;
    }
  }
  if (end === -1) return { error: 'frontmatter 未闭合，缺少结束的 ---' };

  const data = {};
  let parentKey = null;

  for (let i = 1; i < end; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) continue;

    const isNested = /^\s+\S/.test(line);
    if (isNested) {
      if (!parentKey) {
        return { error: `第 ${i + 1} 行缩进异常，没有父字段：${line}` };
      }
      const match = line.match(/^\s+([A-Za-z0-9_-]+):\s*(.*)$/);
      if (!match) return { error: `第 ${i + 1} 行无法解析：${line}` };
      if (typeof data[parentKey] !== 'object') data[parentKey] = {};
      data[parentKey][match[1]] = unquote(match[2]);
      continue;
    }

    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) return { error: `第 ${i + 1} 行无法解析：${line}` };
    parentKey = match[1];
    const raw = match[2].trim();
    if (raw === '|' || raw === '>') {
      return { error: `第 ${i + 1} 行使用了多行字符串，本校验脚本不支持` };
    }
    data[parentKey] = raw === '' ? {} : unquote(raw);
  }

  return { data, body: lines.slice(end + 1).join('\n'), endLine: end + 1 };
}

/** 收集 SKILL.md 正文里以反引号引用的 references 路径 */
function collectReferenceLinks(body) {
  const found = new Set();
  const pattern = /`?references\/[A-Za-z0-9._/-]+\.md`?/g;
  let match;
  while ((match = pattern.exec(body)) !== null) {
    found.add(match[0].replace(/`/g, ''));
  }
  return found;
}

/** 递归列出 references 目录下的所有 .md 文件 */
function listMarkdownFiles(dir, prefix = '') {
  if (!existsSync(dir)) return [];
  const result = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = prefix ? `${prefix}/${entry}` : entry;
    if (statSync(full).isDirectory()) {
      result.push(...listMarkdownFiles(full, rel));
    } else if (entry.endsWith('.md')) {
      result.push(rel);
    }
  }
  return result;
}

function main() {
  const asJson = process.argv.includes('--json');
  const root = resolve(process.cwd());
  const skillPath = join(root, 'SKILL.md');
  const checks = [];

  const add = (group, label, ok, detail = '', file = 'SKILL.md', line = null) => {
    checks.push({ group, label, ok, detail, file, line });
  };

  // --- 文件存在性 ---
  if (!existsSync(skillPath)) {
    add('File', 'SKILL.md exists', false, '仓库根目录缺少 SKILL.md');
    report(checks, asJson);
    return;
  }
  add('File', 'SKILL.md exists', true);

  const raw = readFileSync(skillPath, 'utf8');
  const parsed = parseFrontmatter(raw);

  if (parsed.error) {
    add('Frontmatter', 'parseable', false, parsed.error);
    report(checks, asJson);
    return;
  }
  add('Frontmatter', 'parseable', true);

  const { data, body } = parsed;

  // --- 已知字段 ---
  const unknown = Object.keys(data).filter((key) => !KNOWN_FIELDS.has(key));
  add(
    'Frontmatter',
    'no unknown fields',
    unknown.length === 0,
    unknown.length ? `未知字段：${unknown.join(', ')}` : `${Object.keys(data).length} 个字段`
  );

  // --- name ---
  const dirName = basename(root);
  const name = typeof data.name === 'string' ? data.name : '';
  if (!name) {
    add('Metadata', 'name present', false, '缺少必填字段 name');
  } else if (!NAME_RE.test(name)) {
    add('Metadata', 'name format', false, `name 只允许小写字母、数字与连字符，当前为 "${name}"`);
  } else if (name.length > NAME_MAX) {
    add('Metadata', 'name length', false, `${name.length} 字符，超出上限 ${NAME_MAX}`);
  } else {
    add('Metadata', 'name format', true, name);
  }

  // name 必须与所在目录名一致，否则安装后 skill 名与目录不匹配
  add(
    'Metadata',
    'name matches directory',
    name === dirName,
    name === dirName ? dirName : `name "${name}" 与目录名 "${dirName}" 不一致`
  );

  // --- description ---
  const description = typeof data.description === 'string' ? data.description : '';
  if (!description) {
    add('Metadata', 'description present', false, '缺少必填字段 description');
  } else if (description.length > DESC_MAX) {
    add(
      'Metadata',
      'description length',
      false,
      `${description.length} 字符，超出上限 ${DESC_MAX}`
    );
  } else {
    add('Metadata', 'description length', true, `${description.length} / ${DESC_MAX} 字符`);
  }

  // --- 正文非空 ---
  const bodyText = body.trim();
  add(
    'Body',
    'has content',
    bodyText.length > 0,
    bodyText.length ? `${bodyText.split('\n').length} 行` : 'frontmatter 之后没有任何内容'
  );

  // --- references 引用完整性 ---
  const linked = collectReferenceLinks(bodyText);
  for (const rel of linked) {
    add('References', rel, existsSync(join(root, rel)), existsSync(join(root, rel)) ? '' : '文件不存在');
  }

  // 反向检查：references 下的 md 文件是否被正文引用，未引用的只警告不失败
  const orphans = listMarkdownFiles(join(root, 'references'))
    .map((rel) => `references/${rel}`)
    .filter((rel) => !linked.has(rel) && !bodyText.includes(rel));

  if (orphans.length > 0) {
    add('References', 'no orphan files', true, `未被正文引用：${orphans.join(', ')}`);
  }

  report(checks, asJson);
}

function report(checks, asJson) {
  const failed = checks.filter((check) => !check.ok);

  if (asJson) {
    console.log(
      JSON.stringify(
        {
          ok: failed.length === 0,
          passed: checks.length - failed.length,
          failed: failed.length,
          checks,
        },
        null,
        2
      )
    );
    process.exit(failed.length === 0 ? 0 : 1);
  }

  const groups = [...new Set(checks.map((check) => check.group))];
  console.log(`\n${paint(C.bold, 'SKILL.md validation')}\n`);

  for (const group of groups) {
    console.log(`  ${paint(C.dim, group)}`);
    for (const check of checks.filter((item) => item.group === group)) {
      const mark = check.ok ? paint(C.green, '✓') : paint(C.red, '✗');
      const detail = check.detail ? paint(C.dim, `  ${check.detail}`) : '';
      console.log(`    ${mark} ${check.label}${detail}`);
    }
    console.log('');
  }

  if (failed.length > 0) {
    // GitHub Actions 注解，让失败项直接显示在 PR diff 上
    for (const check of failed) {
      const line = check.line ? `,line=${check.line}` : '';
      console.log(`::error file=${check.file}${line}::${check.label}${check.detail ? ` — ${check.detail}` : ''}`);
    }
    console.log(
      `${paint(C.red, `${failed.length} 项未通过`)}，共 ${checks.length} 项\n`
    );
  } else {
    console.log(`${paint(C.green, '全部通过')}，共 ${checks.length} 项\n`);
  }

  process.exit(failed.length === 0 ? 0 : 1);
}

main();
