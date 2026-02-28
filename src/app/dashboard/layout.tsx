
import { LogiFlowSidebar } from "@/components/layout/LogiFlowSidebar";
import { Toaster } from "@/components/ui/toaster";
import { Badge } from "@/components/ui/badge";
import { Wifi, ShieldCheck, Activity } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <LogiFlowSidebar />
      <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h2 className="text-[10px] font-black text-accent uppercase tracking-[0.3em]">Operational OS v9.2</h2>
              <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 rounded-full border border-emerald-100">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[9px] font-black text-emerald-700 uppercase">System Nominal</span>
              </div>
            </div>
            <h1 className="text-4xl font-black font-headline text-primary tracking-tighter">LogiFlow Command Center</h1>
          </div>
          
          <div className="flex items-center gap-6 bg-white p-3 rounded-[2rem] shadow-sm border border-slate-100">
            <div className="flex items-center gap-4 px-4 border-r border-slate-100">
              <div className="text-right">
                <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest leading-none">Global Sync</p>
                <p className="text-sm font-black text-primary">99.8%</p>
              </div>
              <ShieldCheck className="h-5 w-5 text-accent" />
            </div>
            <div className="flex items-center gap-4 px-4 border-r border-slate-100">
              <div className="text-right">
                <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest leading-none">Network Latency</p>
                <p className="text-sm font-black text-primary">12ms</p>
              </div>
              <Wifi className="h-5 w-5 text-emerald-500" />
            </div>
            <div className="h-12 w-12 rounded-full bg-slate-900 flex items-center justify-center text-white font-black text-xs ring-4 ring-slate-100">JD</div>
          </div>
        </header>
        {children}
        <Toaster />
      </main>
    </div>
  );
}
