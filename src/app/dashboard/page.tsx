"use client";

import { useEffect, useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Truck, 
  AlertTriangle, 
  Activity, 
  Fuel, 
  Zap,
  TrendingUp,
  BarChart3,
  Clock,
  Target,
  ArrowUpRight,
  MoreVertical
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
    const interval = setInterval(load, 10000);
    return () => clearInterval(interval);
  }, []);

  const stats = useMemo(() => [
    { title: "Total Active Trips", value: trips.filter(t => t.status === "InTransit").length, icon: Truck, trend: "+12.5%", color: "text-blue-600", bg: "bg-blue-50" },
    { title: "Fleet Availability", value: `${Math.round((vehicles.filter(v => v.status === 'Active').length / vehicles.length) * 100)}%`, icon: Target, trend: "Stable", color: "text-indigo-600", bg: "bg-indigo-50" },
    { title: "Open Issues", value: tickets.filter(t => t.status !== "Resolved").length, icon: AlertTriangle, trend: "-2 this week", color: "text-amber-600", bg: "bg-amber-50" },
    { title: "On-Time Performance", value: "94.2%", icon: Activity, trend: "+3.1%", color: "text-emerald-600", bg: "bg-emerald-50" },
  ], [trips, vehicles, tickets]);

  const statusData = useMemo(() => [
    { name: "In Transit", value: trips.filter(t => t.status === "InTransit").length },
    { name: "Delayed", value: trips.filter(t => t.status === "Delayed").length },
    { name: "Ready", value: trips.filter(t => t.status === "ReadyForPickup").length },
    { name: "Delivered", value: trips.filter(t => t.status === "Delivered").length },
  ], [trips]);

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Operations Overview</h1>
          <p className="text-sm text-slate-500 font-medium">Real-time status of your global logistics network</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="h-10">Export Summary</Button>
          <Button className="h-10 bg-primary text-white">Create New Trip</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-medium">
                  {stat.trend}
                </Badge>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500">{stat.title}</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Performance Chart */}
        <Card className="lg:col-span-2 border-slate-200 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 px-6 py-4">
            <CardTitle className="text-base font-bold text-slate-900">Operational Throughput</CardTitle>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="h-[400px] p-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statusData}>
                <defs>
                  <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748B', fontWeight: 500 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748B', fontWeight: 500 }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '8px', 
                    border: '1px solid #E2E8F0', 
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', 
                    background: '#fff' 
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#4F46E5" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#colorPrimary)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Side Panel: Recent Alerts */}
        <div className="space-y-8">
          <Card className="border-slate-200 shadow-sm h-full">
            <CardHeader className="border-b border-slate-100 px-6 py-4">
              <CardTitle className="text-base font-bold text-slate-900">Critical Fleet Alerts</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {trips.filter(t => t.status === 'Delayed').slice(0, 5).map((t) => (
                  <div key={t.id} className="p-4 flex items-start gap-4 hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="h-10 w-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                      <Fuel className="h-5 w-5 text-rose-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <p className="text-sm font-bold text-slate-900">{t.vehicleReg}</p>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Delayed</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{t.pickup} → {t.drop}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant="outline" className="text-[9px] font-bold text-rose-600 bg-rose-50/50 border-rose-100">
                          + {Math.round(t.actualFuelL - t.expectedFuelL)}L Variance
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-slate-100">
                <Button variant="ghost" className="w-full text-primary text-xs font-bold hover:bg-indigo-50">
                  View All Alerts <ArrowUpRight className="ml-2 h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
