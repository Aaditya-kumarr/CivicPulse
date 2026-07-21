import React from "react";
import {
  Sparkles,
  MapPin,
  Camera,
  Trash2,
  Send,
  Search,
  ThumbsUp,
  ThumbsDown,
  CheckCircle,
  MessageSquare,
  Compass,
  Map,
  Check,
  Lock,
  User,
  LogIn,
  Navigation
} from "lucide-react";
import { Report, UserSession } from "../types";
import { InteractiveMap } from "./InteractiveMap";

interface CitizenPortalProps {
  reports: Report[];
  filteredReports: Report[];
  selectedReport: Report | null;
  setSelectedReport: (report: Report | null) => void;
  userSession: UserSession | null;
  onOpenAuthModal: () => void;
  newTitle: string;
  setNewTitle: (val: string) => void;
  newDesc: string;
  setNewDesc: (val: string) => void;
  newCategory: string;
  setNewCategory: (val: string) => void;
  newAddress: string;
  newLat: number;
  newLng: number;
  imageFile: string | null;
  setImageFile: (val: string | null) => void;
  isPinningOnMap: boolean;
  setIsPinningOnMap: (val: boolean) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  categoryFilter: string;
  setCategoryFilter: (val: string) => void;
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  citizenMobileView: "feed" | "map";
  setCitizenMobileView: (view: "feed" | "map") => void;
  commentText: string;
  setCommentText: (text: string) => void;
  handleSubmitReport: (e: React.FormEvent) => void;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSetLocation: (lat: number, lng: number, address?: string) => void;
  getMapCoordinates: (lat: number, lng: number) => { x: number; y: number };
  handleVote: (reportId: string, direction: "up" | "down") => void;
  handleComment: (e: React.FormEvent, reportId: string, author: string, role: "citizen" | "official") => void;
  triggerNotification: (text: string, type?: "success" | "info") => void;
}

