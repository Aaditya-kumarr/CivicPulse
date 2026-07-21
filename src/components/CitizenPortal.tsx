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
  Activity,
  CheckCircle,
  MessageSquare,
  Compass,
  Map,
  Check,
  Lock,
  User,
  LogIn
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
  handleMapClick: (e: React.MouseEvent<SVGSVGElement>) => void;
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
  handleMapClick,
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

  return (
    <div className="space-y-4">
      <div className="flex lg:hidden bg-slate-950 border border-slate-850 p-1 rounded-xl w-full">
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
          <span>Map & Audits {selectedReport ? "●" : ""}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Hand: Reporting Form & Active Lists */}
        <div className={`lg:col-span-5 space-y-6 ${citizenMobileView === "feed" ? "block" : "hidden lg:block"}`}>
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-lg text-slate-200">
            <div className="flex items-center justify-between border-b border-slate-850 pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" />
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Report Hyperlocal Issue</h2>
              </div>
              <span className="px-2 py-0.5 bg-indigo-950/60 text-indigo-300 border border-indigo-800/40 font-mono text-[10px] rounded-full">
                AI Auto-Routed
              </span>
            </div>

            {/* Auth Gate Notification Bar */}
            {!userSession ? (
              <div className="p-4 bg-indigo-955/60 border border-indigo-900/60 rounded-2xl space-y-2 text-left">
                <div className="flex items-center space-x-2 text-indigo-300 font-bold text-xs">
                  <Lock className="w-4 h-4 text-indigo-400" />
                  <span>Registered Account Required to File Complaints</span>
                </div>
                <p className="text-[11px] text-slate-350 leading-relaxed">
                  Only registered Citizen Scouts and Municipal Officials can log new complaints and upload visual evidence.
                </p>
                <button
                  type="button"
                  onClick={onOpenAuthModal}
                  className="w-full mt-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-lg shadow-indigo-500/20 transition cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In / Create Account to File Report</span>
                </button>
              </div>
            ) : (
              <div className="p-2.5 bg-emerald-955/40 border border-emerald-900/40 rounded-xl text-[11px] text-emerald-300 flex items-center justify-between">
                <div className="flex items-center space-x-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Reporting as <strong>{userSession.name}</strong> ({userSession.badge})</span>
                </div>
                <span className="font-mono text-[10px] bg-emerald-900/50 text-emerald-300 px-1.5 py-0.5 rounded font-bold">VERIFIED</span>
              </div>
            )}

            <form onSubmit={onFormSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Issue Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ruptured Water Main leaking extensively"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-slate-950/60 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-500 transition"
                  required
                  disabled={!userSession}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Details & Descriptive Context <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Be specific. Detail exact damage, active hazards, traffic blockages, or nearby land markers..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-slate-950/60 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-500 transition"
                  required
                  disabled={!userSession}
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">General Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-slate-950/60 border border-slate-800 rounded-xl focus:outline-none text-slate-200 transition"
                    disabled={!userSession}
                  >
                    <option value="Roads & Sidewalks">Roads & Sidewalks</option>
                    <option value="Water & Sanitation">Water & Sanitation</option>
                    <option value="Power & Lighting">Power & Lighting</option>
                    <option value="Sanitation & Waste">Sanitation & Waste</option>
                    <option value="Vandalism & Safety">Vandalism & Safety</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    GPS Coordinate Pin
                  </label>
                  <div className="flex space-x-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (!userSession) {
                          triggerNotification("Please sign in to drop map coordinate pins.", "info");
                          onOpenAuthModal();
                          return;
                        }
                        setIsPinningOnMap(true);
                        triggerNotification("Click anywhere on the map to set coordinates!", "info");
                      }}
                      disabled={!userSession}
                      className={`flex-1 flex items-center justify-center space-x-1 px-3 py-2 text-xs font-bold border rounded-xl transition ${
                        !userSession
                          ? "bg-slate-950/20 border-slate-850 text-slate-600 cursor-not-allowed"
                          : isPinningOnMap 
                            ? "bg-amber-955/40 border-amber-800 text-amber-450 animate-pulse" 
                            : "bg-slate-950/40 hover:bg-slate-900/40 border-slate-800 text-slate-300"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{isPinningOnMap ? "Pinning..." : "Locate on Map"}</span>
                    </button>
                  </div>
                </div>
              </div>

              {newAddress && (
                <div className="px-3 py-1.5 bg-slate-950/40 border border-slate-850 rounded-lg text-[11px] text-slate-300 font-mono flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-450" />
                  <span className="truncate">{newAddress}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Visual Evidence (Required for verification)</label>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (!userSession) {
                        triggerNotification("Please sign in to upload photo evidence.", "info");
                        onOpenAuthModal();
                        return;
                      }
                      fileInputRef.current?.click();
                    }}
                    disabled={!userSession}
                    className={`flex items-center space-x-1.5 px-3 py-2 border border-dashed text-xs font-bold rounded-xl transition ${
                      !userSession
                        ? "border-slate-850 text-slate-600 cursor-not-allowed bg-slate-950/20"
                        : "border-slate-800 hover:border-slate-700 bg-slate-950/40 hover:bg-slate-900/40 text-slate-300"
                    }`}
                  >
                    <Camera className="w-4 h-4 text-slate-450" />
                    <span>Upload Photo</span>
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
                      <img src={imageFile} alt="Evidence base64 preview" className="object-cover h-full w-full" />
                      <button
                        type="button"
                        onClick={() => setImageFile(null)}
                        className="absolute top-0 right-0 p-0.5 bg-red-600 text-white rounded-bl"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-500">No evidence attached (AI mock image used by default)</span>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition shadow-lg ${
                  !userSession
                    ? "bg-slate-800 text-slate-400 cursor-pointer"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20"
                }`}
              >
                {!userSession ? (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Sign In to Run CivicPulse Router</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Run CivicPulse Router Pipeline</span>
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="space-y-3 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Civic Feed</h3>
              <span className="text-[10px] font-mono font-medium text-slate-500">
                Showing {filteredReports.length} reports
              </span>
            </div>

            <div className="bg-slate-900/40 p-3 rounded-2xl border border-slate-800 space-y-2.5 shadow-md">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search title, details, or address..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-500 transition"
                />
              </div>

              <div className="flex gap-2">
                <div className="flex-1">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full px-2 py-1 text-[11px] bg-slate-950 border border-slate-800 rounded-lg text-slate-300 font-medium focus:outline-none"
                  >
                    <option value="all">All Categories</option>
                    <option value="Roads & Sidewalks">Roads & Sidewalks</option>
                    <option value="Water & Sanitation">Water & Sanitation</option>
                    <option value="Power & Lighting">Power & Lighting</option>
                    <option value="Sanitation & Waste">Sanitation & Waste</option>
                    <option value="Vandalism & Safety">Vandalism & Safety</option>
                  </select>
                </div>

                <div className="flex-1">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-2 py-1 text-[11px] bg-slate-950 border border-slate-800 rounded-lg text-slate-300 font-medium focus:outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="Reported">Reported</option>
                    <option value="Verified">Verified</option>
                    <option value="In_Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
              {filteredReports.length === 0 ? (
                <div className="p-8 text-center bg-slate-900/30 rounded-2xl border border-dashed border-slate-800 text-slate-500 text-xs">
                  No issues found matching your filters.
                </div>
              ) : (
                filteredReports.map((r) => {
                  const statusStyles: Record<string, string> = {
                    Reported: "bg-amber-955/40 text-amber-400 border-amber-900/50",
                    Verified: "bg-blue-955/40 text-blue-400 border-blue-900/50",
                    In_Progress: "bg-purple-955/40 text-purple-400 border-purple-900/50",
                    Resolved: "bg-emerald-955/40 text-emerald-400 border-emerald-900/50"
                  };
                  const borderColors: Record<string, string> = {
                    Reported: "border-l-amber-500",
                    Verified: "border-l-blue-500",
                    In_Progress: "border-l-purple-500",
                    Resolved: "border-l-emerald-500"
                  };

                  return (
                    <div
                      key={r.id}
                      onClick={() => {
                        setSelectedReport(r);
                        setCitizenMobileView("map");
                      }}
                      className={`p-3.5 rounded-xl border border-l-2 ${borderColors[r.status] || "border-l-indigo-500"} transition-all cursor-pointer text-left ${
                        selectedReport?.id === r.id
                          ? "bg-slate-900 border-slate-700 shadow-md transform scale-[1.01]"
                          : "bg-slate-900/30 text-slate-300 hover:bg-slate-900/50 border-slate-800/60"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <span className={`px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider border rounded-full ${
                          selectedReport?.id === r.id ? "bg-white/20 text-white border-white/25" : statusStyles[r.status]
                        }`}>
                          {r.status.replace("_", " ")}
                        </span>
                        <span className={`text-[10px] font-mono ${selectedReport?.id === r.id ? "text-slate-300" : "text-slate-400"}`}>
                          Severity Score: <strong className={r.severity >= 8 ? "text-red-500 font-bold" : "font-medium"}>{r.severity}/10</strong>
                        </span>
                      </div>

                      <h4 className="text-xs font-bold truncate">{r.title}</h4>
                      <p className={`text-[11px] line-clamp-1 mb-2 ${selectedReport?.id === r.id ? "text-slate-300" : "text-slate-500"}`}>
                        {r.description}
                      </p>

                      <div className="flex items-center justify-between text-[10px] font-mono mt-1 border-t pt-1.5 border-slate-100/10">
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3 text-red-500" />
                          <span className="max-w-[120px] truncate">{r.address.split(",")[0]}</span>
                        </span>
                        <span className="flex items-center space-x-1.5">
                          <ThumbsUp className="w-3 h-3 text-emerald-500" />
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

        {/* Right Hand: Interactive Map & Selected Details */}
        <div className={`lg:col-span-7 space-y-6 ${citizenMobileView === "map" ? "block" : "hidden lg:block"}`}>
          <InteractiveMap
            filteredReports={filteredReports}
            selectedReport={selectedReport}
            setSelectedReport={setSelectedReport}
            isPinningOnMap={isPinningOnMap}
            handleMapClick={handleMapClick}
            getMapCoordinates={getMapCoordinates}
            newLat={newLat}
            newLng={newLng}
          />

          {selectedReport ? (
            <div className="bg-slate-900/40 rounded-3xl border border-slate-800 shadow-lg overflow-hidden text-left animate-fade-in-up">
              <div className="relative h-44 bg-slate-950 overflow-hidden">
                <img
                  src={selectedReport.imageUrl}
                  alt={selectedReport.title}
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-5 text-white">
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-slate-300 mb-1">
                    <span className="px-2 py-0.5 bg-indigo-950/60 text-indigo-300 border border-indigo-800/40 rounded">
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
                  <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-400">STATUS</p>
                    <p className="text-xs font-bold text-slate-300 font-display uppercase tracking-wider">
                      {selectedReport.status.replace("_", " ")}
                    </p>
                  </div>

                  <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-400">SEVERITY LEVEL</p>
                    <p className={`text-xs font-extrabold font-display ${selectedReport.severity >= 8 ? "text-red-400" : "text-amber-400"}`}>
                      {selectedReport.severity} / 10
                    </p>
                  </div>

                  <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-400">AI CONFIDENCE</p>
                    <p className="text-xs font-bold text-slate-300 font-mono">
                      {selectedReport.confidence}%
                    </p>
                  </div>

                  <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-400">MUNICIPAL ROUTING</p>
                    <p className="text-[10px] font-semibold text-slate-300 truncate" title={selectedReport.department}>
                      {selectedReport.department}
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <h4 className="font-bold text-slate-400">Scout Description</h4>
                  <p className="text-slate-300 leading-relaxed">{selectedReport.description}</p>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 bg-slate-950/40 rounded-xl border border-slate-800 gap-3">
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
                      className="flex items-center space-x-1 px-3 py-1 bg-slate-900 border border-slate-800 hover:bg-emerald-950/40 hover:border-emerald-750/50 hover:text-emerald-400 rounded-lg text-[10px] font-semibold transition"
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
                      className="flex items-center space-x-1 px-3 py-1 bg-slate-900 border border-slate-800 hover:bg-red-955/40 hover:border-red-750/50 hover:text-red-400 rounded-lg text-[10px] font-semibold transition"
                    >
                      <ThumbsDown className="w-3 h-3 text-red-400" />
                      <span>Flag ({selectedReport.downvotes})</span>
                    </button>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-955 text-white border border-slate-800 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 text-xs text-red-405 font-semibold font-display">
                      <Activity className="w-4 h-4 animate-pulse" />
                      <span>CivicPulse Anti-Fraud Diagnostics</span>
                    </div>
                    <span className={`px-2 py-0.5 text-[9px] font-mono rounded ${
                      selectedReport.fraudCheck.isSpam ? "bg-red-500 text-white" : "bg-emerald-950/60 text-emerald-450 border border-emerald-900/50"
                    }`}>
                      {selectedReport.fraudCheck.isSpam ? "SPAM RISK FLAG" : "AUDIT SECURE"}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 font-mono">
                    {selectedReport.fraudCheck.reason} (Spam Likelihood: {selectedReport.fraudCheck.score}%)
                  </p>
                </div>

                {selectedReport.status === "Resolved" && (
                  <div className="p-4 bg-emerald-950/20 border border-emerald-900/50 rounded-xl space-y-3">
                    <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>Official Resolution Dispatch Report</span>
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
                        <p className="font-semibold mb-0.5 text-emerald-400">Official Resolution Notes:</p>
                        <p>{selectedReport.resolutionNotes || "Infrastructure repair has been fully certified and completed."}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="border-t border-slate-850 pt-4 space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 flex items-center space-x-1.5 uppercase tracking-wider">
                    <MessageSquare className="w-4 h-4 text-slate-500" />
                    <span>Community Coordination Forum ({selectedReport.comments.length})</span>
                  </h4>

                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {selectedReport.comments.length === 0 ? (
                      <p className="text-xs text-slate-500 italic">No updates or citizen coordinates posted yet. Be the first to coordinate!</p>
                    ) : (
                      selectedReport.comments.map((comm) => (
                        <div key={comm.id} className="p-2.5 bg-slate-950/40 border border-slate-850 rounded-lg text-xs space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-bold text-slate-300 flex items-center space-x-1">
                              <span>{comm.author}</span>
                              {comm.role === "official" && (
                                <span className="px-1.5 py-0.2 bg-indigo-950/60 text-indigo-300 font-mono text-[8px] border border-indigo-900/50 rounded uppercase font-bold">
                                  Official
                                </span>
                              )}
                            </span>
                            <span className="text-slate-500">{new Date(comm.createdAt).toLocaleTimeString()}</span>
                          </div>
                          <p className="text-slate-355 leading-normal">{comm.text}</p>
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
                      placeholder={userSession ? "Post update, coordination alert, or verification detail..." : "Sign in to post comments..."}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      disabled={!userSession}
                      className="flex-1 px-3 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-lg focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-550 disabled:opacity-50"
                    />
                    <button
                      type="submit"
                      disabled={!userSession}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition disabled:opacity-50"
                    >
                      Send
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-20 text-center bg-slate-900/40 rounded-2xl border border-dashed border-slate-800 text-slate-400">
              <Compass className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p className="text-sm font-medium">Select a civic issue from the feed to examine AI audits.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
