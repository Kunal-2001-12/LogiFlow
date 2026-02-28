"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Truck, ArrowRight, ShieldCheck, Zap, Globe, Navigation, Target, Activity } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white relative overflow-hidden command-center-grid">
      <div className="scanline" />
      
      {/* Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] h-[80%] w-[80%] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] h-[80%] w-[80%] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

      <nav className="p-8 flex justify-between items-center relative z-20 max-w-[1400px] mx-auto w-full">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="h-12 w-12 bg-accent rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(78,205,196,0.4)] group-hover:rotate-12 transition-all">
            <Truck className="text-primary h-7 w-7" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-black text-white tracking-tighter uppercase">LogiFlow</h1>
            <span className="text-[9px] font-black text-accent uppercase tracking-[0.4em]">Tactical OS v9.2</span>
          </div>
        </div>
        <div className="flex gap-6 items-center">
          <Link href="/dashboard" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
            Access Terminal
          </Link>
          <Link href="/dashboard">
            <Button className="bg-white hover:bg-slate-100 text-primary font-black rounded-2xl px-10 h-14 shadow-2xl text-[10px] uppercase tracking-widest">
              Deploy Now
            </Button>
          </Link>
        </div>
      </nav>

      <main className="flex-1 relative z-10 flex flex-col">
        <section className="py-24 px-8 max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-accent">Strategic Logistics Intelligence</span>
            </div>
            <h2 className="text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase">
              Control the <span className="text-accent text-glow">Vector</span> of your Fleet
            </h2>
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed font-medium">
              Enterprise-grade tactical OS for intelligent supply chain management. Real-time telemetry, predictive diagnostics, and AI-driven dispatch synchronization.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/dashboard">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary h-20 px-12 text-xs font-black uppercase tracking-[0.3em] rounded-[2rem] shadow-[0_0_40px_-10px_rgba(78,205,196,0.6)]">
                  Enter Command Center <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
              <div className="flex items-center gap-6 px-10">
                 <div className="flex flex-col">
                   <span className="text-2xl font-black text-white tracking-tighter">500+</span>
                   <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Fleets Synced</span>
                 </div>
                 <div className="h-10 w-px bg-white/10" />
                 <div className="flex flex-col">
                   <span className="text-2xl font-black text-white tracking-tighter">99.9%</span>
                   <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Grid Uptime</span>
                 </div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-10 bg-accent/20 rounded-[4rem] blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="relative rounded-[3.5rem] border-[12px] border-white/5 overflow-hidden shadow-3xl bg-slate-900 aspect-[4/3]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-transparent z-10" />
              <img 
                src="https://picsum.photos/seed/logiflow_terminal/1200/900" 
                alt="Logistics Tactical Display" 
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                data-ai-hint="tactical interface"
              />
              {/* HUD Overlays */}
              <div className="absolute top-12 left-12 z-20 flex flex-col gap-4">
                 <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center gap-4">
                    <Target className="h-5 w-5 text-accent animate-pulse" />
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Targeting</span>
                      <span className="text-xs font-black uppercase">Fleet Alpha-1</span>
                    </div>
                 </div>
              </div>
              <div className="absolute bottom-12 right-12 z-20 bg-slate-900/80 backdrop-blur-md p-6 rounded-3xl border border-white/10 w-64">
                 <div className="flex justify-between items-center mb-4">
                    <Activity className="h-4 w-4 text-emerald-400" />
                    <span className="text-[10px] font-black uppercase text-emerald-400">Telemetry OK</span>
                 </div>
                 <div className="space-y-3">
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-accent w-[75%] animate-pulse" />
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-accent w-[42%] animate-pulse" />
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white/5 border-y border-white/10 py-24 relative z-10 px-8">
          <div className="max-w-[1400px] mx-auto grid md:grid-cols-4 gap-12">
            {[
              { icon: Zap, title: "Neural Logic", desc: "AI-driven route vectors using real-time atmospheric and traffic data." },
              { icon: ShieldCheck, title: "Asset Integrity", desc: "Predictive maintenance algorithms for zero-downtime fleet health." },
              { icon: Globe, title: "Global Mesh", desc: "Decentralized tracking grid with hyper-local geo-fencing capabilities." },
              { icon: Navigation, title: "Tactical Ops", desc: "End-to-end command and control for complex multi-modal dispatches." }
            ].map((feature, i) => (
              <div key={i} className="space-y-6 group">
                <div className="h-16 w-16 bg-white/5 rounded-[1.5rem] flex items-center justify-center border border-white/10 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                  <feature.icon className="h-8 w-8 text-accent group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="p-12 border-t border-white/5 text-center relative z-20">
        <div className="flex items-center justify-center gap-4 mb-8">
           <Truck className="h-5 w-5 text-accent" />
           <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500">LogiFlow Strategic Systems India</span>
        </div>
        <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">© 2024 LogiFlow Fleet Systems • IMMUTABLE LEDGER VERIFIED</p>
      </footer>
    </div>
  );
}