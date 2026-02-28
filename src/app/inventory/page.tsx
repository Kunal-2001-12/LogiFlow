
"use client";

import { useEffect, useState, useMemo } from "react";
import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  Warehouse, 
  Package, 
  AlertTriangle, 
  ArrowUpRight, 
  Plus, 
  History,
  Box,
  ClipboardCheck
} from "lucide-react";
import { logiFlowApi } from "@/lib/logiflow-api";

export default function InventoryPage() {
  const [inventory, setInventory] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    logiFlowApi.ensureSeed();
    setInventory(logiFlowApi.getInventory());
  }, []);

  const filteredInventory = useMemo(() => {
    return inventory.filter(item => 
      [item.name, item.sku, item.warehouse, item.status].some(v => 
        v?.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [inventory, search]);

  const metrics = useMemo(() => ({
    totalItems: inventory.length,
    lowStock: inventory.filter(i => i.status === 'Low Stock').length,
    warehouses: new Set(inventory.map(i => i.warehouse)).size,
    readyToShip: inventory.filter(i => i.quantity > 500).length
  }), [inventory]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-primary uppercase tracking-tight">Warehouse Inventory</h1>
            <p className="text-muted-foreground text-sm font-medium">Global stock levels and material tracking</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="h-12 rounded-xl"><History className="mr-2 h-4 w-4" /> Movement Log</Button>
            <Button className="bg-primary h-12 rounded-xl px-8"><Plus className="mr-2 h-5 w-5" /> Add Stock</Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-none shadow-md overflow-hidden bg-white">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-slate-100 rounded-lg"><Box className="h-5 w-5 text-primary" /></div>
                <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">LIVE</Badge>
              </div>
              <div className="text-3xl font-black text-primary">{metrics.totalItems}</div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">Unique SKU Items</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md overflow-hidden bg-white">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-rose-50 rounded-lg"><AlertTriangle className="h-5 w-5 text-rose-500" /></div>
                <Badge variant="outline" className="text-rose-600 border-rose-200">ACTION NEEDED</Badge>
              </div>
              <div className="text-3xl font-black text-rose-600">{metrics.lowStock}</div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">Low Stock Alerts</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md overflow-hidden bg-white">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-accent/10 rounded-lg"><Warehouse className="h-5 w-5 text-accent" /></div>
              </div>
              <div className="text-3xl font-black text-primary">{metrics.warehouses}</div>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">Active Hubs</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md overflow-hidden bg-primary text-white">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-white/10 rounded-lg"><ClipboardCheck className="h-5 w-5 text-accent" /></div>
              </div>
              <div className="text-3xl font-black text-accent">{metrics.readyToShip}</div>
              <p className="text-xs text-white/60 font-bold uppercase tracking-widest mt-1">Ready for Dispatch</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              className="pl-10 h-12 rounded-xl border-none bg-slate-50 focus:ring-2 focus:ring-accent" 
              placeholder="Filter inventory by SKU, name, or warehouse..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="ghost" className="h-12 w-12 rounded-xl bg-slate-50 p-0"><ArrowUpRight className="h-5 w-5" /></Button>
        </div>

        <Card className="border-none shadow-xl rounded-2xl overflow-hidden bg-white border border-slate-100">
          <Table>
            <TableHeader className="bg-slate-50 border-b">
              <TableRow>
                <TableHead className="font-bold text-xs uppercase tracking-wider py-4">Item Details</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">SKU</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Warehouse</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Quantity</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Status</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInventory.map((item) => (
                <TableRow key={item.id} className="hover:bg-slate-50 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-slate-100 rounded-lg flex items-center justify-center">
                        <Package className="h-5 w-5 text-primary opacity-60" />
                      </div>
                      <span className="font-bold text-slate-900">{item.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs font-bold text-primary">{item.sku}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Warehouse className="h-3 w-3 text-accent" />
                      <span className="text-xs font-medium">{item.warehouse}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-black text-sm">{item.quantity.toLocaleString()}</span>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold">{item.unit}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={`font-black text-[10px] px-2 py-0.5 ${
                        item.status === 'In Stock' ? 'text-emerald-600 bg-emerald-50 border-emerald-100' :
                        item.status === 'Low Stock' ? 'text-rose-600 bg-rose-50 border-rose-100 animate-pulse' :
                        'text-slate-500 bg-slate-50 border-slate-200'
                      }`}
                    >
                      {item.status.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="font-black text-[10px] uppercase text-accent hover:text-accent/80 p-0">
                      Manage Stock
                    </Button>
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
