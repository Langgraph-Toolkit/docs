// Signal Archive i18n reminder: keep the language switcher quiet, explicit, and usable without changing the information architecture.
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { docsCopy, type DocsCopy } from "./docsCopy";

export type Locale = "en" | "vi" | "zh" | "ja" | "ru";

export const localeOptions: Array<{ code: Locale; label: string }> = [
  { code: "en", label: "ENG" },
  { code: "vi", label: "VIE" },
  { code: "zh", label: "CHN" },
  { code: "ja", label: "JPN" },
  { code: "ru", label: "RUS" },
];

export interface Copy {
  language: string;
  docs: string;
  runtime: string;
  copyLink: string;
  copied: string;
  previous: string;
  next: string;
  openGithub: string;
  search: string;
  traceMap: string;
  active: string;
  runtimeStatus: string;
  status: string;
  nav: {
    installation: string;
    providers: string;
    guides: string;
    explain: string;
    examples: string;
    learning: string;
  };
  landing: {
    eyebrow: string;
    titleA: string;
    titleB: string;
    intro: string;
    start: string;
    explore: string;
    pureCore: string;
    adapters: string;
    guideSignals: string;
    observe: string;
    observeBody: string;
    decide: string;
    decideBody: string;
    recover: string;
    recoverBody: string;
    archive: string;
    archiveBody: string;
  };
  pages: {
    installation: { eyebrow: string; title: string; intro: string };
    providers: { eyebrow: string; title: string; intro: string };
    guides: { eyebrow: string; title: string; intro: string };
    explain: { eyebrow: string; title: string; intro: string };
    examples: { eyebrow: string; title: string; intro: string };
    learning: { eyebrow: string; title: string; intro: string };
  };
  labels: {
    goal: string;
    prerequisites: string;
    steps: string;
    expected: string;
    framework: string;
    source: string;
    readGuide: string;
    openCourse: string;
    function: string;
    package: string;
    purpose: string;
    useWhen: string;
  };
  content: DocsCopy;
}

const english: Copy = {
  language: "Language",
  docs: "DOCS",
  runtime: "Runtime",
  copyLink: "Copy link",
  copied: "Copied",
  previous: "Previous",
  next: "Next",
  openGithub: "Open GitHub",
  search: "Filter trace map",
  traceMap: "Trace map / guide index",
  active: "active",
  runtimeStatus: "Runtime status",
  status: "Core + adapters + MCP / trace-ready",
  nav: {
    installation: "Installation",
    providers: "Providers",
    guides: "Guides",
    explain: "Explain",
    examples: "Examples",
    learning: "Learning",
  },
  landing: {
    eyebrow: "Langgraph-Toolkit / signal archive",
    titleA: "Configure once.",
    titleB: "Adapt anywhere.",
    intro:
      "A zero-config, framework-agnostic TypeScript toolkit for inferred typed graphs, MCP resources, human approval, checkpoints, parallel work, and production adapters.",
    start: "Start with installation",
    explore: "Explore the learning path",
    pureCore: "pure core",
    adapters: "thin adapters",
    guideSignals: "inferred runtime",
    observe: "01 / observe",
    observeBody:
      "Nodes, edges, MCP calls, and model decisions leave typed traces.",
    decide: "02 / decide",
    decideBody:
      "Gates, permissions, intent, and cost budgets keep execution explainable.",
    recover: "03 / recover",
    recoverBody:
      "Interrupts and checkpoints turn failure into resumable state.",
    archive: "An instrumented archive, not a code dump",
    archiveBody:
      "Use the route families to move from a single function guide to a complete database-chat agent course.",
  },
  pages: {
    installation: {
      eyebrow: "01 / first signal",
      title: "Install the toolkit",
      intro:
        "Install only the core, provider, persistence, and MCP packages your backend needs.",
    },
    providers: {
      eyebrow: "02 / host bindings",
      title: "Providers for every backend",
      intro:
        "Keep graph logic framework-neutral while binding HTTP, DI, queues, and lifecycle to the backend you already use.",
    },
    guides: {
      eyebrow: "03 / function signals",
      title: "One guide per public function",
      intro:
        "Each guide names its goal, prerequisites, steps, expected output, and failure mode before showing code.",
    },
    explain: {
      eyebrow: "04 / architecture notes",
      title: "Explain the moving parts",
      intro:
        "Understand why checkpoints, nodes, edges, parallel dispatch, MCP, and repair loops belong where they do.",
    },
    examples: {
      eyebrow: "05 / field patterns",
      title: "Examples by workload",
      intro:
        "Start from a resource shape that matches the work: background task, chat agent, classifier, or database agent.",
    },
    learning: {
      eyebrow: "06 / guided course",
      title: "Build database-chat step by step",
      intro:
        "A multi-framework course that turns the SRS into contracts, MCP resources, typed nodes, HITL, and production tests.",
    },
  },
  labels: {
    goal: "Goal",
    prerequisites: "Prerequisites",
    steps: "Steps",
    expected: "Expected output",
    framework: "Framework",
    source: "Source",
    readGuide: "Read guide",
    openCourse: "Open course",
    function: "Function",
    package: "Package",
    purpose: "Purpose",
    useWhen: "Use when",
  },
  content: docsCopy.en,
};

