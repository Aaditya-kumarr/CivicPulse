import React, { useEffect, useRef, useState } from "react";
import { Compass, Target, CheckCircle2, Navigation, ShieldAlert } from "lucide-react";
import L from "leaflet";
import { Report } from "../types";

interface InteractiveMapProps {
  filteredReports: Report[];
  selectedReport: Report | null;
  setSelectedReport: (report: Report) => void;
  isPinningOnMap: boolean;
  handleSetLocation: (lat: number, lng: number, address?: string) => void;
  getMapCoordinates: (lat: number, lng: number) => { x: number; y: number };
  newLat: number;
  newLng: number;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  filteredReports,
  selectedReport,
  setSelectedReport,
  isPinningOnMap,
  handleSetLocation,
  newLat,
  newLng,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const targetMarkerRef = useRef<L.Marker | null>(null);

  const [mapLayer, setMapLayer] = useState<"all" | "critical" | "in_progress" | "resolved">("all");
  const [mapStyle, setMapStyle] = useState<"dark" | "streets">("dark");

  const criticalCount = filteredReports.filter(r => r.severity >= 7).length;
  const inProgressCount = filteredReports.filter(r => r.status === "In_Progress" || r.status === "Verified").length;
  const resolvedCount = filteredReports.filter(r => r.status === "Resolved").length;

  const displayedReports = filteredReports.filter(r => {
    if (mapLayer === "critical") return r.severity >= 7;
    if (mapLayer === "in_progress") return r.status === "In_Progress" || r.status === "Verified";
    if (mapLayer === "resolved") return r.status === "Resolved";
    return true;
  });

  // Initialize Leaflet Real Map Instance
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [37.7749, -122.4194],
      zoom: 13,
      zoomControl: false,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    const tileUrl = mapStyle === "dark"
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

    L.tileLayer(tileUrl, {
      attribution: '&copy; OpenStreetMap',
      subdomains: "abcd",
      maxZoom: 19,
    }).addTo(map);

    markersGroupRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Map Click Listener to capture exact latitude & longitude coordinates
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    const onMapClick = (e: L.LeafletMouseEvent) => {
      handleSetLocation(e.latlng.lat, e.latlng.lng);
    };

    if (isPinningOnMap) {
      map.on("click", onMapClick);
    } else {
      map.off("click", onMapClick);
    }

