import React, { useState, useEffect } from "react";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { CameraDetection } from "./components/CameraDetection";
import { UploadDetection } from "./components/UploadDetection";
import { Layout } from "./components/Layout";

type View = "login" | "dashboard" | "camera" | "upload";

export default function App() {
  const [view, setView] = useState<View>("login");
  const [user, setUser] = useState<{ username: string } | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("fabric_guard_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setView("dashboard");
    }
  }, []);

  const handleLogin = (username: string) => {
    const newUser = { username };
    setUser(newUser);
    localStorage.setItem("fabric_guard_user", JSON.stringify(newUser));
    setView("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("fabric_guard_user");
    setView("login");
  };

  return (
    <Layout user={user} onLogout={handleLogout} onBack={() => setView("dashboard")} showBack={view !== "login" && view !== "dashboard"}>
      {view === "login" && <Login onLogin={handleLogin} />}
      {view === "dashboard" && <Dashboard onNavigate={setView} />}
      {view === "camera" && <CameraDetection />}
      {view === "upload" && <UploadDetection />}
    </Layout>
  );
}
