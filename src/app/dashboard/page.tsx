
"use client";

import { useEffect, useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, Clock, AlertTriangle, TrendingUp, Activity, MapPin } from "lucide-react";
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
  Cell
} from "recharts";
import { logiFlowApi } from "@/lib/logiflow-api";

export default function Dashboard() {
  const [trips, setTrips] = useState<any[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]);

  useEffect(() => {
    logiFlowApi.ensureSeed();
    setTrips(logiFlowApi.getTrips());
    setVehicles(logiFlowApi.getVehicles());
  }, []);

  const stats = useMemo(() => [
    { title: "Active Trips", value: trips.filter(t => t.status === "InTransit").length, icon: Truck, color: "text-accent" },
    { title: "Total Fleet", value: vehicles.length, icon: Activity, color: "text-primary" },
    { title: "Pending Orders", value: trips.filter(t => t.status === "Draft").length, icon: Package, color: "text-blue-500" },
    { title: "System Alerts", value: 4, icon: AlertTriangle, color: "text-destructive" },
  ], [trips, vehicles]);

  const pieData = useMemo(() => [
    { name: "In Transit", value: trips.filter(t => t.status === "InTransit").length },
    { name: "Ready", value: trips.filter(t => t.status === "ReadyForPickup").length },
    { name: "Draft", value: trips.filter(t => t.status === "Draft").length },
  ], [trips]);

  const COLORS = ['#1A535C', '#4ECDC4', '#E8F0FE'];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">Real-time update</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Fleet Status Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-3 border-none shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Recent Anomalies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trips.filter(t => t.actualFuelL > t.expectedFuelL + 20).slice(0, 4).map((t) => (
                <div key={t.id} className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Fuel Deviation: {t.vehicleReg}</p>
                    <p className="text-xs text-muted-foreground">+{t.actualFuelL - t.expectedFuelL}L above expected</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-md bg-white">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5 text-accent" />
            Live Fleet Tracking Map
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] w-full bg-slate-100 rounded-xl relative overflow-hidden flex items-center justify-center">
             <div className="text-muted-foreground flex flex-col items-center gap-2">
                <Truck className="h-10 w-10 animate-bounce text-primary" />
                <span className="font-semibold text-lg">GPS Simulation Active</span>
                <span className="text-xs">Tracking {trips.filter(t => t.status === 'InTransit').length} active vehicles</span>
             </div>
             {/* Simple visual representation of GPS dots */}
             {trips.filter(t => t.status === 'InTransit').map((t, i) => (
                <div 
                  key={t.id} 
                  className="absolute w-3 h-3 bg-accent rounded-full border-2 border-white animate-pulse"
                  style={{ 
                    top: `${40 + (Math.sin(i) * 30)}%`, 
                    left: `${40 + (Math.cos(i) * 30)}%` 
                  }}
                />
             ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
