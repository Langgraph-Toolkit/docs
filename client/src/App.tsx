// Signal Archive design reminder: keep the docs shell light, precise, and instrumented.
// The navigation is the primary product surface; typography and trace details must support scanning.
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/lib/i18n";
import ErrorBoundary from "./components/ErrorBoundary";
import { DocsShell } from "./components/docs/DocsShell";
import { ThemeProvider } from "./contexts/ThemeContext";
import DocsHome from "./pages/DocsHome";
import Examples from "./pages/Examples";
import Explain from "./pages/Explain";
import GuideDetail from "./pages/GuideDetail";
import Guides from "./pages/Guides";
import Installation from "./pages/Installation";
import Learning from "./pages/Learning";
import NotFound from "./pages/NotFound";
import Providers from "./pages/Providers";
import { Route, Switch, useRoute } from "wouter";

function GuideRoute() {
  const [, params] = useRoute("/guides/:slug");
  return <GuideDetail slug={params?.slug ?? "define-graph"} />;
}

function LearningRoute() {
  const [, params] = useRoute("/learning/database-chat/:module");
  return <Learning course={params?.module} />;
}

function Router() {
  return <Switch>
    <Route path="/" component={DocsHome} />
    <Route path="/installation" component={Installation} />
    <Route path="/providers" component={Providers} />
    <Route path="/guides" component={Guides} />
    <Route path="/guides/:slug" component={GuideRoute} />
    <Route path="/explain" component={Explain} />
    <Route path="/examples" component={Examples} />
    <Route path="/learning/database-chat/:module">{() => <LearningRoute />}</Route>
    <Route path="/learning/database-chat">{() => <Learning />}</Route>
    <Route path="/learning">{() => <Learning />}</Route>
    <Route path="/404" component={NotFound} />
    <Route component={NotFound} />
  </Switch>;
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <I18nProvider>
          <TooltipProvider>
            <Toaster />
            <DocsShell><Router /></DocsShell>
          </TooltipProvider>
        </I18nProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
