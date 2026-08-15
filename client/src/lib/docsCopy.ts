import type { Locale } from "./i18n";

export type Framework = "Core" | "Express" | "Fastify" | "NestJS" | "StruxJS";

export interface DocsCopy {
  common: {
    previous: string;
    next: string;
    copy: string;
    copied: string;
    chooseFramework: string;
    selectedCourse: string;
    interactive: string;
    technicalNote: string;
  };
  home: {
    whyTitle: string;
    whyBody: string;
    matrixTitle: string;
    matrixHeaders: [string, string, string, string];
    matrixRows: Array<[string, string, string, string]>;
    decisionTitle: string;
    decisionBody: string;
    outcomeTitle: string;
    outcomeBody: string;
    nextTitle: string;
    nextBody: string;
  };
  installation: {
    surfaceTitle: string;
    surfaceBody: string;
    packageHeader: string;
    purposeHeader: string;
    packageRows: Array<[string, string]>;
    boundaryLabel: string;
    boundaryBody: string;
    verifyTitle: string;
    verifyBody: string;
  };
  providers: {
    sectionTitle: string;
    sectionBody: string;
    providerHeader: string;
    bindingHeader: string;
    providerRows: Array<[string, string]>;
    sequenceTitle: string;
    sequence: string[];
    ruleLabel: string;
    ruleBody: string;
  };
  guides: {
    indexTitle: string;
    indexBody: string;
    fullExample: string;
    signature: string;
    testSignal: string;
    stepLabels: [string, string, string];
  };
  explain: {
    selectTitle: string;
    selectBody: string;
    contextLabel: string;
    implementationLabel: string;
    ruleLabel: string;
    ruleBody: string;
  };
  examples: {
    interactiveTitle: string;
    interactiveBody: string;
    resourceHeader: string;
    purposeHeader: string;
    sourceHeader: string;
    frameworkLabel: string;
    frameworkBody: string;
    codeLabel: string;
  };
  learning: {
    courseTitle: string;
    courseIntro: string;
    chooseFramework: string;
    frameworkBlurb: Record<Framework, string>;
    moduleLabel: string;
    moduleBody: string;
    courseContract: string;
    courseContractBody: string;
    verticalTitle: string;
    verticalBody: string;
    expectedBody: string;
  };
}

