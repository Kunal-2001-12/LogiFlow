'use client';

import { LogiFlowSidebar } from "@/components/layout/LogiFlowSidebar";
import { Toaster } from "@/components/ui/toaster";
import { ShieldCheck, Wifi, Activity, Terminal, Zap, Radio, Cpu, Network } from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [systemTime, setSystemTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setSystemTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-100 command-center-grid relative">
      <LogiFlowSidebar />
      <main className="flex-1 overflow-y-auto custom-scrollbar relative flex flex-col">
        <div className="scanline" />
        
        {/* HUD Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent z-50" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-white/5 z-50" />

        <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_#4ECDC4]" />
              <h2 className="text-[10px] font-black text-accent uppercase tracking-[0.4em] flex items-center gap-2">
                <Cpu className="h-3 w-3" /> 
                LogiFlow Tactical OS v10.4 // NODE_ALPHA_01
              </h2>
            </div>
            <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic flex items-baseline gap-2">
              Command <span className="text-accent text-glow">Hub</span>
              <span className="text-[10px] font-mono text-slate-500 font-normal normal-case tracking-normal">[{systemTime}]</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-8 px-8 py-3 bg-white/5 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3 border-r border-white/10 pr-8">
                <div className="text-right">
                  <p className="text-[8px] font-black text-accent uppercase tracking-widest">Grid Sync</p>
                  <p className="text-sm font-black font-mono">99.98%</p>
                </div>
                <Network className="h-5 w-5 text-accent animate-pulse" />
              </div>
              <div className="flex items-center gap-3 border-r border-white/10 pr-8">
                <div className="text-right">
                  <p className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Neural Load</p>
                  <p className="text-sm font-black font-mono">0.02ms</p>
                </div>
                <Wifi className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-[8px] font-black text-amber-400 uppercase tracking-widest">Power Core</p>
                  <p className="text-sm font-black font-mono">OPTIMAL</p>
                </div>
                <Zap className="h-5 w-5 text-amber-400 fill-amber-400/20" />
              </div>
            </div>
            
            <div className="h-14 w-14 rounded-2xl bg-slate-900 border border-white/10 shadow-xl flex items-center justify-center text-accent font-black text-xs ring-1 ring-white/5 cursor-pointer hover:scale-105 transition-all group relative">
              JD
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-emerald-500 rounded-full border-2 border-slate-950" />
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
            </div>
          </div>
        </header>

        {/* Tactical Feed Banner */}
        <div className="bg-primary/20 text-accent border-b border-accent/20 overflow-hidden py-1.5 px-4 flex items-center gap-8 whitespace-nowrap backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Radio className="h-3 w-3 text-accent animate-pulse" />
            <span className="text-[9px] font-black uppercase tracking-widest">Live Strategic Feed:</span>
          </div>
          <div className="flex-1 overflow-hidden font-mono">
            <div className="inline-block animate-[marquee_45s_linear_infinite] text-[10px] font-bold tracking-tight">
              <span className="text-emerald-400">[SYSTEM_OK]</span> NAGPUR HUB REPORTING NOMINAL VOLUME // 
              <span className="text-rose-500">[ALERT]</span> VEH-124 DEVIATION DETECTED ON MUMBAI-PUNE VECTOR // 
              <span className="text-amber-400">[NOTICE]</span> WEATHER PATTERN SHIFT: RAIN IN NASHIK REGION - AUTO-OPTIMIZING ETAs // 
              <span className="text-accent">[FUEL]</span> SYSTEM VARIANCE REDUCED BY 6.8% // 
              <span className="text-emerald-400">[MAINT]</span> NEURAL PREDICTIONS ACCURATE FOR FREIGHTLINER FLEET // 
              <span className="text-white">[SEC]</span> IMMUTABLE LEDGER VERIFIED //
            </div>
          </div>
        </div>

        <div className="p-6 md:p-10 space-y-10 flex-1 relative z-10">
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] bg-[radial-gradient(circle_at_50%_50%,#4ECDC4_0%,transparent_100%)]" />
          {children}
        </div>
        
        <Toaster />
        
        <footer className="p-6 border-t border-white/5 bg-slate-950 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-8 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2 group cursor-pointer hover:text-accent transition-colors">
              <Activity className="h-3.5 w-3.5 text-accent animate-pulse" />
              Global Fleet: <span className="text-emerald-500">SYNCHRONIZED</span>
            </div>
            <div className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors">
              <Terminal className="h-3.5 w-3.5 text-white/50" />
              Mainframe: <span className="text-white">ENCRYPTED</span>
            </div>
            <div className="flex items-center gap-2 hidden lg:flex group cursor-pointer hover:text-emerald-400 transition-colors">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Node: IND_SOUTH_WEST_V4
            </div>
          </div>
          <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">
            LOGIFLOW STRATEGIC OS // <span className="text-accent">© 2024</span> // BUILT_FOR_PRECISION
          </p>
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
