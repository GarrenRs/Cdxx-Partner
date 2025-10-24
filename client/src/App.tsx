
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navigation } from "@/components/Navigation";
import Landing from "@/pages/Landing";
import Projects from "@/pages/Projects";
import ProjectDetails from "@/pages/ProjectDetails";
import Partners from "@/pages/Partners";
import Support from "@/pages/Support";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import ProjectsManagement from "@/pages/admin/ProjectsManagement";
import PartnersManagement from "@/pages/admin/PartnersManagement";
import ApplicationsManagement from "@/pages/admin/ApplicationsManagement";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* Admin Routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/dashboard/projects" component={ProjectsManagement} />
      <Route path="/admin/dashboard/partners" component={PartnersManagement} />
      <Route path="/admin/dashboard/applications" component={ApplicationsManagement} />
      
      {/* Public Routes */}
      <Route path="/">
        <>
          <Navigation />
          <Landing />
        </>
      </Route>
      <Route path="/projects">
        <>
          <Navigation />
          <Projects />
        </>
      </Route>
      <Route path="/projects/:id">
        <>
          <Navigation />
          <ProjectDetails />
        </>
      </Route>
      <Route path="/partners">
        <>
          <Navigation />
          <Partners />
        </>
      </Route>
      <Route path="/support">
        <>
          <Navigation />
          <Support />
        </>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <Router />
        <Toaster />
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
