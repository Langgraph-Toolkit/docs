import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { existsSync } from "node:fs";

const docsRoot = path.resolve("client/src/docs");
const sourceRoots = [
  process.cwd(),
  path.resolve(process.cwd(), "../langgraph-toolkit"),
  path.resolve(process.cwd(), "../langgraph-toolkit-audit"),
];
const sourceAliases = [
  ["packages/core", "core"],
  ["packages/mcp", "mcp"],
  ["packages/adapter-checkpointers", "adapter-checkpointers"],
  ["packages/adapter-struxjs", "adapter-struxjs"],
  ["packages/adapter-fastify", "adapter-fastify"],
  ["packages/adapter-express", "adapter-express"],
  ["packages/adapter-nestjs", "adapter-nestjs"],
  ["packages/community", "community"],
];
const patchArtifactPatterns = [
  /\*{3}\s+(?:Add|Update|Delete|Move) File:/,
  /(?:file_apply_patch|batch_file|TOOL_RESULT_RECEIVED|<compacted_history>)/,
  /(?:manus-webdev:|suggested_action:)/,
  /^\s*@@(?:\s|$)/m,
];
const staleApiPatterns = [
  [/[.]?compileGraph\s*\(/, "compileGraph is not a public API; use buildGraph"],
  [
    /\b(?:field|reducedField)\s*\(/,
    "field helpers are not public; use defineState values",
  ],
  [
    /\bresult\.answer\b/,
    "RunResult values are exposed through result.state or result.output",
  ],
];

async function collectMdxFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectMdxFiles(entryPath)));
    } else if (entry.isFile() && entry.name.endsWith(".mdx")) {
      files.push(entryPath);
    }
  }

  return files.sort();
}

function tableCells(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map(cell => cell.trim());
}

function isTableSeparator(line) {
  const cells = tableCells(line);
  return cells.length > 1 && cells.every(cell => /^:?-{3,}:?$/.test(cell));
}

