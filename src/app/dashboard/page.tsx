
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
  MapPin,
  MessageSquare,
  ShieldCheck,
  Cpu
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
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";

export default function Dashboard() {
  const [trips, setTrips] = useState<any[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [messages, setMessages] = useState([
    { id: 1, sender: "Driver Amit", text: "Stuck in traffic near Mumbai bypass.", time: "10:24 AM" },
    { id: 2, sender: "Dispatch Hub", text: "Proceed with caution. Alternate route uploaded.", time: "10:26 AM" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    logiFlowApi.ensureSeed();
    const load = () => {
      setTrips(logiFlowApi.getTrips());
      setVehicles(logiFlowApi.getVehicles());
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

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { 
      id: Date.now(), 
      sender: "System Admin", 
      text: newMessage, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    }]);
    setNewMessage("");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Premium Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <Badge variant="outline" className="bg-white/50 text-primary border-primary/20 font-bold px-3 py-1">
            Global Operations Command
          </Badge>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">System Pulse</h1>
          <p className="text-slate-500 font-medium">Monitoring {vehicles.length} assets across global dispatch nodes</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="h-12 rounded-xl px-6 font-bold hover:bg-white hover:shadow-md transition-all">
            System Diagnostics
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

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Throughput Chart */}
        <Card className="lg:col-span-8 border-none shadow-xl shadow-slate-200/50 rounded-[2rem] bg-white overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between px-8 py-6 border-b border-slate-50">
            <div>
              <CardTitle className="text-xl font-black text-slate-900 tracking-tight">Flow Velocity</CardTitle>
              <p className="text-xs text-slate-400 font-medium">Volume vs. Consumption Delta</p>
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
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', background: '#fff' }}
                />
                <Area type="monotone" dataKey="volume" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorVolume)" />
                <Area type="monotone" dataKey="fuel" stroke="#94a3b8" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Live Chat & Status Feed */}
        <div className="lg:col-span-4 space-y-8">
          <Card className="border-none shadow-xl shadow-slate-200/50 rounded-[2rem] bg-white h-[500px] flex flex-col overflow-hidden">
            <CardHeader className="px-8 py-6 border-b border-slate-50 flex items-center justify-between">
              <CardTitle className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-primary" /> Dispatch Hub
              </CardTitle>
              <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-none">Online</Badge>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0 flex flex-col">
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-6">
                  {messages.map((m) => (
                    <div key={m.id} className={`flex flex-col ${m.sender === "System Admin" ? "items-end" : "items-start"}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.sender}</span>
                        <span className="text-[9px] text-slate-300">{m.time}</span>
                      </div>
                      <div className={`p-4 rounded-2xl text-sm font-medium max-w-[85%] ${m.sender === "System Admin" ? "bg-primary text-white" : "bg-slate-100 text-slate-700"}`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-6 border-t border-slate-50 bg-slate-50/50">
                <div className="relative">
                  <Input 
                    placeholder="Broadcast to fleet..." 
                    className="h-12 pr-12 rounded-xl border-slate-200 bg-white shadow-sm"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  />
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute right-1 top-1 h-10 w-10 text-primary hover:text-primary/80"
                    onClick={sendMessage}
                  >
                    <Target className="h-5 w-5 rotate-45" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Critical Overrides */}
      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="border-none shadow-xl shadow-slate-200/50 rounded-[2rem] bg-slate-900 text-white overflow-hidden">
          <CardHeader className="p-8 border-b border-white/5 flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-black uppercase tracking-tight">Operational Alerts</CardTitle>
              <p className="text-xs text-slate-400 font-medium">Real-time anomaly detection</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-accent" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-white/5">
              {[
                { type: "Fuel Variance", msg: "VEH-104 exceeded 15L variance threshold.", time: "2m ago", priority: "high" },
                { type: "Node Delay", msg: "Nagpur Hub experiencing route congestion.", time: "15m ago", priority: "medium" },
                { type: "Safety Lock", msg: "Driver JD exceeded recommended drive time.", time: "45m ago", priority: "critical" },
              ].map((alert, i) => (
                <div key={i} className="p-6 flex items-start gap-4 hover:bg-white/5 transition-colors group cursor-pointer">
                  <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 border border-white/10 ${
                    alert.priority === 'critical' ? 'bg-rose-500/20 text-rose-500' : 
                    alert.priority === 'high' ? 'bg-amber-500/20 text-amber-500' : 'bg-indigo-500/20 text-indigo-500'
                  }`}>
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <p className="text-sm font-black uppercase tracking-widest text-white">{alert.type}</p>
                      <span className="text-[10px] font-bold text-slate-500">{alert.time}</span>
                    </div>
                    <p className="text-xs text-slate-400 font-medium">{alert.msg}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl shadow-slate-200/50 rounded-[2rem] bg-white overflow-hidden">
          <CardHeader className="p-8 border-b border-slate-50 flex items-center justify-between">
             <CardTitle className="text-xl font-black text-slate-900 tracking-tight">System Integrity</CardTitle>
             <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Active Monitoring</span>
             </div>
          </CardHeader>
          <CardContent className="p-8">
             <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-[1.5rem] border border-slate-100 flex flex-col items-center justify-center text-center">
                   <Cpu className="h-8 w-8 text-primary mb-3" />
                   <p className="text-2xl font-black text-slate-900 tracking-tighter">12ms</p>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">API Latency</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-[1.5rem] border border-slate-100 flex flex-col items-center justify-center text-center">
                   <Target className="h-8 w-8 text-accent mb-3" />
                   <p className="text-2xl font-black text-slate-900 tracking-tighter">99.4%</p>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sync Accuracy</p>
                </div>
             </div>
             <div className="mt-8 pt-8 border-t border-slate-50 flex items-center justify-between">
                <div className="space-y-1">
                   <p className="text-xs font-bold text-slate-900">Database Engine</p>
                   <p className="text-[10px] text-slate-400 font-medium">LogiSync v2.4.0 • Enterprise Core</p>
                </div>
                <Button variant="ghost" className="text-xs font-black uppercase tracking-widest text-primary hover:text-primary/80">
                   View Logs
                </Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
