import React from "react";
import { RefreshCw, CheckCircle } from "lucide-react";

interface AiPipelineModalProps {
  isAnalyzing: boolean;
  analysisStep: number;
  analyzedResult: any;
}

export const AiPipelineModal: React.FC<AiPipelineModalProps> = ({
  isAnalyzing,
  analysisStep,
  analyzedResult,
}) => {
  if (!isAnalyzing) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-2xl max-w-md w-full space-y-6 text-left animate-fade-in-up">
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-3">
          <RefreshCw className="w-5 h-5 text-red-500 animate-spin" />
          <div>
            <h3 className="text-sm font-bold font-display text-white">CivicPulse AI Routing Pipeline</h3>
            <p className="text-[10px] text-slate-400">Analyzing visual context & verifying database...</p>
          </div>
        </div>

        <div className="space-y-3.5 text-xs">
          <div className="flex items-center justify-between">
            <span className={`${analysisStep >= 1 ? "text-emerald-400" : "text-slate-500"}`}>
              Stage 1: Optimizing Evidence & EXIF Metadata
            </span>
            {analysisStep > 1 ? (
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            ) : (
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping"></span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <span className={`${analysisStep >= 2 ? "text-emerald-400" : "text-slate-500"}`}>
              Stage 2: Object Detection & Damage Assessment
            </span>
            {analysisStep > 2 ? (
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            ) : analysisStep === 2 ? (
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping"></span>
            ) : null}
          </div>

          <div className="flex items-center justify-between">
            <span className={`${analysisStep >= 3 ? "text-emerald-400" : "text-slate-500"}`}>
              Stage 3: Calculating AI Severity index
            </span>
            {analysisStep > 3 ? (
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            ) : analysisStep === 3 ? (
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping"></span>
            ) : null}
          </div>

          <div className="flex items-center justify-between">
            <span className={`${analysisStep >= 4 ? "text-emerald-400" : "text-slate-500"}`}>
              Stage 4: Duplication Sweeps & Fraud Assessment
            </span>
            {analysisStep > 4 ? (
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            ) : analysisStep === 4 ? (
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping"></span>
            ) : null}
          </div>

          <div className="flex items-center justify-between">
            <span className={`${analysisStep >= 5 ? "text-emerald-400" : "text-slate-500"}`}>
              Stage 5: Multi-Agent Municipal Route Dispatch
            </span>
            {analysisStep === 5 ? (
              <CheckCircle className="w-4 h-4 text-emerald-400 animate-pulse" />
            ) : null}
          </div>
        </div>

        {analyzedResult && (
          <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-slate-300 font-mono space-y-1.5">
            <p className="text-yellow-400 font-bold uppercase">// Pipeline Result</p>
            <p>Category: {analyzedResult.category} ({analyzedResult.subCategory})</p>
            <p>Severity Score: {analyzedResult.severity}/10 (Confidence: {analyzedResult.confidence}%)</p>
            <p>Routed To: {analyzedResult.department}</p>
          </div>
        )}

        <div className="text-[10px] text-slate-500 text-center italic">
          Powered securely by server-side Gemini 3.5-flash
        </div>
      </div>
    </div>
  );
};
