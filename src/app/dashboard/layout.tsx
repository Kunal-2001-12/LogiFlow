'use client';

import { LogiFlowSidebar } from "@/components/layout/LogiFlowSidebar";
import { Toaster } from "@/components/ui/toaster";
import { Bell, Search, User, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-slate-50 font-body">
      <LogiFlowSidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Formal Top Navigation */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-30">
          <div className="flex items-center flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input 
                className="pl-10 h-10 w-full bg-slate-50 border-none shadow-none focus:ring-1 focus:ring-primary/20" 
                placeholder="Search resources, trips, or assets..." 
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-slate-500 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-rose-500 rounded-full border-2 border-white" />
            </Button>
            
            <div className="h-8 w-px bg-slate-200 mx-2" />
            
            <button className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full hover:bg-slate-50 transition-colors group">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-semibold text-slate-900 leading-none">John Doe</p>
                <p className="text-[10px] text-slate-500 font-medium mt-1">Operations Manager</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                JD
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto custom-scrollbar p-8">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </main>
        
        <Toaster />
      </div>
    </div>
  );
}
