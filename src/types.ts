export interface Comment {
  id: string;
  author: string;
  role: "citizen" | "official";
  text: string;
  createdAt: string;
}

export interface FraudCheck {
  isSpam: boolean;
  score: number;
  reason: string;
}

export interface Report {
  id: string;
  title: string;
  description: string;
  category: string;
  subCategory: string;
  latitude: number;
  longitude: number;
  address: string;
  severity: number;
  confidence: number;
  imageUrl: string;
  status: "Reported" | "Verified" | "In_Progress" | "Resolved";
  reporterName: string;
  createdAt: string;
  upvotes: number;
  downvotes: number;
  department: string;
  fraudCheck: FraudCheck;
  predictiveRisk: boolean;
  resolutionNotes?: string;
  resolutionImage?: string;
  comments: Comment[];
  isDuplicate?: boolean;
  duplicateOf?: string;
  duplicateReasoning?: string;
  isPlausible?: boolean;
  plausibilityReason?: string;
  isQuarantined?: boolean;
}

export interface PredictiveInsight {
  id: string;
  location: string;
  type: string;
  probability: number;
  reason: string;
  remedy: string;
  latitude: number;
  longitude: number;
  category: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  xp: number;
  resolvedCount: number;
  badge: string;
}

export interface MunicipalStats {
  total: number;
  resolved: number;
  inProgress: number;
  verified: number;
  pending: number;
  resolutionRate: number;
  averageResolutionHours: number;
  citizenSatisfactionScore: number;
  departmentAverages: Array<{ name: string; resolved: number; pending: number; speed: string }>;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: "citizen" | "official";
  badge: string;
  xp: number;
  department?: string;
  avatarUrl?: string;
}