const en: DocsCopy = {
  common: {
    previous: "Previous step",
    next: "Next step",
    copy: "Copy",
    copied: "Copied",
    chooseFramework: "Choose a backend course",
    selectedCourse: "Selected course",
    interactive: "Interactive",
    technicalNote: "Technical terms remain in their canonical form.",
  },
  home: {
    whyTitle: "Why choose Langgraph-Toolkit?",
    whyBody:
      "Start with zero-config graph composition instead of a configuration tree. defineState infers the state shape, plain functions become nodes, omitted edges become a linear flow, and graph-level runtime defaults are resolved once. The same typed resource then travels across backend frameworks without rewriting workflow logic.",
    matrixTitle: "Decision matrix",
    matrixHeaders: [
      "Question",
      "Langgraph-Toolkit",
      "A framework-specific workflow",
      "Why it matters",
    ],
    matrixRows: [
      [
        "Need the same resource in several backends",
        "One Core and MCP resource plus thin adapters",
        "Logic and configuration are coupled to one host",
        "Move the host without rewriting the resource",
      ],
      [
        "Need useful defaults without losing control",
        "Inference first, explicit runtime escape hatches",
        "Every run repeats actor, checkpoint, policy, and provider wiring",
        "Start small and add detail only at the boundary that needs it",
      ],
      [
        "Need typed state and safe boundaries",
        "Explicit input, output, gate, tool, and interrupt contracts",
        "Types usually stop at the request layer",
        "Compile-time contracts reduce runtime ambiguity",
      ],
      [
        "Need external resources",
        "MCP gateway with async credentials and policy",
        "Direct SDK calls inside nodes",
        "Credentials and audit stay at a resource boundary",
      ],
      [
        "Need recovery after approval or failure",
        "Checkpoint, interrupt, resume, and bounded repair",
        "Ad hoc retry and session state",
        "Operators can inspect and resume a run",
      ],
    ],
    decisionTitle: "Choose it when the resource must outlive its host",
    decisionBody:
      "This library is not only for chat. It fits background jobs, classifiers, database agents, approval workflows, data enrichment, and any process that benefits from typed transitions and observable recovery. Define the behavior once, then bind it to Express, Fastify, NestJS, StruxJS, a worker, or a custom TypeScript host.",
    outcomeTitle: "A concrete path to production",
    outcomeBody:
      "Start with the Core package, add the adapter for your backend, connect resources through MCP, then verify the database-chat example as a complete multi-file resource with schema, policy, repair, grounding, and tests.",
    nextTitle: "Read in this order",
    nextBody:
      "Install Core, define one inferred state, run a graph with only input, then add MCP, provider policy, checkpoint, or a framework adapter only when the resource needs that boundary.",
  },
  installation: {
    surfaceTitle: "Start with the zero-config package surface",
    surfaceBody:
      "Install Core first. The graph can infer state, accept plain nodes, derive linear edges, and run from input alone. Add MCP, provider policy, persistence, and framework adapters as opt-in boundaries rather than repeating infrastructure options in every call.",
    packageHeader: "Package",
    purposeHeader: "Use for",
    packageRows: [
      [
        "@langgraph-toolkit/core",
        "Graph definition, typed nodes, edges, gates, variables, interrupt, stream events",
      ],
      [
        "@langgraph-toolkit/mcp",
        "MCP transport, discovery, async credentials, structured errors",
      ],
      [
        "@langgraph-toolkit/adapter-express",
        "Express request, response, stream, and error binding",
      ],
      [
        "@langgraph-toolkit/adapter-fastify",
        "Fastify lifecycle and typed route binding",
      ],
      [
        "@langgraph-toolkit/adapter-nestjs",
        "NestJS module and dependency-injection binding",
      ],
      [
        "@langgraph-toolkit/adapter-struxjs",
        "StruxJS module and runtime binding",
      ],
      [
        "@langgraph-toolkit/adapter-checkpointers",
        "Checkpoint interfaces and storage implementations",
      ],
    ],
    boundaryLabel: "PACKAGE BOUNDARY",
    boundaryBody:
      "Do not import a backend adapter into graph code. Keep the graph contract portable, then bind it at the application edge.",
    verifyTitle: "Compile before you compose",
    verifyBody:
      "Run the type checker and a focused graph test before adding a provider. This catches schema and route mistakes at the smallest boundary.",
  },
  providers: {
    sectionTitle: "Same resource, different host",
    sectionBody:
      "Provider packages adapt the execution boundary. They do not own your graph semantics, permissions, or resource policy. A host should contribute lifecycle wiring, not a second graph configuration language.",
    providerHeader: "Provider",
    bindingHeader: "Binding responsibility",
    providerRows: [
      [
        "Express",
        "HTTP request parsing, response serialization, stream lifecycle",
      ],
      ["Fastify", "Route schema, lifecycle hooks, typed reply handling"],
      [
        "NestJS",
        "Module registration, injectable graph registry, controller binding",
      ],
      ["StruxJS", "Module initialization, runtime context, adapter contract"],
      [
        "Core",
        "No framework dependency. Defines the graph and execution contract",
      ],
    ],
    sequenceTitle: "Every provider follows the same sequence",
    sequence: [
      "Parse JsonValue input",
      "Resolve a graph by name",
      "Run or stream with typed context",
      "Serialize typed output or interrupt",
    ],
    ruleLabel: "PROVIDER RULE",
    ruleBody:
      "If provider code needs to understand a database table, prompt, or business permission, the boundary is in the wrong layer. Keep those decisions in Core nodes and MCP policies.",
  },
  guides: {
    indexTitle: "Function-first learning",
    indexBody:
      "Open one guide when you need one public function. Each detail page now shows the complete typed slice, not an isolated snippet.",
    fullExample: "Full typed example",
    signature: "Public signature",
    testSignal: "Test signal",
    stepLabels: [
      "Read the typed signature and identify the state boundary.",
      "Declare the smallest configuration that makes the behavior explicit.",
      "Run the focused test and inspect the emitted trace events.",
    ],
  },
  explain: {
    selectTitle: "Select a decision to inspect",
    selectBody:
      "Each topic answers what changes, where the contract lives, what the runtime observes, and which failure mode is bounded.",
    contextLabel: "Why this boundary exists",
    implementationLabel: "Complete implementation slice",
    ruleLabel: "ARCHITECTURE RULE",
    ruleBody:
      "If a behavior needs a new permission, trace label, checkpoint, or tool policy, model it as a contract before adding implementation code.",
  },
  examples: {
    interactiveTitle: "Inspect a resource pattern",
    interactiveBody:
      "Select a workload to see its source shape, the framework binding, and the minimum contract that a contributor should test.",
    resourceHeader: "Resource",
    purposeHeader: "Purpose",
    sourceHeader: "Source shape",
    frameworkLabel: "Framework binding",
    frameworkBody:
      "The resource contract stays the same. Only the host adapter and lifecycle entry point change.",
    codeLabel: "Resource code",
  },
  learning: {
    courseTitle: "One database-chat course per backend",
    courseIntro:
      "Choose a framework course, then build the same MCP-only database-chat resource through eight modules. The resource starts with inferred state and package-owned MCP composition, stays stable across hosts, and changes only at the provider integration boundary.",
    chooseFramework: "Choose a backend course",
    frameworkBlurb: {
      Core: "Build the graph without a web framework. This is the reference contract for every adapter.",
      Express:
        "Bind the graph to Express request, response, streaming, and error lifecycle.",
      Fastify:
        "Bind the graph to Fastify route schemas, hooks, and typed replies.",
      NestJS:
        "Register the graph as a NestJS provider and expose it through a controller.",
      StruxJS:
        "Initialize the graph inside a StruxJS module and use its runtime context.",
    },
    moduleLabel: "Module",
    moduleBody:
      "Implement one vertical slice, run its focused test, and inspect the emitted trace before continuing.",
    courseContract: "COURSE CONTRACT",
    courseContractBody:
      "Every module ends with a source change and a test signal. The selected framework changes the host binding, not the database-chat graph contract.",
    verticalTitle: "Build the smallest vertical slice",
    verticalBody:
      "Start with the Core contract, then repeat the same test through the selected provider. Keep graph source stable while the host layer changes.",
    expectedBody:
      "A focused test proves the module before you continue. If the result is an interrupt, inspect the request and resume with its typed answer.",
  },
};

