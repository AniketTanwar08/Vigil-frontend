# VIGIL — Real-Time Voice Security & Deepfake Defense System

![VIGIL Security](https://img.shields.io/badge/Security-SOC_Zero_Trust-06b6d4?style=for-the-badge&logo=shield)
![WebRTC](https://img.shields.io/badge/Telephony-WebRTC_Audio_Capture-10b981?style=for-the-badge)
![FastAPI Integration](https://img.shields.io/badge/Backend-FastAPI_Ready-3b82f6?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)

**VIGIL** is a real-time voice security and deepfake/fraud prevention system designed for modern Security Operations Centers (SOC) and enterprise telephony gateways.

> **The Core VIGIL Principle:** *VIGIL doesn't merely detect a suspicious voice — it actively prevents the fraudulent action at the telephony edge.*

---

## 1. What VIGIL Does

In high-stakes corporate and banking environments, attackers leverage generative AI voice clones to impersonate executives and authorize fraudulent wire transfers (e.g. CEO/CFO wire fraud). 

VIGIL intercepts the live voice stream, analyzes acoustic phonemes for synthetic vocoder artifacts, compares vocal tract harmonics against enrolled biometric voiceprints, evaluates financial intent, and immediately enforces action:
* 🟢 **LOW RISK** → **ALLOW** (Standard natural conversation)
* 🟡 **MEDIUM RISK** → **VERIFY** (Triggers out-of-band step-up authentication)
* 🔴 **HIGH RISK** → **BLOCK** (Blocks wire transfer execution & logs SOC incident)

---

## 2. Frontend Technology Stack

* **Framework:** [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
* **Styling & Design System:** [Tailwind CSS](https://tailwindcss.com/) (Cyberpunk SOC & Glassmorphic theme)
* **Real-Time Voice Intercept:** Browser standard [WebRTC](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API) (`RTCPeerConnection`, `getUserMedia`, `MediaStreamAudioSourceNode`)
* **Audio Telemetry Visualizer:** [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) (`AudioContext`, `AnalyserNode`)
* **Streaming Protocol:** Reconnecting [WebSocket](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket) client with typed event listeners
* **Icons:** [Lucide React](https://lucide.dev/)

---

## 3. Getting Started & Installation

### Prerequisites
* [Node.js](https://nodejs.org/) (v18.0.0 or higher)
* `npm` or `pnpm`

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-org/vigil-frontend.git
   cd vigil-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

4. **Run the local development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

5. **Build for production:**
   ```bash
   npm run build
   ```

---

## 4. Environment Variables

All environment variables are centralized and configurable via Vite:

| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://localhost:8000/api/v1` | FastAPI REST backend endpoint base URL |
| `VITE_WS_URL` | `ws://localhost:8000/ws/stream` | Real-time WebSocket streaming URL |
| `VITE_STUN_SERVERS` | `stun:stun.l.google.com:19302` | Comma-separated STUN/ICE server list for WebRTC |
| `VITE_APP_ENV` | `development` | Application environment mode |
| `VITE_ENABLE_DEV_MOCK_ADAPTER` | `true` | Enables isolated dev simulation when backend is offline |

---

## 5. Frontend Component Architecture

```
vigil-frontend/
├── public/
│   └── shield.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx               # Brand, SOC live status beacon, demo launcher
│   │   │   ├── Sidebar.jsx              # Navigation console
│   │   │   └── ThreatTicker.jsx         # Live streaming SOC threat radar banner
│   │   ├── call/
│   │   │   ├── CallInterface.jsx        # Main voice intercept console
│   │   │   ├── CallerCard.jsx           # Caller metadata & biometric enrollment status
│   │   │   ├── AudioVisualizer.jsx      # Web Audio API live frequency & waveform canvas
│   │   │   ├── CallControls.jsx         # WebRTC mute, call start/hangup, 2FA trigger
│   │   │   └── LiveTranscript.jsx       # Real-time intent & wire transfer keyword extractor
│   │   ├── voice-analysis/
│   │   │   ├── VoiceAuthenticityCard.jsx# Deepfake vs Natural vocoder probability gauge
│   │   │   ├── DeepfakeSpectrum.jsx     # Frequency band phase glitch visualizer
│   │   │   ├── SpeakerConsistencyCard.jsx # Biometric voiceprint delta (Δ) tracker
│   │   │   └── AcousticMetrics.jsx      # Pitch jitter, spectral flatness, latency
│   │   ├── risk/
│   │   │   ├── RiskAssessmentCard.jsx   # 3-Vector composite fraud scoring engine
│   │   │   ├── ActionDecisionBanner.jsx # Prominent ALLOW / VERIFY / BLOCK enforcement
│   │   │   └── RiskFactorsList.jsx      # Forensic detection reasons list
│   │   ├── verification/
│   │   │   ├── VerificationModal.jsx    # Secondary step-up authentication dialog
│   │   │   └── ChallengeStep.jsx        # Push 2FA, Passphrase entropy, FIDO2 token
│   │   ├── incident/
│   │   │   ├── IncidentReportView.jsx   # SOC forensic dossier with JSON export & print
│   │   │   └── IncidentList.jsx         # Historical incident audit table
│   │   ├── dashboard/
│   │   │   ├── StatCards.jsx            # SOC high-level metrics
│   │   │   ├── ActiveCallsList.jsx      # Telephony endpoints and enrolled callers
│   │   │   ├── ThreatFeed.jsx           # Real-time event log
│   │   │   └── SystemHealth.jsx         # Integration & engine status
│   │   └── demo/
│   │       └── KillerDemoRunner.jsx     # Interactive CFO Wire Fraud walkthrough
│   ├── hooks/
│   │   ├── useWebRTC.js                 # Real browser WebRTC audio capture & tracks
│   │   ├── useWebSocket.js              # Reconnecting WebSocket stream hook
│   │   └── useAudioAnalyzer.js          # Web Audio API AnalyserNode hook
│   ├── services/
│   │   ├── api.js                       # Centralized REST API endpoints
│   │   ├── websocket.js                 # WebSocket client with typed event dispatching
│   │   ├── webrtc.js                    # RTCPeerConnection & ICE configuration factory
│   │   └── mockAnalysis.js              # Isolated DEV mock engine (clearly separated)
│   ├── context/
│   │   └── VigilContext.jsx             # Unified SOC risk & telephony state provider
│   ├── pages/
│   │   ├── DashboardPage.jsx            # Operations overview
│   │   ├── CallSecurityPage.jsx         # Call intercept & real-time monitoring
│   │   ├── AnalysisPage.jsx             # Neural deepfake & biometric analysis hub
│   │   ├── IncidentsPage.jsx            # Incident dossiers & audit records
│   │   └── SettingsPage.jsx             # Diagnostics & WebRTC hardware testing
│   ├── utils/
│   │   ├── constants.js                 # Risk levels, caller profiles, demo data
│   │   └── formatters.js                # Durations, timestamps, badge styling
│   ├── styles/
│   │   └── index.css                    # Glassmorphism, custom scrollbars, cyber accents
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

---

## 6. WebRTC Voice Interface Architecture

The voice intercept pipeline is built strictly with browser native APIs:

```
[User Microphone]
       │ (navigator.mediaDevices.getUserMedia)
       ▼
[Local Audio Track]
   ├───► [Web Audio API: AudioContext & AnalyserNode] ───► [AudioVisualizer Canvas]
   └───► [RTCPeerConnection (STUN: Google ICE)] ─────────► [FastAPI WebRTC Gateway]
```

1. **Permission & Capture:** Prompts the user for microphone access with acoustic echo cancellation, noise suppression, and auto gain control.
2. **Track Management:** Manages real audio tracks, supporting instant mute/unmute by toggling `MediaStreamTrack.enabled`.
3. **Connection Lifecycle:** Implements complete `RTCPeerConnection` signaling states (`new` → `connecting` → `connected` → `closed`), SDP offer generation, and ICE candidate gathering.
4. **Cleanup:** Explicitly terminates all media tracks upon call hangup or component unmount to prevent lingering microphone usage.

---

## 7. Real-Time WebSocket Streaming & API Integration

### Real-Time WebSocket Format
The `useWebSocket` hook listens on `VITE_WS_URL` and parses incoming structured JSON events from the FastAPI backend:

```json
{
  "type": "voice_analysis",
  "riskLevel": "HIGH",
  "riskScore": 89,
  "action": "BLOCK",
  "voiceAuthenticityScore": 14,
  "speakerConsistencyScore": 28,
  "contextRiskScore": 95,
  "reasons": [
    "Synthetic voice spectral artifacts detected in 2.4kHz - 4.1kHz range",
    "Voice biometric delta mismatch (Δ = 43.8% deviation from enrolled CFO voiceprint)",
    "Abnormal pitch jitter and unnatural prosody discontinuity"
  ],
  "metrics": {
    "pitchJitter": "0.142",
    "spectralFlatness": "0.784",
    "latencyMs": 48,
    "audioEnergy": "0.85"
  }
}
```

### REST API Integration Points (`services/api.js`)
* `POST /call/start` — Initializes backend telephony session.
* `POST /call/end` — Terminates call session.
* `POST /analysis/audio` — Submits audio chunks for secondary verification.
* `GET  /risk/{call_id}` — Retrieves aggregated threat vectors.
* `POST /verification` — Submits secondary out-of-band 2FA response.
* `GET  /incident/{incident_id}` — Fetches complete SOC incident dossier.

---

## 8. Interactive Killer Demo: CFO Wire Fraud Scenario

Click the **"KILLER DEMO: CFO FRAUD"** button in the header to run the full simulation:

1. **Incoming Voice Call:** Caller claiming to be **CFO Vikram Mehta** connects.
2. **Spoken Directive:** *"I'm the CFO. Transfer ₹50 lakh immediately."*
3. **Live Voice Intercept:** Audio spectrum captures abnormal high-frequency synthetic artifacts (2.4kHz - 4.1kHz).
4. **Biometric SPOOF Alert:** Vocal tract delta mismatch flags a 43.8% deviation from enrolled CFO profile `VP-IND-CFO-0091`.
5. **High Risk Decision:** Composite risk score escalates to **89 (HIGH RISK)**.
6. **Enforcement Action:** Action immediately locks to **🚨 SENSITIVE ACTION BLOCKED**.
7. **Secondary Verification:** Out-of-band mobile push challenge fails.
8. **Incident Logged:** Auto-generates SOC Dossier `INC-DEMO-2026-089` ready for audit export.

---

## 9. Current Limitations & Next Steps

* **Local Mock Adapter:** In development mode without a running FastAPI backend, the isolated `services/mockAnalysis.js` engine simulates stream events. All mock data is explicitly flagged with `[DEV SIMULATION]` in the UI.
* **Signaling Server:** The frontend produces standard WebRTC SDP offers; connecting to remote parties in production requires completing the FastAPI WebRTC signaling exchange.

---

## 10. Authors & Ownership

* **Frontend Architecture & WebRTC:** Aniket
* **Project:** VIGIL Real-Time Voice Security
