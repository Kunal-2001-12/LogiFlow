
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
import { Search, Plus, MapPin, MoreVertical, Fuel } from "lucide-react";
import { logiFlowApi } from "@/lib/logiflow-api";

export default function OrdersPage() {
  const [trips, setTrips] = useState<any[]>([]);
  const [search, setSearch] = useState("");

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
      case "InTransit": return "bg-emerald-100 text-emerald-700";
      case "Delayed": return "bg-rose-100 text-rose-700";
      case "Draft": return "bg-slate-100 text-slate-700";
      default: return "bg-primary/10 text-primary";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              className="pl-10" 
              placeholder="Search by ID, client, vehicle..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button className="bg-primary hover:bg-primary/90 w-full md:w-auto">
            <Plus className="mr-2 h-4 w-4" /> New Dispatch
          </Button>
        </div>

        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Trip ID</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Fuel Variance</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTrips.map((trip) => (
                <TableRow key={trip.id}>
                  <TableCell className="font-code font-semibold">{trip.id}</TableCell>
                  <TableCell className="font-medium">{trip.client}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-xs">
                      <span className="font-bold">{trip.pickup}</span>
                      <span className="text-muted-foreground">→</span>
                      <span className="font-bold">{trip.drop}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(trip.status)}>
                      {trip.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs font-bold">{trip.vehicleReg}</div>
                  </TableCell>
                  <TableCell>
                    <div className={`flex items-center gap-1 text-xs font-bold ${trip.actualFuelL > trip.expectedFuelL ? "text-destructive" : "text-emerald-600"}`}>
                      <Fuel className="h-3 w-3" />
                      {trip.actualFuelL - trip.expectedFuelL > 0 ? "+" : ""}{trip.actualFuelL - trip.expectedFuelL}L
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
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
