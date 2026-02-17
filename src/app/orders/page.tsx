
"use client";

import { useState } from "react";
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
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Search, Filter, MoreVertical } from "lucide-react";

const initialOrders = [
  { id: "ORD-9281", client: "Global Mart", origin: "Seattle, WA", destination: "Portland, OR", status: "In Transit", deadline: "2024-05-20" },
  { id: "ORD-9282", client: "Tech Solutions", origin: "San Jose, CA", destination: "Austin, TX", status: "Pending", deadline: "2024-05-22" },
  { id: "ORD-9283", client: "Auto Parts Inc", origin: "Detroit, MI", destination: "Chicago, IL", status: "Delivered", deadline: "2024-05-18" },
  { id: "ORD-9284", client: "Fresh Foods", origin: "Miami, FL", destination: "Atlanta, GA", status: "In Transit", deadline: "2024-05-21" },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-10" placeholder="Search orders..." />
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" /> Filter
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90">
                  <Plus className="mr-2 h-4 w-4" /> New Order
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Create New Order</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="client" className="text-right">Client</Label>
                    <Input id="client" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="origin" className="text-right">Origin</Label>
                    <Input id="origin" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="destination" className="text-right">Destination</Label>
                    <Input id="destination" className="col-span-3" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button type="submit">Create Order</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[100px]">Order ID</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-code font-semibold">{order.id}</TableCell>
                  <TableCell>{order.client}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <span className="font-medium">{order.origin}</span>
                      <span className="mx-2 text-muted-foreground">→</span>
                      <span className="font-medium">{order.destination}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        order.status === "Delivered" ? "secondary" : 
                        order.status === "In Transit" ? "default" : "outline"
                      }
                      className={order.status === "Delivered" ? "bg-accent text-accent-foreground" : ""}
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{order.deadline}</TableCell>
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
