// Signal Archive shell reminder: keep the docs shell light, precise, and instrumented.
// The display brand is Langgraph-Toolkit; @langgraph/* remains the canonical npm identifier.
import { useEffect, useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import { Check, ChevronRight, Clipboard, Github, Menu, Search, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { localeOptions, useI18n, type Locale } from "@/lib/i18n";

const MARK_IMAGE = "/manus-storage/signal-archive-mark_0126e9d4.png";
const routes = [
  { number: "01", key: "installation", path: "/installation" },
  { number: "02", key: "providers", path: "/providers" },
  { number: "03", key: "guides", path: "/guides" },
  { number: "04", key: "explain", path: "/explain" },
  { number: "05", key: "examples", path: "/examples" },
  { number: "06", key: "learning", path: "/learning" },
] as const;

const annotations: Record<string, string[]> = {
  "/": ["signal archive", "decision matrix", "runtime status"],
  "/installation": ["package surface", "first run", "boundary check"],
  "/providers": ["host binding", "lifecycle", "stream surface"],
  "/guides": ["public functions", "typed inputs", "failure modes"],
  "/explain": ["architecture", "causal notes", "policy boundary"],
  "/examples": ["resource shape", "workload", "test surface"],
  "/learning": ["course map", "framework courses", "milestones"],
};

export function DocsShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { locale, copy, setLocale } = useI18n();
  const [mobileNav, setMobileNav] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const activePath = location === "/" ? "/" : routes.find((route) => location.startsWith(route.path))?.path ?? location;
  const filtered = useMemo(() => routes.filter((route) => copy.nav[route.key].toLowerCase().includes(query.toLowerCase())), [copy.nav, query]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setMobileNav(false);
  }, [location]);

  const copyLink = async () => {
    await navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const changeLocale = (event: ChangeEvent<HTMLSelectElement>) => setLocale(event.target.value as Locale);

  return <div className="min-h-screen bg-[#f4f7f5] text-[#14242d]">
    <header className="sticky top-0 z-40 border-b border-[#d5e1df] bg-[#f4f7f5]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1500px] items-center gap-4 px-5 lg:px-8">
        <button type="button" className="inline-flex h-9 w-9 items-center justify-center border border-[#cbdad7] lg:hidden" onClick={() => setMobileNav((value) => !value)} aria-label={copy.traceMap}>{mobileNav ? <X size={18} /> : <Menu size={18} />}</button>
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center border border-[#0e7c70] bg-[#e9f5f2] p-1 shadow-[4px_4px_0_#c9ded9]"><img src={MARK_IMAGE} alt="Langgraph-Toolkit mark" className="h-full w-full object-contain" /><i className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#0e7c70]" /></span>
          <span className="min-w-0"><span className="docs-mono block truncate text-[17px] font-semibold tracking-[-.02em]"><span className="text-[#14242d]">Langgraph</span><span className="mx-0.5 text-[#0e7c70]">-</span><span className="text-[#0e7c70]">Toolkit</span><i className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#0e7c70] align-middle" /></span><span className="docs-mono hidden text-[9px] uppercase tracking-[.1em] text-[#819496] sm:block">@langgraph-toolkit/core</span></span>
        </Link>
        <div className="hidden h-5 w-px bg-[#cbdad7] lg:block" />
        <div className="hidden items-center gap-2 text-xs text-[#6a7e81] lg:flex"><span className="docs-mono text-[10px] text-[#0e7c70]">{copy.docs}</span><ChevronRight size={13} /><span>{copy.runtime}</span></div>
        <div className="ml-auto flex items-center gap-2"><label className="sr-only" htmlFor="locale">{copy.language}</label><select id="locale" value={locale} onChange={changeLocale} className="h-9 border border-[#cbdad7] bg-transparent px-2 text-[10px] font-semibold tracking-[.12em] text-[#53676c] outline-none focus:border-[#0e7c70]">{localeOptions.map((option) => <option key={option.code} value={option.code}>{option.label}</option>)}</select><button type="button" onClick={copyLink} className="hidden items-center gap-2 border border-[#cbdad7] px-3 py-2 text-xs font-medium text-[#53676c] transition-colors hover:border-[#0e7c70] hover:text-[#0e7c70] sm:flex">{copied ? <Check size={14} /> : <Clipboard size={14} />}{copied ? copy.copied : copy.copyLink}</button><a href="https://github.com/Langgraph-Toolkit/docs" target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center border border-[#cbdad7] text-[#53676c] transition-colors hover:border-[#0e7c70] hover:text-[#0e7c70]" aria-label={copy.openGithub}><Github size={16} /></a></div>
      </div>
    </header>
    <div className="mx-auto grid max-w-[1500px] grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)_220px]">
      <aside className={`${mobileNav ? "block" : "hidden"} fixed inset-x-0 top-[68px] z-30 max-h-[calc(100vh-68px)] overflow-y-auto border-b border-[#d5e1df] bg-[#eef4f1] p-5 lg:sticky lg:top-[68px] lg:block lg:h-[calc(100vh-68px)] lg:border-b-0 lg:border-r lg:p-6`}>
        <div className="mb-5 flex items-center justify-between"><span className="section-kicker text-[#0e7c70]">{copy.traceMap}</span><span className="docs-mono text-[10px] text-[#819496]">06 / {copy.nav.learning}</span></div>
        <div className="mb-4 flex items-center gap-2 border border-[#cbdad7] bg-[#f4f7f5] px-3 py-2"><Search size={14} className="text-[#0e7c70]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.search} className="w-full bg-transparent text-xs outline-none placeholder:text-[#819496]" /></div>
        <div className="relative ml-1 border-l border-[#0e7c70]/35 pl-4">{filtered.map((route) => <Link key={route.path} href={route.path} aria-current={activePath === route.path ? "page" : undefined} className={`group relative mb-1 block border-l-2 py-2 pl-3 text-left transition-colors ${activePath === route.path ? "border-[#0e7c70] text-[#0e7c70]" : "border-transparent text-[#64797b] hover:border-[#9bbfba] hover:text-[#14242d]"}`}><span className={`absolute -left-[22px] top-[13px] h-2.5 w-2.5 rounded-full border-2 ${activePath === route.path ? "border-[#0e7c70] bg-[#0e7c70] shadow-[0_0_0_3px_#d9ebe7]" : "border-[#b7cac6] bg-[#eef4f1]"}`} /><span className="docs-mono mr-2 text-[10px] opacity-70">{route.number}</span><span className="text-[12px] font-medium">{copy.nav[route.key]}</span>{activePath === route.path && <span className="float-right docs-mono text-[9px] uppercase tracking-[.12em] text-[#0e7c70]">{copy.active}</span>}</Link>)}</div>
        <div className="mt-10 border-t border-[#d5e1df] pt-5"><div className="section-kicker mb-3">{copy.runtimeStatus}</div><div className="docs-mono text-[11px] leading-5 text-[#6a7e81]"><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[#0e7c70]" />{copy.status}<br /><span className="text-[#0e7c70]">v0.2.0 / MCP-ready</span></div></div>
      </aside>
      <main className="min-w-0">{children}</main>
      <aside className="hidden border-l border-[#d5e1df] bg-[#eef4f1] px-5 py-8 xl:block"><div className="section-kicker mb-5">{copy.traceMap}</div><div className="border-l border-[#0e7c70]/35 pl-4">{(annotations[activePath] ?? annotations["/"]).map((item, index) => <div key={item} className="relative mb-4 text-xs text-[#64797b]"><span className="absolute -left-[21px] top-1 h-2 w-2 rounded-full border border-[#0e7c70] bg-[#eef4f1]" /><span className="docs-mono mr-2 text-[10px] text-[#0e7c70]">0{index + 1}</span>{item}</div>)}</div><div className="mt-12 border-t border-[#d5e1df] pt-5"><div className="section-kicker mb-3">{copy.runtimeStatus}</div><div className="docs-mono text-[10px] leading-5 text-[#64797b]">{activePath}<br /><span className="text-[#0e7c70]">{copy.status}</span></div></div></aside>
    </div>
  </div>;
}
