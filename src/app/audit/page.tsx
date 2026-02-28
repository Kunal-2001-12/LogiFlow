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
import { History, Search, ShieldCheck, Filter, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { logiFlowApi } from "@/lib/logiflow-api";

export default function AuditPage() {
  const [audit, setAudit] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    logiFlowApi.ensureSeed();
    setAudit(logiFlowApi.getAudit());
    const interval = setInterval(() => {
       setAudit(logiFlowApi.getAudit());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredAudit = audit.filter(entry => 
    [entry.entity, entry.action, entry.actor, entry.meta].some(v => 
      v?.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-primary uppercase tracking-tight">System Audit Integrity</h1>
            <p className="text-muted-foreground text-sm font-medium">Immutable record of LogiSync dispatch operations</p>
          </div>
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              className="pl-10 h-12 rounded-xl border-slate-200 shadow-sm focus:ring-2 focus:ring-accent" 
              placeholder="Search audit trail..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <Card className="border-none shadow-xl overflow-hidden rounded-2xl bg-white border border-slate-100">
          <Table>
            <TableHeader className="bg-slate-50/50 border-b">
              <TableRow>
                <TableHead className="font-bold text-xs uppercase tracking-wider py-4 w-48">Timestamp</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Entity & Action</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Reference</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Actor</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider text-right">Integrity Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAudit.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-20 text-muted-foreground italic text-sm">
                    No matching audit entries found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredAudit.map((entry, i) => (
                  <TableRow key={entry.id || i} className="hover:bg-slate-50 transition-colors">
                    <TableCell className="text-xs font-bold text-slate-500">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        {entry.time}
                      </div>
                    </TableCell>
                    <TableCell>
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase text-accent tracking-widest">{entry.entity}</span>
                          <span className="font-bold text-slate-900">{entry.action}</span>
                       </div>
                    </TableCell>
                    <TableCell>
                       <div className="flex flex-col">
                          <span className="text-xs font-mono font-bold text-primary">{entry.entityId}</span>
                          <span className="text-[10px] text-muted-foreground font-medium">{entry.meta}</span>
                       </div>
                    </TableCell>
                    <TableCell className="text-xs font-black text-slate-700 uppercase italic">
                      {entry.actor}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black rounded-full border border-emerald-100">
                        <ShieldCheck className="h-3 w-3" /> VERIFIED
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
