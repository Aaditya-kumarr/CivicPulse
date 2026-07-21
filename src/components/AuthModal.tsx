import React, { useState } from "react";
import { Shield, User, Building, Lock, Mail, Sparkles, ArrowRight, X, CheckCircle, Award } from "lucide-react";
import { UserSession } from "../types";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (session: UserSession) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [tab, setTab] = useState<"signin" | "signup" | "demo">("signup");
  const [role, setRole] = useState<"citizen" | "official">("citizen");
  
  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("Department of Transportation (DOT)");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const newSession: UserSession = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      role: role,
      badge: role === "official" ? "Municipal Inspector" : "Vigilant Scout",
      xp: role === "official" ? 3500 : 150,
      department: role === "official" ? department : undefined,
    };

    onLogin(newSession);
  };

  const handleQuickDemo = (demoType: "citizen" | "official") => {
    if (demoType === "citizen") {
      onLogin({
        id: "usr-demo-scout",
        name: "Marcus Vance",
        email: "marcus.vance@civicpulse.org",
        role: "citizen",
        badge: "Civic Champion",
        xp: 2450,
      });
    } else {
      onLogin({
        id: "usr-demo-official",
        name: "Inspector Sarah Jenkins",
        email: "s.jenkins@sfgov.org",
        role: "official",
        badge: "Senior City Inspector",
        xp: 4200,
        department: "Department of Transportation (DOT)",
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-955/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden text-left animate-fade-in-up">
        
        {/* Header Banner */}
        <div className="relative p-6 bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border-b border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white rounded-full bg-slate-950/40 hover:bg-slate-800 transition"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
              <Shield className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display text-white tracking-tight">Welcome to CivicPulse</h2>
              <p className="text-[11px] text-indigo-300 font-mono">HYPERLOCAL GOVERNANCE & AI DISPATCH</p>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Join thousands of citizen scouts and city officials resolving local infrastructure hazards in real time.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-955 border-b border-slate-800 p-1.5 gap-1 text-xs">
          <button
            type="button"
            onClick={() => setTab("signup")}
            className={`flex-1 py-2 rounded-xl font-bold transition ${
              tab === "signup" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() => setTab("signin")}
            className={`flex-1 py-2 rounded-xl font-bold transition ${
              tab === "signin" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setTab("demo")}
            className={`flex-1 py-2 rounded-xl font-bold transition flex items-center justify-center space-x-1 ${
              tab === "demo" ? "bg-amber-600 text-white shadow" : "text-amber-400 hover:text-amber-300"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Quick Demo</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          
          {tab === "demo" ? (
            /* Quick 1-Click Demo Profiles */
            <div className="space-y-4">
              <div className="p-3 bg-amber-955/30 border border-amber-900/40 rounded-2xl text-xs text-amber-300">
                <p className="font-bold flex items-center space-x-1 mb-1">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Instant Access Mode</span>
                </p>
                <p className="text-[11px] text-amber-200/80 leading-normal">
                  Select a pre-configured role profile to explore CivicPulse immediately without entering credentials.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                <button
                  type="button"
                  onClick={() => handleQuickDemo("citizen")}
                  className="p-4 bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-indigo-500 rounded-2xl text-left transition space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2 bg-indigo-950/60 text-indigo-400 border border-indigo-900/40 rounded-xl">
                      <User className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-yellow-950/60 text-yellow-400 border border-yellow-900/50 rounded-full">
                      2,450 XP
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-indigo-400 transition">Citizen Scout</h4>
                    <p className="text-[10px] text-slate-400">Report potholes, upvote issues & earn local transit rewards.</p>
                  </div>
                  <div className="flex items-center space-x-1 text-[10px] text-indigo-400 font-bold font-mono pt-1">
                    <span>Explore Citizen Portal</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemo("official")}
                  className="p-4 bg-slate-950/60 hover:bg-slate-950 border border-slate-800 hover:border-blue-500 rounded-2xl text-left transition space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2 bg-blue-950/60 text-blue-400 border border-blue-900/40 rounded-xl">
                      <Building className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-blue-950/60 text-blue-400 border border-blue-900/50 rounded-full">
                      INSPECTOR
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-blue-400 transition">Municipal Inspector</h4>
                    <p className="text-[10px] text-slate-400">Audit dispatch queues, clear spam & resolve infrastructure tickets.</p>
                  </div>
                  <div className="flex items-center space-x-1 text-[10px] text-blue-400 font-bold font-mono pt-1">
                    <span>Access Official Panel</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>
            </div>
          ) : (
            /* Sign In / Sign Up Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Role Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Select Your Role</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setRole("citizen")}
                    className={`p-3 rounded-xl border flex items-center space-x-2.5 transition text-left ${
                      role === "citizen"
                        ? "bg-indigo-950/60 border-indigo-500 text-white font-bold"
                        : "bg-slate-950/40 border-slate-850 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <User className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold">Citizen Scout</p>
                      <p className="text-[9px] opacity-75 font-normal">Report & Earn XP</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole("official")}
                    className={`p-3 rounded-xl border flex items-center space-x-2.5 transition text-left ${
                      role === "official"
                        ? "bg-indigo-950/60 border-indigo-500 text-white font-bold"
                        : "bg-slate-950/40 border-slate-850 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <Building className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold">City Official</p>
                      <p className="text-[9px] opacity-75 font-normal">Manage & Dispatch</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Input Fields */}
              {tab === "signup" && (
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="e.g. Alex Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-550"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    placeholder="e.g. alex@civicpulse.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-550"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Passcode / Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-550"
                    required
                  />
                </div>
              </div>

              {role === "official" && (
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Municipal Division</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none text-slate-200"
                  >
                    <option value="Department of Transportation (DOT)">Department of Transportation (DOT)</option>
                    <option value="Municipal Water Department">Municipal Water Department</option>
                    <option value="Public Utilities Commission">Public Utilities Commission</option>
                    <option value="Environmental Protection Agency (EPA)">Environmental Protection Agency (EPA)</option>
                    <option value="Department of Public Works (DPW)">Department of Public Works (DPW)</option>
                  </select>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg shadow-indigo-500/20 transition mt-2 cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" />
                <span>{tab === "signup" ? "Create Civic Account" : "Sign In to Node"}</span>
              </button>
            </form>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-955 border-t border-slate-800 text-center text-[10px] text-slate-500 font-mono">
          CivicPulse Secure Authentication Protocol • Encrypted Local Vault
        </div>

      </div>
    </div>
  );
};
