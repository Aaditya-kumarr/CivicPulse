import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize the Google Gen AI client safely
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
  console.log("Gemini API initialized successfully.");
} else {
  console.warn("GEMINI_API_KEY is not defined. Falling back to heuristic AI analysis.");
}

const app = express();
const PORT = 3000;
app.use(express.json({ limit: "10mb" })); // Support base64 image uploads

// Type definitions
interface Comment {
  id: string;
  author: string;
  role: "citizen" | "official";
  text: string;
  createdAt: string;
}

interface FraudCheck {
  isSpam: boolean;
  score: number; // 0 to 100
  reason: string;
}

interface Report {
  id: string;
  title: string;
  description: string;
  category: string;
  subCategory: string;
  latitude: number;
  longitude: number;
  address: string;
  severity: number; // 1 to 10
  confidence: number; // 0 to 100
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

// In-Memory Database (Prepopulated with realistic high-fidelity hyperlocal issues)
let reports: Report[] = [
  {
    id: "rep-101",
    title: "Major Water Main Pipe Burst",
    description: "Water is rapidly gushing out of the pavement near the sidewalk. It has flooded the pedestrian walkway and is starting to pool in the right-hand lane of the main road, creating a hydroplaning hazard.",
    category: "Water & Sanitation",
    subCategory: "Ruptured Water Line",
    latitude: 37.7749,
    longitude: -122.4194,
    address: "Civic Center, San Francisco, CA 94102",
    severity: 8,
    confidence: 96,
    imageUrl: "https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&w=600&q=80",
    status: "Verified",
    reporterName: "Marcus Vance",
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(), // 3 hours ago
    upvotes: 18,
    downvotes: 0,
    department: "Municipal Water Department",
    fraudCheck: { isSpam: false, score: 5, reason: "Verified metadata and visual match with reported location." },
    predictiveRisk: false,
    comments: [
      {
        id: "c1",
        author: "Sarah Jenkins",
        role: "citizen",
        text: "I walked past this an hour ago, the flooding is getting wider. Please dispatch someone quickly!",
        createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString()
      },
      {
        id: "c2",
        author: "City Admin",
        role: "official",
        text: "Water Works team has been notified. They are closing valves shortly to stop the leak.",
        createdAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString()
      }
    ]
  },
  {
    id: "rep-102",
    title: "Deep Pothole on Active High-Speed Lane",
    description: "Extremely deep pothole (about 6-8 inches deep and 2 feet wide) in the center-left lane. Multiple cars have slammed their brakes suddenly to avoid it, causing severe near-miss collisions. Risk of flat tires and rim damage.",
    category: "Roads & Sidewalks",
    subCategory: "Hazardous Pothole",
    latitude: 37.7833,
    longitude: -122.4167,
    address: "Union Square, San Francisco, CA 94108",
    severity: 9,
    confidence: 98,
    imageUrl: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80",
    status: "In_Progress",
    reporterName: "Elena Rostova",
    createdAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString(), // 6 hours ago
    upvotes: 35,
    downvotes: 1,
    department: "Department of Transportation (DOT)",
    fraudCheck: { isSpam: false, score: 2, reason: "Image matches geographic features. Multiple unique reporters." },
    predictiveRisk: true, // Tagged by predictive engine due to recent heavy rainfall
    comments: [
      {
        id: "c3",
        author: "John Doe",
        role: "citizen",
        text: "Hit this on my commute today, popped my front tire! Glad to see it's In Progress.",
        createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString()
      },
      {
        id: "c4",
        author: "DOT Inspector",
        role: "official",
        text: "Emergency repair crew dispatched. Temporary cold-patch filling scheduled for completion within 2 hours.",
        createdAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString()
      }
    ]
  },
  {
    id: "rep-103",
    title: "Flickering & Sparking Streetlight",
    description: "The streetlight above the school pedestrian crossing is completely black, and occasionally sparks. This crosswalk is pitch black at night, making it very dangerous for children and evening joggers.",
    category: "Power & Lighting",
    subCategory: "Broken Streetlight",
    latitude: 37.7694,
    longitude: -122.4862,
    address: "Golden Gate Park East, San Francisco, CA 94117",
    severity: 6,
    confidence: 91,
    imageUrl: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=600&q=80",
    status: "Reported",
    reporterName: "Siddharth Mehta",
    createdAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString(), // 1 hour ago
    upvotes: 8,
    downvotes: 0,
    department: "Public Utilities Commission",
    fraudCheck: { isSpam: false, score: 8, reason: "No suspicious factors found. Matches general area." },
    predictiveRisk: false,
    comments: []
  },
  {
    id: "rep-104",
    title: "Illegal Toxic Dumping in Greenbelt Park",
    description: "Someone left several rusted chemical barrels and broken computer monitors near the entrance of the public nature trail. Looks like e-waste and old household chemicals, leaking a strong solvent smell.",
    category: "Sanitation & Waste",
    subCategory: "Illegal Hazardous Waste",
    latitude: 37.7512,
    longitude: -122.4418,
    address: "Twin Peaks Nature Reserve, San Francisco, CA 94131",
    severity: 10,
    confidence: 94,
    imageUrl: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=600&q=80",
    status: "Resolved",
    reporterName: "Chloe Dupont",
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(), // 24 hours ago
    upvotes: 42,
    downvotes: 0,
    department: "Environmental Protection Agency (EPA)",
    fraudCheck: { isSpam: false, score: 3, reason: "Barrels verified. Chemical leak risk detected." },
    predictiveRisk: false,
    resolutionNotes: "The EPA Hazmat Response Team successfully isolated and removed all 4 chemical barrels. Soil remediation was performed, and environmental sensors indicate safe readings. Police are auditing local security footage to find the dumper.",
    resolutionImage: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80",
    comments: [
      {
        id: "c5",
        author: "Chloe Dupont",
        role: "citizen",
        text: "Thank you so much for the incredibly fast resolution! This park is now safe again.",
        createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString()
      }
    ]
  },
  {
    id: "rep-dup-101",
    title: "Water leaking all over Civic Center street",
    description: "There is water coming out of the ground here, the road is flooding and pedestrians can't cross. Looks like a water line burst.",
    category: "Water & Sanitation",
    subCategory: "Ruptured Water Line",
    latitude: 37.7751,
    longitude: -122.4192,
    address: "Civic Center, San Francisco, CA 94102",
    severity: 7,
    confidence: 95,
    imageUrl: "https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&w=600&q=80",
    status: "Reported",
    reporterName: "Alex Rivera",
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    upvotes: 1,
    downvotes: 0,
    department: "Municipal Water Department",
    isQuarantined: true,
    isDuplicate: true,
    duplicateOf: "rep-101",
    duplicateReasoning: "AI flagged this report as a 98% duplicate. It describes the same water pipe burst at Civic Center and is located within 25 meters of the active high-severity report rep-101.",
    isPlausible: true,
    plausibilityReason: "The description of a flooding street is highly plausible, but it is a duplicate of an existing ticket.",
    fraudCheck: { isSpam: false, score: 10, reason: "Valid issue but flagged as an active duplicate of rep-101." },
    predictiveRisk: false,
    comments: []
  },
  {
    id: "rep-fraud-102",
    title: "A wild pack of polar bears in Union Square",
    description: "There are three giant polar bears sitting in the middle of Union Square. They are drinking hot chocolate and refusing to move. This is a public safety hazard, send animal control immediately!",
    category: "Vandalism & Safety",
    subCategory: "Animal Menace",
    latitude: 37.7831,
    longitude: -122.4169,
    address: "Union Square, San Francisco, CA 94108",
    severity: 5,
    confidence: 15,
    imageUrl: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&w=600&q=80",
    status: "Reported",
    reporterName: "SpammyMcSpam",
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    upvotes: 0,
    downvotes: 2,
    department: "Department of Public Works (DPW)",
    isQuarantined: true,
    isDuplicate: false,
    isPlausible: false,
    plausibilityReason: "Highly implausible. Polar bears do not naturally roam Union Square in San Francisco. The text description is a joke or prank report.",
    fraudCheck: { isSpam: true, score: 95, reason: "Plausibility check failed. Extreme mismatch between reported location (urban San Francisco) and arctic animals." },
    predictiveRisk: false,
    comments: []
  },
  {
    id: "rep-spam-103",
    title: "CHEAP CASH LOANS TODAY!!! NO CREDIT CHECK",
    description: "Need cash fast? Get approved in 5 minutes! Visit easycashnow.xyz to claim your $1000 today. High approval rate, bad credit okay! Free consultation.",
    category: "Vandalism & Safety",
    subCategory: "Spam Advertising",
    latitude: 37.7694,
    longitude: -122.4862,
    address: "Golden Gate Park East, San Francisco, CA 94117",
    severity: 1,
    confidence: 10,
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80",
    status: "Reported",
    reporterName: "AdBot4000",
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    upvotes: 0,
    downvotes: 4,
    department: "Department of Public Works (DPW)",
    isQuarantined: true,
    isDuplicate: false,
    isPlausible: false,
    plausibilityReason: "Commercial advertisement spam. The description contains financial scam promotional keywords and is completely unrelated to municipal infrastructure or community hazards.",
    fraudCheck: { isSpam: true, score: 99, reason: "Spam keyword trigger ('CHEAP CASH LOANS', URL links). High-frequency advertising pattern detected." },
    predictiveRisk: false,
    comments: []
  }
];

// Predictive Analytics Mockup data (derived live dynamically for city insights)
const getPredictiveInsights = () => {
  return [
    {
      id: "pred-1",
      location: "Mission District (Valencia St & 18th St)",
      type: "High-Risk Road Degradation",
      probability: 88,
      reason: "Combines 24% increase in heavy bus traffic, recent micro-trenching for fiber lines, and predicted heavy rain next Tuesday.",
      remedy: "Pre-emptive crack sealing scheduled by DOT to save $14,000 in repair cost.",
      latitude: 37.7617,
      longitude: -122.4217,
      category: "Roads & Sidewalks",
    },
    {
      id: "pred-2",
      location: "Outer Sunset (Judah St Corridor)",
      type: "Overloaded Sanitation Bin Overflow",
      probability: 74,
      reason: "High weekend park attendance + regional holiday, leading to 2.1x garbage accumulation rate.",
      remedy: "AI dispatch of extra pickup route on Sunday morning.",
      latitude: 37.7619,
      longitude: -122.4982,
      category: "Sanitation & Waste",
    },
    {
      id: "pred-3",
      location: "Financial District (Montgomery St)",
      type: "Water Pressure Valve Fatigue",
      probability: 65,
      reason: "Average pressure surge of 15% detected on water monitors over past 10 days. Infrastructure age is 62 years.",
      remedy: "Sensors assigned for visual calibration team verification.",
      latitude: 37.7915,
      longitude: -122.4021,
      category: "Water & Sanitation",
    }
  ];
};

// Gamification Leaderboard
let leaderboard = [
  { rank: 1, name: "Marcus Vance", xp: 2450, resolvedCount: 14, badge: "Civic Champion" },
  { rank: 2, name: "Chloe Dupont", xp: 1980, resolvedCount: 10, badge: "Eco Protector" },
  { rank: 3, name: "Siddharth Mehta", xp: 1540, resolvedCount: 8, badge: "Lighting Guru" },
  { rank: 4, name: "Elena Rostova", xp: 1210, resolvedCount: 6, badge: "Pothole Patrol" },
  { rank: 5, name: "You (Anonymous Citizen)", xp: 0, resolvedCount: 0, badge: "Vigilant Scout" }
];

// API Endpoints

// 1. Get all active reports
app.get("/api/reports", (req, res) => {
  const includeQuarantined = req.query.includeQuarantined === "true";
  if (includeQuarantined) {
    res.json(reports);
  } else {
    res.json(reports.filter(r => r.isQuarantined !== true));
  }
});

// 2. Submit a new report (AI Pipeline with Duplicate and Plausibility Checks)
app.post("/api/reports", async (req, res) => {
  const { title, description, category, subCategory, latitude, longitude, address, imageBase64 } = req.body;

  if (!title || !description) {
    return res.status(400).json({ error: "Title and description are required." });
  }

  // Assign mock coordinates if not provided
  const lat = latitude || 37.7749 + (Math.random() - 0.5) * 0.05;
  const lng = longitude || -122.4194 + (Math.random() - 0.5) * 0.05;
  const finalAddress = address || "Unspecified Location, San Francisco";

  // Find nearby reports within ~500 meters (roughly 0.005 degrees)
  const nearbyCandidates = reports.filter(r => {
    const latDiff = Math.abs(r.latitude - lat);
    const lngDiff = Math.abs(r.longitude - lng);
    // Only compare with reports that are not resolved and are within ~500 meters
    return latDiff < 0.005 && lngDiff < 0.005 && r.status !== "Resolved" && r.id !== "rep-dup-101";
  });

  const candidatesString = nearbyCandidates.map(c => 
    `- [ID: ${c.id}, Title: "${c.title}", Description: "${c.description}", Category: "${c.category}"]`
  ).join("\n");

  // Default fallback image if no image uploaded
  const defaultImages: Record<string, string> = {
    "Roads & Sidewalks": "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80",
    "Water & Sanitation": "https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&w=600&q=80",
    "Power & Lighting": "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=600&q=80",
    "Sanitation & Waste": "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=600&q=80",
    "Vandalism & Safety": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80"
  };
  const finalImageUrl = imageBase64 || defaultImages[category] || "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80";

  // Initialize unified multi-agent response structure
  let aiResponse = {
    category: category || "Roads & Sidewalks",
    subCategory: subCategory || "Unspecified Issue",
    severity: 5,
    confidence: 85,
    department: "Public Works Department",
    fraudScore: 10,
    fraudReason: "Clean report. General heuristics match coordinates.",
    urgencyReasoning: "Standard citizen report without extreme safety indicators.",
    isPlausible: true,
    plausibilityReason: "No suspicious language patterns detected.",
    isDuplicate: false,
    duplicateOfId: "",
    duplicateReasoning: "No similar reports detected nearby."
  };

  if (ai) {
    try {
      console.log("Analyzing with server-side Gemini Multi-Agent Auditor...");
      // Compile prompt with duplicate list context and request strict JSON output using schema
      const prompt = `You are the CivicPulse Multi-Agent AI routing, safety evaluation, and anti-fraud verification system.
Analyse this civic issue report:
Title: "${title}"
Description: "${description}"
Category Suggestion: "${category || 'None'}"

Here are existing, active community issues reported nearby (within 500 meters):
${candidatesString || "None reported nearby."}

Perform the following tasks:
1. Validate if this is a real, plausible civic infrastructure or public safety issue (e.g. broken pipe, pothole, illegal dumping, sparking streetlight) versus spam, advertisement, or complete junk.
2. Evaluate its plausibility (e.g. are there polar bears in San Francisco, or does the image/description look made up or fake?). Set isPlausible true or false, and provide a detailed reason.
3. Compare it to the nearby active reports listed above. Determine if this new report is a duplicate of an existing report (meaning it refers to the exact same physical issue). Set isDuplicate to true or false. If true, set duplicateOfId to the ID of the report it duplicates. Provide a reasoning for duplicate classification.
4. Categorize it into one of these: ["Roads & Sidewalks", "Water & Sanitation", "Power & Lighting", "Sanitation & Waste", "Vandalism & Safety"].
5. Generate a precise sub-category (e.g. "Broken Hydrant", "Hazardous Pothole", "Sewer Backup", "Graffiti", "Dumped Furniture").
6. Evaluate a severity rating from 1 to 10 (10 being highly life-threatening or catastrophic, like a leaking hazardous gas or ruptured main highway crater).
7. Recommend the correct municipal division for routing (e.g. "Department of Transportation (DOT)", "Municipal Water Department", "Public Utilities Commission", "Environmental Protection Agency (EPA)", "Department of Public Works (DPW)").
8. Provide a 1-sentence reasoning for why this issue is or isn't urgent.
9. Generate a spam/fraud score (0-100 where 100 is completely fraudulent/spam/junk).
10. Provide an AI confidence rating (0-100) based on text/image clarity and logical context.

Return ONLY a structured JSON output fitting the schema.`;

      const contents: any[] = [];

      if (imageBase64 && imageBase64.startsWith("data:image")) {
        const base64Data = imageBase64.split(",")[1];
        const mimeType = imageBase64.split(";")[0].split(":")[1];
        contents.push({
          inlineData: {
            mimeType: mimeType,
            data: base64Data
          }
        });
      }
      contents.push({ text: prompt });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING, description: "Category of civic issue" },
              subCategory: { type: Type.STRING, description: "Detailed sub-category" },
              severity: { type: Type.INTEGER, description: "Severity score 1 to 10" },
              confidence: { type: Type.INTEGER, description: "Confidence rating 0 to 100" },
              department: { type: Type.STRING, description: "Recommended municipal routing department" },
              fraudScore: { type: Type.INTEGER, description: "Spam score 0 to 100" },
              fraudReason: { type: Type.STRING, description: "Short rationale for spam evaluation" },
              urgencyReasoning: { type: Type.STRING, description: "Why is or isn't this highly urgent" },
              isPlausible: { type: Type.BOOLEAN, description: "Whether the issue described is a plausible civic infrastructure issue" },
              plausibilityReason: { type: Type.STRING, description: "Brief analysis of the plausibility" },
              isDuplicate: { type: Type.BOOLEAN, description: "Whether this is a duplicate of one of the provided nearby issues" },
              duplicateOfId: { type: Type.STRING, description: "The ID of the duplicated issue if isDuplicate is true, otherwise empty string or null" },
              duplicateReasoning: { type: Type.STRING, description: "Rationale for duplicate classification" }
            },
            required: [
              "category", "subCategory", "severity", "confidence", "department", 
              "fraudScore", "fraudReason", "urgencyReasoning", "isPlausible", 
              "plausibilityReason", "isDuplicate", "duplicateOfId", "duplicateReasoning"
            ]
          }
        }
      });

      if (response && response.text) {
        const parsed = JSON.parse(response.text.trim());
        aiResponse = {
          category: parsed.category || category || "Roads & Sidewalks",
          subCategory: parsed.subCategory || "Civic Issue",
          severity: Math.min(10, Math.max(1, parsed.severity || 5)),
          confidence: Math.min(100, Math.max(10, parsed.confidence || 80)),
          department: parsed.department || "Department of Public Works (DPW)",
          fraudScore: Math.min(100, Math.max(0, parsed.fraudScore || 5)),
          fraudReason: parsed.fraudReason || "Verified via visual contextual verification.",
          urgencyReasoning: parsed.urgencyReasoning || "Analyzed automatically by CivicPulse.",
          isPlausible: parsed.isPlausible !== false,
          plausibilityReason: parsed.plausibilityReason || "Analyzed automatically by CivicPulse.",
          isDuplicate: parsed.isDuplicate === true,
          duplicateOfId: parsed.duplicateOfId || "",
          duplicateReasoning: parsed.duplicateReasoning || ""
        };
      }
    } catch (err: any) {
      console.error("Gemini API execution error: ", err);
      // Fallback with heuristic rules
      if (description.toLowerCase().includes("burst") || description.toLowerCase().includes("flood") || description.toLowerCase().includes("leak")) {
        aiResponse.category = "Water & Sanitation";
        aiResponse.severity = 8;
        aiResponse.department = "Municipal Water Department";
      } else if (description.toLowerCase().includes("pothole") || description.toLowerCase().includes("cracked")) {
        aiResponse.category = "Roads & Sidewalks";
        aiResponse.severity = 6;
        aiResponse.department = "Department of Transportation (DOT)";
      } else if (description.toLowerCase().includes("dark") || description.toLowerCase().includes("light") || description.toLowerCase().includes("spark")) {
        aiResponse.category = "Power & Lighting";
        aiResponse.severity = 5;
        aiResponse.department = "Public Utilities Commission";
      }
    }
  }

  // Auto-flag quarantine condition: spam score > 40, duplicate detected, or implausible text/image match
  const isQuarantinedFlag = aiResponse.fraudScore > 40 || aiResponse.isDuplicate || !aiResponse.isPlausible;

  // Create final report object
  const newReport: Report = {
    id: `rep-${Date.now()}`,
    title: title,
    description: description,
    category: aiResponse.category,
    subCategory: aiResponse.subCategory,
    latitude: lat,
    longitude: lng,
    address: finalAddress,
    severity: aiResponse.severity,
    confidence: aiResponse.confidence,
    imageUrl: finalImageUrl,
    status: "Reported",
    reporterName: "You (Anonymous Citizen)",
    createdAt: new Date().toISOString(),
    upvotes: 1,
    downvotes: 0,
    department: aiResponse.department,
    fraudCheck: {
      isSpam: aiResponse.fraudScore > 40,
      score: aiResponse.fraudScore,
      reason: aiResponse.fraudReason
    },
    isDuplicate: aiResponse.isDuplicate,
    duplicateOf: aiResponse.duplicateOfId || undefined,
    duplicateReasoning: aiResponse.duplicateReasoning || undefined,
    isPlausible: aiResponse.isPlausible,
    plausibilityReason: aiResponse.plausibilityReason,
    isQuarantined: isQuarantinedFlag,
    predictiveRisk: false,
    comments: []
  };

  reports.unshift(newReport);

  // Update gamification reward on backend - withhold XP if report is quarantined
  if (!isQuarantinedFlag) {
    const userRank = leaderboard.find(l => l.name.startsWith("You"));
    if (userRank) {
      userRank.xp += 150; // Give 150 XP for reporting
      userRank.resolvedCount += 0;
    }
  }

  res.json({
    success: true,
    report: newReport,
    aiAnalysis: aiResponse
  });
});

