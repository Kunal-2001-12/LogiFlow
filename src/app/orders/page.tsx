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
import { Search, Plus, MapPin, MoreVertical, Fuel, Clock, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";
import { logiFlowApi, stateFlow } from "@/lib/logiflow-api";
import { useToast } from "@/hooks/use-toast";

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
      case "InTransit": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "Delayed": return "bg-rose-100 text-rose-700 border-rose-200";
      case "Draft": return "bg-slate-100 text-slate-700 border-slate-200";
      case "ReadyForPickup": return "bg-blue-100 text-blue-700 border-blue-200";
      case "OutForDelivery": return "bg-amber-100 text-amber-700 border-amber-200";
      case "Delivered": return "bg-indigo-100 text-indigo-700 border-indigo-200";
      default: return "bg-primary/10 text-primary";
    }
  };

  const handleStatusChange = (tripId: string, currentStatus: string, nextStatus: string) => {
    const updated = logiFlowApi.updateTrip(tripId, { status: nextStatus });
    setTrips(updated);
    
    logiFlowApi.logAudit({
      entity: "Trip",
      entityId: tripId,
      actor: "Internal Dispatcher",
      action: `Status Transition: ${currentStatus} → ${nextStatus}`,
      meta: "Automated via LogiSync Console"
    });

    toast({
      title: "Status Updated",
      description: `Trip ${tripId} is now ${nextStatus}.`,
    });
  };

  const createTicket = (trip: any) => {
    logiFlowApi.createTicket({
      tripId: trip.id,
      vehicleId: trip.vehicleId,
      driverId: trip.driverId,
      type: "Breakdown",
      priority: "High",
      remarks: `Issue reported during trip ${trip.id} (${trip.pickup} to ${trip.drop})`
    });
    
    toast({
      title: "Maintenance Ticket Created",
      description: `New breakdown ticket issued for ${trip.vehicleReg}.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              className="pl-10 h-12 rounded-xl border-slate-200 shadow-sm" 
              placeholder="Search by ID, client, vehicle..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
             <Button variant="outline" className="h-12 rounded-xl" onClick={() => {
                const csv = trips.map(t => `${t.id},${t.client},${t.status}`).join('\n');
                navigator.clipboard.writeText(csv);
                toast({ title: "Exported", description: "CSV copied to clipboard." });
             }}>Export CSV</Button>
             <Button className="bg-primary hover:bg-primary/90 h-12 rounded-xl px-8 flex-1 md:flex-none">
              <Plus className="mr-2 h-5 w-5" /> New Dispatch
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border bg-white shadow-lg overflow-hidden border-slate-100">
          <Table>
            <TableHeader className="bg-slate-50/50 border-b">
              <TableRow>
                <TableHead className="font-bold text-xs uppercase tracking-wider py-4">Trip Details</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Route</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Status</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Assets</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Fuel Variance</TableHead>
                <TableHead className="text-right font-bold text-xs uppercase tracking-wider">LogiSync Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTrips.map((trip) => (
                <TableRow key={trip.id} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell className="py-4">
                    <div className="font-code font-bold text-primary">{trip.id}</div>
                    <div className="text-xs font-medium text-muted-foreground">{trip.client}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="px-2 py-1 bg-slate-100 rounded font-bold">{trip.pickup}</div>
                      <ArrowRight className="h-3 w-3 text-muted-foreground" />
                      <div className="px-2 py-1 bg-accent/10 text-primary rounded font-bold">{trip.drop}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`px-3 py-1 font-bold ${getStatusColor(trip.status)}`}>
                      {trip.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs font-bold text-slate-900">{trip.vehicleReg}</div>
                    <div className="text-[10px] text-muted-foreground uppercase">{trip.driverName}</div>
                  </TableCell>
                  <TableCell>
                    <div className={`flex items-center gap-1 text-xs font-black ${trip.actualFuelL > trip.expectedFuelL + 15 ? "text-rose-600" : "text-emerald-600"}`}>
                      <Fuel className="h-4 w-4" />
                      {Math.round(trip.actualFuelL - trip.expectedFuelL)}L
                    </div>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    {stateFlow[trip.status]?.map((next) => (
                      <Button 
                        key={next} 
                        size="sm" 
                        variant="outline" 
                        className="h-8 rounded-lg text-[10px] font-bold uppercase tracking-tight hover:bg-primary hover:text-white"
                        onClick={() => handleStatusChange(trip.id, trip.status, next)}
                      >
                        {next}
                      </Button>
                    ))}
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-rose-500" onClick={() => createTicket(trip)}>
                      <AlertCircle className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  );
}
