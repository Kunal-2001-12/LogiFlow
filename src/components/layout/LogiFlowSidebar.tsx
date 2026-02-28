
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
  Activity,
  History,
  ShieldCheck,
  Fuel,
  Warehouse
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Trips & Orders", icon: Package, href: "/orders" },
  { name: "Fleet Live", icon: MapPin, href: "/fleet" },
  { name: "Inventory", icon: Warehouse, href: "/inventory" },
  { name: "Fuel Analytics", icon: Fuel, href: "/fuel" },
  { name: "Maintenance", icon: Wrench, href: "/maintenance" },
  { name: "Reports", icon: FileText, href: "/reports" },
  { name: "Audit Trail", icon: History, href: "/audit" },
  { name: "Client Portal", icon: UserCircle, href: "/client" },
  { name: "Driver Console", icon: Truck, href: "/driver" },
];

export function LogiFlowSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-primary text-primary-foreground flex-col hidden md:flex min-h-screen">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-accent rounded flex items-center justify-center">
            <ShieldCheck className="text-primary h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-accent leading-none">LogiFlow</h1>
            <p className="text-[10px] text-white/60 mt-1 uppercase tracking-widest">Fleet Intelligence</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-white/10",
              pathname === item.href 
                ? "bg-accent text-primary font-bold shadow-lg" 
                : "text-white/70 hover:text-white"
            )}
          >
            <item.icon className={cn("w-5 h-5", pathname === item.href ? "text-primary" : "text-accent")} />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-white/10",
            pathname === "/settings" ? "bg-accent text-primary font-bold" : "text-white/60 hover:text-white"
          )}
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
