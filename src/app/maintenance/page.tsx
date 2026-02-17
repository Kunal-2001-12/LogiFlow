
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
  Zap
} from "lucide-react";
import { predictiveMaintenanceAlerts } from "@/ai/flows/predictive-maintenance-alerts";
import type { PredictiveMaintenanceOutput } from "@/ai/flows/predictive-maintenance-alerts";
import { useToast } from "@/hooks/use-toast";

const partsInventory = [
  { id: "TIR-001", type: "Tire", vehicle: "VEH-101", installDate: "2023-11-12", mileage: "15,200", condition: "Good" },
  { id: "BAT-045", type: "Battery", vehicle: "VEH-102", installDate: "2022-05-30", mileage: "42,000", condition: "Fair" },
  { id: "TIR-002", type: "Tire", vehicle: "VEH-101", installDate: "2023-11-12", mileage: "15,200", condition: "Good" },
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
    } catch (error) {
      toast({
        title: "Prediction Error",
        description: "Could not run predictive analytics.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">Maintenance Lifecycle</h1>
            <p className="text-muted-foreground text-sm">Predictive alerts and asset tracking</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline"><QrCode className="mr-2 h-4 w-4" /> Scan Component</Button>
            <Button onClick={runPrediction} disabled={loading} className="bg-primary">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Cpu className="mr-2 h-4 w-4" />}
              AI Predict Maintenance
            </Button>
          </div>
        </div>

        {prediction && (
          <Card className="border-none shadow-lg bg-white border-l-4 border-l-accent">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="space-y-1">
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className={cn(
                    "h-5 w-5",
                    prediction.urgency === 'critical' ? "text-destructive" : "text-yellow-500"
                  )} />
                  {prediction.predictedMaintenanceType} Recommendation
                </CardTitle>
                <CardDescription>AI-generated prediction based on real-time vehicle metrics</CardDescription>
              </div>
              <Badge variant={prediction.needsMaintenance ? "destructive" : "secondary"}>
                Urgency: {prediction.urgency}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm font-medium">{prediction.reasoning}</p>
              <div className="p-4 bg-accent/10 rounded-lg flex items-start gap-3">
                <Zap className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase text-accent tracking-wider">Recommended Action</span>
                  <p className="text-sm">{prediction.recommendedAction}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2 border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Component Inventory (Tires & Batteries)</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Serial ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Vehicle</TableHead>
                    <TableHead>Usage (mi)</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {partsInventory.map((part) => (
                    <TableRow key={part.id}>
                      <TableCell className="font-code font-semibold">{part.id}</TableCell>
                      <TableCell>{part.type}</TableCell>
                      <TableCell>{part.vehicle}</TableCell>
                      <TableCell>{part.mileage}</TableCell>
                      <TableCell>
                        <Badge variant={part.condition === "Good" ? "secondary" : "outline"}>
                          {part.condition}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Maintenance Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Engine Health Index</span>
                    <span className="font-bold">88%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-[88%]" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Average Fuel Deviation</span>
                    <span className="font-bold text-destructive">+4.2%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-destructive w-[15%]" />
                  </div>
                </div>
                <Button variant="ghost" className="w-full text-xs text-muted-foreground">
                  <History className="mr-2 h-3 w-3" /> View Service History
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

import { cn } from "@/lib/utils";
