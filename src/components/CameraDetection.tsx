import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, RefreshCw, AlertCircle, CheckCircle2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { predictFabricDefect, PredictionResult } from "../services/predictionService";

export function CameraDetection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsStreaming(true);
        setError(null);
      }
    } catch (err) {
      console.error("Camera error:", err);
      setError("Unable to access camera. Please ensure permissions are granted.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
    setIsStreaming(false);
  };

  const captureAndPredict = async () => {
    if (!videoRef.current || !canvasRef.current || isAnalyzing) return;

    setIsAnalyzing(true);
    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = canvas.toDataURL("image/jpeg", 0.8);

    try {
      const result = await predictFabricDefect(imageData, "image/jpeg");
      setPrediction(result);
      setError(null);
    } catch (err) {
      console.error("Prediction error:", err);
      setError("Failed to analyze image. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getLabelColor = (label: string) => {
    switch (label.toLowerCase()) {
      case "no_defect": return "bg-emerald-500 text-white";
      case "not_fabric": return "bg-slate-500 text-white";
      default: return "bg-red-500 text-white";
    }
  };

  const formatLabel = (label: string) => {
    return label.replace(/_/g, " ").toUpperCase();
  };

  return (
    <div className="flex-1 p-6 max-w-5xl mx-auto w-full space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Camera className="text-emerald-500" />
          Live Inspection
        </h2>
        <Button variant="outline" onClick={startCamera} className="gap-2">
          <RefreshCw className={`w-4 h-4 ${isStreaming ? "" : "animate-spin"}`} />
          Restart Camera
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card className="overflow-hidden bg-black border-slate-800 relative aspect-video flex items-center justify-center">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
            <canvas ref={canvasRef} className="hidden" />
            
            {!isStreaming && !error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-3">
                <RefreshCw className="w-10 h-10 animate-spin" />
                <p>Initializing camera...</p>
              </div>
            )}

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
              <Button 
                size="lg" 
                onClick={captureAndPredict} 
                disabled={!isStreaming || isAnalyzing}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 rounded-full shadow-xl"
              >
                {isAnalyzing ? (
                  <RefreshCw className="w-6 h-6 animate-spin mr-2" />
                ) : (
                  <Search className="w-6 h-6 mr-2" />
                )}
                {isAnalyzing ? "Analyzing..." : "Capture & Detect"}
              </Button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-lg">Detection Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <AnimatePresence mode="wait">
                {prediction ? (
                  <motion.div
                    key={prediction.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 border border-slate-100">
                      <Badge className={`${getLabelColor(prediction.label)} mb-2 px-4 py-1 text-sm`}>
                        {formatLabel(prediction.label)}
                      </Badge>
                      <p className="text-4xl font-black text-slate-900">
                        {(prediction.confidence * 100).toFixed(1)}%
                      </p>
                      <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Confidence Score</p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-slate-700">Analysis Details:</p>
                      <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                        {prediction.description}
                      </p>
                    </div>

                    {prediction.label === "no_defect" ? (
                      <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 p-3 rounded-lg border border-emerald-100">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-sm font-medium">Quality Check Passed</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
                        <AlertCircle className="w-5 h-5" />
                        <span className="text-sm font-medium">Defect Detected</span>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-slate-400 text-center space-y-3">
                    <Search className="w-12 h-12 opacity-20" />
                    <p className="text-sm">Capture a frame to see AI analysis results</p>
                  </div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
