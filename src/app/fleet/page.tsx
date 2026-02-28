"use client";

import { useState, useEffect, useMemo } from "react";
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
  Wifi,
  Target,
  Clock,
  ChevronRight,
  Filter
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
    const interval = setInterval(load, 5000);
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
      toast({ title: "Route Optimized", description: "The best delivery vector has been calculated." });
    } catch (error) {
      toast({
        title: "Optimization Error",
        description: "Failed to connect to the AI route engine.",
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
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Fleet Monitoring</h1>
            <p className="text-sm text-slate-500 font-medium">Global positioning and route optimization</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" /> Filter Assets
            </Button>
            <Button className="bg-primary text-white gap-2">
              <Activity className="h-4 w-4" /> Asset Report
            </Button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-3 space-y-8">
            {/* Professional Map Canvas (Simulated) */}
            <Card className="border-slate-200 shadow-sm overflow-hidden h-[600px] relative bg-slate-50">
              <div className="absolute inset-0 bg-white/50 pattern-grid-slate-100" />
              
              <div className="relative w-full h-full">
                 <svg viewBox="0 0 800 600" className="w-full h-full opacity-20 pointer-events-none">
                    <path d="M100 200 Q 400 100 700 400" fill="none" stroke="#64748B" strokeWidth="1" strokeDasharray="5,5" />
                    <path d="M50 400 L 750 450" fill="none" stroke="#64748B" strokeWidth="0.5" />
                 </svg>

                 {activeTracking.map((t) => (
                    <div 
                      key={t.id} 
                      className="absolute transition-all duration-[2000ms] cursor-pointer group"
                      style={{ 
                        top: `${(t.gps.lat - 20.8) * 1000 % 100}%`, 
                        left: `${(t.gps.lng - 78.8) * 1000 % 100}%` 
                      }}
                      onClick={() => setSelectedVehicle(vehicles.find(v => v.regNo === t.vehicleReg))}
                    >
                      <div className="relative">
                         <div className={`h-4 w-4 rounded-full border-2 border-white shadow-lg ${t.status === 'Delayed' ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                         
                         <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-white border border-slate-200 p-3 rounded-lg shadow-xl z-50 min-w-[180px]">
                           <div className="flex justify-between items-center mb-1">
                             <p className="text-xs font-bold text-slate-900">{t.vehicleReg}</p>
                             <Badge className="text-[8px] h-4 bg-slate-100 text-slate-600 border-none">{t.status}</Badge>
                           </div>
                           <p className="text-[10px] text-slate-500 font-medium">{Math.round(t.gps.speed)} km/h • {t.drop}</p>
                         </div>
                      </div>
                    </div>
                 ))}
              </div>

              {/* Map Controls */}
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                 <div className="bg-white p-4 rounded-xl shadow-md border border-slate-200 w-64">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="text-xs font-bold text-slate-900">Active Units: {activeTracking.length}</span>
                    </div>
                    <div className="space-y-3">
                       <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                         <span>STABLE DISPATCH</span>
                         <span className="text-slate-900">{activeTracking.filter(t => t.status !== 'Delayed').length}</span>
                       </div>
                       <div className="flex justify-between items-center text-[10px] font-bold text-slate-500">
                         <span>DELAYED/CRITICAL</span>
                         <span className="text-rose-600">{activeTracking.filter(t => t.status === 'Delayed').length}</span>
                       </div>
                    </div>
                 </div>
              </div>
            </Card>

            {optimizationResult && (
              <Card className="border-slate-200 shadow-sm overflow-hidden rounded-2xl animate-in slide-in-from-bottom duration-500">
                <CardHeader className="bg-indigo-600 text-white p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-white/20 rounded-lg">
                        <Sparkles className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg font-bold">Smart Route Recommendation</CardTitle>
                        <p className="text-xs text-indigo-100 font-medium mt-0.5">Calculated by AI Route Engine</p>
                      </div>
                    </div>
                    <Badge className="bg-white text-indigo-600 border-none font-bold">Optimal Path</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 italic text-lg font-medium text-slate-700 leading-relaxed">
                    "{optimizationResult.suggestedRoute}"
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 bg-white border border-slate-200 rounded-xl flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center">
                        <Clock className="h-5 w-5 text-slate-500" />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Estimated Time</p>
                        <p className="text-xl font-bold text-slate-900">{optimizationResult.estimatedTime}</p>
                      </div>
                    </div>
                    <div className="p-5 bg-white border border-slate-200 rounded-xl flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-slate-500" />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Distance</p>
                        <p className="text-xl font-bold text-slate-900">{optimizationResult.estimatedDistance}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            <Card className="border-slate-200 shadow-sm h-fit">
              <CardHeader className="border-b border-slate-100 px-6 py-4">
                <CardTitle className="text-sm font-bold text-slate-900">Live Status Feed</CardTitle>
              </CardHeader>
              <CardContent className="p-4 overflow-y-auto max-h-[300px] custom-scrollbar">
                <div className="space-y-4">
                  {trips.slice(0, 10).map((t, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className={`h-2 w-2 rounded-full mt-1.5 shrink-0 ${t.status === 'Delayed' ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                      <div>
                        <p className="text-[11px] font-bold text-slate-900">{t.vehicleReg} Status Update</p>
                        <p className="text-[10px] text-slate-500">{t.status} @ {Math.round(t.gps.speed)} km/h</p>
                        <p className="text-[9px] text-slate-400 mt-0.5">{new Date().toLocaleTimeString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-100 px-6 py-4">
                <CardTitle className="text-sm font-bold text-slate-900">Selected Asset Details</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {selectedVehicle ? (
                  <>
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Asset ID</span>
                        <span className="text-lg font-bold text-slate-900">{selectedVehicle.regNo}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-white border border-slate-100 rounded-xl">
                          <span className="text-[9px] text-slate-400 font-bold uppercase block mb-1">Status</span>
                          <Badge variant="outline" className={`h-5 text-[9px] border-none ${selectedVehicle.status === 'Active' ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                            {selectedVehicle.status}
                          </Badge>
                        </div>
                        <div className="p-3 bg-white border border-slate-100 rounded-xl">
                          <span className="text-[9px] text-slate-400 font-bold uppercase block mb-1">Distance</span>
                          <span className="text-xs font-bold text-slate-900">{(selectedVehicle.odometerKm / 1000).toFixed(1)}k km</span>
                        </div>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-primary text-white font-bold h-12 rounded-xl transition-all"
                      onClick={handleOptimize}
                      disabled={loading}
                    >
                      {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                      Optimize Route
                    </Button>
                  </>
                ) : (
                  <div className="text-center py-12 text-slate-400 text-xs font-medium italic">
                    Select an asset on the map
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
