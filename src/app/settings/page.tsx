
"use client";

import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  User, 
  Shield, 
  Bell, 
  Globe, 
  Database, 
  Smartphone,
  CheckCircle2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Your system preferences have been updated successfully.",
    });
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl space-y-8">
        <div>
          <h1 className="text-3xl font-black text-primary uppercase tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your fleet profile and system configurations</p>
        </div>

        <div className="grid gap-6">
          <Card className="border-none shadow-md">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <User className="h-5 w-5 text-accent" />
                Organization Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Company Name</Label>
                  <Input defaultValue="LogiFlow Systems India" />
                </div>
                <div className="space-y-2">
                  <Label>Fleet Size Tier</Label>
                  <Input defaultValue="Enterprise (500+ Assets)" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Contact Email</Label>
                  <Input defaultValue="ops@logiflow.in" />
                </div>
                <div className="space-y-2">
                  <Label>HQ Location</Label>
                  <Input defaultValue="Nagpur, Maharashtra" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Bell className="h-5 w-5 text-accent" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {[
                { label: "Critical Delay Alerts", desc: "Push notification when trip is delayed > 2h" },
                { label: "Fuel Theft Warnings", desc: "Notify when variance exceeds 15L threshold" },
                { label: "Maintenance Due", desc: "Reminder for service intervals and inspections" },
                { label: "Document Expiry", desc: "Alerts for insurance, fitness, and permit renewals" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">{item.label}</Label>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardHeader className="border-b bg-slate-50/50">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Shield className="h-5 w-5 text-accent" />
                System & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <div className="text-sm font-bold text-emerald-800">Two-Factor Authentication Active</div>
                </div>
                <Button variant="ghost" className="text-emerald-700 font-bold underline">Manage</Button>
              </div>
              <div className="grid gap-4">
                <div className="flex items-center justify-between">
                  <Label>Automatic Audit Logging</Label>
                  <Switch defaultChecked disabled />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Developer Mode (Mock API)</Label>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={handleSave} size="lg" className="bg-primary hover:bg-primary/90 px-12 rounded-xl font-bold">
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
