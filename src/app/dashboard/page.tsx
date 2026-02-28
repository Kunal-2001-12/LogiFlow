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
  Zap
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
    { title: "Live Dispatches", value: trips.filter(t => t.status === "InTransit").length, icon: Truck, color: "text-accent", bg: "bg-accent/10" },
    { title: "Asset Health", value: `${Math.round((vehicles.filter(v => v.status === 'Active').length / vehicles.length) * 100)}%`, icon: Zap, color: "text-amber-500", bg: "bg-amber-50" },
    { title: "Active Tickets", value: tickets.filter(t => t.status !== "Resolved").length, icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-50" },
    { title: "On-Time Index", value: "94.2%", icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-50" },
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
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-xl overflow-hidden bg-white hover:ring-2 hover:ring-accent/20 transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl ${stat.bg}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <Badge variant="secondary" className="bg-slate-100 text-slate-500 font-bold">LIVE</Badge>
              </div>
              <div className="text-4xl font-black text-primary tracking-tighter">{stat.value}</div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-2">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-xl bg-white rounded-3xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
            <CardTitle className="text-xl font-black flex items-center gap-3 tracking-tight">
              <Activity className="h-6 w-6 text-accent" />
              Operational Flow Velocity
            </CardTitle>
            <Button variant="ghost" size="sm" className="font-bold text-accent">Real-time <ChevronRight className="ml-1 h-4 w-4" /></Button>
          </CardHeader>
          <CardContent className="h-[350px] p-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statusData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4ECDC4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4ECDC4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="value" stroke="#4ECDC4" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3 border-none shadow-xl bg-white rounded-3xl overflow-hidden">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-black flex items-center gap-3 tracking-tight text-rose-600">
              <Fuel className="h-6 w-6" />
              Critical Variances
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {fuelAnomalies.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground italic text-sm">No critical deviations detected.</div>
              ) : (
                fuelAnomalies.map((t) => (
                  <div key={t.id} className="group flex items-center gap-4 p-4 bg-slate-50 hover:bg-rose-50 rounded-2xl border border-slate-100 hover:border-rose-100 transition-all cursor-pointer">
                    <div className="h-12 w-12 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:bg-rose-500 transition-colors">
                      <Fuel className="h-6 w-6 text-rose-500 group-hover:text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-black truncate text-primary uppercase">{t.vehicleReg}</p>
                      <p className="text-xs font-bold text-muted-foreground">{t.pickup} → {t.drop}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-rose-600">+{Math.round(t.actualFuelL - t.expectedFuelL)}L</div>
                      <div className="text-[10px] font-bold text-rose-400 uppercase">Excessive</div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <Button className="w-full mt-6 h-12 rounded-2xl bg-primary hover:bg-primary/90 font-bold">View System Logs</Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        <Card className="border-none shadow-xl bg-white rounded-3xl">
          <CardHeader>
            <CardTitle className="text-xl font-black tracking-tight">Fleet Utilization Mix</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black text-primary">{trips.length}</span>
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Total Assets</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-primary text-white rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
             <Activity className="h-48 w-48" />
          </div>
          <CardHeader>
            <CardTitle className="text-xl font-black tracking-tight">System Compliance Score</CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="space-y-8">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-6xl font-black text-accent tracking-tighter">98.4</span>
                  <span className="text-xl font-bold opacity-60 ml-1">/ 100</span>
                </div>
                <div className="text-right">
                   <p className="text-xs font-bold uppercase opacity-60">Verified Status</p>
                   <p className="text-sm font-black text-accent">EXCELLENT</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest opacity-80">
                  <span>Fleet Availability</span>
                  <span>{Math.round((vehicles.filter(v => v.status === 'Active').length / vehicles.length) * 100)}%</span>
                </div>
                <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden p-1">
                  <div 
                    className="h-full bg-accent rounded-full transition-all duration-1000 shadow-[0_0_15px_rgba(78,205,196,0.5)]" 
                    style={{ width: `${(vehicles.filter(v => v.status === 'Active').length / vehicles.length) * 100}%` }} 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
                  <p className="text-[10px] opacity-60 font-black uppercase mb-1">Maintenance Queue</p>
                  <p className="text-2xl font-black">{vehicles.filter(v => v.status === 'Maintenance').length}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
                  <p className="text-[10px] opacity-60 font-black uppercase mb-1">Idle Capacity</p>
                  <p className="text-2xl font-black">{vehicles.filter(v => v.status === 'Idle').length}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}