# 🛡️ SOC NEXUS + AI-NIDS UNIFIED FUSION PLATFORM

> **Autonomous Enterprise Security Operations Center (SOC) & Real-Time Machine Learning Network Intrusion Detection System (AI-NIDS)**  
> **Status:** ✅ Final Review Completed & Approved (CSE Cyber Security - Sri Shakthi Institute of Engineering and Technology)  
> **Latest Release:** November 2026

---

## 📚 Project Documentation & Guides
All presentation slides, viva guides, and forensic walk-throughs are included in the [`docs/`](docs/) directory:
- 📖 [Project Demo & Viva Tanglish Guide (PDF)](docs/SOC_Nexus_Project_Demo_Tanglish_Guide.pdf)
- 🎓 [Faculty Demonstration Guide (PDF)](docs/SOC_Nexus_Faculty_Demo_Guide.pdf)
- 📊 [Executive Presentation Deck (PDF)](docs/SOC_NEXUS_Presentation_FullPage_Landscape.pdf)

## 🌟 Executive Overview
This application represents the complete merge of **SOC Nexus** and **AI-NIDS (NSL-KDD)** into a single cohesive, high-performance security suite. It features a modern, tactile **3D Enterprise Clean UI** (no dark eye-straining themes), real-time packet inspection, automated incident response playbooks, MITRE ATT&CK killchain mapping, and dual machine learning inference engines.

---

## 🚀 Key Modules & Capabilities

### 1. 🔍 Network Intrusion Detection System (AI-NIDS)
- **AI-NIDS Overview Dashboard (`/nids-dashboard`):** High-level view of flow counts, intrusion detection ratio (78-98%), active model badge, and real-time packet confidence curve.
- **Live Traffic Stream (`/traffic`):** Real-time WebSocket packet stream with packet inspector, deep payload analysis, and instant attack simulation.
- **ML Detection Test Bench (`/detection`):** Interactive bench allowing analysts to input 20 NSL-KDD parameters or apply presets (Normal HTTP, DoS Neptune, Port Sweep Probe, Smurf ICMP) to test model predictions.
- **Traffic & Audit Logs (`/traffic-logs`):** Historical packet predictions and immutable SOC audit trail with IP search, verdict filters (ATTACK/NORMAL), protocol filters, and CSV export.
- **Threat Analytics (`/analytics`):** Deep analytics on protocol distributions, anomaly frequency trends, top targeted destination ports, and attack signatures.
- **Model Benchmarks (`/metrics`):** Side-by-side performance evaluation of **Random Forest** (96.68% precision) vs. **Decision Tree** (75.96% accuracy), confusion matrices, and top 20 Gini feature importances (`src_bytes`, `dst_bytes`, `flag`, etc.).

### 2. 🛡️ Security Operations Center (SOC Nexus)
- **SOC Command Hub (`/hub`):** Dynamic threat gauge (0-100), DEFCON risk indicator, packet throughput, and correlation queue.
- **Alerts Triage Center (`/alerts`):** Triage SIEM alerts from Wazuh, Zeek, Suricata, and AI-NIDS with status updates (Open, Investigating, Contained, Resolved).
- **Incident Response Playbooks (`/response`):** One-click automated containment actions:
  - Host Quarantine / Network Isolation
  - Perimeter Firewall BGP Drop / Null-Route IP
  - SIGKILL Malicious Process (`powershell.exe`, `rundll32.exe`)
  - Active Directory Kerberos User Account Revocation
- **MITRE ATT&CK Matrix (`/mitre`):** Tactical killchain mapping across Reconnaissance, Execution, Persistence, Discovery, Command & Control, and Impact.
- **Threat Intelligence & VirusTotal (`/threat`):** Live reputation lookups for IPs, domains, and SHA-256 hashes with auto-generated Snort detection rules.
- **Endpoint Forensics (`/endpoints`):** Host status, operating system, EDR agents, memory/CPU metrics, and running process trees with one-click isolation toggles.
- **SOC AI Copilot (`/copilot`):** Autonomous assistant providing contextual remediation advice, command-line deobfuscation, and investigation playbooks.
- **Executive Reports (`/reports`):** Formal incident reports with export to Markdown (`.md`) and printable PDF views.

---

## 💻 How to Run the Application

### Option A: One-Click Launcher (Windows)
Double-click **`start_system.bat`** in the root directory. It will automatically start both backend and frontend servers and open `http://localhost:5173` in your browser.

### Option B: Manual Command Line
#### 1. Backend (FastAPI + Machine Learning Engine):
```bash
cd backend
python -m uvicorn server:app --host 0.0.0.0 --port 8000
```
- API Base: `http://127.0.0.1:8000`
- Interactive API Docs (Swagger): `http://127.0.0.1:8000/docs`

#### 2. Frontend (React + Vite + 3D UI):
```bash
cd frontend
npm run dev
```
- Web Application: `http://localhost:5173`

---

## 📁 Project Directory Structure
```
soc-nexus-ai-nids/
├── start_system.bat                # One-click Windows startup script
├── README.md                       # Comprehensive project documentation
├── backend/
│   ├── server.py                   # FastAPI unified server & WebSocket broadcaster
│   ├── ml_engine.py                # Scikit-learn Random Forest & Decision Tree loader
│   ├── traffic_engine.py           # Real-time packet generator & history buffer
│   ├── soc_state.py                # Alerts, incidents, endpoints, audit trail store
│   ├── copilot.py                  # SOC AI Copilot reasoning engine
│   └── trained_models/             # Serialized joblib artifacts:
│       ├── best_model.pkl
│       ├── random_forest.pkl
│       ├── decision_tree.pkl
│       ├── scaler.pkl
│       ├── encoder.pkl
│       ├── feature_columns.pkl
│       └── metrics.json
└── frontend/
    ├── src/
    │   ├── App.tsx                 # Master layout & tab router
    │   ├── index.css               # Clean 3D Enterprise tactile styling
    │   ├── components/             # Reusable UI widgets:
    │   │   ├── Header.tsx          # Top bar with DEFCON gauge & simulation triggers
    │   │   ├── Sidebar.tsx         # Prominent AI-NIDS and SOC navigation sections
    │   │   ├── CyberCard.tsx       # 3D elevated cards with specular highlights
    │   │   ├── StatBadge.tsx       # High-contrast severity & verdict badges
    │   │   └── AudioAlerts.ts      # Tactile audio cues (optional)
    │   ├── pages/                  # Views:
    │   │   ├── NIDSDashboard.tsx   # AI-NIDS overview
    │   │   ├── LiveTrafficStream.tsx
    │   │   ├── DetectionTestBench.tsx
    │   │   ├── TrafficLogs.tsx     # Historical flow logs & audit trail
    │   │   ├── TrafficAnalytics.tsx# Protocol & anomaly analytics
    │   │   ├── MLModelMetrics.tsx  # RF vs DT benchmarks & confusion matrices
    │   │   ├── DashboardHub.tsx    # SOC Command Overview
    │   │   ├── AlertsTriage.tsx
    │   │   ├── IncidentResponse.tsx
    │   │   ├── MitreMatrix.tsx
    │   │   ├── ThreatIntelligence.tsx
    │   │   ├── EndpointsForensics.tsx
    │   │   ├── SOCCopilot.tsx
    │   │   └── ExecutiveReports.tsx
    │   ├── services/
    │   │   ├── api.ts              # Axios REST API connectors
    │   │   └── websocket.ts        # WebSocket packet client
    │   └── types/
    │       └── index.ts            # TypeScript definitions
    └── package.json
```
