
"use client";

import { useState } from "react";
import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, TrendingUp, AlertCircle, Sparkles, Loader2 } from "lucide-react";
import { routeOptimizationSuggestions } from "@/ai/flows/route-optimization-suggestions";
import type { RouteOptimizationSuggestionsOutput } from "@/ai/flows/route-optimization-suggestions";
import { useToast } from "@/hooks/use-toast";

const fleetData = [
  { id: "VEH-101", driver: "John Doe", location: "Near Seattle", status: "Active", fuel: "75%", speed: "65 mph" },
  { id: "VEH-102", driver: "Sarah Connor", location: "Boise, ID", status: "Active", fuel: "40%", speed: "70 mph" },
  { id: "VEH-103", driver: "Mike Ross", location: "Salt Lake City", status: "Idle", fuel: "90%", speed: "0 mph" },
];

export default function FleetPage() {
  const [selectedVehicle, setSelectedVehicle] = useState(fleetData[0]);
  const [optimizationResult, setOptimizationResult] = useState<RouteOptimizationSuggestionsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleOptimize = async () => {
    setLoading(true);
    try {
      const result = await routeOptimizationSuggestions({
        origin: selectedVehicle.location,
        destination: "Los Angeles, CA",
        vehicleProfile: "Heavy truck, refrigerated cargo",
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

  return (
    <DashboardLayout>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card className="border-none shadow-md overflow-hidden min-h-[500px] relative bg-slate-200">
            {/* Mock Map UI */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-muted-foreground flex flex-col items-center gap-2">
                <MapPin className="h-10 w-10 text-primary animate-bounce" />
                <span className="font-semibold">Interactive Fleet Map</span>
                <span className="text-xs">Real-time GPS Tracking View</span>
              </div>
            </div>
            
            <div className="absolute top-4 left-4 space-y-2">
              {fleetData.map((v) => (
                <Button 
                  key={v.id} 
                  variant={selectedVehicle.id === v.id ? "default" : "secondary"}
                  className="w-full justify-start gap-2 shadow-sm"
                  onClick={() => setSelectedVehicle(v)}
                >
                  <Navigation className="h-4 w-4" />
                  {v.id} - {v.driver}
                </Button>
              ))}
            </div>
          </Card>

          {optimizationResult && (
            <Card className="border-none shadow-lg bg-primary text-primary-foreground overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-accent" />
                  AI Suggested Route
                </CardTitle>
                <Badge variant="secondary" className="bg-accent text-primary">Optimized</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-white/10 rounded-lg">
                  <p className="text-sm italic">{optimizationResult.suggestedRoute}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-white/60 block">Est. Time</span>
                    <span className="font-bold">{optimizationResult.estimatedTime}</span>
                  </div>
                  <div>
                    <span className="text-white/60 block">Est. Distance</span>
                    <span className="font-bold">{optimizationResult.estimatedDistance}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="text-sm font-semibold">Key Considerations:</span>
                  <ul className="text-xs space-y-1 list-disc list-inside text-white/80">
                    {optimizationResult.considerations.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
                {optimizationResult.warning && (
                  <div className="flex items-center gap-2 p-2 bg-destructive/20 text-destructive-foreground rounded text-xs">
                    <AlertCircle className="h-4 w-4" />
                    {optimizationResult.warning}
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Vehicle Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-muted-foreground">ID</span>
                <span className="text-sm font-code font-bold">{selectedVehicle.id}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-muted-foreground">Driver</span>
                <span className="text-sm font-medium">{selectedVehicle.driver}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge variant="outline" className="text-accent border-accent">{selectedVehicle.status}</Badge>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-muted-foreground">Fuel</span>
                <span className="text-sm font-medium">{selectedVehicle.fuel}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-sm text-muted-foreground">Speed</span>
                <span className="text-sm font-medium text-primary">{selectedVehicle.speed}</span>
              </div>
              
              <Button 
                className="w-full bg-accent hover:bg-accent/90 text-primary font-bold mt-4"
                onClick={handleOptimize}
                disabled={loading}
              >
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Optimize Route
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Compliance & Deviations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                <div className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-xs font-medium">Route compliance: 98.4%</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-destructive/10 rounded-lg">
                <div className="h-2 w-2 rounded-full bg-destructive" />
                <span className="text-xs font-medium text-destructive">1 Deviation detected (VEH-102)</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
