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
  Warehouse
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
    <aside className="w-72 bg-primary text-primary-foreground flex flex-col hidden md:flex min-h-screen border-r border-white/5 shadow-2xl z-50">
      <div className="p-8">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="h-12 w-12 bg-accent rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(78,205,196,0.4)] transition-transform group-hover:scale-110">
            <ShieldCheck className="text-primary h-7 w-7" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter text-white leading-none">LogiFlow</h1>
            <p className="text-[10px] text-accent mt-1 uppercase font-black tracking-[0.2em]">Enterprise OS</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-6 space-y-8">
        <div className="space-y-1">
          <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-4">Operations</p>
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-5 py-4 rounded-[1.25rem] transition-all duration-300 group",
                pathname === item.href 
                  ? "bg-accent text-primary font-black shadow-[0_10px_15px_-3px_rgba(78,205,196,0.3)]" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", pathname === item.href ? "text-primary" : "text-accent")} />
              <span className="text-sm font-bold tracking-tight">{item.name}</span>
            </Link>
          ))}
        </div>

        <div className="space-y-1">
          <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-4">Portals</p>
          {portals.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-5 py-4 rounded-[1.25rem] transition-all duration-300 group",
                pathname === item.href 
                  ? "bg-accent text-primary font-black shadow-[0_10px_15px_-3px_rgba(78,205,196,0.3)]" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", pathname === item.href ? "text-primary" : "text-accent")} />
              <span className="text-sm font-bold tracking-tight">{item.name}</span>
            </Link>
          ))}
        </div>
      </nav>

      <div className="p-6 border-t border-white/5 bg-white/5">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-4 px-5 py-4 rounded-[1.25rem] transition-all duration-300",
            pathname === "/settings" ? "bg-accent text-primary font-black" : "text-white/40 hover:text-white hover:bg-white/5"
          )}
        >
          <Settings className="w-5 h-5" />
          <span className="text-sm font-bold tracking-tight">System Config</span>
        </Link>
      </div>
    </aside>
  );
}