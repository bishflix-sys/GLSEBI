import AppHeader from "@/components/layout/header";
import AppSidebar from "@/components/layout/sidebar";
import { SidebarProvider, Sidebar as AppSidebarContainer, SidebarInset } from "@/components/ui/sidebar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AppSidebarContainer collapsible="icon">
            <AppSidebar />
        </AppSidebarContainer>
        <div className="flex-1 flex flex-col">
          <AppHeader />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
