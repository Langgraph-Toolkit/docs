// Signal Archive page reminder: each guide is a complete typed slice that a contributor can copy, compile, and test.
import { Link } from "wouter";
import { PageIntro, CodeBlock, Callout, DataTable, DocsPager } from "@/components/docs/DocsPrimitives";
import { useI18n, type Locale } from "@/lib/i18n";

interface GuideDetailData { title: string; pkg: string; goal: string; prerequisites: string; code: string; output: string; failure: string; }
interface GuideNarrative { goal: string; prerequisites: string; output: string; failure: string; }

const localizedNarratives: Record<string, Partial<Record<Locale, GuideNarrative>>> = {
  "define-graph": {
    vi: { goal: "Định nghĩa contract và execution topology một lần, sau đó compile cho mọi provider.", prerequisites: "Một state type, input và output schema, cùng ít nhất một node.", output: "Một GraphDefinition có typed input boundary, output boundary, entry edge và terminal edge rõ ràng.", failure: "Compilation từ chối dangling node, route không hợp lệ hoặc thiếu convergence declaration." },
    zh: { goal: "一次定义 contract 和 execution topology，然后为任意 provider compile。", prerequisites: "一个 state type、input 与 output schema，以及至少一个 node。", output: "一个具有明确 input boundary、output boundary、entry edge 和 terminal edge 的 GraphDefinition。", failure: "Compilation 会拒绝 dangling nodes、无效 routes 或缺失的 convergence declaration。" },
    ja: { goal: "contractとexecution topologyを一度定義し、任意のprovider向けにcompileします。", prerequisites: "state type、inputとoutput schema、少なくとも1つのnode。", output: "input boundary、output boundary、entry edge、terminal edgeを明示したGraphDefinition。", failure: "dangling node、無効なroute、convergence declarationの不足はcompilationで拒否されます。" },
    ru: { goal: "Один раз определите contract и execution topology, затем compile для любого provider.", prerequisites: "State type, input и output schema, а также хотя бы один node.", output: "GraphDefinition с явными input boundary, output boundary, entry edge и terminal edge.", failure: "Compilation отклоняет dangling nodes, неверные routes и отсутствие convergence declaration." },
  },
  node: {
    vi: { goal: "Gắn runtime behavior và trace metadata vào một state transition.", prerequisites: "Một NodeContext contract và hàm state transition.", output: "Một node có typed context, label, risk, tool và stream metadata.", failure: "Node không có route đã khai báo hoặc trả về state không tương thích sẽ fail ở compile time." },
    zh: { goal: "为一个 state transition 添加 runtime behavior 和 trace metadata。", prerequisites: "一个 NodeContext contract 与 state transition function。", output: "一个具有 typed context、label、risk、tool 和 stream metadata 的 node。", failure: "未声明 route 或返回不兼容 state result 的 node 会在 compile time 失败。" },
    ja: { goal: "1つのstate transitionにruntime behaviorとtrace metadataを付与します。", prerequisites: "NodeContext contractとstate transition function。", output: "typed context、label、risk、tool、stream metadataを持つnode。", failure: "route未宣言または互換性のないstate resultを返すnodeはcompile timeで失敗します。" },
    ru: { goal: "Добавьте runtime behavior и trace metadata к одному state transition.", prerequisites: "NodeContext contract и state transition function.", output: "Node с typed context, label, risk, tool и stream metadata.", failure: "Node без объявленного route или с несовместимым state result завершается ошибкой на compile time." },
  },
  edge: {
    vi: { goal: "Kết nối các transition và đưa edge label dễ đọc vào event stream.", prerequisites: "Hai node id đã đăng ký và một graph definition.", output: "Một named edge event nằm giữa node_end và node_start.", failure: "Unknown node id và terminal route mơ hồ bị từ chối khi compilation." },
    zh: { goal: "连接 transitions，并在 event stream 中暴露可读的 edge label。", prerequisites: "两个已注册的 node id 和一个 graph definition。", output: "位于 node_end 与 node_start 之间的 named edge event。", failure: "Unknown node ids 和含糊的 terminal routes 会在 compilation 时被拒绝。" },
    ja: { goal: "transitionを接続し、読みやすいedge labelをevent streamに公開します。", prerequisites: "登録済みの2つのnode idとgraph definition。", output: "node_endとnode_startの間にあるnamed edge event。", failure: "Unknown node idと曖昧なterminal routeはcompilationで拒否されます。" },
    ru: { goal: "Соедините transitions и выведите читаемый edge label в event stream.", prerequisites: "Два зарегистрированных node id и graph definition.", output: "Named edge event между node_end и node_start.", failure: "Unknown node ids и неоднозначные terminal routes отклоняются во время compilation." },
  },
  parallel: {
    vi: { goal: "Chạy đồng thời các phần việc độc lập và vẫn giữ deterministic reduction.", prerequisites: "Các branch độc lập và reducer cho output của chúng.", output: "Các parallel branch events theo sau bởi một joined state transition.", failure: "Branch có dependency phải được sequence hoặc khai báo dependency một cách tường minh." },
    zh: { goal: "并发运行独立工作，同时保持 deterministic reduction。", prerequisites: "独立 branches 以及用于输出的 reducer。", output: "Parallel branch events，随后是一个 joined state transition。", failure: "有依赖关系的 branches 必须 sequence，或显式声明 dependency。" },
    ja: { goal: "独立したworkを並行実行し、deterministic reductionを保ちます。", prerequisites: "独立したbranchとoutput用のreducer。", output: "parallel branch eventsの後にjoined state transitionが続きます。", failure: "依存するbranchはsequenceするか、dependencyを明示する必要があります。" },
    ru: { goal: "Запустите независимую работу параллельно, сохранив deterministic reduction.", prerequisites: "Независимые branches и reducer для их output.", output: "Parallel branch events, за которыми следует joined state transition.", failure: "Зависимые branches должны быть sequenced или явно объявить dependency." },
  },
  "create-mcp-gateway": {
    vi: { goal: "Kết nối MCP server và chỉ resolve secret tại thời điểm connection.", prerequisites: "Transport declaration và async credential source.", output: "Một lifecycle-managed gateway với discovered tools và resources.", failure: "Connection, policy hoặc tool error trở thành McpError có type rõ ràng." },
    zh: { goal: "连接 MCP server，并只在 connection 时 resolve secrets。", prerequisites: "Transport declaration 和 async credential source。", output: "具有 discovered tools 和 resources 的 lifecycle-managed gateway。", failure: "Connection、policy 或 tool errors 会转换为 typed McpError。" },
    ja: { goal: "MCP serverへ接続し、secretはconnection時だけresolveします。", prerequisites: "Transport declarationとasync credential source。", output: "discovered toolsとresourcesを持つlifecycle-managed gateway。", failure: "Connection、policy、tool errorはtyped McpErrorになります。" },
    ru: { goal: "Подключитесь к MCP server и resolve secrets только во время connection.", prerequisites: "Transport declaration и async credential source.", output: "Lifecycle-managed gateway с discovered tools и resources.", failure: "Connection, policy и tool errors становятся typed McpError." },
  },
  checkpoint: {
    vi: { goal: "Resume graph đã pause mà không phải tự dựng lại state.", prerequisites: "Thread id, checkpointer và typed human response.", output: "Một RunResult mới tiếp tục từ node và state đã persist.", failure: "Thread thiếu hoặc answer shape không hợp lệ sẽ dừng bằng typed runtime error." },
    zh: { goal: "恢复 paused graph，而无需手动重建 state。", prerequisites: "Thread id、checkpointer 和 typed human response。", output: "从已持久化 node 与 state 继续执行的新 RunResult。", failure: "缺失 thread 或无效 answer shape 会以 typed runtime error 停止。" },
    ja: { goal: "stateを手作業で再構築せず、paused graphをresumeします。", prerequisites: "Thread id、checkpointer、typed human response。", output: "persisted nodeとstateから継続する新しいRunResult。", failure: "thread不足または不正なanswer shapeはtyped runtime errorで停止します。" },
    ru: { goal: "Возобновите paused graph без ручного восстановления state.", prerequisites: "Thread id, checkpointer и typed human response.", output: "Новый RunResult, продолжающий выполнение с persisted node и state.", failure: "Отсутствующий thread или неверный answer shape останавливают выполнение typed runtime error." },
  },
};

