import React from "react";
import { Sparkles, TrendingUp, Activity } from "lucide-react";
import { PredictiveInsight } from "../types";

interface PredictiveViewProps {
  predictiveInsights: PredictiveInsight[];
}

export const PredictiveView: React.FC<PredictiveViewProps> = ({ predictiveInsights }) => {
  return (
    <div className="space-y-6 text-left">
      <div className="bg-slate-900/45 rounded-3xl border border-slate-800 shadow-lg p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-855 pb-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pre-emptive Infrastructure Health Hub</h2>
          </div>
          <span className="px-2 py-0.5 bg-purple-950/60 text-purple-300 border border-purple-900/50 font-mono text-[9px] rounded-full uppercase font-bold">
            Predictive AI Engaged
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          By fusing thermal indexes, rainfall metrics, historic transit payloads, and infrastructure age tables, CivicPulse forecasts imminent infrastructure vulnerabilities <strong>prior</strong> to public reports.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {predictiveInsights.map((insight) => (
            <div key={insight.id} className="p-4 bg-slate-955/40 border border-slate-850 hover:border-purple-900/55 rounded-2xl space-y-3 transition">
              <div className="flex items-start justify-between">
                <span className="px-2 py-0.5 bg-purple-950/60 text-purple-300 border border-purple-900/50 font-mono text-[9px] rounded-full uppercase font-bold">
                  {insight.probability}% Probability
                </span>
                <TrendingUp className="w-4 h-4 text-purple-400" />
              </div>

              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">{insight.type}</h4>
                <p className="text-[10px] text-slate-500 font-mono">{insight.location}</p>
              </div>

              <p className="text-[11px] text-slate-350 leading-normal">{insight.reason}</p>
              
              <div className="bg-slate-950/60 p-2.5 border border-slate-855 rounded-xl text-[10px] text-emerald-400 leading-normal">
                <strong className="text-emerald-500">AI Preventive Action:</strong> {insight.remedy}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-slate-950 border border-slate-855 text-white rounded-2xl space-y-3">
          <h4 className="text-xs font-bold font-display text-red-400 uppercase tracking-wide flex items-center space-x-1">
            <Activity className="w-3.5 h-3.5 animate-pulse" /> <span>Economic Impact Statement: Reactive vs. Pre-emptive Fixes</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-3 bg-red-955/20 border border-red-900/40 rounded-xl">
              <p className="text-red-400 font-bold uppercase mb-1">Standard Reactive Strategy</p>
              <p className="text-2xl font-extrabold font-display text-white">$14,500 <span className="text-xs font-mono font-normal text-slate-400">avg cost</span></p>
              <p className="text-[10px] text-slate-450 mt-1 leading-normal">
                Wait for main line pipeline bursts or heavy pothole vehicle crashes. Requires active emergency utility closures, lane shut-downs, and double overtime contractor crews.
              </p>
            </div>
            <div className="p-3 bg-emerald-950/20 border border-emerald-900/40 rounded-xl">
              <p className="text-emerald-400 font-bold uppercase mb-1">AI Pre-emptive Sealing</p>
              <p className="text-2xl font-extrabold font-display text-white">$1,200 <span className="text-xs font-mono font-normal text-slate-400">avg cost</span></p>
              <p className="text-[10px] text-slate-455 mt-1 leading-normal">
                Seal surface fissures and cracks based on predictive wear maps. Performed during scheduled low-traffic evening hours with basic city road maintenance tools.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
