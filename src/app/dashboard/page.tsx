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
  Box,
  BarChart3,
  Clock,
  Layers
} from "lucide-react";
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell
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
    <div className="space-y-10 animate-in fade-in duration-1000">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-xl overflow-hidden glass-card group hover:-translate-y-1 transition-all duration-300 tactical-border">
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

      <div className="grid gap-8 lg:grid-cols-12">
        <Card className="lg:col-span-8 border-none shadow-2xl glass-card rounded-[2.5rem] overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="text-[8px] font-black uppercase text-accent tracking-widest">Real-time Telemetry</span>
            </div>
          </div>
          <CardHeader className="flex flex-row items-center justify-between p-10 pb-4">
            <CardTitle className="text-2xl font-black flex items-center gap-4 tracking-tighter uppercase">
              <div className="p-3 bg-primary rounded-2xl">
                <Activity className="h-6 w-6 text-accent" />
              </div>
              Fleet Throughput Analysis
            </CardTitle>
            <Button variant="ghost" size="sm" className="font-black text-[10px] uppercase tracking-[0.3em] text-accent hover:bg-accent/10">Full Diagnostic <ChevronRight className="ml-1 h-3 w-3" /></Button>
          </CardHeader>
          <CardContent className="h-[400px] p-10 pt-2">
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
                  contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', background: '#1A535C', color: 'white' }}
                />
                <Area type="monotone" dataKey="value" stroke="#4ECDC4" strokeWidth={5} fillOpacity={1} fill="url(#colorFlow)" dot={{ r: 6, fill: '#4ECDC4', strokeWidth: 3, stroke: '#fff' }} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="lg:col-span-4 space-y-8">
          <Card className="border-none shadow-2xl glass-card rounded-[2.5rem] overflow-hidden tactical-border">
            <CardHeader className="p-10 pb-4">
              <CardTitle className="text-xl font-black flex items-center gap-4 tracking-tighter text-rose-600 uppercase">
                <div className="p-2 bg-rose-50 rounded-2xl">
                  <Fuel className="h-5 w-5" />
                </div>
                Fuel Variance Log
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 pt-2">
              <div className="space-y-6">
                {fuelAnomalies.length === 0 ? (
                  <div className="text-center py-16 text-slate-300 font-black uppercase tracking-widest text-[10px]">No anomalies detected.</div>
                ) : (
                  fuelAnomalies.map((t) => (
                    <div key={t.id} className="flex items-center gap-5 p-5 bg-slate-50/50 rounded-3xl border border-slate-100 hover:border-rose-200 transition-all group cursor-pointer">
                      <div className="h-12 w-12 rounded-2xl bg-white flex items-center justify-center shadow-md group-hover:bg-rose-500 transition-colors">
                        <Fuel className="h-6 w-6 text-rose-500 group-hover:text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-black truncate text-primary uppercase tracking-tight">{t.vehicleReg}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{t.pickup} → {t.drop}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-black text-rose-600">+{Math.round(t.actualFuelL - t.expectedFuelL)}L</div>
                        <div className="text-[8px] font-black text-rose-400 uppercase tracking-widest">Delta Error</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl bg-primary text-white rounded-[2.5rem] overflow-hidden relative p-1">
            <div className="absolute top-0 right-0 p-10 opacity-10">
              <TrendingUp className="h-32 w-32" />
            </div>
            <CardContent className="p-10 space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent rounded-xl">
                  <Box className="h-5 w-5 text-primary" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Strategic Directive</span>
              </div>
              <p className="text-2xl font-black leading-tight tracking-tighter">Asset utilization is currently at <span className="text-accent underline decoration-4 underline-offset-8">88.4%</span>.</p>
              <p className="text-xs font-medium text-slate-300 leading-relaxed">Recommend shifting 4 idle units from Wardha Hub to high-priority Mumbai vector for peak efficiency.</p>
              <Button className="w-full bg-accent hover:bg-accent/90 text-primary font-black rounded-2xl h-14 uppercase tracking-[0.2em] text-[10px] shadow-2xl shadow-accent/20">Execute Strategy</Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="border-none shadow-2xl glass-card rounded-[2.5rem] overflow-hidden">
          <CardHeader className="p-8">
            <CardTitle className="text-sm font-black uppercase tracking-[0.3em] flex items-center gap-3 text-primary">
              <Layers className="h-5 w-5 text-accent" />
              Operational Stack
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-0 space-y-8">
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">System Load</span>
                <span className="text-lg font-black">42%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[42%]" />
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Network Health</span>
                <span className="text-lg font-black text-emerald-500">EXCELLENT</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[98%]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-2xl glass-card rounded-[2.5rem] overflow-hidden lg:col-span-2">
           <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100">
             {[
               { label: "Transit Time", val: "14.2h", icon: Clock },
               { label: "Safety Index", val: "9.8", icon: ShieldCheck },
               { label: "Volume", val: "4.2k MT", icon: BarChart3 },
               { label: "Assets", val: "54 Units", icon: Truck }
             ].map((item, i) => (
               <div key={i} className="p-10 flex flex-col items-center text-center space-y-4 hover:bg-slate-50 transition-colors">
                 <item.icon className="h-6 w-6 text-accent" />
                 <div>
                   <div className="text-2xl font-black text-primary tracking-tighter">{item.val}</div>
                   <div className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">{item.label}</div>
                 </div>
               </div>
             ))}
           </div>
        </Card>
      </div>
    </div>
  );
}