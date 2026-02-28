"use client";

import { useState, useEffect, useMemo } from "react";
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
  Wifi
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
  const { toast } = useToast();

  useEffect(() => {
    logiFlowApi.ensureSeed();
    const load = () => {
      const t = logiFlowApi.getTrips();
      const v = logiFlowApi.getVehicles();
      setTrips(t);
      setVehicles(v);
      if (!selectedVehicle && v.length > 0) setSelectedVehicle(v[0]);
    };
    load();
    const interval = setInterval(load, 3000);
    return () => clearInterval(interval);
  }, []);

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
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-2xl overflow-hidden min-h-[600px] relative bg-[#0B1215] rounded-3xl border-4 border-slate-900 command-center-grid">
            {/* SVG Radar Simulation Map */}
            <div className="absolute inset-0">
               <svg viewBox="0 0 800 600" className="w-full h-full opacity-20">
                  <circle cx="400" cy="300" r="100" fill="none" stroke="#4ECDC4" strokeWidth="1" strokeDasharray="5,5" />
                  <circle cx="400" cy="300" r="200" fill="none" stroke="#4ECDC4" strokeWidth="1" strokeDasharray="5,5" />
                  <circle cx="400" cy="300" r="300" fill="none" stroke="#4ECDC4" strokeWidth="1" strokeDasharray="5,5" />
                  <line x1="400" y1="0" x2="400" y2="600" stroke="#4ECDC4" strokeWidth="0.5" />
                  <line x1="0" y1="300" x2="800" y2="300" stroke="#4ECDC4" strokeWidth="0.5" />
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
                       <div className={`h-4 w-4 rounded-full border-2 border-white animate-pulse shadow-[0_0_15px_rgba(255,255,255,0.5)] ${t.status === 'Delayed' ? 'bg-rose-500 shadow-rose-500/50' : 'bg-accent shadow-accent/50'}`} />
                       <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block bg-white text-primary p-3 rounded-2xl shadow-2xl text-[10px] font-black whitespace-nowrap z-50 ring-1 ring-slate-100">
                         <div className="flex items-center gap-2 mb-1">
                            <span className="h-2 w-2 rounded-full bg-accent" />
                            {t.vehicleReg}
                         </div>
                         <div className="text-slate-400">VELOCITY: {Math.round(t.gps.speed)} km/h</div>
                       </div>
                    </div>
                  </div>
               ))}
            </div>
            
            <div className="absolute top-6 left-6 flex flex-col gap-3">
               <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-2xl">
                  <h3 className="text-white font-black text-[10px] uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Wifi className="h-3 w-3 text-accent animate-pulse" />
                    Live Asset Stream
                  </h3>
                  <div className="space-y-2">
                     <div className="flex items-center gap-3 text-xs text-white font-bold">
                       <div className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_#4ECDC4]" />
                       {activeTracking.filter(t => t.status !== 'Delayed').length} NOMINAL
                     </div>
                     <div className="flex items-center gap-3 text-xs text-white font-bold">
                       <div className="h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_8px_#FF6B6B]" />
                       {activeTracking.filter(t => t.status === 'Delayed').length} EXCEPTION
                     </div>
                  </div>
               </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/10">
                <Button variant="ghost" className="text-white hover:bg-white/10 rounded-xl h-12 px-6 font-bold">
                   <Crosshair className="mr-2 h-4 w-4" /> Focus Center
                </Button>
                <Button className="bg-accent hover:bg-accent/90 text-primary font-black rounded-xl h-12 px-8">
                   <Navigation className="mr-2 h-4 w-4" /> Deploy Map Layer
                </Button>
            </div>
          </Card>

          {optimizationResult && (
            <Card className="border-none shadow-2xl bg-[#1A535C] text-white overflow-hidden rounded-[2.5rem] animate-in slide-in-from-bottom duration-700">
              <CardHeader className="flex flex-row items-center justify-between border-b border-white/10 p-8">
                <CardTitle className="flex items-center gap-4">
                  <div className="bg-accent p-3 rounded-2xl shadow-[0_0_20px_rgba(78,205,196,0.3)]">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tight uppercase">AI Optimization Layer</h3>
                    <p className="text-[10px] text-accent font-black tracking-[0.2em] uppercase mt-1">LogiSync Intelligence v9.0</p>
                  </div>
                </CardTitle>
                <Badge className="bg-accent text-primary font-black px-4 py-1">OPTIMIZED CORE</Badge>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="p-6 bg-white/5 rounded-3xl border border-white/10 italic text-lg font-medium leading-relaxed">
                  "{optimizationResult.suggestedRoute}"
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex flex-col gap-1">
                    <span className="text-[10px] text-accent block font-black uppercase tracking-widest">Est. Travel Duration</span>
                    <span className="text-3xl font-black">{optimizationResult.estimatedTime}</span>
                  </div>
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex flex-col gap-1">
                    <span className="text-[10px] text-accent block font-black uppercase tracking-widest">Digital Distance</span>
                    <span className="text-3xl font-black">{optimizationResult.estimatedDistance}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <span className="text-xs font-black uppercase tracking-[0.3em] text-white/40">Vector Analysis:</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {optimizationResult.considerations.map((c, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm bg-white/5 p-4 rounded-2xl text-white/90 border border-white/5">
                         <div className="h-2 w-2 rounded-full bg-accent" />
                         {c}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden">
            <CardHeader className="bg-slate-50/50 p-8 border-b border-slate-100">
              <CardTitle className="text-xl font-black text-primary uppercase tracking-tighter flex items-center gap-2">
                <Activity className="h-6 w-6 text-accent" />
                Asset Telemetry
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              {selectedVehicle ? (
                <>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                      <span className="text-xs text-muted-foreground font-black uppercase tracking-widest">ID / REG</span>
                      <span className="text-lg font-black text-primary tracking-tight">{selectedVehicle.regNo}</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                      <span className="text-xs text-muted-foreground font-black uppercase tracking-widest">OPERATIONAL</span>
                      <Badge variant="outline" className={`font-black h-8 px-4 text-[10px] uppercase tracking-widest ${selectedVehicle.status === 'Active' ? 'text-emerald-600 border-emerald-200 bg-emerald-50' : 'text-rose-600 border-rose-200 bg-rose-50'}`}>
                        {selectedVehicle.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                      <span className="text-xs text-muted-foreground font-black uppercase tracking-widest">ODOMETER</span>
                      <span className="text-lg font-black">{selectedVehicle.odometerKm.toLocaleString()} KM</span>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full bg-accent hover:bg-accent/90 text-primary font-black h-16 rounded-[1.5rem] mt-6 shadow-2xl shadow-accent/20 text-lg uppercase tracking-tighter"
                    onClick={handleOptimize}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="mr-3 h-6 w-6 animate-spin" /> : <Sparkles className="mr-3 h-6 w-6" />}
                    AI System Analytics
                  </Button>
                </>
              ) : (
                <div className="text-center py-20 text-muted-foreground italic text-sm font-medium">Select an asset from the stream.</div>
              )}
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl rounded-[2.5rem] bg-white p-8">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-xs font-black uppercase tracking-[0.3em] text-primary flex items-center gap-3">
                 <AlertCircle className="h-4 w-4 text-rose-500" />
                 System Exceptions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
              {trips.filter(t => t.status === 'Delayed').length === 0 ? (
                <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100 flex items-center gap-4">
                  <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-black text-emerald-800 uppercase">All systems nominal</span>
                </div>
              ) : (
                trips.filter(t => t.status === 'Delayed').map(t => (
                  <div key={t.id} className="flex items-center gap-4 p-5 bg-rose-50 rounded-3xl border border-rose-100 animate-in fade-in slide-in-from-right duration-500">
                    <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                       <AlertCircle className="h-6 w-6 text-rose-500" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-rose-900 uppercase">{t.vehicleReg}</span>
                      <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">Critical Delay</span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}