// Signal Archive index records: flat editorial rows expose trace metadata instead of generic SaaS cards.
import { Link } from "wouter";
import {
  docsPages,
  getDocBreadcrumbs,
  getDocPage,
  sectionLabels,
  type DocPage,
  type DocSection,
} from "@/lib/docsContent";

const archiveLabels: Record<DocSection, string> = {
  start: "Entry record",
  concepts: "Definition record",
  api: "API trace",
  "use-cases": "Workload record",
  learning: "Course sequence",
  contributors: "Registry operation",
  troubleshooting: "Recovery record",
};

function isRiskRecord(page: DocPage): boolean {
  return /interrupt|approval|repair|checkpoint|risk/i.test(
    `${page.slug} ${page.title}`
  );
}

export default function DocsIndex({
  section,
  title,
  description,
  slug,
}: {
  section: DocSection;
  title: string;
  description: string;
  slug: string;
}) {
  const indexPage = getDocPage(slug);
  const pages = docsPages
    .filter(page => page.parent === slug)
    .sort((a, b) => a.order - b.order);
  const breadcrumbs = indexPage ? getDocBreadcrumbs(indexPage) : [];

  return (
    <article className="mx-auto max-w-[980px] px-5 py-10 md:px-10 md:py-14 xl:px-16">
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 text-[11px] text-[#819496]"
      >
        <Link href="/" className="hover:text-[#0e7c70]">
          Docs
        </Link>
        {breadcrumbs.map(item => (
          <span key={item.slug} className="flex items-center gap-2">
            <span>/</span>
            <Link href={item.route} className="hover:text-[#0e7c70]">
              {item.title}
            </Link>
          </span>
        ))}
        <span>/</span>
        <span className="text-[#53676c]">{title}</span>
      </nav>
      <header className="mb-8 border-b border-[#d5e1df] pb-8">
        <div className="section-kicker mb-4 text-[#0e7c70]">
          {sectionLabels[section]} / {archiveLabels[section]}
        </div>
        <h1 className="docs-display text-5xl font-semibold leading-[.96] tracking-[-.04em] text-[#14242d] md:text-7xl">
          {title}
        </h1>
        <p className="mt-5 max-w-[760px] text-lg leading-8 text-[#53676c]">
          {description}
        </p>
      </header>
      <div className="divide-y divide-[#cbdad7] border-y border-[#cbdad7]">
        {pages.map((page, index) => {
          const risk = isRiskRecord(page);
          return (
            <Link
              key={page.slug}
              href={page.route}
              className="group block bg-white/30 px-4 py-6 transition-colors hover:bg-white/80 md:px-5"
            >
              <div className="grid gap-4 md:grid-cols-[72px_minmax(0,1fr)_160px] md:items-start">
                <div className="flex items-center gap-2">
                  <span
                    className={`docs-mono text-sm font-semibold ${risk ? "text-[#dc6b38]" : "text-[#0e7c70]"}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-7 bg-[#cbdad7]" />
                </div>
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="docs-mono text-[10px] uppercase tracking-[.12em] text-[#819496]">
                      {archiveLabels[page.section]}
                    </span>
                    {risk ? (
                      <span className="docs-mono border border-[#dc6b38]/40 px-1.5 py-0.5 text-[9px] uppercase tracking-[.1em] text-[#dc6b38]">
                        risk / interrupt
                      </span>
                    ) : null}
                  </div>
                  <h2 className="text-xl font-semibold text-[#14242d] group-hover:text-[#0e7c70]">
                    {page.title}
                  </h2>
                  <p className="mt-2 max-w-[680px] text-sm leading-6 text-[#64797b]">
                    {page.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {page.keywords.slice(0, 5).map(keyword => (
                      <span
                        key={keyword}
                        className="docs-mono text-[10px] uppercase tracking-[.1em] text-[#819496]"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right md:pt-1">
                  <div className="docs-mono text-[10px] uppercase tracking-[.1em] text-[#819496]">
                    Trace route
                  </div>
                  <div className="mt-1 break-words font-mono text-[10px] text-[#53676c]">
                    {page.route}
                  </div>
                  {page.source ? (
                    <div className="mt-3 text-[10px] leading-4 text-[#819496]">
                      {page.source.split(",")[0]}
                    </div>
                  ) : null}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </article>
  );
}
