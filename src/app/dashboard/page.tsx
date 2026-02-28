"use client";

import { useEffect, useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, Clock, AlertTriangle, TrendingUp, Activity, MapPin, Fuel } from "lucide-react";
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
  LineChart,
  Line
} from "recharts";
import { logiFlowApi } from "@/lib/logiflow-api";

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
    { title: "In Transit", value: trips.filter(t => t.status === "InTransit").length, icon: Truck, color: "text-accent" },
    { title: "Fleet Size", value: vehicles.length, icon: Activity, color: "text-primary" },
    { title: "Open Issues", value: tickets.filter(t => t.status !== "Resolved").length, icon: AlertTriangle, color: "text-destructive" },
    { title: "Delayed", value: trips.filter(t => t.status === "Delayed").length, icon: Clock, color: "text-rose-500" },
  ], [trips, vehicles, tickets]);

  const statusData = useMemo(() => [
    { name: "In Transit", value: trips.filter(t => t.status === "InTransit").length },
    { name: "Delayed", value: trips.filter(t => t.status === "Delayed").length },
    { name: "Ready", value: trips.filter(t => t.status === "ReadyForPickup").length },
    { name: "Draft", value: trips.filter(t => t.status === "Draft").length },
  ], [trips]);

  const fuelAnomalies = useMemo(() => {
    return trips.filter(t => (t.actualFuelL - t.expectedFuelL) >= 15).slice(0, 5);
  }, [trips]);

  const COLORS = ['#1A535C', '#E8F0FE', '#4ECDC4', '#FF6B6B'];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-md overflow-hidden bg-white hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold text-primary">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">Live from LogiSync</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-accent" />
              Dispatch Operations Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" fill="#1A535C" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3 border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Critical Fuel Deviations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {fuelAnomalies.length === 0 ? (
                <div className="text-center py-10 text-muted-foreground italic text-sm">No critical deviations detected.</div>
              ) : (
                fuelAnomalies.map((t) => (
                  <div key={t.id} className="flex items-center gap-4 p-3 bg-rose-50 rounded-xl border border-rose-100">
                    <Fuel className="h-5 w-5 text-rose-500" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate text-rose-900">{t.vehicleReg}</p>
                      <p className="text-xs text-rose-700">{t.pickup} → {t.drop}</p>
                    </div>
                    <div className="text-sm font-black text-rose-600">
                      +{Math.round(t.actualFuelL - t.expectedFuelL)}L
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Card className="border-none shadow-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Trip Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Fleet Maintenance Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-sm opacity-80 uppercase tracking-widest font-bold">Operational Fleet</span>
                <span className="text-2xl font-black">{Math.round((vehicles.filter(v => v.status === 'Active').length / vehicles.length) * 100)}%</span>
              </div>
              <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent transition-all duration-1000" 
                  style={{ width: `${(vehicles.filter(v => v.status === 'Active').length / vehicles.length) * 100}%` }} 
                />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <p className="text-xs opacity-60 font-bold uppercase mb-1">In Maintenance</p>
                  <p className="text-xl font-bold">{vehicles.filter(v => v.status === 'Maintenance').length}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <p className="text-xs opacity-60 font-bold uppercase mb-1">Idle Fleet</p>
                  <p className="text-xl font-bold">{vehicles.filter(v => v.status === 'Idle').length}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
