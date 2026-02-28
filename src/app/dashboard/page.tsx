"use client";

import { useEffect, useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Truck, 
  AlertTriangle, 
  Activity, 
  Fuel, 
  Zap,
  Target,
  ArrowUpRight,
  MoreHorizontal,
  ArrowDownRight,
  Globe,
  Clock,
  TrendingUp,
  MapPin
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
  Bar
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
    const interval = setInterval(load, 10000);
    return () => clearInterval(interval);
  }, []);

  const stats = useMemo(() => [
    { 
      title: "Active Fleet", 
      value: trips.filter(t => t.status === "InTransit").length, 
      icon: Truck, 
      change: "+4.2%", 
      isUp: true, 
      color: "bg-indigo-500",
      description: "Vehicles currently in transit"
    },
    { 
      title: "Service Uptime", 
      value: "99.8%", 
      icon: Activity, 
      change: "+0.1%", 
      isUp: true, 
      color: "bg-emerald-500",
      description: "Platform connectivity index"
    },
    { 
      title: "Delayed Nodes", 
      value: trips.filter(t => t.status === "Delayed").length, 
      icon: AlertTriangle, 
      change: "-12%", 
      isUp: false, 
      color: "bg-rose-500",
      description: "Critical timing exceptions"
    },
    { 
      title: "Daily Throughput", 
      value: "42.5k", 
      icon: Globe, 
      change: "+8.4%", 
      isUp: true, 
      color: "bg-amber-500",
      description: "Tons transported today"
    },
  ], [trips]);

  const chartData = useMemo(() => [
    { name: "00:00", volume: 1200, fuel: 400 },
    { name: "04:00", volume: 1800, fuel: 600 },
    { name: "08:00", volume: 4200, fuel: 1200 },
    { name: "12:00", volume: 3800, fuel: 1100 },
    { name: "16:00", volume: 4500, fuel: 1400 },
    { name: "20:00", volume: 2900, fuel: 900 },
    { name: "23:59", volume: 1500, fuel: 500 },
  ], []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Premium Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <Badge variant="outline" className="bg-white/50 text-primary border-primary/20 font-bold px-3 py-1">
            Real-time Insights
          </Badge>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Fleet Overview</h1>
          <p className="text-slate-500 font-medium">Monitoring {vehicles.length} assets across global dispatch nodes</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="h-12 rounded-xl px-6 font-bold hover:bg-white hover:shadow-md transition-all">
            Generate Report
          </Button>
          <Button className="h-12 bg-primary hover:bg-primary/90 rounded-xl px-8 font-bold shadow-lg shadow-primary/20">
            Dispatch Asset
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-xl shadow-slate-200/50 rounded-[1.5rem] overflow-hidden group hover:scale-[1.02] transition-all duration-300 bg-white">
            <CardContent className="p-6 relative">
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-2xl ${stat.color} text-white shadow-lg`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-black ${stat.isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {stat.isUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                <p className="text-sm font-bold text-slate-500 mt-0.5">{stat.title}</p>
                <p className="text-[10px] text-slate-400 font-medium mt-2 italic">{stat.description}</p>
              </div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full -mr-12 -mt-12 group-hover:scale-110 transition-transform opacity-50" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Throughput Chart */}
        <Card className="lg:col-span-2 border-none shadow-xl shadow-slate-200/50 rounded-[2rem] bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between px-8 py-6 border-b border-slate-50">
            <div>
              <CardTitle className="text-xl font-black text-slate-900 tracking-tight">Throughput Metrics</CardTitle>
              <p className="text-xs text-slate-400 font-medium">Volume vs. Fuel Consumption Delta</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-indigo-100 text-indigo-600 bg-indigo-50/50">Volume (MT)</Badge>
              <Badge variant="outline" className="border-slate-100 text-slate-400 bg-slate-50">Fuel (L)</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-8 h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', 
                    background: '#fff' 
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="volume" 
                  stroke="#6366f1" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorVolume)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="fuel" 
                  stroke="#94a3b8" 
                  strokeWidth={2} 
                  fill="transparent"
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Live Event Stream */}
        <div className="space-y-8">
          <Card className="border-none shadow-xl shadow-slate-200/50 rounded-[2rem] bg-white h-full overflow-hidden">
            <CardHeader className="px-8 py-6 border-b border-slate-50 flex items-center justify-between">
              <CardTitle className="text-xl font-black text-slate-900 tracking-tight">Active Criticals</CardTitle>
              <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-50">
                {trips.filter(t => t.status === 'Delayed').slice(0, 4).map((t, i) => (
                  <div key={t.id} className="p-6 flex items-start gap-4 hover:bg-slate-50 transition-colors group cursor-pointer">
                    <div className="h-12 w-12 rounded-2xl bg-rose-50 flex items-center justify-center shrink-0 border border-rose-100 group-hover:scale-110 transition-transform">
                      <Clock className="h-6 w-6 text-rose-500" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-start">
                        <p className="text-sm font-black text-slate-900">{t.vehicleReg}</p>
                        <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest">+2.4h Delay</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                        <MapPin className="h-3 w-3" /> {t.pickup} → {t.drop}
                      </div>
                      <div className="pt-2 flex items-center gap-2">
                         <div className="h-1 flex-1 bg-slate-100 rounded-full overflow-hidden">
                           <div className="h-full bg-rose-500 w-[65%]" />
                         </div>
                         <span className="text-[9px] font-bold text-slate-400">65% Waypoint</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6">
                <Button className="w-full h-12 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all">
                  View Management Console
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