export const CitizenPortal: React.FC<CitizenPortalProps> = ({
  filteredReports,
  selectedReport,
  setSelectedReport,
  userSession,
  onOpenAuthModal,
  newTitle,
  setNewTitle,
  newDesc,
  setNewDesc,
  newCategory,
  setNewCategory,
  newAddress,
  newLat,
  newLng,
  imageFile,
  setImageFile,
  isPinningOnMap,
  setIsPinningOnMap,
  fileInputRef,
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  statusFilter,
  setStatusFilter,
  citizenMobileView,
  setCitizenMobileView,
  commentText,
  setCommentText,
  handleSubmitReport,
  handleImageUpload,
  handleSetLocation,
  getMapCoordinates,
  handleVote,
  handleComment,
  triggerNotification,
}) => {

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userSession) {
      triggerNotification("Registered profile required to file complaints. Please sign in.", "info");
      onOpenAuthModal();
      return;
    }
    handleSubmitReport(e);
  };

  const handleUseGPSLocation = () => {
    if (!userSession) {
      triggerNotification("Please sign in to use GPS location.", "info");
      onOpenAuthModal();
      return;
    }

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    triggerNotification("Acquiring GPS location...", "info");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        handleSetLocation(lat, lng);
      },
      (err) => {
        console.error("GPS Error:", err);
        triggerNotification("GPS location unavailable. Please pick a location on the map.", "info");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const categoryChips = [
    { label: "All", value: "all" },
    { label: "❓ Other", value: "Other" },
    { label: "🛣️ Roads", value: "Roads & Sidewalks" },
    { label: "💧 Water", value: "Water & Sanitation" },
    { label: "⚡ Power", value: "Power & Lighting" },
    { label: "🧹 Waste", value: "Sanitation & Waste" },
    { label: "🛡️ Safety", value: "Vandalism & Safety" },
  ];

  return (
    <div className="space-y-6">
      {/* Mobile sub-navigation toggle */}
      <div className="flex lg:hidden bg-slate-955 border border-slate-850 p-1 rounded-xl w-full">
        <button
          type="button"
          onClick={() => setCitizenMobileView("feed")}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-medium transition-all ${
            citizenMobileView === "feed" ? "bg-indigo-600 text-white font-bold shadow" : "text-slate-400"
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Report & Feed</span>
        </button>
        <button
          type="button"
          onClick={() => setCitizenMobileView("map")}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-medium transition-all ${
            citizenMobileView === "map" ? "bg-indigo-600 text-white font-bold shadow" : "text-slate-400"
          }`}
        >
          <Map className="w-3.5 h-3.5" />
          <span>Map & Details {selectedReport ? "●" : ""}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Friendly Reporting Form & Scannable Feed */}
        <div className={`lg:col-span-5 space-y-6 ${citizenMobileView === "feed" ? "block" : "hidden lg:block"}`}>
          
          {/* Minimal Issue Reporting Card */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 md:p-6 space-y-4 shadow-xl text-slate-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-bold font-display text-white tracking-tight">Report a Local Problem</h2>
                <p className="text-[11px] text-slate-400">Instantly routed to city maintenance crews</p>
              </div>
              <span className="px-2.5 py-1 bg-indigo-955/60 text-indigo-300 border border-indigo-800/40 font-mono text-[10px] font-bold rounded-full flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-indigo-400 animate-spin" />
                <span>AI Verified</span>
              </span>
            </div>

            {/* Auth Banner */}
            {!userSession ? (
              <div className="p-4 bg-indigo-955/70 border border-indigo-900/60 rounded-2xl space-y-2 text-left">
                <div className="flex items-center space-x-2 text-indigo-300 font-bold text-xs">
                  <Lock className="w-4 h-4 text-indigo-400" />
                  <span>Sign In Required to File Reports</span>
                </div>
                <p className="text-[11px] text-slate-350 leading-relaxed">
                  Only registered Citizen Scouts and City Inspectors can log new complaints to prevent spam.
                </p>
                <button
                  type="button"
                  onClick={onOpenAuthModal}
                  className="w-full mt-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-lg shadow-indigo-500/20 transition cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In / Create Account</span>
                </button>
              </div>
            ) : (
              <div className="p-3 bg-emerald-955/40 border border-emerald-900/40 rounded-xl text-xs text-emerald-300 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-emerald-400" />
                  <span>Logged in as <strong>{userSession.name}</strong></span>
                </div>
                <span className="font-mono text-[9px] bg-emerald-900/60 text-emerald-300 px-2 py-0.5 rounded-full font-bold">VERIFIED SCOUT</span>
              </div>
            )}

            <form onSubmit={onFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  1. What's the problem? <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., Deep pothole on Main St, Ruptured water line..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950/70 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-550 transition"
                  required
                  disabled={!userSession}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  2. Tell us what happened <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Give quick details, traffic hazards, or nearby landmarks..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950/70 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-550 transition"
                  required
                  disabled={!userSession}
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">3. Issue Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950/70 border border-slate-800 rounded-xl focus:outline-none text-slate-200 transition"
                  disabled={!userSession}
                >
                  <option value="Other">❓ Other / General Issue</option>
                  <option value="Roads & Sidewalks">🛣️ Roads & Sidewalks</option>
                  <option value="Water & Sanitation">💧 Water & Sanitation</option>
                  <option value="Power & Lighting">⚡ Power & Lighting</option>
                  <option value="Sanitation & Waste">🧹 Sanitation & Waste</option>
                  <option value="Vandalism & Safety">🛡️ Vandalism & Safety</option>
                </select>
              </div>

              {/* GPS Location Buttons */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">4. Issue Location</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleUseGPSLocation}
                    disabled={!userSession}
                    className={`flex items-center justify-center space-x-1.5 px-3 py-2 text-xs font-bold border rounded-xl transition cursor-pointer ${
                      !userSession
                        ? "bg-slate-955/20 border-slate-850 text-slate-600 cursor-not-allowed"
                        : "bg-indigo-955/80 hover:bg-indigo-900 border-indigo-700/60 text-indigo-300"
                    }`}
                  >
                    <Navigation className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Use GPS Location</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (!userSession) {
                        triggerNotification("Please sign in to pick map location.", "info");
                        onOpenAuthModal();
                        return;
                      }
                      setIsPinningOnMap(true);
                      setCitizenMobileView("map");
                      triggerNotification("Click anywhere on the map grid to set location!", "info");
                    }}
                    disabled={!userSession}
                    className={`flex items-center justify-center space-x-1.5 px-3 py-2 text-xs font-bold border rounded-xl transition cursor-pointer ${
                      !userSession
                        ? "bg-slate-955/20 border-slate-850 text-slate-600 cursor-not-allowed"
                        : isPinningOnMap 
                          ? "bg-amber-955/40 border-amber-800 text-amber-400 animate-pulse" 
                          : "bg-slate-950/40 hover:bg-slate-900 border-slate-800 text-slate-300"
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isPinningOnMap ? "Click Map..." : "Pick on Map"}</span>
                  </button>
                </div>
              </div>

              {newAddress && (
                <div className="px-3.5 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-[11px] text-slate-300 font-mono flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="truncate">{newAddress}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Photo Evidence</label>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (!userSession) {
                        triggerNotification("Please sign in to upload photos.", "info");
                        onOpenAuthModal();
                        return;
                      }
                      fileInputRef.current?.click();
                    }}
                    disabled={!userSession}
                    className={`flex items-center space-x-1.5 px-3.5 py-2 border border-dashed text-xs font-bold rounded-xl transition cursor-pointer ${
                      !userSession
                        ? "border-slate-850 text-slate-600 cursor-not-allowed bg-slate-955/20"
                        : "border-slate-800 hover:border-slate-700 bg-slate-950/40 text-slate-300"
                    }`}
                  >
                    <Camera className="w-4 h-4 text-slate-400" />
                    <span>Attach Photo</span>
                  </button>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  {imageFile ? (
                    <div className="relative h-10 w-16 bg-slate-900 border border-slate-800 rounded-lg overflow-hidden flex items-center justify-center">
                      <img src={imageFile} alt="Evidence preview" className="object-cover h-full w-full" />
                      <button
                        type="button"
                        onClick={() => setImageFile(null)}
                        className="absolute top-0 right-0 p-0.5 bg-red-600 text-white rounded-bl"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-500">Optional photo</span>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition shadow-lg ${
                  !userSession
                    ? "bg-slate-800 text-slate-400 cursor-pointer"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20 cursor-pointer"
                }`}
              >
                {!userSession ? (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Sign In to Submit Report</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit & Dispatch Repair Team</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Minimal Scannable Feed */}
          <div className="space-y-3 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Community Issues ({filteredReports.length})</h3>
            </div>

            {/* Quick Category Filter Chips */}
            <div className="flex bg-slate-955 border border-slate-850 p-1 rounded-xl overflow-x-auto whitespace-nowrap scrollbar-none gap-1">
              {categoryChips.map((chip) => (
                <button
                  key={chip.value}
                  type="button"
                  onClick={() => setCategoryFilter(chip.value)}
                  className={`px-3 py-1 text-xs rounded-lg font-bold transition flex-shrink-0 cursor-pointer ${
                    categoryFilter === chip.value
                      ? "bg-indigo-600 text-white shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search issues or street name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs bg-slate-900/60 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-550 transition"
              />
            </div>

            {/* Scannable Cards */}
            <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
              {filteredReports.length === 0 ? (
                <div className="p-8 text-center bg-slate-900/30 rounded-2xl border border-dashed border-slate-800 text-slate-500 text-xs">
                  No issues found matching your filters.
                </div>
              ) : (
                filteredReports.map((r) => {
                  const statusBadge: Record<string, { label: string; style: string }> = {
                    Reported: { label: "Reported", style: "bg-amber-955/60 text-amber-400 border-amber-900/50" },
                    Verified: { label: "Verified", style: "bg-blue-955/60 text-blue-400 border-blue-900/50" },
                    In_Progress: { label: "In Progress", style: "bg-purple-955/60 text-purple-400 border-purple-900/50" },
                    Resolved: { label: "Resolved ✓", style: "bg-emerald-955/60 text-emerald-400 border-emerald-900/50" }
                  };

                  const isSelected = selectedReport?.id === r.id;

                  return (
                    <div
                      key={r.id}
                      onClick={() => {
                        setSelectedReport(r);
                        setCitizenMobileView("map");
                      }}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer text-left ${
                        isSelected
                          ? "bg-slate-900 border-indigo-500 shadow-lg"
                          : "bg-slate-900/40 text-slate-300 hover:bg-slate-900/70 border-slate-800/80"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <span className={`px-2.5 py-0.5 text-[9.5px] font-mono font-bold uppercase tracking-wider border rounded-full ${statusBadge[r.status]?.style}`}>
                          {statusBadge[r.status]?.label}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          Severity: <strong className={r.severity >= 8 ? "text-red-400 font-bold" : "text-amber-400"}>{r.severity}/10</strong>
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-white truncate">{r.title}</h4>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mb-2">
                        {r.description}
                      </p>

                      <div className="flex items-center justify-between text-[10px] font-mono border-t pt-2 border-slate-800">
                        <span className="flex items-center space-x-1 text-slate-400">
                          <MapPin className="w-3 h-3 text-red-400" />
                          <span className="truncate max-w-[130px]">{r.address.split(",")[0]}</span>
                        </span>
                        <span className="text-emerald-400 font-bold flex items-center space-x-1">
                          <ThumbsUp className="w-3 h-3" />
                          <span>{r.upvotes} validations</span>
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Real Leaflet Map & Card Inspector */}
        <div className={`lg:col-span-7 space-y-6 ${citizenMobileView === "map" ? "block" : "hidden lg:block"}`}>
          <InteractiveMap
            filteredReports={filteredReports}
            selectedReport={selectedReport}
            setSelectedReport={setSelectedReport}
            isPinningOnMap={isPinningOnMap}
            handleSetLocation={handleSetLocation}
            getMapCoordinates={getMapCoordinates}
            newLat={newLat}
            newLng={newLng}
          />

          {selectedReport ? (
            <div className="bg-slate-900/60 rounded-3xl border border-slate-800 shadow-xl overflow-hidden text-left animate-fade-in-up">
              <div className="relative h-44 bg-slate-955 overflow-hidden">
                <img
                  src={selectedReport.imageUrl}
                  alt={selectedReport.title}
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-5 text-white">
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-slate-300 mb-1">
                    <span className="px-2 py-0.5 bg-indigo-955/60 text-indigo-300 border border-indigo-800/40 rounded">
                      {selectedReport.category}
                    </span>
                    <span>•</span>
                    <span>{new Date(selectedReport.createdAt).toLocaleString()}</span>
                  </div>
                  <h3 className="text-lg font-bold font-display leading-tight">{selectedReport.title}</h3>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="bg-slate-955/40 p-2.5 rounded-xl border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-400">STATUS</p>
                    <p className="text-xs font-bold text-slate-200 font-display uppercase tracking-wider">
                      {selectedReport.status.replace("_", " ")}
                    </p>
                  </div>

                  <div className="bg-slate-955/40 p-2.5 rounded-xl border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-400">SEVERITY LEVEL</p>
                    <p className={`text-xs font-extrabold font-display ${selectedReport.severity >= 8 ? "text-red-400" : "text-amber-400"}`}>
                      {selectedReport.severity} / 10
                    </p>
                  </div>

                  <div className="bg-slate-955/40 p-2.5 rounded-xl border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-400">AI CONFIDENCE</p>
                    <p className="text-xs font-bold text-slate-200 font-mono">
                      {selectedReport.confidence}%
                    </p>
                  </div>

                  <div className="bg-slate-955/40 p-2.5 rounded-xl border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-400">DISPATCHED TO</p>
                    <p className="text-[10px] font-semibold text-slate-200 truncate" title={selectedReport.department}>
                      {selectedReport.department}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <h4 className="font-bold text-slate-400">Issue Details</h4>
                  <p className="text-slate-300 leading-relaxed">{selectedReport.description}</p>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 bg-slate-955/40 rounded-xl border border-slate-800 gap-3">
                  <div className="flex items-center space-x-2 text-[11px] font-mono text-slate-400">
                    <MapPin className="w-4 h-4 text-red-400 flex-shrink-0" />
                    <span className="truncate">{selectedReport.address}</span>
                  </div>

                  <div className="flex items-center space-x-1.5 self-end sm:self-auto">
                    <span className="text-[10px] font-mono text-slate-500 mr-1.5">Validate:</span>
                    <button
                      onClick={() => {
                        if (!userSession) {
                          triggerNotification("Sign in required to validate civic reports.", "info");
                          onOpenAuthModal();
                          return;
                        }
                        handleVote(selectedReport.id, "up");
                      }}
                      className="flex items-center space-x-1 px-3 py-1 bg-slate-900 border border-slate-800 hover:bg-emerald-955/40 hover:border-emerald-750/50 hover:text-emerald-400 rounded-lg text-[10px] font-semibold transition cursor-pointer"
                    >
                      <ThumbsUp className="w-3 h-3 text-emerald-400" />
                      <span>Verify ({selectedReport.upvotes})</span>
                    </button>
                    <button
                      onClick={() => {
                        if (!userSession) {
                          triggerNotification("Sign in required to flag civic reports.", "info");
                          onOpenAuthModal();
                          return;
                        }
                        handleVote(selectedReport.id, "down");
                      }}
                      className="flex items-center space-x-1 px-3 py-1 bg-slate-900 border border-slate-800 hover:bg-red-955/40 hover:border-red-750/50 hover:text-red-400 rounded-lg text-[10px] font-semibold transition cursor-pointer"
                    >
                      <ThumbsDown className="w-3 h-3 text-red-400" />
                      <span>Flag ({selectedReport.downvotes})</span>
                    </button>
                  </div>
                </div>

                {selectedReport.status === "Resolved" && (
                  <div className="p-4 bg-emerald-955/20 border border-emerald-900/50 rounded-xl space-y-3">
                    <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>Official Resolution Proof</span>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      {selectedReport.resolutionImage && (
                        <img
                          src={selectedReport.resolutionImage}
                          alt="Official Resolution Proof"
                          className="w-full sm:w-28 h-20 object-cover rounded-lg border border-emerald-900/50 flex-shrink-0"
                        />
                      )}
                      <div className="text-xs text-emerald-300 leading-relaxed">
                        <p className="font-semibold mb-0.5 text-emerald-400">Inspector Resolution Notes:</p>
                        <p>{selectedReport.resolutionNotes || "Repair certified and completed by municipal crew."}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="border-t border-slate-800 pt-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 flex items-center space-x-1.5 uppercase tracking-wider">
                    <MessageSquare className="w-4 h-4 text-slate-500" />
                    <span>Neighbor Discussion ({selectedReport.comments.length})</span>
                  </h4>

                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {selectedReport.comments.length === 0 ? (
                      <p className="text-xs text-slate-500 italic">No comments posted yet. Be the first to share an update!</p>
                    ) : (
                      selectedReport.comments.map((comm) => (
                        <div key={comm.id} className="p-2.5 bg-slate-955/40 border border-slate-800 rounded-lg text-xs space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-bold text-slate-300 flex items-center space-x-1">
                              <span>{comm.author}</span>
                              {comm.role === "official" && (
                                <span className="px-1.5 py-0.2 bg-indigo-955/60 text-indigo-300 font-mono text-[8px] border border-indigo-900/50 rounded uppercase font-bold">
                                  Official
                                </span>
                              )}
                            </span>
                            <span className="text-slate-500">{new Date(comm.createdAt).toLocaleTimeString()}</span>
                          </div>
                          <p className="text-slate-350 leading-normal">{comm.text}</p>
                        </div>
                      ))
                    )}
                  </div>

                  <form onSubmit={(e) => {
                    if (!userSession) {
                      e.preventDefault();
                      triggerNotification("Sign in required to post comments.", "info");
                      onOpenAuthModal();
                      return;
                    }
                    handleComment(e, selectedReport.id, userSession.name, userSession.role);
                  }} className="flex space-x-2">
                    <input
                      type="text"
                      placeholder={userSession ? "Post an update or detail..." : "Sign in to post comments..."}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      disabled={!userSession}
                      className="flex-1 px-3 py-2 text-xs bg-slate-955 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-550 disabled:opacity-50"
                    />
                    <button
                      type="submit"
                      disabled={!userSession}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition disabled:opacity-50 cursor-pointer"
                    >
                      Send
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-20 text-center bg-slate-900/40 rounded-3xl border border-dashed border-slate-800 text-slate-400">
              <Compass className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p className="text-sm font-medium">Select an issue from the feed to view map location & details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
