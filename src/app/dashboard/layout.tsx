
import { LogiFlowSidebar } from "@/components/layout/LogiFlowSidebar";
import { Toaster } from "@/components/ui/toaster";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <LogiFlowSidebar />
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">System Overview</h2>
            <h1 className="text-3xl font-bold font-headline text-primary">LogiFlow Command Center</h1>
          </div>
          <div className="flex gap-4">
            <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-primary font-bold">JD</div>
          </div>
        </header>
        {children}
        <Toaster />
      </main>
    </div>
  );
}