// 2b. Verification Team: Verify & Release or Dismiss quarantined reports
app.post("/api/reports/:id/verify", (req, res) => {
  const { id } = req.params;
  const { action } = req.body; // "approve" or "reject"

  const report = reports.find(r => r.id === id);
  if (!report) {
    return res.status(404).json({ error: "Report not found" });
  }

  if (action === "approve") {
    report.isQuarantined = false;
    report.isDuplicate = false; // Override duplicate check on manual verification
    report.isPlausible = true;   // Deemed plausible by a human official
    report.fraudCheck.isSpam = false;
    report.fraudCheck.score = 5;
    report.fraudCheck.reason = "Cleared and manually verified by municipal moderation agent.";
    if (report.status === "Reported") {
      report.status = "Verified";
    }

    // Award initial XP bonus to reporter since it was approved
    const userRank = leaderboard.find(l => l.name.startsWith("You"));
    if (userRank && report.reporterName.startsWith("You")) {
      userRank.xp += 150; // Award the delayed 150 XP
    }
  } else if (action === "reject") {
    // Remove report completely from the database (Reject/Dismiss)
    reports = reports.filter(r => r.id !== id);
  }

  res.json({
    success: true,
    reportsList: reports
  });
});

// 3. Vote on an issue (upvote/downvote for validation)
app.post("/api/reports/:id/vote", (req, res) => {
  const { id } = req.params;
  const { direction } = req.body; // "up" or "down"

  const report = reports.find(r => r.id === id);
  if (!report) {
    return res.status(404).json({ error: "Report not found" });
  }

  if (direction === "up") {
    report.upvotes += 1;
    // Auto escalate to 'Verified' if upvotes cross a threshold (e.g. 5)
    if (report.status === "Reported" && report.upvotes >= 5) {
      report.status = "Verified";
    }
  } else if (direction === "down") {
    report.downvotes += 1;
  }

  // Award citizen XP for verifying
  const userRank = leaderboard.find(l => l.name.startsWith("You"));
  if (userRank) {
    userRank.xp += 25; // 25 XP for verifying community issues
  }

  res.json({ success: true, upvotes: report.upvotes, downvotes: report.downvotes, status: report.status });
});

