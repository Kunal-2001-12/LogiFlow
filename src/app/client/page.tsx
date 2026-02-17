
"use client";

import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, FileText, Download, Box, ArrowRight } from "lucide-react";

export default function ClientPortal() {
  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-primary">Client Portal</h1>
            <p className="text-muted-foreground">Manage your shipments and documents</p>
          </div>
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-bold">
            <Box className="mr-2 h-5 w-5" /> Place New Order
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2 border-none shadow-md overflow-hidden">
            <CardHeader className="bg-secondary/50 border-b">
              <CardTitle className="text-lg">Track Your Active Shipments</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {[1, 2].map((i) => (
                  <div key={i} className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-bold text-muted-foreground uppercase">Order #LF-{(2040 + i)}</span>
                        <h3 className="font-bold text-primary">Electronics Batch B-12</h3>
                      </div>
                      <Badge className="bg-accent text-primary">In Transit</Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 py-2">
                      <div className="flex flex-col items-center gap-1">
                        <MapPin className="h-4 w-4 text-primary" />
                        <div className="w-px h-8 bg-border" />
                        <MapPin className="h-4 w-4 text-accent" />
                      </div>
                      <div className="flex-1 space-y-6">
                        <div>
                          <p className="text-xs text-muted-foreground">From</p>
                          <p className="text-sm font-medium">Phoenix Warehouse</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">To</p>
                          <p className="text-sm font-medium">Retail Hub Los Angeles</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-between items-center border-t">
                      <div className="text-xs">
                        <span className="text-muted-foreground">Estimated Arrival: </span>
                        <span className="font-bold">Today, 4:30 PM</span>
                      </div>
                      <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80 p-0">
                        View Detailed Status <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Recent Documents</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-secondary rounded-lg border border-border/50">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div className="text-xs">
                        <p className="font-bold">Invoice_LF^{(100 + i)}.pdf</p>
                        <p className="text-muted-foreground">May 12, 2024</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="text-lg">Support</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-xs text-white/60">Need help with your shipment or have a special request?</p>
                <Button variant="outline" className="w-full border-white/20 hover:bg-white/10 text-white">
                  Contact Account Manager
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
