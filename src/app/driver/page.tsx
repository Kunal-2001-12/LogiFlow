
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Navigation, 
  MapPin, 
  Package, 
  Camera, 
  AlertCircle, 
  CheckCircle,
  Menu,
  ChevronLeft
} from "lucide-react";

export default function DriverApp() {
  const [activeTrip, setActiveTrip] = useState({
    id: "TRP-981",
    origin: "Denver Hub",
    destination: "Vail Distribution",
    cargo: "Frozen Goods",
    eta: "1h 45m"
  });

  return (
    <div className="min-h-screen bg-background flex justify-center py-4 md:py-10">
      {/* Mock Mobile Viewport */}
      <div className="w-full max-w-[400px] h-[800px] bg-white rounded-[40px] border-[8px] border-primary shadow-2xl flex flex-col overflow-hidden relative">
        <div className="bg-primary p-6 text-white pt-10">
          <div className="flex justify-between items-center mb-6">
            <Menu className="h-6 w-6" />
            <h2 className="font-headline font-bold">Driver Console</h2>
            <div className="h-8 w-8 rounded-full bg-accent" />
          </div>
          <div className="bg-white/10 rounded-2xl p-4">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-white/60 uppercase">Current Trip</span>
              <Badge className="bg-accent text-primary text-[10px]">Active</Badge>
            </div>
            <p className="text-lg font-bold">{activeTrip.id}</p>
            <p className="text-xs text-white/60">{activeTrip.cargo}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <Card className="border-none shadow-sm bg-secondary/30">
            <CardContent className="p-4 flex gap-4">
              <div className="flex flex-col items-center gap-1">
                <MapPin className="h-5 w-5 text-primary" />
                <div className="w-px h-10 bg-border border-dashed" />
                <MapPin className="h-5 w-5 text-accent" />
              </div>
              <div className="flex-1 space-y-8">
                <div>
                  <p className="text-xs text-muted-foreground">Pickup</p>
                  <p className="text-sm font-bold">{activeTrip.origin}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Dropoff</p>
                  <p className="text-sm font-bold">{activeTrip.destination}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-20 flex-col gap-2 rounded-2xl">
              <Navigation className="h-6 w-6 text-primary" />
              <span className="text-xs font-bold">Navigate</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 rounded-2xl">
              <AlertCircle className="h-6 w-6 text-destructive" />
              <span className="text-xs font-bold">Report Issue</span>
            </Button>
          </div>

          <Card className="border-none shadow-sm">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm">Delivery Requirements</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-accent" />
                <span className="text-xs">Temperature check required</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-accent" />
                <span className="text-xs">Photo of dock entrance</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-4 w-4 rounded-full border border-muted" />
                <span className="text-xs">Customer signature on app</span>
              </div>
            </CardContent>
          </Card>

          <Button className="w-full bg-primary py-8 rounded-2xl text-lg font-headline font-bold">
            <Camera className="mr-2 h-6 w-6" />
            Upload POD
          </Button>
        </div>

        <div className="p-6 border-t flex justify-around">
          <Navigation className="h-6 w-6 text-primary" />
          <Package className="h-6 w-6 text-muted-foreground" />
          <CheckCircle className="h-6 w-6 text-muted-foreground" />
        </div>
      </div>
    </div>
  );
}
