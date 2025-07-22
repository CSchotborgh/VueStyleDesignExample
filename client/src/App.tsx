import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./components/ThemeProvider";
import Dashboard from "./pages/Dashboard";
import CoolingUnit from "./pages/CoolingUnit";
import States from "./pages/States";
import Control from "./pages/Control";
import TemperaturesHumidity from "./pages/TemperaturesHumidity";
import FansMotors from "./pages/FansMotors";
import OtherMetrics from "./pages/OtherMetrics";
import AlarmLogs from "./pages/AlarmLogs";
import NotFound from "./pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/cooling-unit" component={CoolingUnit} />
      <Route path="/states" component={States} />
      <Route path="/control" component={Control} />
      <Route path="/temperatures-humidity" component={TemperaturesHumidity} />
      <Route path="/fans-motors" component={FansMotors} />
      <Route path="/other-metrics" component={OtherMetrics} />
      <Route path="/alarm-logs" component={AlarmLogs} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
