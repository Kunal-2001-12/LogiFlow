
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
  FileText 
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Orders", icon: Package, href: "/orders" },
  { name: "Fleet Tracking", icon: MapPin, href: "/fleet" },
  { name: "Maintenance", icon: Wrench, href: "/maintenance" },
  { name: "Client Portal", icon: UserCircle, href: "/client" },
  { name: "Driver App", icon: Truck, href: "/driver" },
];

export function LogiFlowSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-primary text-primary-foreground flex-col hidden md:flex min-h-screen">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-tight text-accent">LogiFlow</h1>
        <p className="text-xs text-white/60">Fleet Intelligence</p>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors hover:bg-white/10",
              pathname === item.href ? "bg-accent text-accent-foreground font-semibold" : "text-white/80"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-4 py-3 text-white/60">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </div>
      </div>
    </aside>
  );
}
