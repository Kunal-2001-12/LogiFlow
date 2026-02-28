
"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Activity, 
  AlertCircle, 
  Sparkles, 
  Loader2, 
  Navigation,
  Crosshair,
  Wifi,
  Terminal,
  Clock,
  History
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
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    logiFlowApi.ensureSeed();
    const load = () => {
      const t = logiFlowApi.getTrips();
      const v = logiFlowApi.getVehicles();
      setTrips(t);
      setVehicles(v);
      if (!selectedVehicle && v.length > 0) setSelectedVehicle(v[0]);
      
      // Add fake telemetry events
      const active = t.filter(x => x.status === 'InTransit');
      if (active.length > 0) {
        const random = active[Math.floor(Math.random() * active.length)];
        setTelemetry(prev => [{
          id: Date.now(),
          time: new Date().toLocaleTimeString(),
          msg: `Vector update: ${random.vehicleReg} @ ${Math.round(random.gps.speed)}km/h`,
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
      toast({ title: "AI Optimization Complete", description: "Recommended route generated for " + selectedVehicle.regNo });
    } catch (error) {
      toast({
        title: "Optimization Failed",
        description: "AI core busy or connection interrupted.",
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
      <div className="grid gap-8 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-8">
          <Card className="border-none shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] overflow-hidden min-h-[650px] relative bg-[#0B1215] rounded-[3rem] border-4 border-slate-900">
            <div className="scanline" />
            <div className="absolute inset-0 command-center-grid opacity-10" />
            
            {/* SVG Radar Simulation Map */}
            <div className="absolute inset-0">
               <svg viewBox="0 0 800 600" className="w-full h-full opacity-30">
                  <circle cx="400" cy="300" r="100" fill="none" stroke="#4ECDC4" strokeWidth="0.5" strokeDasharray="5,5" />
                  <circle cx="400" cy="300" r="200" fill="none" stroke="#4ECDC4" strokeWidth="0.5" strokeDasharray="5,5" />
                  <circle cx="400" cy="300" r="300" fill="none" stroke="#4ECDC4" strokeWidth="0.5" strokeDasharray="5,5" />
                  <line x1="400" y1="0" x2="400" y2="600" stroke="#4ECDC4" strokeWidth="0.2" />
                  <line x1="0" y1="300" x2="800" y2="300" stroke="#4ECDC4" strokeWidth="0.2" />
               </svg>
               {activeTracking.map((t, i) => (
                  <div 
                    key={t.id} 
                    className="absolute transition-all duration-3000 ease-linear cursor-pointer"
                    style={{ 
                      top: `${(t.gps.lat - 20.8) * 1000 % 100}%`, 
                      left: `${(t.gps.lng - 78.8) * 1000 % 100}%` 
                    }}
                    onClick={() => setSelectedVehicle(vehicles.find(v => v.regNo === t.vehicleReg))}
                  >
                    <div className="relative group">
                       <div className={`h-5 w-5 rounded-full border-2 border-white animate-pulse shadow-[0_0_20px_rgba(255,255,255,0.6)] ${t.status === 'Delayed' ? 'bg-rose-500 shadow-rose-500/80' : 'bg-accent shadow-accent/80'}`} />
                       <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 hidden group-hover:block bg-slate-900/95 backdrop-blur-md text-white p-4 rounded-2xl shadow-3xl text-[11px] font-black whitespace-nowrap z-50 ring-1 ring-white/20 border border-white/10">
                         <div className="flex items-center gap-3 mb-2">
                            <span className="h-2 w-2 rounded-full bg-accent glow-accent" />
                            <span className="text-sm tracking-tighter uppercase">{t.vehicleReg}</span>
                         </div>
                         <div className="grid grid-cols-2 gap-4 text-slate-400 font-bold uppercase tracking-widest text-[9px]">
                           <div>VELOCITY: {Math.round(t.gps.speed)} km/h</div>
                           <div>CARGO: {t.client}</div>
                         </div>
                       </div>
                    </div>
                  </div>
               ))}
            </div>
            
            <div className="absolute top-8 left-8 flex flex-col gap-4">
               <div className="bg-slate-900/80 backdrop-blur-2xl p-6 rounded-[2rem] border border-white/10 shadow-3xl w-72">
                  <h3 className="text-white font-black text-[10px] uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                    <Wifi className="h-4 w-4 text-accent animate-pulse" />
                    Live Asset Stream
                  </h3>
                  <div className="space-y-4">
                     <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3 text-[11px] text-white font-black uppercase tracking-tight">
                         <div className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#4ECDC4]" />
                         Nominal Ops
                       </div>
                       <span className="text-xs font-black text-accent">{activeTracking.filter(t => t.status !== 'Delayed').length}</span>
                     </div>
                     <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3 text-[11px] text-white font-black uppercase tracking-tight">
                         <div className="h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_12px_#FF6B6B]" />
                         Exceptions
                       </div>
                       <span className="text-xs font-black text-rose-500">{activeTracking.filter(t => t.status === 'Delayed').length}</span>
                     </div>
                  </div>
               </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-6 bg-slate-900/50 backdrop-blur-xl p-3 rounded-3xl border border-white/10">
                <Button variant="ghost" className="text-white hover:bg-white/10 rounded-2xl h-14 px-8 font-black text-xs uppercase tracking-widest">
                   <Crosshair className="mr-3 h-5 w-5" /> Vector Lock
                </Button>
                <Button className="bg-accent hover:bg-accent/90 text-primary font-black rounded-2xl h-14 px-10 shadow-2xl shadow-accent/30 text-xs uppercase tracking-widest">
                   <Navigation className="mr-3 h-5 w-5" /> Deploy Overlay
                </Button>
            </div>
          </Card>

          {optimizationResult && (
            <Card className="border-none shadow-3xl bg-[#1A535C] text-white overflow-hidden rounded-[3rem] animate-in slide-in-from-bottom duration-1000">
              <CardHeader className="flex flex-row items-center justify-between border-b border-white/10 p-10">
                <CardTitle className="flex items-center gap-6">
                  <div className="bg-accent p-4 rounded-2xl shadow-[0_0_30px_rgba(78,205,196,0.4)]">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black tracking-tighter uppercase">AI Strategic Redirect</h3>
                    <p className="text-[10px] text-accent font-black tracking-[0.3em] uppercase mt-1">Optimization Engine Active</p>
                  </div>
                </CardTitle>
                <Badge className="bg-accent text-primary font-black px-6 py-2 rounded-full uppercase text-[10px] tracking-widest">Priority Resolved</Badge>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                <div className="p-8 bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 italic text-xl font-medium leading-relaxed">
                  "{optimizationResult.suggestedRoute}"
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 group hover:bg-white/10 transition-colors">
                    <span className="text-[10px] text-accent block font-black uppercase tracking-[0.2em] mb-3">Temporal Offset</span>
                    <span className="text-4xl font-black tracking-tighter">{optimizationResult.estimatedTime}</span>
                  </div>
                  <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 group hover:bg-white/10 transition-colors">
                    <span className="text-[10px] text-accent block font-black uppercase tracking-[0.2em] mb-3">Linear Vector</span>
                    <span className="text-4xl font-black tracking-tighter">{optimizationResult.estimatedDistance}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-8 h-full">
          <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden">
            <CardHeader className="bg-slate-50/50 p-8 border-b border-slate-100">
              <CardTitle className="text-xl font-black text-primary uppercase tracking-tighter flex items-center gap-4">
                <Terminal className="h-6 w-6 text-accent" />
                Live Telemetry
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 h-[400px] overflow-y-auto custom-scrollbar bg-slate-900">
              <div className="space-y-2 font-mono text-[10px]">
                {telemetry.map(t => (
                  <div key={t.id} className={`p-2 rounded border-l-2 ${t.type === 'error' ? 'bg-rose-500/10 border-rose-500 text-rose-300' : 'bg-emerald-500/10 border-emerald-500 text-emerald-300'}`}>
                    <span className="opacity-50 mr-2">[{t.time}]</span>
                    {t.msg}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden">
            <CardHeader className="bg-slate-50/50 p-8 border-b border-slate-100">
              <CardTitle className="text-xl font-black text-primary uppercase tracking-tighter flex items-center gap-4">
                <Activity className="h-6 w-6 text-accent" />
                Asset Focus
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              {selectedVehicle ? (
                <>
                  <div className="space-y-4">
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col gap-2">
                      <span className="text-[9px] text-muted-foreground font-black uppercase tracking-[0.2em]">Asset Identifier</span>
                      <span className="text-2xl font-black text-primary tracking-tighter">{selectedVehicle.regNo}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest block mb-1">Status</span>
                        <Badge variant="outline" className={`font-black text-[9px] uppercase tracking-widest ${selectedVehicle.status === 'Active' ? 'text-emerald-600 border-emerald-200' : 'text-rose-600 border-rose-200'}`}>
                          {selectedVehicle.status}
                        </Badge>
                      </div>
                      <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest block mb-1">Service Due</span>
                        <span className="text-xs font-black">{selectedVehicle.odometerKm > 200000 ? "IMMEDIATE" : "NOMINAL"}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90 text-white font-black h-20 rounded-[1.5rem] shadow-2xl shadow-primary/20 text-xs uppercase tracking-[0.2em]"
                    onClick={handleOptimize}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="mr-3 h-5 w-5 animate-spin" /> : <Sparkles className="mr-3 h-5 w-5 text-accent" />}
                    Compute AI Strategy
                  </Button>
                </>
              ) : (
                <div className="text-center py-24 text-muted-foreground italic text-sm font-black uppercase tracking-widest opacity-30">
                  Awaiting Focus...
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
