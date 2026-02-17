
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Truck, ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="p-6 flex justify-between items-center border-b bg-white">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center">
            <Truck className="text-accent h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold text-primary tracking-tight">LogiFlow</h1>
        </div>
        <div className="flex gap-4">
          <Link href="/dashboard">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="/dashboard">
            <Button className="bg-primary hover:bg-primary/90 text-white">Get Started</Button>
          </Link>
        </div>
      </nav>

      <main className="flex-1">
        <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-headline font-extrabold text-primary leading-tight">
              Intelligence in Motion for Modern <span className="text-accent">Logistics</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-md">
              Automate driver assignments, predict maintenance failures, and track your fleet in real-time with LogiFlow's AI-driven platform.
            </p>
            <div className="flex gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="bg-primary h-14 px-8 text-lg font-bold">
                  Enter Command Center <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-8 pt-10">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-primary">500+</span>
                <span className="text-xs text-muted-foreground uppercase">Fleets Managed</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-primary">99.9%</span>
                <span className="text-xs text-muted-foreground uppercase">Uptime</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-accent/20 rounded-3xl blur-3xl" />
            <img 
              src="https://picsum.photos/seed/logistics-hero/800/600" 
              alt="Logistics fleet" 
              className="relative rounded-2xl shadow-2xl border"
              data-ai-hint="commercial truck"
            />
          </div>
        </section>

        <section className="bg-primary py-20 px-6 text-white">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <Zap className="h-10 w-10 text-accent" />
              <h3 className="text-xl font-bold">AI route Optimization</h3>
              <p className="text-sm text-white/60">Real-time traffic and weather analysis to suggest the most efficient path for every delivery.</p>
            </div>
            <div className="space-y-4">
              <ShieldCheck className="h-10 w-10 text-accent" />
              <h3 className="text-xl font-bold">Predictive Maintenance</h3>
              <p className="text-sm text-white/60">Identify potential failures before they happen using engine diagnostics and fuel metrics.</p>
            </div>
            <div className="space-y-4">
              <Globe className="h-10 w-10 text-accent" />
              <h3 className="text-xl font-bold">Live Fleet Visibility</h3>
              <p className="text-sm text-white/60">GPS tracking with geo-fencing and deviation alerts to keep your operations secure.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t p-10 text-center">
        <p className="text-sm text-muted-foreground">© 2024 LogiFlow Fleet Systems. All rights reserved.</p>
      </footer>
    </div>
  );
}
