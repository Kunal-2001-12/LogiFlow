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
import { Search, Plus, Fuel, ArrowRight, AlertCircle, MapPin, Box } from "lucide-react";
import { logiFlowApi, stateFlow } from "@/lib/logiflow-api";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

export default function OrdersPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const [search, setSearch] = useState("");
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
      <div className="space-y-6 animate-in slide-in-from-bottom duration-500">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="relative w-full md:w-[450px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input 
              className="pl-12 h-14 rounded-2xl border-none bg-white shadow-xl focus:ring-2 focus:ring-accent transition-all text-sm font-medium" 
              placeholder="Search assets, clients, or delivery nodes..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-3 w-full md:w-auto">
             <Button variant="outline" className="h-14 rounded-2xl bg-white border-none shadow-xl px-8 font-bold hover:bg-slate-50">
               Data Export
             </Button>
             <Button className="bg-accent hover:bg-accent/90 text-primary h-14 rounded-2xl px-10 flex-1 md:flex-none font-black shadow-xl shadow-accent/20">
              <Plus className="mr-2 h-6 w-6" /> NEW DISPATCH
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
          <Table>
            <TableHeader className="bg-slate-50/50 border-b border-slate-100">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-black text-[10px] uppercase tracking-[0.2em] py-6 px-8 text-slate-400">Dispatch Details</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Route Vector</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Operational Status</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Assigned Assets</TableHead>
                <TableHead className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">Telemetry Delta</TableHead>
                <TableHead className="text-right font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 px-8">System Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTrips.map((trip) => (
                <TableRow key={trip.id} className="hover:bg-slate-50/30 transition-colors border-slate-50">
                  <TableCell className="py-6 px-8">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                         <Box className="h-6 w-6 text-primary opacity-40" />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-black text-primary tracking-tighter">{trip.id}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">{trip.client}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-slate-900 uppercase">{trip.pickup}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Origin</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-accent" />
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-accent uppercase">{trip.drop}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Destination</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`px-4 py-1.5 font-black text-[10px] uppercase tracking-[0.1em] rounded-full border-none shadow-sm ${getStatusColor(trip.status)}`}>
                      {trip.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-primary tracking-tight">{trip.vehicleReg}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{trip.driverName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-xl text-xs font-black ${trip.actualFuelL > trip.expectedFuelL + 15 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"}`}>
                      <Fuel className="h-4 w-4" />
                      {Math.round(trip.actualFuelL - trip.expectedFuelL)}L
                    </div>
                  </TableCell>
                  <TableCell className="text-right px-8">
                    <div className="flex justify-end gap-2">
                      {stateFlow[trip.status]?.map((next) => (
                        <Button 
                          key={next} 
                          size="sm" 
                          variant="outline" 
                          className="h-10 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest border-slate-100 hover:bg-primary hover:text-white transition-all"
                          onClick={() => handleStatusChange(trip.id, trip.status, next)}
                        >
                          {next}
                        </Button>
                      ))}
                      <Button variant="ghost" size="icon" className="h-10 w-10 text-rose-500 rounded-xl hover:bg-rose-50">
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
    </DashboardLayout>
  );
}