// 4. Comment on an issue
app.post("/api/reports/:id/comment", (req, res) => {
  const { id } = req.params;
  const { text, author, role } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Comment text is required." });
  }

  const report = reports.find(r => r.id === id);
  if (!report) {
    return res.status(404).json({ error: "Report not found" });
  }

  const newComment: Comment = {
    id: `comm-${Date.now()}`,
    author: author || "Citizen Advocate",
    role: role || "citizen",
    text: text,
    createdAt: new Date().toISOString()
  };

  report.comments.push(newComment);

  // Award XP for engagement
  if (role !== "official") {
    const userRank = leaderboard.find(l => l.name.startsWith("You"));
    if (userRank) {
      userRank.xp += 15;
    }
  }

  res.json({ success: true, comment: newComment });
});

// 5. Official: Resolve or update status of an issue
app.post("/api/reports/:id/resolve", (req, res) => {
  const { id } = req.params;
  const { status, notes, resolutionImage } = req.body;

  const report = reports.find(r => r.id === id);
  if (!report) {
    return res.status(404).json({ error: "Report not found" });
  }

  if (status) {
    report.status = status;
  }
  if (notes) {
    report.resolutionNotes = notes;
  }
  if (resolutionImage) {
    report.resolutionImage = resolutionImage;
  }

  if (status === "Resolved") {
    // If the anonymous user reported it, give them a massive resolution XP bonus
    if (report.reporterName.startsWith("You")) {
      const userRank = leaderboard.find(l => l.name.startsWith("You"));
      if (userRank) {
        userRank.xp += 500; // Major payout when your report is resolved!
        userRank.resolvedCount += 1;
      }
    }
  }

  res.json({ success: true, report });
});

