import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/app-sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <SidebarInset className="flex flex-col flex-1 overflow-hidden">
          <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b border-border bg-card/50 backdrop-blur-sm z-10">
            <h1 className="text-lg font-semibold font-headline">FraudShield Command Center</h1>
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground hidden md:block">
                System Status: <span className="text-accent">Optimal</span>
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8 max-w-[1600px] mx-auto w-full">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}