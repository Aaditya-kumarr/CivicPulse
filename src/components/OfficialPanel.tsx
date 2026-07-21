import React from "react";
import { Sliders, Shield, AlertTriangle, CheckCircle, Trash2, Building, Activity, ChevronRight } from "lucide-react";
import { Report, MunicipalStats } from "../types";

interface OfficialPanelProps {
  reports: Report[];
  selectedReport: Report | null;
  setSelectedReport: (report: Report | null) => void;
  stats: MunicipalStats | null;
  officialQueueTab: "active" | "quarantine";
  setOfficialQueueTab: (tab: "active" | "quarantine") => void;
  officialMobileView: "queue" | "audit";
  setOfficialMobileView: (view: "queue" | "audit") => void;
  officialStatus: "Reported" | "Verified" | "In_Progress" | "Resolved";
  setOfficialStatus: (status: "Reported" | "Verified" | "In_Progress" | "Resolved") => void;
  officialNotes: string;
  setOfficialNotes: (notes: string) => void;
  officialImage: string;
  setOfficialImage: (image: string) => void;
  handleResolve: (e: React.FormEvent, reportId: string) => void;
  handleVerifyQuarantine: (reportId: string, action: "approve" | "reject") => void;
}

export const OfficialPanel: React.FC<OfficialPanelProps> = ({
  reports,
  selectedReport,
  setSelectedReport,
  stats,
  officialQueueTab,
  setOfficialQueueTab,
  officialMobileView,
  setOfficialMobileView,
  officialStatus,
  setOfficialStatus,
  officialNotes,
  setOfficialNotes,
  officialImage,
  setOfficialImage,
  handleResolve,
  handleVerifyQuarantine,
}) => {
  return (
    <div className="space-y-6">
      {/* Executive Municipal Metrics header summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-left">
        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl">
          <p className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-wider mb-1">Total System Tickets</p>
          <p className="text-2xl font-extrabold font-display text-white">{stats?.total || reports.length}</p>
          <span className="text-[10px] text-indigo-400 font-mono">Real-time Node Registry</span>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl">
          <p className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-wider mb-1">Resolution SLA Rate</p>
          <p className="text-2xl font-extrabold font-display text-emerald-400">{stats?.resolutionRate || 80}%</p>
          <span className="text-[10px] text-emerald-500 font-mono font-bold">Target &gt; 85%</span>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl">
          <p className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-wider mb-1">Avg Resolution Time</p>
          <p className="text-2xl font-extrabold font-display text-blue-400">{stats?.averageResolutionHours || 18.5}h</p>
          <span className="text-[10px] text-slate-400 font-mono">10x faster than legacy 311</span>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl">
          <p className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-wider mb-1">Citizen Trust Rating</p>
          <p className="text-2xl font-extrabold font-display text-purple-400">{stats?.citizenSatisfactionScore || 92}%</p>
          <span className="text-[10px] text-purple-400 font-mono font-bold">+4.5% this month</span>
        </div>
      </div>

      {/* Mobile sub-navigation toggle */}
      <div className="flex lg:hidden bg-slate-950 border border-slate-850 p-1 rounded-xl w-full">
        <button
          type="button"
          onClick={() => setOfficialMobileView("queue")}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-medium transition-all ${
            officialMobileView === "queue" ? "bg-indigo-600 text-white font-bold shadow" : "text-slate-400"
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Dispatch Queue</span>
        </button>
        <button
          type="button"
          onClick={() => setOfficialMobileView("audit")}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-medium transition-all ${
            officialMobileView === "audit" ? "bg-indigo-600 text-white font-bold shadow" : "text-slate-400"
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Inspector Audit {selectedReport ? "●" : ""}</span>
        </button>
      </div>

      {/* Mid Section: Queue Priority & Official Control Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-left">
        {/* Prioritized Ticket Queue */}
        <div className={`lg:col-span-7 bg-slate-900/45 rounded-3xl border border-slate-800 shadow-lg p-5 space-y-4 ${officialMobileView === "queue" ? "block" : "hidden lg:block"}`}>
          <div className="flex justify-between items-center border-b border-slate-855 pb-3 flex-wrap gap-2">
            <div className="flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-indigo-400 animate-pulse" />
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">AI Dispatch Engine</h3>
            </div>
            
            <div className="flex bg-slate-950 p-1 border border-slate-800 rounded-xl space-x-1">
              <button
                type="button"
                onClick={() => {
                  setOfficialQueueTab("active");
                  const firstActive = reports.find(r => r.isQuarantined !== true);
                  if (firstActive) setSelectedReport(firstActive);
                }}
                className={`px-2.5 py-1 text-[9px] uppercase font-bold rounded-lg transition-all ${
                  officialQueueTab === "active"
                    ? "bg-indigo-600 text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Active ({reports.filter(r => r.isQuarantined !== true).length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setOfficialQueueTab("quarantine");
                  const firstQuar = reports.find(r => r.isQuarantined === true);
                  if (firstQuar) setSelectedReport(firstQuar);
                }}
                className={`px-2.5 py-1 text-[9px] uppercase font-bold rounded-lg transition-all flex items-center space-x-1 ${
                  officialQueueTab === "quarantine"
                    ? "bg-red-600 text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Shield className="w-3 h-3" />
                <span>AI Quarantine ({reports.filter(r => r.isQuarantined === true).length})</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
            {reports
              .filter(r => officialQueueTab === "active" ? r.isQuarantined !== true : r.isQuarantined === true)
              .map((r) => {
                const priorityScore = Math.round(r.severity * r.upvotes);
                const isSelected = selectedReport?.id === r.id;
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
                      setOfficialMobileView("audit");
                    }}
                    className={`p-3 rounded-xl border border-l-2 ${borderColors[r.status] || "border-l-indigo-500"} transition cursor-pointer flex justify-between items-center ${
                      isSelected ? "bg-slate-800/80 border-slate-700 text-white" : "bg-slate-900/30 border-slate-850 text-slate-300 hover:bg-slate-900/50"
                    }`}
                  >
                    <div className="space-y-1 max-w-[70%]">
                      <div className="flex items-center space-x-2">
                        <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 border rounded ${
                          r.isQuarantined 
                            ? "text-red-400 bg-red-955/30 border-red-900/40" 
                            : "text-indigo-400 bg-indigo-955/30 border-indigo-900/40"
                        }`}>
                          {r.isQuarantined 
                            ? (r.isDuplicate ? "DUPLICATE RISK" : "AI FLAG") 
                            : `Severity ${r.severity}`}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">{r.id}</span>
                      </div>
                      <h4 className="text-xs font-bold truncate text-slate-200">{r.title}</h4>
                      <p className="text-[10px] text-slate-400 truncate">{r.address}</p>
                    </div>

                    <div className="text-right flex-shrink-0 flex items-center space-x-4">
                      <div className="mr-2">
                        <p className="text-[9px] font-mono text-slate-500">
                          {r.isQuarantined ? "SPAM SCORE" : "PRIORITY"}
                        </p>
                        <p className={`text-sm font-bold font-display ${
                          r.isQuarantined 
                            ? (r.fraudCheck.score > 70 ? "text-red-400" : "text-amber-400") 
                            : (r.severity >= 8 ? "text-red-400 font-extrabold" : "text-amber-400")
                        }`}>
                          {r.isQuarantined ? `${r.fraudCheck.score}%` : priorityScore}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </div>
                  </div>
                );
              })}
            {reports.filter(r => officialQueueTab === "active" ? r.isQuarantined !== true : r.isQuarantined === true).length === 0 && (
              <div className="p-8 text-center bg-slate-900/20 rounded-xl border border-dashed border-slate-800 text-slate-500 text-xs">
                No reports in this queue. Everything cleared!
              </div>
            )}
          </div>
        </div>

        {/* Administrative Control Panel / AI Quarantine Verification Panel */}
        <div className={`lg:col-span-5 space-y-4 ${officialMobileView === "audit" ? "block" : "hidden lg:block"}`}>
          {selectedReport ? (
            selectedReport.isQuarantined ? (
              <div className="bg-slate-900/45 rounded-3xl border border-slate-800 shadow-lg p-5 space-y-4 animate-fade-in text-left">
                <div className="border-b border-slate-850 pb-3 flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <span className="px-2 py-0.5 bg-red-955/50 text-red-400 border border-red-900/40 font-mono text-[9px] rounded uppercase font-bold tracking-wider flex items-center space-x-1">
                        <AlertTriangle className="w-3 h-3 text-red-400 animate-pulse" />
                        <span>AI Quarantine Audit</span>
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-200 font-display mt-2 leading-snug">{selectedReport.title}</h3>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">{selectedReport.address}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Duplicate Check</span>
                      <span className={`px-2 py-0.5 text-[8px] font-mono rounded font-bold ${
                        selectedReport.isDuplicate 
                          ? "bg-amber-950/50 text-amber-400 border border-amber-900/50" 
                          : "bg-emerald-950/40 text-emerald-450 border border-emerald-900/40"
                      }`}>
                        {selectedReport.isDuplicate ? "ACTIVE DUPLICATE" : "UNIQUE"}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-normal">
                      {selectedReport.duplicateReasoning || "Unique report. No duplicate municipal tickets found in geo-vicinity."}
                    </p>

                    {selectedReport.isDuplicate && selectedReport.duplicateOf && (
                      <div className="mt-2 p-2 bg-slate-900 border border-slate-850 rounded-lg space-y-1">
                        <span className="text-[8px] font-mono text-indigo-400 font-bold uppercase">DUPLICATED ORIGINAL TICKET:</span>
                        {(() => {
                          const orig = reports.find(rt => rt.id === selectedReport.duplicateOf);
                          return orig ? (
                            <div>
                              <h5 className="text-[10.5px] font-bold text-slate-300 truncate">{orig.title}</h5>
                              <p className="text-[9px] text-slate-450 font-mono">ID: {orig.id} • Status: {orig.status.replace("_", " ")}</p>
                            </div>
                          ) : (
                            <p className="text-[10px] text-slate-400 font-mono">Incident reference: {selectedReport.duplicateOf}</p>
                          );
                        })()}
                      </div>
                    )}
                  </div>

                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Plausibility Check</span>
                      <span className={`px-2 py-0.5 text-[8px] font-mono rounded font-bold ${
                        selectedReport.isPlausible !== false 
                          ? "bg-emerald-950/40 text-emerald-450 border border-emerald-900/40" 
                          : "bg-red-950/40 text-red-400 border border-red-900/40"
                      }`}>
                        {selectedReport.isPlausible !== false ? "PLAUSIBLE" : "FAILED PLAUSIBILITY"}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-normal font-mono">
                      {selectedReport.plausibilityReason || "Validated as a physically realistic municipal issue."}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Spam Likelihood</span>
                      <span className={`px-2 py-0.5 text-[8px] font-mono rounded font-bold ${
                        selectedReport.fraudCheck.isSpam 
                          ? "bg-red-950/40 text-red-400 border border-red-900/40" 
                          : "bg-emerald-950/40 text-emerald-450 border border-emerald-900/40"
                      }`}>
                        SCORE: {selectedReport.fraudCheck.score}/100
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-normal">
                      {selectedReport.fraudCheck.reason}
                    </p>
                  </div>
                </div>

                <div className="relative rounded-xl overflow-hidden h-24 bg-slate-950 border border-slate-850">
                  <img 
                    src={selectedReport.imageUrl} 
                    alt="Evidence thumbnail" 
                    className="w-full h-full object-cover opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent flex items-end p-2">
                    <span className="text-[9px] font-mono text-slate-400">LAT: {selectedReport.latitude} • LNG: {selectedReport.longitude}</span>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-850">
                  <p className="text-[9px] font-mono text-slate-400 text-center uppercase tracking-wide">Select Dispatch Action</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleVerifyQuarantine(selectedReport.id, "approve")}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-lg shadow-emerald-550/20 transition cursor-pointer"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Approve & Release</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleVerifyQuarantine(selectedReport.id, "reject")}
                      className="bg-red-650 hover:bg-red-800 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-lg shadow-red-550/20 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Reject & Dismiss</span>
                    </button>
                  </div>
                  <p className="text-[8px] text-slate-550 text-center leading-normal">
                    Approve clears flags & releases to active civic feeds. Reject permanently dismisses the report.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900/45 rounded-3xl border border-slate-800 shadow-lg p-5 space-y-4">
                <div className="border-b border-slate-850 pb-3">
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">Currently Inspecting</h4>
                  <h3 className="text-sm font-bold text-slate-200 font-display leading-snug">{selectedReport.title}</h3>
                  <p className="text-[11px] text-slate-450 font-mono mt-1">{selectedReport.address}</p>
                </div>

                <form onSubmit={(e) => handleResolve(e, selectedReport.id)} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Update Ticket Status</label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(["Reported", "Verified", "In_Progress", "Resolved"] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setOfficialStatus(status)}
                          className={`py-1.5 border rounded-lg text-[10px] font-bold uppercase transition ${
                            officialStatus === status 
                              ? "bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-500/20" 
                              : "bg-slate-955 hover:bg-slate-900 border-slate-800 text-slate-450"
                          }`}
                        >
                          {status.replace("_", " ")}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Official Inspector notes</label>
                    <textarea
                      rows={3}
                      value={officialNotes}
                      onChange={(e) => setOfficialNotes(e.target.value)}
                      placeholder="Write action items, repair contractor dispatched, budget allocation details, or final remediation statements..."
                      className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-indigo-550 text-slate-200 placeholder-slate-550"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Resolution Photo URL (Optional evidence)
                    </label>
                    <input
                      type="text"
                      value={officialImage}
                      onChange={(e) => setOfficialImage(e.target.value)}
                      placeholder="e.g. https://images.unsplash.com/photo-..."
                      className="w-full px-3 py-2 text-xs bg-slate-955 border border-slate-800 rounded-xl focus:outline-none font-mono text-slate-200 placeholder-slate-550"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-lg shadow-indigo-500/20 transition"
                  >
                    <Building className="w-3.5 h-3.5" />
                    <span>Commit Dispatch Update</span>
                  </button>
                </form>

                <div className="p-3 bg-red-955/20 border border-red-900/40 rounded-xl">
                  <p className="text-[11px] text-red-300 leading-normal">
                    <strong>Official Protocol Alert:</strong> Committing status edits instantly triggers automated alert reports to the initial reporting citizen's dashboard feed, verifying public accountability.
                  </p>
                </div>
              </div>
            )
          ) : (
            <div className="p-8 text-center bg-slate-900/45 rounded-3xl border border-dashed border-slate-800 text-slate-400">
              <Activity className="w-8 h-8 mx-auto mb-2 opacity-50 animate-pulse" />
              <p className="text-xs">Select any queued issue to update dispatch tags.</p>
            </div>
          )}

          <div className="bg-slate-900/45 rounded-3xl border border-slate-800 p-5 shadow-lg space-y-3 text-left">
            <h4 className="text-xs font-bold font-display uppercase text-slate-400 tracking-wide">Department Averages</h4>
            <div className="space-y-2">
              {stats?.departmentAverages.map((dept, i) => (
                <div key={i} className="flex justify-between items-center text-xs border-b border-slate-850 pb-1.5">
                  <span className="font-semibold text-slate-300">{dept.name}</span>
                  <div className="font-mono text-slate-450 text-[11px]">
                    <span>{dept.resolved} resolved ({dept.pending} pending)</span>
                    <span className="mx-2 font-bold text-slate-600">•</span>
                    <span className="text-slate-350 font-bold">{dept.speed} resolution</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
