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
  Boxes
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Trips & Dispatch", icon: Package, href: "/orders" },
  { name: "Fleet Management", icon: Truck, href: "/fleet" },
  { name: "Inventory", icon: Warehouse, href: "/inventory" },
  { name: "Fuel Analytics", icon: Fuel, href: "/fuel" },
  { name: "Maintenance", icon: Wrench, href: "/maintenance" },
  { name: "Reports", icon: FileText, href: "/reports" },
  { name: "Audit Trail", icon: History, href: "/audit" },
];

const portals = [
  { name: "Client Portal", icon: UserCircle, href: "/client" },
  { name: "Driver Console", icon: Truck, href: "/driver" },
];

export function LogiFlowSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-[#1E293B] text-slate-300 flex flex-col hidden md:flex h-full z-50">
      <div className="p-6 h-16 flex items-center border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <Boxes className="text-white h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white leading-none">LogiFlow</h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-1">Enterprise Solution</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-8 overflow-y-auto custom-scrollbar">
        <div>
          <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Core Platform</p>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center justify-between px-4 py-2.5 rounded-lg transition-all duration-200 group",
                  pathname === item.href 
                    ? "bg-primary text-white font-medium shadow-md shadow-primary/10" 
                    : "hover:text-white hover:bg-slate-800"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn("w-4 h-4", pathname === item.href ? "text-white" : "text-slate-400 group-hover:text-white")} />
                  <span className="text-sm">{item.name}</span>
                </div>
                {pathname === item.href && <ChevronRight className="h-3 w-3" />}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Portals</p>
          <div className="space-y-1">
            {portals.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center justify-between px-4 py-2.5 rounded-lg transition-all duration-200 group",
                  pathname === item.href 
                    ? "bg-primary text-white font-medium shadow-md" 
                    : "hover:text-white hover:bg-slate-800"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn("w-4 h-4", pathname === item.href ? "text-white" : "text-slate-400 group-hover:text-white")} />
                  <span className="text-sm">{item.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
            pathname === "/settings" ? "bg-primary text-white" : "hover:text-white hover:bg-slate-800"
          )}
        >
          <Settings className="w-4 h-4 text-slate-400 group-hover:text-white" />
          <span className="text-sm font-medium">System Settings</span>
        </Link>
      </div>
    </aside>
  );
}