const vi: DocsCopy = {
  common: {
    previous: "Bước trước",
    next: "Bước tiếp theo",
    copy: "Sao chép",
    copied: "Đã sao chép",
    chooseFramework: "Chọn khóa học backend",
    selectedCourse: "Khóa học đang chọn",
    interactive: "Tương tác",
    technicalNote: "Thuật ngữ technical được giữ ở dạng canonical.",
  },
  home: {
    whyTitle: "Vì sao chọn Langgraph-Toolkit?",
    whyBody:
      "Bắt đầu bằng zero-config graph composition thay vì một cây cấu hình dài. defineState tự suy diễn state, plain function trở thành node, edge tuyến tính được suy ra, còn runtime default được đặt một lần ở graph level. Resource typed sau đó có thể chạy qua nhiều backend mà không viết lại workflow.",
    matrixTitle: "Ma trận lựa chọn",
    matrixHeaders: [
      "Câu hỏi",
      "Langgraph-Toolkit",
      "Workflow theo framework",
      "Ý nghĩa",
    ],
    matrixRows: [
      [
        "Cần cùng resource trên nhiều backend",
        "Một resource Core và MCP với adapter mỏng",
        "Logic và config gắn với một host",
        "Đổi host mà không viết lại resource",
      ],
      [
        "Cần config dễ dùng nhưng vẫn mở rộng",
        "Inference trước, runtime escape hatch rõ ràng",
        "Mỗi run lặp actor, checkpoint, policy và provider",
        "Bắt đầu nhỏ, chỉ thêm chi tiết ở boundary cần nó",
      ],
      [
        "Cần state và boundary có type",
        "Contract cho input, output, gate, tool, interrupt",
        "Type thường dừng ở request",
        "Giảm mơ hồ runtime",
      ],
      [
        "Cần external resources",
        "MCP gateway với async credentials và policy",
        "SDK call trực tiếp trong node",
        "Giữ credentials và audit ở boundary",
      ],
      [
        "Cần recovery sau approval hoặc lỗi",
        "Checkpoint, interrupt, resume, bounded repair",
        "Retry và session state rời rạc",
        "Operator có thể inspect và resume",
      ],
    ],
    decisionTitle: "Chọn khi resource phải sống lâu hơn host",
    decisionBody:
      "Thư viện không chỉ dành cho chat. Nó phù hợp background jobs, classifier, database agents, approval workflows, data enrichment và mọi process cần typed transition cùng recovery có thể quan sát. Define một lần rồi bind vào Express, Fastify, NestJS, StruxJS, worker hoặc custom TypeScript host.",
    outcomeTitle: "Đường đi cụ thể đến production",
    outcomeBody:
      "Bắt đầu với Core, thêm adapter backend, nối resource qua MCP, rồi kiểm chứng database-chat như một resource nhiều file có schema, policy, repair, grounding và tests.",
    nextTitle: "Đọc theo thứ tự này",
    nextBody:
      "Cài Core, define một inferred state, chạy graph chỉ với input, rồi thêm MCP, provider policy, checkpoint hoặc framework adapter khi resource thực sự cần boundary đó.",
  },
  installation: {
    surfaceTitle: "Bắt đầu với package surface zero-config",
    surfaceBody:
      "Cài Core trước. Graph có thể tự suy diễn state, nhận plain node, tự nối edge tuyến tính và chạy chỉ với input. Thêm MCP, provider policy, persistence và adapter framework như các boundary opt-in, thay vì lặp infrastructure options trong mỗi run.",
    packageHeader: "Package",
    purposeHeader: "Dùng cho",
    packageRows: [
      [
        "@langgraph-toolkit/core",
        "Graph definition, typed nodes, edges, gates, variables, interrupt, stream events",
      ],
      [
        "@langgraph-toolkit/mcp",
        "MCP transport, discovery, async credentials, structured errors",
      ],
      [
        "@langgraph-toolkit/adapter-express",
        "Express request, response, stream và error binding",
      ],
      [
        "@langgraph-toolkit/adapter-fastify",
        "Fastify lifecycle và typed route binding",
      ],
      [
        "@langgraph-toolkit/adapter-nestjs",
        "NestJS module và dependency-injection binding",
      ],
      [
        "@langgraph-toolkit/adapter-struxjs",
        "StruxJS module và runtime binding",
      ],
      [
        "@langgraph-toolkit/adapter-checkpointers",
        "Checkpoint interfaces và storage implementations",
      ],
    ],
    boundaryLabel: "PACKAGE BOUNDARY",
    boundaryBody:
      "Không import backend adapter vào graph code. Giữ graph contract portable rồi bind ở application edge.",
    verifyTitle: "Compile trước khi compose",
    verifyBody:
      "Chạy type checker và focused graph test trước khi thêm provider. Cách này bắt schema và route mistake ở boundary nhỏ nhất.",
  },
  providers: {
    sectionTitle: "Cùng resource, host khác nhau",
    sectionBody:
      "Provider package adapt execution boundary. Nó không sở hữu graph semantics, permissions hay resource policy. Host chỉ đóng góp lifecycle wiring, không tạo thêm một ngôn ngữ cấu hình graph.",
    providerHeader: "Provider",
    bindingHeader: "Trách nhiệm binding",
    providerRows: [
      [
        "Express",
        "HTTP request parsing, response serialization, stream lifecycle",
      ],
      ["Fastify", "Route schema, lifecycle hooks, typed reply handling"],
      [
        "NestJS",
        "Module registration, injectable graph registry, controller binding",
      ],
      ["StruxJS", "Module initialization, runtime context, adapter contract"],
      [
        "Core",
        "Không phụ thuộc framework. Định nghĩa graph và execution contract",
      ],
    ],
    sequenceTitle: "Mọi provider theo cùng sequence",
    sequence: [
      "Parse JsonValue input",
      "Resolve graph theo name",
      "Run hoặc stream với typed context",
      "Serialize typed output hoặc interrupt",
    ],
    ruleLabel: "PROVIDER RULE",
    ruleBody:
      "Nếu provider code phải hiểu database table, prompt hay business permission, boundary đang sai layer. Giữ quyết định ở Core nodes và MCP policies.",
  },
  guides: {
    indexTitle: "Học theo từng function",
    indexBody:
      "Mở một guide khi cần một public function. Detail page hiển thị full typed slice thay vì snippet rời.",
    fullExample: "Ví dụ đầy đủ có type",
    signature: "Public signature",
    testSignal: "Tín hiệu test",
    stepLabels: [
      "Đọc typed signature và xác định state boundary.",
      "Khai báo cấu hình nhỏ nhất để behavior rõ ràng.",
      "Chạy focused test và inspect emitted trace events.",
    ],
  },
  explain: {
    selectTitle: "Chọn một quyết định để inspect",
    selectBody:
      "Mỗi topic trả lời thay đổi gì, contract nằm ở đâu, runtime quan sát gì và failure mode nào được bounded.",
    contextLabel: "Vì sao boundary này tồn tại",
    implementationLabel: "Implementation slice đầy đủ",
    ruleLabel: "ARCHITECTURE RULE",
    ruleBody:
      "Nếu behavior cần permission, trace label, checkpoint hoặc tool policy mới, hãy model nó thành contract trước khi thêm implementation.",
  },
  examples: {
    interactiveTitle: "Inspect một resource pattern",
    interactiveBody:
      "Chọn workload để xem source shape, framework binding và contract tối thiểu contributor cần test.",
    resourceHeader: "Resource",
    purposeHeader: "Mục đích",
    sourceHeader: "Source shape",
    frameworkLabel: "Framework binding",
    frameworkBody:
      "Resource contract giữ nguyên. Chỉ host adapter và lifecycle entry point thay đổi.",
    codeLabel: "Resource code",
  },
  learning: {
    courseTitle: "Một database-chat course cho mỗi backend",
    courseIntro:
      "Chọn framework course, rồi xây cùng MCP-only database-chat resource qua tám module. Resource bắt đầu với inferred state và package-owned MCP composition, giữ ổn định qua các host, chỉ thay đổi ở provider boundary.",
    chooseFramework: "Chọn khóa học backend",
    frameworkBlurb: {
      Core: "Xây graph không dùng web framework. Đây là contract tham chiếu cho mọi adapter.",
      Express:
        "Bind graph vào request, response, streaming và error lifecycle của Express.",
      Fastify:
        "Bind graph vào route schemas, hooks và typed replies của Fastify.",
      NestJS: "Đăng ký graph như NestJS provider và expose qua controller.",
      StruxJS: "Khởi tạo graph trong StruxJS module và dùng runtime context.",
    },
    moduleLabel: "Module",
    moduleBody:
      "Implement một vertical slice, chạy focused test và inspect trace trước khi tiếp tục.",
    courseContract: "COURSE CONTRACT",
    courseContractBody:
      "Mỗi module kết thúc bằng source change và test signal. Framework chỉ thay host binding, không thay database-chat graph contract.",
    verticalTitle: "Xây vertical slice nhỏ nhất",
    verticalBody:
      "Bắt đầu với Core contract, sau đó lặp lại test qua provider đã chọn. Giữ graph source ổn định khi host layer thay đổi.",
    expectedBody:
      "Focused test chứng minh module trước khi tiếp tục. Nếu kết quả là interrupt, inspect request và resume bằng typed answer.",
  },
};

