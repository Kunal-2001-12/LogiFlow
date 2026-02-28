"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { 
  Navigation, 
  MapPin, 
  Package, 
  Camera, 
  AlertCircle, 
  CheckCircle,
  Menu,
  ChevronLeft,
  X,
  RefreshCw,
  Clock,
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function DriverApp() {
  const [activeTrip, setActiveTrip] = useState({
    id: "TRP-981",
    origin: "Denver Hub",
    destination: "Vail Distribution",
    cargo: "Frozen Goods",
    eta: "1h 45m",
    distance: "124 km"
  });

  const [navigationSteps] = useState([
    { id: 1, action: "Head North on I-25", dist: "45km", status: "Done" },
    { id: 2, action: "Merge onto I-70 West", dist: "68km", status: "Next" },
    { id: 3, action: "Exit 176 for Vail", dist: "11km", status: "Wait" },
  ]);

  const [cameraMode, setCameraMode] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  const startCamera = async () => {
    setCameraMode(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setHasCameraPermission(false);
      toast({
        variant: 'destructive',
        title: 'Camera Access Denied',
        description: 'Please enable camera permissions in your browser settings to use this feature.',
      });
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setCameraMode(false);
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        setCapturedImage(canvas.toDataURL('image/jpeg'));
        stopCamera();
        toast({
          title: "Proof Uploaded",
          description: "ePOD captured and encrypted.",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex justify-center py-4 md:py-12 px-4">
      <div className="w-full max-w-[420px] h-[850px] bg-white rounded-[3.5rem] border-[12px] border-slate-900 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden relative">
        
        {cameraMode ? (
          <div className="flex-1 bg-black flex flex-col">
            <div className="p-8 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent absolute top-0 w-full z-10 text-white">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Proof Capture</span>
                <span className="text-sm font-bold">Trip ID: {activeTrip.id}</span>
              </div>
              <button onClick={stopCamera} className="p-3 bg-white/10 rounded-2xl backdrop-blur-md"><X className="h-6 w-6" /></button>
            </div>
            
            <video 
              ref={videoRef} 
              className="w-full h-full object-cover" 
              autoPlay 
              muted 
              playsInline 
              data-ai-hint="delivery proof"
            />
            
            <div className="absolute bottom-12 left-0 w-full flex flex-col items-center gap-8">
               <p className="text-white/60 text-[10px] font-black uppercase tracking-widest">Hold steady for capture</p>
               <button 
                  className="h-24 w-24 rounded-full border-4 border-white flex items-center justify-center bg-white/20 active:scale-90 transition-transform shadow-2xl"
                  onClick={capturePhoto}
               >
                  <div className="h-16 w-16 rounded-full bg-white" />
               </button>
            </div>
          </div>
        ) : (
          <>
            <div className="bg-slate-900 p-8 text-white pt-14 rounded-b-[3rem]">
              <div className="flex justify-between items-center mb-8">
                <div className="h-10 w-10 bg-white/10 rounded-2xl flex items-center justify-center">
                   <Menu className="h-5 w-5" />
                </div>
                <h2 className="font-black text-sm uppercase tracking-[0.2em]">Console</h2>
                <div className="h-10 w-10 rounded-2xl bg-accent flex items-center justify-center shadow-[0_0_15px_rgba(78,205,196,0.5)]">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div className="bg-white/5 rounded-3xl p-6 border border-white/10 backdrop-blur-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[9px] font-black text-accent uppercase tracking-[0.3em]">Current Dispatch</span>
                    <p className="text-2xl font-black tracking-tighter mt-1">{activeTrip.id}</p>
                  </div>
                  <Badge className="bg-emerald-500 text-white text-[9px] font-black px-3 py-1 uppercase tracking-widest border-none">Active</Badge>
                </div>
                <div className="flex items-center gap-6 text-[10px] font-black text-white/50 uppercase tracking-widest">
                   <span className="flex items-center gap-2"><Clock className="h-3 w-3 text-accent" /> {activeTrip.eta}</span>
                   <span className="flex items-center gap-2"><MapPin className="h-3 w-3 text-accent" /> {activeTrip.distance}</span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar pb-24">
              <Card className="border-none shadow-sm bg-slate-50 rounded-[2rem]">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center gap-1">
                      <div className="h-4 w-4 rounded-full bg-primary ring-4 ring-primary/20" />
                      <div className="w-px h-16 border-l-2 border-dashed border-slate-300" />
                      <div className="h-4 w-4 rounded-full bg-accent ring-4 ring-accent/20" />
                    </div>
                    <div className="flex-1 space-y-8">
                      <div>
                        <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-1">Pickup Hub</p>
                        <p className="text-sm font-black text-primary">{activeTrip.origin}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-1">Delivery Destination</p>
                        <p className="text-sm font-black text-primary">{activeTrip.destination}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] ml-2">Navigation Vector</p>
                <div className="space-y-3">
                  {navigationSteps.map(step => (
                    <div key={step.id} className={cn(
                      "flex items-center justify-between p-4 rounded-2xl border transition-all",
                      step.status === 'Next' ? "bg-accent/10 border-accent/20 scale-[1.02]" : "bg-white border-slate-100 opacity-60"
                    )}>
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "h-8 w-8 rounded-xl flex items-center justify-center font-black text-xs",
                          step.status === 'Next' ? "bg-accent text-primary" : "bg-slate-100 text-slate-400"
                        )}>
                          {step.id}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-black text-primary">{step.action}</span>
                          <span className="text-[9px] font-bold text-slate-400 uppercase">{step.dist} remaining</span>
                        </div>
                      </div>
                      {step.status === 'Done' && <CheckCircle className="h-4 w-4 text-emerald-500" />}
                      {step.status === 'Next' && <ArrowRight className="h-4 w-4 text-accent animate-pulse" />}
                    </div>
                  ))}
                </div>
              </div>

              {capturedImage && (
                <Card className="border-none shadow-xl overflow-hidden rounded-[2rem] bg-emerald-50 border border-emerald-100 animate-in zoom-in duration-500">
                  <div className="relative aspect-video">
                    <img src={capturedImage} alt="POD Capture" className="object-cover w-full h-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <Badge className="bg-emerald-500 text-[9px] font-black px-3 py-1 uppercase tracking-widest">ePOD SECURED</Badge>
                    </div>
                  </div>
                </Card>
              )}

              <Button 
                className={cn(
                  "w-full h-20 rounded-3xl text-sm font-black uppercase tracking-[0.2em] transition-all shadow-2xl",
                  capturedImage ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200" : "bg-slate-900 hover:bg-slate-800 shadow-slate-200"
                )}
                onClick={capturedImage ? () => toast({ title: "Dispatch Closed", description: "All telemetry logs synced." }) : startCamera}
              >
                {capturedImage ? <ShieldCheck className="mr-3 h-6 w-6" /> : <Camera className="mr-3 h-6 w-6 text-accent" />}
                {capturedImage ? 'Finalize Delivery' : 'Capture Proof'}
              </Button>
            </div>

            <div className="p-8 border-t border-slate-100 bg-white flex justify-around items-center">
              <Navigation className="h-6 w-6 text-accent" />
              <div className="h-1 w-8 bg-slate-100 rounded-full" />
              <Package className="h-6 w-6 text-slate-300" />
              <div className="h-1 w-8 bg-slate-100 rounded-full" />
              <CheckCircle className="h-6 w-6 text-slate-300" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
