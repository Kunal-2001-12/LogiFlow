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
  Radio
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
      <div className="grid gap-8 lg:grid-cols-4">
        <div className="lg:col-span-3 space-y-8">
          <Card className="border-none shadow-3xl overflow-hidden min-h-[600px] relative bg-slate-950 rounded-[3rem] border-8 border-slate-900">
            <div className="scanline" />
            
            {/* SVG Tactical Display */}
            <div className="absolute inset-0">
               <svg viewBox="0 0 800 600" className="w-full h-full opacity-20">
                  <circle cx="400" cy="300" r="100" fill="none" stroke="#4ECDC4" strokeWidth="0.5" strokeDasharray="5,5" />
                  <circle cx="400" cy="300" r="200" fill="none" stroke="#4ECDC4" strokeWidth="0.5" strokeDasharray="5,5" />
                  <circle cx="400" cy="300" r="300" fill="none" stroke="#4ECDC4" strokeWidth="0.5" strokeDasharray="5,5" />
                  <line x1="400" y1="0" x2="400" y2="600" stroke="#4ECDC4" strokeWidth="0.2" />
                  <line x1="0" y1="300" x2="800" y2="300" stroke="#4ECDC4" strokeWidth="0.2" />
               </svg>
               {activeTracking.map((t) => (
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
                       <div className={`h-4 w-4 rounded-full border-2 border-white animate-pulse shadow-[0_0_15px_rgba(255,255,255,0.5)] ${t.status === 'Delayed' ? 'bg-rose-500 shadow-rose-500/80' : 'bg-accent shadow-accent/80'}`} />
                       <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 hidden group-hover:block bg-slate-900/95 backdrop-blur-md text-white p-4 rounded-2xl shadow-3xl text-[10px] font-black whitespace-nowrap z-50 ring-1 ring-white/20">
                         <div className="flex items-center gap-3 mb-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
                            <span className="text-xs uppercase">{t.vehicleReg}</span>
                         </div>
                         <div className="grid grid-cols-2 gap-4 text-slate-400 font-bold uppercase text-[8px]">
                           <div>VEL: {Math.round(t.gps.speed)} KM/H</div>
                           <div>STAT: {t.status}</div>
                         </div>
                       </div>
                    </div>
                  </div>
               ))}
            </div>
            
            <div className="absolute top-6 left-6 space-y-4">
               <div className="bg-slate-900/80 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-2xl w-64">
                  <h3 className="text-white font-black text-[9px] uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                    <Radio className="h-3 w-3 text-accent animate-pulse" />
                    Fleet Vector Stream
                  </h3>
                  <div className="space-y-3">
                     <div className="flex items-center justify-between">
                       <div className="flex items-center gap-2 text-[10px] text-white font-black uppercase">
                         <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                         Nominal
                       </div>
                       <span className="text-[10px] font-black text-accent">{activeTracking.filter(t => t.status !== 'Delayed').length}</span>
                     </div>
                     <div className="flex items-center justify-between">
                       <div className="flex items-center gap-2 text-[10px] text-white font-black uppercase">
                         <div className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                         Critical
                       </div>
                       <span className="text-[10px] font-black text-rose-500">{activeTracking.filter(t => t.status === 'Delayed').length}</span>
                     </div>
                  </div>
               </div>
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
                <Button variant="ghost" className="bg-slate-900/50 backdrop-blur-md text-white hover:bg-white/10 rounded-2xl h-12 px-6 font-black text-[10px] uppercase tracking-[0.2em] border border-white/10">
                   <Crosshair className="mr-2 h-4 w-4" /> Vector Lock
                </Button>
                <Button className="bg-accent hover:bg-accent/90 text-primary font-black rounded-2xl h-12 px-8 shadow-2xl shadow-accent/20 text-[10px] uppercase tracking-[0.2em]">
                   <Navigation className="mr-2 h-4 w-4" /> Overlay Map
                </Button>
            </div>
          </Card>

          {optimizationResult && (
            <Card className="border-none shadow-2xl bg-primary text-white overflow-hidden rounded-[2.5rem] animate-in slide-in-from-bottom duration-700">
              <CardHeader className="flex flex-row items-center justify-between border-b border-white/10 p-8">
                <CardTitle className="flex items-center gap-4">
                  <div className="bg-accent p-3 rounded-xl">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black tracking-tighter uppercase">AI Dynamic Optimization</h3>
                    <p className="text-[8px] text-accent font-black tracking-[0.3em] uppercase mt-0.5">Vector Analysis Complete</p>
                  </div>
                </CardTitle>
                <Badge className="bg-accent text-primary font-black px-4 py-1.5 rounded-full uppercase text-[8px] tracking-widest">Priority Resolved</Badge>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 italic text-lg font-medium leading-relaxed">
                  "{optimizationResult.suggestedRoute}"
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <span className="text-[8px] text-accent block font-black uppercase tracking-[0.2em] mb-2">Estimated TTA</span>
                    <span className="text-2xl font-black tracking-tighter">{optimizationResult.estimatedTime}</span>
                  </div>
                  <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <span className="text-[8px] text-accent block font-black uppercase tracking-[0.2em] mb-2">Distance Vector</span>
                    <span className="text-2xl font-black tracking-tighter">{optimizationResult.estimatedDistance}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-8">
          <Card className="border-none shadow-xl rounded-3xl bg-slate-900 overflow-hidden h-[450px] flex flex-col">
            <CardHeader className="p-6 border-b border-white/5">
              <CardTitle className="text-sm font-black text-white uppercase tracking-[0.2em] flex items-center gap-2">
                <Terminal className="h-4 w-4 text-accent" />
                Live Terminal
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex-1 overflow-y-auto custom-scrollbar matrix-feed">
              <div className="space-y-1">
                {telemetry.map(t => (
                  <div key={t.id} className={`${t.type === 'error' ? 'text-rose-400' : 'text-emerald-400'}`}>
                    <span className="opacity-40 mr-2">[{t.time}]</span>
                    {t.msg}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-3xl bg-white overflow-hidden">
            <CardHeader className="p-6 border-b border-slate-100">
              <CardTitle className="text-sm font-black text-primary uppercase tracking-[0.2em] flex items-center gap-2">
                <Zap className="h-4 w-4 text-accent" />
                Asset Focus
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {selectedVehicle ? (
                <>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest block mb-1">Asset ID</span>
                      <span className="text-xl font-black text-primary tracking-tighter">{selectedVehicle.regNo}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest block mb-1">Status</span>
                        <Badge variant="outline" className={`font-black text-[8px] uppercase tracking-widest ${selectedVehicle.status === 'Active' ? 'text-emerald-600 border-emerald-200' : 'text-rose-600 border-rose-200'}`}>
                          {selectedVehicle.status}
                        </Badge>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest block mb-1">Service</span>
                        <span className="text-[10px] font-black">{selectedVehicle.odometerKm > 200000 ? "PRIORITY" : "NORMAL"}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black h-14 rounded-2xl shadow-xl text-[10px] uppercase tracking-[0.2em]"
                    onClick={handleOptimize}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4 text-accent" />}
                    Compute AI Logic
                  </Button>
                </>
              ) : (
                <div className="text-center py-12 text-slate-300 italic text-[10px] font-black uppercase tracking-widest">
                  Signal Required...
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}