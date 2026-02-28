"use client";

import { useState, useEffect, useMemo } from "react";
import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, TrendingUp, AlertCircle, Sparkles, Loader2, Truck, Activity } from "lucide-react";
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
        destination: "Central Distribution Hub",
        vehicleProfile: `${selectedVehicle.type}, ${selectedVehicle.make}`,
      });
      setOptimizationResult(result);
    } catch (error) {
      toast({
        title: "Optimization Failed",
        description: "Could not generate route suggestions at this time.",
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
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card className="border-none shadow-lg overflow-hidden min-h-[550px] relative bg-slate-900 rounded-2xl border-4 border-slate-800">
            {/* SVG Simulation Map */}
            <div className="absolute inset-0">
               <svg viewBox="0 0 800 550" className="w-full h-full opacity-40">
                  <path d="M0 100 Q 200 50, 400 150 T 800 100" fill="none" stroke="#1e293b" strokeWidth="40" />
                  <path d="M100 0 Q 150 200, 50 400 T 150 550" fill="none" stroke="#1e293b" strokeWidth="40" />
                  <path d="M0 400 Q 300 350, 600 450 T 800 400" fill="none" stroke="#1e293b" strokeWidth="40" />
               </svg>
               {activeTracking.map((t, i) => (
                  <div 
                    key={t.id} 
                    className="absolute transition-all duration-3000 ease-linear"
                    style={{ 
                      top: `${(t.gps.lat - 20.8) * 1000 % 100}%`, 
                      left: `${(t.gps.lng - 78.8) * 1000 % 100}%` 
                    }}
                  >
                    <div className="relative group cursor-pointer" onClick={() => setSelectedVehicle(vehicles.find(v => v.regNo === t.vehicleReg))}>
                       <div className={`h-4 w-4 rounded-full border-2 border-white animate-pulse ${t.status === 'Delayed' ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                       <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-white text-primary p-2 rounded-lg shadow-xl text-[10px] font-black whitespace-nowrap z-50">
                         {t.vehicleReg} • {Math.round(t.gps.speed)} km/h
                       </div>
                    </div>
                  </div>
               ))}
            </div>
            
            <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
               <h3 className="text-white font-black text-xs uppercase tracking-widest mb-3">Live Fleet Status</h3>
               <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-bold">
                    <div className="h-2 w-2 rounded-full bg-emerald-400" />
                    {activeTracking.filter(t => t.status !== 'Delayed').length} Normal Flow
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-rose-400 font-bold">
                    <div className="h-2 w-2 rounded-full bg-rose-400" />
                    {activeTracking.filter(t => t.status === 'Delayed').length} Critical Delays
                  </div>
               </div>
            </div>

            <div className="absolute bottom-6 right-6 flex gap-2">
                <Button className="bg-accent hover:bg-accent/90 text-primary font-black rounded-xl">
                   <Activity className="mr-2 h-4 w-4" /> Toggle Grid
                </Button>
            </div>
          </Card>

          {optimizationResult && (
            <Card className="border-none shadow-2xl bg-primary text-primary-foreground overflow-hidden rounded-2xl animate-in slide-in-from-bottom duration-500">
              <CardHeader className="flex flex-row items-center justify-between border-b border-white/10 pb-4">
                <CardTitle className="flex items-center gap-3">
                  <div className="bg-accent p-2 rounded-lg">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black">AI Route Optimization</h3>
                    <p className="text-[10px] text-white/60 font-medium">LogiFlow Intelligence v4.2</p>
                  </div>
                </CardTitle>
                <Badge variant="secondary" className="bg-accent text-primary font-bold">OPTIMIZED</Badge>
              </CardHeader>
              <CardContent className="py-6 space-y-6">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10 italic text-sm leading-relaxed">
                  "{optimizationResult.suggestedRoute}"
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <span className="text-[10px] text-white/40 block font-bold uppercase mb-1">Estimated Travel Time</span>
                    <span className="text-xl font-black text-accent">{optimizationResult.estimatedTime}</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <span className="text-[10px] text-white/40 block font-bold uppercase mb-1">Estimated Distance</span>
                    <span className="text-xl font-black text-accent">{optimizationResult.estimatedDistance}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <span className="text-xs font-black uppercase tracking-widest text-white/60">Risk Analysis:</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {optimizationResult.considerations.map((c, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs bg-white/5 p-2 rounded-lg text-white/80">
                         <div className="h-1 w-1 rounded-full bg-accent" />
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
          <Card className="border-none shadow-lg rounded-2xl bg-white overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-100">
              <CardTitle className="text-lg font-black text-primary uppercase tracking-tighter">Asset Telemetry</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {selectedVehicle ? (
                <>
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl">
                    <span className="text-xs text-muted-foreground font-bold">REGISTRATION</span>
                    <span className="text-sm font-black text-primary">{selectedVehicle.regNo}</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl">
                    <span className="text-xs text-muted-foreground font-bold">CURRENT STATUS</span>
                    <Badge variant="outline" className={`font-bold ${selectedVehicle.status === 'Active' ? 'text-emerald-600 border-emerald-200 bg-emerald-50' : 'text-rose-600 border-rose-200 bg-rose-50'}`}>
                      {selectedVehicle.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl">
                    <span className="text-xs text-muted-foreground font-bold">ODOMETER</span>
                    <span className="text-sm font-black">{selectedVehicle.odometerKm.toLocaleString()} KM</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl">
                    <span className="text-xs text-muted-foreground font-bold">CURRENT NODE</span>
                    <span className="text-sm font-black text-accent">{selectedVehicle.location}</span>
                  </div>
                  
                  <Button 
                    className="w-full bg-accent hover:bg-accent/90 text-primary font-black h-12 rounded-xl mt-4 shadow-lg shadow-accent/20"
                    onClick={handleOptimize}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Sparkles className="mr-2 h-5 w-5" />}
                    AI ANALYZE & OPTIMIZE
                  </Button>
                </>
              ) : (
                <div className="text-center py-20 text-muted-foreground italic text-sm">Select a vehicle from the map.</div>
              )}
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg rounded-2xl bg-white p-6">
            <CardHeader className="p-0 mb-4">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                 <AlertCircle className="h-4 w-4 text-rose-500" />
                 Operational Exceptions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-3">
              <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-emerald-800">Fleet compliance: 99.1%</span>
              </div>
              {trips.filter(t => t.status === 'Delayed').map(t => (
                <div key={t.id} className="flex items-center gap-3 p-4 bg-rose-50 rounded-xl border border-rose-100">
                  <AlertCircle className="h-4 w-4 text-rose-500" />
                  <span className="text-xs font-bold text-rose-800">DELAYED: {t.vehicleReg}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
