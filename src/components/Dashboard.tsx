import React from "react";
import { motion } from "motion/react";
import { Camera, Upload, ShieldAlert, CheckCircle2, Info } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface DashboardProps {
  onNavigate: (view: "camera" | "upload") => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const options = [
    {
      id: "camera" as const,
      title: "Live Camera Detection",
      description: "Real-time fabric inspection using your device camera",
      icon: Camera,
      color: "emerald",
      bg: "bg-emerald-500/10",
      text: "text-emerald-400",
      border: "border-emerald-500/20",
    },
    {
      id: "upload" as const,
      title: "Upload Image Detection",
      description: "Analyze high-resolution fabric images from your storage",
      icon: Upload,
      color: "blue",
      bg: "bg-blue-500/10",
      text: "text-blue-400",
      border: "border-blue-500/20",
    },
  ];

  return (
    <div className="flex-1 p-6 max-w-7xl mx-auto w-full space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-slate-900">System Dashboard</h2>
        <p className="text-slate-500">Select a detection method to begin fabric inspection.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {options.map((option, index) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate(option.id)}
            className="cursor-pointer"
          >
            <Card className={`h-full border-2 ${option.border} hover:shadow-lg transition-all`}>
              <CardHeader>
                <div className={`${option.bg} ${option.text} p-4 rounded-2xl w-fit mb-4`}>
                  <option.icon className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">{option.title}</CardTitle>
                <CardDescription className="text-base">{option.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-slate-500 gap-2">
                  <Info className="w-4 h-4" />
                  Powered by Gemini 2.0 Flash Vision
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid sm:grid-cols-3 gap-4 pt-8">
        <Card className="bg-slate-900 text-white border-slate-800">
          <CardContent className="pt-6 flex items-center gap-4">
            <ShieldAlert className="text-red-400 w-10 h-10" />
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Defects Found</p>
              <p className="text-2xl font-bold">1,284</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900 text-white border-slate-800">
          <CardContent className="pt-6 flex items-center gap-4">
            <CheckCircle2 className="text-emerald-400 w-10 h-10" />
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Quality Passed</p>
              <p className="text-2xl font-bold">45,920</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900 text-white border-slate-800">
          <CardContent className="pt-6 flex items-center gap-4">
            <div className="bg-blue-500/20 p-2 rounded-lg">
              <ShieldCheck className="text-blue-400 w-8 h-8" />
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">System Status</p>
              <p className="text-2xl font-bold text-emerald-400">Active</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { ShieldCheck } from "lucide-react";
