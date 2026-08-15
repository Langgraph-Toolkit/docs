// Signal Archive page reminder: orient readers by a concrete engineering decision, not an abstract slogan.
// Signal Archive: route cards are indexed archive records, not generic marketing cards; keep porcelain, navy, verdigris, and restrained trace texture.
import { Link } from "wouter";
import {
  ArrowUpRight,
  Boxes,
  Cable,
  GraduationCap,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { DataTable, Callout } from "@/components/docs/DocsPrimitives";

type RouteAccent = "teal" | "orange";
type RouteKey =
  | "installation"
  | "providers"
  | "guides"
  | "explain"
  | "examples"
  | "learning";

const routeCards: Array<{
  path: string;
  icon: typeof Terminal;
  number: string;
  accent: RouteAccent;
  key: RouteKey;
}> = [
  {
    path: "/installation",
    icon: Terminal,
    number: "01",
    accent: "teal",
    key: "installation",
  },
  {
    path: "/providers",
    icon: Cable,
    number: "02",
    accent: "teal",
    key: "providers",
  },
  { path: "/guides", icon: Boxes, number: "03", accent: "teal", key: "guides" },
  {
    path: "/explain",
    icon: ShieldCheck,
    number: "04",
    accent: "teal",
    key: "explain",
  },
  {
    path: "/examples",
    icon: Boxes,
    number: "05",
    accent: "teal",
    key: "examples",
  },
  {
    path: "/learning",
    icon: GraduationCap,
    number: "06",
    accent: "teal",
    key: "learning",
  },
];

export default function DocsHome() {
  const { copy } = useI18n();
  const content = copy.content.home;
  return (
    <div>
      <section className="relative overflow-hidden border-b border-[#d5e1df] bg-[#eef4f1] px-5 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24 xl:px-20">
        <div className="archive-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative max-w-[980px]">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="section-kicker text-[#0e7c70]">
              {copy.landing.eyebrow}
            </span>
            <span className="docs-mono text-[10px] text-[#819496]">
              Langgraph-Toolkit / v0.2 / typed runtime
            </span>
          </div>
          <h1 className="docs-display max-w-[900px] text-[4rem] font-semibold leading-[.86] tracking-[-.055em] text-[#14242d] md:text-[7.25rem]">
            {copy.landing.titleA}
            <br />
            <span className="text-[#0e7c70]">{copy.landing.titleB}</span>
          </h1>
          <p className="mt-9 max-w-[720px] text-lg leading-8 text-[#53676c]">
            {copy.landing.intro}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/installation"
              className="inline-flex items-center gap-2 bg-[#0e7c70] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              {copy.landing.start}
              <ArrowUpRight size={15} />
            </Link>
            <Link
              href="/learning"
              className="inline-flex items-center gap-2 border border-[#9bbfba] px-5 py-3 text-sm font-semibold text-[#14242d] transition-colors hover:border-[#0e7c70] hover:text-[#0e7c70]"
            >
              {copy.landing.explore}
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="mt-14 grid max-w-[720px] grid-cols-3 border-y border-[#cbdad7] py-4">
            <div>
              <div className="docs-display text-2xl font-semibold text-[#14242d]">
                1
              </div>
              <div className="section-kicker mt-1">{copy.landing.pureCore}</div>
            </div>
            <div>
              <div className="docs-display text-2xl font-semibold text-[#14242d]">
                4
              </div>
              <div className="section-kicker mt-1">{copy.landing.adapters}</div>
            </div>
            <div>
              <div className="docs-display text-2xl font-semibold text-[#14242d]">
                6
              </div>
              <div className="section-kicker mt-1">
                {copy.landing.guideSignals}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-b border-[#d5e1df] bg-[#f4f7f5] px-5 py-14 md:px-10 md:py-20 xl:px-20">
        <div className="grid gap-10 xl:grid-cols-[.8fr_1.2fr] xl:items-start">
          <div>
            <div className="section-kicker mb-3">02 / DECISION RECORD</div>
            <h2 className="docs-display text-4xl font-semibold tracking-[-.03em] md:text-6xl">
              {content.whyTitle}
            </h2>
            <p className="mt-5 max-w-[510px] text-base leading-7 text-[#53676c]">
              {content.whyBody}
            </p>
            <Callout label={content.decisionTitle}>
              {content.decisionBody}
            </Callout>
          </div>
          <div>
            <div className="section-kicker mb-3">
              {content.matrixTitle} / SOURCE MATRIX
            </div>
            <DataTable
              headers={[...content.matrixHeaders]}
              rows={content.matrixRows.map(row => [...row])}
            />
          </div>
        </div>
      </section>
      <section className="border-b border-[#d5e1df] bg-white px-5 py-12 md:px-10 md:py-16 xl:px-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="section-kicker mb-3">03 / OUTCOME RECORD</div>
            <h2 className="docs-display text-3xl font-semibold tracking-[-.03em] md:text-5xl">
              {content.outcomeTitle}
            </h2>
            <p className="mt-4 max-w-[620px] text-base leading-7 text-[#53676c]">
              {content.outcomeBody}
            </p>
          </div>
          <div className="border-l-4 border-[#0e7c70] bg-[#e8f3f0] px-5 py-5">
            <div className="section-kicker mb-3">{content.nextTitle}</div>
            <p className="text-sm leading-6 text-[#53676c]">
              {content.nextBody}
            </p>
            <Link
              href="/installation"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0e7c70]"
            >
              {copy.landing.start}
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
      <section className="border-b border-[#d5e1df] bg-[#f4f7f5] px-5 py-12 md:px-10 md:py-16 xl:px-20">
        <div className="mb-7 flex items-end justify-between gap-6">
          <div>
            <div className="section-kicker mb-3">{copy.traceMap}</div>
            <h2 className="docs-display text-3xl font-semibold tracking-[-.03em] md:text-5xl">
              {copy.landing.archive}
            </h2>
          </div>
          <span className="docs-mono hidden text-[10px] text-[#819496] sm:block">
            ROUTES / 06
          </span>
        </div>
        <div className="grid gap-px border border-[#d5e1df] bg-[#d5e1df] md:grid-cols-2 xl:grid-cols-3">
          {routeCards.map(({ path, icon: Icon, number, accent, key }) => (
            <Link
              key={path}
              href={path}
              className="group relative bg-[#f4f7f5] p-5 transition-colors hover:bg-white"
            >
              <div className="mb-6 flex items-start justify-between">
                <span
                  className={`docs-mono inline-flex h-7 min-w-7 items-center justify-center px-1 text-[10px] text-white ${accent === "orange" ? "bg-[#d86b39]" : "bg-[#0e7c70]"}`}
                >
                  {number}
                </span>
                <Icon
                  size={18}
                  className="text-[#0e7c70] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
              <div className="mb-4 flex items-center gap-2 border-b border-[#d5e1df] pb-3">
                <span className="docs-mono text-[9px] uppercase tracking-[.12em] text-[#819496]">
                  REC-{number} / ROUTE SIGNAL
                </span>
                <span className="h-px flex-1 bg-[#cbdad7]" />
              </div>
              <div className="section-kicker mb-2">
                {copy.nav[key]} / INDEXED
              </div>
              <h3 className="docs-display text-2xl font-semibold tracking-[-.02em] text-[#14242d]">
                {copy.pages[key].title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#64797b]">
                {copy.pages[key].intro}
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#0e7c70]">
                {copy.labels.readGuide}
                <ArrowUpRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="grid border-b border-[#d5e1df] bg-[#14242d] text-[#d8e7e3] md:grid-cols-3">
        <div className="border-b border-white/10 p-6 md:border-b-0 md:border-r">
          <div className="section-kicker mb-3 text-[#67b8aa]">
            {copy.landing.observe}
          </div>
          <p className="text-sm leading-6 text-[#a9bfbd]">
            {copy.landing.observeBody}
          </p>
        </div>
        <div className="border-b border-white/10 p-6 md:border-b-0 md:border-r">
          <div className="section-kicker mb-3 text-[#67b8aa]">
            {copy.landing.decide}
          </div>
          <p className="text-sm leading-6 text-[#a9bfbd]">
            {copy.landing.decideBody}
          </p>
        </div>
        <div className="p-6">
          <div className="section-kicker mb-3 text-[#67b8aa]">
            {copy.landing.recover}
          </div>
          <p className="text-sm leading-6 text-[#a9bfbd]">
            {copy.landing.recoverBody}
          </p>
        </div>
      </section>
    </div>
  );
}
