"use client";

import { useEffect, useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Truck, 
  AlertTriangle, 
  Activity, 
  Fuel, 
  ShieldCheck,
  Zap,
  ArrowUpRight,
  ChevronRight,
  TrendingUp,
  Box
} from "lucide-react";
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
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

  return (
    <div className="space-y-8 animate-in fade-in duration-1000">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-xl overflow-hidden glass-card group hover:-translate-y-1 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl ${stat.bg} group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest border-slate-200">Live Vector</Badge>
                  <div className="text-[10px] font-black text-accent mt-1 flex items-center gap-1 justify-end">
                    <ArrowUpRight className="h-3 w-3" /> {stat.trend}
                  </div>
                </div>
              </div>
              <div className="text-4xl font-black text-primary tracking-tighter mb-1 text-glow">{stat.value}</div>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-7">
        <Card className="lg:col-span-4 border-none shadow-2xl glass-card rounded-[2.5rem] overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between p-8 pb-4">
            <CardTitle className="text-xl font-black flex items-center gap-3 tracking-tighter">
              <div className="p-2 bg-primary rounded-xl">
                <Activity className="h-5 w-5 text-accent" />
              </div>
              Operational Flow Velocity
            </CardTitle>
            <Button variant="ghost" size="sm" className="font-black text-[10px] uppercase tracking-[0.2em] text-accent">Full Telemetry <ChevronRight className="ml-1 h-3 w-3" /></Button>
          </CardHeader>
          <CardContent className="h-[350px] p-8 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statusData}>
                <defs>
                  <linearGradient id="colorFlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4ECDC4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4ECDC4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, textTransform: 'uppercase' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', background: '#1A535C', color: 'white' }}
                />
                <Area type="monotone" dataKey="value" stroke="#4ECDC4" strokeWidth={4} fillOpacity={1} fill="url(#colorFlow)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="lg:col-span-3 space-y-8">
          <Card className="border-none shadow-2xl glass-card rounded-[2.5rem] overflow-hidden">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-xl font-black flex items-center gap-3 tracking-tighter text-rose-600">
                <div className="p-2 bg-rose-50 rounded-xl">
                  <Fuel className="h-5 w-5" />
                </div>
                Critical Variances
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-2">
              <div className="space-y-4">
                {fuelAnomalies.length === 0 ? (
                  <div className="text-center py-12 text-slate-300 font-bold uppercase tracking-widest text-[10px]">No anomalies detected.</div>
                ) : (
                  fuelAnomalies.map((t) => (
                    <div key={t.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-rose-100 transition-all group">
                      <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:bg-rose-500 transition-colors">
                        <Fuel className="h-5 w-5 text-rose-500 group-hover:text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-black truncate text-primary uppercase">{t.vehicleReg}</p>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{t.pickup} → {t.drop}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-black text-rose-600">+{Math.round(t.actualFuelL - t.expectedFuelL)}L</div>
                        <div className="text-[8px] font-black text-rose-400 uppercase">Alert</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl bg-primary text-white rounded-[2.5rem] overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <TrendingUp className="h-24 w-24" />
            </div>
            <CardContent className="p-8 space-y-4">
              <div className="flex items-center gap-3">
                <Box className="h-5 w-5 text-accent" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">System Insight</span>
              </div>
              <p className="text-lg font-bold leading-tight tracking-tight">Fleet utilization is at <span className="text-accent underline">88%</span> this week. Recommend re-routing 4 units for Nagpur optimization.</p>
              <Button className="w-full bg-accent hover:bg-accent/90 text-primary font-black rounded-xl h-12 uppercase tracking-widest text-[10px]">Deploy Strategy</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}