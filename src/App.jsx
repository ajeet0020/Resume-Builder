import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Auth from "./components/Auth";
import Dashboard from "./components/Dashboard";
import ResumeBuilder from "./components/ResumeBuilder";

function AppContent() {
  const { user, loading } = useAuth();
  const [selectedResumeId, setSelectedResumeId] = useState(null);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4 text-slate-100">
        <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
        <p className="text-slate-400 text-sm font-semibold">Initializing ResumeCraft...</p>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  if (selectedResumeId) {
    return (
      <ResumeBuilder
        resumeId={selectedResumeId}
        onBack={() => setSelectedResumeId(null)}
      />
    );
  }

  return <Dashboard onSelectResume={setSelectedResumeId} />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
