"use client";

import { useEffect, useState, useMemo } from "react";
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
  CheckCircle2,
  Filter,
  MoreVertical,
  Download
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

  const filteredTrips = useMemo(() => 
    trips.filter(t => 
      [t.id, t.client, t.vehicleReg, t.pickup, t.drop].some(v => 
        v?.toLowerCase().includes(search.toLowerCase())
      )
    ), [trips, search]);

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

  const handleStatusChange = (tripId: string, currentStatus: string, nextStatus: string) => {
    const updated = logiFlowApi.updateTrip(tripId, { status: nextStatus });
    setTrips(updated);
    
    logiFlowApi.logAudit({
      entity: "Trip",
      entityId: tripId,
      actor: "Command Hub Dispatcher",
      action: `Status Shift: ${currentStatus} → ${nextStatus}`,
      meta: "Manual override verified"
    });

    toast({
      title: "Operation Synced",
      description: `Trip ${tripId} status moved to ${nextStatus}.`,
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <Badge variant="outline" className="bg-indigo-50 text-primary border-indigo-100 font-bold px-3 py-1 mb-2">
            Operations Center
          </Badge>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Active Dispatches</h1>
          <p className="text-slate-500 font-medium">Managing {filteredTrips.length} real-time logistics vectors</p>
        </div>
        <div className="flex items-center gap-3">
           <Button 
              variant="outline" 
              className="h-12 rounded-xl px-6 font-bold flex items-center gap-2 hover:bg-white hover:shadow-md transition-all"
              onClick={handleSmartDispatch}
              disabled={aiLoading}
            >
              {aiLoading ? <Loader2 className="h-4 w-4 animate-spin text-primary" /> : <Sparkles className="h-4 w-4 text-primary" />}
              Smart Suggest
           </Button>
           <Button className="bg-primary hover:bg-primary/90 text-white h-12 rounded-xl px-8 font-bold shadow-lg shadow-primary/20 flex items-center gap-2">
            <Plus className="h-5 w-5" /> New Order
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-xl shadow-slate-200/50 rounded-[2rem] bg-white overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              className="pl-10 h-11 bg-slate-50 border-none rounded-xl focus-visible:ring-primary/20" 
              placeholder="Filter by ID, client or asset..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="rounded-xl h-11 gap-2 font-bold text-slate-600">
              <Filter className="h-4 w-4" /> Filters
            </Button>
            <Button variant="ghost" className="rounded-xl h-11 gap-2 font-bold text-slate-600">
              <Download className="h-4 w-4" /> Export
            </Button>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="py-6 px-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Dispatch Details</TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Route Vector</TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Operational Status</TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Asset Cluster</TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 text-right px-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTrips.map((trip) => (
              <TableRow key={trip.id} className="group transition-all hover:bg-slate-50/50 border-slate-50">
                <TableCell className="py-6 px-8">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Box className="h-6 w-6 text-slate-400" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-slate-900 leading-none mb-1">{trip.id}</span>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{trip.client}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-slate-900 uppercase">{trip.pickup}</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase">Origin</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-primary opacity-50" />
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-primary uppercase">{trip.drop}</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase">Dest</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={cn(
                    "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-none shadow-sm",
                    trip.status === "InTransit" ? "bg-emerald-500 text-white" :
                    trip.status === "Delayed" ? "bg-rose-500 text-white animate-pulse-soft" :
                    "bg-slate-100 text-slate-600"
                  )}>
                    {trip.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-slate-900 tracking-tight">{trip.vehicleReg}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{trip.driverName}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right px-8">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {stateFlow[trip.status]?.map((next) => (
                      <Button 
                        key={next} 
                        size="sm" 
                        variant="secondary" 
                        className="h-8 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest"
                        onClick={() => handleStatusChange(trip.id, trip.status, next)}
                      >
                        {next}
                      </Button>
                    ))}
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl text-slate-400 hover:text-slate-900">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={showAiDialog} onOpenChange={setShowAiDialog}>
        <DialogContent className="max-w-2xl rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl bg-white">
          <div className="h-32 bg-primary relative flex items-center px-10">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80" />
            <div className="relative z-10 flex items-center gap-4">
              <div className="h-14 w-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <div className="text-white">
                <DialogTitle className="text-2xl font-black uppercase tracking-tighter">AI Logic Match</DialogTitle>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-70">Logistics Optimization Engine</p>
              </div>
            </div>
          </div>

          {dispatchResult && (
            <div className="p-10 space-y-8">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 italic text-lg font-medium text-slate-700 leading-relaxed shadow-inner">
                "{dispatchResult.reasoning}"
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-3">Asset Assigned</span>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-indigo-50 rounded-xl flex items-center justify-center">
                      <Truck className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-xl font-black text-slate-900">{dispatchResult.recommendedVehicleId}</span>
                  </div>
                </div>
                <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-3">Driver Vetted</span>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-indigo-50 rounded-xl flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-xl font-black text-slate-900">{dispatchResult.recommendedDriverId}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-8 bg-slate-900 rounded-[2rem] text-white">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary block">Match Confidence</span>
                  <span className="text-5xl font-black tracking-tighter">{dispatchResult.estimatedEfficiencyScore}%</span>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-white h-16 px-10 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-primary/20">
                  Accept Recommendation
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