// 6. Get Predictive Insights
app.get("/api/predictive-insights", (req, res) => {
  res.json(getPredictiveInsights());
});

// 7. Get Gamification Leaderboard
app.get("/api/gamification", (req, res) => {
  // Sort leaderboard by XP
  leaderboard.sort((a, b) => b.xp - a.xp);
  // Re-calculate ranks
  leaderboard = leaderboard.map((item, idx) => ({
    ...item,
    rank: idx + 1,
    badge: item.xp > 2000 ? "Civic Champion" : item.xp > 1500 ? "Eco Protector" : item.xp > 1000 ? "Lighting Guru" : item.xp > 500 ? "Pothole Patrol" : "Vigilant Scout"
  }));
  res.json(leaderboard);
});

// 8. Get Municipal Performance Indicators
app.get("/api/municipal-stats", (req, res) => {
  const total = reports.length;
  const resolved = reports.filter(r => r.status === "Resolved").length;
  const inProgress = reports.filter(r => r.status === "In_Progress").length;
  const verified = reports.filter(r => r.status === "Verified").length;
  const pending = reports.filter(r => r.status === "Reported").length;

  res.json({
    total,
    resolved,
    inProgress,
    verified,
    pending,
    resolutionRate: total > 0 ? Math.round((resolved / total) * 100) : 0,
    averageResolutionHours: 18.5,
    citizenSatisfactionScore: 92, // percentage
    departmentAverages: [
      { name: "DOT (Roads)", resolved: 14, pending: 3, speed: "12h" },
      { name: "Water Dept", resolved: 9, pending: 1, speed: "6h" },
      { name: "Utilities Commission", resolved: 22, pending: 4, speed: "24h" },
      { name: "EPA Sanitation", resolved: 11, pending: 0, speed: "8h" }
    ]
  });
});

// Vite Setup for Asset Serving & Static files
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CivicPulse Backend active on port ${PORT}`);
  });
}

startServer();
