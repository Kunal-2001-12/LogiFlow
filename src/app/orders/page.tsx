"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../dashboard/layout";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Plus, 
  Fuel, 
  ArrowRight, 
  AlertCircle, 
  MapPin, 
  Box, 
  Sparkles,
  Loader2,
  CheckCircle2
} from "lucide-react";
import { logiFlowApi, stateFlow } from "@/lib/logiflow-api";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { smartDispatchSuggestion, type SmartDispatchOutput } from "@/ai/flows/smart-dispatch-suggestion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

export default function OrdersPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [dispatchResult, setDispatchResult] = useState<SmartDispatchOutput | null>(null);
  const [showAiDialog, setShowAiDialog] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    logiFlowApi.ensureSeed();
    setTrips(logiFlowApi.getTrips());
  }, []);

  const filteredTrips = trips.filter(t => 
    [t.id, t.client, t.vehicleReg, t.pickup, t.drop].some(v => 
      v?.toLowerCase().includes(search.toLowerCase())
    )
  );

  const handleSmartDispatch = async () => {
    setAiLoading(true);
    try {
      const vehicles = logiFlowApi.getVehicles().slice(0, 5);
      const drivers = logiFlowApi.getDrivers().slice(0, 5);
      
      const result = await smartDispatchSuggestion({
        pickupLocation: "Nagpur Hub",
        dropLocation: "Mumbai Port",
        cargoType: "Industrial Steel",
        weightTons: 25.5,
        availableVehicles: vehicles,
        availableDrivers: drivers
      });
      
      setDispatchResult(result);
      setShowAiDialog(true);
    } catch (error) {
      toast({
        title: "AI Analysis Busy",
        description: "Could not generate dispatch suggestion at this time.",
        variant: "destructive"
      });
    } finally {
      setAiLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "InTransit": return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Delayed": return "bg-rose-50 text-rose-700 border-rose-100";
      case "Draft": return "bg-slate-50 text-slate-700 border-slate-100";
      case "ReadyForPickup": return "bg-blue-50 text-blue-700 border-blue-100";
      case "Delivered": return "bg-indigo-50 text-indigo-700 border-indigo-100";
      default: return "bg-slate-50 text-slate-500 border-slate-100";
    }
  };

  const handleStatusChange = (tripId: string, currentStatus: string, nextStatus: string) => {
    const updated = logiFlowApi.updateTrip(tripId, { status: nextStatus });
    setTrips(updated);
    
    logiFlowApi.logAudit({
      entity: "Trip",
      entityId: tripId,
      actor: "Command Hub Dispatcher",
      action: `Status Vector Change: ${currentStatus} → ${nextStatus}`,
      meta: "Manual override verified"
    });

    toast({
      title: "System Update Complete",
      description: `Trip ${tripId} vector shifted to ${nextStatus}.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in slide-in-from-bottom duration-700">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="relative w-full md:w-[450px]">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input 
              className="pl-14 h-16 rounded-3xl border-none glass-card focus:ring-2 focus:ring-accent transition-all text-sm font-bold placeholder:text-slate-400" 
              placeholder="Search assets, clients, or delivery nodes..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
             <Button 
                variant="outline" 
                className="h-16 rounded-3xl bg-white border-slate-200 shadow-lg px-8 font-black text-xs uppercase tracking-widest hover:bg-slate-50 flex items-center gap-2"
                onClick={handleSmartDispatch}
                disabled={aiLoading}
              >
                {aiLoading ? <Loader2 className="h-5 w-5 animate-spin text-accent" /> : <Sparkles className="h-5 w-5 text-accent" />}
                AI DISPATCH
             </Button>
             <Button className="bg-primary hover:bg-primary/90 text-white h-16 rounded-3xl px-12 flex-1 md:flex-none font-black text-xs uppercase tracking-widest shadow-2xl shadow-primary/30 glow-accent">
              <Plus className="mr-3 h-6 w-6" /> NEW DISPATCH
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-[0_32px_64px_-12px_rgba(0,0,0,0.12)] rounded-[3rem] overflow-hidden bg-white/80 backdrop-blur-xl border border-white/50">
          <Table>
            <TableHeader className="bg-slate-50/80 border-b border-slate-100">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-black text-[10px] uppercase tracking-[0.3em] py-8 px-10 text-slate-400">Dispatch Details</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-400">Route Vector</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-400">Operational Status</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-400">Assigned Assets</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-400">Telemetry Delta</TableHead>
                <TableHead className="text-right font-black text-[10px] uppercase tracking-[0.3em] text-slate-400 px-10">System Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTrips.map((trip) => (
                <TableRow key={trip.id} className="hover:bg-accent/5 transition-all duration-300 border-slate-50 group">
                  <TableCell className="py-8 px-10">
                    <div className="flex items-center gap-5">
                      <div className="h-14 w-14 glass-card rounded-[1.5rem] flex items-center justify-center group-hover:scale-110 transition-transform">
                         <Box className="h-7 w-7 text-primary opacity-60" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-black text-primary text-base tracking-tighter">{trip.id}</span>
                        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{trip.client}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-slate-900 uppercase tracking-tight">{trip.pickup}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Origin</span>
                      </div>
                      <div className="h-px w-8 bg-slate-200 relative">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2">
                          <ArrowRight className="h-3 w-3 text-accent" />
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-accent uppercase tracking-tight">{trip.drop}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dest</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`px-5 py-2 font-black text-[10px] uppercase tracking-[0.15em] rounded-full border-none shadow-sm ${getStatusColor(trip.status)}`}>
                      {trip.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                        <span className="text-sm font-black text-primary tracking-tight">{trip.vehicleReg}</span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{trip.driverName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-[11px] font-black shadow-inner ${trip.actualFuelL > trip.expectedFuelL + 15 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"}`}>
                      <Fuel className="h-4 w-4" />
                      {Math.round(trip.actualFuelL - trip.expectedFuelL)} L
                    </div>
                  </TableCell>
                  <TableCell className="text-right px-10">
                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      {stateFlow[trip.status]?.map((next) => (
                        <Button 
                          key={next} 
                          size="sm" 
                          variant="outline" 
                          className="h-10 px-5 rounded-2xl text-[10px] font-black uppercase tracking-widest border-slate-100 hover:bg-accent hover:text-primary transition-all shadow-sm"
                          onClick={() => handleStatusChange(trip.id, trip.status, next)}
                        >
                          {next}
                        </Button>
                      ))}
                      <Button variant="ghost" size="icon" className="h-10 w-10 text-rose-500 rounded-2xl hover:bg-rose-50">
                        <AlertCircle className="h-5 w-5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      <Dialog open={showAiDialog} onOpenChange={setShowAiDialog}>
        <DialogContent className="max-w-2xl rounded-[3rem] p-10 overflow-hidden border-none shadow-3xl bg-primary text-white">
          <div className="absolute -top-24 -right-24 h-64 w-64 bg-accent/20 rounded-full blur-3xl" />
          <DialogHeader className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-accent rounded-[1.5rem] glow-accent">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <div>
                <DialogTitle className="text-3xl font-black uppercase tracking-tighter">AI Dispatch Match</DialogTitle>
                <DialogDescription className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">Optimization Engine v9.2</DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {dispatchResult && (
            <div className="space-y-8 relative z-10">
              <div className="p-8 bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 italic text-xl font-medium leading-relaxed">
                "{dispatchResult.reasoning}"
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-accent block mb-2">Assigned Vehicle</span>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-accent/20 rounded-xl flex items-center justify-center">
                      <Box className="h-5 w-5 text-accent" />
                    </div>
                    <span className="text-2xl font-black">{dispatchResult.recommendedVehicleId}</span>
                  </div>
                </div>
                <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-accent block mb-2">Assigned Driver</span>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-accent/20 rounded-xl flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-accent" />
                    </div>
                    <span className="text-2xl font-black">{dispatchResult.recommendedDriverId}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-8 bg-accent rounded-[2rem] text-primary">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest block mb-1">Efficiency Score</span>
                  <span className="text-5xl font-black tracking-tighter">{dispatchResult.estimatedEfficiencyScore}%</span>
                </div>
                <Button className="bg-primary text-white h-16 px-10 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary/90">
                  CONFIRM DISPATCH
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}