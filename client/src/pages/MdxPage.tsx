// Style direction: Signal Archive. Present documentation as a traceable editorial record with visible source mapping, calm contrast, and direct navigation.
// Signal Archive: MDX headings become indexed records with trace dividers; code remains the primary artifact and orange stays reserved for risk states.
import type { ReactNode } from "react";
import { Link } from "wouter";
import { CodeBlock, DocsPager } from "@/components/docs/DocsPrimitives";
import {
  adjacentDocs,
  docsPages,
  getDocBreadcrumbs,
  getDocPage,
  type DocPage,
} from "@/lib/docsContent";
import { useI18n } from "@/lib/i18n";

function inline(text: string): ReactNode[] {
  const parts = text
    .split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^\)]+\))/g)
    .filter(Boolean);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`"))
      return (
        <code
          key={index}
          className="rounded bg-[#e8f3f0] px-1.5 py-0.5 font-mono text-[.88em] text-[#0e7c70]"
        >
          {part.slice(1, -1)}
        </code>
      );
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^\)]+)\)$/);
    if (link) {
      const [label, href] = [link[1], link[2]];
      return href.startsWith("/") ? (
        <Link
          key={index}
          href={href}
          className="text-[#0e7c70] underline decoration-[#9bbfba] underline-offset-4"
        >
          {label}
        </Link>
      ) : (
        <a
          key={index}
          href={href}
          className="text-[#0e7c70] underline decoration-[#9bbfba] underline-offset-4"
        >
          {label}
        </a>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

function tableCells(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map(cell => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const cells = tableCells(line);
  return cells.length > 1 && cells.every(cell => /^:?-{3,}:?$/.test(cell));
}

function MarkdownTable({
  rows,
  source,
}: {
  rows: string[][];
  source?: string;
}): ReactNode {
  const [header, ...body] = rows;
  return (
    <div className="my-8 overflow-hidden border border-[#cbdad7] bg-white/80 shadow-[0_12px_28px_rgba(20,36,45,.05)]">
      <div className="overflow-x-auto">
        <table
          className="min-w-full border-collapse text-left text-sm"
          data-source={source}
        >
          <thead className="bg-[#e8f1ee]">
            <tr>
              {header.map((cell, cellIndex) => (
                <th
                  key={`header-${cellIndex}`}
                  scope="col"
                  className="whitespace-nowrap border-b border-[#cbdad7] px-4 py-3 font-mono text-[10px] uppercase tracking-[.12em] text-[#48666b]"
                >
                  {inline(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, rowIndex) => (
              <tr
                key={`row-${rowIndex}`}
                className="border-b border-[#dfe9e6] last:border-b-0 even:bg-[#f8faf8]"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={`cell-${rowIndex}-${cellIndex}`}
                    className={`${cellIndex === 0 ? "font-mono text-xs font-medium text-[#0e7c70]" : "leading-6 text-[#53676c]"} min-w-[10rem] px-4 py-3 align-top`}
                  >
                    {inline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MdxBody({ body, source }: { body: string; source?: string }) {
  const lines = body.split("\n");
  const nodes: ReactNode[] = [];
  let code: string[] = [];
  let language = "text";
  let inCode = false;
  let codeIndex = 0;
  let sectionIndex = 0;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (line.startsWith("```")) {
      if (inCode) {
        nodes.push(
          <CodeBlock
            key={`code-${codeIndex}`}
            code={code.join("\n")}
            language={language}
            label={`${source ?? "mdx"} / example ${codeIndex + 1}`}
          />
        );
        code = [];
        codeIndex += 1;
        inCode = false;
      } else {
        language = line.slice(3).trim() || "text";
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      code.push(line);
      continue;
    }
    if (
      line.trim().startsWith("|") &&
      index + 1 < lines.length &&
      isTableSeparator(lines[index + 1])
    ) {
      const rows: string[][] = [tableCells(line)];
      let tableEnd = index + 2;
      while (
        tableEnd < lines.length &&
        lines[tableEnd].trim().startsWith("|")
      ) {
        rows.push(tableCells(lines[tableEnd]));
        tableEnd += 1;
      }
      const columnCount = rows[0].length;
      if (rows.slice(1).every(row => row.length === columnCount)) {
        nodes.push(
          <MarkdownTable key={`table-${index}`} rows={rows} source={source} />
        );
        index = tableEnd - 1;
        continue;
      }
    }
    if (line.startsWith("# "))
      nodes.push(
        <h1
          key={index}
          className="docs-display mt-10 text-4xl font-semibold tracking-[-.03em] text-[#14242d]"
        >
          {inline(line.slice(2))}
        </h1>
      );
    else if (line.startsWith("## ")) {
      sectionIndex += 1;
      nodes.push(
        <div key={index} className="mt-10 border-t border-[#d5e1df] pt-5">
          <div className="mb-2 flex items-center gap-2">
            <span className="docs-mono text-[10px] uppercase tracking-[.12em] text-[#0e7c70]">
              REC-{String(sectionIndex).padStart(2, "0")} / SECTION
            </span>
            <span className="h-px flex-1 bg-[#d5e1df]" />
            <span className="docs-mono text-[9px] uppercase tracking-[.1em] text-[#819496]">
              source mapped
            </span>
          </div>
          <h2 className="docs-display text-2xl font-semibold text-[#14242d]">
            {inline(line.slice(3))}
          </h2>
        </div>
      );
    } else if (line.startsWith("### "))
      nodes.push(
        <h3 key={index} className="mt-7 text-lg font-semibold text-[#14242d]">
          {inline(line.slice(4))}
        </h3>
      );
    else if (line.startsWith("> "))
      nodes.push(
        <blockquote
          key={index}
          className="my-5 border-l-2 border-[#0e7c70] bg-[#e9f5f2] px-4 py-3 text-sm leading-6 text-[#53676c]"
        >
          {inline(line.slice(2))}
        </blockquote>
      );
    else if (line.startsWith("- "))
      nodes.push(
        <li
          key={index}
          className="ml-5 list-disc text-sm leading-7 text-[#53676c]"
        >
          {inline(line.slice(2))}
        </li>
      );
    else if (/^\d+\. /.test(line))
      nodes.push(
        <li
          key={index}
          className="ml-5 list-decimal text-sm leading-7 text-[#53676c]"
        >
          {inline(line.replace(/^\d+\. /, ""))}
        </li>
      );
    else if (line.trim().startsWith("|"))
      nodes.push(
        <p
          key={index}
          className="my-4 max-w-[780px] text-[15px] leading-7 text-[#53676c]"
        >
          {inline(line.replace(/^\|\s*|\s*\|$/g, "").replace(/\|/g, " · "))}
        </p>
      );
    else if (line.trim())
      nodes.push(
        <p
          key={index}
          className="my-4 max-w-[780px] text-[15px] leading-7 text-[#53676c]"
        >
          {inline(line)}
        </p>
      );
  }
  return <div>{nodes}</div>;
}

