import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Truck, ArrowRight, ShieldCheck, Zap, Globe, Navigation, Target, Activity, Boxes } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-body">
      {/* Formal Marketing Header */}
      <nav className="h-20 border-b border-slate-100 px-8 flex items-center justify-between max-w-7xl mx-auto w-full z-20">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Boxes className="text-white h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">LogiFlow</span>
        </div>
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            Pricing
          </Link>
          <Link href="/dashboard" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            Solutions
          </Link>
          <Link href="/dashboard">
            <Button className="bg-primary text-white h-11 px-6 font-semibold rounded-lg shadow-md shadow-primary/10">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="py-24 px-8 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <Badge text="Enterprise Fleet Intelligence" />
            <h1 className="text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
              Smarter Logistics for <span className="text-primary">Modern Supply Chains.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              LogiFlow provides the operational backbone for global transportation networks. Real-time visibility, automated dispatch, and predictive maintenance in one unified platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/dashboard">
                <Button size="lg" className="bg-primary text-white h-14 px-10 text-base font-semibold rounded-lg shadow-lg shadow-primary/20">
                  Launch Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="h-14 px-10 text-base font-semibold border-slate-200">
                Book a Demo
              </Button>
            </div>
            
            <div className="flex items-center gap-12 pt-8 border-t border-slate-100">
               <StatItem label="Active Fleets" value="1.2k+" />
               <StatItem label="Reliability" value="99.9%" />
               <StatItem label="Regions" value="45+" />
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/5 rounded-[2rem] blur-2xl" />
            <div className="relative rounded-[1.5rem] border border-slate-200 shadow-2xl overflow-hidden bg-slate-50 aspect-[4/3]">
              <img 
                src="https://picsum.photos/seed/logistics_pro/1200/900" 
                alt="LogiFlow Dashboard Preview" 
                className="w-full h-full object-cover"
                data-ai-hint="modern logistics dashboard"
              />
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="bg-slate-50 border-y border-slate-200 py-24 px-8">
          <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
            <FeatureItem icon={Zap} title="Predictive ETA" desc="AI-powered route calculations based on real-time traffic and weather patterns." />
            <FeatureItem icon={ShieldCheck} title="Asset Security" desc="Immutable audit logs and real-time document verification for compliance." />
            <FeatureItem icon={Globe} title="Global Visibility" desc="Centralized tracking for multi-modal shipments across international borders." />
            <FeatureItem icon={Navigation} title="Smart Routing" desc="Automated dispatch matching the best driver and vehicle for every load." />
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Boxes className="h-5 w-5 text-primary" />
            <span className="text-sm font-bold text-slate-900">LogiFlow Systems India</span>
          </div>
          <p className="text-sm text-slate-500 font-medium italic">Empowering the world's moving parts.</p>
          <p className="text-sm text-slate-400">© 2024 LogiFlow Enterprise. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100 text-xs font-bold uppercase tracking-widest">
      {text}
    </div>
  );
}

function StatItem({ label, value }: { label: string, value: string }) {
  return (
    <div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
    </div>
  );
}

function FeatureItem({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="space-y-4">
      <div className="h-12 w-12 bg-white rounded-xl flex items-center justify-center border border-slate-200 shadow-sm text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed font-medium">{desc}</p>
    </div>
  );
}