function normalizeRoute(value) {
  const withoutQuery = value.split(/[?#]/, 1)[0];
  const withLeadingSlash = withoutQuery.startsWith("/")
    ? withoutQuery
    : `/${withoutQuery}`;
  return withLeadingSlash.length > 1
    ? withLeadingSlash.replace(/\/+$/, "")
    : "/";
}

function sourcePathExists(sourcePath) {
  if (/^(?:https?:)?\/\//.test(sourcePath)) return true;
  const normalized = sourcePath.replaceAll("\\", "/");
  const candidates = [normalized];
  for (const [alias, target] of sourceAliases) {
    if (normalized === alias) candidates.push(target);
    else if (normalized.startsWith(`${alias}/`)) {
      candidates.push(`${target}/${normalized.slice(alias.length + 1)}`);
    }
  }
  return sourceRoots.some(root =>
    candidates.some(candidate => existsSync(path.resolve(root, candidate)))
  );
}

function parseFrontmatter(lines, closingFrontmatter) {
  const metadata = new Map();
  for (let index = 1; index < closingFrontmatter; index += 1) {
    const match = lines[index].match(/^([A-Za-z][A-Za-z0-9_-]*):\s*(.*)$/);
    if (match) metadata.set(match[1], match[2].trim());
  }
  return metadata;
}

function validateDocument(filePath, source, knownRoutes, knownSlugs) {
  const relativePath = path.relative(process.cwd(), filePath);
  const errors = [];
  const lines = source.split(/\r?\n/);

  if (lines[0]?.trim() !== "---") {
    errors.push("frontmatter must start with --- on the first line");
  }

  const closingFrontmatter = lines.findIndex(
    (line, index) => index > 0 && line.trim() === "---"
  );
  if (closingFrontmatter < 0) {
    errors.push("frontmatter closing separator is missing");
  }

  if (closingFrontmatter >= 0) {
    const keys = new Map();
    for (let index = 1; index < closingFrontmatter; index += 1) {
      const match = lines[index].match(/^([A-Za-z][A-Za-z0-9_-]*):/);
      if (!match) continue;
      const key = match[1];
      if (keys.has(key)) {
        errors.push(`duplicate frontmatter key \"${key}\"`);
      }
      keys.set(key, index + 1);
    }
  }

  const metadata =
    closingFrontmatter >= 0
      ? parseFrontmatter(lines, closingFrontmatter)
      : new Map();
  const requiredMetadata = [
    "slug",
    "route",
    "section",
    "order",
    "title",
    "description",
    "keywords",
  ];
  for (const key of requiredMetadata) {
    if (!metadata.has(key)) {
      errors.push(`required frontmatter key "${key}" is missing`);
    }
  }
  const route = metadata.get("route");
  const parent = metadata.get("parent");
  if (route && !knownRoutes.has(normalizeRoute(route))) {
    errors.push(`route ${JSON.stringify(route)} is not registered`);
  }
  if (parent && !knownSlugs.has(parent)) {
    errors.push(
      `parent slug ${JSON.stringify(parent)} does not resolve to an MDX page`
    );
  }

  const sourceMap = metadata.get("source");
  if (sourceMap) {
    for (const sourcePath of sourceMap
      .split(",")
      .map(value => value.trim())
      .filter(Boolean)) {
      if (!sourcePathExists(sourcePath)) {
        errors.push(
          `source mapping ${JSON.stringify(sourcePath)} does not exist`
        );
      }
    }
  }

  const internalLinks = [
    ...source.matchAll(/\]\((\/[A-Za-z0-9_./-]+)(?:[?#][^)]*)?\)/g),
  ];
  for (const match of internalLinks) {
    const href = normalizeRoute(match[1]);
    if (!knownRoutes.has(href)) {
      errors.push(`internal link ${JSON.stringify(match[1])} does not resolve`);
    }
  }

  for (const pattern of patchArtifactPatterns) {
    const match = source.match(pattern);
    if (match) {
      const lineNumber = source.slice(0, match.index ?? 0).split("\n").length;
      errors.push(
        `patch/tool artifact ${JSON.stringify(match[0])} at line ${lineNumber}`
      );
    }
  }

  for (const [pattern, message] of staleApiPatterns) {
    const match = source.match(pattern);
    if (match) {
      const lineNumber = source.slice(0, match.index ?? 0).split("\n").length;
      errors.push(
        `stale API ${JSON.stringify(match[0])} at line ${lineNumber}: ${message}`
      );
    }
  }

  const fencedBlocks = source.match(/^\s*(```|~~~)/gm) ?? [];
  if (fencedBlocks.length % 2 !== 0) {
    errors.push("unbalanced fenced code block delimiters");
  }

  let inFenceForHeadings = false;
  let h1Count = 0;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFenceForHeadings = !inFenceForHeadings;
      continue;
    }
    if (!inFenceForHeadings && line.startsWith("# ")) h1Count += 1;
  }
  if (h1Count !== 1) errors.push(`expected exactly one H1, found ${h1Count}`);

  for (let index = 0; index < lines.length; index += 1) {
    if (
      !lines[index].trim().startsWith("|") ||
      index + 1 >= lines.length ||
      !isTableSeparator(lines[index + 1])
    ) {
      continue;
    }
    const rows = [tableCells(lines[index])];
    let tableEnd = index + 2;
    while (tableEnd < lines.length && lines[tableEnd].trim().startsWith("|")) {
      rows.push(tableCells(lines[tableEnd]));
      tableEnd += 1;
    }
    const columnCount = rows[0].length;
    if (rows.some(row => row.length !== columnCount)) {
      errors.push(
        `Markdown table at line ${index + 1} has inconsistent column counts`
      );
    }
    index = tableEnd - 1;
  }

  return errors.map(error => `${relativePath}: ${error}`);
}

const files = await collectMdxFiles(docsRoot);
const errors = [];
const pageRecords = [];

for (const filePath of files) {
  const source = await readFile(filePath, "utf8");
  const lines = source.split(/\r?\n/);
  const closingFrontmatter = lines.findIndex(
    (line, index) => index > 0 && line.trim() === "---"
  );
  const metadata =
    closingFrontmatter >= 0
      ? parseFrontmatter(lines, closingFrontmatter)
      : new Map();
  pageRecords.push({
    filePath,
    route: metadata.get("route"),
    slug: metadata.get("slug"),
  });
}

const knownRoutes = new Set(
  pageRecords.filter(page => page.route).map(page => normalizeRoute(page.route))
);
const knownSlugs = new Set(
  pageRecords.filter(page => page.slug).map(page => page.slug)
);
if (knownRoutes.size !== pageRecords.length) {
  errors.push("MDX registry contains a missing or duplicate route");
}
if (knownSlugs.size !== pageRecords.length) {
  errors.push("MDX registry contains a missing or duplicate slug");
}

for (const { filePath } of pageRecords) {
  const source = await readFile(filePath, "utf8");
  errors.push(...validateDocument(filePath, source, knownRoutes, knownSlugs));
}

if (errors.length > 0) {
  console.error("MDX validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`MDX validation passed for ${files.length} files.`);
}
