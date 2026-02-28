"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Activity, 
  Sparkles, 
  Loader2, 
  Navigation,
  Crosshair,
  Wifi,
  Terminal,
  ChevronRight,
  Zap,
  Radio,
  Target,
  Layers,
  Box
} from "lucide-react";
import { routeOptimizationSuggestions } from "@/ai/flows/route-optimization-suggestions";
import type { RouteOptimizationSuggestionsOutput } from "@/ai/flows/route-optimization-suggestions";
import { useToast } from "@/hooks/use-toast";
import { logiFlowApi } from "@/lib/logiflow-api";

export default function FleetPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
  const [optimizationResult, setOptimizationResult] = useState<RouteOptimizationSuggestionsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [telemetry, setTelemetry] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    logiFlowApi.ensureSeed();
    const load = () => {
      const t = logiFlowApi.getTrips();
      const v = logiFlowApi.getVehicles();
      setTrips(t);
      setVehicles(v);
      if (!selectedVehicle && v.length > 0) setSelectedVehicle(v[0]);
      
      const active = t.filter(x => x.status === 'InTransit');
      if (active.length > 0) {
        const random = active[Math.floor(Math.random() * active.length)];
        setTelemetry(prev => [{
          id: Date.now(),
          time: new Date().toLocaleTimeString(),
          msg: `SIG_LOCK: ${random.vehicleReg} @ ${Math.round(random.gps.speed)}km/h VECTOR: OK`,
          type: random.status === 'Delayed' ? 'error' : 'info'
        }, ...prev].slice(0, 50));
      }
    };
    load();
    const interval = setInterval(load, 3000);
    return () => clearInterval(interval);
  }, [selectedVehicle]);

  const handleOptimize = async () => {
    if (!selectedVehicle) return;
    setLoading(true);
    try {
      const result = await routeOptimizationSuggestions({
        origin: selectedVehicle.location,
        destination: "Central Logistics Hub",
        vehicleProfile: `${selectedVehicle.type}, ${selectedVehicle.make}`,
      });
      setOptimizationResult(result);
      toast({ title: "AI Core Synced", description: "Strategic vector calculated." });
    } catch (error) {
      toast({
        title: "Link Interrupted",
        description: "AI processing timeout.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const activeTracking = useMemo(() => {
    return trips.filter(t => ["InTransit", "OutForDelivery", "Delayed"].includes(t.status));
  }, [trips]);

  return (
    <DashboardLayout>
      <div className="grid gap-10 lg:grid-cols-4 animate-in fade-in duration-1000">
        <div className="lg:col-span-3 space-y-10">
          <Card className="border-none shadow-3xl overflow-hidden min-h-[650px] relative bg-slate-950 rounded-[3.5rem] border-[12px] border-slate-900 tactical-border">
            <div className="scanline" />
            
            {/* SVG Tactical Display */}
            <div className="absolute inset-0">
               <svg viewBox="0 0 800 600" className="w-full h-full opacity-10">
                  <circle cx="400" cy="300" r="100" fill="none" stroke="#4ECDC4" strokeWidth="0.5" strokeDasharray="5,5" />
                  <circle cx="400" cy="300" r="200" fill="none" stroke="#4ECDC4" strokeWidth="0.5" strokeDasharray="5,5" />
                  <circle cx="400" cy="300" r="300" fill="none" stroke="#4ECDC4" strokeWidth="0.5" strokeDasharray="5,5" />
                  <line x1="400" y1="0" x2="400" y2="600" stroke="#4ECDC4" strokeWidth="0.2" />
                  <line x1="0" y1="300" x2="800" y2="300" stroke="#4ECDC4" strokeWidth="0.2" />
               </svg>
               {activeTracking.map((t) => (
                  <div 
                    key={t.id} 
                    className="absolute transition-all duration-[3000ms] ease-linear cursor-pointer"
                    style={{ 
                      top: `${(t.gps.lat - 20.8) * 1000 % 100}%`, 
                      left: `${(t.gps.lng - 78.8) * 1000 % 100}%` 
                    }}
                    onClick={() => setSelectedVehicle(vehicles.find(v => v.regNo === t.vehicleReg))}
                  >
                    <div className="relative group">
                       <div className={`h-5 w-5 rounded-full border-4 border-white animate-pulse shadow-[0_0_20px_rgba(255,255,255,0.6)] ${t.status === 'Delayed' ? 'bg-rose-500 shadow-rose-500/80' : 'bg-accent shadow-accent/80'}`} />
                       <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 hidden group-hover:block bg-slate-900/98 backdrop-blur-xl text-white p-6 rounded-[2rem] shadow-3xl text-[10px] font-black whitespace-nowrap z-50 ring-2 ring-white/10 w-64">
                         <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="h-2 w-2 rounded-full bg-accent animate-ping" />
                              <span className="text-sm uppercase tracking-tighter">{t.vehicleReg}</span>
                            </div>
                            <Badge className="bg-white/10 text-accent border-none text-[8px] tracking-widest uppercase">ACTIVE</Badge>
                         </div>
                         <div className="grid grid-cols-2 gap-6 text-slate-400 font-bold uppercase text-[9px] tracking-widest border-t border-white/10 pt-4">
                           <div className="flex flex-col gap-1">
                             <span className="opacity-40">VELOCITY</span>
                             <span className="text-white text-xs">{Math.round(t.gps.speed)} KM/H</span>
                           </div>
                           <div className="flex flex-col gap-1">
                             <span className="opacity-40">VECTOR</span>
                             <span className="text-white text-xs">{t.status}</span>
                           </div>
                         </div>
                       </div>
                    </div>
                  </div>
               ))}
            </div>
            
            <div className="absolute top-10 left-10 space-y-6">
               <div className="bg-slate-900/90 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl w-72">
                  <h3 className="text-white font-black text-[10px] uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                    <Radio className="h-4 w-4 text-accent animate-pulse" />
                    Operational Grid
                  </h3>
                  <div className="space-y-6">
                     <div className="flex items-center justify-between group cursor-pointer">
                       <div className="flex items-center gap-3 text-[11px] text-white font-black uppercase tracking-widest">
                         <div className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_#4ECDC4]" />
                         NOMINAL VECTOR
                       </div>
                       <span className="text-[12px] font-black text-accent">{activeTracking.filter(t => t.status !== 'Delayed').length}</span>
                     </div>
                     <div className="flex items-center justify-between group cursor-pointer">
                       <div className="flex items-center gap-3 text-[11px] text-white font-black uppercase tracking-widest">
                         <div className="h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_10px_#FF6B6B]" />
                         CRITICAL DELTA
                       </div>
                       <span className="text-[12px] font-black text-rose-500">{activeTracking.filter(t => t.status === 'Delayed').length}</span>
                     </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-[10px] font-black uppercase text-slate-500 tracking-widest">
                    <span>GRID STATUS</span>
                    <span className="text-emerald-400">OPTIMIZED</span>
                  </div>
               </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-6">
                <Button variant="ghost" className="bg-slate-900/70 backdrop-blur-xl text-white hover:bg-white/10 rounded-2xl h-16 px-8 font-black text-xs uppercase tracking-[0.3em] border border-white/10 shadow-2xl">
                   <Target className="mr-3 h-5 w-5 text-accent" /> LOCK ASSETS
                </Button>
                <Button className="bg-accent hover:bg-accent/95 text-primary font-black rounded-2xl h-16 px-10 shadow-2xl shadow-accent/20 text-xs uppercase tracking-[0.3em]">
                   <Layers className="mr-3 h-5 w-5" /> REGEN GRID
                </Button>
            </div>
          </Card>

          {optimizationResult && (
            <Card className="border-none shadow-2xl bg-primary text-white overflow-hidden rounded-[3rem] animate-in slide-in-from-bottom duration-1000 tactical-border">
              <CardHeader className="flex flex-row items-center justify-between border-b border-white/10 p-10">
                <CardTitle className="flex items-center gap-6">
                  <div className="bg-accent p-4 rounded-2xl glow-accent">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tighter uppercase">Neural Strategic Optimization</h3>
                    <p className="text-[10px] text-accent font-black tracking-[0.4em] uppercase mt-1">AI Logistics Logic v9.2 - Vector Resolved</p>
                  </div>
                </CardTitle>
                <Badge className="bg-accent text-primary font-black px-6 py-2.5 rounded-full uppercase text-[10px] tracking-[0.2em] border-none">Priority Alpha</Badge>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                <div className="p-10 bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10 italic text-2xl font-medium leading-relaxed tracking-tight text-glow">
                  "{optimizationResult.suggestedRoute}"
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Clock className="h-20 w-20" />
                    </div>
                    <span className="text-[10px] text-accent block font-black uppercase tracking-[0.3em] mb-4">Estimated TTA</span>
                    <span className="text-4xl font-black tracking-tighter">{optimizationResult.estimatedTime}</span>
                  </div>
                  <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <MapPin className="h-20 w-20" />
                    </div>
                    <span className="text-[10px] text-accent block font-black uppercase tracking-[0.3em] mb-4">Distance Vector</span>
                    <span className="text-4xl font-black tracking-tighter">{optimizationResult.estimatedDistance}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-10">
          <Card className="border-none shadow-2xl rounded-[2.5rem] bg-slate-900 overflow-hidden h-[500px] flex flex-col tactical-border">
            <CardHeader className="p-8 border-b border-white/5 bg-slate-950/50">
              <CardTitle className="text-[10px] font-black text-white uppercase tracking-[0.4em] flex items-center gap-3">
                <Terminal className="h-4 w-4 text-accent" />
                Live Telemetry Terminal
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 flex-1 overflow-y-auto custom-scrollbar matrix-feed bg-slate-950">
              <div className="space-y-2">
                {telemetry.map(t => (
                  <div key={t.id} className={`${t.type === 'error' ? 'text-rose-400' : 'text-emerald-400'} flex items-start gap-3`}>
                    <span className="opacity-30 font-bold shrink-0">[{t.time}]</span>
                    <span className="font-medium">{t.msg}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl rounded-[3rem] bg-white overflow-hidden tactical-border">
            <CardHeader className="p-8 border-b border-slate-100">
              <CardTitle className="text-[10px] font-black text-primary uppercase tracking-[0.4em] flex items-center gap-3">
                <Zap className="h-4 w-4 text-accent" />
                Asset Target Focus
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-8">
              {selectedVehicle ? (
                <>
                  <div className="space-y-6">
                    <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
                      <span className="text-[9px] text-slate-400 font-black uppercase tracking-[0.3em] block mb-2">Asset Identifier</span>
                      <span className="text-2xl font-black text-primary tracking-tighter">{selectedVehicle.regNo}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
                        <span className="text-[9px] text-slate-400 font-black uppercase tracking-[0.3em] block mb-2">Stat Vector</span>
                        <Badge variant="outline" className={`font-black text-[9px] uppercase tracking-widest border-2 ${selectedVehicle.status === 'Active' ? 'text-emerald-600 border-emerald-100 bg-emerald-50' : 'text-rose-600 border-rose-100 bg-rose-50'}`}>
                          {selectedVehicle.status}
                        </Badge>
                      </div>
                      <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
                        <span className="text-[9px] text-slate-400 font-black uppercase tracking-[0.3em] block mb-2">Maintenance</span>
                        <span className="text-xs font-black text-primary">{selectedVehicle.odometerKm > 200000 ? "CRITICAL" : "NOMINAL"}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black h-20 rounded-[2rem] shadow-2xl text-[11px] uppercase tracking-[0.3em] transition-all group"
                    onClick={handleOptimize}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="mr-3 h-5 w-5 animate-spin" /> : <Sparkles className="mr-3 h-5 w-5 text-accent group-hover:scale-125 transition-transform" />}
                    Compute Neural Vector
                  </Button>
                </>
              ) : (
                <div className="text-center py-20 text-slate-300 italic text-[10px] font-black uppercase tracking-[0.4em] animate-pulse">
                  Searching grid for signal...
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}