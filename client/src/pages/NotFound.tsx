// Style reminder: Signal Archive lost-record state. Use archive framing, trace metadata,
// condensed technical hierarchy, verdigris navigation, and orange only for risk signals.
import { ArrowLeft, ArrowUpRight, FileWarning } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function NotFound() {
  const [location] = useLocation();
  const requestedPath = location.split("?")[0]?.split("#")[0] || "/";

  return (
    <main className="relative min-h-[calc(100vh-68px)] overflow-hidden bg-[#eef4f1] px-5 py-12 md:px-10 md:py-20 xl:px-20">
      <div className="archive-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[980px] border border-[#cbdad7] bg-[#f4f7f5] shadow-[8px_8px_0_#d5e1df]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#cbdad7] px-5 py-4 md:px-7">
          <span className="section-kicker text-[#0e7c70]">
            TRACE MAP / LOST RECORD
          </span>
          <span className="docs-mono text-[10px] text-[#819496]">
            ERR / 404 / UNRESOLVED
          </span>
        </div>

        <div className="grid md:grid-cols-[.72fr_1.28fr]">
          <aside className="border-b border-[#cbdad7] bg-[#e8f3f0] p-5 md:border-b-0 md:border-r md:p-7">
            <div className="mb-10 flex items-center justify-between">
              <span className="docs-mono text-[11px] font-semibold text-[#d86b39]">
                RISK SIGNAL
              </span>
              <FileWarning
                size={19}
                className="text-[#d86b39]"
                aria-hidden="true"
              />
            </div>
            <div className="border-l-2 border-[#0e7c70] pl-4">
              <div className="section-kicker text-[#819496]">
                REQUESTED PATH
              </div>
              <code className="mt-2 block break-all font-mono text-[11px] leading-5 text-[#53676c]">
                {requestedPath}
              </code>
            </div>
            <div className="mt-8 border-t border-[#cbdad7] pt-4">
              <div className="section-kicker text-[#819496]">INDEX STATUS</div>
              <p className="mt-2 text-xs leading-5 text-[#64797b]">
                No MDX record resolved this route. The indexed archive is still
                available.
              </p>
            </div>
          </aside>

          <section className="p-6 md:p-10 xl:p-14">
            <div className="section-kicker mb-4 text-[#0e7c70]">
              ARCHIVE / TRACE BREAK
            </div>
            <h1 className="docs-display max-w-[620px] text-5xl font-semibold leading-[.9] tracking-[-.045em] text-[#14242d] md:text-7xl">
              Record not found.
            </h1>
            <p className="mt-7 max-w-[580px] text-base leading-7 text-[#53676c]">
              This route did not resolve to an indexed document. Return to the
              archive index or continue through the learning path to find the
              intended signal.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-[#0e7c70] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                Open guide index
              </Link>
              <Link
                href="/learning"
                className="inline-flex items-center gap-2 border border-[#9bbfba] px-5 py-3 text-sm font-semibold text-[#14242d] transition-colors hover:border-[#0e7c70] hover:text-[#0e7c70]"
              >
                Continue learning
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-12 border-t border-[#d5e1df] pt-4 docs-mono text-[10px] uppercase tracking-[.12em] text-[#819496]">
              TRACE / route lookup / no record emitted
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
