
"use client";

import { useState } from "react";
import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Wrench, 
  QrCode, 
  History, 
  AlertTriangle, 
  Activity, 
  Loader2,
  Cpu,
  Zap,
  ShieldCheck,
  Microscope
} from "lucide-react";
import { predictiveMaintenanceAlerts } from "@/ai/flows/predictive-maintenance-alerts";
import type { PredictiveMaintenanceOutput } from "@/ai/flows/predictive-maintenance-alerts";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const partsInventory = [
  { id: "TIR-001", type: "Tire", vehicle: "VEH-101", installDate: "2023-11-12", mileage: "15,200", condition: "Good", health: 85 },
  { id: "BAT-045", type: "Battery", vehicle: "VEH-102", installDate: "2022-05-30", mileage: "42,000", condition: "Fair", health: 42 },
  { id: "TIR-002", type: "Tire", vehicle: "VEH-101", installDate: "2023-11-12", mileage: "15,200", condition: "Good", health: 88 },
];

export default function MaintenancePage() {
  const [prediction, setPrediction] = useState<PredictiveMaintenanceOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const runPrediction = async () => {
    setLoading(true);
    try {
      const result = await predictiveMaintenanceAlerts({
        vehicleId: "VEH-101",
        vehicleMake: "Freightliner",
        vehicleModel: "Cascadia",
        vehicleYear: 2022,
        currentMileage: 85000,
        engineHours: 4200,
        fuelEfficiency: 7.2,
        fuelEfficiencyDeviation: 12,
        lastMaintenanceMileage: 75000,
      });
      setPrediction(result);
      toast({ title: "Neural Diagnostic Complete", description: "Maintenance vector calculated." });
    } catch (error) {
      toast({
        title: "Diagnostic Failed",
        description: "Could not run predictive analytics.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-primary uppercase tracking-tighter">Asset Health Matrix</h1>
            <p className="text-muted-foreground text-sm font-medium">Predictive diagnostics and immutable service records</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="h-16 rounded-[1.5rem] border-slate-200 px-8 font-black text-xs uppercase tracking-widest"><QrCode className="mr-3 h-5 w-5" /> Component Scan</Button>
            <Button onClick={runPrediction} disabled={loading} className="bg-primary hover:bg-primary/90 h-16 rounded-[1.5rem] px-10 font-black text-xs uppercase tracking-widest glow-accent">
              {loading ? <Loader2 className="mr-3 h-5 w-5 animate-spin" /> : <Microscope className="mr-3 h-5 w-5 text-accent" />}
              AI Neural Diagnostic
            </Button>
          </div>
        </div>

        {prediction && (
          <Card className="border-none shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] bg-slate-900 text-white overflow-hidden rounded-[3rem] animate-in slide-in-from-top duration-700">
            <CardHeader className="flex flex-row items-center justify-between p-10 border-b border-white/10">
              <div className="flex items-center gap-6">
                <div className={cn(
                  "p-5 rounded-3xl",
                  prediction.urgency === 'critical' ? "bg-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.4)]" : "bg-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.4)]"
                )}>
                  <AlertTriangle className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-black uppercase tracking-tighter">{prediction.predictedMaintenanceType}</h3>
                  <p className="text-[10px] text-accent font-black tracking-[0.3em] uppercase mt-1">AI Diagnostic Recommendation</p>
                </div>
              </div>
              <Badge variant="outline" className={cn(
                "px-6 py-2 rounded-full border-2 font-black text-[10px] uppercase tracking-widest",
                prediction.urgency === 'critical' ? "border-rose-500 text-rose-500" : "border-amber-500 text-amber-500"
              )}>
                Priority: {prediction.urgency}
              </Badge>
            </CardHeader>
            <CardContent className="p-10 space-y-10">
              <div className="p-8 bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 italic text-xl font-medium leading-relaxed">
                "{prediction.reasoning}"
              </div>
              <div className="p-8 bg-accent/20 rounded-[2.5rem] border border-accent/20 flex items-start gap-6">
                <div className="p-4 bg-accent rounded-2xl">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-accent tracking-[0.3em]">Required Vector Action</span>
                  <p className="text-lg font-bold text-white mt-1">{prediction.recommendedAction}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2 border-none shadow-xl rounded-[3rem] bg-white overflow-hidden">
            <CardHeader className="bg-slate-50/50 p-10 border-b border-slate-100">
              <CardTitle className="text-2xl font-black flex items-center gap-4 text-primary uppercase tracking-tighter">
                <Wrench className="h-7 w-7 text-accent" />
                Component Registry
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50/30">
                  <TableRow>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest px-10 py-6">Serial ID</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest">Type</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest">Health</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest">Usage Vector</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest text-right px-10">Integrity</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {partsInventory.map((part) => (
                    <TableRow key={part.id} className="hover:bg-slate-50 transition-colors group">
                      <TableCell className="px-10 py-6 font-mono font-bold text-primary group-hover:text-accent transition-colors">{part.id}</TableCell>
                      <TableCell className="font-bold text-slate-900">{part.type}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden w-24">
                            <div 
                              className={cn(
                                "h-full rounded-full transition-all duration-1000",
                                part.health > 70 ? "bg-emerald-500" : part.health > 40 ? "bg-amber-500" : "bg-rose-500"
                              )} 
                              style={{ width: `${part.health}%` }} 
                            />
                          </div>
                          <span className="text-[10px] font-black">{part.health}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-xs font-medium text-slate-500">{part.mileage} KM</TableCell>
                      <TableCell className="text-right px-10">
                        <Badge variant="outline" className={cn(
                          "px-3 py-1 font-black text-[9px] uppercase tracking-widest",
                          part.condition === "Good" ? "text-emerald-600 bg-emerald-50 border-emerald-100" : "text-amber-600 bg-amber-50 border-amber-100"
                        )}>
                          {part.condition}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card className="border-none shadow-xl rounded-[3rem] bg-slate-900 text-white">
              <CardHeader className="p-10 border-b border-white/10">
                <CardTitle className="text-xl font-black flex items-center gap-4 uppercase tracking-tighter">
                  <Activity className="h-6 w-6 text-accent" />
                  Health Telemetry
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Engine Reliability</span>
                    <span className="text-2xl font-black text-accent tracking-tighter">94.2%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-accent glow-accent w-[94%]" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Efficiency Index</span>
                    <span className="text-2xl font-black text-rose-500 tracking-tighter">-4.2%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 w-[15%]" />
                  </div>
                </div>

                <div className="pt-6">
                   <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                     <div className="flex items-center gap-3 mb-3">
                        <ShieldCheck className="h-4 w-4 text-emerald-400" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Fleet Integrity</span>
                     </div>
                     <p className="text-xs text-white/70 leading-relaxed font-medium">All monitored assets are within operating safety margins for the next 480 hours.</p>
                   </div>
                </div>
                
                <Button variant="ghost" className="w-full h-14 rounded-2xl border border-white/10 text-[10px] font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all">
                  <History className="mr-3 h-4 w-4" /> Full Service Archive
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
