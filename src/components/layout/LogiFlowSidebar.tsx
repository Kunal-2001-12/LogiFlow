"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  Truck, 
  Settings, 
  UserCircle, 
  Wrench, 
  MapPin, 
  FileText,
  History,
  Fuel,
  Warehouse,
  ChevronRight,
  Boxes,
  Activity,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { name: "Command Center", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Operations", icon: Package, href: "/orders" },
  { name: "Live Fleet", icon: Truck, href: "/fleet" },
  { name: "Inventory Hub", icon: Warehouse, href: "/inventory" },
  { name: "Fuel & Delta", icon: Fuel, href: "/fuel" },
  { name: "Asset Health", icon: Wrench, href: "/maintenance" },
];

const analyticItems = [
  { name: "Intelligence", icon: FileText, href: "/reports" },
  { name: "Security Audit", icon: History, href: "/audit" },
];

const portalItems = [
  { name: "Client Portal", icon: UserCircle, href: "/client" },
  { name: "Driver Console", icon: Truck, href: "/driver" },
];

export function LogiFlowSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 sidebar-gradient text-slate-400 flex flex-col hidden lg:flex h-full z-50 relative overflow-hidden">
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="p-8 h-24 flex items-center relative z-10">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 ring-4 ring-primary/20">
            <Boxes className="text-white h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-white leading-none">LogiFlow</h1>
            <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mt-1.5">Enterprise OS</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-10 overflow-y-auto custom-scrollbar relative z-10">
        <div>
          <p className="px-6 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6">Management</p>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center justify-between px-6 py-3.5 rounded-2xl transition-all duration-300 group relative",
                  pathname === item.href 
                    ? "bg-white/10 text-white font-bold" 
                    : "hover:text-white hover:bg-white/5"
                )}
              >
                <div className="flex items-center gap-4">
                  <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", pathname === item.href ? "text-primary" : "text-slate-500 group-hover:text-white")} />
                  <span className="text-sm tracking-tight">{item.name}</span>
                </div>
                {pathname === item.href && (
                  <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
                )}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="px-6 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6">Analytics & Security</p>
          <div className="space-y-1">
            {analyticItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 px-6 py-3.5 rounded-2xl transition-all duration-300 group",
                  pathname === item.href ? "bg-white/10 text-white font-bold" : "hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon className={cn("w-5 h-5", pathname === item.href ? "text-primary" : "text-slate-500 group-hover:text-white")} />
                <span className="text-sm tracking-tight">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="px-6 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6">Access Points</p>
          <div className="space-y-1">
            {portalItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 px-6 py-3.5 rounded-2xl transition-all duration-300 group",
                  pathname === item.href ? "bg-white/10 text-white font-bold" : "hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon className={cn("w-5 h-5", pathname === item.href ? "text-primary" : "text-slate-500 group-hover:text-white")} />
                <span className="text-sm tracking-tight">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div className="p-6 relative z-10 border-t border-white/5">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-4 px-6 py-4 rounded-[1.25rem] transition-all duration-300 group",
            pathname === "/settings" ? "bg-primary text-white shadow-xl shadow-primary/20" : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10"
          )}
        >
          <Settings className="w-5 h-5 transition-transform group-hover:rotate-45" />
          <span className="text-sm font-bold">System Preferences</span>
        </Link>
      </div>
    </aside>
  );
}
