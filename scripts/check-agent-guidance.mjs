#!/usr/bin/env node
/**
 * Zero-dependency structural validator for repository agent guidance and documentation links.
 *
 * Default mode validates:
 * - Root AGENTS.md presence and thin CLAUDE.md (`@AGENTS.md`) adapter
 * - YAML frontmatter (name, description, unique keys, slug rules) on `.agents/skills/<name>/SKILL.md`
 * - Non-symlink, in-repository guidance sources and targets
 * - Inline relative Markdown links AND heading anchors in operational/companion guidance files
 * - Structural reachability of every rule and skill from root/scoped AGENTS.md
 * - Native loader-shadow warnings (`AGENTS.override.md`, `CLAUDE.local.md`, nested `CLAUDE.md`)
 * - Advisory context byte budgets (review prompt, never automatic truncation)
 *
 * Pass `--all-docs` to additionally verify inline relative links and heading anchors across every
 * Markdown file in the repository.
 *
 * Structural checks only: a link path does not prove appropriate task routing or agent compliance.
 */

import { execFile } from 'node:child_process';
import { lstat, readdir, readFile, realpath } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const allDocsMode = process.argv.includes('--all-docs');
const root = await realpath(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
const sources = new Map();
const allMarkdown = new Map();
const links = new Map();
const errors = [];
const warnings = [];

const portable = (p) => p.split(sep).join('/');
const isAgent = (p) => p === 'AGENTS.md' || p.endsWith('/AGENTS.md');
const isSkill = (p) => p.startsWith('.agents/skills/') && p.endsWith('/SKILL.md');
const isRule = (p) => p.startsWith('.agents/rules/') && p.endsWith('.md');
const isOperational = (p) => isAgent(p) || isSkill(p) || isRule(p);
const isCompanion = (p) =>
  p === 'CLAUDE.md' ||
  p === 'README.md' ||
  p === 'CONTRIBUTING.md' ||
  p === '.github/pull_request_template.md' ||
  p === 'docs/maintainers/agent-guidance.md' ||
  (p.startsWith('.claude/commands/') && p.endsWith('.md'));
const outside = (p) => p === '..' || p.startsWith('../') || isAbsolute(p);
const frontmatterRe = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

const ignoredDirs = new Set([
  '.git',
  'node_modules',
  'dist',
  'build',
  'target',
  '.venv',
  '__pycache__',
  'coverage',
  'tmp',
  'scratch',
]);
const ignoredFiles = new Set(['.DS_Store', 'Thumbs.db']);

async function collectPaths() {
  try {
    const { stdout } = await promisify(execFile)(
      'git',
      ['ls-files', '--cached', '--others', '--exclude-standard', '-z', '--', '.'],
      { cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024, timeout: 10_000 },
    );
    return [...new Set(stdout.split('\0').filter(Boolean))].sort();
  } catch {
    // Fallback when running in a fresh skeleton before `git init`.
    const found = [];
    async function walk(dir) {
      const dirents = await readdir(dir, { withFileTypes: true });
      for (const dirent of dirents) {
        if (ignoredDirs.has(dirent.name) || ignoredFiles.has(dirent.name)) continue;
        const full = resolve(dir, dirent.name);
        const rel = portable(relative(root, full));
        if (dirent.isDirectory() && !dirent.isSymbolicLink()) {
          await walk(full);
        } else {
          found.push(rel);
        }
      }
    }
    await walk(root);
    return found.sort();
  }
}

function stripNonProse(text) {
  let fence;
  return text
    .replace(frontmatterRe, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .split(/\r?\n/)
    .filter((line) => {
      const marker = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
      if (marker) {
        if (!fence) fence = marker[1];
        else if (marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim())
          fence = undefined;
        return false;
      }
      return !fence;
    })
    .join('\n')
    .replace(/(`+)[\s\S]*?\1(?!`)/g, '');
}

/**
 * Compute GitHub-flavored Markdown heading slugs and explicit HTML `<a id="...">` anchors.
 */
function extractAnchors(text) {
  const anchors = new Set();
  const slugCounts = new Map();
  let fence;
  const body = text.replace(frontmatterRe, '');

  for (const rawLine of body.split(/\r?\n/)) {
    const marker = rawLine.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim())
        fence = undefined;
      continue;
    }
    if (fence) continue;

    for (const idMatch of rawLine.matchAll(/<a\s+[^>]*id=["']([^"']+)["'][^>]*>/gi)) {
      anchors.add(idMatch[1].toLowerCase());
    }

    const heading = rawLine.match(/^ {0,3}#{1,6}\s+(.+?)\s*#*\s*$/);
    if (!heading) continue;
    const cleaned = heading[1]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/(^|\s)[*_~]+|[*_~]+(?=\s|$)/g, '$1')
      .replace(/[*~]/g, '')
      .replace(/<[^>]+>/g, '')
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, '')
      .replace(/\s/g, '-');
    if (!cleaned) continue;
    const count = slugCounts.get(cleaned) ?? 0;
    slugCounts.set(cleaned, count + 1);
    anchors.add(count === 0 ? cleaned : `${cleaned}-${count}`);
  }
  return anchors;
}

