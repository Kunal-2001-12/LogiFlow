'use client';

import { LogiFlowSidebar } from "@/components/layout/LogiFlowSidebar";
import { Toaster } from "@/components/ui/toaster";
import { Bell, Search, User, ChevronDown, Command, Activity } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-slate-50/50 font-body">
      <LogiFlowSidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Premium Top Navigation */}
        <header className="h-16 bg-white/70 backdrop-blur-xl border-b border-slate-200 flex items-center justify-between px-8 z-30 sticky top-0">
          <div className="flex items-center flex-1 max-w-xl">
            <div className="relative w-full group">
              <div className="absolute inset-0 bg-primary/5 rounded-xl blur-lg group-focus-within:bg-primary/10 transition-all opacity-0 group-focus-within:opacity-100" />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
              <Input 
                className="pl-10 h-10 w-full bg-slate-100/50 border-none shadow-none focus-visible:ring-1 focus-visible:ring-primary/20 rounded-xl transition-all" 
                placeholder="Search command hub..." 
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[10px] font-medium text-slate-400">
                <Command className="h-2.5 w-2.5" />
                <span>K</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100">
              <Activity className="h-3 w-3 text-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">System Live</span>
            </div>

            <Button variant="ghost" size="icon" className="text-slate-500 relative hover:bg-slate-100 rounded-full">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-rose-500 rounded-full border-2 border-white ring-2 ring-rose-500/20" />
            </Button>
            
            <div className="h-8 w-px bg-slate-200 mx-1" />
            
            <button className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full hover:bg-slate-100 transition-all group">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-900 leading-none">John Doe</p>
                <p className="text-[10px] text-slate-500 font-medium mt-1">Fleet Administrator</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-primary/80 border-2 border-white shadow-md flex items-center justify-center text-white font-bold text-xs">
                JD
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto custom-scrollbar p-8">
          <div className="max-w-[1600px] mx-auto space-y-8">
            {children}
          </div>
        </main>
        
        <Toaster />
      </div>
    </div>
  );
}
