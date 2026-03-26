import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import NotFound from "@/pages/not-found";
import UserInfoFormPage from "@/pages/user-info-form";
import React from "react";

const queryClient = new QueryClient();

// A generic placeholder for other routes in the sidebar
function ComingSoon({ title }: { title: string }) {
  return (
    <div className="min-h-full w-full flex items-center justify-center p-8">
      <div className="text-center max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-800 tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">This module is currently under development.</p>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={UserInfoFormPage} />
      
      {/* Map other sidebar items to placeholder components */}
      <Route path="/system-admin" component={() => <ComingSoon title="System Administration" />} />
      <Route path="/audit-trail" component={() => <ComingSoon title="Audit Trail Reports" />} />
      <Route path="/dashboards" component={() => <ComingSoon title="Dashboards" />} />
      <Route path="/transactions" component={() => <ComingSoon title="Transactions" />} />
      <Route path="/master-files" component={() => <ComingSoon title="Master Files" />} />
      <Route path="/closing" component={() => <ComingSoon title="Closing Module" />} />
      <Route path="/accounting" component={() => <ComingSoon title="Accounting" />} />
      <Route path="/member-reports" component={() => <ComingSoon title="Member Reports" />} />
      <Route path="/insurance-reports" component={() => <ComingSoon title="Insurance Reports" />} />
      <Route path="/sa-reports" component={() => <ComingSoon title="SA Reports" />} />
      <Route path="/loan-reports" component={() => <ComingSoon title="Loan Reports" />} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex min-h-screen w-full bg-background overflow-hidden">
              <AppSidebar />
              <div className="flex flex-col flex-1 relative z-0 h-screen overflow-y-auto bg-[#f5f6fa]">
                <main className="flex-1 w-full">
                  <Router />
                </main>
              </div>
            </div>
          </SidebarProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
