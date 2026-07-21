import React, { useState } from "react";
import { Map, Layers, Target, Eye, Navigation, CheckCircle2, AlertTriangle, ShieldAlert } from "lucide-react";
import { Report } from "../types";

interface InteractiveMapProps {
  filteredReports: Report[];
  selectedReport: Report | null;
  setSelectedReport: (report: Report) => void;
  isPinningOnMap: boolean;
  handleMapClick: (e: React.MouseEvent<SVGSVGElement>) => void;
  getMapCoordinates: (lat: number, lng: number) => { x: number; y: number };
  newLat: number;
  newLng: number;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  filteredReports,
  selectedReport,
  setSelectedReport,
  isPinningOnMap,
  handleMapClick,
  getMapCoordinates,
  newLat,
  newLng,
}) => {
  const [hoveredReport, setHoveredReport] = useState<Report | null>(null);
  const [mapLayer, setMapLayer] = useState<"all" | "critical" | "in_progress" | "resolved">("all");

  const displayedReports = filteredReports.filter(r => {
    if (mapLayer === "critical") return r.severity >= 7;
    if (mapLayer === "in_progress") return r.status === "In_Progress" || r.status === "Verified";
    if (mapLayer === "resolved") return r.status === "Resolved";
    return true;
  });

  const criticalCount = filteredReports.filter(r => r.severity >= 7).length;
  const inProgressCount = filteredReports.filter(r => r.status === "In_Progress" || r.status === "Verified").length;
  const resolvedCount = filteredReports.filter(r => r.status === "Resolved").length;

  return (
    <div className="bg-slate-900/60 rounded-3xl border border-slate-800 shadow-xl p-4 md:p-5 space-y-4 text-left">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-indigo-950/80 border border-indigo-800/50 rounded-xl text-indigo-400">
            <Map className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest">Live Grid Node Overlay</h3>
              <span className="px-2 py-0.5 bg-emerald-955/80 text-emerald-400 border border-emerald-900/50 font-mono text-[9px] rounded-full flex items-center space-x-1 font-bold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span>SYNC LIVE</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">DISTRICT SECTOR SF-01 GRID ENGINE</p>
          </div>
        </div>

        {/* Map Layer Controls */}
        <div className="flex items-center space-x-1 bg-slate-950 border border-slate-800 p-1 rounded-xl text-[11px]">
          <button
            type="button"
            onClick={() => setMapLayer("all")}
            className={`px-2.5 py-1 rounded-lg font-bold transition ${
              mapLayer === "all" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            All ({filteredReports.length})
          </button>
          <button
            type="button"
            onClick={() => setMapLayer("critical")}
            className={`px-2.5 py-1 rounded-lg font-bold transition flex items-center space-x-1 ${
              mapLayer === "critical" ? "bg-red-600 text-white shadow" : "text-slate-400 hover:text-red-400"
            }`}
          >
            <ShieldAlert className="w-3 h-3" />
            <span>Critical ({criticalCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setMapLayer("in_progress")}
            className={`px-2.5 py-1 rounded-lg font-bold transition flex items-center space-x-1 ${
              mapLayer === "in_progress" ? "bg-purple-600 text-white shadow" : "text-slate-400 hover:text-purple-400"
            }`}
          >
            <Navigation className="w-3 h-3" />
            <span>Active ({inProgressCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setMapLayer("resolved")}
            className={`px-2.5 py-1 rounded-lg font-bold transition flex items-center space-x-1 ${
              mapLayer === "resolved" ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-emerald-400"
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>Done ({resolvedCount})</span>
          </button>
        </div>
      </div>

      {/* Pinning Target Banner */}
      {isPinningOnMap && (
        <div className="px-4 py-2 bg-amber-955/60 border border-amber-800/60 rounded-xl text-amber-300 text-xs font-mono flex items-center justify-between animate-pulse">
          <div className="flex items-center space-x-2">
            <Target className="w-4 h-4 text-amber-400" />
            <span><strong>Target Mode Active:</strong> Click on grid location to drop pinpoint.</span>
          </div>
          <span className="text-[10px] bg-amber-900/60 px-2 py-0.5 rounded border border-amber-700/50">
            LAT: {newLat} | LNG: {newLng}
          </span>
        </div>
      )}

      {/* Grid Canvas Container */}
      <div className="relative bg-slate-955 border border-slate-800 rounded-3xl overflow-hidden aspect-[16/9] md:aspect-[4/3] max-h-[400px] select-none shadow-2xl group">
        {/* Futuristic Grid Glow Effects */}
        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_center,#6366f1_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* HUD Top-Right Counter Widget */}
        <div className="absolute top-3 right-3 z-10 bg-slate-900/80 backdrop-blur border border-slate-800 px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-300 flex items-center space-x-3 pointer-events-none shadow-md">
          <div className="flex items-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
            <span>CRITICAL: <strong>{criticalCount}</strong></span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>RESOLVED: <strong>{resolvedCount}</strong></span>
          </div>
        </div>

        {/* Floating Tooltip Card */}
        {hoveredReport && (
          <div className="absolute bottom-4 left-4 z-20 bg-slate-900/95 backdrop-blur border border-slate-700 p-3 rounded-2xl shadow-2xl max-w-xs text-left text-xs text-slate-200 animate-fade-in-up">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="px-2 py-0.5 bg-indigo-955 text-indigo-300 font-mono text-[9px] border border-indigo-800/50 rounded-full font-bold">
                {hoveredReport.category}
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                Severity: <strong className={hoveredReport.severity >= 8 ? "text-red-400" : "text-amber-400"}>{hoveredReport.severity}/10</strong>
              </span>
            </div>
            <h4 className="font-bold text-white truncate">{hoveredReport.title}</h4>
            <p className="text-[10px] text-slate-400 truncate mt-0.5">{hoveredReport.address.split(",")[0]}</p>
          </div>
        )}

        <svg
          viewBox="0 0 100 100"
          className="w-full h-full cursor-crosshair"
          onClick={(e) => {
            if (isPinningOnMap) handleMapClick(e);
          }}
        >
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(148, 163, 184, 0.12)" strokeWidth="0.5" />
            </pattern>

            <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Grid Background */}
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Sector Outlines */}
          <path d="M5,15 C20,10 40,25 50,20 C60,15 80,10 95,15 L95,85 C80,90 60,75 50,80 C40,85 20,90 5,85 Z" fill="rgba(99, 102, 241, 0.03)" stroke="rgba(148, 163, 184, 0.18)" strokeWidth="0.5" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(148, 163, 184, 0.15)" strokeWidth="0.4" strokeDasharray="2,2" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(148, 163, 184, 0.15)" strokeWidth="0.4" strokeDasharray="2,2" />

          {/* Arterial Roads */}
          <path d="M10,20 L90,20 M15,45 L85,45 M10,80 L90,80" stroke="rgba(148, 163, 184, 0.28)" strokeWidth="0.7" strokeLinecap="round" />
          <path d="M30,10 L30,90 M70,10 L70,90" stroke="rgba(148, 163, 184, 0.28)" strokeWidth="0.7" strokeLinecap="round" />

          {/* Water / River Flow */}
          <path d="M0,0 C20,0 25,5 30,15 C35,25 30,35 45,40 C60,45 80,30 90,40 C100,50 100,100 100,100 L0,100 Z" fill="rgba(59, 130, 246, 0.05)" />

          {/* Report Nodes */}
          {displayedReports.map((r) => {
            const { x, y } = getMapCoordinates(r.latitude, r.longitude);
            const isSelected = selectedReport?.id === r.id;

            const statusColors: Record<string, string> = {
              Reported: "#f59e0b",
              Verified: "#3b82f6",
              In_Progress: "#a855f7",
              Resolved: "#10b981"
            };

            const nodeColor = statusColors[r.status] || "#6366f1";

            return (
              <g
                key={r.id}
                className="cursor-pointer transition-transform duration-200 hover:scale-150"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedReport(r);
                }}
                onMouseEnter={() => setHoveredReport(r)}
                onMouseLeave={() => setHoveredReport(null)}
              >
                {/* Ping animation for high severity or selected */}
                {(r.severity >= 8 || isSelected) && (
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? "7" : "4.5"}
                    fill="none"
                    stroke={nodeColor}
                    strokeWidth="0.8"
                    className="animate-ping opacity-75"
                  />
                )}

                {/* Node Core */}
                <circle
                  cx={x}
                  cy={y}
                  r={isSelected ? "4" : "2.5"}
                  fill={nodeColor}
                  stroke="#0f172a"
                  strokeWidth="0.8"
                  className="filter drop-shadow"
                />

                {/* Active Selection Ring */}
                {isSelected && (
                  <g>
                    <circle
                      cx={x}
                      cy={y}
                      r="6"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="0.6"
                      strokeDasharray="1.5,1.5"
                      className="animate-spin"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r="9"
                      fill="none"
                      stroke={nodeColor}
                      strokeWidth="0.4"
                      opacity="0.6"
                    />
                  </g>
                )}
              </g>
            );
          })}

          {/* Pinning Target Reticle Overlay */}
          {isPinningOnMap && (
            <g className="animate-bounce">
              <circle cx={getMapCoordinates(newLat, newLng).x} cy={getMapCoordinates(newLat, newLng).y} r="3" fill="#f59e0b" />
              <circle cx={getMapCoordinates(newLat, newLng).x} cy={getMapCoordinates(newLat, newLng).y} r="7" fill="none" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="2,2" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
