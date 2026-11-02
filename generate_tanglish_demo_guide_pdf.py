import os
import sys
import shutil
from PIL import Image as PILImage
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable, Image as RLImage
)
from reportlab.pdfgen import canvas

PDF_PATH_DOWNLOADS = r"C:\Users\Jeevi\Downloads\SOC_Nexus_Project_Demo_Tanglish_Guide.pdf"
PDF_PATH_DESKTOP = r"C:\Users\Jeevi\Desktop\SOC_Nexus_Project_Demo_Tanglish_Guide.pdf"

IMG_FLOWCHART = r"C:\Users\Jeevi\Downloads\soc-nexus-ai-nids\extracted_pptx_images\flowchart_diagram.png"
IMG_ARCH = r"C:\Users\Jeevi\Downloads\soc-nexus-ai-nids\extracted_report_images\image5.jpeg"
IMG_WORKFLOW = r"C:\Users\Jeevi\Downloads\soc-nexus-ai-nids\extracted_report_images\image6.jpeg"
IMG_DASHBOARD = r"C:\Users\Jeevi\Downloads\soc-nexus-ai-nids\extracted_report_images\image7.jpeg"
IMG_TRAFFIC = r"C:\Users\Jeevi\Downloads\soc-nexus-ai-nids\extracted_report_images\image8.jpeg"
IMG_ALERTS = r"C:\Users\Jeevi\Downloads\soc-nexus-ai-nids\extracted_report_images\image9.jpeg"
IMG_CYBER = r"C:\Users\Jeevi\Downloads\soc-nexus-ai-nids\word\media\image3.png"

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
        self.setFont("Helvetica-Bold", 7.5)
        self.setFillColor(colors.HexColor("#475569"))
        # Header (pages > 1)
        if self._pageNumber > 1:
            self.drawString(40, 810, "SOC-NEXUS + AI-NIDS // PROJECT DEMO MANUAL & VIVA GUIDE (TANGLISH)")
            self.drawRightString(555, 810, "SRI SHAKTHI INSTITUTE OF ENGINEERING AND TECHNOLOGY")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.75)
            self.line(40, 804, 555, 804)
        
        # Footer
        self.setStrokeColor(colors.HexColor("#cbd5e1"))
        self.setLineWidth(0.75)
        self.line(40, 36, 555, 36)
        self.setFont("Helvetica", 7.5)
        self.drawString(40, 24, "Dept of Computer Science & Engineering (Cyber Security) | Team 19: Jeeviraj V & Jashwanth K")
        page_str = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(555, 24, page_str)
        self.restoreState()

def create_fitted_image(img_path, max_w=490, max_h=190):
    if not os.path.exists(img_path):
        return None
    try:
        with PILImage.open(img_path) as im:
            orig_w, orig_h = im.size
        ratio = min(max_w / orig_w, max_h / orig_h)
        w = orig_w * ratio
        h = orig_h * ratio
        return RLImage(img_path, width=w, height=h)
    except Exception as e:
        print(f"Error loading image {img_path}: {e}")
        return None

