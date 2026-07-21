import React from "react";
import { Map } from "lucide-react";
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
  return (
    <div className="bg-slate-900/40 rounded-3xl border border-slate-800 shadow-lg p-4 space-y-3 text-left">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Map className="w-4 h-4 text-indigo-400 animate-pulse" />
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Live Grid Node Overlay</h3>
        </div>
        <span className="px-2 py-0.5 bg-emerald-950/60 text-emerald-400 border border-emerald-900/50 font-mono text-[9px] rounded-full flex items-center space-x-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span>Synchronized Map Feed</span>
        </span>
      </div>

      <div className="relative bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden aspect-[4/3] max-h-[380px] select-none shadow-inner">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,#4f46e5_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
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
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          <path d="M5,15 C20,10 40,25 50,20 C60,15 80,10 95,15 L95,85 C80,90 60,75 50,80 C40,85 20,90 5,85 Z" fill="rgba(148, 163, 184, 0.05)" stroke="rgba(148, 163, 184, 0.15)" strokeWidth="0.5" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(148, 163, 184, 0.15)" strokeWidth="0.4" strokeDasharray="2,2" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(148, 163, 184, 0.15)" strokeWidth="0.4" strokeDasharray="2,2" />

          <path d="M10,20 L90,20 M15,45 L85,45 M10,80 L90,80" stroke="rgba(148, 163, 184, 0.25)" strokeWidth="0.6" strokeLinecap="round" />
          <path d="M30,10 L30,90 M70,10 L70,90" stroke="rgba(148, 163, 184, 0.25)" strokeWidth="0.6" strokeLinecap="round" />

          <path d="M0,0 C20,0 25,5 30,15 C35,25 30,35 45,40 C60,45 80,30 90,40 C100,50 100,100 100,100 L0,100 Z" fill="rgba(59, 130, 246, 0.03)" />

          {filteredReports.map((r) => {
            const { x, y } = getMapCoordinates(r.latitude, r.longitude);
            const isSelected = selectedReport?.id === r.id;

            const statusColors: Record<string, string> = {
              Reported: "fill-amber-500 stroke-amber-200",
              Verified: "fill-blue-500 stroke-blue-200",
              In_Progress: "fill-purple-500 stroke-purple-200",
              Resolved: "fill-emerald-500 stroke-emerald-200"
            };

            return (
              <g
                key={r.id}
                className="cursor-pointer transition hover:scale-125"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedReport(r);
                }}
              >
                {r.severity >= 8 && (
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? "6" : "3.5"}
                    className={`animate-ping opacity-60 ${
                      r.status === "Resolved" ? "fill-emerald-400" : "fill-red-400"
                    }`}
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isSelected ? "4.5" : "2.5"}
                  className={`${statusColors[r.status]} stroke-[1.5] filter drop-shadow`}
                />
                {isSelected && (
                  <circle
                    cx={x}
                    cy={y}
                    r="7"
                    fill="none"
                    stroke="black"
                    strokeWidth="0.5"
                    strokeDasharray="1,1"
                  />
                )}
              </g>
            );
          })}

          {isPinningOnMap && (
            <g className="animate-bounce">
              <circle cx={getMapCoordinates(newLat, newLng).x} cy={getMapCoordinates(newLat, newLng).y} r="3" fill="#D97706" />
              <circle cx={getMapCoordinates(newLat, newLng).x} cy={getMapCoordinates(newLat, newLng).y} r="6" fill="none" stroke="#D97706" strokeWidth="0.8" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
