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
  ShieldCheck,
  Fuel,
  Warehouse,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { name: "Command Center", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Dispatch & Trips", icon: Package, href: "/orders" },
  { name: "Fleet Stream", icon: MapPin, href: "/fleet" },
  { name: "Inventory Ops", icon: Warehouse, href: "/inventory" },
  { name: "Fuel Intelligence", icon: Fuel, href: "/fuel" },
  { name: "Asset Health", icon: Wrench, href: "/maintenance" },
  { name: "Analytics Logs", icon: FileText, href: "/reports" },
  { name: "Audit Integrity", icon: History, href: "/audit" },
];

const portals = [
  { name: "Client Portal", icon: UserCircle, href: "/client" },
  { name: "Driver Console", icon: Truck, href: "/driver" },
];

export function LogiFlowSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-slate-900 text-white flex flex-col hidden md:flex min-h-screen border-r border-white/5 shadow-2xl z-50">
      <div className="p-8">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="h-10 w-10 bg-accent rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(78,205,196,0.3)] group-hover:rotate-12 transition-all">
            <ShieldCheck className="text-primary h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter text-white">LogiFlow</h1>
            <p className="text-[9px] text-accent uppercase font-black tracking-[0.2em]">Enterprise OS</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-8 overflow-y-auto custom-scrollbar">
        <div className="space-y-1">
          <p className="px-4 text-[9px] font-black uppercase tracking-[0.3em] text-white/30 mb-4">Operations</p>
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group",
                pathname === item.href 
                  ? "bg-accent text-primary font-black shadow-lg" 
                  : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn("w-4 h-4 transition-transform group-hover:scale-110", pathname === item.href ? "text-primary" : "text-accent")} />
                <span className="text-xs font-bold tracking-tight">{item.name}</span>
              </div>
              {pathname === item.href && <ChevronRight className="h-3 w-3" />}
            </Link>
          ))}
        </div>

        <div className="space-y-1">
          <p className="px-4 text-[9px] font-black uppercase tracking-[0.3em] text-white/30 mb-4">Portals</p>
          {portals.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group",
                pathname === item.href 
                  ? "bg-accent text-primary font-black shadow-lg" 
                  : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn("w-4 h-4 transition-transform group-hover:scale-110", pathname === item.href ? "text-primary" : "text-accent")} />
                <span className="text-xs font-bold tracking-tight">{item.name}</span>
              </div>
              {pathname === item.href && <ChevronRight className="h-3 w-3" />}
            </Link>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-white/5 bg-black/20">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-4 py-4 rounded-xl transition-all duration-300 group",
            pathname === "/settings" ? "bg-accent text-primary font-black" : "text-white/40 hover:text-white hover:bg-white/5"
          )}
        >
          <Settings className="w-4 h-4" />
          <span className="text-xs font-bold tracking-tight">System Config</span>
        </Link>
      </div>
    </aside>
  );
}