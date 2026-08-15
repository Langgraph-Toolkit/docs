import type { Locale } from "./i18n";
import { rawDocs } from "virtual:langgraph-toolkit-docs";

export type DocSection =
  | "start"
  | "concepts"
  | "api"
  | "use-cases"
  | "learning"
  | "contributors"
  | "troubleshooting";

export interface DocFrontmatter {
  readonly slug: string;
  readonly route: string;
  readonly section: DocSection;
  readonly order: number;
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
  readonly aliases: readonly string[];
  readonly source?: string;
  readonly framework?: string;
  readonly parent?: string;
  readonly locales?: readonly Locale[];
  readonly kind: "page" | "index";
}

export interface DocPage extends DocFrontmatter {
  readonly body: string;
  readonly sourcePath: string;
}

function normalizeRoute(value: string): string {
  const pathname = value.split("?")[0]?.split("#")[0] ?? "/";
  const withLeadingSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const collapsed = withLeadingSlash.replace(/\/+/g, "/").replace(/\/$/, "");
  return collapsed || "/";
}

function normalizeSearchText(value: string): string {
  return value.normalize("NFKC").toLocaleLowerCase();
}

const queryAlternatives: Readonly<Record<string, readonly string[]>> = {
  chatbot: ["chat", "agent", "conversation"],
  chats: ["chat", "agent"],
  db: ["database", "mcp"],
  hitl: ["approval", "interrupt", "resume"],
  llm: ["model", "provider"],
  mcp: ["connector", "gateway", "tool"],
  multiagent: ["multi-agent", "supervisor", "agent"],
  nest: ["nestjs", "nestjs"],
  node: ["nodes", "node"],
  paralel: ["parallel"],
  parralel: ["parallel"],
  stream: ["streaming", "sse"],
  streaming: ["stream", "sse"],
  tools: ["tool", "mcp"],
};

function normalizeSearchTerm(value: string): string {
  return value.replace(/[-_]/g, "");
}

