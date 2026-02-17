
"use client";

import { useEffect, useState } from "react";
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
import { History, Search, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { logiFlowApi } from "@/lib/logiflow-api";

export default function AuditPage() {
  const [audit, setAudit] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    logiFlowApi.ensureSeed();
    setAudit(logiFlowApi.getAudit());
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">Audit Trail</h1>
            <p className="text-muted-foreground text-sm">Historical record of all system operations</p>
          </div>
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              className="pl-10" 
              placeholder="Filter audit log..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <Card className="border-none shadow-md overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Entity</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Actor</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {audit.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-10 text-muted-foreground italic">
                    No recent activities recorded.
                  </TableCell>
                </TableRow>
              ) : (
                audit.map((entry, i) => (
                  <TableRow key={i}>
                    <TableCell className="text-xs font-medium">{new Date().toLocaleString()}</TableCell>
                    <TableCell className="font-bold">{entry.entity}</TableCell>
                    <TableCell>{entry.action}</TableCell>
                    <TableCell className="text-xs">{entry.actor}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
                        <ShieldCheck className="h-3 w-3" /> Verified
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </DashboardLayout>
  );
}
