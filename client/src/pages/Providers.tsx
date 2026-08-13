// Signal Archive page reminder: provider pages show the host binding while keeping the graph definition identical.
import { PageIntro, CodeBlock, Callout, DataTable, DocsPager } from "@/components/docs/DocsPrimitives";
import { useI18n } from "@/lib/i18n";

const providerCode = `import { GraphRegistry } from "@langgraph-toolkit/core";\nimport { databaseChatGraph } from "@langgraph-toolkit/core/examples/database-chat";\n\nconst registry = new GraphRegistry();\nregistry.add(databaseChatGraph);`;

export default function Providers() {
  const { copy } = useI18n();
  const content = copy.content.providers;
  return <div><PageIntro {...copy.pages.providers} /><article className="max-w-[1120px] px-5 py-12 md:px-10 xl:px-20"><div className="grid gap-8 xl:grid-cols-[1fr_280px]"><div><div className="section-kicker mb-3">PROVIDER / invariant</div><h2 className="docs-display mb-4 text-4xl font-semibold tracking-[-.03em]">{content.sectionTitle}</h2><p className="max-w-[680px] text-base leading-7 text-[#53676c]">{content.sectionBody}</p><CodeBlock label="shared / registry" code={providerCode} copyLabel={copy.content.common.copy} copiedLabel={copy.content.common.copied} /><DataTable headers={[content.providerHeader, content.bindingHeader]} rows={content.providerRows.map((row) => [...row])} /><Callout label={content.ruleLabel}>{content.ruleBody}</Callout><DocsPager labels={copy.content.common} previous={{ href: "/installation", eyebrow: "01 / installation", title: copy.pages.installation.title }} next={{ href: "/guides", eyebrow: "03 / guides", title: copy.pages.guides.title }} /></div><aside className="border-l border-[#d5e1df] pl-6"><div className="section-kicker mb-4">{content.sequenceTitle}</div><ol className="space-y-4 text-sm text-[#64797b]">{content.sequence.map((item, index) => <li key={item}><span className="docs-mono mr-2 text-[#0e7c70]">{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol></aside></div></article></div>;
}