    return () => {
      map.off("click", onMapClick);
    };
  }, [isPinningOnMap, handleSetLocation]);

  // Update Tile Layer
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    const tileUrl = mapStyle === "dark"
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

    L.tileLayer(tileUrl, {
      attribution: '&copy; OpenStreetMap',
      subdomains: "abcd",
      maxZoom: 19,
    }).addTo(map);
  }, [mapStyle]);

  // Update Report Markers
  useEffect(() => {
    if (!mapInstanceRef.current || !markersGroupRef.current) return;
    const group = markersGroupRef.current;
    group.clearLayers();

    displayedReports.forEach((report) => {
      const isSelected = selectedReport?.id === report.id;

      const statusColors: Record<string, string> = {
        Reported: "#f59e0b",
        Verified: "#3b82f6",
        In_Progress: "#a855f7",
        Resolved: "#10b981",
      };

      const color = statusColors[report.status] || "#6366f1";
      const radius = isSelected ? 10 : 7;

      const circleMarker = L.circleMarker([report.latitude, report.longitude], {
        radius: radius,
        fillColor: color,
        color: isSelected ? "#ffffff" : "#0f172a",
        weight: isSelected ? 3 : 1.5,
        opacity: 1,
        fillOpacity: 0.85,
      });

      circleMarker.bindPopup(`
        <div style="font-family: sans-serif; padding: 4px;">
          <strong style="font-size: 12px; color: #0f172a;">${report.title}</strong><br/>
          <span style="font-size: 10px; color: #64748b;">${report.category} • ${report.status.replace("_", " ")}</span><br/>
          <span style="font-size: 10px; font-weight: bold; color: ${report.severity >= 8 ? '#ef4444' : '#f59e0b'};">
            Severity: ${report.severity}/10
          </span>
        </div>
      `);

      circleMarker.on("click", () => {
        setSelectedReport(report);
      });

      group.addLayer(circleMarker);
    });

    // Handle pin marker for newly selected location
    if (targetMarkerRef.current) {
      mapInstanceRef.current.removeLayer(targetMarkerRef.current);
      targetMarkerRef.current = null;
    }

    if (newLat && newLng) {
      targetMarkerRef.current = L.marker([newLat, newLng], {
        icon: L.divIcon({
          className: "custom-target-pin",
          html: `<div style="background-color: #f59e0b; width: 14px; height: 14px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px #f59e0b;"></div>`,
          iconSize: [14, 14],
          iconAnchor: [7, 7],
        })
      }).addTo(mapInstanceRef.current);
    }
  }, [displayedReports, selectedReport, newLat, newLng]);

  // Pan map when selectedReport or new location changes
  useEffect(() => {
    if (selectedReport && mapInstanceRef.current) {
      mapInstanceRef.current.panTo([selectedReport.latitude, selectedReport.longitude], {
        animate: true,
        duration: 0.8,
      });
    } else if (newLat && newLng && mapInstanceRef.current && isPinningOnMap) {
      mapInstanceRef.current.panTo([newLat, newLng], {
        animate: true,
        duration: 0.8,
      });
    }
  }, [selectedReport, newLat, newLng, isPinningOnMap]);

  return (
    <div className="bg-slate-900/60 rounded-3xl border border-slate-800 shadow-xl p-4 md:p-5 space-y-4 text-left">
      {/* Header & Map Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-indigo-950/80 border border-indigo-800/50 rounded-xl text-indigo-400">
            <Compass className="w-4 h-4 animate-spin" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Real Geospatial Map Engine</h3>
              <span className="px-2 py-0.5 bg-emerald-955/80 text-emerald-400 border border-emerald-900/50 font-mono text-[9px] rounded-full flex items-center space-x-1 font-bold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span>OPENSTREETMAP GPS</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">CLICK MAP TO PIN EXACT ISSUE COORDINATES</p>
          </div>
        </div>

        {/* Map View & Layer Selectors */}
        <div className="flex items-center space-x-2">
          <div className="flex bg-slate-955 border border-slate-800 p-1 rounded-xl text-[11px]">
            <button
              type="button"
              onClick={() => setMapStyle("dark")}
              className={`px-2.5 py-1 rounded-lg font-bold transition ${
                mapStyle === "dark" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Dark Mode
            </button>
            <button
              type="button"
              onClick={() => setMapStyle("streets")}
              className={`px-2.5 py-1 rounded-lg font-bold transition ${
                mapStyle === "streets" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Streets
            </button>
          </div>

          <div className="flex items-center space-x-1 bg-slate-955 border border-slate-800 p-1 rounded-xl text-[11px]">
            <button
              type="button"
              onClick={() => setMapLayer("all")}
              className={`px-2 py-1 rounded-lg font-bold transition ${
                mapLayer === "all" ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              All ({filteredReports.length})
            </button>
            <button
              type="button"
              onClick={() => setMapLayer("critical")}
              className={`px-2 py-1 rounded-lg font-bold transition flex items-center space-x-1 ${
                mapLayer === "critical" ? "bg-red-600 text-white shadow" : "text-slate-400 hover:text-red-400"
              }`}
            >
              <ShieldAlert className="w-3 h-3" />
              <span>Critical ({criticalCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setMapLayer("resolved")}
              className={`px-2 py-1 rounded-lg font-bold transition flex items-center space-x-1 ${
                mapLayer === "resolved" ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-emerald-400"
              }`}
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>Resolved ({resolvedCount})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Target Mode HUD Banner */}
      {isPinningOnMap && (
        <div className="px-4 py-2 bg-amber-955/80 border border-amber-800/60 rounded-xl text-amber-300 text-xs font-mono flex items-center justify-between animate-pulse">
          <div className="flex items-center space-x-2">
            <Target className="w-4 h-4 text-amber-400" />
            <span><strong>Click anywhere on the map to set issue location pin!</strong></span>
          </div>
          <span className="text-[10px] bg-amber-900/60 px-2 py-0.5 rounded border border-amber-700/50">
            {newLat}, {newLng}
          </span>
        </div>
      )}

      {/* Real Map Canvas Container */}
      <div className="relative rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
        <div
          ref={mapContainerRef}
          className="w-full aspect-[16/9] md:aspect-[4/3] max-h-[420px] bg-slate-950 z-0 cursor-crosshair"
        />
      </div>
    </div>
  );
};
