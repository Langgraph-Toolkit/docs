// Style direction: Signal Archive. Keep the docs shell editorial, instrument-like, asymmetric, and precise. Prefer visible hierarchy over decorative cards.
// Signal Archive: the shell is a three-rail instrument; the right rail is a working record inspector, not decorative chrome.
import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Clipboard,
  Github,
  Menu,
  Search,
  X,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { localeOptions, useI18n, type Locale } from "@/lib/i18n";
import {
  adjacentDocs,
  docsPages,
  getDocBreadcrumbs,
  getDocPage,
  searchDocs,
  sectionLabels,
  type DocPage,
  type DocSection,
} from "@/lib/docsContent";
const sectionOrder: readonly DocSection[] = [
  "start",
  "concepts",
  "api",
  "use-cases",
  "learning",
  "contributors",
  "troubleshooting",
];

function pageMatches(page: DocPage, location: string): boolean {
  const pathname = location.split("?")[0]?.split("#")[0] ?? "/";
  return pathname === page.route || pathname.startsWith(`${page.route}/`);
}

function childrenOf(
  pages: readonly DocPage[],
  parent?: string
): readonly DocPage[] {
  return pages
    .filter(page => page.parent === parent)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

function NavigationItem({
  page,
  pages,
  location,
  depth = 0,
}: {
  page: DocPage;
  pages: readonly DocPage[];
  location: string;
  depth?: number;
}) {
  const children = childrenOf(pages, page.slug);
  const active = pageMatches(page, location);
  return (
    <div className={depth > 0 ? "ml-3 border-l border-[#cbdad7] pl-3" : ""}>
      <Link
        href={page.route}
        aria-current={active ? "page" : undefined}
        className={`group relative block border-l-2 py-1.5 pl-3 text-xs transition-colors ${active ? "border-[#0e7c70] bg-[#e2efeb]/70 text-[#0e7c70] shadow-[-3px_0_0_#0e7c70]" : "border-transparent text-[#64797b] hover:border-[#9bbfba] hover:text-[#14242d]"}`}
      >
        <span className="flex items-center gap-1.5 font-medium">
          {children.length > 0 ? (
            <ChevronDown size={11} className="shrink-0 text-[#0e7c70]" />
          ) : (
            <span className="w-[11px] shrink-0" />
          )}
          <span>{page.title}</span>
        </span>
        <span className="mt-0.5 block pl-[17px] text-[10px] leading-4 text-[#819496] group-hover:text-[#64797b]">
          {page.description}
        </span>
      </Link>
      {children.length > 0 ? (
        <div className="mt-1 space-y-1">
          {children.map(child => (
            <NavigationItem
              key={child.slug}
              page={child}
              pages={pages}
              location={location}
              depth={depth + 1}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function NavigationTree({
  pages,
  location,
}: {
  pages: readonly DocPage[];
  location: string;
}) {
  const groups = sectionOrder
    .map(section => ({
      section,
      pages: pages.filter(
        page =>
          page.section === section &&
          (page.parent === undefined ||
            pages.every(candidate => candidate.slug !== page.parent))
      ),
    }))
    .filter(group => group.pages.length > 0);
  return (
    <div className="space-y-5">
      {groups.map((group, groupIndex) => (
        <section key={group.section}>
          <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.14em] text-[#819496]">
            <ChevronDown size={12} />
            <span className="docs-mono text-[#0e7c70]">
              {String(groupIndex + 1).padStart(2, "0")}
            </span>
            {sectionLabels[group.section]}
          </div>
          <div className="relative space-y-1 border-l-2 border-[#0e7c70]/35 pl-3 before:absolute before:-left-[5px] before:top-0 before:h-2 before:w-2 before:rounded-full before:border before:border-[#0e7c70] before:bg-[#eef4f1]">
            {group.pages
              .sort((a, b) => a.order - b.order)
              .map(page => (
                <NavigationItem
                  key={page.slug}
                  page={page}
                  pages={pages}
                  location={location}
                />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function DocsShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { locale, copy, setLocale } = useI18n();
  const [mobileNav, setMobileNav] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const filtered = useMemo(() => searchDocs(query), [query]);
  const currentPage = getDocPage(location);
  const currentTrail = currentPage ? getDocBreadcrumbs(currentPage) : [];
  const adjacent = currentPage ? adjacentDocs(currentPage) : {};
  const localSections = currentPage
    ? childrenOf(docsPages, currentPage.slug)
    : [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setMobileNav(false);
  }, [location]);
  const copyLink = async () => {
    await navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };
  const changeLocale = (event: ChangeEvent<HTMLSelectElement>) =>
    setLocale(event.target.value as Locale);

  return (
    <div className="min-h-screen bg-[#f4f7f5] text-[#14242d]">
      <header className="sticky top-0 z-40 border-b border-[#d5e1df] bg-[#f4f7f5]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1500px] items-center gap-4 px-5 lg:px-8">
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#cbdad7] lg:hidden"
            onClick={() => setMobileNav(value => !value)}
            aria-label={copy.traceMap}
          >
            {mobileNav ? <X size={18} /> : <Menu size={18} />}
          </button>
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span
              aria-label="Langgraph-Toolkit mark"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center border border-[#0e7c70] bg-[#e9f5f2] p-2 shadow-[4px_4px_0_#c9ded9]"
            >
              <span aria-hidden="true" className="relative block h-full w-full">
                <span className="absolute left-1 top-1 h-1.5 w-1.5 rounded-full bg-[#14242d]" />
                <span className="absolute bottom-1 left-1 h-1.5 w-1.5 rounded-full bg-[#0e7c70]" />
                <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#0e7c70]" />
                <span className="absolute left-[6px] top-[6px] h-[2px] w-[13px] origin-left rotate-90 bg-[#14242d]" />
                <span className="absolute left-[6px] bottom-[6px] h-[2px] w-[13px] bg-[#0e7c70]" />
              </span>
              <i className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#0e7c70]" />
            </span>
            <span className="min-w-0">
              <span className="docs-mono block truncate text-[17px] font-semibold tracking-[-.02em]">
                <span className="text-[#14242d]">Langgraph</span>
                <span
                  className="relative mx-1 inline-flex h-4 w-3 align-[-2px]"
                  aria-hidden="true"
                >
                  <span className="absolute left-1 top-0 h-4 w-px rotate-[32deg] bg-[#0e7c70]" />
                  <span className="absolute right-0 top-0 h-1.5 w-1.5 rounded-full bg-[#0e7c70]" />
                  <span className="absolute bottom-0 left-0 h-1 w-1 rounded-full bg-[#14242d]" />
                </span>
                <span className="text-[#0e7c70]">Toolkit</span>
                <i className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#0e7c70] align-middle" />
              </span>
              <span className="docs-mono hidden text-[9px] uppercase tracking-[.1em] text-[#819496] sm:block">
                @langgraph-toolkit/core
              </span>
            </span>
          </Link>
          <div className="hidden h-5 w-px bg-[#cbdad7] lg:block" />
          <div className="hidden items-center gap-2 text-xs text-[#6a7e81] lg:flex">
            <span className="docs-mono text-[10px] text-[#0e7c70]">
              {copy.docs}
            </span>
            <ChevronRight size={13} />
            <span>{copy.runtime}</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <label className="sr-only" htmlFor="locale">
              {copy.language}
            </label>
            <select
              id="locale"
              value={locale}
              onChange={changeLocale}
              className="h-9 border border-[#cbdad7] bg-transparent px-2 text-[10px] font-semibold tracking-[.12em] text-[#53676c] outline-none focus:border-[#0e7c70]"
            >
              {localeOptions.map(option => (
                <option key={option.code} value={option.code}>
                  {option.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={copyLink}
              className="hidden items-center gap-2 border border-[#cbdad7] px-3 py-2 text-xs font-medium text-[#53676c] transition-colors hover:border-[#0e7c70] hover:text-[#0e7c70] sm:flex"
            >
              {copied ? <Check size={14} /> : <Clipboard size={14} />}
              {copied ? copy.copied : copy.copyLink}
            </button>
            <a
              href="https://github.com/Langgraph-Toolkit/docs"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#cbdad7] text-[#53676c] transition-colors hover:border-[#0e7c70] hover:text-[#0e7c70]"
              aria-label={copy.openGithub}
            >
              <Github size={16} />
            </a>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)_220px]">
        <aside
          className={`${mobileNav ? "block" : "hidden"} fixed inset-x-0 top-[68px] z-30 max-h-[calc(100vh-68px)] overflow-y-auto border-b border-[#d5e1df] bg-[#eef4f1] p-5 lg:sticky lg:top-[68px] lg:block lg:h-[calc(100vh-68px)] lg:border-b-0 lg:border-r lg:p-6`}
        >
          <div className="mb-5 flex items-center justify-between">
            <span className="section-kicker text-[#0e7c70]">
              {copy.traceMap}
            </span>
            <span className="docs-mono text-[10px] text-[#819496]">
              {docsPages.length} indexed
            </span>
          </div>
          <div className="mb-5 flex items-center gap-2 border border-[#cbdad7] bg-[#f4f7f5] px-3 py-2">
            <Search size={14} className="text-[#0e7c70]" />
            <label className="sr-only" htmlFor="docs-search">
              {copy.search}
            </label>
            <input
              id="docs-search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder={`${copy.search} · interrupt, models, nodes`}
              className="w-full bg-transparent text-xs outline-none placeholder:text-[#819496]"
            />
          </div>
          {query ? (
            <div className="mb-5 space-y-1 border-l border-[#0e7c70]/30 pl-3">
              {filtered.length > 0 ? (
                filtered.map(page => (
                  <Link
                    key={page.slug}
                    href={page.route}
                    className="block border-l-2 border-transparent py-2 pl-3 text-xs text-[#53676c] hover:border-[#0e7c70] hover:text-[#0e7c70]"
                  >
                    <span className="font-semibold">{page.title}</span>
                    <span className="mt-0.5 block text-[10px] uppercase tracking-[.08em] text-[#0e7c70]">
                      {sectionLabels[page.section]} / {page.route}
                    </span>
                    <span className="mt-0.5 block text-[10px] leading-4 text-[#819496]">
                      {page.description}
                    </span>
                    <span className="mt-1 block text-[10px] text-[#0e7c70]">
                      {[...page.keywords, ...page.aliases]
                        .slice(0, 6)
                        .join(" · ")}
                    </span>
                  </Link>
                ))
              ) : (
                <p className="text-xs leading-5 text-[#819496]">
                  No indexed concept matched. Try `interrupt`, `models`,
                  `multi-agent`, `variables`, `MCP`, `Hugging Face`, `fal.ai`,
                  or `contributor`.
                </p>
              )}
            </div>
          ) : (
            <NavigationTree pages={docsPages} location={location} />
          )}
          <div className="mt-10 border-t border-[#d5e1df] pt-5">
            <div className="section-kicker mb-3">{copy.runtimeStatus}</div>
            <div className="docs-mono text-[11px] leading-5 text-[#6a7e81]">
              <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[#0e7c70]" />
              {copy.status}
              <br />
              <span className="text-[#0e7c70]">MDX / indexed / typed</span>
            </div>
          </div>
        </aside>
        <main className="relative min-w-0 before:absolute before:inset-x-10 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#0e7c70]/35 before:to-transparent">
          {children}
        </main>
        <aside className="hidden border-l border-[#d5e1df] bg-[#eef4f1] px-5 py-8 xl:block">
          <div className="section-kicker mb-5">{copy.traceMap}</div>
          <div className="border-l border-[#0e7c70]/35 pl-4">
            <div className="relative mb-4 text-xs text-[#64797b]">
              <span className="absolute -left-[21px] top-1 h-2 w-2 rounded-full border border-[#0e7c70] bg-[#eef4f1]" />
              <span className="docs-mono mr-2 text-[10px] text-[#0e7c70]">
                {currentPage?.kind === "index" ? "INDEX" : "PAGE"}
              </span>
              {currentPage?.route ?? location}
            </div>
            {currentPage ? (
              <div className="space-y-4 text-xs leading-5 text-[#64797b]">
                <div>
                  <div className="docs-mono text-[10px] uppercase tracking-[.1em] text-[#0e7c70]">
                    {sectionLabels[currentPage.section]} / record{" "}
                    {String(currentPage.order).padStart(2, "0")}
                  </div>
                  <div className="mt-1">{currentPage.description}</div>
                </div>
                <div className="border-t border-[#cbdad7] pt-3">
                  <div className="docs-mono text-[10px] uppercase tracking-[.1em] text-[#819496]">
                    Record status
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[#53676c]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0e7c70]" />
                    indexed / typed / source-mapped
                  </div>
                </div>
                {currentPage.source ? (
                  <div className="border-t border-[#cbdad7] pt-3">
                    <div className="docs-mono text-[10px] uppercase tracking-[.1em] text-[#819496]">
                      Source signal
                    </div>
                    <div className="mt-1 break-words font-mono text-[10px] text-[#53676c]">
                      {currentPage.source}
                    </div>
                  </div>
                ) : null}
                {currentTrail.length > 0 ? (
                  <div className="border-t border-[#cbdad7] pt-3">
                    <div className="docs-mono text-[10px] uppercase tracking-[.1em] text-[#819496]">
                      Path scope
                    </div>
                    <div className="mt-1">
                      {currentTrail.map(item => item.title).join(" / ")}
                    </div>
                  </div>
                ) : null}
                {localSections.length > 0 ? (
                  <div className="border-t border-[#cbdad7] pt-3">
                    <div className="docs-mono text-[10px] uppercase tracking-[.1em] text-[#819496]">
                      Local section map
                    </div>
                    <div className="mt-1 space-y-1">
                      {localSections.slice(0, 5).map(section => (
                        <Link
                          key={section.slug}
                          href={section.route}
                          className="block hover:text-[#0e7c70]"
                        >
                          {String(section.order).padStart(2, "0")} /{" "}
                          {section.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
                {adjacent.next || adjacent.previous ? (
                  <div className="border-t border-[#cbdad7] pt-3">
                    <div className="docs-mono text-[10px] uppercase tracking-[.1em] text-[#819496]">
                      Adjacent signal
                    </div>
                    {adjacent.previous ? (
                      <Link
                        href={adjacent.previous.route}
                        className="mt-1 block hover:text-[#0e7c70]"
                      >
                        Previous: {adjacent.previous.title}
                      </Link>
                    ) : null}
                    {adjacent.next ? (
                      <Link
                        href={adjacent.next.route}
                        className="mt-1 block hover:text-[#0e7c70]"
                      >
                        Next: {adjacent.next.title}
                      </Link>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="relative text-xs leading-5 text-[#64797b]">
                Select an indexed record to inspect its source, hierarchy, and
                adjacent signals.
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
