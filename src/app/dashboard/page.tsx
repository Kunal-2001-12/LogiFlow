"use client";

import { useEffect, useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Truck, 
  AlertTriangle, 
  TrendingUp, 
  Activity, 
  Fuel, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  Zap,
  ArrowUpRight
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from "recharts";
import { logiFlowApi } from "@/lib/logiflow-api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [trips, setTrips] = useState<any[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [tickets, setTickets] = useState<any[]>([]);

  useEffect(() => {
    logiFlowApi.ensureSeed();
    const load = () => {
      setTrips(logiFlowApi.getTrips());
      setVehicles(logiFlowApi.getVehicles());
      setTickets(logiFlowApi.getTickets());
    };
    load();
    const interval = setInterval(load, 5000);
    return () => clearInterval(interval);
  }, []);

  const stats = useMemo(() => [
    { title: "Live Dispatches", value: trips.filter(t => t.status === "InTransit").length, icon: Truck, color: "text-accent", bg: "bg-accent/10", trend: "+12%" },
    { title: "Asset Health", value: `${Math.round((vehicles.filter(v => v.status === 'Active').length / vehicles.length) * 100)}%`, icon: Zap, color: "text-amber-500", bg: "bg-amber-50", trend: "Optimal" },
    { title: "Active Tickets", value: tickets.filter(t => t.status !== "Resolved").length, icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-50", trend: "High Priority" },
    { title: "On-Time Index", value: "94.2%", icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-50", trend: "+2.1%" },
  ], [trips, vehicles, tickets]);

  const statusData = useMemo(() => [
    { name: "Transit", value: trips.filter(t => t.status === "InTransit").length },
    { name: "Delayed", value: trips.filter(t => t.status === "Delayed").length },
    { name: "Ready", value: trips.filter(t => t.status === "ReadyForPickup").length },
    { name: "Delivered", value: trips.filter(t => t.status === "Delivered").length },
  ], [trips]);

  const fuelAnomalies = useMemo(() => {
    return trips.filter(t => (t.actualFuelL - t.expectedFuelL) >= 15).slice(0, 4);
  }, [trips]);

  const COLORS = ['#1A535C', '#FF6B6B', '#4ECDC4', '#10B981'];

  return (
    <div className="space-y-8 animate-in fade-in duration-1000 command-center-grid p-1">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-2xl overflow-hidden glass-card hover:ring-2 hover:ring-accent/40 transition-all duration-500 group">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className={`p-4 rounded-[1.5rem] ${stat.bg} group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`h-7 w-7 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <Badge variant="secondary" className="bg-slate-100 text-slate-500 font-black text-[10px] uppercase tracking-widest px-3 py-1">LIVE</Badge>
                  <div className="text-[10px] font-black text-accent mt-1 flex items-center gap-1 justify-end">
                    <ArrowUpRight className="h-3 w-3" /> {stat.trend}
                  </div>
                </div>
              </div>
              <div className="text-5xl font-black text-primary tracking-tighter mb-2 text-glow">{stat.value}</div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-3xl glass-card rounded-[3rem] overflow-hidden relative group">
          <div className="scanline" />
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 p-10 pb-8">
            <CardTitle className="text-2xl font-black flex items-center gap-4 tracking-tighter">
              <div className="p-3 bg-accent rounded-2xl glow-accent">
                <Activity className="h-7 w-7 text-primary" />
              </div>
              Operational Flow Velocity
            </CardTitle>
            <Button variant="ghost" size="sm" className="font-black text-xs uppercase tracking-widest text-accent hover:bg-accent/10">Full Telemetry <ChevronRight className="ml-2 h-4 w-4" /></Button>
          </CardHeader>
          <CardContent className="h-[400px] p-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statusData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4ECDC4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#4ECDC4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '2rem', border: 'none', boxShadow: '0 32px 64px -12px rgba(0,0,0,0.12)', background: 'rgba(26, 83, 92, 0.95)', color: 'white' }}
                />
                <Area type="monotone" dataKey="value" stroke="#4ECDC4" strokeWidth={6} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3 border-none shadow-3xl glass-card rounded-[3rem] overflow-hidden">
          <CardHeader className="p-10 pb-6">
            <CardTitle className="text-2xl font-black flex items-center gap-4 tracking-tighter text-rose-600">
              <div className="p-3 bg-rose-50 rounded-2xl">
                <Fuel className="h-7 w-7" />
              </div>
              Critical Variances
            </CardTitle>
          </CardHeader>
          <CardContent className="p-10 pt-4">
            <div className="space-y-5">
              {fuelAnomalies.length === 0 ? (
                <div className="text-center py-24 text-muted-foreground italic text-sm font-bold uppercase tracking-widest opacity-40">No critical deviations detected.</div>
              ) : (
                fuelAnomalies.map((t) => (
                  <div key={t.id} className="group flex items-center gap-5 p-6 bg-slate-50 hover:bg-rose-50 rounded-[2rem] border border-slate-100 hover:border-rose-100 transition-all cursor-pointer shadow-sm hover:shadow-md">
                    <div className="h-14 w-14 rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:bg-rose-500 transition-colors">
                      <Fuel className="h-7 w-7 text-rose-500 group-hover:text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-black truncate text-primary uppercase tracking-tight">{t.vehicleReg}</p>
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{t.pickup} → {t.drop}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black text-rose-600">+{Math.round(t.actualFuelL - t.expectedFuelL)}L</div>
                      <div className="text-[9px] font-black text-rose-400 uppercase tracking-widest">Anomaly</div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <Button className="w-full mt-10 h-16 rounded-[1.5rem] bg-primary hover:bg-primary/90 font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/20">Access System Logs</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
