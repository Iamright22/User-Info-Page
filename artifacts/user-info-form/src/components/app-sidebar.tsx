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
    <Sidebar className="border-r border-[#e5e7eb]">
      <SidebarHeader className="px-5 py-5 flex items-center gap-3 border-b border-[#e5e7eb]">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shrink-0">
          <Building2 className="h-4 w-4" />
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-[#111827] tracking-tight text-sm">Enterprise Sys</span>
          <span className="text-xs text-[#6b7280]">Administration</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5 px-3 pt-2">
              {navItems.map((item) => {
                const isActive = item.exact ? location === item.url : location.startsWith(item.url) && item.url !== '/';
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className={`
                        py-2 px-3 rounded-md transition-all duration-150
                        ${isActive 
                          ? 'bg-blue-50 text-blue-700 font-semibold hover:bg-blue-50/80 border border-blue-100' 
                          : 'text-[#374151] hover:bg-[#f3f4f6] hover:text-[#111827] font-normal'
                        }
                      `}
                    >
                      <Link href={item.url} className="flex items-center gap-2.5 w-full text-sm">
                        <item.icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-blue-600' : 'text-[#9ca3af]'}`} />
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