const translations: Record<Exclude<Locale, "en">, Partial<Copy>> = {
  vi: {
    language: "Ngôn ngữ",
    docs: "TÀI LIỆU",
    runtime: "Runtime",
    copyLink: "Sao chép link",
    copied: "Đã sao chép",
    openGithub: "Mở GitHub",
    search: "Lọc trace map",
    traceMap: "Trace map / mục lục",
    active: "đang xem",
    runtimeStatus: "Trạng thái runtime",
    status: "Core + adapters + MCP / sẵn sàng trace",
    nav: {
      installation: "Cài đặt",
      providers: "Providers",
      guides: "Guides",
      explain: "Giải thích",
      examples: "Examples",
      learning: "Học theo khóa",
    },
    landing: {
      eyebrow: "Langgraph-Toolkit / signal archive",
      titleA: "Config một lần.",
      titleB: "Adapt mọi backend.",
      intro:
        "Toolkit TypeScript zero-config, độc lập framework cho graph typed tự suy diễn, MCP resource, human approval, checkpoint, parallel work và adapter production.",
      start: "Bắt đầu cài đặt",
      explore: "Mở lộ trình học",
      pureCore: "core thuần",
      adapters: "adapter mỏng",
      guideSignals: "runtime tự suy diễn",
      observe: "01 / observe",
      observeBody:
        "Node, edge, MCP call và quyết định model đều tạo trace typed.",
      decide: "02 / decide",
      decideBody:
        "Gate, permission, intent và cost budget giữ execution có thể giải thích.",
      recover: "03 / recover",
      recoverBody:
        "Interrupt và checkpoint biến lỗi thành state có thể resume.",
      archive: "Một archive có instrumentation, không phải code dump",
      archiveBody:
        "Dùng các route family để đi từ guide một function đến khóa database-chat hoàn chỉnh.",
    },
    pages: {
      installation: {
        eyebrow: "01 / tín hiệu đầu",
        title: "Cài đặt toolkit",
        intro:
          "Chỉ cài core, provider, persistence và MCP package mà backend cần.",
      },
      providers: {
        eyebrow: "02 / host binding",
        title: "Provider cho mọi backend",
        intro:
          "Giữ graph logic trung lập framework và bind HTTP, DI, queue, lifecycle vào backend hiện có.",
      },
      guides: {
        eyebrow: "03 / tín hiệu function",
        title: "Mỗi guide một public function",
        intro:
          "Mỗi guide nêu mục tiêu, điều kiện, bước làm, output và lỗi trước khi đưa code.",
      },
      explain: {
        eyebrow: "04 / ghi chú kiến trúc",
        title: "Giải thích các mảnh ghép",
        intro:
          "Hiểu vì sao checkpoint, node, edge, parallel dispatch, MCP và repair loop nằm ở vị trí đó.",
      },
      examples: {
        eyebrow: "05 / pattern thực địa",
        title: "Examples theo workload",
        intro:
          "Bắt đầu từ resource shape phù hợp với background task, chat agent, classifier hoặc database agent.",
      },
      learning: {
        eyebrow: "06 / khóa hướng dẫn",
        title: "Tạo database-chat từng bước",
        intro:
          "Khóa học nhiều framework chuyển SRS thành contract, MCP resource, node typed, HITL và test production.",
      },
    },
    labels: {
      goal: "Mục tiêu",
      prerequisites: "Điều kiện trước",
      steps: "Các bước",
      expected: "Kết quả mong đợi",
      framework: "Framework",
      source: "Source",
      readGuide: "Đọc guide",
      openCourse: "Mở khóa học",
      function: "Function",
      package: "Package",
      purpose: "Mục đích",
      useWhen: "Khi dùng",
    },
  },
  zh: {
    language: "语言",
    docs: "文档",
    runtime: "运行时",
    copyLink: "复制链接",
    copied: "已复制",
    openGithub: "打开 GitHub",
    search: "筛选 trace map",
    traceMap: "Trace map / 指南索引",
    active: "当前",
    runtimeStatus: "运行时状态",
    status: "Core + adapters + MCP / 已准备 trace",
    nav: {
      installation: "安装",
      providers: "Providers",
      guides: "指南",
      explain: "解释",
      examples: "示例",
      learning: "学习",
    },
    landing: {
      eyebrow: "Langgraph-Toolkit / signal archive",
      titleA: "一次配置。",
      titleB: "适配任意 backend。",
      intro:
        "面向 inferred typed graph、MCP resource、人工审批、checkpoint、并行任务和生产 adapter 的 zero-config、framework-neutral TypeScript toolkit。",
      start: "开始安装",
      explore: "查看学习路线",
      pureCore: "纯 core",
      adapters: "轻量 adapter",
      guideSignals: "inferred runtime",
      observe: "01 / observe",
      observeBody: "Node、edge、MCP call 和模型决策都会留下 typed trace。",
      decide: "02 / decide",
      decideBody: "Gate、permission、intent 和 cost budget 让执行可解释。",
      recover: "03 / recover",
      recoverBody: "Interrupt 和 checkpoint 将错误变为可恢复状态。",
      archive: "可观测的 archive，而不是代码堆",
      archiveBody:
        "从单个 function guide 走到完整 database-chat agent course。",
    },
    pages: {
      installation: {
        eyebrow: "01 / first signal",
        title: "安装 toolkit",
        intro: "只安装后端需要的 core、provider、persistence 和 MCP package。",
      },
      providers: {
        eyebrow: "02 / host bindings",
        title: "适配所有 backend",
        intro:
          "保持 graph 逻辑独立于框架，再绑定 HTTP、DI、queue 和 lifecycle。",
      },
      guides: {
        eyebrow: "03 / function signals",
        title: "每个 public function 一个指南",
        intro: "每个指南先说明目标、前置条件、步骤、输出和故障，再给出代码。",
      },
      explain: {
        eyebrow: "04 / architecture notes",
        title: "解释运行组件",
        intro:
          "理解 checkpoint、node、edge、parallel dispatch、MCP 和 repair loop 的位置。",
      },
      examples: {
        eyebrow: "05 / field patterns",
        title: "按 workload 选择示例",
        intro:
          "从 background task、chat agent、classifier 或 database agent 的 resource shape 开始。",
      },
      learning: {
        eyebrow: "06 / guided course",
        title: "逐步构建 database-chat",
        intro:
          "多 framework 课程将 SRS 转成 contract、MCP resource、typed node、HITL 和 production test。",
      },
    },
    labels: {
      goal: "目标",
      prerequisites: "前置条件",
      steps: "步骤",
      expected: "预期输出",
      framework: "框架",
      source: "源码",
      readGuide: "阅读指南",
      openCourse: "打开课程",
      function: "函数",
      package: "包",
      purpose: "用途",
      useWhen: "使用场景",
    },
  },
  ja: {
    language: "言語",
    docs: "ドキュメント",
    runtime: "ランタイム",
    copyLink: "リンクをコピー",
    copied: "コピー済み",
    openGithub: "GitHubを開く",
    search: "trace mapを絞り込む",
    traceMap: "Trace map / ガイド一覧",
    active: "表示中",
    runtimeStatus: "ランタイム状態",
    status: "Core + adapters + MCP / trace対応",
    nav: {
      installation: "インストール",
      providers: "Providers",
      guides: "Guides",
      explain: "解説",
      examples: "Examples",
      learning: "Learning",
    },
    landing: {
      eyebrow: "Langgraph-Toolkit / signal archive",
      titleA: "一度設定する。",
      titleB: "どのbackendにも適応する。",
      intro:
        "inferred typed graph、MCP resource、人的承認、checkpoint、並列処理、production adapterのためのzero-config、framework非依存TypeScript toolkit。",
      start: "インストールから始める",
      explore: "学習ルートを見る",
      pureCore: "pure core",
      adapters: "thin adapter",
      guideSignals: "inferred runtime",
      observe: "01 / observe",
      observeBody: "Node、edge、MCP call、モデル判断がtyped traceを残します。",
      decide: "02 / decide",
      decideBody: "Gate、permission、intent、cost budgetで実行を説明できます。",
      recover: "03 / recover",
      recoverBody: "Interruptとcheckpointで失敗を再開可能なstateにします。",
      archive: "コードの山ではなく、instrumented archive",
      archiveBody:
        "一つのfunction guideからdatabase-chat agent courseまで進めます。",
    },
    pages: {
      installation: {
        eyebrow: "01 / first signal",
        title: "Toolkitをインストール",
        intro:
          "必要なcore、provider、persistence、MCP packageだけを導入します。",
      },
      providers: {
        eyebrow: "02 / host bindings",
        title: "すべてのbackend用Provider",
        intro:
          "graph logicをframeworkから分離し、HTTP、DI、queue、lifecycleを接続します。",
      },
      guides: {
        eyebrow: "03 / function signals",
        title: "public functionごとのGuide",
        intro:
          "目標、前提、手順、出力、失敗例を明確にしてからコードを示します。",
      },
      explain: {
        eyebrow: "04 / architecture notes",
        title: "構成要素を解説",
        intro:
          "checkpoint、node、edge、parallel dispatch、MCP、repair loopの役割を説明します。",
      },
      examples: {
        eyebrow: "05 / field patterns",
        title: "workload別Examples",
        intro:
          "background task、chat agent、classifier、database agentに合うresource shapeから始めます。",
      },
      learning: {
        eyebrow: "06 / guided course",
        title: "database-chatを段階的に作る",
        intro:
          "複数frameworkでSRSをcontract、MCP resource、typed node、HITL、production testへ変換します。",
      },
    },
    labels: {
      goal: "目標",
      prerequisites: "前提条件",
      steps: "手順",
      expected: "期待される出力",
      framework: "Framework",
      source: "Source",
      readGuide: "Guideを読む",
      openCourse: "Courseを開く",
      function: "Function",
      package: "Package",
      purpose: "目的",
      useWhen: "使用時",
    },
  },
  ru: {
    language: "Язык",
    docs: "ДОКУМЕНТАЦИЯ",
    runtime: "Runtime",
    copyLink: "Скопировать ссылку",
    copied: "Скопировано",
    openGithub: "Открыть GitHub",
    search: "Фильтр trace map",
    traceMap: "Trace map / индекс guide",
    active: "активно",
    runtimeStatus: "Состояние runtime",
    status: "Core + adapters + MCP / trace готов",
    nav: {
      installation: "Установка",
      providers: "Providers",
      guides: "Guides",
      explain: "Объяснение",
      examples: "Examples",
      learning: "Обучение",
    },
    landing: {
      eyebrow: "Langgraph-Toolkit / signal archive",
      titleA: "Настройте один раз.",
      titleB: "Адаптируйте везде.",
      intro:
        "Zero-config, framework-agnostic TypeScript toolkit для inferred typed graph, MCP resource, human approval, checkpoint, параллельной работы и production adapters.",
      start: "Начать с установки",
      explore: "Открыть учебный путь",
      pureCore: "pure core",
      adapters: "тонкие adapter",
      guideSignals: "inferred runtime",
      observe: "01 / observe",
      observeBody:
        "Node, edge, MCP call и решения модели оставляют typed trace.",
      decide: "02 / decide",
      decideBody:
        "Gate, permission, intent и cost budget делают выполнение объяснимым.",
      recover: "03 / recover",
      recoverBody:
        "Interrupt и checkpoint превращают ошибку в возобновляемое состояние.",
      archive: "Instrumented archive, а не свалка кода",
      archiveBody:
        "Переходите от guide одной function к полному курсу database-chat agent.",
    },
    pages: {
      installation: {
        eyebrow: "01 / first signal",
        title: "Установить toolkit",
        intro:
          "Установите только нужные backend core, provider, persistence и MCP package.",
      },
      providers: {
        eyebrow: "02 / host bindings",
        title: "Providers для любого backend",
        intro:
          "Оставьте graph logic независимой от framework и подключите HTTP, DI, queue и lifecycle.",
      },
      guides: {
        eyebrow: "03 / function signals",
        title: "Один guide на public function",
        intro:
          "Каждый guide определяет цель, prerequisites, шаги, output и ошибку до кода.",
      },
      explain: {
        eyebrow: "04 / architecture notes",
        title: "Объяснение компонентов",
        intro:
          "Разберите checkpoint, node, edge, parallel dispatch, MCP и repair loop.",
      },
      examples: {
        eyebrow: "05 / field patterns",
        title: "Examples по workload",
        intro:
          "Начните с resource shape для background task, chat agent, classifier или database agent.",
      },
      learning: {
        eyebrow: "06 / guided course",
        title: "Создать database-chat шаг за шагом",
        intro:
          "Курс для нескольких framework превращает SRS в contracts, MCP resources, typed nodes, HITL и production tests.",
      },
    },
    labels: {
      goal: "Цель",
      prerequisites: "Prerequisites",
      steps: "Шаги",
      expected: "Ожидаемый output",
      framework: "Framework",
      source: "Source",
      readGuide: "Открыть guide",
      openCourse: "Открыть курс",
      function: "Function",
      package: "Package",
      purpose: "Назначение",
      useWhen: "Когда использовать",
    },
  },
};

function mergeCopy(locale: Locale): Copy {
  if (locale === "en") return english;
  const override = translations[locale];
  return {
    ...english,
    ...override,
    nav: { ...english.nav, ...override.nav },
    landing: { ...english.landing, ...override.landing },
    pages: { ...english.pages, ...override.pages },
    labels: { ...english.labels, ...override.labels },
    content: docsCopy[locale],
  };
}

interface I18nValue {
  locale: Locale;
  copy: Copy;
  setLocale: (locale: Locale) => void;
}
const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const stored =
      window.localStorage.getItem("langgraph-toolkit-docs-locale") ??
      window.localStorage.getItem("langgraph-toolkit-locale");
    return stored === "vi" ||
      stored === "zh" ||
      stored === "ja" ||
      stored === "ru"
      ? stored
      : "en";
  });
  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("langgraph-toolkit-docs-locale", next);
  };
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  const value = useMemo(
    () => ({ locale, copy: mergeCopy(locale), setLocale }),
    [locale]
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
