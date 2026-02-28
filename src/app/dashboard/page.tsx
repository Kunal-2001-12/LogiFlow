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
  Layers,
  Target,
  Cpu,
  ZapOff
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
    { title: "Active Vectors", value: trips.filter(t => t.status === "InTransit").length, icon: Target, color: "text-accent", bg: "bg-accent/10", trend: "+12%" },
    { title: "Neural Integrity", value: `${Math.round((vehicles.filter(v => v.status === 'Active').length / vehicles.length) * 100)}%`, icon: Cpu, color: "text-amber-500", bg: "bg-amber-500/10", trend: "NOMINAL" },
    { title: "Risk Events", value: tickets.filter(t => t.status !== "Resolved").length, icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-500/10", trend: "LEVEL 3" },
    { title: "Sync Efficiency", value: "96.8%", icon: Zap, color: "text-emerald-500", bg: "bg-emerald-500/10", trend: "+4.1%" },
  ], [trips, vehicles, tickets]);

  const statusData = useMemo(() => [
    { name: "Transit", value: trips.filter(t => t.status === "InTransit").length },
    { name: "Delayed", value: trips.filter(t => t.status === "Delayed").length },
    { name: "Ready", value: trips.filter(t => t.status === "ReadyForPickup").length },
    { name: "Delivered", value: trips.filter(t => t.status === "Delivered").length },
  ], [trips]);

  const fuelAnomalies = useMemo(() => {
    return trips.filter(t => (t.actualFuelL - t.expectedFuelL) >= 15).slice(0, 5);
  }, [trips]);

  return (
    <div className="space-y-10 animate-in fade-in zoom-in duration-1000">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-2xl bg-white/5 border border-white/10 overflow-hidden relative group hover:bg-white/10 transition-all duration-500 backdrop-blur-md tactical-border">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <stat.icon className="h-16 w-16" />
            </div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className={`p-3 rounded-2xl ${stat.bg} ring-1 ring-white/10 group-hover:scale-110 transition-transform duration-500`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-[8px] font-black uppercase tracking-[0.2em] border-white/20 text-white/60">Live Node</Badge>
                  <div className={`text-[9px] font-black mt-1 flex items-center gap-1 justify-end ${stat.color}`}>
                    <Activity className="h-3 w-3" /> {stat.trend}
                  </div>
                </div>
              </div>
              <div className="text-4xl font-black text-white tracking-tighter mb-1 text-glow font-mono italic">{stat.value}</div>
              <p className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-400">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <Card className="lg:col-span-8 border-none shadow-2xl bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden relative backdrop-blur-xl">
          <div className="absolute top-0 right-0 p-10 flex gap-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
              <span className="text-[8px] font-black uppercase text-emerald-400 tracking-widest">Telemetry Stream</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_#4ECDC4]" />
              <span className="text-[8px] font-black uppercase text-accent tracking-widest">Grid Vector</span>
            </div>
          </div>
          <CardHeader className="p-10 pb-0">
            <CardTitle className="text-2xl font-black flex items-center gap-6 tracking-tighter uppercase italic text-white">
              <div className="p-4 bg-accent/20 border border-accent/20 rounded-3xl glow-accent">
                <Activity className="h-8 w-8 text-accent" />
              </div>
              Fleet Throughput Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[450px] p-10 pt-8">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statusData}>
                <defs>
                  <linearGradient id="colorFlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4ECDC4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#4ECDC4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff0a" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 900, textTransform: 'uppercase', fill: '#94a3b8' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '1.5rem', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', 
                    background: '#020617', 
                    color: 'white',
                    fontSize: '10px',
                    fontFamily: 'monospace'
                  }}
                  itemStyle={{ color: '#4ECDC4', fontWeight: 900 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#4ECDC4" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorFlow)" 
                  dot={{ r: 5, fill: '#4ECDC4', strokeWidth: 2, stroke: '#fff' }} 
                  activeDot={{ r: 8, strokeWidth: 0, fill: '#fff', shadow: '0 0 15px #fff' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="lg:col-span-4 space-y-8">
          <Card className="border-none shadow-2xl bg-slate-900/50 border border-white/5 rounded-[3rem] overflow-hidden tactical-border">
            <CardHeader className="p-10 pb-6 border-b border-white/5 bg-slate-950/30">
              <CardTitle className="text-xl font-black flex items-center gap-4 tracking-tighter text-rose-500 uppercase italic">
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-2xl">
                  <Fuel className="h-6 w-6" />
                </div>
                Fuel Variance Log
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-4">
              {fuelAnomalies.length === 0 ? (
                <div className="text-center py-20 text-slate-500 font-black uppercase tracking-[0.4em] text-[10px] italic">No delta violations detected</div>
              ) : (
                fuelAnomalies.map((t) => (
                  <div key={t.id} className="flex items-center gap-5 p-5 bg-white/5 rounded-[2rem] border border-white/5 hover:border-rose-500/50 hover:bg-white/10 transition-all group cursor-pointer">
                    <div className="h-12 w-12 rounded-2xl bg-slate-950 flex items-center justify-center shadow-lg group-hover:bg-rose-600 transition-colors duration-500">
                      <Fuel className="h-6 w-6 text-rose-500 group-hover:text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-black truncate text-white uppercase tracking-tight font-mono">{t.vehicleReg}</p>
                      <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">{t.pickup} → {t.drop}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-rose-500 font-mono italic">+{Math.round(t.actualFuelL - t.expectedFuelL)}L</div>
                      <div className="text-[8px] font-black text-rose-400/60 uppercase tracking-widest">ERROR_DELTA</div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl bg-accent border border-accent/20 text-slate-950 rounded-[3rem] overflow-hidden relative p-1 group">
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform duration-1000">
              <TrendingUp className="h-40 w-40" />
            </div>
            <CardContent className="p-10 space-y-8 relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-950 rounded-xl">
                  <Box className="h-5 w-5 text-accent" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-950/60">Strategic Node Recommendation</span>
              </div>
              <p className="text-3xl font-black leading-tight tracking-tighter italic uppercase">
                Asset utilization at <span className="underline decoration-4 underline-offset-8">88.4%</span>
              </p>
              <p className="text-xs font-bold leading-relaxed text-slate-950/80">
                RECOMMENDATION: REDEPLOY 4 IDLE UNITS FROM WARDHA HUB TO HIGH-PRIORITY MUMBAI VECTOR TO MAXIMIZE REGIONAL THROUGHPUT.
              </p>
              <Button className="w-full bg-slate-950 hover:bg-slate-900 text-accent font-black rounded-2xl h-16 uppercase tracking-[0.3em] text-[11px] shadow-2xl border border-white/10 group-hover:translate-y-[-2px] transition-all">
                Execute Protocol
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="border-none shadow-2xl bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-md">
          <CardHeader className="p-8 border-b border-white/5">
            <CardTitle className="text-sm font-black uppercase tracking-[0.4em] flex items-center gap-3 text-white">
              <Layers className="h-5 w-5 text-accent" />
              Operational Stack Health
            </CardTitle>
          </CardHeader>
          <CardContent className="p-10 space-y-10">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-[9px] font-black uppercase text-slate-500 tracking-[0.2em]">Core Processing Load</span>
                <span className="text-xl font-black font-mono text-accent">42%</span>
              </div>
              <div className="h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                <div className="h-full bg-accent rounded-full w-[42%] shadow-[0_0_15px_#4ECDC4]" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-[9px] font-black uppercase text-slate-500 tracking-[0.2em]">Network Grid Integrity</span>
                <span className="text-xl font-black font-mono text-emerald-500">NOMINAL</span>
              </div>
              <div className="h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                <div className="h-full bg-emerald-500 rounded-full w-[98%] shadow-[0_0_15px_#10b981]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-2xl bg-slate-900/40 border border-white/5 rounded-[3rem] overflow-hidden lg:col-span-2">
           <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5 h-full">
             {[
               { label: "Transit Velocity", val: "14.2h", icon: Clock },
               { label: "Vector Integrity", val: "9.8", icon: ShieldCheck },
               { label: "Total Mass Flow", val: "4.2k MT", icon: BarChart3 },
               { label: "Live Nodes", val: "54 Units", icon: Truck }
             ].map((item, i) => (
               <div key={i} className="p-10 flex flex-col items-center justify-center text-center space-y-6 hover:bg-white/5 transition-all duration-500 group">
                 <div className="p-4 bg-white/5 rounded-3xl border border-white/5 group-hover:bg-accent/10 group-hover:border-accent/20 transition-all duration-500">
                    <item.icon className="h-8 w-8 text-accent group-hover:scale-110 transition-transform" />
                 </div>
                 <div>
                   <div className="text-3xl font-black text-white tracking-tighter italic font-mono">{item.val}</div>
                   <div className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mt-2">{item.label}</div>
                 </div>
               </div>
             ))}
           </div>
        </Card>
      </div>
    </div>
  );
}
