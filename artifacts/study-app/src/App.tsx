import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { AppLayout } from "./components/layout";
import { Dashboard } from "./pages/dashboard";
import { StudySelector } from "./pages/study-selector";
import { Quiz } from "./pages/quiz";
import { Flashcard } from "./pages/flashcard";
import { Notes } from "./pages/notes";
import { Progress } from "./pages/progress";

const queryClient = new QueryClient();

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/study/:subjectId" component={StudySelector} />
        <Route path="/quiz/:subjectId" component={Quiz} />
        <Route path="/flashcard/:subjectId" component={Flashcard} />
        <Route path="/notes/:subjectId" component={Notes} />
        <Route path="/progress" component={Progress} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
