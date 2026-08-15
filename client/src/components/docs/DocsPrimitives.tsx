// Signal Archive primitive reminder: code, callouts, and headings should read like trace artifacts, not generic cards.
import { useState, type ReactNode } from "react";
import { Check, ChevronLeft, ChevronRight, Clipboard } from "lucide-react";
import { Link } from "wouter";

const codeTokens =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|from|const|new|return|if|await|async|true|false|class|extends|as|export|interface|type|for|of|in|function|async|readonly)\b|\b\d+\b)/g;

function highlightCode(code: string): ReactNode[] {
  const output: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  codeTokens.lastIndex = 0;
  while ((match = codeTokens.exec(code))) {
    if (match.index > last) output.push(code.slice(last, match.index));
    const value = match[0];
    const kind =
      value.startsWith("//") || value.startsWith("/*")
        ? "code-comment"
        : value.startsWith('"') ||
            value.startsWith("'") ||
            value.startsWith("`")
          ? "code-string"
          : /^\d+$/.test(value)
            ? "code-number"
            : "code-keyword";
    output.push(
      <span className={kind} key={`${match.index}-${value}`}>
        {value}
      </span>
    );
    last = match.index + value.length;
  }
  if (last < code.length) output.push(code.slice(last));
  return output;
}

export function CodeBlock({
  code,
  language = "ts",
  label = "example",
  copyLabel = "Copy",
  copiedLabel = "Copied",
}: {
  code: string;
  language?: string;
  label?: string;
  copyLabel?: string;
  copiedLabel?: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div className="code-card my-7 overflow-hidden border border-[#273c45] bg-[#14242d] shadow-[0_18px_42px_rgba(20,36,45,.12)]">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#102027] px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <i className="h-2 w-2 rounded-full bg-[#d86b39]" />
            <i className="h-2 w-2 rounded-full bg-[#9bb0ba]" />
            <i className="h-2 w-2 rounded-full bg-[#0e7c70]" />
          </div>
          <span className="docs-mono text-[9px] uppercase tracking-[.16em] text-[#0e7c70]">
            TRACE //
          </span>
          <span className="docs-mono text-[10px] uppercase tracking-[.18em] text-[#d8e7e3]">
            {label}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="docs-mono text-[9px] uppercase tracking-[.14em] text-[#6f8b90]">
            artifact / {language}
          </span>
          <button
            type="button"
            onClick={copy}
            className="flex items-center gap-1.5 text-[11px] text-[#b8cecb] transition-colors hover:text-white"
            aria-label={copyLabel}
          >
            {copied ? <Check size={13} /> : <Clipboard size={13} />}
            {copied ? copiedLabel : copyLabel}
          </button>
        </div>
      </div>
      <div className="flex overflow-x-auto">
        <div className="docs-mono select-none border-r border-white/10 bg-white/[.025] px-3 py-4 text-right text-[11px] leading-6 text-[#577078]">
          {code.split("\n").map((_, index) => (
            <div key={index}>{String(index + 1).padStart(2, "0")}</div>
          ))}
        </div>
        <pre className="docs-mono min-w-0 flex-1 px-5 py-4 text-[12px] leading-6 text-[#d8e7e3]">
          <code>{highlightCode(code)}</code>
        </pre>
      </div>
    </div>
  );
}

export function SectionHeading({
  number,
  eyebrow,
  title,
}: {
  number: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="relative mb-7 border-b border-[#d5e1df] pb-5">
      <span className="absolute -left-5 top-1 hidden h-8 w-1 bg-[#0e7c70] xl:block" />
      <div className="section-kicker mb-3 flex items-center gap-2">
        <span className="inline-flex h-5 min-w-5 items-center justify-center bg-[#0e7c70] px-1 text-white">
          {number}
        </span>
        <span className="h-px w-8 bg-[#0e7c70]/60" />
        {eyebrow}
      </div>
      <h1 className="docs-display text-[2.7rem] font-semibold leading-[.94] tracking-[-.03em] text-[#14242d] md:text-[4.25rem]">
        {title}
      </h1>
    </div>
  );
}