const details: Record<string, GuideDetailData> = {
  "define-graph": { title: "defineGraph()", pkg: "@langgraph-toolkit/core", goal: "Define the contract and execution topology once, then compile it for any provider.", prerequisites: "A state type, input and output schemas, and at least one node.", code: `import { GraphRegistry, defineGraph, edge, node, safety } from "@langgraph-toolkit/core";

interface ChatState {
  question: string;
  answer: string | null;
}

const answerNode = node<ChatState>(
  async (state) => ({ answer: \`Received: \${state.question}\` }),
  { label: "Answer", stepLabel: "compose answer", risk: "read" },
);

const definition = defineGraph<ChatState>({
  name: "database-chat",
  state: { question: "", answer: null },
  stateDefaults: { question: "", answer: null },
  nodes: { answer: answerNode },
  entry: "answer",
  edges: [edge("answer", "END", "complete response")],
  safety: safety(10),
});

const registry = new GraphRegistry();
registry.register(definition);
const result = await registry.run(
  "database-chat",
  { question: "How many records?" },
  { threadId: "thread-01" },
);
console.log(result.output.answer);`, output: "A typed GraphDefinition with an explicit input boundary, output boundary, entry edge, and terminal edge.", failure: "Compilation rejects dangling nodes, invalid routes, or a missing convergence declaration." },
  node: { title: "node()", pkg: "@langgraph-toolkit/core", goal: "Attach runtime behavior and trace metadata to one state transition.", prerequisites: "A NodeContext contract and a state transition function.", code: `import { GraphRegistry, defineGraph, edge, node } from "@langgraph-toolkit/core";

interface RetrieveState { query: string; rows: string[]; }

const retrieve = node<RetrieveState>(
  async (state, ctx) => {
    ctx.emit({ type: "node_start", graph: "database-chat", threadId: ctx.threadId, runId: ctx.runId, node: "retrieve", step: { id: "retrieve", label: "Retrieve records", kind: "node" }, ts: Date.now(), data: {} });
    return { rows: [\`row for \${state.query}\`] };
  },
  { label: "Retrieve records", stepLabel: "select safe query", risk: "read" },
);

const definition = defineGraph<RetrieveState>({
  name: "database-chat",
  state: { query: "", rows: [] },
  stateDefaults: { query: "", rows: [] },
  nodes: { retrieve },
  entry: "retrieve",
  edges: [edge("retrieve", "END", "retrieval complete")],
});

const registry = new GraphRegistry();
registry.register(definition);
const result = await registry.run("database-chat", { query: "active projects", rows: [] }, { threadId: "thread-01" });
console.log(result.output.rows);`, output: "A node with typed context, label, risk, tool, and stream metadata.", failure: "A node without a declared route or incompatible state result fails at compile time." },
  edge: { title: "edge()", pkg: "@langgraph-toolkit/core", goal: "Connect transitions and expose a readable edge label in the event stream.", prerequisites: "Two registered node ids and a graph definition.", code: `import { GraphRegistry, defineGraph, edge, node } from "@langgraph-toolkit/core";

interface State { records: string[]; answer: string | null; }
const retrieve = node<State>(async () => ({ records: ["one"] }), { label: "Retrieve", risk: "read" });
const compose = node<State>(async (state) => ({ answer: state.records.join(", ") }), { label: "Compose", risk: "read" });

const definition = defineGraph<State>({
  name: "records-answer",
  state: { records: [], answer: null },
  stateDefaults: { records: [], answer: null },
  nodes: { retrieve, compose },
  entry: "retrieve",
  edges: [
    edge("retrieve", "compose", "records to answer context"),
    edge("compose", "END", "complete response"),
  ],
});

const registry = new GraphRegistry();
registry.register(definition);
await registry.run("records-answer", { records: [], answer: null }, { threadId: "thread-01" });`, output: "A named edge event between node_end and node_start.", failure: "Unknown node ids and ambiguous terminal routes are rejected during compilation." },
  parallel: { title: "fan-out branches", pkg: "@langgraph-toolkit/core", goal: "Fan out independent work through multiple outgoing edges while keeping the join explicit.", prerequisites: "Independent branches, a shared state contract, and a join node.", code: `import { GraphRegistry, defineGraph, edge, node } from "@langgraph-toolkit/core";

interface State { schema: string[]; policy: string[]; plan: string | null; }
const start = node<State>(async () => ({}), { label: "Fan out", risk: "read" });
const schema = node<State>(async () => ({ schema: ["projects"] }), { label: "Discover schema", risk: "read" });
const policy = node<State>(async () => ({ policy: ["tenant_id"] }), { label: "Discover policy", risk: "read" });
const plan = node<State>(async (state) => ({ plan: \`tables: \${state.schema.join(",")} / columns: \${state.policy.join(",")}\` }), { label: "Join plan", risk: "read" });

const definition = defineGraph<State>({
  name: "parallel-discovery",
  state: { schema: [], policy: [], plan: null },
  stateDefaults: { schema: [], policy: [], plan: null },
  nodes: { start, schema, policy, plan },
  entry: "start",
  edges: [
    edge("start", "schema", "schema branch"),
    edge("start", "policy", "policy branch"),
    edge("schema", "plan", "schema join"),
    edge("policy", "plan", "policy join"),
    edge("plan", "END", "complete plan"),
  ],
});

const registry = new GraphRegistry();
registry.register(definition);
const result = await registry.run("parallel-discovery", { schema: [], policy: [], plan: null }, { threadId: "thread-01" });
console.log(result.output.plan);`, output: "Parallel branch events followed by one joined state transition.", failure: "Dependent branches must be sequenced or declare their dependency explicitly." },
  "create-mcp-gateway": { title: "createMcpGateway()", pkg: "@langgraph-toolkit/mcp", goal: "Connect to an MCP server while resolving secrets only at connection time.", prerequisites: "A transport declaration and an async credential source.", code: `import { createMcpGateway, fromMcpCredentials, type McpRequestContext } from "@langgraph-toolkit/mcp";

interface SecretStore { mcpHeaders(tenantId: string): Promise<Record<string, string>>; }
const secretStore: SecretStore = { mcpHeaders: async (tenantId) => ({ "x-tenant-id": tenantId }) };
const context: McpRequestContext = { tenantId: "tenant-01", threadId: "thread-01" };

const gateway = await createMcpGateway({
  name: "analytics",
  transport: { kind: "streamable-http", url: process.env.MCP_URL ?? "https://mcp.example.com" },
  credentials: fromMcpCredentials(async ({ tenantId }) => ({ headers: await secretStore.mcpHeaders(tenantId ?? "") })),
  allowedTools: ["execute_query"],
}, context);

const tools = await gateway.listTools();
const result = await gateway.callTool("execute_query", { sql: "select 1" });
await gateway.close();
console.log(tools.map((tool) => tool.name), result.isError);`, output: "A lifecycle-managed gateway with discovered tools and resources.", failure: "Connection, policy, or tool errors become typed McpError values." },
  checkpoint: { title: "checkpoint + resume", pkg: "@langgraph-toolkit/core", goal: "Resume a paused graph without reconstructing state by hand.", prerequisites: "A thread id, checkpointer, and typed human response.", code: `import { GraphRegistry, MemoryCheckpointer, defineGraph, edge, node } from "@langgraph-toolkit/core";

interface State { question: string; answer: string | null; }
const approval = node<State>(async () => ({ answer: "approved" }), { label: "Approval", risk: "dangerous" });
const definition = defineGraph<State>({
  name: "approval-flow",
  state: { question: "", answer: null },
  stateDefaults: { question: "", answer: null },
  nodes: { approval },
  entry: "approval",
  edges: [edge("approval", "END", "complete")],
  interruptBefore: ["approval"],
});

const registry = new GraphRegistry();
registry.register(definition);
const checkpoint = new MemoryCheckpointer();
const threadId = "thread-01";
const paused = await registry.run("approval-flow", { question: "Export records", answer: null }, { threadId, checkpoint });
if (paused.stoppedReason === "interrupt") {
  const resumed = await registry.run("approval-flow", { question: "Export records", answer: null }, { threadId, checkpoint, resumeFrom: "approval", humanResponse: { approved: true } });
  console.log(resumed.output.answer);
}`, output: "A new RunResult continuing from the persisted node and state.", failure: "A missing thread or invalid answer shape stops with a typed runtime error." },
};

