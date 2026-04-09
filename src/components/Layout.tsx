import React from "react";
import { LogOut, ArrowLeft, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: React.ReactNode;
  user: { username: string } | null;
  onLogout: () => void;
  onBack: () => void;
  showBack: boolean;
}

export function Layout({ children, user, onLogout, onBack, showBack }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-slate-900 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-emerald-400 w-8 h-8" />
            <h1 className="text-xl font-bold tracking-tight">FABRIC GUARD AI</h1>
          </div>
          
          <div className="flex items-center gap-4">
            {showBack && (
              <Button variant="ghost" size="sm" onClick={onBack} className="text-white hover:bg-slate-800">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            {user && (
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-300 hidden sm:inline">Welcome, {user.username}</span>
                <Button variant="destructive" size="sm" onClick={onLogout} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-500 p-6 text-center text-xs border-t border-slate-800">
        <p>© 2026 FABRIC GUARD AI • Advanced Defect Detection System</p>
      </footer>
    </div>
  );
}