export function Callout({
  label,
  children,
  tone = "teal",
}: {
  label: string;
  children: ReactNode;
  tone?: "teal" | "orange";
}) {
  return (
    <aside
      className={`my-7 border-l-4 ${tone === "orange" ? "border-[#d86b39] bg-[#fbefe8]" : "border-[#0e7c70] bg-[#e8f3f0]"} px-5 py-4`}
    >
      <div className="section-kicker mb-2">{label}</div>
      <div className="text-sm leading-6 text-[#53676c]">{children}</div>
    </aside>
  );
}

export function PageIntro({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="border-b border-[#d5e1df] bg-[#eef4f1] px-5 py-14 md:px-10 md:py-20 xl:px-20">
      <div className="max-w-[820px]">
        <div className="mb-6 flex items-center gap-3">
          <span className="section-kicker">{eyebrow}</span>
          <span className="docs-mono border border-[#bcd1cc] px-2 py-1 text-[10px] text-[#0e7c70]">
            route / live
          </span>
        </div>
        <SectionHeading number="" eyebrow="" title={title} />
        <p className="max-w-[700px] text-lg leading-8 text-[#53676c]">
          {intro}
        </p>
      </div>
    </section>
  );
}

export function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="my-7 overflow-hidden border border-[#d5e1df] bg-white/70">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-[#e9f0ee]">
            {headers.map(header => (
              <th
                key={header}
                className="docs-mono px-4 py-3 text-[10px] uppercase tracking-[.12em] text-[#587072]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={`${row[0]}-${rowIndex}`}
              className="border-t border-[#d5e1df]"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={`${rowIndex}-${cellIndex}`}
                  className={`${cellIndex === 0 ? "docs-mono text-xs font-medium text-[#0e7c70]" : "leading-6 text-[#53676c]"} px-4 py-3 align-top`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DocsPager({
  previous,
  next,
  labels,
}: {
  previous?: { href: string; eyebrow: string; title: string };
  next?: { href: string; eyebrow: string; title: string };
  labels: { previous: string; next: string };
}) {
  return (
    <nav
      aria-label="Page navigation"
      className="mt-14 grid gap-3 border-t border-[#d5e1df] pt-5 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          href={previous.href}
          className="group border border-[#cbdad7] bg-[#f8faf8] p-4 transition-colors hover:border-[#0e7c70] hover:bg-white"
        >
          <span className="docs-mono flex items-center gap-2 text-[10px] uppercase tracking-[.12em] text-[#819496]">
            <ChevronLeft size={13} />
            {labels.previous}
          </span>
          <span className="mt-3 block text-xs text-[#0e7c70]">
            {previous.eyebrow}
          </span>
          <span className="mt-1 block text-lg font-semibold text-[#14242d] group-hover:text-[#0e7c70]">
            {previous.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={next.href}
          className="group border border-[#0e7c70] bg-[#0e7c70] p-4 text-white transition-colors hover:bg-[#09665d]"
        >
          <span className="docs-mono flex items-center justify-end gap-2 text-[10px] uppercase tracking-[.12em] text-[#bde4dd]">
            {labels.next}
            <ChevronRight size={13} />
          </span>
          <span className="mt-3 block text-right text-xs text-[#bde4dd]">
            {next.eyebrow}
          </span>
          <span className="mt-1 block text-right text-lg font-semibold">
            {next.title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}

export function CodeTabs({
  tabs,
  active,
  onChange,
  labels,
}: {
  tabs: Array<{ id: string; label: string; code: string; language?: string }>;
  active: string;
  onChange: (id: string) => void;
  labels?: { copy: string; copied: string };
}) {
  const selected = tabs.find(tab => tab.id === active) ?? tabs[0];
  return (
    <div>
      <div
        className="mb-3 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Code variants"
      >
        {tabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tab.id === selected.id}
            onClick={() => onChange(tab.id)}
            className={`border px-3 py-2 text-xs font-semibold transition-colors ${tab.id === selected.id ? "border-[#0e7c70] bg-[#0e7c70] text-white" : "border-[#cbdad7] text-[#53676c] hover:border-[#0e7c70]"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <CodeBlock
        code={selected.code}
        language={selected.language}
        label={`variant / ${selected.label}`}
        copyLabel={labels?.copy}
        copiedLabel={labels?.copied}
      />
    </div>
  );
}