function searchTerms(query: string): readonly string[] {
  return normalizeSearchText(query)
    .split(/[\s,./#:?()[\]{}]+/)
    .map(normalizeSearchTerm)
    .filter(Boolean);
}

function hasSearchTerm(text: string, term: string): boolean {
  if (text.includes(term)) return true;
  const alternatives = queryAlternatives[term] ?? [];
  return alternatives.some(alternative => text.includes(alternative));
}

function parseScalar(value: string): string | number | string[] {
  const trimmed = value.trim();
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    return trimmed
      .slice(1, -1)
      .split(",")
      .map(item => item.trim().replace(/^['"]|['"]$/g, ""))
      .filter(Boolean);
  }
  if (/^\d+$/.test(trimmed)) return Number(trimmed);
  return trimmed.replace(/^['"]|['"]$/g, "");
}

function parsePage(sourcePath: string, raw: string): DocPage {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match)
    throw new Error(`MDX page ${sourcePath} must start with frontmatter.`);
  const metadata: Record<string, string | number | string[]> = {};
  for (const line of match[1].split("\n")) {
    const separator = line.indexOf(":");
    if (separator >= 0)
      metadata[line.slice(0, separator).trim()] = parseScalar(
        line.slice(separator + 1)
      );
  }
  const locales = Array.isArray(metadata.locales)
    ? metadata.locales.filter((value): value is Locale =>
        ["en", "vi", "zh", "ja", "ru"].includes(value)
      )
    : undefined;
  return {
    slug: String(metadata.slug ?? ""),
    route: String(metadata.route ?? ""),
    section: String(metadata.section ?? "start") as DocSection,
    order: Number(metadata.order ?? 0),
    title: String(metadata.title ?? "Untitled"),
    description: String(metadata.description ?? ""),
    keywords: Array.isArray(metadata.keywords) ? metadata.keywords : [],
    aliases: Array.isArray(metadata.aliases) ? metadata.aliases : [],
    source: metadata.source === undefined ? undefined : String(metadata.source),
    framework:
      metadata.framework === undefined ? undefined : String(metadata.framework),
    parent: metadata.parent === undefined ? undefined : String(metadata.parent),
    locales,
    kind: metadata.kind === "index" ? "index" : "page",
    body: match[2].trim(),
    sourcePath,
  };
}

export const docsPages: readonly DocPage[] = Object.entries(rawDocs)
  .map(([sourcePath, raw]) => parsePage(sourcePath, raw))
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

export function resolveDocPageRef(value: string): DocPage | undefined {
  const normalizedRoute = normalizeRoute(value);
  return docsPages.find(
    page =>
      page.slug === value ||
      normalizeRoute(page.slug) === normalizedRoute ||
      normalizeRoute(page.route) === normalizedRoute
  );
}

export const getDocPage = resolveDocPageRef;

function searchableText(page: DocPage): string {
  const parentTitles = getDocBreadcrumbs(page).map(item => item.title);
  return normalizeSearchText(
    [
      page.title,
      page.description,
      sectionLabels[page.section],
      page.route,
      page.slug,
      ...parentTitles,
      page.source ?? "",
      page.framework ?? "",
      ...page.keywords,
      ...page.aliases,
      page.body,
    ].join(" ")
  );
}

function scoreDoc(page: DocPage, terms: readonly string[]): number {
  const title = normalizeSearchText(page.title);
  const hierarchy = normalizeSearchText(
    [
      sectionLabels[page.section],
      ...getDocBreadcrumbs(page).map(item => item.title),
    ].join(" ")
  );
  const aliases = normalizeSearchText(page.aliases.join(" "));
  const keywords = normalizeSearchText(page.keywords.join(" "));
  const body = searchableText(page);
  return terms.reduce(
    (score, term) =>
      score +
      (hasSearchTerm(title, term) ? 12 : 0) +
      (hasSearchTerm(aliases, term) ? 8 : 0) +
      (hasSearchTerm(keywords, term) ? 6 : 0) +
      (hasSearchTerm(hierarchy, term) ? 4 : 0) +
      (hasSearchTerm(body, term) ? 1 : 0),
    0
  );
}

export const searchDocs = (query: string): readonly DocPage[] => {
  const terms = searchTerms(query);
  if (terms.length === 0) return docsPages;
  return docsPages
    .filter(page => {
      const text = searchableText(page);
      return terms.every(term => hasSearchTerm(text, term));
    })
    .sort(
      (a, b) => scoreDoc(b, terms) - scoreDoc(a, terms) || a.order - b.order
    );
};

export const docsBySection = (section: DocSection): readonly DocPage[] =>
  docsPages.filter(page => page.section === section);

export const getDocBreadcrumbs = (page: DocPage): readonly DocPage[] => {
  const breadcrumbs: DocPage[] = [];
  let parent = page.parent;
  while (parent) {
    const parentPage = resolveDocPageRef(parent);
    if (!parentPage) break;
    breadcrumbs.unshift(parentPage);
    parent = parentPage.parent;
  }
  return breadcrumbs;
};

export const adjacentDocs = (
  page: DocPage
): { previous?: DocPage; next?: DocPage } => {
  const siblings = docsPages.filter(item =>
    page.parent
      ? item.parent === page.parent && item.kind === "page"
      : item.section === page.section &&
        item.kind === "page" &&
        item.parent === undefined
  );
  const index = siblings.findIndex(item => item.slug === page.slug);
  return {
    previous: index > 0 ? siblings[index - 1] : undefined,
    next:
      index >= 0 && index < siblings.length - 1
        ? siblings[index + 1]
        : undefined,
  };
};

export const sectionLabels: Record<DocSection, string> = {
  start: "Start here",
  concepts: "Concepts",
  api: "API reference",
  "use-cases": "Use cases",
  learning: "Learning courses",
  contributors: "Contributors",
  troubleshooting: "Troubleshooting",
};
