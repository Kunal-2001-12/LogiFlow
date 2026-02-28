
"use client";

import { useEffect, useState, useMemo } from "react";
import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area 
} from "recharts";
import { Fuel, AlertTriangle, TrendingDown, TrendingUp, Zap } from "lucide-react";
import { logiFlowApi } from "@/lib/logiflow-api";

export default function FuelAnalyticsPage() {
  const [trips, setTrips] = useState<any[]>([]);

  useEffect(() => {
    logiFlowApi.ensureSeed();
    setTrips(logiFlowApi.getTrips());
  }, []);

  const fuelStats = useMemo(() => {
    const totalExpected = trips.reduce((sum, t) => sum + (t.expectedFuelL || 0), 0);
    const totalActual = trips.reduce((sum, t) => sum + (t.actualFuelL || 0), 0);
    const variance = totalActual - totalExpected;
    const anomalies = trips.filter(t => (t.actualFuelL - t.expectedFuelL) >= 15);

    return { totalActual, totalExpected, variance, anomalyCount: anomalies.length };
  }, [trips]);

  const chartData = useMemo(() => {
    // Group fuel usage by pickup city for a simple breakdown
    const cityMap: Record<string, { name: string, actual: number, expected: number }> = {};
    trips.forEach(t => {
      if (!cityMap[t.pickup]) cityMap[t.pickup] = { name: t.pickup, actual: 0, expected: 0 };
      cityMap[t.pickup].actual += t.actualFuelL || 0;
      cityMap[t.pickup].expected += t.expectedFuelL || 0;
    });
    return Object.values(cityMap).slice(0, 6);
  }, [trips]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-primary uppercase tracking-tight">Fuel Analytics</h1>
            <p className="text-muted-foreground text-sm font-medium">Real-time consumption and efficiency metrics</p>
          </div>
          <div className="flex gap-2">
            <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl border border-emerald-100 text-xs font-bold flex items-center gap-2">
              <Zap className="h-4 w-4" /> System Efficiency: 94.2%
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold text-muted-foreground uppercase">Total Consumption</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-black text-primary">{Math.round(fuelStats.totalActual).toLocaleString()} L</div>
              <p className="text-[10px] text-muted-foreground mt-1">Across all active dispatches</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold text-muted-foreground uppercase">Expected Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-black text-primary">{Math.round(fuelStats.totalExpected).toLocaleString()} L</div>
              <p className="text-[10px] text-muted-foreground mt-1">Standard route calculation</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md bg-rose-50 border border-rose-100">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold text-rose-700 uppercase">Net Variance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-black text-rose-600">+{Math.round(fuelStats.variance).toLocaleString()} L</div>
              <p className="text-[10px] text-rose-500 mt-1">Inefficiency threshold exceeded</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold text-muted-foreground uppercase">Critical Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-black text-primary">{fuelStats.anomalyCount}</div>
              <p className="text-[10px] text-muted-foreground mt-1">Pending investigation</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Fuel Variance by Node</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="actual" fill="#1A535C" name="Actual L" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expected" fill="#4ECDC4" name="Expected L" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-primary text-white">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Fuel Efficiency Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold">Driver Performance Index</span>
                    <TrendingUp className="h-4 w-4 text-accent" />
                  </div>
                  <div className="text-2xl font-black text-accent">91.4%</div>
                  <p className="text-[10px] text-white/60 mt-1">Average efficiency across top 50 drivers</p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold">Idle Fuel Waste</span>
                    <TrendingDown className="h-4 w-4 text-rose-400" />
                  </div>
                  <div className="text-2xl font-black text-rose-400">12.2 L / Day</div>
                  <p className="text-[10px] text-white/60 mt-1">Estimated loss due to traffic congestion</p>
                </div>
                <div className="p-4 bg-accent/20 rounded-xl border border-accent/30 text-accent">
                  <p className="text-xs font-bold uppercase tracking-widest mb-2">AI Suggestion</p>
                  <p className="text-sm">"Re-routing VEH-124 through Bypass Road could save ~18L of fuel per trip based on current traffic patterns."</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