/**
 * Minimal strict parser for Agent Skills YAML frontmatter mappings.
 * Supports plain scalars, single/double quoted strings, folded (`>` / `>-`), and literal (`|` / `|-`) blocks.
 */
function parseFrontmatterMapping(yamlText) {
  const result = new Map();
  const lines = yamlText.split(/\r?\n/);
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      i += 1;
      continue;
    }
    const kv = line.match(/^([A-Za-z0-9_-]+):(?:\s*(.*))?$/);
    if (!kv) {
      return { error: `unsupported or malformed YAML line: "${line.trim()}"` };
    }
    const key = kv[1];
    if (result.has(key)) {
      return { error: `duplicate YAML key "${key}"` };
    }
    const rawVal = (kv[2] ?? '').trim();

    if (rawVal === '>' || rawVal === '>-' || rawVal === '|' || rawVal === '|-') {
      const folded = rawVal.startsWith('>');
      i += 1;
      const blockLines = [];
      let indent = null;
      while (i < lines.length) {
        const next = lines[i];
        if (!next.trim()) {
          blockLines.push('');
          i += 1;
          continue;
        }
        const leading = next.match(/^( +)/);
        if (!leading) break;
        if (indent === null) indent = leading[1].length;
        if (leading[1].length < indent) break;
        blockLines.push(next.slice(indent));
        i += 1;
      }
      while (blockLines.length && blockLines.at(-1) === '') blockLines.pop();
      const value = folded ? blockLines.join(' ').replace(/\s+/g, ' ').trim() : blockLines.join('\n');
      result.set(key, value);
      continue;
    }

    if (rawVal === '') {
      // Nested mapping (e.g. `metadata:`) — skip indented child lines safely.
      i += 1;
      const nested = {};
      while (i < lines.length && (/^\s+/.test(lines[i]) || !lines[i].trim())) {
        const child = lines[i].trim();
        if (child && !child.startsWith('#')) {
          const childKv = child.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
          if (childKv) nested[childKv[1]] = childKv[2].replace(/^['"]|['"]$/g, '');
        }
        i += 1;
      }
      result.set(key, nested);
      continue;
    }

    let value = rawVal;
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    result.set(key, value);
    i += 1;
  }

  return { map: result };
}

function checkSkill(filePath, text, seenNames) {
  const match = text.match(frontmatterRe);
  if (!match) {
    errors.push(
      `${filePath}: missing YAML frontmatter. REMEDIATION: Add a top-level --- block with directory-matched 'name' and concise 'description'.`,
    );
    return 0;
  }
  if (filePath.split('/').length !== 4) {
    errors.push(
      `${filePath}: invalid skill depth. REMEDIATION: Place shared skills directly at .agents/skills/<name>/SKILL.md and link deeper details from references/.`,
    );
  }
  if (!text.slice(match[0].length).trim()) {
    errors.push(`${filePath}: empty skill body. REMEDIATION: Add the skill's procedural instructions below frontmatter.`);
  }
  const parsed = parseFrontmatterMapping(match[1]);
  if (parsed.error) {
    errors.push(
      `${filePath}: invalid YAML metadata (${parsed.error}). REMEDIATION: Use a flat YAML mapping with unique 'name' and 'description' keys.`,
    );
    return 0;
  }
  const name = parsed.map.get('name');
  const description = parsed.map.get('description');
  const dirName = filePath.split('/').at(-2);
  if (
    typeof name !== 'string' ||
    name.length === 0 ||
    name.length > 64 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) ||
    name !== dirName ||
    seenNames.has(name)
  ) {
    errors.push(
      `${filePath}: invalid skill name "${String(name)}". REMEDIATION: Set 'name: ${dirName}' using unique lowercase slug characters (1-64 chars).`,
    );
  } else {
    seenNames.add(name);
  }
  if (typeof description !== 'string' || !description.trim() || description.length > 1024) {
    errors.push(
      `${filePath}: invalid skill description. REMEDIATION: Provide a nonempty 'description' string (<= 1024 chars) stating when to load and when not to load this skill.`,
    );
  } else if (description.length > 240) {
    warnings.push(
      `${filePath}: skill description is ${description.length} chars (advisory <= 240); tighten discovery text without losing trigger precision.`,
    );
  }
  return typeof name === 'string' && typeof description === 'string'
    ? Buffer.byteLength(`${name}\n${description}\n${filePath}`)
    : 0;
}

