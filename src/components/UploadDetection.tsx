import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, FileImage, X, Search, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { predictFabricDefect, PredictionResult } from "../services/predictionService";

export function UploadDetection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setPrediction(null);
      setError(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setPrediction(null);
      setError(null);
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setPrediction(null);
  };

  const analyzeImage = async () => {
    if (!selectedFile || isAnalyzing) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      // Convert file to base64
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
      });
      reader.readAsDataURL(selectedFile);
      const base64Data = await base64Promise;

      const result = await predictFabricDefect(base64Data, selectedFile.type);
      setPrediction(result);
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
          <Upload className="text-blue-500" />
          Image Upload Inspection
        </h2>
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
          {!previewUrl ? (
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="border-2 border-dashed border-slate-300 rounded-2xl aspect-video flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group"
              onClick={() => document.getElementById("fileInput")?.click()}
            >
              <div className="bg-white p-4 rounded-full shadow-sm mb-4 group-hover:scale-110 transition-transform">
                <FileImage className="w-10 h-10 text-slate-400" />
              </div>
              <p className="text-lg font-medium text-slate-700">Click or drag image here</p>
              <p className="text-sm text-slate-400">Supports JPG, PNG, WEBP</p>
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          ) : (
            <Card className="overflow-hidden bg-slate-100 border-slate-200 relative aspect-video flex items-center justify-center">
              <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-4 right-4 rounded-full"
                onClick={clearSelection}
              >
                <X className="w-4 h-4" />
              </Button>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                <Button 
                  size="lg" 
                  onClick={analyzeImage} 
                  disabled={isAnalyzing}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-full shadow-xl"
                >
                  {isAnalyzing ? (
                    <RefreshCw className="w-6 h-6 animate-spin mr-2" />
                  ) : (
                    <Search className="w-6 h-6 mr-2" />
                  )}
                  {isAnalyzing ? "Analyzing..." : "Start Analysis"}
                </Button>
              </div>
            </Card>
          )}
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
                    <p className="text-sm">Upload an image to see AI analysis results</p>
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
