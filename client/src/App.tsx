// Signal Archive design reminder: keep the docs shell light, precise, and instrumented.
// The navigation is the primary product surface; typography and trace details must support scanning.
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/lib/i18n";
import ErrorBoundary from "./components/ErrorBoundary";
import { DocsShell } from "./components/docs/DocsShell";
import { ThemeProvider } from "./contexts/ThemeContext";
import DocsHome from "./pages/DocsHome";
import DocsIndex from "./pages/DocsIndex";
import MdxPage from "./pages/MdxPage";
import NotFound from "./pages/NotFound";
import { getDocPage } from "@/lib/docsContent";
import { Route, Switch, useLocation } from "wouter";

function DynamicDocsRoute() {
  const [location] = useLocation();
  const pathname = location.split("?")[0]?.split("#")[0] ?? "/";
  const page = getDocPage(pathname);
  if (!page) return <NotFound />;
  if (page.kind === "index")
    return (
      <DocsIndex
        section={page.section}
        title={page.title}
        description={page.description}
        slug={page.slug}
      />
    );
  return <MdxPage slug={page.slug} />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={DocsHome} />
      <Route path="/404" component={NotFound} />
      <Route path="/*">{() => <DynamicDocsRoute />}</Route>
      <Route component={NotFound} />
    </Switch>
  );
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
            <DocsShell>
              <Router />
            </DocsShell>
          </TooltipProvider>
        </I18nProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
