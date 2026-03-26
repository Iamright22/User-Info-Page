import { 
  Settings, 
  FileText, 
  LayoutDashboard, 
  ArrowRightLeft, 
  Database, 
  FolderCog, 
  Lock, 
  PieChart, 
  Users, 
  Shield, 
  FileSpreadsheet, 
  Banknote,
  Building2
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "System Administration", url: "/system-admin", icon: Settings },
  { title: "Audit Trail Reports", url: "/audit-trail", icon: FileText },
  { title: "Dashboards", url: "/dashboards", icon: LayoutDashboard },
  { title: "Transactions", url: "/transactions", icon: ArrowRightLeft },
  { title: "Master Files", url: "/master-files", icon: Database },
  { title: "File Maintenance", url: "/", icon: FolderCog, exact: true }, // Current active route
  { title: "Closing", url: "/closing", icon: Lock },
  { title: "Accounting", url: "/accounting", icon: PieChart },
  { title: "Member Reports", url: "/member-reports", icon: Users },
  { title: "Insurance Reports", url: "/insurance-reports", icon: Shield },
  { title: "SA Reports", url: "/sa-reports", icon: FileSpreadsheet },
  { title: "Loan Reports", url: "/loan-reports", icon: Banknote },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="px-6 py-6 flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
          <Building2 className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-foreground tracking-tight">Enterprise Sys</span>
          <span className="text-xs text-muted-foreground font-medium">Administration</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1 px-3">
              {navItems.map((item) => {
                const isActive = item.exact ? location === item.url : location.startsWith(item.url) && item.url !== '/';
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className={`
                        py-5 px-3 rounded-lg transition-all duration-200
                        ${isActive 
                          ? 'bg-primary/10 text-primary font-medium hover:bg-primary/15' 
                          : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                        }
                      `}
                    >
                      <Link href={item.url} className="flex items-center gap-3 w-full">
                        <item.icon className={`h-4 w-4 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
