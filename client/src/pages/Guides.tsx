// Signal Archive page reminder: every guide is a single-function trace with explicit goal, prerequisites, steps, output, and failure mode.
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, DocsPager } from "@/components/docs/DocsPrimitives";
import { useI18n } from "@/lib/i18n";

const guides = [
  { slug: "define-graph", fn: "defineGraph()", pkg: "@langgraph-toolkit/core", purpose: "Create a typed graph definition with inferred entry and explicit safety." },
  { slug: "node", fn: "node()", pkg: "@langgraph-toolkit/core", purpose: "Bind a state function with label, tools, intent, and gate metadata." },
  { slug: "edge", fn: "edge()", pkg: "@langgraph-toolkit/core", purpose: "Connect nodes while emitting a named step trace." },
  { slug: "parallel", fn: "parallel()", pkg: "@langgraph-toolkit/core", purpose: "Dispatch independent branches and reduce results predictably." },
  { slug: "create-mcp-gateway", fn: "createMcpGateway()", pkg: "@langgraph-toolkit/mcp", purpose: "Resolve credentials asynchronously and connect to an MCP server." },
  { slug: "checkpoint", fn: "checkpointer.get()", pkg: "@langgraph-toolkit/core", purpose: "Persist and resume state across human approval or process boundaries." },
];

export default function Guides() {
  const { copy } = useI18n();
  return <div><PageIntro {...copy.pages.guides} /><section className="px-5 py-12 md:px-10 xl:px-20"><div className="mb-10 max-w-[760px]"><div className="section-kicker mb-3">{copy.content.guides.indexTitle}</div><p className="text-base leading-7 text-[#53676c]">{copy.content.guides.indexBody}</p></div><div className="grid gap-4 md:grid-cols-2">{guides.map((guide, index) => <Link key={guide.slug} href={`/guides/${guide.slug}`} className="group border border-[#d5e1df] bg-[#f8faf8] p-5 transition-colors hover:border-[#0e7c70] hover:bg-white"><div className="mb-8 flex items-start justify-between"><span className="docs-mono text-[10px] text-[#0e7c70]">03.{String(index + 1).padStart(2, "0")}</span><ArrowUpRight size={17} className="text-[#0e7c70] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div><div className="section-kicker mb-2">{copy.labels.function} / {guide.pkg}</div><h2 className="docs-display text-3xl font-semibold tracking-[-.025em]">{guide.fn}</h2><p className="mt-3 text-sm leading-6 text-[#64797b]">{guide.purpose}</p><div className="mt-6 flex items-center justify-between text-xs font-semibold text-[#0e7c70]"><span>{copy.content.guides.fullExample}</span><span>{copy.labels.readGuide} <span aria-hidden="true">→</span></span></div></Link>)}</div><DocsPager labels={copy.content.common} previous={{ href: "/providers", eyebrow: "02 / providers", title: copy.pages.providers.title }} next={{ href: "/explain", eyebrow: "04 / explain", title: copy.pages.explain.title }} /></section></div>;
}
