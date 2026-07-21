# 🏛️ CivicPulse — Hyperlocal Issue Resolution & Predictive Municipal Maintenance

<div align="center">
  <img src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80" alt="CivicPulse Banner" width="100%" style="border-radius: 16px; margin-bottom: 16px;" />

  ![React 19](https://img.shields.io/badge/React-19.0.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
  ![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
  ![Vite 6](https://img.shields.io/badge/Vite-6.4.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)
  ![Leaflet](https://img.shields.io/badge/Leaflet-OpenStreetMap-199900?style=for-the-badge&logo=leaflet&logoColor=white)
  ![Gemini AI](https://img.shields.io/badge/Gemini_AI-3.5_Flash-8E44AD?style=for-the-badge&logo=google&logoColor=white)
</div>

---

## 📖 About CivicPulse

**CivicPulse** is an AI-powered, real-time hyperlocal governance platform designed to transform community infrastructure reporting, municipal dispatching, and predictive urban maintenance.

Citizens can instantly report municipal hazards (potholes, water main ruptures, power outages, sanitation hazards) with automatic GPS location detection, photo evidence attachment, and real-time geospatial map tracking. An integrated multi-agent AI verification engine automatically scores issue severity, filters fraud/spam, checks for duplicate reports within a 500-meter radius, and routes high-priority incidents directly to city inspectors and maintenance crews.

---

## ✨ Key Features & Capabilities

### 🗺️ 1. Real Geospatial Map Engine & GPS Location
- **OpenStreetMap & Leaflet Integration**: Displays real street maps with interactive markers, smooth camera panning, and custom popups.
- **Auto GPS Location Detection**: One-click **"Use GPS Location"** feature uses browser geolocation to center the map over the user's exact area in India (or anywhere globally) and auto-fill coordinates.
- **Interactive Map Pinning**: Click anywhere directly on the real map to drop custom location pins and reverse-geocode addresses.
- **Layer Controls & Map Themes**: Toggle between **Dark Mode** and **Streets Mode** tile styles, plus filter by hazard severity (`Critical`, `Active`, `Resolved`).

### 🔒 2. Auth-Gated Reporting & Onboarding
- **Role-Based Profiles**:
  - 🗺️ **Citizen Scouts**: Log complaints, attach photo evidence, upvote/validate community reports, post updates, and earn Civic XP.
  - 🏛️ **Municipal Inspectors**: Access official dispatch queues, audit quarantine moderation flags, and submit certified resolution reports with completion photos.
- **First-Time Visitor Modal**: Welcomes new users with account creation, sign-in, and 1-click **Quick Demo** profile buttons (`Demo Citizen Scout` & `Demo Municipal Inspector`).
- **Data Protection**: Complaint filing and report validation are restricted to authenticated profiles to prevent spam and preserve data authenticity.

### 🤖 3. AI Multi-Agent Router & Anti-Fraud Diagnostics
- **Multimodal Visual Diagnostics**: Analyzes uploaded photos to verify hazard severity and confidence scores.
- **Anti-Spam & Fraud Scoring**: Detects invalid submissions, generating fraud likelihood ratings and placing suspicious reports into a quarantine moderation queue.
- **Spatial Duplicate Detection**: Automatically identifies duplicate reports logged within a 500-meter radius to eliminate redundant municipal tickets.

### 🎯 4. Streamlined & Minimal User Experience
- **Step-by-Step Reporting**: Clean, friendly prompts (`1. What's the problem?`, `2. Tell us what happened`, `3. Category & Location`, `4. Photo Evidence`).
- **Category Selection & Default**: Supports categorized issues (`Roads & Sidewalks`, `Water & Sanitation`, `Power & Lighting`, `Sanitation & Waste`, `Vandalism & Safety`), automatically defaulting to **`Other`** if unspecified.
- **1-Click Category Filter Chips**: Instant top-level feed filters (`All`, `❓ Other`, `🛣️ Roads`, `💧 Water`, `⚡ Power`, `🧹 Waste`, `🛡️ Safety`).

### 🏆 5. Gamification & Municipal Analytics
- **Civic XP & Leaderboard**: Earn XP points for verified reports and community validations to unlock rewards.
- **Predictive Risk & ROI Insights**: Proactive analytics detailing estimated municipal repair cost savings through early detection.

---

## 🛠️ Technology Stack

| Layer | Technology Used |
| :--- | :--- |
| **Frontend UI** | React 19, TypeScript 5.8, Tailwind CSS v4, Lucide Icons |
| **Map & Geospatial** | Leaflet 1.9, OpenStreetMap / CartoDB Tile Layer |
| **Backend & API** | Node.js, Express 4.21, TSX Runtime |
| **AI Intelligence** | Google Gemini AI (`@google/genai` 3.5 Flash) with fallback heuristic engine |
| **Build & Bundling** | Vite 6, Esbuild |

---

## 🚀 How to Run Locally

### Prerequisites
Make sure you have **Node.js** (v18 or higher) installed on your machine.

### Step 1: Clone the Repository
```bash
git clone https://github.com/Aaditya-kumarr/CivicPulse.git
cd CivicPulse
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables (Optional)
Create a `.env` file in the root directory if you want to use live Gemini AI models:
```env
GEMINI_API_KEY=your_google_gemini_api_key_here
PORT=3000
```
*(Note: If `GEMINI_API_KEY` is omitted, the app automatically runs on an intelligent heuristic AI analysis engine.)*

### Step 4: Launch Development Server
```bash
npm run dev
```

### Step 5: Open Application in Browser
Open your browser and navigate to:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 📂 Project Directory Structure

```
CivicPulse/
├── src/
│   ├── components/
│   │   ├── AiPipelineModal.tsx      # 5-Step AI routing overlay modal
│   │   ├── AuthModal.tsx            # Login, Signup & 1-Click Quick Demo onboarding
│   │   ├── CitizenPortal.tsx        # Minimal reporting form & community feed
│   │   ├── GamificationView.tsx     # Civic XP leaderboard & rewards locker
│   │   ├── Header.tsx               # Top navigation & user profile widget
│   │   ├── InteractiveMap.tsx       # Real Leaflet geospatial map engine
│   │   ├── NotificationToast.tsx    # Global alert toast component
│   │   ├── OfficialPanel.tsx        # Municipal dispatch queue & moderation audit
│   │   ├── PitchDeck.tsx            # Interactive 10-slide presentation deck
│   │   └── PredictiveView.tsx       # Proactive risk insights & ROI calculator
│   ├── App.tsx                      # Root application layout & state orchestrator
│   ├── main.tsx                     # React 19 entry point
│   ├── index.css                    # Tailwind CSS v4 design system & theme tokens
│   └── types.ts                     # TypeScript interfaces (Report, UserSession, etc.)
├── server.ts                        # Express API server & Gemini AI backend engine
├── index.html                       # HTML5 entry template with Leaflet styles
├── package.json                     # Node.js dependencies & scripts
└── vite.config.ts                   # Vite 6 configuration with Tailwind v4 plugin
```

---

## 📜 Available Scripts

- **`npm run dev`**: Starts the Express server and Vite development bundler on `http://localhost:3000`.
- **`npm run build`**: Compiles TypeScript definitions, builds production assets in `dist/`, and bundles `server.ts`.
- **`npm run start`**: Runs the compiled production Node server (`dist/server.cjs`).
- **`npm run lint`**: Executes TypeScript type checking (`tsc --noEmit`).

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check out the [Issues Page](https://github.com/Aaditya-kumarr/CivicPulse/issues).

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more details.
