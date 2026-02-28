import { LogiFlowSidebar } from "@/components/layout/LogiFlowSidebar";
import { Toaster } from "@/components/ui/toaster";
import { ShieldCheck, Wifi, Activity, Terminal, Zap, Radio } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 command-center-grid">
      <LogiFlowSidebar />
      <main className="flex-1 overflow-y-auto custom-scrollbar relative">
        <div className="scanline" />
        
        <header className="sticky top-0 z-40 bg-white/60 backdrop-blur-md border-b border-slate-100 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_#4ECDC4]" />
              <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">LogiFlow Tactical OS v9.2</h2>
            </div>
            <h1 className="text-3xl font-black text-primary tracking-tighter">Command Center</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-6 px-6 py-2 bg-slate-900 text-white rounded-2xl shadow-xl">
              <div className="flex items-center gap-3 border-r border-white/10 pr-6">
                <div className="text-right">
                  <p className="text-[8px] font-black text-accent uppercase tracking-widest">Global Sync</p>
                  <p className="text-sm font-black">99.8%</p>
                </div>
                <ShieldCheck className="h-5 w-5 text-accent" />
              </div>
              <div className="flex items-center gap-3 border-r border-white/10 pr-6">
                <div className="text-right">
                  <p className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Latency</p>
                  <p className="text-sm font-black">12ms</p>
                </div>
                <Wifi className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-[8px] font-black text-amber-400 uppercase tracking-widest">Power</p>
                  <p className="text-sm font-black">Stable</p>
                </div>
                <Zap className="h-5 w-5 text-amber-400" />
              </div>
            </div>
            
            <div className="h-12 w-12 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-primary font-black text-xs ring-4 ring-slate-100/50 cursor-pointer hover:scale-105 transition-transform group relative">
              JD
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full border-2 border-white" />
            </div>
          </div>
        </header>

        <div className="bg-slate-900 text-white overflow-hidden py-1 px-4 flex items-center gap-8 whitespace-nowrap">
          <div className="flex items-center gap-2 animate-pulse">
            <Radio className="h-3 w-3 text-accent" />
            <span className="text-[9px] font-black uppercase tracking-widest">Live Strategic Feed:</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="inline-block animate-[marquee_30s_linear_infinite] text-[10px] font-medium tracking-tight text-slate-300">
              [SYSTEM_OK] NAGPUR HUB REPORTING NOMINAL VOLUME • [ALERT] VEH-124 DEVIATION DETECTED ON MUMBAI-PUNE VECTOR • [NOTICE] RAIN CONDITIONS IN NASHIK REGION - AUTO-OPTIMIZING ETA • [FUEL] SYSTEM VARIANCE REDUCED BY 4.2% THIS HOUR • [MAINT] 2 PREDICTIVE ALERTS GENERATED FOR FREIGHTLINER FLEET
            </div>
          </div>
        </div>

        <div className="p-6 md:p-10 space-y-10">
          {children}
        </div>
        
        <Toaster />
        
        <footer className="p-6 border-t border-slate-100 bg-white/40 flex items-center justify-between">
          <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <div className="flex items-center gap-1.5">
              <Activity className="h-3 w-3 text-accent" />
              Fleet: Online
            </div>
            <div className="flex items-center gap-1.5">
              <Terminal className="h-3 w-3 text-primary" />
              Console: Active
            </div>
            <div className="flex items-center gap-1.5 hidden lg:flex">
              <Wifi className="h-3 w-3 text-emerald-400" />
              Region: South Asia
            </div>
          </div>
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">© 2024 LogiFlow Tactical Systems • v9.2.4-BUILD</p>
        </footer>
      </main>
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
}