async function main() {
  const paths = await collectPaths();
  const inventory = new Set(paths);
  for (const p of paths) {
    for (let parent = portable(dirname(p)); parent !== '.'; parent = portable(dirname(parent))) {
      inventory.add(parent);
    }
  }
  inventory.add('');

  const entryCache = new Map();
  const anchorCache = new Map();

  async function inspectEntry(relPath) {
    if (entryCache.has(relPath)) return entryCache.get(relPath);
    let meta = null;
    if (inventory.has(relPath)) {
      try {
        const abs = resolve(root, relPath);
        const physical = portable(relative(root, await realpath(abs)));
        const stat = await lstat(abs);
        if (physical !== relPath || stat.isSymbolicLink()) {
          errors.push(
            `${relPath}: guidance sources and link targets must remain inside the repository without symlinks. REMEDIATION: Replace the symlink with an ordinary versioned file or thin Markdown pointer.`,
          );
        } else if (stat.isFile() || stat.isDirectory()) {
          meta = stat;
        }
      } catch (err) {
        if (err.code !== 'ENOENT' && err.code !== 'ENOTDIR') throw err;
      }
    }
    entryCache.set(relPath, meta);
    return meta;
  }

  async function getAnchors(relPath) {
    if (anchorCache.has(relPath)) return anchorCache.get(relPath);
    const text =
      allMarkdown.get(relPath) ??
      sources.get(relPath) ??
      (await readFile(resolve(root, relPath), 'utf8'));
    const set = extractAnchors(text);
    anchorCache.set(relPath, set);
    return set;
  }

  for (const p of paths) {
    if (
      p === 'AGENTS.override.md' ||
      p.endsWith('/AGENTS.override.md') ||
      p === 'CLAUDE.local.md' ||
      p.endsWith('/CLAUDE.local.md') ||
      p.endsWith('/CLAUDE.md')
    ) {
      warnings.push(
        `${p}: native loader precedence may bypass canonical guidance; verify actual loading or remove duplicate adapter.`,
      );
    }
    const isGuidanceDoc = isAgent(p) || isCompanion(p) || (p.startsWith('.agents/') && p.endsWith('.md'));
    if (isGuidanceDoc) {
      if ((await inspectEntry(p))?.isFile()) {
        const content = await readFile(resolve(root, p), 'utf8');
        sources.set(p, content);
        allMarkdown.set(p, content);
      }
    } else if (allDocsMode && p.endsWith('.md')) {
      if ((await inspectEntry(p))?.isFile()) {
        allMarkdown.set(p, await readFile(resolve(root, p), 'utf8'));
      }
    }
  }

  const entrypoint = sources.get('AGENTS.md');
  if (!entrypoint?.trim()) {
    errors.push('Missing or empty root AGENTS.md. REMEDIATION: Create AGENTS.md at the repository root.');
  }
  if (sources.get('CLAUDE.md')?.trim() !== '@AGENTS.md') {
    errors.push(
      'CLAUDE.md must remain a thin @AGENTS.md import. REMEDIATION: Set CLAUDE.md contents to exactly "@AGENTS.md".',
    );
  }

  let skillCount = 0;
  let discoveryBytes = 0;
  let checkedLinks = 0;
  let checkedAnchors = 0;
  const seenSkillNames = new Set();

  const filesToScan = allDocsMode ? allMarkdown : sources;

  for (const [filePath, text] of filesToScan) {
    if (sources.has(filePath)) {
      if (isSkill(filePath)) {
        skillCount += 1;
        discoveryBytes += checkSkill(filePath, text, seenSkillNames);
      }
      const budget =
        filePath === 'AGENTS.md'
          ? 24000
          : isAgent(filePath)
            ? 3072
            : isSkill(filePath) || isRule(filePath)
              ? 14336
              : undefined;
      const bytes = Buffer.byteLength(text);
      if (budget && bytes > budget) {
        const capNote =
          filePath === 'AGENTS.md'
            ? ' (Antigravity hard per-file startup cap is 24000 bytes)'
            : '';
        warnings.push(
          `${filePath}: ${bytes} bytes exceeds advisory ${budget}${capNote}; review for bloat or extract conditional references without truncating constraints.`,
        );
      }
    }

    const targets = new Set();
    if (sources.has(filePath)) links.set(filePath, targets);

    for (const match of stripNonProse(text).matchAll(/\[[^\]]*\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)) {
      const href = match[1];
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) continue;

      const hashIndex = href.indexOf('#');
      const rawPath = hashIndex === -1 ? href : href.slice(0, hashIndex);
      const rawAnchor = hashIndex === -1 ? '' : href.slice(hashIndex + 1);

      let target;
      try {
        target = rawPath
          ? portable(relative(root, resolve(root, dirname(filePath), decodeURIComponent(rawPath))))
          : filePath;
      } catch {
        errors.push(`${filePath}: malformed link encoding "${href}". REMEDIATION: Fix URL percent-encoding.`);
        continue;
      }

      if (outside(target)) {
        errors.push(
          `${filePath}: link escapes repository "${href}". REMEDIATION: Link only versioned files inside the repository.`,
        );
        continue;
      }

      checkedLinks += 1;
      const targetMeta = await inspectEntry(target);
      if (!targetMeta) {
        errors.push(
          `${filePath}: broken link target "${target}" (from "${href}"). REMEDIATION: Create the missing owner or repair the relative path.`,
        );
        continue;
      }

      if (rawAnchor && targetMeta.isFile() && target.endsWith('.md')) {
        checkedAnchors += 1;
        let normalizedAnchor;
        try {
          normalizedAnchor = decodeURIComponent(rawAnchor).toLowerCase();
        } catch {
          errors.push(
            `${filePath}: malformed anchor encoding "#${rawAnchor}" in "${href}". REMEDIATION: Fix URL percent-encoding in the heading fragment.`,
          );
          continue;
        }
        const targetAnchors = await getAnchors(target);
        if (!targetAnchors.has(normalizedAnchor)) {
          errors.push(
            `${filePath}: missing heading anchor "#${rawAnchor}" in "${target}". REMEDIATION: Match an exact heading slug in ${target}.`,
          );
        }
      }

      if (isOperational(filePath) && isOperational(target) && sources.has(target)) {
        targets.add(target);
      }
    }
  }

  // Structural reachability only. Optional guide/research links cannot rescue an orphan.
  const agentFiles = [...sources.keys()].filter(isAgent);
  const reachable = new Set(agentFiles);
  const pending = [...reachable];
  while (pending.length) {
    for (const next of links.get(pending.pop()) ?? []) {
      if (reachable.has(next)) continue;
      reachable.add(next);
      pending.push(next);
    }
  }
  for (const filePath of sources.keys()) {
    if ((isSkill(filePath) || isRule(filePath)) && !reachable.has(filePath)) {
      errors.push(
        `${filePath}: unreachable operational instruction. REMEDIATION: Add a conditional route from AGENTS.md or an applicable operational parent.`,
      );
    }
  }

  const chainBytes = Math.max(
    0,
    ...agentFiles.map((filePath) =>
      agentFiles
        .filter(
          (ancestor) =>
            ancestor === 'AGENTS.md' ||
            ancestor === filePath ||
            filePath.startsWith(`${portable(dirname(ancestor))}/`),
        )
        .reduce((sum, ancestor) => sum + Buffer.byteLength(sources.get(ancestor)), 0),
    ),
  );
  if (chainBytes > 65536) {
    warnings.push(
      `Longest AGENTS.md chain is ${chainBytes} bytes (exceeds the 64 KiB project_doc_max_bytes configured in .codex/config.toml; trim bloat or extract conditional references without truncating constraints).`,
    );
  } else if (chainBytes > 32768) {
    warnings.push(
      `Longest AGENTS.md chain is ${chainBytes} bytes (exceeds Codex's default 32 KiB cap on untrusted checkouts; .codex/config.toml raises trusted checkouts to 64 KiB).`,
    );
  }

  for (const msg of warnings) console.warn(`Guidance warning: ${msg}`);
  for (const msg of errors) console.error(`Guidance error: ${msg}`);
  console.log(
    `Guidance (${allDocsMode ? 'all-docs' : 'guidance'}): ${filesToScan.size} Markdown files scanned, ${skillCount} skills, ${checkedLinks} local links, ${checkedAnchors} heading anchors; root AGENTS.md ${Buffer.byteLength(entrypoint ?? '')} bytes.`,
  );
  console.log(
    `Context sizes (bytes, not tokens): longest AGENTS chain ${chainBytes}; skill discovery metadata ${discoveryBytes}. Excludes harness overhead and loaded topic bodies.`,
  );
  if (errors.length) process.exitCode = 1;
}

main().catch((err) => {
  console.error(`Guidance check could not complete: ${err.message}`);
  process.exitCode = 1;
});