const zh: DocsCopy = {
  ...en,
  common: {
    ...en.common,
    chooseFramework: "选择 backend 课程",
    selectedCourse: "当前课程",
    previous: "上一步",
    next: "下一步",
    interactive: "交互",
    technicalNote: "Technical terms 保持 canonical form。",
  },
  home: {
    ...en.home,
    whyTitle: "为什么选择 Langgraph-Toolkit？",
    whyBody:
      "使用一个 typed graph contract 跨越多个 backend framework，而不是为每个 host 重写 workflow logic。Core 保持 framework-neutral，adapter 处理 transport 和 lifecycle，MCP 建立 resource boundary，checkpoint 让 interrupt 后的工作可恢复。",
    matrixTitle: "选择矩阵",
    decisionTitle: "当 graph 是 product surface 时选择它",
    decisionBody:
      "它不仅适用于 chat，也适用于 background jobs、classifier、database agents、approval workflows 和 data enrichment。",
    outcomeTitle: "通向 production 的具体路径",
    outcomeBody:
      "从 Core 开始，添加 backend adapter，通过 MCP 连接 resource，再用完整的 database-chat resource 验证 schema、policy、repair、grounding 和 tests。",
    nextTitle: "推荐阅读顺序",
    nextBody:
      "安装最小 surface，选择 provider，学习一个 public function，理解 architecture，比较 resource patterns，再进入 course。",
  },
  installation: {
    ...en.installation,
    surfaceTitle: "从最小 package surface 开始",
    surfaceBody:
      "只安装需要的 contract。Graph 位于 Core，transport 和 lifecycle 位于 provider，persistence 与 MCP 是 opt-in boundary。",
    boundaryLabel: "PACKAGE BOUNDARY",
    boundaryBody:
      "不要在 graph code 中导入 backend adapter。保持 graph contract portable，在 application edge 绑定。",
    verifyTitle: "先 Compile，再 Compose",
    verifyBody: "先运行 type checker 和 focused graph test，再添加 provider。",
  },
  providers: {
    ...en.providers,
    sectionTitle: "同一个 graph，不同的 host",
    sectionBody:
      "Provider package 只负责 execution boundary，不负责 graph semantics、permissions 或 resource policy。",
    ruleLabel: "PROVIDER RULE",
    ruleBody:
      "如果 provider code 需要理解 database table、prompt 或 business permission，说明 boundary 放错了 layer。",
  },
  guides: {
    ...en.guides,
    indexTitle: "按 function 学习",
    indexBody:
      "需要一个 public function 时打开对应 guide。Detail page 提供完整 typed slice，而不是孤立 snippet。",
    stepLabels: [
      "阅读 typed signature 并确定 state boundary。",
      "声明使 behavior 明确的最小 configuration。",
      "运行 focused test 并 inspect emitted trace events。",
    ],
  },
  explain: {
    ...en.explain,
    selectTitle: "选择一个 decision 进行 inspect",
    selectBody:
      "每个 topic 说明变化内容、contract 位置、runtime 观察结果和 bounded failure mode。",
  },
  examples: {
    ...en.examples,
    interactiveTitle: "Inspect 一个 resource pattern",
    interactiveBody:
      "选择 workload 查看 source shape、framework binding 和 contributor 应测试的最小 contract。",
  },
  learning: {
    ...en.learning,
    courseTitle: "每个 backend 一个 database-chat course",
    courseIntro:
      "选择 framework course，通过八个 module 构建同一个 MCP-only database-chat resource。Graph contract 保持稳定，provider integration 变得具体。",
    chooseFramework: "选择 backend 课程",
  },
};
const ja: DocsCopy = {
  ...en,
  common: {
    ...en.common,
    chooseFramework: "backend courseを選択",
    selectedCourse: "選択中のcourse",
    previous: "前のstep",
    next: "次のstep",
    interactive: "インタラクティブ",
    technicalNote: "Technical termsはcanonical formを維持します。",
  },
  home: {
    ...en.home,
    whyTitle: "なぜLanggraph-Toolkitを選ぶのか？",
    whyBody:
      "backendごとにworkflow logicを書き直さず、同じtyped graph contractを複数のhostで使えます。Coreはframework-neutral、adapterはtransportとlifecycle、MCPはresource boundary、checkpointはinterrupt後のresumeを担当します。",
    matrixTitle: "選択マトリクス",
    decisionTitle: "graphがproduct surfaceなら選ぶ",
    decisionBody:
      "chatだけでなく、background jobs、classifier、database agents、approval workflows、data enrichmentにも使えます。",
    outcomeTitle: "productionまでの具体的な道筋",
    outcomeBody:
      "Coreから始め、backend adapterを加え、MCPでresourceを接続し、database-chat resourceでschema、policy、repair、grounding、testsを確認します。",
    nextTitle: "推奨の読む順番",
    nextBody:
      "最小surfaceをinstallし、providerを選び、public functionを学び、architectureを読み、resource patternsを比較してcourseへ進みます。",
  },
  installation: {
    ...en.installation,
    surfaceTitle: "最小のpackage surfaceから始める",
    surfaceBody:
      "必要なcontractだけをinstallします。GraphはCore、transportとlifecycleはprovider、persistenceとMCPはopt-in boundaryです。",
    boundaryLabel: "PACKAGE BOUNDARY",
    boundaryBody:
      "graph codeにbackend adapterをimportしません。graph contractをportableに保ち、application edgeでbindします。",
    verifyTitle: "Composeの前にCompile",
    verifyBody:
      "providerを追加する前にtype checkerとfocused graph testを実行します。",
  },
  providers: {
    ...en.providers,
    sectionTitle: "同じgraph、異なるhost",
    sectionBody:
      "Provider packageはexecution boundaryをadaptします。graph semantics、permissions、resource policyは担当しません。",
  },
  guides: {
    ...en.guides,
    indexTitle: "function単位で学ぶ",
    indexBody:
      "public functionが必要なときにguideを開きます。detail pageには孤立したsnippetではなくfull typed sliceがあります。",
    stepLabels: [
      "typed signatureを読み、state boundaryを特定します。",
      "behaviorを明示する最小configurationを宣言します。",
      "focused testを実行し、emitted trace eventsをinspectします。",
    ],
  },
  explain: {
    ...en.explain,
    selectTitle: "inspectするdecisionを選択",
    selectBody:
      "各topicは変更点、contractの場所、runtimeの観測、bounded failure modeを説明します。",
  },
  examples: {
    ...en.examples,
    interactiveTitle: "resource patternをinspect",
    interactiveBody:
      "workloadを選び、source shape、framework binding、contributorがtestすべき最小contractを確認します。",
  },
  learning: {
    ...en.learning,
    courseTitle: "backendごとのdatabase-chat course",
    courseIntro:
      "framework courseを選び、8つのmoduleで同じMCP-only database-chat resourceを作ります。Graph contractは安定し、provider integrationが具体化します。",
  },
};
const ru: DocsCopy = {
  ...en,
  common: {
    ...en.common,
    chooseFramework: "Выберите курс backend",
    selectedCourse: "Выбранный курс",
    previous: "Предыдущий шаг",
    next: "Следующий шаг",
    interactive: "Интерактив",
    technicalNote: "Technical terms сохраняются в canonical form.",
  },
  home: {
    ...en.home,
    whyTitle: "Почему Langgraph-Toolkit?",
    whyBody:
      "Один typed graph contract работает в разных backend framework без переписывания workflow logic. Core остаётся framework-neutral, adapter отвечает за transport и lifecycle, MCP задаёт resource boundary, а checkpoint делает interrupt возобновляемым.",
    matrixTitle: "Матрица выбора",
    decisionTitle: "Выбирайте, когда graph является product surface",
    decisionBody:
      "Инструмент подходит не только для chat, но и для background jobs, classifier, database agents, approval workflows и data enrichment.",
    outcomeTitle: "Понятный путь к production",
    outcomeBody:
      "Начните с Core, добавьте backend adapter, подключите resource через MCP и проверьте полный database-chat resource с schema, policy, repair, grounding и tests.",
    nextTitle: "Рекомендуемый порядок",
    nextBody:
      "Установите минимальный surface, выберите provider, изучите public function, разберите architecture, сравните resource patterns и перейдите к course.",
  },
  installation: {
    ...en.installation,
    surfaceTitle: "Начните с минимального package surface",
    surfaceBody:
      "Устанавливайте только нужные contract. Graph находится в Core, transport и lifecycle в provider, persistence и MCP являются opt-in boundary.",
    boundaryLabel: "PACKAGE BOUNDARY",
    boundaryBody:
      "Не импортируйте backend adapter в graph code. Сохраняйте graph contract portable и подключайте его на application edge.",
    verifyTitle: "Сначала Compile, затем Compose",
    verifyBody:
      "Перед добавлением provider запустите type checker и focused graph test.",
  },
  providers: {
    ...en.providers,
    sectionTitle: "Один graph, разные host",
    sectionBody:
      "Provider package адаптирует execution boundary, но не владеет graph semantics, permissions или resource policy.",
  },
  guides: {
    ...en.guides,
    indexTitle: "Обучение по function",
    indexBody:
      "Открывайте guide для нужной public function. Detail page показывает полный typed slice, а не отдельный snippet.",
    stepLabels: [
      "Прочитайте typed signature и определите state boundary.",
      "Объявите минимальную configuration, делающую behavior явным.",
      "Запустите focused test и inspect emitted trace events.",
    ],
  },
  explain: {
    ...en.explain,
    selectTitle: "Выберите decision для inspect",
    selectBody:
      "Каждый topic объясняет изменение, место contract, наблюдение runtime и bounded failure mode.",
  },
  examples: {
    ...en.examples,
    interactiveTitle: "Inspect resource pattern",
    interactiveBody:
      "Выберите workload, чтобы увидеть source shape, framework binding и минимальный contract для test.",
  },
  learning: {
    ...en.learning,
    courseTitle: "Отдельный database-chat course для каждого backend",
    courseIntro:
      "Выберите framework course и создайте один MCP-only database-chat resource за восемь module. Graph contract остаётся стабильным, provider integration становится конкретной.",
  },
};

export const docsCopy: Record<Locale, DocsCopy> = { en, vi, zh, ja, ru };
