"use client";

import { useEffect, useState, useMemo } from "react";
import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from "recharts";
import { FileDown, TrendingUp, Users, Truck, Clock, Download, ShieldCheck } from "lucide-react";
import { logiFlowApi } from "@/lib/logiflow-api";
import { useToast } from "@/hooks/use-toast";

export default function ReportsPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    logiFlowApi.ensureSeed();
    setTrips(logiFlowApi.getTrips());
  }, []);

  const reportData = useMemo(() => {
    const revenueByClient: Record<string, number> = {};
    trips.forEach(t => {
      revenueByClient[t.client] = (revenueByClient[t.client] || 0) + (t.revenue || 0);
    });

    const statusCounts = [
      { name: "Completed", value: trips.filter(t => t.status === "Delivered").length },
      { name: "In Transit", value: trips.filter(t => t.status === "InTransit").length },
      { name: "Delayed", value: trips.filter(t => t.status === "Delayed").length },
      { name: "Pending", value: trips.filter(t => ["Draft", "ReadyForPickup"].includes(t.status)).length },
    ];

    const chartRevenue = Object.entries(revenueByClient)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);

    return { chartRevenue, statusCounts };
  }, [trips]);

  const COLORS = ['#1A535C', '#4ECDC4', '#FF6B6B', '#F7FFF7'];

  const exportCSV = () => {
    const headers = "ID,Client,Pickup,Drop,Status,Revenue\n";
    const rows = trips.map(t => `${t.id},${t.client},${t.pickup},${t.drop},${t.status},${t.revenue}`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LogiFlow_Report_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    toast({ title: "Report Exported", description: "CSV file has been generated and downloaded." });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-primary uppercase tracking-tight">Intelligence & Reports</h1>
            <p className="text-muted-foreground text-sm font-medium">Business performance and operational insights</p>
          </div>
          <Button onClick={exportCSV} className="bg-primary hover:bg-primary/90 h-12 rounded-xl">
            <Download className="mr-2 h-5 w-5" /> Export All Data (CSV)
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2 border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                Revenue by Key Client (INR)
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reportData.chartRevenue} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                  <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} width={120} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#1A535C" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Clock className="h-5 w-5 text-accent" />
                Dispatch Status Mix
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={reportData.statusCounts}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {reportData.statusCounts.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {reportData.statusCounts.map((s, i) => (
                  <div key={s.name} className="flex items-center gap-2 text-xs">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="font-medium text-muted-foreground">{s.name}: {s.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {[
            { label: "On-Time Delivery", value: "92.4%", icon: Clock, color: "text-emerald-500" },
            { label: "Fleet Utilization", value: "88.1%", icon: Truck, color: "text-primary" },
            { label: "Active Drivers", value: "48 / 55", icon: Users, color: "text-accent" },
            { label: "Safety Score", value: "9.8 / 10", icon: ShieldCheck, color: "text-emerald-500" },
          ].map((stat) => (
            <Card key={stat.label} className="border-none shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  <span className="text-xs font-black uppercase text-muted-foreground tracking-widest">{stat.label}</span>
                </div>
                <div className="text-3xl font-black text-primary">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