const guideOrder = ["define-graph", "node", "edge", "parallel", "create-mcp-gateway", "checkpoint"];

export default function GuideDetail({ slug }: { slug: string }) {
  const { copy, locale } = useI18n();
  const detail = details[slug] ?? details["define-graph"];
  const narrative = localizedNarratives[slug]?.[locale] ?? detail;
  const index = guideOrder.indexOf(slug);
  const previousSlug = index > 0 ? guideOrder[index - 1] : undefined;
  const nextSlug = index >= 0 && index < guideOrder.length - 1 ? guideOrder[index + 1] : undefined;
  const previous = previousSlug ? details[previousSlug] : undefined;
  const next = nextSlug ? details[nextSlug] : undefined;
  return <div><PageIntro eyebrow={`03 / guide / ${detail.pkg}`} title={detail.title} intro={narrative.goal} /><article className="max-w-[1120px] px-5 py-12 md:px-10 xl:px-20"><div className="grid gap-8 xl:grid-cols-[1fr_250px]"><div><div className="section-kicker mb-3">{copy.labels.prerequisites}</div><p className="mb-8 text-base leading-7 text-[#53676c]">{narrative.prerequisites}</p><div className="section-kicker mb-3">{copy.labels.steps}</div><ol className="mb-8 space-y-4 text-sm leading-7 text-[#53676c]">{copy.content.guides.stepLabels.map((step, stepIndex) => <li key={step}><span className="docs-mono mr-3 text-[#0e7c70]">{String(stepIndex + 1).padStart(2, "0")}</span>{step}</li>)}</ol><div className="section-kicker mb-3">{copy.content.guides.fullExample}</div><CodeBlock label={`guide / ${slug}`} language="ts" code={detail.code} copyLabel={copy.content.common.copy} copiedLabel={copy.content.common.copied} /><Callout label={copy.labels.expected}>{narrative.output}</Callout><Callout label="FAILURE / bounded" tone="orange">{narrative.failure}</Callout><DocsPager labels={copy.content.common} previous={previous ? { href: `/guides/${previousSlug}`, eyebrow: `03 / ${previousSlug}`, title: previous.title } : { href: "/guides", eyebrow: "03 / guides", title: copy.pages.guides.title }} next={next ? { href: `/guides/${nextSlug}`, eyebrow: `03 / ${nextSlug}`, title: next.title } : { href: "/explain", eyebrow: "04 / explain", title: copy.pages.explain.title }} /></div><aside className="border-l border-[#d5e1df] pl-6"><DataTable headers={[copy.labels.function, "value"]} rows={[[copy.labels.package, detail.pkg], [copy.content.guides.signature, detail.title], [copy.labels.useWhen, narrative.goal], ["route", "/guides/" + slug]]} /></aside></div></article></div>;
}
