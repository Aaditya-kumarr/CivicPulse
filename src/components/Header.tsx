import React from "react";
import { Shield, Compass, Building, TrendingUp, Award, FileText, User, LogOut, LogIn } from "lucide-react";
import { UserSession } from "../types";

interface HeaderProps {
  activeTab: "citizen" | "official" | "predictive" | "gamification" | "pitch";
  setActiveTab: (tab: "citizen" | "official" | "predictive" | "gamification" | "pitch") => void;
  userSession: UserSession | null;
  onOpenAuthModal: () => void;
  onSignOut: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  userSession,
  onOpenAuthModal,
  onSignOut,
}) => {
  return (
    <header className="sticky top-4 z-40 bg-slate-900/60 backdrop-blur-md border border-slate-850 rounded-2xl p-4 mt-4 mx-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="flex items-center space-x-3">
        <div className="relative">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
            <Shield className="w-6 h-6 text-white animate-pulse" />
          </div>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold font-display tracking-tight text-white uppercase">CivicPulse</h1>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 bg-indigo-950/60 text-indigo-300 rounded border border-indigo-800/40">
              Central Node Active
            </span>
          </div>
          <p className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase">HYPERLOCAL GOVERNANCE LAYER V2.0</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* User Profile / Auth Pill */}
        {userSession ? (
          <div className="flex items-center space-x-3 bg-slate-950/80 border border-slate-800 p-1.5 pl-3 rounded-xl">
            <div className="text-right text-xs">
              <div className="flex items-center space-x-1.5 justify-end">
                <span className="font-bold text-white font-display truncate max-w-[110px]">{userSession.name}</span>
                <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 rounded ${
                  userSession.role === "official" ? "bg-blue-955 text-blue-400 border border-blue-900/50" : "bg-yellow-955 text-yellow-400 border border-yellow-900/50"
                }`}>
                  {userSession.role === "official" ? "Official" : `${userSession.xp} XP`}
                </span>
              </div>
              <p className="text-[9.5px] text-slate-400 font-mono truncate max-w-[140px]">{userSession.badge}</p>
            </div>

            <button
              onClick={onSignOut}
              title="Sign Out / Switch Account"
              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-red-400 rounded-lg border border-slate-800 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAuthModal}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-500/20 transition cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In / Sign Up</span>
          </button>
        )}
        
        {/* Main Navigation tabs */}
        <nav className="flex bg-slate-950 border border-slate-850 p-1 rounded-xl w-full md:w-auto overflow-x-auto whitespace-nowrap scrollbar-none">
          <button
            onClick={() => setActiveTab("citizen")}
            className={`flex-shrink-0 flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "citizen" ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Citizen Portal</span>
          </button>
          <button
            onClick={() => setActiveTab("official")}
            className={`flex-shrink-0 flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "official" ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>Official Panel</span>
          </button>
          <button
            onClick={() => setActiveTab("predictive")}
            className={`flex-shrink-0 flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "predictive" ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Predictive</span>
          </button>
          <button
            onClick={() => setActiveTab("gamification")}
            className={`flex-shrink-0 flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "gamification" ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Gamification</span>
          </button>
          <button
            onClick={() => setActiveTab("pitch")}
            className={`flex-shrink-0 flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === "pitch" ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="font-semibold">Pitch Deck</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
