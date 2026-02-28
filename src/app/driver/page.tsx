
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
  RefreshCw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DriverApp() {
  const [activeTrip, setActiveTrip] = useState({
    id: "TRP-981",
    origin: "Denver Hub",
    destination: "Vail Distribution",
    cargo: "Frozen Goods",
    eta: "1h 45m"
  });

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
          title: "Photo Captured",
          description: "ePOD photo ready for submission.",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex justify-center py-4 md:py-10">
      {/* Mock Mobile Viewport */}
      <div className="w-full max-w-[400px] h-[800px] bg-white rounded-[40px] border-[8px] border-primary shadow-2xl flex flex-col overflow-hidden relative">
        
        {cameraMode ? (
          <div className="flex-1 bg-black flex flex-col">
            <div className="p-6 flex justify-between items-center bg-black/50 absolute top-0 w-full z-10 text-white">
              <span className="font-bold">Capture ePOD</span>
              <button onClick={stopCamera}><X className="h-6 w-6" /></button>
            </div>
            
            <video 
              ref={videoRef} 
              className="w-full h-full object-cover" 
              autoPlay 
              muted 
              playsInline 
              data-ai-hint="proof delivery"
            />
            
            {hasCameraPermission === false && (
              <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/80">
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Camera Access Required</AlertTitle>
                  <AlertDescription>
                    Please allow camera access in your browser to take proof of delivery photos.
                  </AlertDescription>
                </Alert>
              </div>
            )}
            
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-8 items-center">
               <button 
                  className="h-20 w-20 rounded-full border-4 border-white flex items-center justify-center bg-white/20 active:scale-95 transition-transform"
                  onClick={capturePhoto}
               >
                  <div className="h-14 w-14 rounded-full bg-white" />
               </button>
            </div>
          </div>
        ) : (
          <>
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

              {capturedImage && (
                <Card className="border-none shadow-md overflow-hidden bg-emerald-50 border border-emerald-100">
                  <div className="relative aspect-video">
                    <img src={capturedImage} alt="POD Capture" className="object-cover w-full h-full" />
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-emerald-500">ePOD ATTACHED</Badge>
                    </div>
                  </div>
                  <CardContent className="p-3 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-emerald-800">Captured at {new Date().toLocaleTimeString()}</span>
                    <Button variant="ghost" size="sm" onClick={() => setCapturedImage(null)} className="text-emerald-700 h-6">Retake</Button>
                  </CardContent>
                </Card>
              )}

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
                    <CheckCircle className={`h-4 w-4 ${capturedImage ? 'text-accent' : 'text-muted'}`} />
                    <span className="text-xs">Photo of dock entrance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-4 w-4 rounded-full border border-muted" />
                    <span className="text-xs">Customer signature on app</span>
                  </div>
                </CardContent>
              </Card>

              <Button 
                className={`w-full py-8 rounded-2xl text-lg font-headline font-bold transition-all ${capturedImage ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-primary'}`}
                onClick={capturedImage ? () => toast({ title: "Delivery Submitted", description: "All POD documents uploaded successfully." }) : startCamera}
              >
                {capturedImage ? <CheckCircle className="mr-2 h-6 w-6" /> : <Camera className="mr-2 h-6 w-6" />}
                {capturedImage ? 'SUBMIT DELIVERY' : 'UPLOAD POD'}
              </Button>
            </div>

            <div className="p-6 border-t flex justify-around">
              <Navigation className="h-6 w-6 text-primary" />
              <Package className="h-6 w-6 text-muted-foreground" />
              <CheckCircle className="h-6 w-6 text-muted-foreground" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
