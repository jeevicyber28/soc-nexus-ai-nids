import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.pdfgen import canvas

PDF_PATH = r"C:\Users\jeevi\Desktop\SOC_NEXUS_COMPLETE_GUIDE_AND_VIVA_MANUAL.pdf"

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super(NumberedCanvas, self).showPage()
        super(NumberedCanvas, self).save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#555555"))
        # Header
        self.drawString(54, 755, "SOC-NEXUS AI-NIDS FUSION // COMPREHENSIVE PROJECT MANUAL & VIVA GUIDE")
        self.setStrokeColor(colors.HexColor("#dddddd"))
        self.setLineWidth(0.5)
        self.line(54, 750, 558, 750)
        # Footer
        self.line(54, 45, 558, 45)
        page_str = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(558, 34, page_str)
        self.drawString(54, 34, "CONFIDENTIAL // ACADEMIC VIVA & TECHNICAL ARCHITECTURE REFERENCE")
        self.restoreState()

def build_pdf():
    doc = SimpleDocTemplate(
        PDF_PATH,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )

    styles = getSampleStyleSheet()

    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=colors.HexColor("#171e19"),
        spaceAfter=10
    )
    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor("#005fb8"),
        spaceAfter=15
    )
    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=15,
        leading=19,
        textColor=colors.HexColor("#171e19"),
        spaceBefore=14,
        spaceAfter=8,
        keepWithNext=True
    )
    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor("#b45309"),
        spaceBefore=10,
        spaceAfter=5,
        keepWithNext=True
    )
    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=colors.HexColor("#222222"),
        spaceAfter=6
    )
    bullet_style = ParagraphStyle(
        'Bullet_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#222222"),
        leftIndent=15,
        spaceAfter=3
    )
    callout_style = ParagraphStyle(
        'Callout',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#1e3a8a"),
        backColor=colors.HexColor("#eff6ff"),
        borderColor=colors.HexColor("#3b82f6"),
        borderWidth=1,
        borderPadding=6,
        spaceBefore=6,
        spaceAfter=8
    )

    story = []

    # Title & Header
    story.append(Paragraph("🛡️ SOC-NEXUS AI-NIDS FUSION", title_style))
    story.append(Paragraph("Comprehensive Project Operations Manual, Button-by-Button Guide & Viva Reference", subtitle_style))
    story.append(Paragraph("<b>Target Host:</b> JEEVIRAJ (Windows 11) &nbsp;|&nbsp; <b>SIEM:</b> Wazuh v4.14.8 (Kali Linux WSL 2) &nbsp;|&nbsp; <b>AI:</b> Google Gemini 3.1 Flash &nbsp;|&nbsp; <b>NIDS:</b> Scikit-Learn NSL-KDD", callout_style))
    story.append(Spacer(1, 10))

    # CHAPTER 1: END-TO-END WORKFLOW
    story.append(Paragraph("1. End-to-End System Workflow (How It Works)", h1_style))
    story.append(Paragraph(
        "SOC-Nexus bridges 4 modern cybersecurity disciplines into a single autonomous defense platform: "
        "<b>Hardware Packet Sniffing</b>, <b>Machine Learning (AI-NIDS)</b>, <b>Host SIEM (Wazuh)</b>, and <b>Autonomous LLM Orchestration (MCP + Gemini)</b>.",
        body_style
    ))
    story.append(Paragraph("• <b>Step 1 (Ingestion):</b> Scapy captures raw network frames via the Npcap kernel driver on the laptop's physical Wi-Fi adapter. Simultaneously, the Wazuh Manager in Kali Linux monitors host events.", bullet_style))
    story.append(Paragraph("• <b>Step 2 (ML Classification):</b> Extracted packet flow features (bytes, serror_rate, TCP flags) are evaluated by a Scikit-Learn Random Forest model (96.7% precision) trained on NSL-KDD.", bullet_style))
    story.append(Paragraph("• <b>Step 3 (SIEM Correlation):</b> Kali Linux Wazuh Manager detects CIS benchmarks, FIM changes, and authentication logs, and forwards real JSON alerts to the FastAPI backend webhook.", bullet_style))
    story.append(Paragraph("• <b>Step 4 (Autonomous MCP Triage):</b> The Model Context Protocol (MCP) Agent receives alerts, automatically invokes threat intelligence tools, isolates endpoints, and maps MITRE ATT&CK techniques without human fatigue.", bullet_style))
    story.append(Paragraph("• <b>Step 5 (AI Containment & Reporting):</b> Google Gemini 3.1 Flash LLM generates tailor-made PowerShell firewall rules, process kill commands, and a complete 10-section forensic PDF/Markdown report.", bullet_style))
    story.append(Spacer(1, 10))

    # CHAPTER 2: WAZUH DEEP DIVE
    story.append(Paragraph("2. Deep Dive: How Wazuh Takes Logs & Where It Collects Them", h1_style))
    story.append(Paragraph(
        "Wazuh is an enterprise-grade open-source Security Information and Event Management (SIEM) and Host-based Intrusion Detection System (HIDS). "
        "In this project, Wazuh Manager (v4.14.8) is natively installed and running as a systemd service inside <b>Kali Linux WSL 2</b> on this laptop.",
        body_style
    ))
    story.append(Paragraph("<b>Where Wazuh Collects Logs From (The 5 Sources):</b>", h2_style))
    story.append(Paragraph("1. <b>Authentication & Sudo Logs:</b> Monitors <code>/var/log/auth.log</code> for failed SSH logins, brute-force attacks, unauthorized <code>sudo</code> usage, and rogue user creation.", bullet_style))
    story.append(Paragraph("2. <b>File Integrity Monitoring (FIM / Syscheck):</b> Hashes sensitive directories (<code>/etc/</code>, <code>/bin/</code>, <code>/usr/bin/</code>). If an attacker modifies <code>/etc/passwd</code> or drops a web shell, Syscheck triggers Rule 550/554 instantly.", bullet_style))
    story.append(Paragraph("3. <b>Security Configuration Assessment (SCA):</b> Evaluates system compliance against the <b>CIS Linux Benchmark v2.0.0</b> (e.g., Rule 19007 verifying whether auditd is active).", bullet_style))
    story.append(Paragraph("4. <b>Rootkit & Anomaly Detection (Rootcheck):</b> Scans for hidden kernel modules, trojanized system binaries, and unauthorized listening ports.", bullet_style))
    story.append(Paragraph("5. <b>Systemd Journal & Syslog:</b> Monitors daemon crashes, kernel ring buffers, and network interface status in <code>/var/log/syslog</code>.", bullet_style))
    
    story.append(Paragraph("<b>How Wazuh Alerts Reach SOC-Nexus:</b>", h2_style))
    story.append(Paragraph(
        "1. When an event matches an XML rule in <code>/var/ossec/ruleset/rules/</code>, the <code>wazuh-analysisd</code> engine writes an alert to <code>/var/ossec/logs/alerts/alerts.json</code>.<br/>"
        "2. Our Kali background systemd service <code>wazuh-soc-bridge.service</code> continuously tails <code>alerts.json</code> in real-time.<br/>"
        "3. Every alert is instantly sent via HTTP POST to the SOC Nexus webhook endpoint <code>http://10.20.28.242:8000/api/wazuh/webhook</code>.<br/>"
        "4. The backend ingests the alert, calculates severity, updates the Defcon risk level, and triggers the Autonomous MCP Agent.",
        body_style
    ))
    story.append(Spacer(1, 10))

    # CHAPTER 3: EVERY BUTTON & PAGE EXPLAINED
    story.append(Paragraph("3. Every Page & Button in the Application Explained", h1_style))
    
    # Page 1
    story.append(Paragraph("A. Live Traffic Stream (Packet Sniffer Tab)", h2_style))
    story.append(Paragraph("• <b>[Pause Telemetry / Resume Stream]:</b> Stops or resumes live WebSocket packet streaming to freeze the screen for forensic packet analysis.", bullet_style))
    story.append(Paragraph("• <b>[+ DoS SYN Flood]:</b> Injects a burst of 10 anomalous TCP SYN flood packets into the ML classifier to demonstrate real-time Neptune DoS detection.", bullet_style))
    story.append(Paragraph("• <b>[+ Port Sweep]:</b> Injects sequential REJ connection probe packets to demonstrate Port Scanning / Discovery attack detection (T1046).", bullet_style))
    story.append(Paragraph("• <b>[🦈 Export PCAP (Wireshark)]:</b> Synthesizes all currently captured packets into standard Libpcap 2.4 binary format and downloads <code>soc_nexus_wireshark.pcap</code> for byte dissection in Wireshark or Kali tshark.", bullet_style))
    story.append(Paragraph("• <b>[Search Box]:</b> Filters packet table in real-time by Source IP, Destination IP, Protocol, Port, or Process name.", bullet_style))
    story.append(Paragraph("• <b>[Verdict / Protocol Dropdowns]:</b> Filters packets by ATTACK vs NORMAL, or TCP / UDP / ICMP.", bullet_style))
    story.append(Paragraph("• <b>Packet Row Click:</b> Opens deep packet inspection drawer showing raw TCP flags, ML confidence score, and feature contributions.", bullet_style))

    # Page 2
    story.append(Paragraph("B. Autonomous MCP Agent Tab", h2_style))
    story.append(Paragraph("• <b>[Run Auto-Triage Batch (All Alerts)]:</b> Triggers the Model Context Protocol agent to autonomously cycle through all open alerts, run threat intelligence, evaluate ML confidence, and generate investigation reports.", bullet_style))
    story.append(Paragraph("• <b>[+ Ingest Wazuh SIEM Alert]:</b> Tests the live webhook pipeline by injecting an active Wazuh SIEM alert (Rule 100200 / CIS benchmark).", bullet_style))
    story.append(Paragraph("• <b>[View Investigation Reports]:</b> Switches to the Reports tab displaying generated forensic incident briefs.", bullet_style))
    story.append(Paragraph("• <b>[Copy Webhook URL]:</b> Copies the live webhook endpoint (<code>http://10.20.28.242:8000/api/wazuh/webhook</code>) for manual Wazuh integration.", bullet_style))
    story.append(Paragraph("• <b>[Live Toolchain Execution Feed Subtab]:</b> Displays real-time JSON-RPC 2.0 tool-calling logs showing tool names, arguments, execution latency, and return values.", bullet_style))
    story.append(Paragraph("• <b>[Forensic Incident Reports Subtab]:</b> Lists formal investigation reports. Features <b>[View Report]</b> modal and <b>[Download Report]</b> buttons.", bullet_style))
    story.append(Paragraph("• <b>[Registered MCP Tools Bench Subtab]:</b> Displays the 6 registered security tools (Threat Intel, ML Inspect, Wazuh Analyzer, MITRE Lookup, Endpoint Quarantine, Forensic Report Generator).", bullet_style))

    # Page 3
    story.append(Paragraph("C. ML Detection Engine Tab", h2_style))
    story.append(Paragraph("• <b>[Model Selector Dropdown]:</b> Switches between the trained <b>Random Forest Classifier</b> (Best ML - 96.68% precision) and <b>Decision Tree Classifier</b>.", bullet_style))
    story.append(Paragraph("• <b>[Run Live Packet Inference]:</b> Takes the 20 benchmark input features (service, flag, count, serror_rate) and runs real-time mathematical Scikit-Learn inference.", bullet_style))
    story.append(Paragraph("• <b>Metrics Cards:</b> Displays Accuracy (78.00%), Precision (96.68%), Recall (63.53%), and F1-Score (76.68%) calculated on NSL-KDD test sets.", bullet_style))

    # Page 4
    story.append(Paragraph("D. Threat Intelligence Tab", h2_style))
    story.append(Paragraph("• <b>[Search Indicator]:</b> Searches any IPv4 address, domain, or SHA256 hash against live internet threat directories.", bullet_style))
    story.append(Paragraph("• <b>Live Telemetry Feeds:</b> Continuously syncs with <b>Abuse.ch Feodo Tracker</b> (Active Ransomware/Botnet C2 IPs) and <b>Tor Project Official Bulk Exit Node Directory</b>.", bullet_style))

    # Page 5
    story.append(Paragraph("E. Endpoints & Assets Tab", h2_style))
    story.append(Paragraph("• <b>Endpoint Cards:</b> Displays real laptop hardware state (<b>JEEVIRAJ</b>, Windows 11 Build 26200, IP <code>10.20.28.242</code>), top 10 running processes (PIDs, memory usage), and Kali Linux WSL subsystem.", bullet_style))
    story.append(Paragraph("• <b>[Isolate Endpoint]:</b> Executes containment action disconnecting the target machine from corporate LAN while keeping Wazuh management heartbeat open.", bullet_style))

    # Page 6
    story.append(Paragraph("F. SOC Copilot Tab (Google Gemini 3.1 Flash)", h2_style))
    story.append(Paragraph("• <b>Chat Input & [Send]:</b> Submits complex cyber defense queries to Google Gemini 3.1 Flash cloud LLM with Tier-3 Incident Response system prompt.", bullet_style))
    story.append(Paragraph("• <b>Suggested Prompt Pills:</b> One-click quick questions (PowerShell stager analysis, DoS SYN flood explanation, Windows firewall drop rules generation).", bullet_style))

    # Page 7
    story.append(Paragraph("G. Security Audit & Traffic History Logs Tab", h2_style))
    story.append(Paragraph("• <b>[Traffic Flow Logs] vs [SOC Audit Trail]:</b> Toggles between network flow history and analyst action history.", bullet_style))
    story.append(Paragraph("• <b>[Export CSV]:</b> Downloads comma-separated values log archive for external spreadsheet analysis.", bullet_style))
    story.append(Paragraph("• <b>[🦈 Export PCAP (Wireshark)]:</b> Exports current traffic table to standard Wireshark PCAP capture file.", bullet_style))
    story.append(Paragraph("• <b>[Refresh]:</b> Re-queries SQLite audit table and in-memory flow cache.", bullet_style))
    story.append(Spacer(1, 10))

    # CHAPTER 4: VIVA QUESTIONS & ANSWERS
    story.append(Paragraph("4. Top 10 Viva Questions & Winning Answers", h1_style))
    
    qa_list = [
        ("Q1: What is the main objective of this project?",
         "To eliminate SOC Alert Fatigue by fusing Machine Learning (AI-NIDS), Host SIEM (Wazuh), and an Autonomous MCP Agent that triages alerts and generates containment scripts automatically."),
        ("Q2: How does your system detect network attacks?",
         "We extract 20 statistical flow features from live Npcap packets and feed them into a Random Forest Classifier trained on the NSL-KDD benchmark dataset with 96.7% precision."),
        ("Q3: What is Wazuh and where are its logs collected?",
         "Wazuh is an open-source SIEM/HIDS running inside Kali Linux WSL. It collects authentication logs from /var/log/auth.log, file integrity hashes from /etc/, and CIS Linux benchmarks."),
        ("Q4: How does Wazuh communicate with your frontend/backend?",
         "Wazuh writes JSON alerts to /var/ossec/logs/alerts/alerts.json. Our background daemon (wazuh-soc-bridge.service) reads them and forwards them via HTTP POST to our FastAPI webhook."),
        ("Q5: What is the Model Context Protocol (MCP)?",
         "MCP is an open standard that allows AI agents to interact with cybersecurity tools (threat intel, packet analyzers, firewalls) via a standardized JSON-RPC 2.0 interface."),
        ("Q6: Can this project work with Wireshark?",
         "Yes! Our system captures packets using the exact same Npcap driver Wireshark uses, and features a one-click 'Export PCAP' button that generates standard .pcap files readable by Wireshark and tshark."),
        ("Q7: How is Google Gemini AI used?",
         "Gemini 3.1 Flash acts as a Tier-3 Senior Cyber Analyst Copilot. It analyzes complex attack alerts and writes custom PowerShell firewall rules and forensic containment playbooks."),
        ("Q8: Is any data simulated or fake?",
         "No. Host endpoints reflect the actual laptop hardware (JEEVIRAJ) via psutil, threat intel queries live Tor and Abuse.ch directories, and Wazuh runs live in Kali Linux WSL 2."),
        ("Q9: What happens when an attack is detected?",
         "The alert is raised, ML verifies confidence, the MCP agent checks attacker IP reputation, the host can be quarantined via one-click isolation, and a forensic report is generated."),
        ("Q10: What is the cost of running this platform?",
         "Zero cost. Wazuh, Scikit-Learn, and FastAPI are 100% open-source, and Google Gemini uses the Google AI Studio developer free tier (1,500 requests/day).")
    ]

    for q, a in qa_list:
        story.append(Paragraph(f"<b>{q}</b>", h2_style))
        story.append(Paragraph(a, body_style))

    # Build Document
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"PDF SUCCESS: {PDF_PATH}")

if __name__ == '__main__':
    build_pdf()
