import React, { useState, useEffect, useRef } from "react";
import { Report, PredictiveInsight, LeaderboardUser, MunicipalStats, UserSession } from "./types";
import { Header } from "./components/Header";
import { NotificationToast } from "./components/NotificationToast";
import { AiPipelineModal } from "./components/AiPipelineModal";
import { AuthModal } from "./components/AuthModal";
import { CitizenPortal } from "./components/CitizenPortal";
import { OfficialPanel } from "./components/OfficialPanel";
import { PredictiveView } from "./components/PredictiveView";
import { GamificationView } from "./components/GamificationView";
import { PitchDeck } from "./components/PitchDeck";

export default function App() {
  // User Authentication & Session State
  const [userSession, setUserSession] = useState<UserSession | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // App Navigation & Data States
  const [activeTab, setActiveTab] = useState<"citizen" | "official" | "predictive" | "gamification" | "pitch">("citizen");
  const [reports, setReports] = useState<Report[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [predictiveInsights, setPredictiveInsights] = useState<PredictiveInsight[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [stats, setStats] = useState<MunicipalStats | null>(null);
  
  // Filtering & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Reporting Form State
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCategory, setNewCategory] = useState("Other");
  const [newAddress, setNewAddress] = useState("");
  const [newLat, setNewLat] = useState(20.5937);
  const [newLng, setNewLng] = useState(78.9629);
  const [imageFile, setImageFile] = useState<string | null>(null);
  const [isPinningOnMap, setIsPinningOnMap] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Comments & Resolution inputs
  const [commentText, setCommentText] = useState("");
  const [officialStatus, setOfficialStatus] = useState<"Reported" | "Verified" | "In_Progress" | "Resolved">("In_Progress");
  const [officialNotes, setOfficialNotes] = useState("");
  const [officialImage, setOfficialImage] = useState("");
  const [officialQueueTab, setOfficialQueueTab] = useState<"active" | "quarantine">("active");

  // Mobile Views sub-tabs
  const [citizenMobileView, setCitizenMobileView] = useState<"feed" | "map">("feed");
  const [officialMobileView, setOfficialMobileView] = useState<"queue" | "audit">("queue");

  // UI Flow indicators
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(1);
  const [analyzedResult, setAnalyzedResult] = useState<any>(null);
  const [showNotification, setShowNotification] = useState<{ show: boolean; text: string; type: "success" | "info" }>({
    show: false,
    text: "",
    type: "success",
  });

  // Check for stored user session or open AuthModal on first visit
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("civicpulse_user");
      if (savedUser) {
        setUserSession(JSON.parse(savedUser));
      } else {
        // Automatically present AuthModal for first-time visitors
        setIsAuthModalOpen(true);
      }
    } catch (err) {
      console.error("Error loading saved user session:", err);
      setIsAuthModalOpen(true);
    }
  }, []);

  // Auto-detect user's GPS area on mount
  useEffect(() => {
    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const userLat = parseFloat(pos.coords.latitude.toFixed(6));
          const userLng = parseFloat(pos.coords.longitude.toFixed(6));
          setNewLat(userLat);
          setNewLng(userLng);
        },
        (err) => {
          console.log("Using default location coords:", err);
        },
        { timeout: 8000 }
      );
    }
  }, []);

  // Login Handler
  const handleLogin = (session: UserSession) => {
    setUserSession(session);
    try {
      localStorage.setItem("civicpulse_user", JSON.stringify(session));
    } catch (err) {
      console.error("Failed to save user session to localStorage:", err);
    }
    setIsAuthModalOpen(false);

    if (session.role === "official") {
      setActiveTab("official");
      triggerNotification(`Welcome back, Inspector ${session.name}! Official Panel unlocked.`, "success");
    } else {
      setActiveTab("citizen");
      triggerNotification(`Welcome, Citizen Scout ${session.name}! +${session.xp} XP credited.`, "success");
    }
  };

  // Sign Out Handler
  const handleSignOut = () => {
    setUserSession(null);
    localStorage.removeItem("civicpulse_user");
    setIsAuthModalOpen(true);
    triggerNotification("Signed out successfully.", "info");
  };

  // Fetch initial data
  const fetchData = async () => {
    try {
      const repRes = await fetch("/api/reports?includeQuarantined=true");
      const repData = await repRes.json();
      setReports(repData);

      const predRes = await fetch("/api/predictive-insights");
      const predData = await predRes.json();
      setPredictiveInsights(predData);

      const gamRes = await fetch("/api/gamification");
      const gamData = await gamRes.json();
      setLeaderboard(gamData);

      const statRes = await fetch("/api/municipal-stats");
      const statData = await statRes.json();
      setStats(statData);
    } catch (err) {
      console.error("Error loading application state:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (reports.length > 0 && !selectedReport) {
      setSelectedReport(reports[0]);
    } else if (selectedReport) {
      const updated = reports.find(r => r.id === selectedReport.id);
      if (updated) setSelectedReport(updated);
    }
  }, [reports]);

  const triggerNotification = (text: string, type: "success" | "info" = "success") => {
    setShowNotification({ show: true, text, type });
    setTimeout(() => {
      setShowNotification({ show: false, text: "", type: "success" });
    }, 4500);
  };

  const handleVote = async (reportId: string, direction: "up" | "down") => {
    try {
      const res = await fetch(`/api/reports/${reportId}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ direction })
      });
      const data = await res.json();
      if (data.success) {
        triggerNotification(direction === "up" ? "Verification recorded! +25 Civic XP awarded." : "Flag recorded.");
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (e: React.FormEvent, reportId: string, author: string, role: "citizen" | "official") => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const authorName = userSession ? userSession.name : author;
    const authorRole = userSession ? userSession.role : role;

    try {
      const res = await fetch(`/api/reports/${reportId}/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: commentText, author: authorName, role: authorRole })
      });
      const data = await res.json();
      if (data.success) {
        setCommentText("");
        triggerNotification("Comment submitted! Civic engagement XP earned.");
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleResolve = async (e: React.FormEvent, reportId: string) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/reports/${reportId}/resolve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: officialStatus,
          notes: officialNotes,
          resolutionImage: officialImage || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80"
        })
      });
      const data = await res.json();
      if (data.success) {
        setOfficialNotes("");
        setOfficialImage("");
        triggerNotification(`Ticket status updated to [${officialStatus}] successfully!`);
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerifyQuarantine = async (reportId: string, action: "approve" | "reject") => {
    try {
      const res = await fetch(`/api/reports/${reportId}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action })
      });
      const data = await res.json();
      if (data.success) {
        if (action === "approve") {
          triggerNotification("Issue cleared & released to the public feed successfully!", "success");
        } else {
          triggerNotification("Report rejected & dismissed from verification pipeline.", "info");
        }
        
        if (selectedReport?.id === reportId) {
          setSelectedReport(null);
        }
        fetchData();
      }
    } catch (err) {
      console.error(err);
      triggerNotification("Failed to process verification action", "info");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageFile(reader.result as string);
        triggerNotification("Visual evidence attached successfully.", "info");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) {
      alert("Please provide a title and descriptions of the problem.");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisStep(1);

    const interval = setInterval(() => {
      setAnalysisStep(prev => {
        if (prev >= 5) {
          clearInterval(interval);
          return 5;
        }
        return prev + 1;
      });
    }, 1200);

    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          description: newDesc,
          category: newCategory || "Other",
          latitude: newLat,
          longitude: newLng,
          address: newAddress || `${newLat.toFixed(4)}, ${newLng.toFixed(4)} (Custom Coordinate Pin)`,
          imageBase64: imageFile
        })
      });
      const data = await res.json();
      
      clearInterval(interval);
      setAnalysisStep(5);
      setAnalyzedResult(data.aiAnalysis);

      setTimeout(() => {
        setIsAnalyzing(false);
        setNewTitle("");
        setNewDesc("");
        setNewCategory("Other");
        setNewAddress("");
        setImageFile(null);
        triggerNotification("Issue registered & AI analyzed! +150 Civic XP credited.", "success");
        fetchData();
      }, 1500);

    } catch (err) {
      clearInterval(interval);
      setIsAnalyzing(false);
      console.error("Failed to route issue to CivicPulse engine:", err);
      alert("Error reporting issue. Check server status.");
    }
  };

  const handleSetLocation = async (lat: number, lng: number, address?: string) => {
    const fixedLat = parseFloat(lat.toFixed(6));
    const fixedLng = parseFloat(lng.toFixed(6));
    setNewLat(fixedLat);
    setNewLng(fixedLng);

    if (address) {
      setNewAddress(address);
    } else {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${fixedLat}&lon=${fixedLng}`);
        const data = await res.json();
        if (data && data.display_name) {
          const shortAddress = data.display_name.split(",").slice(0, 3).join(",");
          setNewAddress(shortAddress);
        } else {
          setNewAddress(`Coordinates (${fixedLat}, ${fixedLng})`);
        }
      } catch {
        setNewAddress(`Coordinates (${fixedLat}, ${fixedLng})`);
      }
    }
    setIsPinningOnMap(false);
    triggerNotification("Location coordinates locked!", "success");
  };

  const getMapCoordinates = (lat: number, lng: number) => {
    const x = ((lng - (-122.5100)) / 0.1300) * 100;
    const y = ((37.8100 - lat) / 0.0800) * 100;
    return { x, y };
  };

  const filteredReports = reports.filter(r => {
    if (r.isQuarantined) return false;
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || r.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-955 text-slate-200 font-sans antialiased flex flex-col gap-6">
      {/* Toast Notification */}
      <NotificationToast show={showNotification.show} text={showNotification.text} type={showNotification.type} />

      {/* Header Bar with User Session */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userSession={userSession}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onSignOut={handleSignOut}
      />

      {/* Auth & Onboarding Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />

      {/* Main Content View */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 gap-6">
        {activeTab === "citizen" && (
          <CitizenPortal
            reports={reports}
            filteredReports={filteredReports}
            selectedReport={selectedReport}
            setSelectedReport={setSelectedReport}
            userSession={userSession}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            newTitle={newTitle}
            setNewTitle={setNewTitle}
            newDesc={newDesc}
            setNewDesc={setNewDesc}
            newCategory={newCategory}
            setNewCategory={setNewCategory}
            newAddress={newAddress}
            newLat={newLat}
            newLng={newLng}
            imageFile={imageFile}
            setImageFile={setImageFile}
            isPinningOnMap={isPinningOnMap}
            setIsPinningOnMap={setIsPinningOnMap}
            fileInputRef={fileInputRef}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            citizenMobileView={citizenMobileView}
            setCitizenMobileView={setCitizenMobileView}
            commentText={commentText}
            setCommentText={setCommentText}
            handleSubmitReport={handleSubmitReport}
            handleImageUpload={handleImageUpload}
            handleSetLocation={handleSetLocation}
            getMapCoordinates={getMapCoordinates}
            handleVote={handleVote}
            handleComment={handleComment}
            triggerNotification={triggerNotification}
          />
        )}

        {activeTab === "official" && (
          <OfficialPanel
            reports={reports}
            selectedReport={selectedReport}
            setSelectedReport={setSelectedReport}
            stats={stats}
            officialQueueTab={officialQueueTab}
            setOfficialQueueTab={setOfficialQueueTab}
            officialMobileView={officialMobileView}
            setOfficialMobileView={setOfficialMobileView}
            officialStatus={officialStatus}
            setOfficialStatus={setOfficialStatus}
            officialNotes={officialNotes}
            setOfficialNotes={setOfficialNotes}
            officialImage={officialImage}
            setOfficialImage={setOfficialImage}
            handleResolve={handleResolve}
            handleVerifyQuarantine={handleVerifyQuarantine}
          />
        )}

        {activeTab === "predictive" && (
          <PredictiveView predictiveInsights={predictiveInsights} />
        )}

        {activeTab === "gamification" && (
          <GamificationView leaderboard={leaderboard} />
        )}

        {activeTab === "pitch" && (
          <PitchDeck />
        )}
      </main>

      {/* AI Pipeline Loading Screen Overlay */}
      <AiPipelineModal
        isAnalyzing={isAnalyzing}
        analysisStep={analysisStep}
        analyzedResult={analyzedResult}
      />

      {/* Footer */}
      <footer className="bg-slate-955 border-t border-slate-855 py-6 px-6 text-center text-xs text-slate-500 mt-12 font-mono">
        <p>&copy; 2026 CivicPulse Engine Node. Built for Global Civic Tech Innovation and Municipal Scaling.</p>
        <p className="mt-1">Node ID: AIS-SF-001 | Status: SECURE</p>
      </footer>
    </div>
  );
}
