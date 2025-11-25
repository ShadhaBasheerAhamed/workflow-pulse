import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LoginPage from "@/pages/auth/login";
import EmployeeDashboard from "@/pages/dashboard/employee";
import AdminDashboard from "@/pages/dashboard/admin";
import ManagementDashboard from "@/pages/dashboard/management";
import TasksPage from "@/pages/tasks";
import RewardsPage from "@/pages/rewards";
import ProfilePage from "@/pages/profile";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LoginPage} />
      <Route path="/dashboard" component={EmployeeDashboard} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/management" component={ManagementDashboard} />
      <Route path="/tasks" component={TasksPage} />
      <Route path="/rewards" component={RewardsPage} />
      <Route path="/profile" component={ProfilePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