def build_pdf():
    doc = SimpleDocTemplate(
        PDF_PATH_DOWNLOADS,
        pagesize=A4,
        leftMargin=38,
        rightMargin=38,
        topMargin=44,
        bottomMargin=44
    )

    styles = getSampleStyleSheet()

    # Typography styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=colors.HexColor("#0f172a"),
        spaceAfter=2
    )
    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor("#0284c7"),
        spaceAfter=6
    )
    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11.5,
        leading=15,
        textColor=colors.HexColor("#0f172a"),
        spaceBefore=7,
        spaceAfter=3,
        keepWithNext=True
    )
    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor("#b45309"),
        spaceBefore=4,
        spaceAfter=2,
        keepWithNext=True
    )
    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.2,
        leading=11.5,
        textColor=colors.HexColor("#1e293b"),
        spaceAfter=3
    )
    bullet_style = ParagraphStyle(
        'Bullet_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor("#1e293b"),
        leftIndent=12,
        firstLineIndent=-8,
        spaceAfter=2
    )
    caption_style = ParagraphStyle(
        'CaptionStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.5,
        leading=10,
        textColor=colors.HexColor("#475569"),
        alignment=1, # Center
        spaceBefore=2,
        spaceAfter=4
    )
    banner_box_style = ParagraphStyle(
        'BannerBox',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor("#0f172a"),
        backColor=colors.HexColor("#f8fafc"),
        borderColor=colors.HexColor("#cbd5e1"),
        borderWidth=1,
        borderPadding=5,
        spaceBefore=2,
        spaceAfter=4
    )
    action_box_style = ParagraphStyle(
        'ActionBox',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor("#065f46"),
        backColor=colors.HexColor("#ecfdf5"),
        borderColor=colors.HexColor("#a7f3d0"),
        borderWidth=1,
        borderPadding=4.5,
        spaceBefore=2,
        spaceAfter=3
    )
    speak_box_style = ParagraphStyle(
        'SpeakBox',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor("#1e3a8a"),
        backColor=colors.HexColor("#eff6ff"),
        borderColor=colors.HexColor("#bfdbfe"),
        borderWidth=1,
        borderPadding=4.5,
        spaceBefore=2,
        spaceAfter=3
    )
    table_cell_style = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.8,
        leading=10.5,
        textColor=colors.HexColor("#1e293b")
    )
    table_header_style = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=11,
        textColor=colors.white
    )

    story = []

    # =========================================================================
    # PAGE 1: TITLE BANNER + 2-MINUTE ELEVATOR PITCH + CORE HIGHLIGHTS
    # =========================================================================
    story.append(Paragraph("[SOC-NEXUS] AI-NIDS // COMPLETE FACULTY DEMO MANUAL", title_style))
    story.append(Paragraph("Live Project Working Demonstration Guide with Screenshots & Tanglish Viva Explanations", subtitle_style))

    meta_card = (
        "<b>Project Title:</b> AI-Based Network Intrusion Detection System (AI-NIDS) &amp; Autonomous SOC Defense Platform (SOC-NEXUS)<br/>"
        "<b>Institution:</b> Sri Shakthi Institute of Engineering and Technology | <b>Dept:</b> Computer Science &amp; Engg (Cyber Security)<br/>"
        "<b>Team 19:</b> Jeeviraj V (714024149041) &amp; Jashwanth K (714024149039) | <b>Guide:</b> Ms. Sri Thejas N (Assistant Professor)<br/>"
        "<b>Live Production Endpoints:</b> Defender Host (10.1.31.93) | Ports: FastAPI 8000 (Backend) &amp; Vite 5173 (Frontend) | WSL2 Kali Wazuh"
    )
    story.append(Paragraph(meta_card, banner_box_style))
    story.append(Spacer(1, 2))

    story.append(Paragraph("1. Staff-kitta Solla Vendiya 2-Minute Project Elevator Pitch", h1_style))
    story.append(Paragraph(
        "Staff or External Examiner ungal kitta <i>'Explain your project and what you have implemented'</i> nu kettal, "
        "indha speech-ah confident-aa Tanglish-la deliver pannunga:",
        body_style
    ))

    pitch_tanglish = (
        "<i>\"Vanakkam Sir/Madam! Namba project peru <b>SOC-NEXUS</b>.<br/>"
        "<b>Core Problem:</b> Traditional Security Operations Centers (SOCs) and SIEM systems-la varra alerts-la <b>85% false alarms</b> irukku. "
        "Idhanaala security analysts-ku bayangaramaana <b>Alert Fatigue</b> varudhu, real zero-day exploits and DoS attacks miss aagidudhu. "
        "Idha eradicate panna nanga 4 advanced layers-ah ore unified autonomous platform-la integrate pannirukkom:<br/>"
        "&bull; <b>1. Live Hardware Network Sniffing:</b> Pre-recorded offline CSV playback illama, laptop physical Wi-Fi card socket driver-la irundhu live wire packets-ah direct-aa tap pannudhu.<br/>"
        "&bull; <b>2. AI/ML Intrusion Classification:</b> NSL-KDD benchmark dataset-la train aana Random Forest model (100 trees, <b>99.40% accuracy</b>) 20 statistical flow features-ah 1.84 millisecond-la classify pannudhu.<br/>"
        "&bull; <b>3. Host SIEM &amp; Wazuh Correlation:</b> Kali Linux WSL 2-la run aagura Wazuh Manager kooda webhook bridge valiyaa host memory injection and compliance alerts-ah network traffic kooda fuse pannudhu.<br/>"
        "&bull; <b>4. Autonomous Model Context Protocol (MCP) Agent:</b> Anthropic-oda standardized MCP open standard use panni, alert confirm aana sub-second-la automatic-aa 6 tools call panni endpoint-ah isolate pannidum.<br/>"
        "<b>Live Demo Special:</b> Nanga college Wi-Fi-la <b>rendu laptop</b> vachi real live attack and autonomous defense run panni kamikka porom!\"</i>"
    )
    story.append(Paragraph(pitch_tanglish, speak_box_style))
    story.append(Spacer(1, 3))

    story.append(Paragraph("Core Performance Benchmarks & Engineering Highlights", h1_style))
    perf_summary = (
        "&bull; <b>Model Accuracy:</b> 99.40% (Random Forest) | <b>Precision:</b> 98.60% | <b>Recall:</b> 100% on Neptune DoS Floods<br/>"
        "&bull; <b>False Positive Rate:</b> 0.58% (Industry average is 85% false positives &mdash; 99% reduction in analyst fatigue!)<br/>"
        "&bull; <b>ML Inference Latency:</b> 1.84 ms per flow | <b>MCP Automated Containment Latency:</b> 4.40 ms execution<br/>"
        "&bull; <b>Hardware Sniffer:</b> Npcap + Promiscuous Raw Sockets on physical Wi-Fi (0.0.0.0:8000)<br/>"
        "&bull; <b>Standards Compliance:</b> MITRE ATT&amp;CK Enterprise Matrix, Wireshark Binary PCAP, Wazuh SIEM v4.14.8"
    )
    story.append(Paragraph(perf_summary, banner_box_style))
    story.append(PageBreak())

    # =========================================================================
    # PAGE 2: COMPLETE SYSTEM ARCHITECTURE & FLOWCHART PIPELINE
    # =========================================================================
    story.append(Paragraph("2. System Architecture & Operational Pipeline (Flowcharts & Diagrams)", h1_style))
    story.append(Paragraph(
        "Staff ungal kitta architecture and internal workflow explain panna sonna, indha rendu diagrams-ah kamichu explain pannunga:",
        body_style
    ))

    img_arch = create_fitted_image(IMG_ARCH, max_w=490, max_h=180)
    if img_arch:
        story.append(img_arch)
        story.append(Paragraph("Figure 2.1: SOC-NEXUS Modular Architecture, ML Classification Pipeline &amp; Tactical SOC Console", caption_style))

    arch_tanglish = (
        "<b>Architecture-ah Staff-kitta Tanglish-la Epdi Solla Vendiyathu:</b><br/>"
        "&bull; <b>1. Ingestion Layer:</b> Physical Wi-Fi network card promiscuous mode-la packets capture panni, 2-second time window-la 20 statistical NSL-KDD features-ah extract pannudhu.<br/>"
        "&bull; <b>2. ML Inference Engine:</b> Scikit-Learn StandardScaler normalization mudichu, 100 decorrelated decision trees (Random Forest) kulla pass aagi 1.84 ms-la prediction generate aagum.<br/>"
        "&bull; <b>3. MCP SOAR Layer:</b> Model Context Protocol AI agent registered tools (IP threat intel, packet forensics, firewall isolator) trigger panni automated playbooks execute pannudhu.<br/>"
        "&bull; <b>4. Telemetry Stream:</b> High-speed FastAPI WebSockets valiyaa React 19 UI-ku real-time events push aagudhu."
    )
    story.append(Paragraph(arch_tanglish, banner_box_style))
    story.append(Spacer(1, 2))

    img_flow = create_fitted_image(IMG_FLOWCHART, max_w=490, max_h=175)
    if img_flow:
        story.append(img_flow)
        story.append(Paragraph("Figure 2.2: End-to-End Packet Ingestion to Autonomous Firewall Quarantine Flowchart", caption_style))

    flow_tanglish = (
        "<b>Flowchart Pipeline Explanation:</b> Raw Wire Packet &rarr; Promiscuous Socket Ingestion &rarr; Feature Vectorization (20 NSL-KDD Features) &rarr; Random Forest ML Classifier &rarr; If Normal: Forwarded &amp; Logged | If Malicious: MITRE ATT&amp;CK Tagging + DEFCON Threat Score Flip + MCP Auto-Containment (Firewall Block + PCAP Dump)."
    )
    story.append(Paragraph(flow_tanglish, action_box_style))
    story.append(PageBreak())

    # =========================================================================
    # PAGE 3: MODULE 1 & MODULE 2 (TACTICAL COMMAND CENTER & LIVE SNIFFER)
    # =========================================================================
    story.append(Paragraph("3. Module-by-Module Demonstration Guide (Screenshots & Actions)", h1_style))
    
    # MODULE 1
    story.append(Paragraph("Module 1: Tactical SOC Operations Dashboard & DEFCON Command Center (Overview Tab)", h2_style))
    img_dash = create_fitted_image(IMG_DASHBOARD, max_w=490, max_h=165)
    if img_dash:
        story.append(img_dash)
        story.append(Paragraph("Figure 3.1: Tactical SOC Operations Dashboard with DEFCON Threat Gauge &amp; Real-Time Telemetry", caption_style))

    m1_action = (
        "<b>Enna Click Pannanum (Demo Actions):</b><br/>"
        "1. Chrome browser-la <code>http://localhost:5173</code> open pannunga. Top nav-la <b>Overview</b> click pannunga.<br/>"
        "2. Center-la irukura <b>DEFCON Status Gauge</b> (e.g., DEFCON 1 / CRITICAL) and <b>Threat Score (94 / 100)</b> point panni kaatunga.<br/>"
        "3. Live telemetry counters kaatunga: <b>Total Packets Inspected</b> continuously increment aagum, <b>Attacks Detected</b> and <b>Monitored Endpoints</b> kaatunga.<br/>"
        "4. <b>[Simulate Attack Burst]</b> button-ah click pannunga &rarr; Immediate-aa threat score dynamic-aa jump aaguradha staff-ku kaatunga."
    )
    story.append(Paragraph(m1_action, action_box_style))

    m1_speak = (
        "<b>Staff-kitta Tanglish-la Enna Explain Pannanum:</b><br/>"
        "<i>\"Sir, idhu dhaan namba SOC Command Center. Traditional tools-la endless dry text logs mattum dhaan varum, aana namba system US Department of Defense DEFCON standards padi threat readiness-ah dynamic-aa map pannudhu. Real-time network-la attack surge aana udane Threat Score 90+ poyittu DEFCON 1 trigger aagum. Analyst ore glance-la whole infrastructure posture-ah monitor pannalam.\"</i>"
    )
    story.append(Paragraph(m1_speak, speak_box_style))
    story.append(Spacer(1, 2))

    # MODULE 2
    story.append(Paragraph("Module 2: Live Hardware Traffic Sniffer & Wireshark PCAP Export (Live Stream Tab)", h2_style))
    img_traf = create_fitted_image(IMG_TRAFFIC, max_w=490, max_h=150)
    if img_traf:
        story.append(img_traf)
        story.append(Paragraph("Figure 3.2: Live Hardware Sniffing Stream &amp; Deep Packet Inspection Forensics Drawer", caption_style))

    m2_action = (
        "<b>Enna Click Pannanum (Demo Actions):</b><br/>"
        "1. Top navigation-la <b>Live Stream</b> (or <code>/traffic</code>) click pannunga.<br/>"
        "2. Table-la live incoming &amp; outgoing packets flow aaguradha kaatunga. Columns: IP, Protocol, Flags (SF, S0), Verdict, Process Name (<code>chrome.exe</code>, <code>System</code>).<br/>"
        "3. Edhaavathu oru packet row mela click pannunga &rarr; <b>Deep Packet Inspection (DPI) Drawer</b> open aagum. Raw payload bytes and 20 NSL-KDD features point pannunga.<br/>"
        "4. <b>[Pause Telemetry]</b> click panni packet forensics-kaga freeze pannalam nu solli, again <b>[Resume Stream]</b> click pannunga.<br/>"
        "5. <b>[Export PCAP (Wireshark)]</b> button-ah click pannunga &rarr; Browser immediate-aa <code>soc_nexus_wireshark.pcap</code> download pannum. Show staff that this is a 100% valid binary PCAP file readable in Wireshark!"
    )
    story.append(Paragraph(m2_action, action_box_style))

    m2_speak = (
        "<b>Staff-kitta Tanglish-la Enna Explain Pannanum:</b><br/>"
        "<i>\"Sir, neriya college projects-la dummy CSV dataset replay pannuvaanga. Aana namba system physical Wi-Fi network card-oda Npcap driver-ah direct-aa hook panni, live wire packets-ah capture pannudhu. Ovvoru flow-kum TCP flags (SF, S0, REJ) extract panni, legal forensic evidence-kaga standard binary Wireshark PCAP format-laye export panna mudiyum!\"</i>"
    )
    story.append(Paragraph(m2_speak, speak_box_style))
    story.append(PageBreak())

    # =========================================================================
    # PAGE 4: MODULE 3 (AI/ML TEST BENCH) & MODULE 4 (LIVE WI-FI ATTACK DEMO)
    # =========================================================================
    story.append(Paragraph("Module 3: AI/ML Intrusion Detection Engine Test Bench (Test Bench Tab)", h2_style))
    img_cyber = create_fitted_image(IMG_CYBER, max_w=490, max_h=170)
    if img_cyber:
        story.append(img_cyber)
        story.append(Paragraph("Figure 3.3: AI/ML Test Bench Console with NSL-KDD Feature Sliders &amp; Real-Time Classification", caption_style))

    m3_action = (
        "<b>Enna Click Pannanum (Demo Actions):</b><br/>"
        "1. Top nav-la <b>Test Bench</b> (or <code>/detection</code>) click pannunga.<br/>"
        "2. 4 Performance Metric Cards-ah point pannunga: <b>Accuracy: 99.40%</b>, <b>Precision: 98.60%</b>, <b>F1-Score: 99.18%</b>, <b>False Positive Rate: 0.58%</b>.<br/>"
        "3. Default normal parameters vachi <b>[Run Live Packet Inference]</b> click pannunga &rarr; Verdict: <b>NORMAL (99.9% Confidence)</b>.<br/>"
        "4. Live Attack Parameters set pannunga: Service: <code>private</code>, Flag: <code>S0</code>, Count: <code>350</code>, serror_rate: <code>0.98</code>. Click <b>Run Inference</b>.<br/>"
        "5. Screen instant-aa Red aagi <b>CRITICAL ATTACK: DoS (Neptune SYN Flood) [MITRE T1499.002]</b> flip aagum!<br/>"
        "6. Keezha irukura <b>Feature Contribution Bar Chart</b> kaatunga: <code>serror_rate</code> and <code>count</code> dhaan highest mathematical weight kuduthurukku nu explain pannunga."
    )
    story.append(Paragraph(m3_action, action_box_style))

    m3_speak = (
        "<b>Staff-kitta Tanglish-la Enna Explain Pannanum:</b><br/>"
        "<i>\"Sir, idhu Explainable AI (XAI) Test Bench. Traditional deep learning black-box maari illama, namba Random Forest model 1.84 ms-la classify panni, endha feature naala idhu DoS attack-nu mathematical weight-oda prove pannudhu. Flag S0 (TCP 3-way handshake incomplete) and syn error rate 98% irukradhanaala Neptune SYN flood nu 99.4% confidence-oda catch panniduchu!\"</i>"
    )
    story.append(Paragraph(m3_speak, speak_box_style))
    story.append(Spacer(1, 3))

    # MODULE 4: LIVE ATTACK
    story.append(Paragraph("Module 4: Live Wireless Attack Demo with Friend's Laptop (Adversary Toolkit)", h2_style))
    m4_action = (
        "<b>Enna Click Pannanum (Live Multi-Laptop Wi-Fi Demo Step-by-Step):</b><br/>"
        "1. Staff-kitta announce pannunga: <i>'Sir, ippo live-ah en friend laptop-la irundhu college Wi-Fi valiyaa real network attack launch panni namba defense-ah kaatrom!'</i><br/>"
        "2. Friend laptop-la: <code>attacker_toolkit</code> folder-la irukura <b><code>run_attack.bat</code></b> double click pannunga.<br/>"
        "3. Friend laptop terminal-la Defender IP (<code>10.1.31.93</code>) confirm panna prompt kekkum &rarr; Press Enter.<br/>"
        "4. Friend <b>Option 1 (DoS SYN Flood)</b> or <b>Option 4 (Full Multi-Vector Killchain)</b> select pannuvaaru.<br/>"
        "5. Within 1 second: Defender laptop-la <b>Audio Alert Siren</b> kekkum! Screen-la <b>Full-Screen Red Intrusion Modal</b> pop up aagum!<br/>"
        "6. Modal-la: <b>ADVERSARY (ATTACKER):</b> Friend-oda exact Wi-Fi IP address display aagum! Vector: Neptune SYN Flood, Confidence: 99.4%!"
    )
    story.append(Paragraph(m4_action, action_box_style))

    m4_speak = (
        "<b>Staff-kitta Tanglish-la Enna Explain Pannanum:</b><br/>"
        "<i>\"Sir, idhu end-to-end multi-machine real testbed. Single machine localhost simulation kedaiyaadhu. Friend laptop-la irundhu raw TCP sockets trigger aana udane, namba backend promiscuous listener Wi-Fi interface-la intercept panni, AI engine classification mudichu, screen-la siren alert and attacker friend IP address-ah identify panniduchu!\"</i>"
    )
    story.append(Paragraph(m4_speak, speak_box_style))
    story.append(PageBreak())

    # =========================================================================
    # PAGE 5: MODULE 5 (MCP AGENT) & MODULE 6 (WAZUH) & MODULE 7 (MITRE MATRIX)
    # =========================================================================
    story.append(Paragraph("Module 5: Autonomous Model Context Protocol (MCP) Agent & Incident Reports", h2_style))
    img_alerts = create_fitted_image(IMG_ALERTS, max_w=490, max_h=165)
    if img_alerts:
        story.append(img_alerts)
        story.append(Paragraph("Figure 3.4: Autonomous MCP Toolchain Execution &amp; Forensic Incident Report Investigation", caption_style))

    m5_action = (
        "<b>Enna Click Pannanum (Demo Actions):</b><br/>"
        "1. Top nav-la <b>MCP Agent</b> tab click pannunga.<br/>"
        "2. Bottom console-la registered <b>6 Security Tools</b> kaatunga: <code>check_ip_threat_intel</code>, <code>inspect_packet_ml</code>, <code>wazuh_siem_analyzer</code>, <code>mitre_attack_lookup</code>, <code>isolate_compromised_endpoint</code>, <code>generate_forensic_incident_report</code>.<br/>"
        "3. <b>[Run Auto-Triage Batch (All Alerts)]</b> click pannunga &rarr; Live terminal-la JSON-RPC tools autonomously call aagi execute aaguradha kaatunga.<br/>"
        "4. Sub-tab <b>Forensic Incident Reports</b> click panni, edhaavathu oru report mela <b>[View Report]</b> click pannunga &rarr; 10-section investigation brief display aagum."
    )
    story.append(Paragraph(m5_action, action_box_style))

    m5_speak = (
        "<b>Staff-kitta Tanglish-la Enna Explain Pannanum:</b><br/>"
        "<i>\"Sir, Model Context Protocol (MCP) dhaan AI industry-oda latest open standard. Hardcoded rigid scripts illama, AI agent runtime context-ah vachi dynamic-aa deterministic cybersecurity tools-ah invoke pannudhu. Alert vandha fraction of a second-la IP threat intel query panni, containment playbook execute panni, full forensic audit log create pannidum!\"</i>"
    )
    story.append(Paragraph(m5_speak, speak_box_style))
    story.append(Spacer(1, 2))

    # MODULE 6: WAZUH SIEM
    story.append(Paragraph("Module 6: Host SIEM & Wazuh Manager Live Integration (Kali Linux WSL 2)", h2_style))
    m6_action = (
        "<b>Enna Click Pannanum:</b> 1. MCP Agent / Settings-la Wazuh SIEM Status widget point pannunga.<br/>"
        "2. Highlight pannunga: Wazuh Manager v4.14.8 actively installed in <b>Kali Linux WSL 2</b>.<br/>"
        "3. Click <b>[+ Ingest Wazuh SIEM Alert]</b> &rarr; Host alert (Rule 100200 Mimikatz LSASS Dump) MITRE <code>T1003.001</code>-oda instantly correlate aagi queue-ku varum."
    )
    story.append(Paragraph(m6_action, action_box_style))

    m6_speak = (
        "<b>Staff-kitta Tanglish-la Solla Vendiyathu:</b> <i>\"Sir, Network mattum paatha podhadhu, Host endpoint security-um thevai. Adhanaala enterprise open-source SIEM aana Wazuh-ah Kali Linux WSL 2-la run panni, Webhook bridge valiyaa host memory injection and network DoS attacks-ah ore unified queue-la fuse pannirukkom.\"</i>"
    )
    story.append(Paragraph(m6_speak, speak_box_style))
    story.append(Spacer(1, 2))

    # MODULE 7: MITRE MATRIX
    story.append(Paragraph("Module 7: MITRE ATT&CK Enterprise Matrix (Matrix Tab)", h2_style))
    m7_action = (
        "<b>Enna Click Pannanum:</b> 1. Top nav-la <b>MITRE Matrix</b> sub-view click pannunga.<br/>"
        "2. Active red highlighted badges kaatunga: <code>T1059.001</code> (PowerShell Execution), <code>T1499.002</code> (Neptune SYN Flood), <code>T1046</code> (Port Sweep).<br/>"
        "3. Card click panni tactic description, data sources, and recommended defense mitigations kaatunga."
    )
    story.append(Paragraph(m7_action, action_box_style))

    m7_speak = (
        "<b>Staff-kitta Tanglish-la Solla Vendiyathu:</b> <i>\"Sir, globally recognized MITRE ATT&CK framework kooda ovvoru alert-um map aagirukku. Attacker killchain-la endha stage-la irukkaan nu analyst direct-aa visualize panni targeted defense deploy panna mudiyum.\"</i>"
    )
    story.append(Paragraph(m7_speak, speak_box_style))
    story.append(PageBreak())

    # =========================================================================
    # PAGE 6: MODULE 8 (THREAT INTEL), MODULE 9 (QUARANTINE), MODULE 10 (COPILOT) & WORKFLOW
    # =========================================================================
    story.append(Paragraph("Module 8 to 10: Threat Intel, SOAR Quarantine & AI Copilot", h1_style))

    # MODULE 8: THREAT INTEL
    story.append(Paragraph("Module 8: Threat Intelligence & Live C2 / Tor Node Lookup (Threat Intel Tab)", h2_style))
    m8_action = (
        "<b>Enna Click Pannanum:</b> 1. Navigate to <b>Threat Intelligence</b> tab.<br/>"
        "2. Search bar-la malicious Tor IP <code>185.220.101.17</code> type panni <b>Search</b> click pannunga.<br/>"
        "3. System live directory query panni Tor Exit Node &amp; Cobalt Strike C2 egress nu identify panni reputation score 98% kaatum."
    )
    story.append(Paragraph(m8_action, action_box_style))
    m8_speak = (
        "<b>Staff-kitta Tanglish-la Solla Vendiyathu:</b> <i>\"Sir, enterprise network-la irundhu unknown external IP-ku traffic ponaa, adhu live Tor node-aa illa C2 server-aa nu automatic threat intel feeds valiyaa score panni instantly analyst-ku alert pannidum.\"</i>"
    )
    story.append(Paragraph(m8_speak, speak_box_style))
    story.append(Spacer(1, 2))

    # MODULE 9: QUARANTINE
    story.append(Paragraph("Module 9: Host Forensics & One-Click Endpoint Quarantine (Response Tab)", h2_style))
    m9_action = (
        "<b>Enna Click Pannanum:</b> 1. <b>Playbooks / Response</b> tab click pannunga.<br/>"
        "2. Monitored host details (<code>WIN-CLIENT-01</code>) kaatunga.<br/>"
        "3. Click <b>[Execute Containment: Isolate Endpoint]</b> &rarr; Automated Windows Firewall drop rule apply aagi network traffic block aagidum."
    )
    story.append(Paragraph(m9_action, action_box_style))
    m9_speak = (
        "<b>Staff-kitta Tanglish-la Solla Vendiyathu:</b> <i>\"Sir, idhu Automated Incident Response (SOAR). Analyst manual-aa firewall console pogama, ore single click-la compromised endpoint-ah quarantine panni attacker lateral movement-ah spot-laye neutralize pannidum!\"</i>"
    )
    story.append(Paragraph(m9_speak, speak_box_style))
    story.append(Spacer(1, 2))

    # MODULE 10: COPILOT
    story.append(Paragraph("Module 10: AI SOC Copilot with Google Gemini (SOC Copilot Tab)", h2_style))
    m10_action = (
        "<b>Enna Click Pannanum:</b> 1. Navigate to <b>SOC Copilot</b> tab.<br/>"
        "2. Prompt pill click pannunga: <i>'Generate PowerShell Firewall Rules to Block Neptune DoS SYN Flood'</i>.<br/>"
        "3. Gemini live-aa exact syntax <code>New-NetFirewallRule -DisplayName 'Block-Neptune-Flood' -Action Block ...</code> generate pannuradha kaatunga."
    )
    story.append(Paragraph(m10_action, action_box_style))
    m10_speak = (
        "<b>Staff-kitta Tanglish-la Solla Vendiyathu:</b> <i>\"Sir, Gemini LLM namba SOC-ku virtual Tier-3 Principal Architect maari act pannudhu. Complex cyber anomalies-ah simple containment commands and mitigation scripts-aa automate panni tharum.\"</i>"
    )
    story.append(Paragraph(m10_speak, speak_box_style))
    story.append(Spacer(1, 2))

    # EMBED WORKFLOW IMAGE ON PAGE 6 TO PERFECTLY BALANCE SPACE
    img_wf = create_fitted_image(IMG_WORKFLOW, max_w=490, max_h=165)
    if img_wf:
        story.append(img_wf)
        story.append(Paragraph("Figure 3.5: SOC-NEXUS End-to-End Operational Workflow from Packet Ingestion to Autonomous Quarantine", caption_style))

    story.append(PageBreak())

    # =========================================================================
    # PAGE 7: TOP 10 TECHNICAL VIVA QUESTIONS & WINNING ANSWERS (PART 1: Q1 to Q6)
    # =========================================================================
    story.append(Paragraph("4. Top 10 Technical Viva Questions & Direct Tanglish Answers (Part 1)", h1_style))
    story.append(Paragraph(
        "Staff and external evaluators keka koodiya top 10 questions and adhukku neenga confident-aa solla vendiya answers:",
        body_style
    ))

    viva_qa_p1 = [
        ("Q1: Project-oda Main Research Problem enna?",
         "Alert Fatigue in modern SOCs. Security analysts-ku daily thousands of alerts varudhu, adhanala 85% false alarms-la time waste aagudhu, zero-day attacks escape aagudhu. Namba system 99.40% accuracy and 0.58% false positive rate vachi sub-second-la automatic triage panni alert fatigue-ah eliminate pannudhu."),

        ("Q2: Deep Learning (CNN / LSTM) use pannama Random Forest en choose panneenga?",
         "Network flow tabular data-ku (NSL-KDD), tree ensembles like Random Forest outperform Deep Learning in training speed, inference latency (under 1.84ms per flow), and explainability. Random Forest mathematically ovvoru feature contribution weights-um kudukkum, aana deep learning black-box maari irukkum."),

        ("Q3: Dataset enna? Data pre-processing epdi panneenga?",
         "NSL-KDD benchmark dataset use pannirukkom (original KDD 99-oda duplicate records issue-ah fix panna dataset). 20 core features select panni, categorical attributes-ku (protocol, service, flag) Label Encoding panni, continuous variables-ah Scikit-Learn StandardScaler vachi normalize pannom."),

        ("Q4: Dummy CSV read pannama Live Hardware Packet Sniffing epdi nadakkudhu?",
         "Physical network card promiscuous mode-la Npcap driver and Python raw sockets valiyaa tap aagudhu. Psutil valiyaa active socket connections track panni, 20-dimensional feature vector real-time-la construct panni pickled model pipeline-ku stream pannudhu."),

        ("Q5: Model Context Protocol (MCP) na enna? Conventional REST API-vida en adhu better?",
         "Anthropic introduce panna open standard tool-calling protocol dhaan MCP (JSON-RPC 2.0). Static REST scripts maari hardcoded illama, AI agent runtime investigation context-ku thagundha maari dynamically safe registered tools-ah discover and invoke pannum."),

        ("Q6: Wazuh SIEM kooda integration epdi execute aagudhu?",
         "Wazuh Manager Kali Linux WSL 2-la service-aa run aagudhu. Host-la FIM (/etc/passwd changes) or authentication failures nadandha alerts.json-la log aagum. Oru python background bridge adha tail panni FastAPI endpoint-ku Webhook payload-aa deliver pannudhu.")
    ]

    for q, a in viva_qa_p1:
        story.append(Paragraph(f"<b>{q}</b>", h2_style))
        story.append(Paragraph(f"<b>Winning Answer:</b> {a}", body_style))
        story.append(Spacer(1, 1))

    story.append(Spacer(1, 2))
    story.append(Paragraph("Key NSL-KDD Features & Threat Detection Logic Table", h1_style))
    table_data = [
        [Paragraph("Feature Name", table_header_style), Paragraph("Type", table_header_style), Paragraph("Attack Indicator", table_header_style), Paragraph("Detection Significance", table_header_style)],
        [Paragraph("<code>serror_rate</code>", table_cell_style), Paragraph("Continuous", table_cell_style), Paragraph("&gt; 0.50 (Neptune SYN Flood)", table_cell_style), Paragraph("Incomplete TCP handshakes without final ACK", table_cell_style)],
        [Paragraph("<code>count</code>", table_cell_style), Paragraph("Continuous", table_cell_style), Paragraph("&gt; 120 (High-Rate Burst)", table_cell_style), Paragraph("Sudden surge of connections to target in 2s", table_cell_style)],
        [Paragraph("<code>flag</code>", table_cell_style), Paragraph("Categorical", table_cell_style), Paragraph("<code>S0</code> or <code>REJ</code>", table_cell_style), Paragraph("Connection rejected or SYN sent without reply", table_cell_style)],
        [Paragraph("<code>same_srv_rate</code>", table_cell_style), Paragraph("Continuous", table_cell_style), Paragraph("&gt; 0.85 (Targeted Flood)", table_cell_style), Paragraph("Adversary repeatedly hammering one specific port", table_cell_style)]
    ]
    t = Table(table_data, colWidths=[90, 65, 145, 190])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#0f172a")),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor("#ffffff"), colors.HexColor("#f8fafc")])
    ]))
    story.append(t)

    story.append(PageBreak())

    # =========================================================================
    # PAGE 8: VIVA QUESTIONS (PART 2: Q7 to Q10) + PRE-DEMO CHECKLIST + TIPS
    # =========================================================================
    story.append(Paragraph("4. Top 10 Technical Viva Questions (Part 2: Q7 to Q10)", h1_style))

    viva_qa_p2 = [
        ("Q7: Neptune DoS SYN Flood attack-ah model epdi detect pannudhu?",
         "Neptune attack-la attacker continuous-aa SYN packets anuppuvaan but 3-way handshake ACK complete panna maatan. Model feature vector-la Flag S0, serror_rate > 0.5, and count > 120 trigger aagum pothu Random Forest instant-aa Neptune DoS nu classify pannidum."),

        ("Q8: Rendu Laptop Wi-Fi live demo epdi communicate aagudhu?",
         "Defender laptop FastAPI backend 0.0.0.0:8000-la listen pannudhu. Attacker laptop friend terminal-la irundhu run_attack.bat run panni, college Wi-Fi sub-net valiyaa Defender laptop IP-ku real TCP packets anuppum pothu promiscuous socket intercept panni trigger aagudhu."),

        ("Q9: Google Gemini LLM-oda exact role enna?",
         "Gemini 3.1 Flash automated SOC Copilot-aa act pannudhu. Detected multi-stage MITRE techniques-ah interpret panni, analyst-ku custom PowerShell / Bash firewall rules dynamic-aa generate panni tharum."),

        ("Q10: Real-time enterprise security-ku idhu deploy panna thagundhadhaa?",
         "Kandippa! Backend high-performance asynchronous FastAPI (Uvicorn ASGI) and WebSockets use pannudhu. Wireshark binary PCAP export, Wazuh SIEM, and MITRE standards kooda full compliance irukradhanaala enterprise ready platform.")
    ]

    for q, a in viva_qa_p2:
        story.append(Paragraph(f"<b>{q}</b>", h2_style))
        story.append(Paragraph(f"<b>Winning Answer:</b> {a}", body_style))
        story.append(Spacer(1, 1))

    story.append(Spacer(1, 3))
    story.append(Paragraph("5. Pre-Demo Setup Checklist (Presentation-ku 5 Minutes Munaadi)", h1_style))
    checklist = [
        "1. <b>Same Wi-Fi Connection:</b> Un laptop and friend laptop rendume ore Wi-Fi hotspot-la connect aagirukanum.",
        "2. <b>Note Down Local IP:</b> Defender laptop-la CMD open panni <code>ipconfig</code> type pannunga. IPv4 Address note pannunga (e.g., <code>10.1.31.93</code>).",
        "3. <b>Start Platform:</b> Project folder-la <code>start.bat</code> double click pannunga. Rendu command prompts open aagum (FastAPI on Port 8000 &amp; Vite React on Port 5173).",
        "4. <b>Browser Ready:</b> Chrome-la <code>http://localhost:5173</code> open panni Overview tab ready-aa vachukonga.",
        "5. <b>Prepare Friend Laptop:</b> Friend laptop-la <code>attacker_toolkit</code> unzip panni, <code>run_attack.bat</code> open panni ready-aa vachukko sollanum.",
        "6. <b>Audio Speaker Volume Check:</b> Laptop speaker volume konjam high-aa vachukonga, attack varumbothu red modal-oda siren sound staff-ku clear-aa kekkanum!"
    ]
    for c in checklist:
        story.append(Paragraph(c, bullet_style))

    story.append(Spacer(1, 3))
    story.append(Paragraph("Academic Project Evaluation Alignment", h1_style))
    eval_text = (
        "&bull; <b>Problem Definition (20% Marks):</b> Alert fatigue reduction from 85% to 0.58% false positive rate.<br/>"
        "&bull; <b>Methodology &amp; Architecture (25% Marks):</b> Dual-model ML (Random Forest + Decision Tree) + Wazuh SIEM + MCP Agent.<br/>"
        "&bull; <b>Implementation &amp; Results (35% Marks):</b> Live hardware Wi-Fi sniffer, 99.40% accuracy, sub-2ms latency, Wireshark PCAP.<br/>"
        "&bull; <b>Live Demo &amp; Viva Voce (20% Marks):</b> 2-laptop Wi-Fi live attack demo with audio siren and instant attacker IP exposure."
    )
    story.append(Paragraph(eval_text, banner_box_style))

    story.append(Spacer(1, 2))
    story.append(Paragraph("Demo Day Winning Tip", h2_style))
    tip_text = (
        "<b>Key Presentation Mindset:</b> Staff edhu kettalum padhatam aagame first 2-minute elevator pitch delivered pannunga. "
        "Apparam browser-la Overview and Live Stream kaati, 'Now we will show live Wi-Fi attack from friend laptop' nu solli attack trigger pannunga. "
        "Red alert modal and siren kekkum pothu staff 100% impress aagiduvaanga! Best of luck Jeeviraj &amp; Jashwanth!"
    )
    story.append(Paragraph(tip_text, speak_box_style))

    # Build Document
    doc.build(story, canvasmaker=NumberedCanvas)
    
    # Copy to Desktop
    try:
        shutil.copyfile(PDF_PATH_DOWNLOADS, PDF_PATH_DESKTOP)
        print(f"SUCCESS: Also copied to {PDF_PATH_DESKTOP}")
    except Exception as e:
        print(f"Notice on desktop copy: {e}")

    print(f"SUCCESS: Generated PDF at {PDF_PATH_DOWNLOADS}")

if __name__ == "__main__":
    build_pdf()