function Breadcrumbs({ page }: { page: DocPage }) {
  const parents = getDocBreadcrumbs(page);
  const sectionPage = docsPages.find(
    candidate =>
      candidate.section === page.section &&
      candidate.kind === "index" &&
      candidate.parent === undefined
  );
  const items = [sectionPage, ...parents].filter(
    (item, index, all): item is DocPage =>
      item !== undefined &&
      all.findIndex(candidate => candidate?.slug === item.slug) === index &&
      item.slug !== page.slug
  );
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-8 flex flex-wrap items-center gap-2 text-[11px] text-[#819496]"
    >
      <Link href="/" className="hover:text-[#0e7c70]">
        Docs
      </Link>
      {items.map(item => (
        <span key={item.slug} className="flex items-center gap-2">
          <span>/</span>
          <Link href={item.route} className="hover:text-[#0e7c70]">
            {item.title}
          </Link>
        </span>
      ))}
      <span>/</span>
      <span className="text-[#53676c]">{page.title}</span>
    </nav>
  );
}

export default function MdxPage({ slug }: { slug: string }) {
  const page = getDocPage(slug);
  const { copy } = useI18n();
  if (!page)
    return (
      <section className="p-10">
        <h1 className="text-2xl font-semibold">Document not found</h1>
      </section>
    );
  const adjacent = adjacentDocs(page);
  return (
    <article className="mx-auto max-w-[980px] px-5 py-10 md:px-10 md:py-14 xl:px-16">
      <Breadcrumbs page={page} />
      <div className="mb-8 border-b border-[#d5e1df] pb-8">
        <div className="section-kicker mb-4 text-[#0e7c70]">
          {page.section} / {page.slug}
        </div>
        <h1 className="docs-display max-w-[820px] text-5xl font-semibold leading-[.96] tracking-[-.04em] text-[#14242d] md:text-7xl">
          {page.title}
        </h1>
        <p className="mt-5 max-w-[760px] text-lg leading-8 text-[#53676c]">
          {page.description}
        </p>
        {page.source ? (
          <p className="mt-4 max-w-[760px] border-l-2 border-[#0e7c70] pl-3 font-mono text-[11px] leading-5 text-[#819496]">
            Source: {page.source}
          </p>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-2">
          {[...page.keywords, ...page.aliases].map((keyword: string) => (
            <span
              key={keyword}
              className="docs-mono border border-[#cbdad7] px-2 py-1 text-[10px] uppercase tracking-[.1em] text-[#819496]"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
      <MdxBody body={page.body} source={page.sourcePath} />
      <DocsPager
        previous={
          adjacent.previous
            ? {
                href: adjacent.previous.route,
                eyebrow: adjacent.previous.section,
                title: adjacent.previous.title,
              }
            : undefined
        }
        next={
          adjacent.next
            ? {
                href: adjacent.next.route,
                eyebrow: adjacent.next.section,
                title: adjacent.next.title,
              }
            : undefined
        }
        labels={{ previous: copy.previous, next: copy.next }}
      />
    </article>
  );
}
